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
**/function rn(e){let t=Object.create(null);for(let n of e.split(","))t[n]=1;return n=>n in t}var le={},qt=[],nt=()=>{},Xi=()=>!1,sn=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Nn=e=>e.startsWith("onUpdate:"),Te=Object.assign,di=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},Va=Object.prototype.hasOwnProperty,te=(e,t)=>Va.call(e,t),W=Array.isArray,Wt=e=>hi(e)==="[object Map]",fi=e=>hi(e)==="[object Set]";var ae=e=>typeof e=="function",me=e=>typeof e=="string",it=e=>typeof e=="symbol",de=e=>e!==null&&typeof e=="object",Qi=e=>(de(e)||ae(e))&&ae(e.then)&&ae(e.catch),nr=Object.prototype.toString,hi=e=>nr.call(e),eo=e=>hi(e).slice(8,-1),pi=e=>hi(e)==="[object Object]",mi=e=>me(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,an=rn(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");var bi=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},Aa=/-\w/g,We=bi(e=>e.replace(Aa,t=>t.slice(1).toUpperCase())),Ma=/\B([A-Z])/g,yt=bi(e=>e.replace(Ma,"-$1").toLowerCase()),kn=bi(e=>e.charAt(0).toUpperCase()+e.slice(1)),Cn=bi(e=>e?`on${kn(e)}`:""),lt=(e,t)=>!Object.is(e,t),ln=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},gi=(e,t,n,i=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:i,value:n})},On=e=>{let t=parseFloat(e);return isNaN(t)?e:t},to=e=>{let t=me(e)?Number(e):NaN;return isNaN(t)?e:t},tr,Sn=()=>tr||(tr=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ye(e){if(W(e)){let t={};for(let n=0;n<e.length;n++){let i=e[n],o=me(i)?Ia(i):Ye(i);if(o)for(let r in o)t[r]=o[r]}return t}else if(me(e)||de(e))return e}var La=/;(?![^(]*\))/g,Ra=/:([^]+)/,Pa=/\/\*[^]*?\*\//g;function Ia(e){let t={};return e.replace(Pa,"").split(La).forEach(n=>{if(n){let i=n.split(Ra);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function fe(e){let t="";if(me(e))t=e;else if(W(e))for(let n=0;n<e.length;n++){let i=fe(e[n]);i&&(t+=i+" ")}else if(de(e))for(let n in e)e[n]&&(t+=n+" ");return t.trim()}var ir="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",or=rn(ir),Fa=rn(ir+",async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function vi(e){return!!e||e===""}var rr=e=>!!(e&&e.__v_isRef===!0),H=e=>me(e)?e:e==null?"":W(e)||de(e)&&(e.toString===nr||!ae(e.toString))?rr(e)?H(e.value):JSON.stringify(e,sr,2):String(e),sr=(e,t)=>rr(t)?sr(e,t.value):Wt(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[i,o],r)=>(n[Ji(i,r)+" =>"]=o,n),{})}:fi(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Ji(n))}:it(t)?Ji(t):de(t)&&!W(t)&&!pi(t)?String(t):t,Ji=(e,t="")=>{var n;return it(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function $a(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var Pe,An=class{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Pe,!t&&Pe&&(this.index=(Pe.scopes||(Pe.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){let n=Pe;try{return Pe=this,t()}finally{Pe=n}}}on(){++this._on===1&&(this.prevScope=Pe,Pe=this)}off(){this._on>0&&--this._on===0&&(Pe=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,i=this.scopes.length;n<i;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){let o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}};function cr(){return Pe}var ue;var no=new WeakSet,un=class{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Pe&&Pe.active&&Pe.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,no.has(this)&&(no.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||dr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,ar(this),fr(this);let t=ue,n=ot;ue=this,ot=!0;try{return this.fn()}finally{hr(this),ue=t,ot=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)bo(t);this.deps=this.depsTail=void 0,ar(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?no.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ro(this)&&this.run()}get dirty(){return ro(this)}},ur=0,Tn,Vn;function dr(e,t=!1){if(e.flags|=8,t){e.next=Vn,Vn=e;return}e.next=Tn,Tn=e}function po(){ur++}function mo(){if(--ur>0)return;if(Vn){let t=Vn;for(Vn=void 0;t;){let n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Tn;){let t=Tn;for(Tn=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){e||(e=i)}t=n}}if(e)throw e}function fr(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function hr(e){let t,n=e.depsTail,i=n;for(;i;){let o=i.prevDep;i.version===-1?(i===n&&(n=o),bo(i),Ha(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=o}e.deps=t,e.depsTail=n}function ro(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(pr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function pr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Mn)||(e.globalVersion=Mn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!ro(e))))return;e.flags|=2;let t=e.dep,n=ue,i=ot;ue=e,ot=!0;try{fr(e);let o=e.fn(e._value);(t.version===0||lt(o,e._value))&&(e.flags|=128,e._value=o,t.version++)}catch(o){throw t.version++,o}finally{ue=n,ot=i,hr(e),e.flags&=-3}}function bo(e,t=!1){let{dep:n,prevSub:i,nextSub:o}=e;if(i&&(i.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=i,e.nextSub=void 0),n.subs===e&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)bo(r,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Ha(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var ot=!0,mr=[];function wt(){mr.push(ot),ot=!1}function xt(){let e=mr.pop();ot=e===void 0?!0:e}function ar(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let n=ue;ue=void 0;try{t()}finally{ue=n}}}var Mn=0,so=class{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Ln=class{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!ue||!ot||ue===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ue)n=this.activeLink=new so(ue,this),ue.deps?(n.prevDep=ue.depsTail,ue.depsTail.nextDep=n,ue.depsTail=n):ue.deps=ue.depsTail=n,br(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=ue.depsTail,n.nextDep=void 0,ue.depsTail.nextDep=n,ue.depsTail=n,ue.deps===n&&(ue.deps=i)}return n}trigger(t){this.version++,Mn++,this.notify(t)}notify(t){po();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{mo()}}};function br(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)br(i)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var ao=new WeakMap,Gt=Symbol(""),lo=Symbol(""),Rn=Symbol("");function Ce(e,t,n){if(ot&&ue){let i=ao.get(e);i||ao.set(e,i=new Map);let o=i.get(n);o||(i.set(n,o=new Ln),o.map=i,o.key=n),o.track()}}function ct(e,t,n,i,o,r){let s=ao.get(e);if(!s){Mn++;return}let a=l=>{l&&l.trigger()};if(po(),t==="clear")s.forEach(a);else{let l=W(e),p=l&&mi(n);if(l&&n==="length"){let u=Number(i);s.forEach((v,m)=>{(m==="length"||m===Rn||!it(m)&&m>=u)&&a(v)})}else switch((n!==void 0||s.has(void 0))&&a(s.get(n)),p&&a(s.get(Rn)),t){case"add":l?p&&a(s.get("length")):(a(s.get(Gt)),Wt(e)&&a(s.get(lo)));break;case"delete":l||(a(s.get(Gt)),Wt(e)&&a(s.get(lo)));break;case"set":Wt(e)&&a(s.get(Gt));break}}mo()}function cn(e){let t=Q(e);return t===e?t:(Ce(t,"iterate",Rn),Ie(e)?t:t.map(xe))}function In(e){return Ce(e=Q(e),"iterate",Rn),e}var Ba={__proto__:null,[Symbol.iterator](){return io(this,Symbol.iterator,xe)},concat(...e){return cn(this).concat(...e.map(t=>W(t)?cn(t):t))},entries(){return io(this,"entries",e=>(e[1]=xe(e[1]),e))},every(e,t){return _t(this,"every",e,t,void 0,arguments)},filter(e,t){return _t(this,"filter",e,t,n=>n.map(xe),arguments)},find(e,t){return _t(this,"find",e,t,xe,arguments)},findIndex(e,t){return _t(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return _t(this,"findLast",e,t,xe,arguments)},findLastIndex(e,t){return _t(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return _t(this,"forEach",e,t,void 0,arguments)},includes(...e){return oo(this,"includes",e)},indexOf(...e){return oo(this,"indexOf",e)},join(e){return cn(this).join(e)},lastIndexOf(...e){return oo(this,"lastIndexOf",e)},map(e,t){return _t(this,"map",e,t,void 0,arguments)},pop(){return Dn(this,"pop")},push(...e){return Dn(this,"push",e)},reduce(e,...t){return lr(this,"reduce",e,t)},reduceRight(e,...t){return lr(this,"reduceRight",e,t)},shift(){return Dn(this,"shift")},some(e,t){return _t(this,"some",e,t,void 0,arguments)},splice(...e){return Dn(this,"splice",e)},toReversed(){return cn(this).toReversed()},toSorted(e){return cn(this).toSorted(e)},toSpliced(...e){return cn(this).toSpliced(...e)},unshift(...e){return Dn(this,"unshift",e)},values(){return io(this,"values",xe)}};function io(e,t,n){let i=In(e),o=i[t]();return i!==e&&!Ie(e)&&(o._next=o.next,o.next=()=>{let r=o._next();return r.done||(r.value=n(r.value)),r}),o}var za=Array.prototype;function _t(e,t,n,i,o,r){let s=In(e),a=s!==e&&!Ie(e),l=s[t];if(l!==za[t]){let v=l.apply(e,r);return a?xe(v):v}let p=n;s!==e&&(a?p=function(v,m){return n.call(this,xe(v),m,e)}:n.length>2&&(p=function(v,m){return n.call(this,v,m,e)}));let u=l.call(s,p,i);return a&&o?o(u):u}function lr(e,t,n,i){let o=In(e),r=n;return o!==e&&(Ie(e)?n.length>3&&(r=function(s,a,l){return n.call(this,s,a,l,e)}):r=function(s,a,l){return n.call(this,s,xe(a),l,e)}),o[t](r,...i)}function oo(e,t,n){let i=Q(e);Ce(i,"iterate",Rn);let o=i[t](...n);return(o===-1||o===!1)&&Fn(n[0])?(n[0]=Q(n[0]),i[t](...n)):o}function Dn(e,t,n=[]){wt(),po();let i=Q(e)[t].apply(e,n);return mo(),xt(),i}var Ua=rn("__proto__,__v_isRef,__isVue"),gr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(it));function ja(e){it(e)||(e=String(e));let t=Q(this);return Ce(t,"has",e),t.hasOwnProperty(e)}var xi=class{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,i){if(n==="__v_skip")return t.__v_skip;let o=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!o;if(n==="__v_isReadonly")return o;if(n==="__v_isShallow")return r;if(n==="__v_raw")return i===(o?r?Qa:_r:r?yr:vr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;let s=W(t);if(!o){let l;if(s&&(l=Ba[n]))return l;if(n==="hasOwnProperty")return ja}let a=Reflect.get(t,n,Oe(t)?t:i);if((it(n)?gr.has(n):Ua(n))||(o||Ce(t,"get",n),r))return a;if(Oe(a)){let l=s&&mi(n)?a:a.value;return o&&de(l)?Ni(l):l}return de(a)?o?Ni(a):rt(a):a}},Ei=class extends xi{constructor(t=!1){super(!1,t)}set(t,n,i,o){let r=t[n];if(!this._isShallow){let l=dt(r);if(!Ie(i)&&!dt(i)&&(r=Q(r),i=Q(i)),!W(t)&&Oe(r)&&!Oe(i))return l||(r.value=i),!0}let s=W(t)&&mi(n)?Number(n)<t.length:te(t,n),a=Reflect.set(t,n,i,Oe(t)?t:o);return t===Q(o)&&(s?lt(i,r)&&ct(t,"set",n,i,r):ct(t,"add",n,i)),a}deleteProperty(t,n){let i=te(t,n),o=t[n],r=Reflect.deleteProperty(t,n);return r&&i&&ct(t,"delete",n,void 0,o),r}has(t,n){let i=Reflect.has(t,n);return(!it(n)||!gr.has(n))&&Ce(t,"has",n),i}ownKeys(t){return Ce(t,"iterate",W(t)?"length":Gt),Reflect.ownKeys(t)}},co=class extends xi{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}},Ka=new Ei,qa=new co,Wa=new Ei(!0);var uo=e=>e,yi=e=>Reflect.getPrototypeOf(e);function Ya(e,t,n){return function(...i){let o=this.__v_raw,r=Q(o),s=Wt(r),a=e==="entries"||e===Symbol.iterator&&s,l=e==="keys"&&s,p=o[e](...i),u=n?uo:t?Pn:xe;return!t&&Ce(r,"iterate",l?lo:Gt),{next(){let{value:v,done:m}=p.next();return m?{value:v,done:m}:{value:a?[u(v[0]),u(v[1])]:u(v),done:m}},[Symbol.iterator](){return this}}}}function _i(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Ga(e,t){let n={get(o){let r=this.__v_raw,s=Q(r),a=Q(o);e||(lt(o,a)&&Ce(s,"get",o),Ce(s,"get",a));let{has:l}=yi(s),p=t?uo:e?Pn:xe;if(l.call(s,o))return p(r.get(o));if(l.call(s,a))return p(r.get(a));r!==s&&r.get(o)},get size(){let o=this.__v_raw;return!e&&Ce(Q(o),"iterate",Gt),o.size},has(o){let r=this.__v_raw,s=Q(r),a=Q(o);return e||(lt(o,a)&&Ce(s,"has",o),Ce(s,"has",a)),o===a?r.has(o):r.has(o)||r.has(a)},forEach(o,r){let s=this,a=s.__v_raw,l=Q(a),p=t?uo:e?Pn:xe;return!e&&Ce(l,"iterate",Gt),a.forEach((u,v)=>o.call(r,p(u),p(v),s))}};return Te(n,e?{add:_i("add"),set:_i("set"),delete:_i("delete"),clear:_i("clear")}:{add(o){!t&&!Ie(o)&&!dt(o)&&(o=Q(o));let r=Q(this);return yi(r).has.call(r,o)||(r.add(o),ct(r,"add",o,o)),this},set(o,r){!t&&!Ie(r)&&!dt(r)&&(r=Q(r));let s=Q(this),{has:a,get:l}=yi(s),p=a.call(s,o);p||(o=Q(o),p=a.call(s,o));let u=l.call(s,o);return s.set(o,r),p?lt(r,u)&&ct(s,"set",o,r,u):ct(s,"add",o,r),this},delete(o){let r=Q(this),{has:s,get:a}=yi(r),l=s.call(r,o);l||(o=Q(o),l=s.call(r,o));let p=a?a.call(r,o):void 0,u=r.delete(o);return l&&ct(r,"delete",o,void 0,p),u},clear(){let o=Q(this),r=o.size!==0,s=void 0,a=o.clear();return r&&ct(o,"clear",void 0,void 0,s),a}}),["keys","values","entries",Symbol.iterator].forEach(o=>{n[o]=Ya(o,e,t)}),n}function go(e,t){let n=Ga(e,t);return(i,o,r)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?i:Reflect.get(te(n,o)&&o in i?n:i,o,r)}var Za={get:go(!1,!1)},Ja={get:go(!1,!0)},Xa={get:go(!0,!1)};var vr=new WeakMap,yr=new WeakMap,_r=new WeakMap,Qa=new WeakMap;function el(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function tl(e){return e.__v_skip||!Object.isExtensible(e)?0:el(eo(e))}function rt(e){return dt(e)?e:yo(e,!1,Ka,Za,vr)}function vo(e){return yo(e,!1,Wa,Ja,yr)}function Ni(e){return yo(e,!0,qa,Xa,_r)}function yo(e,t,n,i,o){if(!de(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;let r=tl(e);if(r===0)return e;let s=o.get(e);if(s)return s;let a=new Proxy(e,r===2?i:n);return o.set(e,a),a}function Mt(e){return dt(e)?Mt(e.__v_raw):!!(e&&e.__v_isReactive)}function dt(e){return!!(e&&e.__v_isReadonly)}function Ie(e){return!!(e&&e.__v_isShallow)}function Fn(e){return e?!!e.__v_raw:!1}function Q(e){let t=e&&e.__v_raw;return t?Q(t):e}function _o(e){return!te(e,"__v_skip")&&Object.isExtensible(e)&&gi(e,"__v_skip",!0),e}var xe=e=>de(e)?rt(e):e,Pn=e=>de(e)?Ni(e):e;function Oe(e){return e?e.__v_isRef===!0:!1}function G(e){return nl(e,!1)}function nl(e,t){return Oe(e)?e:new fo(e,t)}var fo=class{constructor(t,n){this.dep=new Ln,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Q(t),this._value=n?t:xe(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){let n=this._rawValue,i=this.__v_isShallow||Ie(t)||dt(t);t=i?t:Q(t),lt(t,n)&&(this._rawValue=t,this._value=i?t:xe(t),this.dep.trigger())}};function ce(e){return Oe(e)?e.value:e}var il={get:(e,t,n)=>t==="__v_raw"?e:ce(Reflect.get(e,t,n)),set:(e,t,n,i)=>{let o=e[t];return Oe(o)&&!Oe(n)?(o.value=n,!0):Reflect.set(e,t,n,i)}};function Ci(e){return Mt(e)?e:new Proxy(e,il)}var ho=class{constructor(t,n,i){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Ln(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Mn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&ue!==this)return dr(this,!0),!0}get value(){let t=this.dep.track();return pr(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}};function wr(e,t,n=!1){let i,o;return ae(e)?i=e:(i=e.get,o=e.set),new ho(i,o,n)}var wi={},ki=new WeakMap,Yt;function xr(e,t=!1,n=Yt){if(n){let i=ki.get(n);i||ki.set(n,i=[]),i.push(e)}}function Er(e,t,n=le){let{immediate:i,deep:o,once:r,scheduler:s,augmentJob:a,call:l}=n,p=R=>{(n.onWarn||$a)("Invalid watch source: ",R,"A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.")},u=R=>o?R:Ie(R)||o===!1||o===0?ut(R,1):ut(R),v,m,x,b,N=!1,P=!1;if(Oe(e)?(m=()=>e.value,N=Ie(e)):Mt(e)?(m=()=>u(e),N=!0):W(e)?(P=!0,N=e.some(R=>Mt(R)||Ie(R)),m=()=>e.map(R=>{if(Oe(R))return R.value;if(Mt(R))return u(R);if(ae(R))return l?l(R,2):R()})):ae(e)?t?m=l?()=>l(e,2):e:m=()=>{if(x){wt();try{x()}finally{xt()}}let R=Yt;Yt=v;try{return l?l(e,3,[b]):e(b)}finally{Yt=R}}:m=nt,t&&o){let R=m,V=o===!0?1/0:o;m=()=>ut(R(),V)}let K=cr(),L=()=>{v.stop(),K&&K.active&&di(K.effects,v)};if(r&&t){let R=t;t=(...V)=>{R(...V),L()}}let q=P?new Array(e.length).fill(wi):wi,ne=R=>{if(!(!(v.flags&1)||!v.dirty&&!R))if(t){let V=v.run();if(o||N||(P?V.some((Ne,Y)=>lt(Ne,q[Y])):lt(V,q))){x&&x();let Ne=Yt;Yt=v;try{let Y=[V,q===wi?void 0:P&&q[0]===wi?[]:q,b];q=V,l?l(t,3,Y):t(...Y)}finally{Yt=Ne}}}else v.run()};return a&&a(ne),v=new un(m),v.scheduler=s?()=>s(ne,!1):ne,b=R=>xr(R,!1,v),x=v.onStop=()=>{let R=ki.get(v);if(R){if(l)l(R,4);else for(let V of R)V();ki.delete(v)}},t?i?ne(!0):q=v.run():s?s(ne.bind(null,!0),!0):v.run(),L.pause=v.pause.bind(v),L.resume=v.resume.bind(v),L.stop=L,L}function ut(e,t=1/0,n){if(t<=0||!de(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Oe(e))ut(e.value,t,n);else if(W(e))for(let i=0;i<e.length;i++)ut(e[i],t,n);else if(fi(e)||Wt(e))e.forEach(i=>{ut(i,t,n)});else if(pi(e)){for(let i in e)ut(e[i],t,n);for(let i of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,i)&&ut(e[i],t,n)}return e}/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Wn(e,t,n,i){try{return i?e(...i):e()}catch(o){Pi(o,t,n)}}function st(e,t,n,i){if(ae(e)){let o=Wn(e,t,n,i);return o&&Qi(o)&&o.catch(r=>{Pi(r,t,n)}),o}if(W(e)){let o=[];for(let r=0;r<e.length;r++)o.push(st(e[r],t,n,i));return o}}function Pi(e,t,n,i=!0){let o=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||le;if(t){let a=t.parent,l=t.proxy,p=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){let u=a.ec;if(u){for(let v=0;v<u.length;v++)if(u[v](e,l,p)===!1)return}a=a.parent}if(r){wt(),Wn(r,null,10,[e,l,p]),xt();return}}al(e,n,o,i,s)}function al(e,t,n,i=!0,o=!1){if(o)throw e;console.error(e)}var Le=[],ht=-1,fn=[],Lt=null,dn=0,Lr=Promise.resolve(),Di=null;function Ft(e){let t=Di||Lr;return e?t.then(this?e.bind(this):e):t}function ll(e){let t=ht+1,n=Le.length;for(;t<n;){let i=t+n>>>1,o=Le[i],r=jn(o);r<e||r===e&&o.flags&2?t=i+1:n=i}return t}function So(e){if(!(e.flags&1)){let t=jn(e),n=Le[Le.length-1];!n||!(e.flags&2)&&t>=jn(n)?Le.push(e):Le.splice(ll(t),0,e),e.flags|=1,Rr()}}function Rr(){Di||(Di=Lr.then(Fr))}function Pr(e){W(e)?fn.push(...e):Lt&&e.id===-1?Lt.splice(dn+1,0,e):e.flags&1||(fn.push(e),e.flags|=1),Rr()}function Nr(e,t,n=ht+1){for(;n<Le.length;n++){let i=Le[n];if(i&&i.flags&2){if(e&&i.id!==e.uid)continue;Le.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Ir(e){if(fn.length){let t=[...new Set(fn)].sort((n,i)=>jn(n)-jn(i));if(fn.length=0,Lt){Lt.push(...t);return}for(Lt=t,dn=0;dn<Lt.length;dn++){let n=Lt[dn];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Lt=null,dn=0}}var jn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Fr(e){let t=nt;try{for(ht=0;ht<Le.length;ht++){let n=Le[ht];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),Wn(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;ht<Le.length;ht++){let n=Le[ht];n&&(n.flags&=-2)}ht=-1,Le.length=0,Ir(e),Di=null,(Le.length||fn.length)&&Fr(e)}}var Ze=null,$r=null;function Ti(e){let t=Ze;return Ze=e,$r=e&&e.type.__scopeId||null,t}function $t(e,t=Ze,n){if(!t||e._n)return e;let i=(...o)=>{i._d&&Mi(-1);let r=Ti(t),s;try{s=e(...o)}finally{Ti(r),i._d&&Mi(1)}return s};return i._n=!0,i._c=!0,i._d=!0,i}function Ii(e,t){if(Ze===null)return e;let n=Hi(Ze),i=e.dirs||(e.dirs=[]);for(let o=0;o<t.length;o++){let[r,s,a,l=le]=t[o];r&&(ae(r)&&(r={mounted:r,updated:r}),r.deep&&ut(s),i.push({dir:r,instance:n,value:s,oldValue:void 0,arg:a,modifiers:l}))}return e}function Zt(e,t,n,i){let o=e.dirs,r=t&&t.dirs;for(let s=0;s<o.length;s++){let a=o[s];r&&(a.oldValue=r[s].value);let l=a.dir[i];l&&(wt(),st(l,n,8,[e.el,a,e,t]),xt())}}var cl=Symbol("_vte"),Hr=e=>e.__isTeleport;var Et=Symbol("_leaveCb"),Oi=Symbol("_enterCb");function Br(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Ht(()=>{e.isMounted=!0}),Yn(()=>{e.isUnmounting=!0}),e}var Ge=[Function,Array],Do={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Ge,onEnter:Ge,onAfterEnter:Ge,onEnterCancelled:Ge,onBeforeLeave:Ge,onLeave:Ge,onAfterLeave:Ge,onLeaveCancelled:Ge,onBeforeAppear:Ge,onAppear:Ge,onAfterAppear:Ge,onAppearCancelled:Ge},zr=e=>{let t=e.subTree;return t.component?zr(t.component):t},ul={name:"BaseTransition",props:Do,setup(e,{slots:t}){let n=Ro(),i=Br();return()=>{let o=t.default&&To(t.default(),!0);if(!o||!o.length)return;let r=Ur(o),s=Q(e),{mode:a}=s;if(i.isLeaving)return wo(r);let l=kr(r);if(!l)return wo(r);let p=Vi(l,s,i,n,v=>p=v);l.type!==Re&&pn(l,p);let u=n.subTree&&kr(n.subTree);if(u&&u.type!==Re&&!Xt(u,l)&&zr(n).type!==Re){let v=Vi(u,s,i,n);if(pn(u,v),a==="out-in"&&l.type!==Re)return i.isLeaving=!0,v.afterLeave=()=>{i.isLeaving=!1,n.job.flags&8||n.update(),delete v.afterLeave,u=void 0},wo(r);a==="in-out"&&l.type!==Re?v.delayLeave=(m,x,b)=>{let N=Kr(i,u);N[String(u.key)]=u,m[Et]=()=>{x(),m[Et]=void 0,delete p.delayedLeave,u=void 0},p.delayedLeave=()=>{b(),delete p.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return r}}};function Ur(e){let t=e[0];if(e.length>1){let n=!1;for(let i of e)if(i.type!==Re){t=i,n=!0;break}}return t}var jr=ul;function Kr(e,t){let{leavingVNodes:n}=e,i=n.get(t.type);return i||(i=Object.create(null),n.set(t.type,i)),i}function Vi(e,t,n,i,o){let{appear:r,mode:s,persisted:a=!1,onBeforeEnter:l,onEnter:p,onAfterEnter:u,onEnterCancelled:v,onBeforeLeave:m,onLeave:x,onAfterLeave:b,onLeaveCancelled:N,onBeforeAppear:P,onAppear:K,onAfterAppear:L,onAppearCancelled:q}=t,ne=String(e.key),R=Kr(n,e),V=(B,se)=>{B&&st(B,i,9,se)},Ne=(B,se)=>{let ee=se[1];V(B,se),W(B)?B.every(M=>M.length<=1)&&ee():B.length<=1&&ee()},Y={mode:s,persisted:a,beforeEnter(B){let se=l;if(!n.isMounted)if(r)se=P||l;else return;B[Et]&&B[Et](!0);let ee=R[ne];ee&&Xt(e,ee)&&ee.el[Et]&&ee.el[Et](),V(se,[B])},enter(B){let se=p,ee=u,M=v;if(!n.isMounted)if(r)se=K||p,ee=L||u,M=q||v;else return;let ie=!1,pe=B[Oi]=Ae=>{ie||(ie=!0,Ae?V(M,[B]):V(ee,[B]),Y.delayedLeave&&Y.delayedLeave(),B[Oi]=void 0)};se?Ne(se,[B,pe]):pe()},leave(B,se){let ee=String(e.key);if(B[Oi]&&B[Oi](!0),n.isUnmounting)return se();V(m,[B]);let M=!1,ie=B[Et]=pe=>{M||(M=!0,se(),pe?V(N,[B]):V(b,[B]),B[Et]=void 0,R[ee]===e&&delete R[ee])};R[ee]=e,x?Ne(x,[B,ie]):ie()},clone(B){let se=Vi(B,t,n,i,o);return o&&o(se),se}};return Y}function wo(e){if(Vo(e))return e=Pt(e),e.children=null,e}function kr(e){if(!Vo(e))return Hr(e.type)&&e.children?Ur(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ae(n.default))return n.default()}}function pn(e,t){e.shapeFlag&6&&e.component?(e.transition=t,pn(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function To(e,t=!1,n){let i=[],o=0;for(let r=0;r<e.length;r++){let s=e[r],a=n==null?s.key:String(n)+String(s.key!=null?s.key:r);s.type===J?(s.patchFlag&128&&o++,i=i.concat(To(s.children,t,a))):(t||s.type!==Re)&&i.push(a!=null?Pt(s,{key:a}):s)}if(o>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function dl(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}var Ai=new WeakMap;function $n(e,t,n,i,o=!1){if(W(e)){e.forEach((N,P)=>$n(N,t&&(W(t)?t[P]:t),n,i,o));return}if(Hn(i)&&!o){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&$n(e,t,n,i.component.subTree);return}let r=i.shapeFlag&4?Hi(i.component):i.el,s=o?null:r,{i:a,r:l}=e,p=t&&t.r,u=a.refs===le?a.refs={}:a.refs,v=a.setupState,m=Q(v),x=v===le?Xi:N=>te(m,N),b=N=>!0;if(p!=null&&p!==l){if(Cr(t),me(p))u[p]=null,x(p)&&(v[p]=null);else if(Oe(p)){b(p)&&(p.value=null);let N=t;N.k&&(u[N.k]=null)}}if(ae(l))Wn(l,a,12,[s,u]);else{let N=me(l),P=Oe(l);if(N||P){let K=()=>{if(e.f){let L=N?x(l)?v[l]:u[l]:b(l)||!e.k?l.value:u[e.k];if(o)W(L)&&di(L,r);else if(W(L))L.includes(r)||L.push(r);else if(N)u[l]=[r],x(l)&&(v[l]=u[l]);else{let q=[r];b(l)&&(l.value=q),e.k&&(u[e.k]=q)}}else N?(u[l]=s,x(l)&&(v[l]=s)):P&&(b(l)&&(l.value=s),e.k&&(u[e.k]=s))};if(s){let L=()=>{K(),Ai.delete(e)};L.id=-1,Ai.set(e,L),ze(L,n)}else Cr(e),K()}}}function Cr(e){let t=Ai.get(e);t&&(t.flags|=8,Ai.delete(e))}var Mh=Sn().requestIdleCallback||(e=>setTimeout(e,1)),Lh=Sn().cancelIdleCallback||(e=>clearTimeout(e));var Hn=e=>!!e.type.__asyncLoader;var Vo=e=>e.type.__isKeepAlive;function fl(e,t,n=It,i=!1){if(n){let o=n[e]||(n[e]=[]),r=t.__weh||(t.__weh=(...s)=>{wt();let a=Po(n),l=st(t,n,e,s);return a(),xt(),l});return i?o.unshift(r):o.push(r),r}}var Nt=e=>(t,n=It)=>{(!qn||e==="sp")&&fl(e,(...i)=>t(...i),n)},Rh=Nt("bm"),Ht=Nt("m"),hl=Nt("bu"),pl=Nt("u"),Yn=Nt("bum"),ml=Nt("um"),Ph=Nt("sp"),Ih=Nt("rtg"),Fh=Nt("rtc");var bl=Symbol.for("v-ndc");function be(e,t,n,i){let o,r=n&&n[i],s=W(e);if(s||me(e)){let a=s&&Mt(e),l=!1,p=!1;a&&(l=!Ie(e),p=dt(e),e=In(e)),o=new Array(e.length);for(let u=0,v=e.length;u<v;u++)o[u]=t(l?p?Pn(xe(e[u])):xe(e[u]):e[u],u,void 0,r&&r[u])}else if(typeof e=="number"){o=new Array(e);for(let a=0;a<e;a++)o[a]=t(a+1,a,void 0,r&&r[a])}else if(de(e))if(e[Symbol.iterator])o=Array.from(e,(a,l)=>t(a,l,void 0,r&&r[l]));else{let a=Object.keys(e);o=new Array(a.length);for(let l=0,p=a.length;l<p;l++){let u=a[l];o[l]=t(e[u],u,l,r&&r[l])}}else o=[];return n&&(n[i]=o),o}var ko=e=>e?ss(e)?Hi(e):ko(e.parent):null,Bn=Te(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>ko(e.parent),$root:e=>ko(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>e.type,$forceUpdate:e=>e.f||(e.f=()=>{So(e.update)}),$nextTick:e=>e.n||(e.n=Ft.bind(e.proxy)),$watch:e=>nt});var xo=(e,t)=>e!==le&&!e.__isScriptSetup&&te(e,t),gl={get({_:e},t){if(t==="__v_skip")return!0;let{ctx:n,setupState:i,data:o,props:r,accessCache:s,type:a,appContext:l}=e,p;if(t[0]!=="$"){let x=s[t];if(x!==void 0)switch(x){case 1:return i[t];case 2:return o[t];case 4:return n[t];case 3:return r[t]}else{if(xo(i,t))return s[t]=1,i[t];if(o!==le&&te(o,t))return s[t]=2,o[t];if((p=e.propsOptions[0])&&te(p,t))return s[t]=3,r[t];if(n!==le&&te(n,t))return s[t]=4,n[t];s[t]=0}}let u=Bn[t],v,m;if(u)return t==="$attrs"&&Ce(e.attrs,"get",""),u(e);if((v=a.__cssModules)&&(v=v[t]))return v;if(n!==le&&te(n,t))return s[t]=4,n[t];if(m=l.config.globalProperties,te(m,t))return m[t]},set({_:e},t,n){let{data:i,setupState:o,ctx:r}=e;return xo(o,t)?(o[t]=n,!0):i!==le&&te(i,t)?(i[t]=n,!0):te(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(r[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:i,appContext:o,propsOptions:r,type:s}},a){let l,p;return!!(n[a]||e!==le&&a[0]!=="$"&&te(e,a)||xo(t,a)||(l=r[0])&&te(l,a)||te(i,a)||te(Bn,a)||te(o.config.globalProperties,a)||(p=s.__cssModules)&&p[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:te(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function qr(){return{app:null,config:{isNativeTag:Xi,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var vl=0;function yl(e,t){return function(i,o=null){ae(i)||(i=Te({},i)),o!=null&&!de(o)&&(o=null);let r=qr(),s=new WeakSet,a=[],l=!1,p=r.app={_uid:vl++,_component:i,_props:o,_container:null,_context:r,_instance:null,version:ec,get config(){return r.config},set config(u){},use(u,...v){return s.has(u)||(u&&ae(u.install)?(s.add(u),u.install(p,...v)):ae(u)&&(s.add(u),u(p,...v))),p},mixin(u){return p},component(u,v){return v?(r.components[u]=v,p):r.components[u]},directive(u,v){return v?(r.directives[u]=v,p):r.directives[u]},mount(u,v,m){if(!l){let x=p._ceVNode||z(i,o);return x.appContext=r,m===!0?m="svg":m===!1&&(m=void 0),v&&t?t(x,u):e(x,u,m),l=!0,p._container=u,u.__vue_app__=p,Hi(x.component)}},onUnmount(u){a.push(u)},unmount(){l&&(st(a,p._instance,16),e(null,p._container),delete p._container.__vue_app__)},provide(u,v){return r.provides[u]=v,p},runWithContext(u){let v=hn;hn=p;try{return u()}finally{hn=v}}};return p}}var hn=null;function _l(e,t,n=!1){let i=Ro();if(i||hn){let o=hn?hn._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return n&&ae(t)?t.call(i&&i.proxy):t}}var Wr={},Yr=()=>Object.create(Wr),Gr=e=>Object.getPrototypeOf(e)===Wr;function wl(e,t,n,i=!1){let o={},r=Yr();e.propsDefaults=Object.create(null),Zr(e,t,o,r);for(let s in e.propsOptions[0])s in o||(o[s]=void 0);n?e.props=i?o:vo(o):e.type.props?e.props=o:e.props=r,e.attrs=r}function xl(e,t,n,i){let{props:o,attrs:r,vnode:{patchFlag:s}}=e,a=Q(o),[l]=e.propsOptions,p=!1;if((i||s>0)&&!(s&16)){if(s&8){let u=e.vnode.dynamicProps;for(let v=0;v<u.length;v++){let m=u[v];if(Fi(e.emitsOptions,m))continue;let x=t[m];if(l)if(te(r,m))x!==r[m]&&(r[m]=x,p=!0);else{let b=We(m);o[b]=Co(l,a,b,x,e,!1)}else x!==r[m]&&(r[m]=x,p=!0)}}}else{Zr(e,t,o,r)&&(p=!0);let u;for(let v in a)(!t||!te(t,v)&&((u=yt(v))===v||!te(t,u)))&&(l?n&&(n[v]!==void 0||n[u]!==void 0)&&(o[v]=Co(l,a,v,void 0,e,!0)):delete o[v]);if(r!==a)for(let v in r)(!t||!te(t,v))&&(delete r[v],p=!0)}p&&ct(e.attrs,"set","")}function Zr(e,t,n,i){let[o,r]=e.propsOptions,s=!1,a;if(t)for(let l in t){if(an(l))continue;let p=t[l],u;o&&te(o,u=We(l))?!r||!r.includes(u)?n[u]=p:(a||(a={}))[u]=p:Fi(e.emitsOptions,l)||(!(l in i)||p!==i[l])&&(i[l]=p,s=!0)}if(r){let l=Q(n),p=a||le;for(let u=0;u<r.length;u++){let v=r[u];n[v]=Co(o,l,v,p[v],e,!te(p,v))}}return s}function Co(e,t,n,i,o,r){let s=e[n];if(s!=null){let a=te(s,"default");if(a&&i===void 0){let l=s.default;if(s.type!==Function&&!s.skipFactory&&ae(l)){let{propsDefaults:p}=o;if(n in p)i=p[n];else{let u=Po(o);i=p[n]=l.call(null,t),u()}}else i=l;o.ce&&o.ce._setProp(n,i)}s[0]&&(r&&!a?i=!1:s[1]&&(i===""||i===yt(n))&&(i=!0))}return i}function El(e,t,n=!1){let i=t.propsCache,o=i.get(e);if(o)return o;let r=e.props,s={},a=[];if(!r&&!!1)return de(e)&&i.set(e,qt),qt;if(W(r))for(let u=0;u<r.length;u++){let v=We(r[u]);Or(v)&&(s[v]=le)}else if(r)for(let u in r){let v=We(u);if(Or(v)){let m=r[u],x=s[v]=W(m)||ae(m)?{type:m}:Te({},m),b=x.type,N=!1,P=!0;if(W(b))for(let K=0;K<b.length;++K){let L=b[K],q=ae(L)&&L.name;if(q==="Boolean"){N=!0;break}else q==="String"&&(P=!1)}else N=ae(b)&&b.name==="Boolean";x[0]=N,x[1]=P,(N||te(x,"default"))&&a.push(v)}}let p=[s,a];return de(e)&&i.set(e,p),p}function Or(e){return e[0]!=="$"&&!an(e)}var Ao=e=>e==="_"||e==="_ctx"||e==="$stable",Mo=e=>W(e)?e.map(pt):[pt(e)],Nl=(e,t,n)=>{if(t._n)return t;let i=$t((...o)=>Mo(t(...o)),n);return i._c=!1,i},Jr=(e,t,n)=>{let i=e._ctx;for(let o in e){if(Ao(o))continue;let r=e[o];if(ae(r))t[o]=Nl(o,r,i);else if(r!=null){let s=Mo(r);t[o]=()=>s}}},Xr=(e,t)=>{let n=Mo(t);e.slots.default=()=>n},Qr=(e,t,n)=>{for(let i in t)(n||!Ao(i))&&(e[i]=t[i])},kl=(e,t,n)=>{let i=e.slots=Yr();if(e.vnode.shapeFlag&32){let o=t._;o?(Qr(i,t,n),n&&gi(i,"_",o,!0)):Jr(t,i)}else t&&Xr(e,t)},Cl=(e,t,n)=>{let{vnode:i,slots:o}=e,r=!0,s=le;if(i.shapeFlag&32){let a=t._;a?n&&a===1?r=!1:Qr(o,t,n):(r=!t.$stable,Jr(t,o)),s=t}else t&&(Xr(e,t),s={default:1});if(r)for(let a in o)!Ao(a)&&s[a]==null&&delete o[a]};function Ol(){let e=[]}var ze=Bl;function es(e){return Sl(e)}function Sl(e,t){Ol();let n=Sn();n.__VUE__=!0;let{insert:i,remove:o,patchProp:r,createElement:s,createText:a,createComment:l,setText:p,setElementText:u,parentNode:v,nextSibling:m,setScopeId:x=nt,insertStaticContent:b}=e,N=(c,f,h,g=null,y=null,k=null,D=void 0,S=null,T=!!f.dynamicChildren)=>{if(c===f)return;c&&!Xt(c,f)&&(g=vt(c),_e(c,y,k,!0),c=null),f.patchFlag===-2&&(T=!1,f.dynamicChildren=null);let{type:O,ref:$,shapeFlag:A}=f;switch(O){case $i:P(c,f,h,g);break;case Re:K(c,f,h,g);break;case zn:c==null&&L(f,h,g,D);break;case J:ie(c,f,h,g,y,k,D,S,T);break;default:A&1?V(c,f,h,g,y,k,D,S,T):A&6?pe(c,f,h,g,y,k,D,S,T):(A&64||A&128)&&O.process(c,f,h,g,y,k,D,S,T,He)}$!=null&&y?$n($,c&&c.ref,k,f||c,!f):$==null&&c&&c.ref!=null&&$n(c.ref,null,k,c,!0)},P=(c,f,h,g)=>{if(c==null)i(f.el=a(f.children),h,g);else{let y=f.el=c.el;f.children!==c.children&&p(y,f.children)}},K=(c,f,h,g)=>{c==null?i(f.el=l(f.children||""),h,g):f.el=c.el},L=(c,f,h,g)=>{[c.el,c.anchor]=b(c.children,f,h,g,c.el,c.anchor)},q=(c,f,h,g)=>{if(f.children!==c.children){let y=m(c.anchor);R(c),[f.el,f.anchor]=b(f.children,h,y,g)}else f.el=c.el,f.anchor=c.anchor},ne=({el:c,anchor:f},h,g)=>{let y;for(;c&&c!==f;)y=m(c),i(c,h,g),c=y;i(f,h,g)},R=({el:c,anchor:f})=>{let h;for(;c&&c!==f;)h=m(c),o(c),c=h;o(f)},V=(c,f,h,g,y,k,D,S,T)=>{f.type==="svg"?D="svg":f.type==="math"&&(D="mathml"),c==null?Ne(f,h,g,y,k,D,S,T):se(c,f,y,k,D,S,T)},Ne=(c,f,h,g,y,k,D,S)=>{let T,O,{props:$,shapeFlag:A,transition:I,dirs:U}=c;if(T=c.el=s(c.type,k,$&&$.is,$),A&8?u(T,c.children):A&16&&B(c.children,T,null,g,y,Eo(c,k),D,S),U&&Zt(c,null,g,"created"),Y(T,c,c.scopeId,D,g),$){for(let oe in $)oe!=="value"&&!an(oe)&&r(T,oe,null,$[oe],k,g);"value"in $&&r(T,"value",null,$.value,k),(O=$.onVnodeBeforeMount)&&ft(O,g,c)}U&&Zt(c,null,g,"beforeMount");let Z=Dl(y,I);Z&&I.beforeEnter(T),i(T,f,h),((O=$&&$.onVnodeMounted)||Z||U)&&ze(()=>{O&&ft(O,g,c),Z&&I.enter(T),U&&Zt(c,null,g,"mounted")},y)},Y=(c,f,h,g,y)=>{if(h&&x(c,h),g)for(let k=0;k<g.length;k++)x(c,g[k]);if(y){let k=y.subTree;if(f===k||is(k.type)&&(k.ssContent===f||k.ssFallback===f)){let D=y.vnode;Y(c,D,D.scopeId,D.slotScopeIds,y.parent)}}},B=(c,f,h,g,y,k,D,S,T=0)=>{for(let O=T;O<c.length;O++){let $=c[O]=S?Rt(c[O]):pt(c[O]);N(null,$,f,h,g,y,k,D,S)}},se=(c,f,h,g,y,k,D)=>{let S=f.el=c.el,{patchFlag:T,dynamicChildren:O,dirs:$}=f;T|=c.patchFlag&16;let A=c.props||le,I=f.props||le,U;if(h&&Jt(h,!1),(U=I.onVnodeBeforeUpdate)&&ft(U,h,f,c),$&&Zt(f,c,h,"beforeUpdate"),h&&Jt(h,!0),(A.innerHTML&&I.innerHTML==null||A.textContent&&I.textContent==null)&&u(S,""),O?ee(c.dynamicChildren,O,S,h,g,Eo(f,y),k):D||at(c,f,S,null,h,g,Eo(f,y),k,!1),T>0){if(T&16)M(S,A,I,h,y);else if(T&2&&A.class!==I.class&&r(S,"class",null,I.class,y),T&4&&r(S,"style",A.style,I.style,y),T&8){let Z=f.dynamicProps;for(let oe=0;oe<Z.length;oe++){let re=Z[oe],Se=A[re],we=I[re];(we!==Se||re==="value")&&r(S,re,Se,we,y,h)}}T&1&&c.children!==f.children&&u(S,f.children)}else!D&&O==null&&M(S,A,I,h,y);((U=I.onVnodeUpdated)||$)&&ze(()=>{U&&ft(U,h,f,c),$&&Zt(f,c,h,"updated")},g)},ee=(c,f,h,g,y,k,D)=>{for(let S=0;S<f.length;S++){let T=c[S],O=f[S],$=T.el&&(T.type===J||!Xt(T,O)||T.shapeFlag&198)?v(T.el):h;N(T,O,$,null,g,y,k,D,!0)}},M=(c,f,h,g,y)=>{if(f!==h){if(f!==le)for(let k in f)!an(k)&&!(k in h)&&r(c,k,f[k],null,y,g);for(let k in h){if(an(k))continue;let D=h[k],S=f[k];D!==S&&k!=="value"&&r(c,k,S,D,y,g)}"value"in h&&r(c,"value",f.value,h.value,y)}},ie=(c,f,h,g,y,k,D,S,T)=>{let O=f.el=c?c.el:a(""),$=f.anchor=c?c.anchor:a(""),{patchFlag:A,dynamicChildren:I,slotScopeIds:U}=f;U&&(S=S?S.concat(U):U),c==null?(i(O,h,g),i($,h,g),B(f.children||[],h,$,y,k,D,S,T)):A>0&&A&64&&I&&c.dynamicChildren?(ee(c.dynamicChildren,I,h,y,k,D,S),(f.key!=null||y&&f===y.subTree)&&ts(c,f,!0)):at(c,f,h,$,y,k,D,S,T)},pe=(c,f,h,g,y,k,D,S,T)=>{f.slotScopeIds=S,c==null?f.shapeFlag&512?y.ctx.activate(f,h,g,D,T):Ae(f,h,g,y,k,D,T):Qe(c,f,T)},Ae=(c,f,h,g,y,k,D)=>{let S=c.component=Yl(c,g,y);if(Vo(c)&&(S.ctx.renderer=He),Gl(S,!1,D),S.asyncDep){if(y&&y.registerDep(S,ye,D),!c.el){let T=S.subTree=z(Re);K(null,T,f,h),c.placeholder=T.el}}else ye(S,c,f,h,y,k,D)},Qe=(c,f,h)=>{let g=f.component=c.component;if($l(c,f,h))if(g.asyncDep&&!g.asyncResolved){zt(g,f,h);return}else g.next=f,g.update();else f.el=c.el,g.vnode=f},ye=(c,f,h,g,y,k,D)=>{let S=()=>{if(c.isMounted){let{next:A,bu:I,u:U,parent:Z,vnode:oe}=c;{let ke=ns(c);if(ke){A&&(A.el=oe.el,zt(c,A,D)),ke.asyncDep.then(()=>{c.isUnmounted||S()});return}}let re=A,Se;Jt(c,!1),A?(A.el=oe.el,zt(c,A,D)):A=oe,I&&ln(I),(Se=A.props&&A.props.onVnodeBeforeUpdate)&&ft(Se,Z,A,oe),Jt(c,!0);let we=No(c),Be=c.subTree;c.subTree=we,N(Be,we,v(Be.el),vt(Be),c,y,k),A.el=we.el,re===null&&Hl(c,we.el),U&&ze(U,y),(Se=A.props&&A.props.onVnodeUpdated)&&ze(()=>ft(Se,Z,A,oe),y)}else{let A,{el:I,props:U}=f,{bm:Z,m:oe,parent:re,root:Se,type:we}=c,Be=Hn(f);if(Jt(c,!1),Z&&ln(Z),!Be&&(A=U&&U.onVnodeBeforeMount)&&ft(A,re,f),Jt(c,!0),I&&tt){let ke=()=>{c.subTree=No(c),tt(I,c.subTree,c,y,null)};Be&&we.__asyncHydrate?we.__asyncHydrate(I,c,ke):ke()}else{Se.ce&&Se.ce._def.shadowRoot!==!1&&Se.ce._injectChildStyle(we);let ke=c.subTree=No(c);N(null,ke,h,g,c,y,k),f.el=ke.el}if(oe&&ze(oe,y),!Be&&(A=U&&U.onVnodeMounted)){let ke=f;ze(()=>ft(A,re,ke),y)}(f.shapeFlag&256||re&&Hn(re.vnode)&&re.vnode.shapeFlag&256)&&c.a&&ze(c.a,y),c.isMounted=!0,f=h=g=null}};c.scope.on();let T=c.effect=new un(S);c.scope.off();let O=c.update=T.run.bind(T),$=c.job=T.runIfDirty.bind(T);$.i=c,$.id=c.uid,T.scheduler=()=>So($),Jt(c,!0),O()},zt=(c,f,h)=>{f.component=c;let g=c.vnode.props;c.vnode=f,c.next=null,xl(c,f.props,g,h),Cl(c,f.children,h),wt(),Nr(c),xt()},at=(c,f,h,g,y,k,D,S,T=!1)=>{let O=c&&c.children,$=c?c.shapeFlag:0,A=f.children,{patchFlag:I,shapeFlag:U}=f;if(I>0){if(I&128){Vt(O,A,h,g,y,k,D,S,T);return}else if(I&256){xn(O,A,h,g,y,k,D,S,T);return}}U&8?($&16&&qe(O,y,k),A!==O&&u(h,A)):$&16?U&16?Vt(O,A,h,g,y,k,D,S,T):qe(O,y,k,!0):($&8&&u(h,""),U&16&&B(A,h,g,y,k,D,S,T))},xn=(c,f,h,g,y,k,D,S,T)=>{c=c||qt,f=f||qt;let O=c.length,$=f.length,A=Math.min(O,$),I;for(I=0;I<A;I++){let U=f[I]=T?Rt(f[I]):pt(f[I]);N(c[I],U,h,null,y,k,D,S,T)}O>$?qe(c,y,k,!0,!1,A):B(f,h,g,y,k,D,S,T,A)},Vt=(c,f,h,g,y,k,D,S,T)=>{let O=0,$=f.length,A=c.length-1,I=$-1;for(;O<=A&&O<=I;){let U=c[O],Z=f[O]=T?Rt(f[O]):pt(f[O]);if(Xt(U,Z))N(U,Z,h,null,y,k,D,S,T);else break;O++}for(;O<=A&&O<=I;){let U=c[A],Z=f[I]=T?Rt(f[I]):pt(f[I]);if(Xt(U,Z))N(U,Z,h,null,y,k,D,S,T);else break;A--,I--}if(O>A){if(O<=I){let U=I+1,Z=U<$?f[U].el:g;for(;O<=I;)N(null,f[O]=T?Rt(f[O]):pt(f[O]),h,Z,y,k,D,S,T),O++}}else if(O>I)for(;O<=A;)_e(c[O],y,k,!0),O++;else{let U=O,Z=O,oe=new Map;for(O=Z;O<=I;O++){let C=f[O]=T?Rt(f[O]):pt(f[O]);C.key!=null&&oe.set(C.key,O)}let re,Se=0,we=I-Z+1,Be=!1,ke=0,E=new Array(we);for(O=0;O<we;O++)E[O]=0;for(O=U;O<=A;O++){let C=c[O];if(Se>=we){_e(C,y,k,!0);continue}let j;if(C.key!=null)j=oe.get(C.key);else for(re=Z;re<=I;re++)if(E[re-Z]===0&&Xt(C,f[re])){j=re;break}j===void 0?_e(C,y,k,!0):(E[j-Z]=O+1,j>=ke?ke=j:Be=!0,N(C,f[j],h,null,y,k,D,S,T),Se++)}let F=Be?Tl(E):qt;for(re=F.length-1,O=we-1;O>=0;O--){let C=Z+O,j=f[C],De=f[C+1],Me=C+1<$?De.el||De.placeholder:g;E[O]===0?N(null,j,h,Me,y,k,D,S,T):Be&&(re<0||O!==F[re]?et(j,h,Me,2):re--)}}},et=(c,f,h,g,y=null)=>{let{el:k,type:D,transition:S,children:T,shapeFlag:O}=c;if(O&6){et(c.component.subTree,f,h,g);return}if(O&128){c.suspense.move(f,h,g);return}if(O&64){D.move(c,f,h,He);return}if(D===J){i(k,f,h);for(let A=0;A<T.length;A++)et(T[A],f,h,g);i(c.anchor,f,h);return}if(D===zn){ne(c,f,h);return}if(g!==2&&O&1&&S)if(g===0)S.beforeEnter(k),i(k,f,h),ze(()=>S.enter(k),y);else{let{leave:A,delayLeave:I,afterLeave:U}=S,Z=()=>{c.ctx.isUnmounted?o(k):i(k,f,h)},oe=()=>{k._isLeaving&&k[Et](!0),A(k,()=>{Z(),U&&U()})};I?I(k,Z,oe):oe()}else i(k,f,h)},_e=(c,f,h,g=!1,y=!1)=>{let{type:k,props:D,ref:S,children:T,dynamicChildren:O,shapeFlag:$,patchFlag:A,dirs:I,cacheIndex:U}=c;if(A===-2&&(y=!1),S!=null&&(wt(),$n(S,null,h,c,!0),xt()),U!=null&&(f.renderCache[U]=void 0),$&256){f.ctx.deactivate(c);return}let Z=$&1&&I,oe=!Hn(c),re;if(oe&&(re=D&&D.onVnodeBeforeUnmount)&&ft(re,f,c),$&6)$e(c.component,h,g);else{if($&128){c.suspense.unmount(h,g);return}Z&&Zt(c,null,f,"beforeUnmount"),$&64?c.type.remove(c,f,h,He,g):O&&!O.hasOnce&&(k!==J||A>0&&A&64)?qe(O,f,h,!1,!0):(k===J&&A&384||!y&&$&16)&&qe(T,f,h),g&&Fe(c)}(oe&&(re=D&&D.onVnodeUnmounted)||Z)&&ze(()=>{re&&ft(re,f,c),Z&&Zt(c,null,f,"unmounted")},h)},Fe=c=>{let{type:f,el:h,anchor:g,transition:y}=c;if(f===J){gt(h,g);return}if(f===zn){R(c);return}let k=()=>{o(h),y&&!y.persisted&&y.afterLeave&&y.afterLeave()};if(c.shapeFlag&1&&y&&!y.persisted){let{leave:D,delayLeave:S}=y,T=()=>D(h,k);S?S(c.el,k,T):T()}else k()},gt=(c,f)=>{let h;for(;c!==f;)h=m(c),o(c),c=h;o(f)},$e=(c,f,h)=>{let{bum:g,scope:y,job:k,subTree:D,um:S,m:T,a:O}=c;Sr(T),Sr(O),g&&ln(g),y.stop(),k&&(k.flags|=8,_e(D,c,f,h)),S&&ze(S,f),ze(()=>{c.isUnmounted=!0},f)},qe=(c,f,h,g=!1,y=!1,k=0)=>{for(let D=k;D<c.length;D++)_e(c[D],f,h,g,y)},vt=c=>{if(c.shapeFlag&6)return vt(c.component.subTree);if(c.shapeFlag&128)return c.suspense.next();let f=m(c.anchor||c.el),h=f&&f[cl];return h?m(h):f},At=!1,Ut=(c,f,h)=>{c==null?f._vnode&&_e(f._vnode,null,null,!0):N(f._vnode||null,c,f,null,null,null,h),f._vnode=c,At||(At=!0,Nr(),Ir(),At=!1)},He={p:N,um:_e,m:et,r:Fe,mt:Ae,mc:B,pc:at,pbc:ee,n:vt,o:e},jt,tt;return t&&([jt,tt]=t(He)),{render:Ut,hydrate:jt,createApp:yl(Ut,jt)}}function Eo({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Jt({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Dl(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function ts(e,t,n=!1){let i=e.children,o=t.children;if(W(i)&&W(o))for(let r=0;r<i.length;r++){let s=i[r],a=o[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=o[r]=Rt(o[r]),a.el=s.el),!n&&a.patchFlag!==-2&&ts(s,a)),a.type===$i&&a.patchFlag!==-1&&(a.el=s.el),a.type===Re&&!a.el&&(a.el=s.el)}}function Tl(e){let t=e.slice(),n=[0],i,o,r,s,a,l=e.length;for(i=0;i<l;i++){let p=e[i];if(p!==0){if(o=n[n.length-1],e[o]<p){t[i]=o,n.push(i);continue}for(r=0,s=n.length-1;r<s;)a=r+s>>1,e[n[a]]<p?r=a+1:s=a;p<e[n[r]]&&(r>0&&(t[i]=n[r-1]),n[r]=i)}}for(r=n.length,s=n[r-1];r-- >0;)n[r]=s,s=t[s];return n}function ns(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:ns(t)}function Sr(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}var Vl=Symbol.for("v-scx"),Al=()=>{{let e=_l(Vl);return e}};function Gn(e,t,n){return Ml(e,t,n)}function Ml(e,t,n=le){let{immediate:i,deep:o,flush:r,once:s}=n,a=Te({},n),l=t&&i||!t&&r!=="post",p;if(qn){if(r==="sync"){let x=Al();p=x.__watcherHandles||(x.__watcherHandles=[])}else if(!l){let x=()=>{};return x.stop=nt,x.resume=nt,x.pause=nt,x}}let u=It;a.call=(x,b,N)=>st(x,u,b,N);let v=!1;r==="post"?a.scheduler=x=>{ze(x,u&&u.suspense)}:r!=="sync"&&(v=!0,a.scheduler=(x,b)=>{b?x():So(x)}),a.augmentJob=x=>{t&&(x.flags|=4),v&&(x.flags|=2,u&&(x.id=u.uid,x.i=u))};let m=Er(e,t,a);return qn&&(p?p.push(m):l&&m()),m}var Ll=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${We(t)}Modifiers`]||e[`${yt(t)}Modifiers`];function Rl(e,t,...n){if(e.isUnmounted)return;let i=e.vnode.props||le,o=n,r=t.startsWith("update:"),s=r&&Ll(i,t.slice(7));s&&(s.trim&&(o=n.map(u=>me(u)?u.trim():u)),s.number&&(o=n.map(On)));let a,l=i[a=Cn(t)]||i[a=Cn(We(t))];!l&&r&&(l=i[a=Cn(yt(t))]),l&&st(l,e,6,o);let p=i[a+"Once"];if(p){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,st(p,e,6,o)}}function Pl(e,t,n=!1){let i=t.emitsCache,o=i.get(e);if(o!==void 0)return o;let r=e.emits,s={};return!r&&!!1?(de(e)&&i.set(e,null),null):(W(r)?r.forEach(l=>s[l]=null):Te(s,r),de(e)&&i.set(e,s),s)}function Fi(e,t){return!e||!sn(t)?!1:(t=t.slice(2).replace(/Once$/,""),te(e,t[0].toLowerCase()+t.slice(1))||te(e,yt(t))||te(e,t))}function No(e){let{type:t,vnode:n,proxy:i,withProxy:o,propsOptions:[r],slots:s,attrs:a,emit:l,render:p,renderCache:u,props:v,data:m,setupState:x,ctx:b,inheritAttrs:N}=e,P=Ti(e),K,L;try{if(n.shapeFlag&4){let R=o||i,V=R;K=pt(p.call(V,R,u,v,x,m,b)),L=a}else{let R=t;K=pt(R.length>1?R(v,{attrs:a,slots:s,emit:l}):R(v,null)),L=t.props?a:Il(a)}}catch(R){Un.length=0,Pi(R,e,1),K=z(Re)}let q=K,ne;if(L&&N!==!1){let R=Object.keys(L),{shapeFlag:V}=q;R.length&&V&7&&(r&&R.some(Nn)&&(L=Fl(L,r)),q=Pt(q,L,!1,!0))}return n.dirs&&(q=Pt(q,null,!1,!0),q.dirs=q.dirs?q.dirs.concat(n.dirs):n.dirs),n.transition&&pn(q,n.transition),K=q,Ti(P),K}var Il=e=>{let t;for(let n in e)(n==="class"||n==="style"||sn(n))&&((t||(t={}))[n]=e[n]);return t},Fl=(e,t)=>{let n={};for(let i in e)(!Nn(i)||!(i.slice(9)in t))&&(n[i]=e[i]);return n};function $l(e,t,n){let{props:i,children:o,component:r}=e,{props:s,children:a,patchFlag:l}=t,p=r.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return i?Dr(i,s,p):!!s;if(l&8){let u=t.dynamicProps;for(let v=0;v<u.length;v++){let m=u[v];if(s[m]!==i[m]&&!Fi(p,m))return!0}}}else return(o||a)&&(!a||!a.$stable)?!0:i===s?!1:i?s?Dr(i,s,p):!0:!!s;return!1}function Dr(e,t,n){let i=Object.keys(t);if(i.length!==Object.keys(e).length)return!0;for(let o=0;o<i.length;o++){let r=i[o];if(t[r]!==e[r]&&!Fi(n,r))return!0}return!1}function Hl({vnode:e,parent:t},n){for(;t;){let i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.el=e.el),i===e)(e=t.vnode).el=n,t=t.parent;else break}}var is=e=>e.__isSuspense;function Bl(e,t){t&&t.pendingBranch?W(e)?t.effects.push(...e):t.effects.push(e):Pr(e)}var J=Symbol.for("v-fgt"),$i=Symbol.for("v-txt"),Re=Symbol.for("v-cmt"),zn=Symbol.for("v-stc"),Un=[],Ue=null;function _(e=!1){Un.push(Ue=e?null:[])}function zl(){Un.pop(),Ue=Un[Un.length-1]||null}var Kn=1;function Mi(e,t=!1){Kn+=e,e<0&&Ue&&t&&(Ue.hasOnce=!0)}function os(e){return e.dynamicChildren=Kn>0?Ue||qt:null,zl(),Kn>0&&Ue&&Ue.push(e),e}function w(e,t,n,i,o,r){return os(d(e,t,n,i,o,r,!0))}function kt(e,t,n,i,o){return os(z(e,t,n,i,o,!0))}function Li(e){return e?e.__v_isVNode===!0:!1}function Xt(e,t){return e.type===t.type&&e.key===t.key}var rs=({key:e})=>e??null,Si=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?me(e)||Oe(e)||ae(e)?{i:Ze,r:e,k:t,f:!!n}:e:null);function d(e,t=null,n=null,i=0,o=null,r=e===J?0:1,s=!1,a=!1){let l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&rs(t),ref:t&&Si(t),scopeId:$r,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:Ze};return a?(Lo(l,n),r&128&&e.normalize(l)):n&&(l.shapeFlag|=me(n)?8:16),Kn>0&&!s&&Ue&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Ue.push(l),l}var z=Ul;function Ul(e,t=null,n=null,i=0,o=null,r=!1){if((!e||e===bl)&&(e=Re),Li(e)){let a=Pt(e,t,!0);return n&&Lo(a,n),Kn>0&&!r&&Ue&&(a.shapeFlag&6?Ue[Ue.indexOf(e)]=a:Ue.push(a)),a.patchFlag=-2,a}if(Ql(e)&&(e=e.__vccOpts),t){t=jl(t);let{class:a,style:l}=t;a&&!me(a)&&(t.class=fe(a)),de(l)&&(Fn(l)&&!W(l)&&(l=Te({},l)),t.style=Ye(l))}let s=me(e)?1:is(e)?128:Hr(e)?64:de(e)?4:ae(e)?2:0;return d(e,t,n,i,o,s,r,!0)}function jl(e){return e?Fn(e)||Gr(e)?Te({},e):e:null}function Pt(e,t,n=!1,i=!1){let{props:o,ref:r,patchFlag:s,children:a,transition:l}=e,p=t?Kl(o||{},t):o,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:p,key:p&&rs(p),ref:t&&t.ref?n&&r?W(r)?r.concat(Si(t)):[r,Si(t)]:Si(t):r,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==J?s===-1?16:s|16:s,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Pt(e.ssContent),ssFallback:e.ssFallback&&Pt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&i&&pn(u,l.clone(u)),u}function mt(e=" ",t=0){return z($i,null,e,t)}function Zn(e,t){let n=z(zn,null,e);return n.staticCount=t,n}function X(e="",t=!1){return t?(_(),kt(Re,null,e)):z(Re,null,e)}function pt(e){return e==null||typeof e=="boolean"?z(Re):W(e)?z(J,null,e.slice()):Li(e)?Rt(e):z($i,null,String(e))}function Rt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Pt(e)}function Lo(e,t){let n=0,{shapeFlag:i}=e;if(t==null)t=null;else if(W(t))n=16;else if(typeof t=="object")if(i&65){let o=t.default;o&&(o._c&&(o._d=!1),Lo(e,o()),o._c&&(o._d=!0));return}else{n=32;let o=t._;!o&&!Gr(t)?t._ctx=Ze:o===3&&Ze&&(Ze.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else ae(t)?(t={default:t,_ctx:Ze},n=32):(t=String(t),i&64?(n=16,t=[mt(t)]):n=8);e.children=t,e.shapeFlag|=n}function Kl(...e){let t={};for(let n=0;n<e.length;n++){let i=e[n];for(let o in i)if(o==="class")t.class!==i.class&&(t.class=fe([t.class,i.class]));else if(o==="style")t.style=Ye([t.style,i.style]);else if(sn(o)){let r=t[o],s=i[o];s&&r!==s&&!(W(r)&&r.includes(s))&&(t[o]=r?[].concat(r,s):s)}else o!==""&&(t[o]=i[o])}return t}function ft(e,t,n,i=null){st(e,t,7,[n,i])}var ql=qr(),Wl=0;function Yl(e,t,n){let i=e.type,o=(t?t.appContext:e.appContext)||ql,r={uid:Wl++,vnode:e,type:i,parent:t,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new An(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(o.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:El(i,o),emitsOptions:Pl(i,o),emit:null,emitted:null,propsDefaults:le,inheritAttrs:i.inheritAttrs,ctx:le,data:le,props:le,attrs:le,slots:le,refs:le,setupState:le,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=Rl.bind(null,r),e.ce&&e.ce(r),r}var It=null,Ro=()=>It||Ze,Ri,Oo;{let e=Sn(),t=(n,i)=>{let o;return(o=e[n])||(o=e[n]=[]),o.push(i),r=>{o.length>1?o.forEach(s=>s(r)):o[0](r)}};Ri=t("__VUE_INSTANCE_SETTERS__",n=>It=n),Oo=t("__VUE_SSR_SETTERS__",n=>qn=n)}var Po=e=>{let t=It;return Ri(e),e.scope.on(),()=>{e.scope.off(),Ri(t)}},Tr=()=>{It&&It.scope.off(),Ri(null)};function ss(e){return e.vnode.shapeFlag&4}var qn=!1;function Gl(e,t=!1,n=!1){t&&Oo(t);let{props:i,children:o}=e.vnode,r=ss(e);wl(e,i,r,t),kl(e,o,n||t);let s=r?Zl(e,t):void 0;return t&&Oo(!1),s}function Zl(e,t){var n;let i=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,gl);let{setup:o}=i;if(o){wt();let r=e.setupContext=o.length>1?Xl(e):null,s=Po(e),a=Wn(o,e,0,[e.props,r]),l=Qi(a);if(xt(),s(),(l||e.sp)&&!Hn(e)&&dl(e),l){if(a.then(Tr,Tr),t)return a.then(p=>{Vr(e,p,t)}).catch(p=>{Pi(p,e,0)});e.asyncDep=a}else Vr(e,a,t)}else as(e,t)}function Vr(e,t,n){ae(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:de(t)&&(e.setupState=Ci(t)),as(e,n)}var Ar,Mr;function as(e,t,n){let i=e.type;if(!e.render){if(!t&&Ar&&!i.render){let o=i.template||!1;if(o){let{isCustomElement:r,compilerOptions:s}=e.appContext.config,{delimiters:a,compilerOptions:l}=i,p=Te(Te({isCustomElement:r,delimiters:a},s),l);i.render=Ar(o,p)}}e.render=i.render||nt,Mr&&Mr(e)}}var Jl={get(e,t){return Ce(e,"get",""),e[t]}};function Xl(e){let t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Jl),slots:e.slots,emit:e.emit,expose:t}}function Hi(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Ci(_o(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Bn)return Bn[n](e)},has(t,n){return n in t||n in Bn}})):e.proxy}function Ql(e){return ae(e)&&"__vccOpts"in e}var ge=(e,t)=>wr(e,t,qn);function ls(e,t,n){try{Mi(-1);let i=arguments.length;return i===2?de(t)&&!W(t)?Li(t)?z(e,null,[t]):z(e,t):z(e,null,t):(i>3?n=Array.prototype.slice.call(arguments,2):i===3&&Li(n)&&(n=[n]),z(e,t,n))}finally{Mi(1)}}var ec="3.5.22";/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var Bo,cs=typeof window<"u"&&window.trustedTypes;if(cs)try{Bo=cs.createPolicy("vue",{createHTML:e=>e})}catch{}var Ds=Bo?e=>Bo.createHTML(e):e=>e,tc="http://www.w3.org/2000/svg",nc="http://www.w3.org/1998/Math/MathML",Ot=typeof document<"u"?document:null,us=Ot&&Ot.createElement("template"),ic={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,i)=>{let o=t==="svg"?Ot.createElementNS(tc,e):t==="mathml"?Ot.createElementNS(nc,e):n?Ot.createElement(e,{is:n}):Ot.createElement(e);return e==="select"&&i&&i.multiple!=null&&o.setAttribute("multiple",i.multiple),o},createText:e=>Ot.createTextNode(e),createComment:e=>Ot.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ot.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,i,o,r){let s=n?n.previousSibling:t.lastChild;if(o&&(o===r||o.nextSibling))for(;t.insertBefore(o.cloneNode(!0),n),!(o===r||!(o=o.nextSibling)););else{us.innerHTML=Ds(i==="svg"?`<svg>${e}</svg>`:i==="mathml"?`<math>${e}</math>`:e);let a=us.content;if(i==="svg"||i==="mathml"){let l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,n)}return[s?s.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Bt="transition",Jn="animation",Xn=Symbol("_vtc"),Ts={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},oc=Te({},Do,Ts),rc=e=>(e.displayName="Transition",e.props=oc,e),tn=rc((e,{slots:t})=>ls(jr,sc(e),t)),Qt=(e,t=[])=>{W(e)?e.forEach(n=>n(...t)):e&&e(...t)},ds=e=>e?W(e)?e.some(t=>t.length>1):e.length>1:!1;function sc(e){let t={};for(let M in e)M in Ts||(t[M]=e[M]);if(e.css===!1)return t;let{name:n="v",type:i,duration:o,enterFromClass:r=`${n}-enter-from`,enterActiveClass:s=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=r,appearActiveClass:p=s,appearToClass:u=a,leaveFromClass:v=`${n}-leave-from`,leaveActiveClass:m=`${n}-leave-active`,leaveToClass:x=`${n}-leave-to`}=e,b=ac(o),N=b&&b[0],P=b&&b[1],{onBeforeEnter:K,onEnter:L,onEnterCancelled:q,onLeave:ne,onLeaveCancelled:R,onBeforeAppear:V=K,onAppear:Ne=L,onAppearCancelled:Y=q}=t,B=(M,ie,pe,Ae)=>{M._enterCancelled=Ae,en(M,ie?u:a),en(M,ie?p:s),pe&&pe()},se=(M,ie)=>{M._isLeaving=!1,en(M,v),en(M,x),en(M,m),ie&&ie()},ee=M=>(ie,pe)=>{let Ae=M?Ne:L,Qe=()=>B(ie,M,pe);Qt(Ae,[ie,Qe]),fs(()=>{en(ie,M?l:r),Ct(ie,M?u:a),ds(Ae)||hs(ie,i,N,Qe)})};return Te(t,{onBeforeEnter(M){Qt(K,[M]),Ct(M,r),Ct(M,s)},onBeforeAppear(M){Qt(V,[M]),Ct(M,l),Ct(M,p)},onEnter:ee(!1),onAppear:ee(!0),onLeave(M,ie){M._isLeaving=!0;let pe=()=>se(M,ie);Ct(M,v),M._enterCancelled?(Ct(M,m),bs(M)):(bs(M),Ct(M,m)),fs(()=>{M._isLeaving&&(en(M,v),Ct(M,x),ds(ne)||hs(M,i,P,pe))}),Qt(ne,[M,pe])},onEnterCancelled(M){B(M,!1,void 0,!0),Qt(q,[M])},onAppearCancelled(M){B(M,!0,void 0,!0),Qt(Y,[M])},onLeaveCancelled(M){se(M),Qt(R,[M])}})}function ac(e){if(e==null)return null;if(de(e))return[Io(e.enter),Io(e.leave)];{let t=Io(e);return[t,t]}}function Io(e){return to(e)}function Ct(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Xn]||(e[Xn]=new Set)).add(t)}function en(e,t){t.split(/\s+/).forEach(i=>i&&e.classList.remove(i));let n=e[Xn];n&&(n.delete(t),n.size||(e[Xn]=void 0))}function fs(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var lc=0;function hs(e,t,n,i){let o=e._endId=++lc,r=()=>{o===e._endId&&i()};if(n!=null)return setTimeout(r,n);let{type:s,timeout:a,propCount:l}=cc(e,t);if(!s)return i();let p=s+"end",u=0,v=()=>{e.removeEventListener(p,m),r()},m=x=>{x.target===e&&++u>=l&&v()};setTimeout(()=>{u<l&&v()},a+1),e.addEventListener(p,m)}function cc(e,t){let n=window.getComputedStyle(e),i=b=>(n[b]||"").split(", "),o=i(`${Bt}Delay`),r=i(`${Bt}Duration`),s=ps(o,r),a=i(`${Jn}Delay`),l=i(`${Jn}Duration`),p=ps(a,l),u=null,v=0,m=0;t===Bt?s>0&&(u=Bt,v=s,m=r.length):t===Jn?p>0&&(u=Jn,v=p,m=l.length):(v=Math.max(s,p),u=v>0?s>p?Bt:Jn:null,m=u?u===Bt?r.length:l.length:0);let x=u===Bt&&/\b(?:transform|all)(?:,|$)/.test(i(`${Bt}Property`).toString());return{type:u,timeout:v,propCount:m,hasTransform:x}}function ps(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,i)=>ms(n)+ms(e[i])))}function ms(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function bs(e){return(e?e.ownerDocument:document).body.offsetHeight}function uc(e,t,n){let i=e[Xn];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}var gs=Symbol("_vod"),dc=Symbol("_vsh");var fc=Symbol("");var hc=/(?:^|;)\s*display\s*:/;function pc(e,t,n){let i=e.style,o=me(n),r=!1;if(n&&!o){if(t)if(me(t))for(let s of t.split(";")){let a=s.slice(0,s.indexOf(":")).trim();n[a]==null&&Bi(i,a,"")}else for(let s in t)n[s]==null&&Bi(i,s,"");for(let s in n)s==="display"&&(r=!0),Bi(i,s,n[s])}else if(o){if(t!==n){let s=i[fc];s&&(n+=";"+s),i.cssText=n,r=hc.test(n)}}else t&&e.removeAttribute("style");gs in e&&(e[gs]=r?i.display:"",e[dc]&&(i.display="none"))}var vs=/\s*!important$/;function Bi(e,t,n){if(W(n))n.forEach(i=>Bi(e,t,i));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{let i=mc(e,t);vs.test(n)?e.setProperty(yt(i),n.replace(vs,""),"important"):e[i]=n}}var ys=["Webkit","Moz","ms"],Fo={};function mc(e,t){let n=Fo[t];if(n)return n;let i=We(t);if(i!=="filter"&&i in e)return Fo[t]=i;i=kn(i);for(let o=0;o<ys.length;o++){let r=ys[o]+i;if(r in e)return Fo[t]=r}return t}var _s="http://www.w3.org/1999/xlink";function ws(e,t,n,i,o,r=or(t)){i&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(_s,t.slice(6,t.length)):e.setAttributeNS(_s,t,n):n==null||r&&!vi(n)?e.removeAttribute(t):e.setAttribute(t,r?"":it(n)?String(n):n)}function xs(e,t,n,i,o){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Ds(n):n);return}let r=e.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){let a=r==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let s=!1;if(n===""||n==null){let a=typeof e[t];a==="boolean"?n=vi(n):n==null&&a==="string"?(n="",s=!0):a==="number"&&(n=0,s=!0)}try{e[t]=n}catch{}s&&e.removeAttribute(o||t)}function mn(e,t,n,i){e.addEventListener(t,n,i)}function bc(e,t,n,i){e.removeEventListener(t,n,i)}var Es=Symbol("_vei");function gc(e,t,n,i,o=null){let r=e[Es]||(e[Es]={}),s=r[t];if(i&&s)s.value=i;else{let[a,l]=vc(t);if(i){let p=r[t]=wc(i,o);mn(e,a,p,l)}else s&&(bc(e,a,s,l),r[t]=void 0)}}var Ns=/(?:Once|Passive|Capture)$/;function vc(e){let t;if(Ns.test(e)){t={};let i;for(;i=e.match(Ns);)e=e.slice(0,e.length-i[0].length),t[i[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):yt(e.slice(2)),t]}var $o=0,yc=Promise.resolve(),_c=()=>$o||(yc.then(()=>$o=0),$o=Date.now());function wc(e,t){let n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;st(xc(i,n.value),t,5,[i])};return n.value=e,n.attached=_c(),n}function xc(e,t){if(W(t)){let n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(i=>o=>!o._stopped&&i&&i(o))}else return t}var ks=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Ec=(e,t,n,i,o,r)=>{let s=o==="svg";t==="class"?uc(e,i,s):t==="style"?pc(e,n,i):sn(t)?Nn(t)||gc(e,t,n,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Nc(e,t,i,s))?(xs(e,t,i),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&ws(e,t,i,s,r,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!me(i))?xs(e,We(t),i,r,t):(t==="true-value"?e._trueValue=i:t==="false-value"&&(e._falseValue=i),ws(e,t,i,s))};function Nc(e,t,n,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in e&&ks(t)&&ae(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){let o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return ks(t)&&me(n)?!1:t in e}var tp=Symbol("_moveCb"),np=Symbol("_enterCb");var Cs=e=>{let t=e.props["onUpdate:modelValue"]||!1;return W(t)?n=>ln(t,n):t};function kc(e){e.target.composing=!0}function Os(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}var Ho=Symbol("_assign"),zi={created(e,{modifiers:{lazy:t,trim:n,number:i}},o){e[Ho]=Cs(o);let r=i||o.props&&o.props.type==="number";mn(e,t?"change":"input",s=>{if(s.target.composing)return;let a=e.value;n&&(a=a.trim()),r&&(a=On(a)),e[Ho](a)}),n&&mn(e,"change",()=>{e.value=e.value.trim()}),t||(mn(e,"compositionstart",kc),mn(e,"compositionend",Os),mn(e,"change",Os))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:i,trim:o,number:r}},s){if(e[Ho]=Cs(s),e.composing)return;let a=(r||e.type==="number")&&!/^0\d/.test(e.value)?On(e.value):e.value,l=t??"";a!==l&&(document.activeElement===e&&e.type!=="range"&&(i&&t===n||o&&e.value.trim()===l)||(e.value=l))}};var Cc=["ctrl","shift","alt","meta"],Oc={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Cc.some(n=>e[`${n}Key`]&&!t.includes(n))},bt=(e,t)=>{let n=e._withMods||(e._withMods={}),i=t.join(".");return n[i]||(n[i]=((o,...r)=>{for(let s=0;s<t.length;s++){let a=Oc[t[s]];if(a&&a(o,t))return}return e(o,...r)}))};var Sc=Te({patchProp:Ec},ic),Ss;function Dc(){return Ss||(Ss=es(Sc))}var Vs=((...e)=>{let t=Dc().createApp(...e),{mount:n}=t;return t.mount=i=>{let o=Vc(i);if(!o)return;let r=t._component;!ae(r)&&!r.render&&!r.template&&(r.template=o.innerHTML),o.nodeType===1&&(o.textContent="");let s=n(o,!1,Tc(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),s},t});function Tc(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Vc(e){return me(e)?document.querySelector(e):e}/**
* vue v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var Ac=".rec-list :is(.video-page-card-small, .video-page-operator-card-small) a[href]",Qn=e=>e.match(/^\/video\/(BV[\da-z]+|av\d+)(?:\/|$)/i)?.[1],Mc=new Set(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "]);function Lc(e){if(e===0||e===1)return e;let t=0,n=1;for(let o=0;o<20;o++){let r=(t+n)/2;.6*r*(1-r)**2+r**3<e?t=r:n=r}let i=(t+n)/2;return i*i*(3-2*i)}function As(){let e;function t(o){if(e?.(),o.button!==0||o.metaKey||o.ctrlKey||o.altKey||o.shiftKey)return;let r=o.target.closest?.(Ac);if(!r||r.origin!==location.origin||r.target&&r.target!=="_self")return;let s=Qn(location.pathname),a=Qn(r.pathname);!s||!a||s===a||window.scrollY<=0||i(s,a)}function n(o){if(o.navigationType!=="traverse")return;e?.();let r=window.navigation.currentEntry;if(!r||!o.from.url||o.from.index<=r.index)return;let s=Qn(new URL(o.from.url).pathname),a=Qn(location.pathname);s&&a&&s!==a&&window.scrollY>0&&i(s,a)}function i(o,r){let s=new AbortController,a={signal:s.signal,passive:!0,capture:!0},l=performance.now(),p,u,v;function m(){e=null,s.abort(),cancelAnimationFrame(p)}e=m;for(let b of["wheel","pointerdown","touchstart","pagehide"])window.addEventListener(b,m,a);window.addEventListener("keydown",b=>{Mc.has(b.key)&&m()},a);function x(b){let N=Qn(location.pathname);if(u===void 0){if(b-l>180)return m();if(N===o){p=requestAnimationFrame(x);return}if(N!==r||window.scrollY<=0)return m();if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return window.scrollTo({top:0,behavior:"instant"}),m();v=window.scrollY,u=b}if(N!==r)return m();let P=Math.min(1,(b-u)/260),K=v*(1-Lc(P));window.scrollTo({top:K,behavior:"instant"}),P===1?m():p=requestAnimationFrame(x)}p=requestAnimationFrame(x)}return window.navigation?.addEventListener("currententrychange",n),document.addEventListener("click",t,!0),()=>{e?.(),window.navigation?.removeEventListener("currententrychange",n),document.removeEventListener("click",t,!0)}}function ei(e,t){if(!e.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches){t();return}e.inert=!0,e.style.pointerEvents="none";let n=window.getComputedStyle?.(e),i={opacity:n?.opacity||"1",transform:n?.transform&&n.transform!=="none"?n.transform:"translateY(0)"};e.style.animation="none";let o={opacity:0,transform:"translateY(-5px)"};e.animate([i,o],{duration:220,easing:"cubic-bezier(0.22, 0.61, 0.36, 1)",fill:"forwards"}).finished.then(t,t)}function Ms(e,t){if(!e.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches){t();return}e.animate([{opacity:0},{opacity:1}],{duration:140,easing:"ease-out"}).finished.then(t,t)}function Ls(e,t){if(!e.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches){queueMicrotask(t);return}e.animate([{opacity:1},{opacity:0}],{duration:110,easing:"ease-in",fill:"forwards"}).finished.then(t,t)}var Rc=["width","height"],Pc=["width","height"],Ic=["width","height"],Fc=["width","height"],$c=["width","height"],Hc=["width","height"],Bc=["width","height"],zc=["width","height"],Uc=["width","height"],jc=["width","height"],Kc=["width","height"],qc=["width","height"],Wc=["width","height"],Yc=["width","height"],Gc=["width","height"],Zc=["width","height"],Jc={key:0,d:"M17 7.5a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM3 21a9 9 0 0 1 18 0"},Xc={key:2,d:"M11 2a10 10 0 1 0 11 11A10 10 0 0 1 11 2Z"},Qc={key:3,d:"M17 5a9 9 0 1 0 0 14M10 12h12m-4-4 4 4-4 4"},eu=["width","height"],tu=["width","height"],he={__name:"IconSvg",props:{name:{type:String,required:!0},size:{type:Number,default:20}},setup(e){return(t,n)=>e.name==="logo"?(_(),w("svg",{key:0,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[0]||(n[0]=[d("path",{d:"M7.5 3.5L10 6H14L16.5 3.5M5 6H19C20.6569 6 22 7.34315 22 9V17C22 18.6569 20.6569 20 19 20H5C3.34315 20 2 18.6569 2 17V9C2 7.34315 3.34315 6 5 6Z",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),d("path",{d:"M8.5 11.5V14M15.5 11.5V14",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round"},null,-1)])],8,Rc)):e.name==="vip"?(_(),w("svg",{key:1,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[1]||(n[1]=[d("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M10 1C5.02955 1 1 5.02955 1 10C1 14.9705 5.02955 19 10 19C14.9705 19 19 14.9705 19 10C19 5.02955 14.9705 1 10 1ZM10.0006 2.63614C14.0612 2.63614 17.3642 5.93996 17.3642 9.99977C17.3642 14.0604 14.0612 17.3634 10.0006 17.3634C5.93996 17.3634 2.63696 14.0604 2.63696 9.99977C2.63696 5.93996 5.93996 2.63614 10.0006 2.63614Z",fill:"currentColor"},null,-1),d("path",{d:"M13.1381 8.05573V8.05331H10.7706C10.7859 7.8643 10.7948 7.67286 10.7948 7.47981C10.7948 7.26414 10.7843 7.05008 10.7649 6.83926C10.7658 6.82552 10.7674 6.81179 10.7674 6.79725V6.79483C10.7674 6.35541 10.4111 6 9.97254 6C9.53312 6 9.17771 6.35622 9.17771 6.79483V6.79725C9.17771 6.85137 9.18336 6.90468 9.19386 6.95557L9.18255 6.95719C9.19871 7.12924 9.20759 7.30291 9.20759 7.479C9.20759 7.67286 9.19709 7.8643 9.17771 8.0525H6.74313V8.05573C6.32876 8.08239 6 8.42649 6 8.84814V8.85057C6 9.28998 6.33683 9.64216 6.77544 9.64216C6.80937 9.64216 6.8441 9.64378 6.89903 9.64297L8.7601 9.63893C8.28837 10.7294 7.47011 11.6341 6.44507 12.2149C6.44023 12.2173 6.43619 12.2197 6.43134 12.2229C6.42003 12.2294 6.40953 12.2359 6.39822 12.2423L6.39903 12.2431C6.17528 12.3837 6.02585 12.6325 6.02585 12.916V12.9184C6.02585 13.3578 6.38207 13.7132 6.82068 13.7132C6.99111 13.7132 7.14782 13.6591 7.27706 13.5687C8.7706 12.706 9.9168 11.3094 10.4556 9.64055H13.0105C13.0517 9.64136 13.1131 9.63893 13.1131 9.63893C13.5905 9.62924 13.9039 9.2916 13.9039 8.85299V8.85057C13.9047 8.42003 13.5638 8.07108 13.1381 8.05573Z",fill:"currentColor"},null,-1),d("path",{d:"M13.7731 12.5388C13.7715 12.5356 13.7691 12.5331 13.7674 12.5307C13.74 12.4814 13.7077 12.4362 13.6713 12.3942C13.1584 11.6672 12.513 11.0412 11.7674 10.5541L11.7666 10.555C11.6366 10.4613 11.4766 10.4055 11.3046 10.4055C10.8652 10.4055 10.5098 10.7617 10.5098 11.2003V11.2028C10.5098 11.5033 10.677 11.765 10.9233 11.8999C11.5615 12.3215 12.0825 12.8045 12.4944 13.4499L12.5372 13.5041C12.6786 13.6333 12.866 13.7133 13.0728 13.7133C13.5122 13.7133 13.8676 13.3571 13.8676 12.9184V12.916C13.8668 12.7795 13.8329 12.6511 13.7731 12.5388Z",fill:"currentColor"},null,-1)])],8,Pc)):e.name==="messages"?(_(),w("svg",{key:2,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[2]||(n[2]=[d("path",{d:"M15.435 17.7717H4.567C2.60143 17.7717 1 16.1723 1 14.2047V5.76702C1 3.80144 2.59942 2.20001 4.567 2.20001H15.433C17.3986 2.20001 19 3.79943 19 5.76702V14.2047C19.002 16.1703 17.4006 17.7717 15.435 17.7717ZM4.567 4.00062C3.59327 4.00062 2.8006 4.79328 2.8006 5.76702V14.2047C2.8006 15.1784 3.59327 15.9711 4.567 15.9711H15.433C16.4067 15.9711 17.1994 15.1784 17.1994 14.2047V5.76702C17.1994 4.79328 16.4067 4.00062 15.433 4.00062H4.567Z",fill:"currentColor"},null,-1),d("path",{d:"M9.99943 11.2C9.51188 11.2 9.02238 11.0667 8.59748 10.8019L8.5407 10.7635L4.3329 7.65675C3.95304 7.37731 3.88842 6.86226 4.18996 6.50976C4.48954 6.15544 5.0417 6.09699 5.4196 6.37643L9.59412 9.45943C9.84279 9.60189 10.1561 9.60189 10.4067 9.45943L14.5812 6.37643C14.9591 6.09699 15.5113 6.15544 15.8109 6.50976C16.1104 6.86409 16.0478 7.37731 15.6679 7.65675L11.4014 10.8019C10.9765 11.0667 10.487 11.2 9.99943 11.2Z",fill:"currentColor"},null,-1)])],8,Ic)):e.name==="dynamics"?(_(),w("svg",{key:3,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[3]||(n[3]=[d("path",{d:"M10 10.743C7.69883 10.743 5.83333 8.87747 5.83333 6.5763C5.83333 4.27512 7.69883 2.40964 10 2.40964V10.743Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),d("path",{d:"M10 10.743C10 13.0441 8.1345 14.9096 5.83333 14.9096C3.53217 14.9096 1.66667 13.0441 1.66667 10.743H10Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),d("path",{d:"M10 10.743C10 8.44182 11.8655 6.57632 14.1667 6.57632C16.4679 6.57632 18.3333 8.44182 18.3333 10.743H10Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),d("path",{d:"M9.99999 10.743C12.3012 10.743 14.1667 12.6085 14.1667 14.9096C14.1667 17.2108 12.3012 19.0763 9.99999 19.0763V10.743Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1)])],8,Fc)):e.name==="favorites"?(_(),w("svg",{key:4,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[4]||(n[4]=[d("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M11.0505 3.16759L12.7915 6.69573C12.954 7.02647 13.2702 7.25612 13.6349 7.30949L17.5294 7.87474C18.448 8.00817 18.8159 9.13785 18.1504 9.78639L15.3331 12.5334C15.0686 12.7905 14.9481 13.1609 15.0104 13.5256L15.6759 17.4031C15.8328 18.3184 14.8721 19.0171 14.0497 18.5845L10.5661 16.7537C10.2402 16.5823 9.85042 16.5823 9.52373 16.7537L6.04087 18.5845C5.21848 19.0171 4.2578 18.3184 4.41468 17.4031L5.07939 13.5256C5.14166 13.1609 5.02198 12.7905 4.75755 12.5334L1.9394 9.78639C1.27469 9.13785 1.64182 8.00817 2.56126 7.87474L6.4549 7.30949C6.82041 7.25612 7.13578 7.02647 7.29832 6.69573L9.04015 3.16759C9.45095 2.33468 10.6389 2.33468 11.0505 3.16759Z",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),d("path",{d:"M11.603 11.8739C11.413 12.5556 10.7871 13.0554 10.0447 13.0554C9.29592 13.0554 8.66679 12.5467 8.48242 11.8569",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,$c)):e.name==="history"?(_(),w("svg",{key:5,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[5]||(n[5]=[d("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M10 1.74286C5.02955 1.74286 1 5.7724 1 10.7429C1 15.7133 5.02955 19.7429 10 19.7429C14.9705 19.7429 19 15.7133 19 10.7429C19 5.7724 14.9705 1.74286 10 1.74286ZM10.0006 3.379C14.0612 3.379 17.3642 6.68282 17.3642 10.7426C17.3642 14.8033 14.0612 18.1063 10.0006 18.1063C5.93996 18.1063 2.63696 14.8033 2.63696 10.7426C2.63696 6.68282 5.93996 3.379 10.0006 3.379Z",fill:"currentColor"},null,-1),d("path",{d:"M9.99985 6.6521V10.743",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1),d("path",{d:"M12.4545 10.7427H10",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1)])],8,Hc)):e.name==="watchlater"?(_(),w("svg",{key:6,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[6]||(n[6]=[d("rect",{x:"2",y:"3.5",width:"16",height:"13",rx:"2.8",stroke:"currentColor","stroke-width":"1.7"},null,-1),d("path",{d:"M8.5 7.4L13 10L8.5 12.6V7.4Z",fill:"currentColor"},null,-1)])],8,Bc)):e.name==="upload"?(_(),w("svg",{key:7,width:e.size,height:e.size,viewBox:"0 0 18 18",fill:"none","aria-hidden":"true"},[...n[7]||(n[7]=[d("path",{d:"M12.0824 10H14.1412C15.0508 10 15.7882 10.7374 15.7882 11.6471V12.8824C15.7882 13.792 15.0508 14.5294 14.1412 14.5294H3.84707C2.93743 14.5294 2.20001 13.792 2.20001 12.8824V11.6471C2.20001 10.7374 2.93743 10 3.84707 10H5.90589",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),d("path",{d:"M8.99413 11.2353L8.99413 3.82353",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),d("path",{d:"M12.0823 6.29413L8.9941 3.20589L5.90587 6.29413",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,zc)):e.name==="upload-article"?(_(),w("svg",{key:8,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[8]||(n[8]=[Zn('<path fill-rule="evenodd" clip-rule="evenodd" d="M5.5 3.5H15.5C17.9853 3.5 20 5.51472 20 8V12.5C20 13.0523 20.4477 13.5 21 13.5C21.5523 13.5 22 13.0523 22 12.5V8C22 4.41015 19.0899 1.5 15.5 1.5H5.5C4.11929 1.5 3 2.61929 3 4V21C3 22.3807 4.11929 23.5 5.5 23.5H15.2615C15.8138 23.5 16.2615 23.0523 16.2615 22.5C16.2615 21.9477 15.8138 21.5 15.2615 21.5H5.5C5.22386 21.5 5 21.2761 5 21V4C5 3.72386 5.22386 3.5 5.5 3.5Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7 10C7 9.44772 7.44772 9 8 9H14C14.5523 9 15 9.44772 15 10C15 10.5523 14.5523 11 14 11H8C7.44772 11 7 10.5523 7 10Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7 14C7 13.4477 7.44772 13 8 13H11C11.5523 13 12 13.4477 12 14C12 14.5523 11.5523 15 11 15H8C7.44772 15 7 14.5523 7 14Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M22.0502 15.348C21.4644 14.7622 20.5146 14.7622 19.9288 15.348L17.454 17.8228C17.0634 18.2134 17.0634 18.8465 17.454 19.237C17.8445 19.6276 18.4777 19.6276 18.8682 19.237L20.9895 17.1157L23.1108 19.237C23.5013 19.6276 24.1345 19.6276 24.525 19.237C24.9156 18.8465 24.9156 18.2134 24.525 17.8228L22.0502 15.348Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M20.9895 14.9758C21.5418 14.9758 21.9895 15.4235 21.9895 15.9758V22.5C21.9895 23.0523 21.5418 23.5 20.9895 23.5C20.4372 23.5 19.9895 23.0523 19.9895 22.5V15.9758C19.9895 15.4235 20.4372 14.9758 20.9895 14.9758Z" fill="currentColor"></path>',5)])],8,Uc)):e.name==="upload-video"?(_(),w("svg",{key:9,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[9]||(n[9]=[Zn('<path fill-rule="evenodd" clip-rule="evenodd" d="M21.556 10.1866C21.0037 10.1866 20.556 10.6343 20.556 11.1866V12.5712C20.556 13.1234 21.0037 13.5712 21.556 13.5712C22.1083 13.5712 22.556 13.1234 22.556 12.5712V11.1866C22.556 10.6343 22.1083 10.1866 21.556 10.1866ZM14.556 20.5C14.0037 20.5 13.556 20.9477 13.556 21.5C13.556 22.0523 14.0037 22.5 14.556 22.5H15.556C16.1083 22.5 16.556 22.0523 16.556 21.5C16.556 20.9477 16.1083 20.5 15.556 20.5H14.556Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M22.6093 15.348C22.0235 14.7622 21.0738 14.7622 20.488 15.348L18.0131 17.8229C17.6226 18.2134 17.6226 18.8465 18.0131 19.2371C18.4037 19.6276 19.0368 19.6276 19.4274 19.2371L21.5487 17.1158L23.67 19.2371C24.0605 19.6276 24.6937 19.6276 25.0842 19.2371C25.4747 18.8465 25.4747 18.2134 25.0842 17.8229L22.6093 15.348Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M21.5487 14.9759C22.101 14.9759 22.5487 15.4236 22.5487 15.9759V22.5C22.5487 23.0523 22.101 23.5 21.5487 23.5C20.9964 23.5 20.5487 23.0523 20.5487 22.5V15.9759C20.5487 15.4236 20.9964 14.9759 21.5487 14.9759Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M3.20868 5.5H19.556C20.1083 5.5 20.556 5.94771 20.556 6.5V11.8911H22.556V6.5C22.556 4.84315 21.2129 3.5 19.556 3.5H3.20868C1.55183 3.5 0.208679 4.84315 0.208679 6.5V19.5C0.208679 21.1569 1.55182 22.5 3.20868 22.5H15.453V20.5H3.20868C2.65639 20.5 2.20868 20.0523 2.20868 19.5V6.5C2.20868 5.94772 2.6564 5.5 3.20868 5.5Z" fill="currentColor"></path><path d="M13.3617 12.134C14.0284 12.5189 14.0284 13.4811 13.3617 13.866L10.3617 15.5981C9.69503 15.983 8.86169 15.5019 8.86169 14.7321V11.2679C8.86169 10.4981 9.69503 10.017 10.3617 10.4019L13.3617 12.134Z" fill="currentColor"></path>',5)])],8,jc)):e.name==="upload-manage"?(_(),w("svg",{key:10,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[10]||(n[10]=[d("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M16 3.5H6C5.72386 3.5 5.5 3.72386 5.5 4V21C5.5 21.2761 5.72386 21.5 6 21.5H11.5C12.0523 21.5 12.5 21.9477 12.5 22.5C12.5 23.0523 12.0523 23.5 11.5 23.5H6C4.61929 23.5 3.5 22.3807 3.5 21V4C3.5 2.61929 4.61929 1.5 6 1.5H16C19.5899 1.5 22.5 4.41015 22.5 8V12.2806C22.5 12.8329 22.0523 13.2806 21.5 13.2806C20.9477 13.2806 20.5 12.8329 20.5 12.2806V8C20.5 5.51472 18.4853 3.5 16 3.5ZM15 10.634C15.6667 11.0189 15.6667 11.9811 15 12.366L12 14.0981C11.3333 14.483 10.5 14.0019 10.5 13.2321V9.76795C10.5 8.99815 11.3333 8.51702 12 8.90192L15 10.634ZM23.9227 20.238C24.2799 19.6192 24.2799 18.8568 23.9227 18.238L22.3274 15.4748C21.9701 14.856 21.3098 14.4748 20.5953 14.4748H17.4047C16.6902 14.4748 16.0299 14.856 15.6727 15.4748L14.0774 18.238C13.7201 18.8568 13.7201 19.6192 14.0774 20.238L15.6727 23.0011C16.0299 23.6199 16.6902 24.0011 17.4047 24.0011H20.5953C21.3098 24.0011 21.9701 23.6199 22.3274 23.0011L23.9227 20.238ZM17.2604 16.7248C17.3497 16.5701 17.5148 16.4748 17.6934 16.4748H20.3066C20.4853 16.4748 20.6503 16.5701 20.7397 16.7248L22.0463 18.988C22.1356 19.1427 22.1356 19.3333 22.0463 19.488L20.7397 21.7511C20.6503 21.9058 20.4853 22.0011 20.3066 22.0011H17.6934C17.5148 22.0011 17.3497 21.9058 17.2604 21.7511L15.9538 19.488C15.8644 19.3333 15.8644 19.1427 15.9538 18.988L17.2604 16.7248ZM19 17.9879C18.3096 17.9879 17.75 18.5476 17.75 19.2379C17.75 19.9283 18.3096 20.4879 19 20.4879C19.6904 20.4879 20.25 19.9283 20.25 19.2379C20.25 18.5476 19.6904 17.9879 19 17.9879Z",fill:"currentColor"},null,-1)])],8,Kc)):e.name==="upload-audio"?(_(),w("svg",{key:11,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[11]||(n[11]=[d("path",{d:"M10.5 18.5V6.5L20.5 4.5V16.5",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),d("circle",{cx:"7.5",cy:"18.5",r:"3",stroke:"currentColor","stroke-width":"2"},null,-1),d("circle",{cx:"17.5",cy:"16.5",r:"3",stroke:"currentColor","stroke-width":"2"},null,-1)])],8,qc)):e.name==="upload-creator"?(_(),w("svg",{key:12,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[12]||(n[12]=[d("path",{d:"M4.5 11.5L13 4.5L21.5 11.5V20.5C21.5 21.3284 20.8284 22 20 22H6C5.17157 22 4.5 21.3284 4.5 20.5V11.5Z",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"},null,-1),d("path",{d:"M10 22V14.5H16V22",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"},null,-1)])],8,Wc)):e.name==="search"?(_(),w("svg",{key:13,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[13]||(n[13]=[d("circle",{cx:"11",cy:"11",r:"7",stroke:"currentColor","stroke-width":"2"},null,-1),d("path",{d:"M20 20L16.2 16.2",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,Yc)):e.name==="close"?(_(),w("svg",{key:14,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[14]||(n[14]=[d("path",{d:"M7 7L17 17M17 7L7 17",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,Gc)):["profile","services","moon","logout"].includes(e.name)?(_(),w("svg",{key:15,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[e.name==="profile"?(_(),w("path",Jc)):e.name==="services"?(_(),w(J,{key:1},[n[15]||(n[15]=d("path",{d:"M10.4 2.9Q12 1 13.6 2.9L16 6l4.2 1.2q2.2.7 1 3L19 14l.3 4.6q0 2.6-2.5 2L12 19.3l-4.8 1.3q-2.5.6-2.5-2L5 14l-2.2-3.8q-1.2-2.3 1-3L8 6Z"},null,-1)),n[16]||(n[16]=d("path",{fill:"currentColor",stroke:"none",d:"m12 8 1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4Z"},null,-1))],64)):e.name==="moon"?(_(),w("path",Xc)):(_(),w("path",Qc))],8,Zc)):e.name==="chevron"?(_(),w("svg",{key:16,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[17]||(n[17]=[d("path",{d:"M6 9L12 15L18 9",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,eu)):(_(),w("svg",{key:17,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[18]||(n[18]=[d("circle",{cx:"12",cy:"12",r:"8",stroke:"currentColor","stroke-width":"1.8"},null,-1)])],8,tu))}};function Ui(e,t=12){if(!e||typeof e.getBoundingClientRect!="function")return;e.style.setProperty("--bh-shift-x","0px");let n=e.getBoundingClientRect(),i=window.innerWidth||document.documentElement?.clientWidth||0,o=Math.max(n.width,e.offsetWidth||0);if(!i||!o)return;let r=Math.max(n.right,n.left+o),s=0;return r>i-t&&(s=i-t-r),n.left+s<t&&(s=t-n.left),s=Math.round(s),s!==0&&e.style.setProperty("--bh-shift-x",`${s}px`),s}function ji(){let e=new Set;function t(r){r.code&&e.add(r.code),r.stopPropagation()}function n(r){r.stopPropagation()}function i(r){(!r.code||e.has(r.code))&&(r.code&&e.delete(r.code),r.stopPropagation())}function o(){e.clear()}return{onKeydown:t,onKeypress:n,onKeyup:i,onBlur:o}}var Je={nav:6e4,stat:6e4,unread:45e3,searchDefault:12e4,hotSearch:12e4,dynamics:3e4,favorites:6e4,watchlater:3e4,history:3e4,live:3e4},bn=new Map,ti=new Map,Dt="bewly_search_history",ai="bewly_dynamics_tab",Uo="bewly_user_cache",nu="bewly_dyn_baseline_",iu="bewly_dyn_unread_",ou="bewly_msg_unread_",Fs=["reply","at","like","sys","dm"],ru=20,ni=e=>Math.max(0,Math.floor(Number(e??0)||0)),su="itemOpusStyle,listOnlyfans,opusBigCover,onlyfansVote,forwardListHidden,decorationCard,commentsNewVersion,onlyfansAssetsV2,ugcDelete,onlyfansQaCard";function Xe(e,t){let n=bn.get(e);return n?Date.now()-n.at>t?(bn.delete(e),null):n.value:null}function je(e,t){return bn.set(e,{value:t,at:Date.now()}),t}function Tt(e=""){if(!e){bn.clear();return}for(let t of bn.keys())t.startsWith(e)&&bn.delete(t)}function Ee(e,t=""){if(!e||typeof e!="string")return"";let n=e.trim();return n.startsWith("//")?n="https:"+n:n.startsWith("http://")&&(n="https://"+n.slice(7)),t&&n.includes("hdslb.com")&&!n.includes("@")&&(n+=t),n}function $s(){let e=(document.cookie||"").match(/(?:^|;\s*)bili_jct=([^;]+)/);return e?decodeURIComponent(e[1]):""}function Ke(){let e=(document.cookie||"").match(/(?:^|;\s*)DedeUserID=(\d+)/);return e?Number(e[1]):0}function Ki(e,t){return typeof chrome<"u"&&chrome.storage?.local?new Promise(n=>{chrome.storage.local.get({[e]:t},i=>{n(i?i[e]:t)})}):Promise.resolve(t)}function Hs(e){return typeof chrome<"u"&&chrome.storage?.local?new Promise(t=>{chrome.storage.local.set(e,t)}):Promise.resolve()}function ii(e,t){return Hs({[e]:t})}async function Bs(){let e=Ke();if(!e)return null;let t=await Ki(Uo,null);return!t||!t.isLogin||Number(t.mid)!==e?null:t}async function zs(e){if(!e||!e.isLogin||!e.mid){await ii(Uo,null);return}await ii(Uo,{isLogin:!0,mid:Number(e.mid),uname:String(e.uname||""),face:String(e.face||""),money:Number(e.money??0),bcoin:Number(e.bcoin??0),isSenior:!!e.isSenior,level:Number(e.level??0),currentExp:Number(e.currentExp??0),nextExp:Number(e.nextExp??0),isVip:!!e.isVip,vipLabel:String(e.vipLabel||"")})}function oi(e){return`${nu}${e}`}function Ko(e){return`${iu}${e}`}function qi(e){return`${ou}${e}`}function nn(e){let t={},n=0;for(let i of Fs)t[i]=ni(e?.[i]),n+=t[i];return{...t,messagesTotal:n}}async function jo(e){if(!e)return null;let t=await Ki(qi(e),null);return!t||typeof t!="object"?null:{...nn(t),updatedAt:ni(t.updatedAt)}}async function qo(e,t,{forceWrite:n=!1}={}){if(!e||!t||typeof t!="object")return null;let i=nn(t),o=await jo(e);if(!n&&o&&Fs.every(s=>o[s]===i[s]))return o;let r={...i,updatedAt:Math.max(Date.now(),(o?.updatedAt||0)+1)};return await ii(qi(e),r),r}function Us(e){if(!e||typeof document>"u")return"";let t=new RegExp(`(?:^|;\\s*)bp_t_offset_${e}=([^;]+)`,"g"),n="";for(let i of(document.cookie||"").matchAll(t)){let o=decodeURIComponent(i[1]).trim();o&&(!n||yn(o,n)>0)&&(n=o)}return n}function Rs(e,t){if(!e||!t||typeof document>"u")return;let n=encodeURIComponent(String(t).trim()),i=typeof location<"u"&&location.hostname||"",o=i==="bilibili.com"||i.endsWith(".bilibili.com")?"; domain=.bilibili.com":"";try{document.cookie=`bp_t_offset_${e}=${n}; path=/${o}; max-age=2592000; SameSite=Lax`}catch{}}async function vn(e){if(!e)return"";let t=await Ki(oi(e),""),n=typeof t=="string"?t.trim():"",i=Us(e);return i&&(!n||yn(i,n)>0)?(Tt("unread:dynamics"),await ii(oi(e),i).catch(()=>{}),i):n}function yn(e,t){let n=String(e||"").trim(),i=String(t||"").trim();if(!n&&!i)return 0;if(!n)return-1;if(!i)return 1;if(/^\d+$/.test(n)&&/^\d+$/.test(i)){let o=BigInt(n),r=BigInt(i);return o===r?0:o>r?1:-1}return n.localeCompare(i)}function js(e,t){let n=String(e||"").trim(),i=String(t||"").trim();return n?i?yn(n,i)>=0?n:i:n:i}function li(e){return e==="all"?"all":"video"}async function Ks(){let e=await Ki(ai,"video");return li(e)}async function qs(e){let t=li(e);return await ii(ai,t),t}function Wo(e="video"){let t=new Date().getTimezoneOffset();return`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=${encodeURIComponent(e)}&timezone_offset=${t}&features=${su}`}function St(e,t=""){if(!e||typeof e!="string")return t;let n=e.trim();return n?n.startsWith("//")?"https:"+n:n.startsWith("http://")?"https://"+n.slice(7):n:t}async function _n(e,t,n){if(!e)return;let i=String(t||"").trim(),o=typeof n=="number"&&Number.isFinite(n),r=o?Math.max(0,Math.floor(n)):void 0,s={};if(i){let a=await vn(e);if(a&&yn(i,a)<=0){let l=Us(e);(!l||yn(a,l)>0)&&Rs(e,a)}else Rs(e,i),s[oi(e)]=i}o&&(s[Ko(e)]=r),Object.keys(s).length&&await Hs(s)}async function Ws(e){if(!e)return 0;let t=await Ve(`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all/update?type=all&update_baseline=${encodeURIComponent(e)}`,{cache:"no-store"});if(typeof t?.code=="number"&&t.code!==0)throw new Error(t.message||`Dynamics update API error ${t.code}`);return Math.max(0,Number(t?.data?.update_num??0))}var au=new Set(["s.search.bilibili.com","passport.bilibili.com"]);function lu(e){try{return au.has(new URL(e).hostname)}catch{return!1}}async function zo(e,{method:t="GET",body:n,contentType:i,credentials:o="include",cache:r}={}){let s={type:"bewly-api",url:e,method:t,body:n,contentType:i,credentials:o};r&&(s.cache=r);let a=await new Promise((l,p)=>{chrome.runtime.sendMessage(s,u=>{chrome.runtime.lastError?p(new Error(chrome.runtime.lastError.message)):l(u)})});if(a?.ok)return a.data;throw new Error(a?.status?`HTTP ${a.status}`:"Proxy request failed")}async function Ps(e,{method:t="GET",body:n,contentType:i,credentials:o="include",cache:r}={}){let s={Accept:"application/json, text/plain, */*"};i&&(s["Content-Type"]=i);let a={method:t,credentials:o,headers:s};r&&(a.cache=r),n!==void 0&&t!=="GET"&&t!=="HEAD"&&(a.body=n);let l=await fetch(e,a);if(!l.ok)throw new Error(`HTTP ${l.status}`);return l.json()}async function Ve(e,t={}){let n=(t.method||"GET").toUpperCase(),i=(t.credentials||"include")+":"+e,o=n==="GET";if(o&&ti.has(i))return ti.get(i);let s=(async()=>{let a=typeof chrome<"u"&&typeof chrome.runtime?.sendMessage=="function",l=typeof fetch=="function";if(lu(e)&&a)try{return await zo(e,t)}catch{if(l)return Ps(e,t);throw new Error("Request failed")}if(l)try{return await Ps(e,t)}catch{if(a)return zo(e,t);throw new Error("Request failed")}if(a)return zo(e,t);throw new Error("No fetch implementation available")})();if(!o)return s;ti.set(i,s);try{return await s}finally{ti.get(i)===s&&ti.delete(i)}}async function Ys(e=!1){if(!e){let r=Xe("nav",Je.nav);if(r)return r}let i=(await Ve("https://api.bilibili.com/x/web-interface/nav"))?.data||{},o={isLogin:!!i.isLogin,mid:i.mid||0,uname:i.uname||"",face:Ee(i.face,"@160w_160h_1c.webp"),money:Number(i.money??0),bcoin:Number(i.wallet?.bcoin_balance??0),isSenior:Number(i.is_senior_member)===1,level:Number(i.level_info?.current_level??0),currentExp:Number(i.level_info?.current_exp??0),nextExp:i.level_info?.next_exp==="--"?0:Number(i.level_info?.next_exp??0),isVip:Number(i.vipStatus)===1,vipLabel:i.vip?.label?.text||(Number(i.vipStatus)===1?"\u5927\u4F1A\u5458":"")};return zs(o).catch(()=>{}),je("nav",o)}async function Gs(e=!1){let t="stat";if(!e){let o=Xe(t,Je.stat);if(o)return o}let i=(await Ve("https://api.bilibili.com/x/web-interface/nav/stat"))?.data||{};return je(t,{following:Number(i.following??0),follower:Number(i.follower??0),dynamicCount:Number(i.dynamic_count??0)})}function Is(e){let t=e?.status==="fulfilled"?e.value:null;return!!(t&&typeof t=="object"&&!(typeof t.code=="number"&&t.code!==0)&&t.data&&typeof t.data=="object")}async function Zs(e=!1,t=0,n=null){let i="unread:messages";if(!e){let N=Xe(i,Je.unread);if(N)return N}let o=t||Ke(),r=o?await jo(o):null,s=r?.updatedAt||0,[a,l]=await Promise.allSettled([Ve("https://api.bilibili.com/x/msgfeed/unread",{cache:"no-store"}),Ve("https://api.vc.bilibili.com/session_svr/v1/session_svr/single_unread?build=0&mobi_app=web",{cache:"no-store"})]),p=Is(a),u=Is(l);if(!p&&!u)throw new Error("Message unread request failed");if(o){let N=await jo(o);if(N&&N.updatedAt>s)return je(i,nn(N))}let v=p?a.value.data:{},m=u?l.value.data:{},x=n||r||{},b=nn({reply:p?v.reply:x.reply,at:p?v.at:x.at,like:p?v.like:x.like,sys:p?v.sys_msg:x.sys,dm:u?ni(m.follow_unread)+ni(m.unfollow_unread):x.dm});return p&&u?(o&&qo(o,b).catch(()=>{}),je(i,b)):b}async function Js(e=!1,t=0){let n="unread:dynamics";if(!e){let p=Xe(n,Je.unread);if(p!==null)return p}let i=t||Ke(),o=await vn(i),r=o?`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all/update?type=all&update_baseline=${encodeURIComponent(o)}`:Wo("all"),s=await Ve(r,{cache:"no-store"});if(typeof s?.code=="number"&&s.code!==0)throw new Error(s.message||`Dynamics unread API error ${s.code}`);let a=s?.data||{},l=0;if(o){if(l=ni(a.update_num),l>0&&i){let p=await vn(i);p&&yn(p,o)>0&&(l=0)}}else if(i){let p=a.update_baseline||a.items?.[0]?.id_str||"";p&&_n(i,p).catch(()=>{})}return je(n,l)}async function Wi(e,t=""){let n=e||Ke();if(n){if(Tt("unread:dynamics"),t){await _n(n,t,0);return}try{let i=await Ve(Wo("all"),{cache:"no-store"}),o=i?.data?.update_baseline||i?.data?.items?.[0]?.id_str||"";o&&await _n(n,o,0)}catch{}}}function ri(e,t){return Ve(e,{credentials:t?"include":"omit"})}async function Xs(e=!0){let t="searchDefault:"+e,n=Xe(t,Je.searchDefault);if(n)return n;try{let o=(await ri("https://api.bilibili.com/x/web-interface/wbi/search/default?web_location=333.337",e))?.data||{};return je(t,{showName:o.show_name||"\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",keyword:o.name||"",url:o.url||""})}catch{return{showName:"\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",keyword:"",url:""}}}async function Qs(e=!0){let t="hotSearch:"+e,n=Xe(t,Je.hotSearch);if(n)return n;let i=[];try{i=(await ri("https://api.bilibili.com/x/web-interface/wbi/search/square?limit=10&platform=web&web_location=333.337",e))?.data?.trending?.list||[]}catch{i=(await ri("https://s.search.bilibili.com/main/hotword",e))?.list||[]}let o=i.slice(0,10).map((r,s)=>({rank:s+1,keyword:r.keyword||r.show_name||"",showName:r.show_name||r.keyword||""}));return je(t,o)}async function ea(e,t=!0){let n=(e||"").trim();if(!n)return[];let i=encodeURIComponent(n),o;try{let r=await ri(`https://api.bilibili.com/x/web-interface/suggest?term=${i}&highlight=0&spmid=333.337&web_location=333.337`,t);if(r?.code!==0||r.data?.code!==0)throw new Error("Suggestion request failed");o=r.data.result?.tag}catch{o=(await ri(`https://s.search.bilibili.com/main/suggest?term=${i}&main_ver=v1&highlight=`,t))?.result?.tag}return Array.isArray(o)?o.slice(0,10).map(r=>({value:String(r.value||"").trim()})).filter(r=>r.value):[]}async function si(){if(typeof chrome<"u"&&chrome.storage?.local){let e=await new Promise(t=>{chrome.storage.local.get({[Dt]:[]},t)});return Array.isArray(e?.[Dt])?e[Dt]:[]}return[]}async function Yo(e){let t=(e||"").trim();if(!t)return si();let n=await si(),i=[t,...n.filter(o=>o!==t)].slice(0,ru);return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(o=>chrome.storage.local.set({[Dt]:i},o)),i}async function ta(e){let n=(await si()).filter(i=>i!==e);return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(i=>chrome.storage.local.set({[Dt]:n},i)),n}async function na(){return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(e=>chrome.storage.local.set({[Dt]:[]},e)),[]}function cu(e){if(!e||typeof e!="object")return{title:"",cover:""};let t=e.modules?.module_dynamic||{},n=t.major||{},i=(t.desc?.text||"").trim();if(n.archive)return{title:n.archive.title||i,cover:n.archive.cover||""};if(n.ugc_season)return{title:n.ugc_season.title||i,cover:n.ugc_season.cover||""};if(n.pgc)return{title:n.pgc.title||i,cover:n.pgc.cover||""};if(n.opus)return{title:n.opus.title||i||(n.opus.summary?.text||"").trim(),cover:n.opus.pics?.[0]?.url||""};if(n.article)return{title:n.article.title||i,cover:n.article.covers?.[0]||""};if(n.draw)return{title:i,cover:n.draw.items?.[0]?.src||""};if(n.live_rcmd?.content)try{let r=JSON.parse(n.live_rcmd.content)?.live_play_info;if(r)return{title:r.title||i,cover:r.cover||""}}catch{}if(n.live)return{title:n.live.title||i,cover:n.live.cover||""};let o=n.courses||n.medialist||n.music||n.common;if(o)return{title:o.title||i,cover:o.cover||""};if(n.blocked){let r=n.blocked.bg_img,s=typeof r=="string"?r:r?.img_day||r?.img_dark||"";return{title:i||n.blocked.title||n.blocked.hint_message||"",cover:s}}return{title:i,cover:""}}function uu(e){if(!e||typeof e!="object"||e.visible===!1)return null;let t=e.modules?.module_author||{},n=e.modules?.module_dynamic||{},i=n.major||{},o=(n.desc?.text||"").trim(),r=e.id_str?`https://t.bilibili.com/${e.id_str}`:"https://t.bilibili.com/",s={id:e.id_str||i.archive?.bvid||String(Math.random()),bvid:"",aid:"",authorName:t.name||"",authorFace:Ee(t.face,"@64w_64h_1c.webp"),pubTime:t.pub_time||(t.pub_ts?fa(t.pub_ts):"")};if(i.archive){let m=i.archive;return{...s,id:e.id_str||m.bvid||s.id,kind:"video",bvid:m.bvid||"",aid:m.aid||"",title:m.title||o||"\u65E0\u6807\u9898\u89C6\u9891",cover:Ee(m.cover,"@320w_200h_1c.webp"),duration:m.duration_text||m.badge?.text||"",url:St(m.jump_url,m.bvid?`https://www.bilibili.com/video/${m.bvid}`:r)}}if(i.ugc_season){let m=i.ugc_season;return{...s,kind:"video",aid:m.aid||"",title:m.title||o||"\u5408\u96C6\u66F4\u65B0",cover:Ee(m.cover,"@320w_200h_1c.webp"),duration:m.duration_text||m.badge?.text||"\u5408\u96C6",url:St(m.jump_url,m.aid?`https://www.bilibili.com/video/av${m.aid}`:r)}}if(i.pgc){let m=i.pgc;return{...s,kind:"video",title:m.title||o||"\u756A\u5267\u66F4\u65B0",cover:Ee(m.cover,"@320w_200h_1c.webp"),duration:m.badge?.text||"\u756A\u5267",url:St(m.jump_url,m.epid?`https://www.bilibili.com/bangumi/play/ep${m.epid}`:r)}}if(i.blocked){let m=i.blocked,x=m.bg_img,b=typeof x=="string"?x:x?.img_day||x?.img_dark||"";return{...s,kind:"post",title:o||m.title||m.hint_message||"\u5145\u7535\u4E13\u5C5E\u52A8\u6001",cover:Ee(b,"@320w_200h_1c.webp"),duration:m.blocked_type===3?"\u5145\u7535\u4E13\u5C5E":"\u52A8\u6001",url:St(m.jump_url,r)}}if(i.opus){let m=i.opus,x=(m.summary?.text||"").trim();return{...s,kind:"post",title:m.title||o||x.slice(0,60)||"\u52A8\u6001\u66F4\u65B0",cover:Ee(m.pics?.[0]?.url||"","@320w_200h_1c.webp"),duration:e.type==="DYNAMIC_TYPE_ARTICLE"?"\u4E13\u680F":"\u52A8\u6001",url:St(m.jump_url,r)}}if(i.article){let m=i.article;return{...s,kind:"post",title:m.title||o||"\u4E13\u680F\u66F4\u65B0",cover:Ee(m.covers?.[0]||"","@320w_200h_1c.webp"),duration:"\u4E13\u680F",url:St(m.jump_url,r)}}if(i.draw)return{...s,kind:"post",title:o.slice(0,60)||"\u56FE\u7247\u52A8\u6001",cover:Ee(i.draw.items?.[0]?.src||"","@320w_200h_1c.webp"),duration:"\u52A8\u6001",url:r};if(i.live_rcmd?.content){let m=null;try{m=JSON.parse(i.live_rcmd.content)?.live_play_info||null}catch{}if(m)return{...s,kind:"post",title:m.title||o||"\u6B63\u5728\u76F4\u64AD",cover:Ee(m.cover||"","@320w_200h_1c.webp"),duration:"\u76F4\u64AD",url:St(m.link,r)}}if(i.live){let m=i.live;return{...s,kind:"post",title:m.title||o||"\u76F4\u64AD\u52A8\u6001",cover:Ee(m.cover||"","@320w_200h_1c.webp"),duration:m.badge?.text||"\u76F4\u64AD",url:St(m.jump_url,r)}}let a=i.courses||i.medialist||i.music||i.common;if(a){let m=a.badge?.text||(i.courses?"\u8BFE\u5802":i.music?"\u97F3\u9891":i.medialist?"\u64AD\u5355":"\u52A8\u6001");return{...s,kind:"post",title:a.title||o||"\u52A8\u6001\u66F4\u65B0",cover:Ee(a.cover||"","@320w_200h_1c.webp"),duration:m,url:St(a.jump_url,r)}}if(e.orig){let m=cu(e.orig),x=o&&o!=="\u8F6C\u53D1\u52A8\u6001"?o.slice(0,60):m.title?`\u8F6C\u53D1\uFF1A${m.title.slice(0,56)}`:"\u8F6C\u53D1\u52A8\u6001";return{...s,kind:"post",title:x,cover:Ee(m.cover,"@320w_200h_1c.webp"),duration:"\u8F6C\u53D1",url:r}}let l=n.additional||{},p=l.reserve?.title||l.vote?.desc||l.ugc?.title||l.common?.title||l.goods?.items?.[0]?.name||"",u=l.ugc?.cover||l.common?.cover||"",v=(o||p||t.pub_action||"").trim();return v||e.id_str?{...s,kind:"post",title:(v||"\u52A8\u6001\u66F4\u65B0").slice(0,60),cover:Ee(u,"@320w_200h_1c.webp"),duration:l.reserve?"\u9884\u7EA6":l.vote?"\u6295\u7968":"\u52A8\u6001",url:r}:null}async function ia(e="video",t=!1){let n=e||"video",i=`dynamics:${n}`;if(!t){let l=Xe(i,Je.dynamics);if(l)return l}let o=await Ve(Wo(n),{cache:"no-store"});if(typeof o?.code=="number"&&o.code!==0)throw new Error(o.message||`Dynamics API error ${o.code}`);let r=o?.data?.items||[],s=o?.data?.update_baseline||r[0]?.id_str||"",a=r.map(uu).filter(Boolean).slice(0,20);return je(i,{items:a,baseline:s})}async function oa(e,t=!1){if(!e)return[];let n=`favorites:folders:${e}`;if(!t){let r=Xe(n,Je.favorites);if(r)return r}let o=((await Ve(`https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=${encodeURIComponent(e)}`))?.data?.list||[]).map(r=>({id:r.id,title:r.title||"\u9ED8\u8BA4\u6536\u85CF\u5939",count:Number(r.media_count??0)}));return je(n,o)}async function ra(e,t=!1){if(!e)return[];let n=`favorites:items:${e}`;if(!t){let r=Xe(n,Je.favorites);if(r)return r}let o=((await Ve(`https://api.bilibili.com/x/v3/fav/resource/list?media_id=${encodeURIComponent(e)}&pn=1&ps=20&platform=web`))?.data?.medias||[]).map(r=>({id:r.id,bvid:r.bvid||"",title:r.title||"",cover:Ee(r.cover,"@320w_200h_1c.webp"),duration:gn(r.duration),authorName:r.upper?.name||"",url:r.bvid?`https://www.bilibili.com/video/${r.bvid}`:`https://www.bilibili.com/video/av${r.id}`}));return je(n,o)}async function sa(e=!1){let t="watchlater";if(!e){let o=Xe(t,Je.watchlater);if(o)return o}let i=((await Ve("https://api.bilibili.com/x/v2/history/toview/web"))?.data?.list||[]).slice(0,24).map(o=>({aid:o.aid,bvid:o.bvid||"",title:o.title||"",cover:Ee(o.pic,"@320w_200h_1c.webp"),duration:gn(o.duration),progressPercent:da(o.progress,o.duration),authorName:o.owner?.name||"",url:o.bvid?`https://www.bilibili.com/list/watchlater?bvid=${o.bvid}`:`https://www.bilibili.com/list/watchlater?oid=${o.aid}`}));return je(t,i)}async function aa(e){let t=$s();if(!t||!e)return!1;let n=new URLSearchParams({aid:String(e),csrf:t}).toString();return(await Ve("https://api.bilibili.com/x/v2/history/toview/del",{method:"POST",body:n,contentType:"application/x-www-form-urlencoded"}))?.code===0?(Tt("watchlater"),!0):!1}async function la(e=!1){let t="history";if(!e){let o=Xe(t,Je.history);if(o)return o}let i=((await Ve("https://api.bilibili.com/x/web-interface/history/cursor?ps=30&type=all"))?.data?.list||[]).map(o=>{let r=o.history||{},s=o.uri||"";s||(r.bvid?s=`https://www.bilibili.com/video/${r.bvid}`:r.business==="pgc"&&r.epid?s=`https://www.bilibili.com/bangumi/play/ep${r.epid}`:r.business==="live"&&r.oid?s=`https://live.bilibili.com/${r.oid}`:r.business==="article"&&r.oid?s=`https://www.bilibili.com/read/cv${r.oid}`:s="https://www.bilibili.com/account/history");let a=o.cover||o.covers?.[0]||"";return{id:`${r.business||"v"}-${r.oid||r.bvid||o.view_at}`,bvid:r.bvid||"",title:o.title||"",cover:Ee(a,"@320w_200h_1c.webp"),authorName:o.author_name||"",badge:o.badge||"",duration:gn(o.duration),progressText:du(o.progress,o.duration),progressPercent:da(o.progress,o.duration),viewTime:fa(o.view_at),url:s}});return je(t,i)}async function ca(e=!1){let t="live";if(!e){let o=Xe(t,Je.live);if(o)return o}let i=((await Ve("https://api.live.bilibili.com/xlive/web-ucenter/user/following?page=1&page_size=24&ignoreRecord=1&hit_ab=true"))?.data?.list||[]).filter(o=>Number(o.live_status)===1).slice(0,12).map(o=>({roomid:o.roomid,uname:o.uname||"",title:o.title||"",face:Ee(o.face,"@96w_96h_1c.webp"),area:o.area_name_v2||"",url:`https://live.bilibili.com/${o.roomid}`}));return je(t,i)}async function ua(){let e=$s();if(!e)return!1;let t=new URLSearchParams({biliCSRF:e}).toString();return(await Ve("https://passport.bilibili.com/login/exit/v2",{method:"POST",body:t,contentType:"application/x-www-form-urlencoded"}))?.code===0?(zs(null).catch(()=>{}),!0):!1}function gn(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=Math.floor(t/3600),i=Math.floor(t%3600/60),o=Math.floor(t%60),r=s=>String(s).padStart(2,"0");return n>0?`${n}:${r(i)}:${r(o)}`:`${r(i)}:${r(o)}`}function da(e,t){let n=Number(e),i=Number(t);return n===-1?100:!Number.isFinite(n)||!Number.isFinite(i)||i<=0||n<=0?0:Math.min(100,Math.max(4,Math.round(n/i*100)))}function du(e,t){let n=Number(e);return n===-1?"\u5DF2\u770B\u5B8C":!Number.isFinite(n)||n<=0?"":Number(t)>0?`${gn(n)} / ${gn(t)}`:gn(n)}function fa(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t*1e3),i=new Date,o=a=>String(a).padStart(2,"0"),r=`${o(n.getHours())}:${o(n.getMinutes())}`;if(n.toDateString()===i.toDateString())return`\u4ECA\u5929 ${r}`;let s=new Date(i);return s.setDate(i.getDate()-1),n.toDateString()===s.toDateString()?`\u6628\u5929 ${r}`:`${n.getMonth()+1}-${n.getDate()} ${r}`}var fu=["placeholder"],hu={type:"submit",class:"bh-search-btn","aria-label":"\u641C\u7D22"},pu=["aria-busy"],mu=["inert"],bu=["onClick"],gu=["inert"],vu={class:"bh-section-head"},yu={class:"bh-history-tags"},_u=["onClick"],wu={class:"bh-history-label"},xu=["aria-label","onClick"],Eu=["inert"],Nu={key:0,class:"bh-state-box"},ku={key:1,class:"bh-trending-grid"},Cu=["onClick"],Ou={class:"bh-trending-text"},Su={key:2,class:"bh-state-box"},ha={__name:"SearchBar",props:{personalized:{type:Boolean,default:!0},openInNewTab:{type:Boolean,default:!1},isVideoPage:{type:Boolean,default:!1}},setup(e){let t=e,n=G(null),i=G(null),o=G(null),r=G(""),s=G(""),a=G(!1),l=G(!1),p=G("\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B"),u=G(""),v=G(""),m=G([]),x=G([]),b=G([]),N=G(""),P=G(-1),K=G(!1),L=ji(),q=null,ne=0,R=!1;function V(h){if(!h||typeof h!="string")return"";let g=h.trim();g.startsWith("//")&&(g="https:"+g);try{let y=new URL(g);if((y.protocol==="https:"||y.protocol==="http:")&&(y.hostname==="bilibili.com"||y.hostname.endsWith(".bilibili.com")))return y.href}catch{return""}return""}function Ne(){if(location.hostname==="search.bilibili.com"){let g=new URLSearchParams(location.search).get("keyword");g&&(r.value=g,s.value=g)}}let Y=!1;function B(h,g){if(g!=="local"||!h[Dt])return;Y=!0;let y=h[Dt].newValue;m.value=Array.isArray(y)?y:[]}function se(){R||(R=!0,chrome.storage.onChanged.addListener(B),si().then(h=>{Y||(m.value=h)}).catch(()=>{}),ee(),M())}async function ee(){let h=t.personalized,g=await Xs(h);h===t.personalized&&(p.value=g.showName,u.value=g.keyword,v.value=V(g.url))}async function M(){let h=t.personalized;K.value=!0;let g=await Qs(h).catch(()=>[]);h===t.personalized&&(x.value=g,K.value=!1)}Gn(()=>t.personalized,()=>{p.value="\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",u.value=v.value="",x.value=[],ee(),R&&M(),a.value&&at(0)});function ie(){Ft(()=>{o.value&&Ui(o.value)})}function pe(){a.value=!0,document.addEventListener("pointerdown",tt,!0),ie(),se()}function Ae(){a.value||(pe(),at(0))}function Qe(h=!1){clearTimeout(q),ne+=1,h||(N.value="",b.value=[]),P.value=-1}function ye(){a.value&&(a.value=!1,document.removeEventListener("pointerdown",tt,!0)),Qe()}function zt(h){h.isComposing||(a.value||pe(),at(180,!0))}function at(h,g=!1){s.value=r.value;let y=s.value.trim();if(Qe(g&&!!y),!y){ie();return}let k=ne;q=setTimeout(async()=>{let D=await ea(y,t.personalized).catch(()=>[]);ne===k&&(N.value=y,b.value=D,D.length&&ie())},h)}function xn(h,g){let y=(g||"").trim();if(!y)return[{text:h,match:!1}];let k=h.toLowerCase(),D=y.toLowerCase(),S=k.indexOf(D);return S<0?[{text:h,match:!1}]:[...S>0?[{text:h.slice(0,S),match:!1}]:[],{text:h.slice(S,S+y.length),match:!0},...S+y.length<h.length?[{text:h.slice(S+y.length),match:!1}]:[]]}function Vt(h){t.isVideoPage||t.openInNewTab?window.open(h,"_blank","noopener"):location.href=h}function et(){let h=n.value?.getRootNode?.()?.activeElement;return h&&n.value?.contains(h)?h:null}function _e(){let h=et();h?h.blur?.():i.value?.blur?.()}function Fe(){!a.value&&!et()||(ye(),_e())}function gt(){document.hidden&&Fe()}async function $e(h){let g=(h??r.value).trim();if(!g){if(v.value){ye(),_e(),Vt(v.value);return}let y=u.value.trim();if(!y)return;r.value=y,s.value=y,await Yo(y),ye(),_e(),Vt(`https://search.bilibili.com/all?keyword=${encodeURIComponent(y)}`);return}r.value=g,s.value=g,await Yo(g),ye(),_e(),Vt(`https://search.bilibili.com/all?keyword=${encodeURIComponent(g)}`)}function qe(){r.value="",s.value="",Qe(),i.value?.focus(),Ae(),ie()}async function vt(h){await ta(h)}async function At(){await na()}function Ut(h){return l.value||h.isComposing||h.keyCode===229}function He(h){if(L.onKeydown(h),!Ut(h)){if(h.key==="Escape"){h.preventDefault(),ye(),_e();return}if(h.key==="Enter"){if(h.preventDefault(),h.repeat)return;P.value>=0&&b.value[P.value]?$e(b.value[P.value].value):$e();return}if(!(c.value||!b.value.length)){if(h.key==="ArrowDown"){h.preventDefault();let g=P.value<0?0:Math.min(b.value.length-1,P.value+1);P.value=g,r.value=b.value[g].value}else if(h.key==="ArrowUp")if(h.preventDefault(),P.value<=0)P.value=-1,r.value=s.value;else{let g=P.value-1;P.value=g,r.value=b.value[g].value}}}}function jt(h){L.onBlur();let g=h.relatedTarget;(!g||!n.value?.contains(g))&&ye()}function tt(h){if(!a.value)return;let g=h.composedPath?.()||[];n.value&&!g.includes(n.value)&&ye()}let c=ge(()=>N.value!==s.value.trim()),f=ge(()=>a.value&&(!N.value||b.value.length>0));return Ht(()=>{Ne(),window.addEventListener("blur",Fe),document.addEventListener("visibilitychange",gt),typeof requestIdleCallback=="function"?requestIdleCallback(ee):setTimeout(ee,300)}),Yn(()=>{R&&chrome.runtime?.id&&chrome.storage.onChanged.removeListener(B),Qe(),L.onBlur(),window.removeEventListener("blur",Fe),document.removeEventListener("visibilitychange",gt),document.removeEventListener("pointerdown",tt,!0)}),(h,g)=>(_(),w("div",{ref_key:"rootRef",ref:n,class:"bh-search-wrap",onFocusout:jt},[d("form",{class:fe(["bh-search-box",{"is-focused":a.value}]),role:"search",onSubmit:g[6]||(g[6]=bt(y=>$e(),["prevent"]))},[Ii(d("input",{ref_key:"inputRef",ref:i,"onUpdate:modelValue":g[0]||(g[0]=y=>r.value=y),class:"bh-search-input",type:"text",inputmode:"search",enterkeyhint:"search",accesskey:"s",maxlength:"100",autocomplete:"off",placeholder:p.value,"aria-label":"\u641C\u7D22 B \u7AD9\u5185\u5BB9",onFocus:Ae,onClick:Ae,onInput:zt,onCompositionstart:g[1]||(g[1]=y=>l.value=!0),onCompositionend:g[2]||(g[2]=y=>l.value=!1),onKeydown:He,onKeypress:g[3]||(g[3]=(...y)=>ce(L).onKeypress&&ce(L).onKeypress(...y)),onKeyup:g[4]||(g[4]=(...y)=>ce(L).onKeyup&&ce(L).onKeyup(...y))},null,40,fu),[[zi,r.value]]),r.value?(_(),w("button",{key:0,type:"button",class:"bh-search-clear","aria-label":"\u6E05\u7A7A\u641C\u7D22\u8BCD",onMousedown:g[5]||(g[5]=bt(()=>{},["prevent"])),onClick:qe},[z(he,{name:"close",size:14})],32)):X("v-if",!0),d("button",hu,[z(he,{name:"search",size:16})])],34),z(tn,{css:!1,onLeave:ce(ei)},{default:$t(()=>[f.value?(_(),w("div",{key:0,ref_key:"panelRef",ref:o,class:"bh-search-panel","aria-busy":c.value},[b.value.length?(_(),w("div",{key:0,class:"bh-suggest-list",inert:c.value},[(_(!0),w(J,null,be(b.value,(y,k)=>(_(),w("button",{key:y.value,type:"button",class:fe(["bh-suggest-item",{"is-active":k===P.value}]),onMousedown:g[7]||(g[7]=bt(()=>{},["prevent"])),onClick:D=>$e(y.value)},[z(he,{name:"search",size:14}),d("span",null,[(_(!0),w(J,null,be(xn(y.value,N.value),(D,S)=>(_(),w("span",{key:S,class:fe({"bh-suggest-hl":D.match})},H(D.text),3))),128))])],42,bu))),128))],8,mu)):(_(),w(J,{key:1},[m.value.length?(_(),w("div",{key:0,class:"bh-search-section",inert:c.value},[d("div",vu,[g[12]||(g[12]=d("span",{class:"bh-section-title"},"\u641C\u7D22\u5386\u53F2",-1)),d("button",{type:"button",class:"bh-text-btn",onMousedown:g[8]||(g[8]=bt(()=>{},["prevent"])),onClick:At},"\u6E05\u7A7A",32)]),d("div",yu,[(_(!0),w(J,null,be(m.value,y=>(_(),w("span",{key:y,class:"bh-history-tag"},[d("button",{type:"button",class:"bh-history-btn",onMousedown:g[9]||(g[9]=bt(()=>{},["prevent"])),onClick:k=>$e(y)},[d("span",wu,H(y),1)],40,_u),d("button",{type:"button",class:"bh-history-del","aria-label":`\u5220\u9664\u641C\u7D22\u5386\u53F2 ${y}`,onMousedown:g[10]||(g[10]=bt(()=>{},["prevent"])),onClick:k=>vt(y)}," \xD7 ",40,xu)]))),128))])],8,gu)):X("v-if",!0),d("div",{class:"bh-search-section",inert:c.value},[g[13]||(g[13]=d("div",{class:"bh-section-head"},[d("span",{class:"bh-section-title"},"bilibili \u70ED\u641C")],-1)),K.value&&!x.value.length?(_(),w("div",Nu,"\u6B63\u5728\u52A0\u8F7D\u70ED\u641C...")):x.value.length?(_(),w("div",ku,[(_(!0),w(J,null,be(x.value,y=>(_(),w("button",{key:y.keyword+y.rank,type:"button",class:"bh-trending-item",onMousedown:g[11]||(g[11]=bt(()=>{},["prevent"])),onClick:k=>$e(y.keyword)},[d("span",{class:fe(["bh-rank",{"is-top":y.rank<=3}])},H(y.rank),3),d("span",Ou,H(y.showName),1)],40,Cu))),128))])):(_(),w("div",Su,"\u6682\u65E0\u70ED\u641C\u6570\u636E"))],8,Eu)],64))],8,pu)):X("v-if",!0)]),_:1},8,["onLeave"])],544))}};var ci={logo:{label:"\u9996\u9875",href:"https://www.bilibili.com/",hasPanel:!1},categories:{label:"\u5206\u533A",href:"https://www.bilibili.com/",hasPanel:!0},bangumi:{label:"\u756A\u5267",href:"https://www.bilibili.com/anime/",hasPanel:!1},live:{label:"\u76F4\u64AD",href:"https://live.bilibili.com/",hasPanel:!0},ranking:{label:"\u6392\u884C\u699C",href:"https://www.bilibili.com/v/popular/rank/all",hasPanel:!1},game:{label:"\u6E38\u620F\u4E2D\u5FC3",href:"https://game.bilibili.com/platform",hasPanel:!1},mall:{label:"\u4F1A\u5458\u8D2D",href:"https://show.bilibili.com/platform/home.html",hasPanel:!1},manga:{label:"\u6F2B\u753B",href:"https://manga.bilibili.com/",hasPanel:!1},download:{label:"\u4E0B\u8F7D\u5BA2\u6237\u7AEF",href:"https://app.bilibili.com/",hasPanel:!1}},wn={userInfo:{label:"\u767B\u5F55",href:"https://space.bilibili.com/",hasPanel:!0},vip:{label:"\u5927\u4F1A\u5458",href:"https://account.bilibili.com/big",hasPanel:!1},messages:{label:"\u6D88\u606F",href:"https://message.bilibili.com/",hasPanel:!0},dynamics:{label:"\u52A8\u6001",href:"https://t.bilibili.com/",hasPanel:!0},favorites:{label:"\u6536\u85CF",href:"https://space.bilibili.com/",hasPanel:!0},watchlater:{label:"\u7A0D\u540E\u518D\u770B",href:"https://www.bilibili.com/list/watchlater",hasPanel:!0},history:{label:"\u5386\u53F2",href:"https://www.bilibili.com/account/history",hasPanel:!0},upload:{label:"\u6295\u7A3F",href:"https://member.bilibili.com/platform/upload/video/frame",hasPanel:!0}},pa=[{name:"\u756A\u5267",href:"https://www.bilibili.com/anime/",icon:"header-icon-anime"},{name:"\u56FD\u521B",href:"https://www.bilibili.com/guochuang/",icon:"header-icon-guochuang"},{name:"\u7535\u5F71",href:"https://www.bilibili.com/movie/",icon:"header-icon-movie"},{name:"\u7535\u89C6\u5267",href:"https://www.bilibili.com/tv/",icon:"header-icon-tv"},{name:"\u7EFC\u827A",href:"https://www.bilibili.com/variety/",icon:"header-icon-zongyi"},{name:"\u7EAA\u5F55\u7247",href:"https://www.bilibili.com/documentary/",icon:"header-icon-documentary"},{name:"\u52A8\u753B",href:"https://www.bilibili.com/v/douga/",icon:"header-icon-douga"},{name:"\u6E38\u620F",href:"https://www.bilibili.com/v/game/",icon:"header-icon-game"},{name:"\u9B3C\u755C",href:"https://www.bilibili.com/v/kichiku/",icon:"header-icon-kichiku"},{name:"\u97F3\u4E50",href:"https://www.bilibili.com/v/music/",icon:"header-icon-music"},{name:"\u821E\u8E48",href:"https://www.bilibili.com/v/dance/",icon:"header-icon-dance"},{name:"\u5F71\u89C6",href:"https://www.bilibili.com/v/cinephile/",icon:"header-icon-cinephile"},{name:"\u5A31\u4E50",href:"https://www.bilibili.com/v/ent/",icon:"header-icon-ent"},{name:"\u77E5\u8BC6",href:"https://www.bilibili.com/v/knowledge/",icon:"header-icon-knowledge"},{name:"\u79D1\u6280",href:"https://www.bilibili.com/v/tech/",icon:"header-icon-tech"},{name:"\u8D44\u8BAF",href:"https://www.bilibili.com/v/information/",icon:"header-icon-information"},{name:"\u7F8E\u98DF",href:"https://www.bilibili.com/v/food/",icon:"header-icon-food"},{name:"\u751F\u6D3B",href:"https://www.bilibili.com/v/life/",icon:"header-icon-life"},{name:"\u6C7D\u8F66",href:"https://www.bilibili.com/v/car/",icon:"header-icon-car"},{name:"\u65F6\u5C1A",href:"https://www.bilibili.com/v/fashion/",icon:"header-icon-fashion"},{name:"\u8FD0\u52A8",href:"https://www.bilibili.com/v/sports/",icon:"header-icon-sports"},{name:"\u52A8\u7269\u5708",href:"https://www.bilibili.com/v/animal/",icon:"header-icon-animal"}],ma=[{name:"\u4E13\u680F",href:"https://www.bilibili.com/read/home",icon:"header-icon-read"},{name:"\u76F4\u64AD",href:"https://live.bilibili.com/",icon:"header-icon-live"},{name:"\u6D3B\u52A8",href:"https://www.bilibili.com/blackboard/x/act_list",icon:"header-icon-activit"},{name:"\u8BFE\u5802",href:"https://www.bilibili.com/cheese/",icon:"header-icon-mooc"},{name:"\u65B0\u6B4C\u70ED\u699C",href:"https://music.bilibili.com/pc/music-center/",icon:"header-icon-musicplus"},{name:"\u641E\u7B11",href:"https://www.bilibili.com/v/life/funny/",icon:"header-icon-gaoxiao"}],ba=[{key:"reply",label:"\u56DE\u590D\u6211\u7684",href:"https://message.bilibili.com/#/reply"},{key:"at",label:"@ \u6211\u7684",href:"https://message.bilibili.com/#/at"},{key:"like",label:"\u6536\u5230\u7684\u8D5E",href:"https://message.bilibili.com/#/love"},{key:"sys",label:"\u7CFB\u7EDF\u6D88\u606F",href:"https://message.bilibili.com/#/system"},{key:"dm",label:"\u6211\u7684\u6D88\u606F",href:"https://message.bilibili.com/#/whisper"}],ga=[{id:"article",label:"\u4E13\u680F\u6295\u7A3F",icon:"upload-article",href:"https://member.bilibili.com/platform/upload/text/apply"},{id:"audio",label:"\u97F3\u9891\u6295\u7A3F",icon:"upload-audio",href:"https://member.bilibili.com/platform/upload/audio/frame"},{id:"video",label:"\u89C6\u9891\u6295\u7A3F",icon:"upload-video",href:"https://member.bilibili.com/platform/upload/video/frame"},{id:"manage",label:"\u6295\u7A3F\u7BA1\u7406",icon:"upload-manage",href:"https://member.bilibili.com/platform/upload-manager/article"},{id:"creator",label:"\u521B\u4F5C\u9996\u9875",icon:"upload-creator",href:"https://member.bilibili.com/platform/home"}];var Du={class:"bh-panel bh-user-panel"},Tu={class:"bh-user-head"},Vu=["href","target","aria-label"],Au=["src","alt"],Mu=["href","target"],Lu={class:"bh-user-badges"},Ru={key:0,class:"bh-vip-pill"},Pu={key:1,class:"bh-senior"},Iu=["aria-label","width","viewBox"],Fu=["width","fill"],$u={fill:"white",transform:"translate(2 2)"},Hu=["d"],Bu={key:0,d:"M28 0L24 5H27L26 9L31 3.5H28Z"},zu={key:1,class:"bh-exp-box"},Uu={class:"bh-exp-row"},ju={class:"bh-exp-bar"},Ku={class:"bh-coins-row"},qu={class:"bh-coins-val"},Wu={class:"bh-coins-val"},Yu={class:"bh-stats-grid"},Gu=["href","target"],Zu={class:"bh-stat-num"},Ju=["href","target"],Xu={class:"bh-stat-num"},Qu=["href","target"],ed={class:"bh-stat-num"},td=["href","target"],nd={class:"bh-user-links"},id=["target"],od=["target"],rd=["aria-expanded"],sd=["inert"],ad={class:"bh-user-options"},ld=["href","target"],cd=["aria-expanded"],ud=["inert"],dd={class:"bh-user-options"},fd=["aria-pressed","onClick"],hd=["disabled"],pd={key:1,class:"bh-state-box"},va={__name:"UserCard",props:{user:{type:Object,required:!0},stat:{type:Object,default:null},target:{type:String,default:"_self"},theme:{type:String,default:"auto"},dark:Boolean},setup(e){let t=e,n=G(!1),i=G(""),o=["game","mall","manga","download"].map(b=>ci[b]),r={auto:"\u81EA\u52A8",light:"\u6D45\u8272",dark:"\u6DF1\u8272"};function s(b){chrome.storage.sync.set({theme:b}),i.value=""}let a=["M0 0H7V9H0ZM2 2V7H5V2Z","M1 0H5V7H7V9H0V7H3V2H1Z","M0 0H7V5H2V7H7V9H0V3H5V2H0Z","M0 0H7V9H0V7H5V5H2V3H5V2H0Z","M0 0H2V4H5V0H7V9H5V6H0Z","M0 0H7V2H2V3H7V9H0V7H5V5H0Z","M0 0H7V2H2V3H7V9H0ZM2 5V7H5V5Z"],l=["#c0c4cc","#c0c4cc","#95ddb2","#92d1e5","#ffb37c","#ff6c00","#ff0000"],p=ge(()=>t.user.isSenior&&t.user.level===6),u=ge(()=>Math.min(100,Math.max(0,Math.round(t.user.currentExp/t.user.nextExp*100)))),v=ge(()=>t.user?.mid?`https://space.bilibili.com/${t.user.mid}`:"https://space.bilibili.com/");function m(b){let N=Number(b??0);return Number.isFinite(N)?N>=1e4?(N/1e4).toFixed(1).replace(/\.0$/,"")+"\u4E07":String(N):"-"}async function x(){if(!n.value){n.value=!0;try{await ua()&&location.reload()}finally{n.value=!1}}}return(b,N)=>(_(),w("div",Du,[e.user.isLogin?(_(),w(J,{key:0},[d("div",Tu,[e.user.face?(_(),w("a",{key:0,class:"bh-user-avatar-link",href:v.value,target:e.target,"aria-label":e.user.uname},[d("img",{class:"bh-user-avatar",src:e.user.face,alt:e.user.uname,referrerpolicy:"no-referrer"},null,8,Au)],8,Vu)):X("v-if",!0),d("a",{class:"bh-user-name",href:v.value,target:e.target},H(e.user.uname),9,Mu),d("div",Lu,[e.user.isVip?(_(),w("span",Ru,H(e.user.vipLabel||"\u5927\u4F1A\u5458"),1)):X("v-if",!0),e.user.isSenior?(_(),w("span",Pu,"\u786C\u6838\u4F1A\u5458")):X("v-if",!0),(_(),w("svg",{class:"bh-level",role:"img","aria-label":"LV"+e.user.level,width:p.value?34:26,height:"13",viewBox:p.value?"0 0 34 13":"0 0 26 13"},[d("rect",{width:p.value?34:26,height:"13",rx:"1",fill:l[e.user.level]},null,8,Fu),d("g",$u,[N[2]||(N[2]=d("path",{d:"M0 0H2V7H6V9H0ZM7 0H9V5L10.5 6.5 12 5V0H14V6L11 9H10L7 6Z"},null,-1)),d("path",{transform:"translate(15 0)","fill-rule":"evenodd",d:a[e.user.level]},null,8,Hu),p.value?(_(),w("path",Bu)):X("v-if",!0)])],8,Iu))]),e.user.level<6&&e.user.nextExp>0?(_(),w("div",zu,[d("div",Uu,[d("span",null,"\u5F53\u524D\u6210\u957F "+H(e.user.currentExp),1),d("span",null,"\u4E0B\u4E00\u7EA7 "+H(e.user.nextExp),1)]),d("div",ju,[d("div",{class:"bh-exp-fill",style:Ye({width:u.value+"%"})},null,4)])])):X("v-if",!0)]),d("div",Ku,[d("span",null,[N[3]||(N[3]=mt("\u786C\u5E01: ",-1)),d("strong",qu,H(e.user.money),1)]),d("span",null,[N[4]||(N[4]=mt("B\u5E01: ",-1)),d("strong",Wu,H(e.user.bcoin),1)])]),d("div",Yu,[d("a",{class:"bh-stat-item",href:`${v.value}/fans/follow`,target:e.target},[d("span",Zu,H(e.stat?m(e.stat.following):"-"),1),N[5]||(N[5]=d("span",{class:"bh-stat-label"},"\u5173\u6CE8",-1))],8,Gu),d("a",{class:"bh-stat-item",href:`${v.value}/fans/fans`,target:e.target},[d("span",Xu,H(e.stat?m(e.stat.follower):"-"),1),N[6]||(N[6]=d("span",{class:"bh-stat-label"},"\u7C89\u4E1D",-1))],8,Ju),d("a",{class:"bh-stat-item",href:`${v.value}/dynamic`,target:e.target},[d("span",ed,H(e.stat?m(e.stat.dynamicCount):"-"),1),N[7]||(N[7]=d("span",{class:"bh-stat-label"},"\u52A8\u6001",-1))],8,Qu)]),d("a",{class:"bh-user-vip",href:ce(wn).vip.href,target:e.target},[z(he,{name:"vip",size:20}),N[8]||(N[8]=mt("\u5927\u4F1A\u5458\u4E2D\u5FC3",-1)),z(he,{name:"chevron",size:15})],8,td),d("div",nd,[d("a",{class:"bh-menu-row",href:"https://account.bilibili.com/account/home",target:e.target},[z(he,{name:"profile",size:18}),N[9]||(N[9]=mt("\u4E2A\u4EBA\u4E2D\u5FC3",-1)),z(he,{name:"chevron",size:16})],8,id),d("a",{class:"bh-menu-row",href:"https://member.bilibili.com/platform/upload-manager/article",target:e.target},[z(he,{name:"upload-manage",size:18}),N[10]||(N[10]=mt("\u6295\u7A3F\u7BA1\u7406",-1)),z(he,{name:"chevron",size:16})],8,od),d("button",{type:"button",class:"bh-menu-row","aria-expanded":i.value==="services",onClick:N[0]||(N[0]=P=>i.value=i.value==="services"?"":"services")},[z(he,{name:"services",size:18}),N[11]||(N[11]=mt("\u63A8\u8350\u670D\u52A1",-1)),z(he,{name:"chevron",size:16})],8,rd),d("div",{class:"bh-user-drawer",inert:i.value==="services"?null:!0},[d("div",ad,[(_(!0),w(J,null,be(ce(o),P=>(_(),w("a",{key:P.href,href:P.href,target:e.target},H(P.label),9,ld))),128))])],8,sd),N[12]||(N[12]=d("div",{class:"bh-user-divider"},null,-1)),d("button",{type:"button",class:"bh-menu-row","aria-expanded":i.value==="theme",title:"\u8BBE\u7F6E BewlyHeader \u9876\u680F\u4E3B\u9898",onClick:N[1]||(N[1]=P=>i.value=i.value==="theme"?"":"theme")},[z(he,{name:"moon",size:18}),mt("\u4E3B\u9898: "+H(e.dark?"\u6DF1\u8272":"\u6D45\u8272"),1),z(he,{name:"chevron",size:16})],8,cd),d("div",{class:"bh-user-drawer",inert:i.value==="theme"?null:!0},[d("div",dd,[(_(),w(J,null,be(r,(P,K)=>d("button",{key:K,type:"button","aria-pressed":e.theme===K,onClick:L=>s(K)},H(P),9,fd)),64))])],8,ud),N[13]||(N[13]=d("div",{class:"bh-user-divider"},null,-1)),d("button",{type:"button",class:"bh-menu-row is-danger",disabled:n.value,onClick:x},[z(he,{name:"logout",size:18}),mt(H(n.value?"\u6B63\u5728\u9000\u51FA...":"\u9000\u51FA\u767B\u5F55"),1)],8,hd)])],64)):(_(),w("div",pd,[...N[14]||(N[14]=[d("div",{style:{"font-weight":"600",color:"var(--bh-text-1)","font-size":"14px"}},"\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4F53\u9A8C",-1),d("div",null,"\u540C\u6B65\u5173\u6CE8\u52A8\u6001\u3001\u6536\u85CF\u5939\u3001\u7A0D\u540E\u518D\u770B\u4E0E\u5386\u53F2\u8FDB\u5EA6",-1),d("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]))}};var md=["src","loading"],bd={key:1,class:"bh-img-placeholder","aria-hidden":"true"},gd={key:0,class:"bh-ph-tv-svg",width:"26",height:"26",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},vd={key:0,d:"M9 12.2l1.6 1.6M10.6 12.2L9 13.8M13.4 12.2l1.6 1.6M15 12.2l-1.6 1.6"},yd={key:1,d:"M9.5 12v1.8M14.5 12v1.8"},_d={key:1,class:"bh-ph-avatar-svg",viewBox:"0 0 24 24",fill:"currentColor"},on={__name:"MediaImage",props:{src:{type:String,default:""},variant:{type:String,default:"thumb"},imgClass:{type:String,default:""},lazy:{type:Boolean,default:!0}},setup(e){let t=e,n=G(null),i=G(t.src?"loading":"error");function o(){if(!t.src){i.value="error";return}let r=n.value;r?.complete&&r.naturalWidth>0&&(i.value="loaded")}return Gn(()=>t.src,r=>{i.value=r?"loading":"error",r&&Ft(o)}),Ht(o),(r,s)=>(_(),w("span",{class:fe(["bh-media-img-box",[`is-${e.variant}`,`is-${i.value}`]])},[e.src&&i.value!=="error"?(_(),w("img",{key:0,ref_key:"imgRef",ref:n,class:fe(["bh-media-img-el",[e.imgClass,{"is-loaded":i.value==="loaded"}]]),src:e.src,alt:"",loading:e.lazy?"lazy":void 0,referrerpolicy:"no-referrer",onLoad:s[0]||(s[0]=a=>i.value="loaded"),onError:s[1]||(s[1]=a=>i.value="error")},null,42,md)):X("v-if",!0),i.value!=="loaded"?(_(),w("span",bd,[e.variant==="thumb"?(_(),w("svg",gd,[s[2]||(s[2]=d("path",{d:"M8 4.5 10.5 7M16 4.5 13.5 7"},null,-1)),s[3]||(s[3]=d("rect",{x:"4",y:"7",width:"16",height:"12",rx:"3"},null,-1)),i.value==="error"?(_(),w("path",vd)):(_(),w("path",yd))])):(_(),w("svg",_d,[...s[4]||(s[4]=[d("circle",{cx:"12",cy:"8.5",r:"4"},null,-1),d("path",{d:"M4.5 20c0-3.8 3.4-6.5 7.5-6.5s7.5 2.7 7.5 6.5"},null,-1)])]))])):X("v-if",!0)],2))}};var wd={"aria-hidden":"true",style:{position:"absolute",width:"0",height:"0",overflow:"hidden"}},ya=Object.assign({name:"CategoryIconsSprite"},{__name:"CategoryIconsSprite",setup(e){return(t,n)=>(_(),w("svg",wd,[...n[0]||(n[0]=[Zn('<symbol id="header-icon-live" viewBox="0 0 1024 1024"><path d="M392.448 275.911a92.416 92.416 0 1 1-184.832 0 92.416 92.416 0 0 1 184.832 0" fill="#23ADE5"></path><path d="m826.624 464.583-63.744 36.864v-48.64a72.206 72.206 0 0 0-71.68-71.936H190.72a72.192 72.192 0 0 0-71.936 71.936v295.424a71.936 71.936 0 0 0 71.936 71.936H691.2a71.936 71.936 0 0 0 71.936-71.936v-23.808l63.488 37.888a51.2 51.2 0 0 0 76.8-44.544V508.871a51.2 51.2 0 0 0-76.8-44.288m-253.696-95.232c79.46.142 143.986-64.156 144.128-143.616.142-79.46-64.156-143.986-143.616-144.128-79.26-.142-143.701 63.858-144.128 143.104-.427 79.46 63.644 144.213 143.104 144.64h.512" fill="#48CFE5"></path><path d="m425.216 512.967 124.16 71.936a25.6 25.6 0 0 1 0 42.496l-124.16 71.68a25.6 25.6 0 0 1-37.12-21.248v-143.36a25.6 25.6 0 0 1 37.12-21.504" fill="#FDDE80"></path></symbol><symbol id="header-icon-anime" viewBox="0 0 1024 1024"><path d="m588.8 359.68-12.032-7.424L727.04 145.664a30.976 30.976 0 0 0-51.2-36.352l-153.6 210.176L281.6 170.24a30.976 30.976 0 1 0-33.024 52.736L486.4 369.92l-22.784 31.488a30.976 30.976 0 1 0 51.2 36.352l25.6-35.072 16.128 9.728A30.976 30.976 0 1 0 588.8 359.68zM710.4 850.688a53.248 53.248 0 1 0 106.496 0 53.248 53.248 0 1 0-106.496 0ZM261.12 797.44a53.248 53.248 0 1 0 53.504 53.248 53.248 53.248 0 0 0-53.504-53.248z" fill="#FB813A"></path><path d="M234.24 314.368h556.288q92.928 0 92.928 92.928V768q0 92.928-92.928 92.928H234.24q-92.928 0-92.928-92.928V407.296q0-92.928 92.928-92.928Z" fill="#FDDE80"></path><path d="M392.192 575.232a128.256 128.256 0 1 0 256.512 0 128.256 128.256 0 1 0-256.512 0Z" fill="#FFF"></path><path d="M476.928 546.56c0-26.88 19.2-37.632 42.24-25.6l49.664 28.672a25.6 25.6 0 0 1 0 48.64l-49.664 28.672c-23.04 13.568-42.24 2.56-42.24-24.32z" fill="#FB813A"></path></symbol><symbol id="header-icon-movie" viewBox="0 0 1024 1024"><path d="M954.624 452.864H919.04v-168.96a37.376 37.376 0 0 0-25.6-36.608 36.608 36.608 0 0 0-46.592 34.304v170.24H199.936V282.88a37.632 37.632 0 0 0-25.6-36.608A36.352 36.352 0 0 0 128 281.6v170.24H92.16a15.616 15.616 0 0 0-15.36 15.872V550.4a15.36 15.36 0 0 0 15.36 15.616h26.88v85.248a135.68 135.68 0 0 0 134.4 136.192h114.432a135.68 135.68 0 0 0 134.4-136.192v-20.992a7.936 7.936 0 0 1 7.68-7.936h25.6a7.68 7.68 0 0 1 7.68 7.936v20.992a135.936 135.936 0 0 0 134.4 136.192H793.6A135.68 135.68 0 0 0 928 651.264v-85.248h25.6a15.36 15.36 0 0 0 15.36-15.616v-81.664a15.616 15.616 0 0 0-15.36-15.872" fill="#E5E6E6"></path><path d="M361.216 727.552h-102.4A87.296 87.296 0 0 1 172.8 640v-79.872a61.184 61.184 0 0 1 60.416-61.44h153.6a61.184 61.184 0 0 1 60.416 61.44V640a87.296 87.296 0 0 1-86.528 87.552" fill="#FF5C7A"></path><path d="M685.568 727.552h102.4A87.296 87.296 0 0 0 873.984 640v-79.872a61.184 61.184 0 0 0-60.416-61.44h-153.6a61.184 61.184 0 0 0-60.416 61.44V640a87.296 87.296 0 0 0 86.528 87.552" fill="#2CBAE5"></path></symbol><symbol id="header-icon-guochuang" viewBox="0 0 1024 1024"><path d="M873.472 321.792c-46.08-46.592-102.4-73.472-161.536-40.192a177.152 177.152 0 0 0-51.2-161.536s-83.456 107.52-15.104 219.648c-12.288 13.568-24.32 27.136-36.352 39.424-26.88 27.136 14.592 69.12 41.216 41.984l68.608-69.632c40.704-40.96 76.8-23.808 112.896 12.288 26.624 26.88 68.096-15.104 41.472-41.984z" fill="#58D598"></path><path d="M705.024 344.576a189.696 189.696 0 0 0-270.848 0 195.072 195.072 0 0 0-41.216 62.464 249.088 249.088 0 0 0-177.664 74.496 256 256 0 0 0 0 359.68 248.576 248.576 0 0 0 354.816 0 256 256 0 0 0 73.472-179.2 190.976 190.976 0 0 0 61.44-41.728 195.84 195.84 0 0 0 0-275.712z" fill="#FF5C7A"></path><path d="M514.304 808.704a187.136 187.136 0 0 1-267.264-5.12 193.536 193.536 0 0 1 5.12-271.104s-45.056 120.832 43.776 214.272a210.176 210.176 0 0 0 218.368 61.952" fill="#F14767"></path></symbol><symbol id="header-icon-tv" viewBox="0 0 1024 1024"><path d="M271.616 247.808a212.224 212.224 0 0 0-49.664 172.8l25.6 126.72c56.832 21.76 60.16 87.552 67.328 149.248a1167.872 1167.872 0 0 1 190.208-14.08 1247.488 1247.488 0 0 1 196.096 14.08c7.68-61.696 4.352-126.72 59.904-148.736l25.6-128a211.712 211.712 0 0 0-49.92-172.288 218.624 218.624 0 0 0-165.12-74.752H436.736a218.624 218.624 0 0 0-165.12 74.752" fill="#FFB161"></path><path d="m505.088 412.672-34.816-34.56a19.456 19.456 0 0 0-27.392 27.392l25.6 25.6-25.6 25.6a19.456 19.456 0 0 0 27.392 27.392l34.816-34.56 35.072 34.56a18.688 18.688 0 0 0 13.568 5.632 19.456 19.456 0 0 0 13.824-33.024l-25.6-25.6 25.6-25.6a19.456 19.456 0 0 0-13.824-33.024 18.688 18.688 0 0 0-13.568 5.632z" fill="#FFE494"></path><path d="M822.016 482.56a130.816 130.816 0 0 0-133.888 128v68.864L320 680.96v-69.376a130.304 130.304 0 0 0-120.32-128h-13.568A81.92 81.92 0 0 0 102.4 563.2a76.8 76.8 0 0 0 0 13.312 79.104 79.104 0 0 0 38.912 54.784l8.96 4.352h2.304a25.6 25.6 0 0 1 15.36 22.016v63.744a112.384 112.384 0 0 0 80.896 105.472 51.2 51.2 0 0 0 98.816 5.888h313.088a51.2 51.2 0 0 0 98.816-5.888 112.384 112.384 0 0 0 79.104-105.472v-70.656a25.6 25.6 0 0 1 8.192-11.52h1.536l4.608-2.816a80.384 80.384 0 0 0 51.2-61.44v-12.032a81.92 81.92 0 0 0-83.712-79.616" fill="#FB952C"></path></symbol><symbol id="header-icon-zongyi" viewBox="0 0 1024 1024"><path d="M25.115 625.015c127-67.634 201.653-43.033 188.69 73.103l-.724 5.894c-13.961 104.648 52.674 162.367 81.945 128.3l1.698-2.123a24.976 24.976 0 1 1 40.211 29.646c-28.747 39.012-82.12 39.936-122.33 6.444-39.312-32.768-59.442-90.661-51.95-161.018l1.449-12.088.8-7.992c3.695-46.13-12.14-59.967-61.416-41.76l-8.517 3.347-9.166 3.922-9.79 4.495-10.49 5.145-11.114 5.695-5.844 3.072a24.976 24.976 0 1 1-23.477-44.082z" fill="#EC0000"></path><path d="m419.355 437.872 237.268 148.256-217.887 254.8a79.922 79.922 0 0 1-103.1 15.835l-18.806-11.738a79.922 79.922 0 0 1-30.97-99.628l133.52-307.525z" fill="#FF5C00"></path><path d="M385.488 416.718 690.49 607.282l-92.335 72.38c-29.621 20.454-77.899 9.74-144.859-32.094-66.984-41.86-97.78-80.572-92.384-116.137l24.576-114.713z" fill="#EC0000"></path><path d="M432.167 681.484a26.524 26.524 0 0 1 6.569 39.187l-19.107 23.577a22.828 22.828 0 0 1-38.412-23.976l12.862-27.499a26.524 26.524 0 0 1 38.088-11.289z" fill="#FFD3A5"></path><path d="M391.831 255.75c-76.025 121.631-39.036 281.9 82.62 357.9 121.656 76.026 281.924 39.038 357.925-82.619 76.026-121.63 39.037-281.9-82.62-357.9-121.655-76.026-281.899-39.037-357.925 82.62z" fill="#FF962A"></path><path d="m749.757 173.106 5.145 3.322a258.997 258.997 0 0 1 112.165 167.336 77.55 77.55 0 0 1-11.413 36.89c-35.066 56.17-139.364 54.271-232.973-4.222-93.584-58.443-140.987-151.377-105.897-207.547 6.894-11.04 16.484-19.856 28.148-26.4a259.047 259.047 0 0 1 204.8 30.621z" fill="#FFB468"></path><path d="M842.317 513.698a264.242 264.242 0 0 1-9.94 17.333c-76.026 121.657-236.27 158.645-357.901 82.645-121.681-76.026-158.67-236.27-82.67-357.926a278.773 278.773 0 0 1 11.24-16.559c-62.44 119.159-23.353 268.139 92.584 340.593 114.713 71.68 263.718 42.883 344.09-62.614l2.597-3.497z" fill="#FF6B18"></path><path d="M380.168 236.694c-49.702 79.522 16.234 210.394 147.231 292.24 131.022 81.87 277.53 83.743 327.23 4.22 16.434-26.299 20.23-58.193 13.188-92.11 13.986 45.955 11.189 90.787-12.138 128.125-58.468 93.559-219.686 98.33-360.049 10.615-140.363-87.715-206.748-234.696-148.28-328.28 23.477-37.588 62.889-59.816 110.717-67.309-33.967 8.492-61.315 25.975-77.9 52.499z" fill="#FFB468"></path><path d="m458.017 184.22 2.298-1.798c-26.824 21.054-43.833 37.338-51.05 48.877-43.858 70.182 17.657 187.742 139.313 263.743 121.657 76.025 253.952 79.572 297.81 9.39 7.742-12.388 14.86-33.642 21.354-63.787 7.143 34.041 3.396 66.085-13.112 92.51-49.702 79.522-196.209 77.673-327.23-4.222-131.023-81.845-196.934-212.717-147.232-292.24 16.584-26.523 43.932-44.006 77.849-52.473z" fill="#FFD3A5"></path></symbol><symbol id="header-icon-documentary" viewBox="0 0 1024 1024"><path d="M404.9 386.765c-70.897-2.565-143.347 12.06-196.65 38.182-48.848 23.963-117.63 89.46-121.928 135.563h735.323c-3.217 0-12.015-9.428-14.738-11.52-5.017-3.825-9.742-7.808-14.76-11.543-11.902-8.91-24.66-16.897-37.147-24.975a1040.175 1040.175 0 0 0-77.063-45.585c-52.47-27.945-107.865-50.805-165.69-65.002a533.88 533.88 0 0 0-107.347-15.12" fill="#47CFE5"></path><path d="M744.605 489.163c-12.713 32.31-136.71 36.765-181.395 36.765H137.802c-15.232 0-29.767 5.197-39.757 14.265-9.9 8.977-14.107 20.767-11.7 32.355 0 .112 0 .27.09.337 9.293 43.672 35.73 83.34 76.365 114.683 1.62 1.26 3.263 2.52 4.928 3.735 106.74 78.457 292.522 81.157 423.45 43.875 41.445-11.79 80.865-28.17 115.177-49.635 38.992-24.39 78.795-57.308 102.308-91.733 3.465-5.062 41.22-61.177 41.962-60.885l-106.02-43.762z" fill="#47CFE5"></path><path d="m918.058 505.317-29.88-17.077a75.082 75.082 0 0 0-70.11-2.138 75.375 75.375 0 0 0-37.418-59.354l-29.925-17.078a11.453 11.453 0 0 0-15.66 4.275l-7.83 13.703a59.063 59.063 0 0 0 21.96 80.572l15.795 9.045a.045.045 0 0 1-.045.045l51.48 29.43.045-.045 17.46 9.99a59.085 59.085 0 0 0 80.573-21.938l7.83-13.725a11.543 11.543 0 0 0-4.275-15.705" fill="#2BBAE4"></path><path d="M654.515 712.497C351.327 720.867 266.3 564.425 266.3 564.425H85.782a31.995 31.995 0 0 0 .63 8.46c9.293 43.672 35.73 83.34 76.365 114.683 1.62 1.282 3.263 2.52 4.928 3.735 106.717 78.457 292.5 81.18 423.428 43.875a509.692 509.692 0 0 0 63.382-22.68" fill="#E5E6E6"></path><path d="M654.515 712.497c-65.16 1.8-120.15-4.41-166.567-14.242-49.005-10.373-26.168 59.31-3.218 56.79 37.485-4.072 73.665-10.598 106.403-19.913a502.358 502.358 0 0 0 63.382-22.635" fill="#E4E5E4"></path><path d="M407.127 674.923c21.578 69.84 69.705 117.652 116.775 113.647 3.735-.338 6.233-4.072 5.513-7.74L504.98 655.212a5.715 5.715 0 0 0-6.682-4.5l-86.715 16.898a5.782 5.782 0 0 0-4.455 7.313" fill="#47CFE5"></path><path d="M441.238 614.712a29.295 29.295 0 1 1-58.613.023 29.295 29.295 0 0 1 58.612-.022" fill="#0099BC"></path><path d="M252.597 310.467a64.282 64.282 0 0 1 64.305-64.102c18.81 0 35.73 8.122 47.52 21.127a64.17 64.17 0 0 1 111.713 42.975 16.56 16.56 0 0 1-16.582 16.583 16.56 16.56 0 0 1-16.605-16.583 31.05 31.05 0 0 0-61.988-2.16h-.18l.113 77.468a16.582 16.582 0 1 1-33.188 0v-75.397c0-17.033-13.928-30.938-30.96-30.938a31.05 31.05 0 0 0-31.027 31.027 16.56 16.56 0 1 1-33.12 0" fill="#47CFE5"></path><path d="M364.332 408.027a22.253 22.253 0 0 1-22.207-22.23V310.4a25.358 25.358 0 1 0-50.715.09 22.23 22.23 0 0 1-44.415 0c0-38.453 31.365-69.75 69.907-69.75a69.75 69.75 0 0 1 47.52 18.765 70.2 70.2 0 0 1 47.61-18.765c38.453 0 69.75 31.297 69.75 69.75a22.23 22.23 0 0 1-44.437 0 25.425 25.425 0 0 0-50.738-1.778l-.157 2.385.09 74.7a22.253 22.253 0 0 1-22.208 22.23zm-47.542-134.19c20.16 0 36.562 16.403 36.562 36.563v75.42a10.98 10.98 0 1 0 21.915 0l-.09-83.093h.923a36.742 36.742 0 0 1 35.82-28.867c20.205 0 36.653 16.447 36.653 36.652a10.98 10.98 0 0 0 21.937 0c0-32.265-26.235-58.5-58.5-58.5-16.448 0-32.288 7.02-43.447 19.305l-4.163 4.545-4.162-4.612a58.635 58.635 0 0 0-43.336-19.283 58.635 58.635 0 0 0-58.657 58.5 10.957 10.957 0 0 0 21.915 0 36.675 36.675 0 0 1 36.63-36.63z" fill="#47CFE5"></path><path d="M389.87 621.283h-66.33a47.79 47.79 0 0 1-35.032-15.593l-23.715-25.695a28.575 28.575 0 0 0-20.88-9.293H91.048a6.525 6.525 0 1 1 0-13.095h152.887c11.453 0 22.567 4.928 30.488 13.523l23.715 25.718c6.66 7.2 15.93 11.34 25.425 11.34h66.33a6.525 6.525 0 1 1-.023 13.095" fill="#0099BC"></path></symbol><symbol id="header-icon-douga" viewBox="0 0 1024 1024"><path d="M273.408 166.912h477.696c58.368 0 105.984 47.616 105.984 105.984v477.696c0 58.368-47.616 105.984-105.984 105.984H273.408c-58.368 0-105.984-47.616-105.984-105.984V273.408c-.512-58.368 47.616-106.496 105.984-106.496z" fill="#7B78EB"></path><path d="M512 525.312v98.816c33.28-14.848 72.704.512 87.552 33.792 14.848 33.28-.512 72.704-33.792 87.552-16.896 7.68-35.84 7.68-53.248 0v111.616H273.408c-58.368 0-105.984-47.616-105.984-105.984V512H304.64c-21.504 19.456-24.064 53.248-4.608 74.752 19.456 21.504 53.248 24.064 74.752 4.608 21.504-18.944 24.064-53.248 4.608-74.752L374.784 512H512v-40.96c-4.096.512-9.216.512-13.312 0-51.2 0-86.016-47.616-86.016-105.984s20.992-108.032 86.016-108.032H512v-90.112h238.592c58.368 0 105.984 47.616 105.984 105.984V524.8H735.744c20.992-23.552 19.456-59.392-3.584-80.896-23.552-20.992-59.392-19.456-80.896 3.584-19.968 21.504-19.968 55.296 0 76.8H512z" fill="#9796ED"></path><path d="M512 525.312v98.816l13.312-4.096c35.84-7.68 72.704 15.872 79.872 52.224 7.68 35.84-18.432 72.192-54.272 78.848-4.096 1.024-8.704 1.024-13.312 1.024-9.216 0-16.384-3.072-25.088-6.144V857.6h-14.336V724.992l18.432 8.192c27.136 11.776 58.368-.512 70.144-27.648 11.776-27.136-.512-58.368-27.648-70.144-13.312-5.632-28.672-5.632-42.496 0l-18.432 8.192v-117.76h-98.304c14.848 33.28-.512 72.704-33.792 87.552-33.28 14.848-72.704-.512-87.552-33.792-7.68-16.896-7.68-35.84 0-53.248H166.912V512h137.216c-21.504 19.456-24.064 53.248-4.608 74.752 19.456 21.504 53.248 24.064 74.752 4.608 21.504-19.456 24.064-53.248 4.608-74.752L374.272 512H512v-39.936h-13.312c-51.2 0-86.016-47.104-86.016-105.984s20.992-109.568 86.016-109.568H512v-89.6h13.312v105.984h-26.624c-49.664 0-73.216 33.28-73.216 94.208 0 53.248 30.72 92.672 73.216 92.672 3.584.512 7.68.512 11.264 0l15.36-2.048V512h102.912c-13.824-35.84 4.096-76.8 40.448-90.624 35.84-13.824 76.8 4.096 90.624 40.448 6.144 15.872 6.144 33.792 0 50.176h97.792v13.312H736.256c20.992-23.552 19.456-59.392-3.584-80.896-23.552-20.992-59.392-19.456-80.896 3.584-19.968 21.504-19.968 55.296 0 76.8H512z" fill="#6A68C6"></path><path d="M444.928 693.248c-23.04 13.312-52.224 5.12-65.024-17.408-4.096-7.68-6.144-15.36-6.144-24.064V392.192c0-26.624 20.992-47.616 47.616-47.616 8.704 0 16.896 2.048 24.576 6.656L667.648 483.84c23.04 13.312 30.208 42.496 16.896 65.024-4.096 6.656-10.24 12.8-16.896 16.896" fill="#FDDE80"></path></symbol><symbol id="header-icon-game" viewBox="0 0 1024 1024"><path d="M256.512 166.144h510.976q90.112 0 90.112 90.112v510.976q0 90.112-90.112 90.112H256.512q-90.112 0-90.112-90.112V256.256q0-90.112 90.112-90.112Z" fill="#58D598"></path><path d="M307.2 325.632h136.448V462.08H307.2zm272.896 0h136.448V462.08H580.096zM443.648 462.336v75.776h-64.256v204.544h59.392V674.56h146.432v68.096h59.136V538.112h-64.256v-75.776H443.648z" fill="#17AD8A"></path></symbol><symbol id="header-icon-kichiku" viewBox="0 0 1024 1024"><path d="M918.784 510.208a187.904 187.904 0 0 0-88.832-159.488 156.416 156.416 0 0 0 1.792-22.016A150.784 150.784 0 0 0 620.8 190.208a151.04 151.04 0 0 0-216.32 0 150.784 150.784 0 0 0-210.944 138.496 156.416 156.416 0 0 0 1.792 22.016 187.648 187.648 0 0 0-13.824 309.504v1.536a215.296 215.296 0 0 0 332.8 179.2 215.04 215.04 0 0 0 332.8-179.2v-2.56a187.904 187.904 0 0 0 71.68-148.992z" fill="#FC6B8A"></path><path d="M680.704 479.744A150.528 150.528 0 0 1 572.672 435.2a150.016 150.016 0 0 1-120.064 0 150.528 150.528 0 0 1-108.032 45.824h-11.264v167.168A166.4 166.4 0 0 0 499.2 814.08h33.536a166.4 166.4 0 0 0 165.888-165.888V478.464a137.216 137.216 0 0 1-17.92 1.28z" fill="#FFF"></path><path d="M476.928 651.264a33.536 33.536 0 1 0 67.072 0 33.536 33.536 0 1 0-67.072 0Z" fill="#E2006C"></path><path d="M635.904 554.496H614.4v-21.504a12.032 12.032 0 0 0-11.776-11.776h-4.864a12.032 12.032 0 0 0-11.776 11.776v21.504h-21.248a11.776 11.776 0 0 0-11.776 11.52v5.12a11.776 11.776 0 0 0 11.776 11.52h21.248v21.504a12.032 12.032 0 0 0 11.776 11.776h4.864A12.032 12.032 0 0 0 614.4 604.16v-21.504h21.248a11.776 11.776 0 0 0 11.776-11.52v-5.12a11.776 11.776 0 0 0-11.52-11.52zm-179.968 0H435.2v-21.504a12.032 12.032 0 0 0-11.776-11.776h-4.864a12.032 12.032 0 0 0-11.776 11.776v21.504H384a11.776 11.776 0 0 0-11.776 11.52v5.12A11.776 11.776 0 0 0 384 582.656h21.248v21.504a12.032 12.032 0 0 0 11.776 11.776h4.864A12.032 12.032 0 0 0 435.2 604.16v-21.504h21.248a11.52 11.52 0 0 0 11.776-11.52v-5.12a11.52 11.52 0 0 0-12.288-11.52z" fill="#FF5C7A"></path><path d="M600.32 651.008a12.288 12.288 0 0 0-12.288 12.544c0 34.048-34.816 61.696-76.8 61.696s-76.8-27.648-76.8-61.696a12.544 12.544 0 1 0-25.6 0c0 47.616 45.824 86.528 102.4 86.528s102.4-38.912 102.4-86.528a12.544 12.544 0 0 0-13.312-12.544z" fill="#EB53A8"></path></symbol><symbol id="header-icon-music" viewBox="0 0 1024 1024"><path d="M881.92 460.8a335.36 335.36 0 0 0-334.336-335.104h-73.216A335.616 335.616 0 0 0 139.776 460.8v313.6a18.688 18.688 0 0 0 18.432 18.688h41.984c13.568 46.336 37.888 80.384 88.576 80.384h98.304a37.376 37.376 0 0 0 37.376-36.864l1.28-284.672a36.864 36.864 0 0 0-37.12-37.12h-99.84a111.616 111.616 0 0 0-51.2 12.8V454.4a242.432 242.432 0 0 1 241.664-241.664h67.328A242.176 242.176 0 0 1 787.968 454.4v74.496a110.592 110.592 0 0 0-54.272-14.08h-99.84a36.864 36.864 0 0 0-37.12 37.12v284.672a37.376 37.376 0 0 0 37.376 36.864h98.304c51.2 0 75.008-34.048 88.576-80.384h41.984a18.688 18.688 0 0 0 18.432-18.688z" fill="#45C7DD"></path><path d="m646.1859999999999 792.7090000000001.274-196.096q.046-32.512 32.558-32.466l1.024.001q32.512.045 32.466 32.557l-.274 196.096q-.045 32.512-32.557 32.467l-1.024-.002q-32.512-.045-32.467-32.557ZM307.26800000000003 792.7349999999999l.274-196.096q.045-32.512 32.557-32.467l1.024.002q32.512.045 32.467 32.557l-.274 196.096q-.045 32.512-32.557 32.466l-1.024-.001q-32.512-.045-32.467-32.557Z" fill="#FF5C7A"></path></symbol><symbol id="header-icon-dance" viewBox="0 0 1024 1024"><path d="M956.672 513.792a476.416 476.416 0 0 0-890.368 0L512 727.296l-95.232 45.568a117.76 117.76 0 0 0 192.256 0L512 727.04z" fill="#FC6B8A"></path><path d="m512 727.296 208.64-99.84a222.976 222.976 0 0 0-416.768 0z" fill="#FFF"></path><path d="m405.453 751.54 541.184-258.586 14.029 29.312-541.184 258.61z" fill="#FF5C7A"></path><path d="m666.624 545.792-18.688-15.36-112.64 135.424L575.488 492.8l-23.552-5.632-40.192 172.544-40.448-172.544-23.808 5.632 40.704 173.056-112.896-135.424-18.688 15.36 111.616 134.144-391.68-186.88L62.72 522.24 603.904 780.8l14.08-29.44-87.552-41.728 136.192-163.84z" fill="#F14767"></path></symbol><symbol id="header-icon-cinephile" viewBox="0 0 1024 1024"><path d="M226.816 201.728h571.136q79.616 0 79.616 79.616v458.24q0 79.616-79.616 79.616H226.816q-79.616 0-79.616-79.616v-458.24q0-79.616 79.616-79.616Z" fill="#9796ED"></path><path d="M222.976 269.312h77.056v57.856h-77.056zm167.168 0H467.2v57.856h-77.056zm167.168 0h77.056v57.856h-77.056zm167.168 0h77.056v57.856H724.48zM222.976 693.76h77.056v57.856h-77.056zm167.168 0H467.2v57.856h-77.056zm167.168 0h77.056v57.856h-77.056zM147.2 375.296h730.368v270.08H147.2z" fill="#7B78EA"></path><path d="m544.721 506.356 2.535-2.535q23.351-23.351 46.703 0l199.664 199.665q23.351 23.351 0 46.703l-2.534 2.534q-23.352 23.351-46.703 0L544.72 553.059q-23.351-23.352 0-46.703Z" fill="#FFD043"></path><path d="M708.352 418.816h-25.6v-24.32a13.568 13.568 0 0 0-13.568-13.568H665.6a13.312 13.312 0 0 0-13.312 13.568v24.32h-25.6a13.568 13.568 0 0 0-13.568 13.568v5.632a13.568 13.568 0 0 0 13.568 13.568h25.6v24.32a13.312 13.312 0 0 0 13.312 13.568h5.632a13.568 13.568 0 0 0 13.568-13.568v-24.32h25.6a13.312 13.312 0 0 0 13.312-13.568v-5.632a13.312 13.312 0 0 0-15.36-13.568zm-190.464 0h-25.6v-24.32a13.312 13.312 0 0 0-13.312-13.568h-5.632a13.568 13.568 0 0 0-13.568 13.568v24.32H435.2a13.312 13.312 0 0 0-13.312 13.568v5.632a13.312 13.312 0 0 0 13.312 13.568h25.6v24.32a13.568 13.568 0 0 0 13.568 13.568H480a13.312 13.312 0 0 0 13.312-13.568v-24.32h25.6a13.312 13.312 0 0 0 13.312-13.568v-5.632a13.312 13.312 0 0 0-14.336-13.568zm-24.32 153.344h-18.432v-18.432a10.24 10.24 0 0 0-10.24-10.24H460.8a10.24 10.24 0 0 0-10.24 10.24v18.432h-18.432a10.24 10.24 0 0 0-10.24 10.24v4.352a10.24 10.24 0 0 0 10.24 10.24h18.432V614.4a10.24 10.24 0 0 0 10.24 10.24h4.352a10.24 10.24 0 0 0 10.24-10.24v-18.432h18.432a10.24 10.24 0 0 0 10.24-10.24v-4.352a10.24 10.24 0 0 0-10.496-9.216z" fill="#FFD778"></path></symbol><symbol id="header-icon-ent" viewBox="0 0 1024 1024"><path d="m570.647 415.186 30.592 30.592q36.204 36.204 0 72.408l-360.59 360.59q-36.204 36.204-72.408 0l-30.593-30.592q-36.203-36.204 0-72.407l360.59-360.591q36.205-36.204 72.409 0Z" fill="#FF8693"></path><path d="m369.92 543.744 137.472-137.472a38.912 38.912 0 0 1 54.528 0l48.384 48.64a38.4 38.4 0 0 1 0 54.528L472.32 647.424z" fill="#FC6376"></path><path d="m298.989 643.872 72.601 72.576q12.855 12.85.004 25.705l-1.628 1.63q-12.85 12.854-25.705.004l-72.602-72.576q-12.854-12.85-.004-25.705l1.629-1.63q12.85-12.854 25.705-.004Z" fill="#FFA9B1"></path><path d="M737.024 547.584a99.328 99.328 0 0 1 62.72-62.72l51.2-13.568A27.136 27.136 0 0 0 864 421.632L826.624 384a98.816 98.816 0 0 1-22.784-85.76l16.896-63.232c7.168-27.136-8.96-43.52-36.096-36.096l-63.232 16.896a98.816 98.816 0 0 1-85.76-23.04l-37.376-36.864a27.136 27.136 0 0 0-49.408 13.312l-13.824 51.2a97.792 97.792 0 0 1-62.464 62.72l-51.2 13.824a27.136 27.136 0 0 0-13.312 49.408L445.44 384a97.536 97.536 0 0 1 23.04 85.504l-16.896 63.232c-7.424 27.392 8.96 43.52 36.096 36.352l63.232-16.896a97.792 97.792 0 0 1 85.76 22.784l37.376 37.376a26.88 26.88 0 0 0 49.408-13.312z" fill="#FDDE80"></path><path d="m886.272 417.536-74.752-75.008 30.464-114.432a41.216 41.216 0 0 0-8.704-41.472 41.728 41.728 0 0 0-41.472-7.424l-114.432 30.72-74.752-76.032a41.728 41.728 0 0 0-39.424-13.312 41.216 41.216 0 0 0-28.416 31.488l-27.392 102.4L404.48 281.6a42.24 42.24 0 0 0-31.744 28.16 42.24 42.24 0 0 0 13.312 40.448l74.752 75.008-30.72 114.432a41.728 41.728 0 0 0 8.96 41.472 37.888 37.888 0 0 0 27.392 10.752 56.832 56.832 0 0 0 14.08-2.048l114.432-30.72 74.752 75.008a45.824 45.824 0 0 0 31.232 14.336 34.304 34.304 0 0 0 8.96 0 41.216 41.216 0 0 0 28.416-31.488l27.392-102.4 102.4-27.392a41.984 41.984 0 0 0 31.488-28.416 40.96 40.96 0 0 0-13.312-41.216zm-84.736-203.52h5.12a16.896 16.896 0 0 1 0 5.12l-25.6 93.696-72.96-73.728zm-32 139.776-34.56 128-128 34.56-102.4-102.4 34.56-128 128-34.56zm-199.424-192c0-2.56 1.792-4.096 1.792-4.608a9.984 9.984 0 0 1 4.096 3.072l59.648 59.648-87.296 23.296zM412.416 323.84 409.6 320a12.8 12.8 0 0 1 4.864-2.048l81.152-21.76L472.064 384zm58.368 230.4a18.944 18.944 0 0 1-5.12 0 17.92 17.92 0 0 1 0-5.12l25.6-93.696L563.2 528.64zm230.4 51.2c0 2.816-1.536 4.096-1.536 4.864a20.992 20.992 0 0 1-4.352-3.328l-59.392-59.392 87.296-23.552zm156.16-156.16-81.152 21.76L799.488 384l59.392 59.392a40.96 40.96 0 0 1 3.328 3.84 12.8 12.8 0 0 1-4.096 2.56z" fill="#FCC029"></path></symbol><symbol id="header-icon-knowledge" viewBox="0 0 1024 1024"><path d="M492.27 147.73A255.343 255.343 0 0 1 627.2 620.261v51.2a37.547 37.547 0 0 1-25.6 34.134H379.733a44.655 44.655 0 0 1-25.6-34.134v-51.2A256.649 256.649 0 0 1 492.271 147.73z" fill="#FFA200"></path><path d="M550.4 534.93v-76.8h51.2c46.61 0 51.2-26.787 51.2-42.668v-128c0-23.116-17.203-42.666-51.2-42.666H388.267c-42.104 0-59.734 21.111-59.734 42.666v76.8h102.4v-68.266H550.4v119.466h-51.2c-60.501-.563-76.8 24.406-76.8 42.667v76.8h128zm-62.669 24.532a59.733 59.733 0 1 1-59.733 59.734 59.733 59.733 0 0 1 59.733-59.734z" fill="#FFF0D3"></path><path d="M354.133 739.738H627.2v8.533a128 128 0 0 1-128 128h-17.067a128 128 0 0 1-128-128v-8.533z" fill="#5FB5EC"></path><path d="M746.667 210.662h119.466a17.067 17.067 0 0 1 0 34.134H746.667a17.067 17.067 0 0 1 0-34.134zM806.4 150.93a17.067 17.067 0 0 1 17.067 17.067v119.466a17.067 17.067 0 0 1-34.134 0V167.996a17.067 17.067 0 0 1 17.067-17.067zM157.867 662.93h119.466a17.067 17.067 0 0 1 0 34.132H157.867a17.067 17.067 0 0 1 0-34.133zm59.733-59.734a17.067 17.067 0 0 1 17.067 17.066V739.73a17.067 17.067 0 0 1-34.134 0V620.262a17.067 17.067 0 0 1 17.067-17.066z" fill="#FFE074"></path><path d="M200.533 662.938h34.134v34.133h-34.134zM789.333 210.67h34.134v34.134h-34.134z" fill="#FFE074"></path></symbol><symbol id="header-icon-tech" viewBox="0 0 1024 1024"><path d="M510.208 683.264H396.032l-50.688 209.408h329.472l-50.688-209.408h-113.92z" fill="#FFD778"></path><path d="M535.552 150.528v-28.16a25.6 25.6 0 1 0-51.2 0v28.16A271.872 271.872 0 0 0 239.36 420.096v97.28a25.6 25.6 0 0 0 26.88 26.88h487.936a25.6 25.6 0 0 0 25.6-26.88v-97.28a271.616 271.616 0 0 0-244.224-269.568z" fill="#48CFE5"></path><path d="M228.864 464.64h562.432q103.168 0 103.168 103.168v15.36q0 103.168-103.168 103.168H228.864q-103.168 0-103.168-103.168v-15.36q0-103.168 103.168-103.168Z" fill="#2CBAE5"></path><path d="M742.4 537.6a37.632 37.632 0 1 0 37.632 37.632A37.376 37.376 0 0 0 742.4 537.6zm-465.664 0a37.632 37.632 0 1 0 37.632 37.632 37.632 37.632 0 0 0-37.632-37.632z" fill="#FFD778"></path></symbol><symbol id="header-icon-information" viewBox="0 0 1024 1024"><path d="M760.686 768a21.943 21.943 0 0 0 19.836 21.84l2.107.103a21.943 21.943 0 0 0 21.84-19.836l.102-2.107V321.829h29.258a58.514 58.514 0 0 1 58.514 58.514V819.2a58.514 58.514 0 0 1-58.514 58.514H190.17a58.514 58.514 0 0 1-58.514-58.514V204.8a58.514 58.514 0 0 1 58.514-58.514h512a58.514 58.514 0 0 1 58.515 58.514V768z" fill="#7DD3E0"></path><path d="M248.686 234.057h394.971q29.257 0 29.257 29.257V526.63q0 29.257-29.257 29.257H248.686q-29.257 0-29.257-29.257V263.314q0-29.257 29.257-29.257Z" fill="#3DA9D3"></path><path d="m404.773 300.515 129.462 80.925a15.945 15.945 0 0 1 0 27.063l-129.462 80.925a15.945 15.945 0 0 1-24.43-13.531v-161.85a15.945 15.945 0 0 1 24.43-13.532z" fill="#FFD469"></path><path d="M248.686 614.4h394.971q29.257 0 29.257 29.257t-29.257 29.257H248.686q-29.257 0-29.257-29.257t29.257-29.257ZM248.686 731.429h219.428q29.257 0 29.257 29.257t-29.257 29.257H248.686q-29.257 0-29.257-29.257t29.257-29.257Z" fill="#3DA9D3"></path></symbol><symbol id="header-icon-food" viewBox="0 0 1024 1024"><path d="M116.78099999999999 503.883a75.294 75.294 0 1 0 150.588 0 75.294 75.294 0 1 0-150.588 0ZM267.36899999999997 411.211a75.294 75.294 0 1 0 150.589 0 75.294 75.294 0 1 0-150.589 0Z" fill="#FA942D"></path><path d="M209.453 480.723a75.294 75.294 0 1 0 150.588 0 75.294 75.294 0 1 0-150.588 0Z" fill="#FE5D79"></path><path d="M638.042 532.841a127.428 127.428 0 1 0 254.856 0 127.428 127.428 0 1 0-254.856 0Z" fill="#FA942D"></path><path d="M499.05 457.547a133.21 133.21 0 1 0 266.42 0 133.21 133.21 0 1 0-266.42 0Z" fill="#FA942D"></path><path d="M522.21 556.017a150.588 150.588 0 1 0 301.176 0 150.588 150.588 0 1 0-301.176 0Z" fill="#FE5D79"></path><path d="M932.292 474.925a28.762 28.762 0 0 1 28.747 28.763l-.045 1.355-.09 1.355c-14.306 150.92-130.606 272.866-280.742 299.189l20.179 80.745a23.16 23.16 0 0 1-22.468 28.778H343.37a23.16 23.16 0 0 1-22.467-28.778l20.178-80.745C192.813 779.595 77.552 660.329 60.928 512.015l-.557-5.376a28.958 28.958 0 0 1 28.822-31.714h843.084z" fill="#FDDC7A"></path><path d="M442.549 196.924h136.147c21.263 0 39.8 14.457 44.95 35.087l60.732 242.914H336.866l60.732-242.899a46.336 46.336 0 0 1 44.95-35.102z" fill="#F6C338"></path><path d="M688.038 192.904c9.442-30.178 28.386-29.41 34.68-47.586 7.063-20.45 9.367-45.719 6.927-75.822 16.851 17.936 25.977 37.015 30.946 62.284 4.894 24.937-9.126 44.182-29.063 74.48-19.923 30.314-8.81 67.615 0 94.916-16.851-17.92-59.904-55.777-43.475-108.272zm-404.676-38.656c11.324-37.708 34.063-36.774 41.607-59.483C333.463 69.21 336.233 37.632 333.282 0c20.239 22.408 31.202 46.26 37.165 77.854 5.873 31.172-10.948 55.22-34.876 93.109-23.944 37.873-10.602 84.48 0 118.633-20.24-22.422-71.936-69.722-52.21-135.348z" fill="#C6D2E1"></path><path d="M510.63 706.605a92.672 92.672 0 0 1 92.672 92.672V915.11H417.958V799.277a92.672 92.672 0 0 1 92.672-92.672z" fill="#F5BC20"></path></symbol><symbol id="header-icon-life" viewBox="0 0 1024 1024"><path d="M881.408 664.064V504.32a168.192 168.192 0 0 0-128-162.56l-7.936-1.792v144.896a12.288 12.288 0 0 1-14.592 11.776 170.752 170.752 0 0 0-30.464-2.816H561.664v-27.648a37.632 37.632 0 0 1 11.776-27.648 175.872 175.872 0 0 0 57.856-135.68A179.2 179.2 0 0 0 460.8 132.352 175.872 175.872 0 0 0 279.808 308.48V409.6h32.256a225.536 225.536 0 0 0 15.872 19.2 36.608 36.608 0 0 1 9.472 25.6v42.496A193.792 193.792 0 0 0 179.2 712.96a197.12 197.12 0 0 0 197.12 166.656h325.12a148.48 148.48 0 0 0 45.568-6.144 217.088 217.088 0 0 0 64.256-31.744 176.896 176.896 0 0 0 18.176-15.616l4.608-4.352a156.16 156.16 0 0 0 47.36-111.872v-35.84c.512-3.072.256-6.656 0-9.984z" fill="#FFD778"></path><path d="M468.736 238.592a40.192 40.192 0 1 0 40.192 40.192 40.192 40.192 0 0 0-40.192-40.192zm-145.152 124.16H217.6a34.816 34.816 0 1 0 0 69.376h106.24a34.816 34.816 0 1 0 0-69.376z" fill="#FB813A"></path></symbol><symbol id="header-icon-car" viewBox="0 0 1024 1024"><path d="M210.688 588.8h25.6a51.2 51.2 0 0 1 51.2 45.568l14.08 128A51.2 51.2 0 0 1 256 819.2h-30.976a51.2 51.2 0 0 1-51.2-45.568l-14.08-128A51.2 51.2 0 0 1 204.8 588.8zm577.536 0h25.6a51.2 51.2 0 0 1 51.2 51.2 41.984 41.984 0 0 1 0 5.632l-14.08 128a51.2 51.2 0 0 1-51.2 45.568h-25.6a51.2 51.2 0 0 1-51.2-51.2 41.984 41.984 0 0 1 0-5.632l14.08-128a51.2 51.2 0 0 1 51.2-45.568zm118.272-195.84a38.656 38.656 0 0 1-25.6 48.128l-25.6 7.424a38.4 38.4 0 0 1-22.528-73.472l25.6-7.424a38.144 38.144 0 0 1 48.128 25.344zm-691.2 29.952a38.4 38.4 0 0 1-47.872 25.6l-25.6-7.424a38.656 38.656 0 0 1-25.6-48.128 38.144 38.144 0 0 1 47.872-25.6l25.6 7.424a38.4 38.4 0 0 1 25.6 48.128z" fill="#23ADE5"></path><path d="M292.608 201.216A1109.76 1109.76 0 0 1 512 179.2a1165.568 1165.568 0 0 1 224 22.016 51.2 51.2 0 0 1 38.144 32L870.4 486.4v230.4a25.6 25.6 0 0 1-25.6 25.6H179.2a25.6 25.6 0 0 1-25.6-25.6V486.4L256 232.704a51.2 51.2 0 0 1 36.608-31.488z" fill="#48CFE5"></path><path d="M230.4 512h102.4q25.6 0 25.6 25.6v25.6q0 25.6-25.6 25.6H230.4q-25.6 0-25.6-25.6v-25.6q0-25.6 25.6-25.6ZM691.2 512h102.4q25.6 0 25.6 25.6v25.6q0 25.6-25.6 25.6H691.2q-25.6 0-25.6-25.6v-25.6q0-25.6 25.6-25.6Z" fill="#FFF"></path><path d="M327.68 270.848A1000.96 1000.96 0 0 1 499.712 256a1429.248 1429.248 0 0 1 196.864 15.36 25.6 25.6 0 0 1 20.992 18.176l39.68 134.656a25.6 25.6 0 0 1-17.408 31.744 24.064 24.064 0 0 1-9.472 0q-125.184-12.032-230.4-12.032a1894.4 1894.4 0 0 0-204.8 11.264 25.6 25.6 0 0 1-28.16-22.784 25.6 25.6 0 0 1 0-9.984L307.2 288.768a25.6 25.6 0 0 1 20.48-17.92z" fill="#FDDE80"></path><path d="M614.4 358.4a102.4 102.4 0 0 0-100.864 86.784h51.2a51.2 51.2 0 0 1 99.072 5.12l51.2 4.352A102.4 102.4 0 0 0 614.4 358.4z" fill="#23ADE5"></path></symbol><symbol id="header-icon-fashion" viewBox="0 0 1024 1024"><path d="M691.2 204.8a44.032 44.032 0 0 1 29.952 34.048 117.76 117.76 0 0 1-13.056 76.8s-19.2 29.952-24.32 39.936a235.008 235.008 0 0 0-25.6 107.008v40.704H365.312v-39.424a235.008 235.008 0 0 0-25.6-107.008c-5.12-9.984-24.32-39.936-24.32-39.936a117.76 117.76 0 0 1-13.056-76.8 44.544 44.544 0 0 1 34.56-35.328v-57.088a29.952 29.952 0 0 1 27.136-31.744 29.952 29.952 0 0 1 27.648 31.744v73.728A237.056 237.056 0 0 0 512 253.952a241.408 241.408 0 0 0 125.184-35.072v-71.168a27.136 27.136 0 1 1 53.76 0z" fill="#FF6A9B"></path><path d="M658.432 487.936h-293.12L204.8 780.288a36.352 36.352 0 0 0 10.24 46.592 492.288 492.288 0 0 0 595.456 0 36.608 36.608 0 0 0 8.704-47.36z" fill="#FF9DC6"></path><path d="M409.6 537.6a9.984 9.984 0 0 0-13.568 4.608l-124.16 250.624a10.496 10.496 0 0 0 4.608 13.568 14.848 14.848 0 0 0 4.608 0 9.984 9.984 0 0 0 8.96-5.632l124.16-250.88A10.24 10.24 0 0 0 409.6 537.6zm46.336 105.472a9.984 9.984 0 0 0-12.032 7.424l-40.448 170.752a10.24 10.24 0 0 0 7.424 12.288h2.304a9.728 9.728 0 0 0 9.728-7.936l40.448-170.752a9.984 9.984 0 0 0-7.424-11.776zm294.912 148.736-124.16-250.624A9.984 9.984 0 0 0 614.4 537.6a10.24 10.24 0 0 0-4.608 13.312l124.16 250.88a9.984 9.984 0 0 0 8.96 5.632 14.848 14.848 0 0 0 4.608 0 10.496 10.496 0 0 0 3.328-15.616zM579.84 650.496a9.984 9.984 0 0 0-19.456 4.608l40.448 170.752a9.728 9.728 0 0 0 9.728 7.936h2.304a10.24 10.24 0 0 0 7.424-12.288z" fill="#FF6A9B"></path></symbol><symbol id="header-icon-sports" viewBox="0 0 1024 1024"><path d="m497.894 517.862 23.885 29.261a58.573 58.573 0 0 1-5.606 80.051L241.946 880.742a47.718 47.718 0 0 1-65.613-.768 49.818 49.818 0 0 1-4.301-66.816l108.57-136.37 126.105-158.362a58.573 58.573 0 0 1 91.187-.564z" fill="#1BAD8B"></path><path d="M698.931 153.6a117.146 117.146 0 0 1 11.418 233.728l60.416 45.9c4.352 3.329 10.163 3.918 15.104 1.588l73.625-34.637a46.285 46.285 0 0 1 59.11 17.587 44.34 44.34 0 0 1-11.929 59.316l-125.952 90.265a58.573 58.573 0 0 1-65.945 1.562l-66.048-42.752-44.135 47.77 70.605 83.327a58.012 58.012 0 0 1 4.608 6.196l1.946 3.302a58.573 58.573 0 0 1-22.861 79.616L466.79 852.71a49.382 49.382 0 0 1-65.74-16.998 52.096 52.096 0 0 1 11.904-68.582l105.548-83.175-106.29-68.3-1.537-1.025a59.75 59.75 0 0 1-.896-.614l-13.824-7.168a58.573 58.573 0 0 1-23.296-82.278l71.68-118.887-30.72-13.824a14.643 14.643 0 0 0-14.336 1.331l-80.486 55.604a48.87 48.87 0 0 1-62.669-5.965 39.347 39.347 0 0 1 1.792-56.858l128.282-115.149a58.573 58.573 0 0 1 57.446-12.032l143.54 47.258A117.146 117.146 0 0 1 698.93 153.6z" fill="#57D59A"></path></symbol><symbol id="header-icon-animal" viewBox="0 0 1024 1024"><path d="M517.376 465.152a144.924 144.924 0 0 1 137.529 99.214c1.28 3.926 2.275 7.85 2.901 11.805a132.267 132.267 0 0 1-14.279 263.765H380.473a132.267 132.267 0 0 1-14.25-263.794 74.044 74.044 0 0 1 2.872-11.776 144.924 144.924 0 0 1 137.529-99.214h10.752zm-96.683-47.047c50.262-3.783 85.618-59.165 79.047-123.733-6.599-64.57-52.65-113.892-102.912-110.109-50.232 3.755-85.617 59.165-79.018 123.733 6.599 64.57 52.65 113.864 102.912 110.08zm182.614 0c50.233 3.755 96.284-45.511 102.883-110.109 6.6-64.568-28.786-119.978-79.018-123.733-50.262-3.783-96.313 45.511-102.912 110.08-6.6 64.569 28.785 119.979 79.018 123.733zM717.426 551.14c39.082 21.816 96.91-4.267 129.138-58.226 32.256-53.96 26.709-115.37-12.374-137.188-39.11-21.817-96.938 4.267-129.166 58.226-32.256 53.96-26.71 115.37 12.402 137.188zm-410.852 0c39.111-21.817 44.658-83.229 12.402-137.188-32.228-53.96-90.055-80.043-129.138-58.226-39.11 21.817-44.658 83.229-12.43 137.188 32.256 53.959 90.084 80.042 129.166 58.226z" fill="#FB7299"></path><path d="M621.511 113.778c76.231-.939 138.468 74.012 149.504 173.34 37.746-13.312 75.861-12.914 107.293 4.324 70.712 38.77 80.753 147.968 22.442 243.91a272.327 272.327 0 0 1-71.11 78.337c9.158 22.87 14.221 47.843 14.221 73.984v23.438a199.111 199.111 0 0 1-199.11 199.111H379.25a199.111 199.111 0 0 1-199.111-199.11v-23.44c0-26.168 5.063-51.114 14.222-74.012a272.1 272.1 0 0 1-71.111-78.307c-58.311-95.943-48.27-205.141 22.442-243.911 31.432-17.238 69.547-17.636 107.321-4.352 11.008-99.3 73.245-174.25 149.476-173.312 42.41.54 81.152 24.462 109.511 62.777 28.36-38.287 67.1-62.237 109.511-62.777z" fill="#FFD7E7"></path><path d="M512 465.152a141.198 141.198 0 0 1 134.741 98.958l.086.256c1.905 6.087 3.015 12.231 3.356 18.29a132.267 132.267 0 0 1-9.728 264.164h-256.91a132.267 132.267 0 0 1-9.671-264.192l-.2 4.58a76.853 76.853 0 0 1 3.5-22.842l.085-.284A141.198 141.198 0 0 1 512 465.18zm-91.307-47.047c50.262-3.783 85.618-59.165 79.047-123.733-6.599-64.57-52.65-113.892-102.912-110.109-50.232 3.755-85.617 59.165-79.018 123.733 6.599 64.57 52.65 113.864 102.912 110.08zm182.614 0c50.233 3.755 96.284-45.511 102.883-110.109 6.6-64.568-28.786-119.978-79.018-123.733-50.262-3.783-96.313 45.511-102.912 110.08-6.6 64.569 28.785 119.979 79.018 123.733zM717.426 551.14c39.082 21.816 96.91-4.267 129.138-58.226 32.256-53.96 26.709-115.37-12.374-137.188-39.11-21.817-96.938 4.267-129.166 58.226-32.256 53.96-26.71 115.37 12.402 137.188zm-410.852 0c39.111-21.817 44.658-83.229 12.402-137.188-32.228-53.96-90.055-80.043-129.138-58.226-39.11 21.817-44.658 83.229-12.43 137.188 32.256 53.959 90.084 80.042 129.166 58.226z" fill="#FB7299"></path></symbol><symbol id="header-icon-read" viewBox="0 0 1024 1024"><path d="M778.496 142.08h-537.6a56.832 56.832 0 0 0-60.16 54.016v630.528a56.832 56.832 0 0 0 59.136 54.016h537.6a56.832 56.832 0 0 0 59.136-54.016V196.096a56.832 56.832 0 0 0-59.136-54.016z" fill="#54E2E2"></path><path d="M298.496 679.168h421.376a25.6 25.6 0 0 0 0-52.736H298.496a25.6 25.6 0 1 0 0 52.736zm421.376 53.76H298.496a25.6 25.6 0 1 0 0 52.736h421.376a25.6 25.6 0 0 0 0-52.736zM352.256 237.056h314.112q80.128 0 80.128 80.128v154.368q0 80.128-80.128 80.128H352.256q-80.128 0-80.128-80.128V317.184q0-80.128 80.128-80.128Z" fill="#23ADE5"></path><path d="M355.584 361.472a49.408 49.408 0 1 0 98.816 0 49.408 49.408 0 1 0-98.816 0ZM375.552 551.936l120.832-144.384a44.544 44.544 0 0 1 68.352 0l120.832 144.384z" fill="#2EC3E5"></path></symbol><symbol id="header-icon-activit" viewBox="0 0 1024 1024"><path d="M518.656 475.904a223.488 223.488 0 0 1-23.296-75.52 366.08 366.08 0 0 1 81.408 14.592 623.104 623.104 0 0 1-58.112 60.928m-69.888-119.04c-11.52-58.112-8.704-55.296-25.6-156.928a265.984 265.984 0 0 0-78.336 46.592c51.2 104.448 60.928 165.376 92.928 290.304 51.2-5.632 211.968-40.704 226.56-130.56 8.704-64-142.336-64-215.04-49.408m37.12 267.264a263.424 263.424 0 0 0-107.52 69.632l43.52 153.6a47.872 47.872 0 0 1-92.928 23.296L216.576 473.088l-72.704-204.8c2.816-5.632 5.888-8.704 8.704-14.336l-14.592-51.2a46.08 46.08 0 0 1 32-57.856 47.616 47.616 0 0 1 58.112 34.304v2.816a334.848 334.848 0 0 1 98.816-43.52c177.152-46.592 203.264 55.04 429.824 23.296L890.368 588.8c-171.52 90.112-232.448-11.52-403.712 35.072" fill="#F39800"></path></symbol><symbol id="header-icon-musicplus" viewBox="0 0 1024 1024"><path d="M153.6 256h716.8q25.6 0 25.6 25.6v512q0 25.6-25.6 25.6H153.6q-25.6 0-25.6-25.6v-512q0-25.6 25.6-25.6Z" fill="#3DA9D3"></path><path d="M153.6 256h153.6v563.2H153.6a25.6 25.6 0 0 1-25.6-25.6v-512a25.6 25.6 0 0 1 25.6-25.6zm716.8 0H716.8v563.2h153.6a25.6 25.6 0 0 0 25.6-25.6v-512a25.6 25.6 0 0 0-25.6-25.6z" fill="#7DD3E0"></path><path d="M783.36 320h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 320 783.36 320ZM783.36 448h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 448 783.36 448ZM783.36 576h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 576 783.36 576ZM783.36 704h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 704 783.36 704Z" fill="#3DA9D3"></path><path d="M576 180.736c8.78-2.611 15.898-1.92 21.35 2.074 5.479 3.993 11.008 9.83 16.64 17.459 5.607 7.654 12.544 16.256 20.762 25.856 8.243 9.574 19.456 18.509 33.69 26.777 12.236 7.68 22.963 12.954 32.204 15.77l25.959 7.86a146.846 146.846 0 0 1 23.654 9.266s17.741 9.984 25.523 20.48c8.116 10.906 14.874 19.661 16.615 30.976 1.715 11.341 1.613 21.914-.461 31.693a72.73 72.73 0 0 1-9.574 24.576c-4.276 6.58-7.86 9.933-10.752 9.933-2.868.026-5.402-1.613-7.604-5.043-2.227-3.38-3.84-9.984-4.864-19.763-1.69-15.872-6.656-27.034-14.976-33.46-8.32-6.425-21.35-9.984-39.142-10.726a96.051 96.051 0 0 1-48.922-15.616 283.047 283.047 0 0 1-34.97-26.803c-8.882-7.373-15.794-9.549-20.889-6.298-4.992 3.226-7.577 8.115-7.731 14.746l-.563 26.752-6.707 273.792-.794 35.405c.154 9.856-1.664 21.196-5.427 33.996-3.789 12.8-10.675 25.293-20.66 37.453-9.932 12.16-23.09 23.22-39.475 33.229s-36.582 17.357-60.595 22.067c-24.448 4.762-46.413 3.584-65.894-3.507-19.456-7.091-34.381-17.434-44.775-31.027-10.24-12.928-15.436-29.594-14.77-47.514.69-18.048 8.857-36.045 24.473-53.965s32.435-31.283 50.432-40.115a198.81 198.81 0 0 1 51.814-17.715 178.842 178.842 0 0 1 44.314-3.02c13.005 1.049 22.579 2.38 28.749 3.942 0 0 6.45-280.167 8.294-341.607.23-12.109 3.584-22.323 9.933-30.976 6.4-8.55 14.771-14.208 25.139-16.947zm160.922 288.18a12.8 12.8 0 0 1 .358 2.969v40.96l41.728-6.912a12.8 12.8 0 0 1 14.9 12.595v15.002a12.8 12.8 0 0 1-10.702 12.646l-45.952 7.629.026 45.363a12.8 12.8 0 0 1-9.83 12.442l-15.36 3.66a12.8 12.8 0 0 1-15.77-12.441V560.64l-41.114 6.86a12.8 12.8 0 0 1-14.899-12.62v-15.002a12.8 12.8 0 0 1 10.701-12.646l45.312-7.552v-44.134a12.8 12.8 0 0 1 9.83-12.468l15.36-3.635a12.8 12.8 0 0 1 15.412 9.472z" fill="#FFD469"></path><path d="M194.56 320h46.08Q256 320 256 335.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 448h46.08Q256 448 256 463.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 576h46.08Q256 576 256 591.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 704h46.08Q256 704 256 719.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36Z" fill="#3DA9D3"></path></symbol><symbol id="header-icon-gaoxiao" viewBox="0 0 1024 1024"><path d="M512 131.282c-210.288 0-380.718 170.43-380.718 380.718S301.712 892.718 512 892.718 892.718 722.288 892.718 512c0-209.841-170.43-380.718-380.718-380.718zm0 675.998c-132.359 0-239.511-102.715-239.511-229.744 0-110.697 107.126-42.64 239.511-42.64 132.359 0 239.511-65.825 239.511 42.614C751.065 704.118 643.912 807.253 512 807.253z" fill="#FFD46A"></path><path d="M512 807.28c-132.359 0-239.511-102.715-239.511-229.744 0-110.697 107.126-42.64 239.511-42.64 132.359 0 239.511-65.825 239.511 42.614C751.065 704.118 643.912 807.253 512 807.253z" fill="#FFF"></path><path d="M511.79 667.097c-61.571 0-112.955 30.877-126.687 72.651a220.554 220.554 0 0 0 253.794 0C624.3 698 572.915 667.097 511.79 667.097zM280.839 304.102a26.256 26.256 0 0 1 32.111-13.654l2.862 1.13 127.344 60.205a26.256 26.256 0 0 1 3.36 45.608l-2.966 1.706-122.224 60.206a26.256 26.256 0 0 1-25.863-45.607l2.652-1.497 73.44-36.207-78.192-36.943a26.256 26.256 0 0 1-13.653-32.112l1.129-2.835zm463.662 0a26.256 26.256 0 0 0-32.112-13.654l-2.836 1.13-127.37 60.205a26.256 26.256 0 0 0-3.334 45.608l2.94 1.706 122.224 60.206a26.256 26.256 0 0 0 25.889-45.607l-2.678-1.497-73.413-36.207 78.191-36.943a26.256 26.256 0 0 0 13.654-32.112l-1.155-2.835z" fill="#FD621D"></path></symbol><symbol viewBox="0 0 40 40" id="header-icon-mooc"><rect width="14" height="3" rx="1.5" transform="matrix(-.17365 .9848 -.98266 -.18541 17.38 20)" fill="#FFD778"></rect><rect width="14" height="3" rx="1.5" transform="matrix(-.17365 -.9848 .98681 -.16186 26.425 33.752)" fill="#FFD778"></rect><rect x="7" y="6" width="26.654" height="20.042" rx="2" fill="#7B78EA"></rect><rect x="4" y="23.815" width="32" height="3" rx="1.5" fill="#FFD778"></rect><path fill-rule="evenodd" clip-rule="evenodd" d="m24.638 15.197-5.43 3.671a.753.753 0 0 1-.59.113.756.756 0 0 1-.279-.13.8.8 0 0 1-.21-.235.82.82 0 0 1-.129-.442v-7.35a.854.854 0 0 1 .233-.583.767.767 0 0 1 .555-.24.715.715 0 0 1 .42.129l5.43 3.67a.832.832 0 0 1 .344.521.87.87 0 0 1-.105.624.79.79 0 0 1-.239.252Z" fill="#FFD778"></path></symbol>',28)])]))}});var xd={key:0,class:"bh-panel bh-categories-panel"},Ed={class:"bh-cat-grid"},Nd=["href","target"],kd={class:"bh-cat-svg","aria-hidden":"true"},Cd=["href"],Od={class:"bh-cat-extra"},Sd=["href","target"],Dd={class:"bh-cat-chip-svg","aria-hidden":"true"},Td=["href"],Vd={key:1,class:"bh-panel bh-live-panel"},Ad={class:"bh-panel-body"},Md={key:0,class:"bh-state-box"},Ld={key:1,class:"bh-state-box"},Rd={key:2,class:"bh-state-box"},Pd={key:3,class:"bh-media-list"},Id=["href","target"],Fd={class:"bh-live-avatar-wrap"},$d={class:"bh-live-info"},Hd={class:"bh-live-name"},Bd={class:"bh-live-title"},zd={class:"bh-panel-footer"},Ud=["target"],jd={key:2,class:"bh-panel bh-messages-panel"},Kd={key:0,class:"bh-state-box"},qd=["href","target","onClick"],Wd={key:0,class:"bh-row-badge"},Yd={key:3,class:"bh-panel bh-feed-panel"},Gd={class:"bh-panel-head"},Zd={class:"bh-panel-tabs"},Jd={key:0,class:"bh-tab-dot","aria-label":"\u7EFC\u5408\u52A8\u6001\u6709\u672A\u8BFB\u66F4\u65B0"},Xd={key:0,class:"bh-state-box"},Qd={key:0,class:"bh-state-box"},e1={key:1,class:"bh-state-box"},t1={key:2,class:"bh-media-list"},n1=["href","target"],i1={key:0,class:"bh-thumb-wrap"},o1={key:0,class:"bh-thumb-badge"},r1={class:"bh-media-info"},s1={class:"bh-media-title"},a1={class:"bh-media-meta"},l1={class:"bh-media-author"},c1={class:"bh-panel-footer"},u1=["target"],d1={key:4,class:"bh-panel bh-fav-panel"},f1={key:0,class:"bh-state-box"},h1={key:1,class:"bh-fav-layout"},p1={class:"bh-fav-folders"},m1=["onClick"],b1={class:"bh-fav-folder-name"},g1={class:"bh-fav-folder-count"},v1={class:"bh-fav-items"},y1={key:0,class:"bh-state-box"},_1={key:1,class:"bh-state-box"},w1={key:2,class:"bh-media-list"},x1=["href","target"],E1={class:"bh-thumb-wrap"},N1={key:0,class:"bh-thumb-badge"},k1={class:"bh-media-info"},C1={class:"bh-media-title"},O1={class:"bh-media-meta"},S1={class:"bh-media-author"},D1={key:2,class:"bh-panel-footer"},T1=["href","target"],V1=["href","target"],A1={key:5,class:"bh-panel bh-feed-panel"},M1={class:"bh-panel-head"},L1={class:"bh-panel-title"},R1={class:"bh-panel-body"},P1={key:0,class:"bh-state-box"},I1={key:1,class:"bh-state-box"},F1={key:2,class:"bh-state-box"},$1={key:3,class:"bh-media-list"},H1=["href","target"],B1={class:"bh-thumb-wrap"},z1={key:0,class:"bh-thumb-badge"},U1={key:1,class:"bh-thumb-progress"},j1={class:"bh-media-info"},K1={class:"bh-media-title"},q1={class:"bh-media-meta"},W1={class:"bh-media-author"},Y1=["onClick"],G1={key:0,class:"bh-panel-footer"},Z1=["target"],J1=["target"],X1={key:6,class:"bh-panel bh-feed-panel"},Q1={class:"bh-panel-head"},ef={class:"bh-panel-body"},tf={key:0,class:"bh-state-box"},nf={key:1,class:"bh-state-box"},of={key:2,class:"bh-state-box"},rf={key:3,class:"bh-media-list"},sf=["href","target"],af={class:"bh-thumb-wrap"},lf={key:0,class:"bh-thumb-badge"},cf={key:1,class:"bh-thumb-progress"},uf={class:"bh-media-info"},df={class:"bh-media-title"},ff={class:"bh-media-meta"},hf={class:"bh-media-author"},pf={class:"bh-panel-footer"},mf=["target"],bf={key:7,class:"bh-panel bh-upload-panel"},gf={class:"bh-upload-row"},vf=["href","target"],yf={class:"bh-upload-icon"},_f={class:"bh-upload-label"},Go={__name:"FeedPopovers",props:{panel:{type:String,required:!0},user:{type:Object,required:!0},unread:{type:Object,required:!0},target:{type:String,default:"_self"},loading:{type:Boolean,default:!1},dynamicsTab:{type:String,default:"video"},dynamics:{type:Array,default:()=>[]},favFolders:{type:Array,default:()=>[]},activeFavId:{type:[Number,String,null],default:null},favItems:{type:Array,default:()=>[]},watchlater:{type:Array,default:()=>[]},history:{type:Array,default:()=>[]},liveList:{type:Array,default:()=>[]}},emits:["change-dynamics-tab","select-fav-folder","remove-watchlater","click-message-link"],setup(e,{emit:t}){let n=e,i=t,o=G(""),r=G(null),s=ji(),a=ge(()=>n.loading&&!n.dynamics.length?`${n.dynamicsTab}:loading`:n.dynamics.length?`${n.dynamicsTab}:list`:`${n.dynamicsTab}:empty`);function l(m,x){r.value&&(r.value.scrollTop=0),Ms(m,x)}let p=ge(()=>{let m=o.value.trim().toLowerCase();return m?n.history.filter(x=>(x.title||"").toLowerCase().includes(m)||(x.authorName||"").toLowerCase().includes(m)):n.history}),u=ge(()=>n.user?.mid?`https://space.bilibili.com/${n.user.mid}/favlist`:"https://space.bilibili.com/"),v=ge(()=>n.activeFavId?`https://www.bilibili.com/list/ml${n.activeFavId}`:u.value);return(m,x)=>e.panel==="categories"?(_(),w("div",xd,[z(ya),d("div",Ed,[(_(!0),w(J,null,be(ce(pa),b=>(_(),w("a",{key:b.name,class:"bh-cat-item",href:b.href,target:e.target},[(_(),w("svg",kd,[d("use",{href:"#"+b.icon},null,8,Cd)])),d("span",null,H(b.name),1)],8,Nd))),128))]),d("div",Od,[(_(!0),w(J,null,be(ce(ma),b=>(_(),w("a",{key:b.name,class:"bh-cat-chip",href:b.href,target:e.target},[(_(),w("svg",Dd,[d("use",{href:"#"+b.icon},null,8,Td)])),d("span",null,H(b.name),1)],8,Sd))),128))])])):e.panel==="live"?(_(),w("div",Vd,[x[9]||(x[9]=d("div",{class:"bh-panel-head"},[d("span",{class:"bh-panel-title"},"\u6B63\u5728\u76F4\u64AD")],-1)),d("div",Ad,[e.user.isLogin?e.loading&&!e.liveList.length?(_(),w("div",Ld,"\u6B63\u5728\u52A0\u8F7D\u5F00\u64AD\u5217\u8868...")):e.liveList.length?(_(),w("div",Pd,[(_(!0),w(J,null,be(e.liveList,b=>(_(),w("a",{key:b.roomid,class:"bh-live-item",href:b.url,target:e.target},[d("div",Fd,[z(on,{src:b.face,variant:"avatar","img-class":"bh-live-avatar",lazy:!1},null,8,["src"]),x[8]||(x[8]=d("span",{class:"bh-live-tag"},"LIVE",-1))]),d("div",$d,[d("div",Hd,H(b.uname),1),d("div",Bd,H(b.title||b.area),1)])],8,Id))),128))])):(_(),w("div",Rd,"\u5173\u6CE8\u7684 UP \u4E3B\u6682\u65F6\u90FD\u6CA1\u6709\u5F00\u64AD")):(_(),w("div",Md,[...x[7]||(x[7]=[d("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u5173\u6CE8\u7684\u5F00\u64AD\u4E3B\u64AD",-1),d("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),d("div",zd,[d("a",{class:"bh-footer-link",href:"https://live.bilibili.com/",target:e.target},"\u524D\u5F80\u76F4\u64AD\u9996\u9875",8,Ud)])])):e.panel==="messages"?(_(),w("div",jd,[e.user.isLogin?(_(!0),w(J,{key:1},be(ce(ba),b=>(_(),w("a",{key:b.key,class:"bh-menu-row",href:b.href,target:e.target,onClick:N=>i("click-message-link",b,N)},[d("span",null,H(b.label),1),e.unread[b.key]>0?(_(),w("span",Wd,H(e.unread[b.key]>99?"99+":e.unread[b.key]),1)):X("v-if",!0)],8,qd))),128)):(_(),w("div",Kd,[...x[10]||(x[10]=[d("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u6D88\u606F\u63D0\u9192\u4E0E\u79C1\u4FE1",-1),d("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))])):e.panel==="dynamics"?(_(),w("div",Yd,[d("div",Gd,[d("div",Zd,[d("button",{type:"button",class:fe(["bh-panel-tab",{"is-active":e.dynamicsTab==="video"}]),onClick:x[0]||(x[0]=b=>i("change-dynamics-tab","video"))}," \u89C6\u9891\u52A8\u6001 ",2),d("button",{type:"button",class:fe(["bh-panel-tab",{"is-active":e.dynamicsTab==="all"}]),onClick:x[1]||(x[1]=b=>i("change-dynamics-tab","all"))},[x[11]||(x[11]=d("span",null,"\u7EFC\u5408",-1)),!e.loading&&e.dynamicsTab==="video"&&e.unread.dynamicsTotal>0?(_(),w("span",Jd)):X("v-if",!0)],2)])]),d("div",{ref_key:"dynamicsBodyRef",ref:r,class:"bh-panel-body"},[e.user.isLogin?(_(),kt(tn,{key:1,css:!1,mode:"out-in",onEnter:l,onLeave:ce(Ls)},{default:$t(()=>[(_(),w("div",{key:a.value},[e.loading&&!e.dynamics.length?(_(),w("div",Qd,"\u6B63\u5728\u52A0\u8F7D\u52A8\u6001...")):e.dynamics.length?(_(),w("div",t1,[(_(!0),w(J,null,be(e.dynamics,b=>(_(),w("a",{key:b.id,class:fe(["bh-media-card",{"is-text-only":!b.cover}]),href:b.url,target:e.target},[b.cover?(_(),w("div",i1,[z(on,{src:b.cover,variant:"thumb","img-class":"bh-thumb-img"},null,8,["src"]),b.duration?(_(),w("span",o1,H(b.duration),1)):X("v-if",!0)])):X("v-if",!0),d("div",r1,[d("div",s1,H(b.title),1),d("div",a1,[d("span",l1,[b.authorFace?(_(),kt(on,{key:0,src:b.authorFace,variant:"avatar","img-class":"bh-mini-avatar",lazy:!1},null,8,["src"])):X("v-if",!0),d("span",null,H(b.authorName),1)]),d("span",null,H(b.pubTime),1)])])],10,n1))),128))])):(_(),w("div",e1,"\u6682\u65E0\u6700\u65B0\u52A8\u6001"))]))]),_:1},8,["onLeave"])):(_(),w("div",Xd,[...x[12]||(x[12]=[d("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u5173\u6CE8 UP \u4E3B\u7684\u6700\u65B0\u52A8\u6001",-1),d("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))],512),d("div",c1,[d("a",{class:"bh-footer-link",href:"https://t.bilibili.com/",target:e.target},"\u67E5\u770B\u5168\u90E8\u52A8\u6001",8,u1)])])):e.panel==="favorites"?(_(),w("div",d1,[x[14]||(x[14]=d("div",{class:"bh-panel-head"},[d("span",{class:"bh-panel-title"},"\u6211\u7684\u6536\u85CF")],-1)),e.user.isLogin?(_(),w("div",h1,[d("div",p1,[(_(!0),w(J,null,be(e.favFolders,b=>(_(),w("button",{key:b.id,type:"button",class:fe(["bh-fav-folder",{"is-active":b.id===e.activeFavId}]),onClick:N=>i("select-fav-folder",b.id)},[d("span",b1,H(b.title),1),d("span",g1,H(b.count),1)],10,m1))),128))]),d("div",v1,[e.loading&&!e.favItems.length?(_(),w("div",y1,"\u6B63\u5728\u52A0\u8F7D\u6536\u85CF\u5185\u5BB9...")):e.favItems.length?(_(),w("div",w1,[(_(!0),w(J,null,be(e.favItems,b=>(_(),w("a",{key:b.id,class:"bh-media-card",href:b.url,target:e.target},[d("div",E1,[z(on,{src:b.cover,variant:"thumb","img-class":"bh-thumb-img"},null,8,["src"]),b.duration?(_(),w("span",N1,H(b.duration),1)):X("v-if",!0)]),d("div",k1,[d("div",C1,H(b.title),1),d("div",O1,[d("span",S1,H(b.authorName),1)])])],8,x1))),128))])):(_(),w("div",_1,"\u8BE5\u6536\u85CF\u5939\u6682\u65E0\u89C6\u9891"))])])):(_(),w("div",f1,[...x[13]||(x[13]=[d("div",null,"\u767B\u5F55\u540E\u7BA1\u7406\u4E0E\u6D4F\u89C8\u6536\u85CF\u5939",-1),d("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])])),e.user.isLogin?(_(),w("div",D1,[d("a",{class:"bh-footer-link",href:u.value,target:e.target},"\u67E5\u770B\u5168\u90E8",8,T1),d("a",{class:"bh-footer-link is-primary",href:v.value,target:e.target},"\u64AD\u653E\u5168\u90E8",8,V1)])):X("v-if",!0)])):e.panel==="watchlater"?(_(),w("div",A1,[d("div",M1,[d("span",L1,"\u7A0D\u540E\u518D\u770B\uFF08"+H(e.watchlater.length)+"\uFF09",1)]),d("div",R1,[e.user.isLogin?e.loading&&!e.watchlater.length?(_(),w("div",I1,"\u6B63\u5728\u52A0\u8F7D\u7A0D\u540E\u518D\u770B...")):e.watchlater.length?(_(),w("div",$1,[(_(!0),w(J,null,be(e.watchlater,b=>(_(),w("a",{key:b.aid,class:"bh-media-card",href:b.url,target:e.target},[d("div",B1,[z(on,{src:b.cover,variant:"thumb","img-class":"bh-thumb-img"},null,8,["src"]),b.duration?(_(),w("span",z1,H(b.duration),1)):X("v-if",!0),b.progressPercent>0?(_(),w("div",U1,[d("div",{class:"bh-thumb-progress-fill",style:Ye({width:b.progressPercent+"%"})},null,4)])):X("v-if",!0)]),d("div",j1,[d("div",K1,H(b.title),1),d("div",q1,[d("span",W1,H(b.authorName),1)])]),d("button",{type:"button",class:"bh-card-action",title:"\u4ECE\u7A0D\u540E\u518D\u770B\u79FB\u9664","aria-label":"\u4ECE\u7A0D\u540E\u518D\u770B\u79FB\u9664",onClick:bt(N=>i("remove-watchlater",b.aid),["prevent","stop"])},[z(he,{name:"close",size:13})],8,Y1)],8,H1))),128))])):(_(),w("div",F1,"\u7A0D\u540E\u518D\u770B\u5217\u8868\u4E3A\u7A7A")):(_(),w("div",P1,[...x[15]||(x[15]=[d("div",null,"\u767B\u5F55\u540E\u540C\u6B65\u7A0D\u540E\u518D\u770B\u5217\u8868",-1),d("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),e.user.isLogin?(_(),w("div",G1,[d("a",{class:"bh-footer-link",href:"https://www.bilibili.com/watchlater/#/list",target:e.target},"\u7BA1\u7406\u5217\u8868",8,Z1),d("a",{class:"bh-footer-link is-primary",href:"https://www.bilibili.com/list/watchlater",target:e.target},"\u64AD\u653E\u5168\u90E8",8,J1)])):X("v-if",!0)])):e.panel==="history"?(_(),w("div",X1,[d("div",Q1,[Ii(d("input",{"onUpdate:modelValue":x[2]||(x[2]=b=>o.value=b),class:"bh-filter-input",type:"text",inputmode:"search",placeholder:"\u7B5B\u9009\u6700\u8FD1\u89C2\u770B\u7684\u89C6\u9891\u6216 UP \u4E3B...","aria-label":"\u7B5B\u9009\u5386\u53F2\u8BB0\u5F55",onKeydown:x[3]||(x[3]=(...b)=>ce(s).onKeydown&&ce(s).onKeydown(...b)),onKeypress:x[4]||(x[4]=(...b)=>ce(s).onKeypress&&ce(s).onKeypress(...b)),onKeyup:x[5]||(x[5]=(...b)=>ce(s).onKeyup&&ce(s).onKeyup(...b)),onBlur:x[6]||(x[6]=(...b)=>ce(s).onBlur&&ce(s).onBlur(...b))},null,544),[[zi,o.value]])]),d("div",ef,[e.user.isLogin?e.loading&&!e.history.length?(_(),w("div",nf,"\u6B63\u5728\u52A0\u8F7D\u5386\u53F2\u8BB0\u5F55...")):p.value.length?(_(),w("div",rf,[(_(!0),w(J,null,be(p.value,b=>(_(),w("a",{key:b.id,class:"bh-media-card",href:b.url,target:e.target},[d("div",af,[z(on,{src:b.cover,variant:"thumb","img-class":"bh-thumb-img"},null,8,["src"]),b.badge||b.duration?(_(),w("span",lf,H(b.badge||b.duration),1)):X("v-if",!0),b.progressPercent>0?(_(),w("div",cf,[d("div",{class:"bh-thumb-progress-fill",style:Ye({width:b.progressPercent+"%"})},null,4)])):X("v-if",!0)]),d("div",uf,[d("div",df,H(b.title),1),d("div",ff,[d("span",hf,H(b.authorName),1),d("span",null,H(b.progressText||b.viewTime),1)])])],8,sf))),128))])):(_(),w("div",of,H(o.value?"\u6CA1\u6709\u5339\u914D\u7684\u5386\u53F2\u8BB0\u5F55":"\u6682\u65E0\u89C2\u770B\u5386\u53F2"),1)):(_(),w("div",tf,[...x[16]||(x[16]=[d("div",null,"\u767B\u5F55\u540E\u540C\u6B65\u4E91\u7AEF\u89C2\u770B\u5386\u53F2",-1),d("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),d("div",pf,[d("a",{class:"bh-footer-link",href:"https://www.bilibili.com/account/history",target:e.target},"\u67E5\u770B\u5168\u90E8\u5386\u53F2",8,mf)])])):e.panel==="upload"?(_(),w("div",bf,[d("div",gf,[(_(!0),w(J,null,be(ce(ga),b=>(_(),w("a",{key:b.id,class:"bh-upload-tile",href:b.href,target:e.target},[d("span",yf,[z(he,{name:b.icon,size:24},null,8,["name"])]),d("span",_f,H(b.label),1)],8,vf))),128))])])):X("v-if",!0)}};var wf={class:"bh-bar"},xf={class:"bh-items"},Ef=["data-blank"],Nf={key:1,class:"bh-search-slot"},kf=["onMouseenter","data-bh-trigger","onMouseleave"],Cf=["href","target","onKeydown"],Of={key:0,class:"bh-logo-icon"},Sf=["onMouseenter","data-bh-trigger","onMouseleave"],Df=["href","target","aria-label"],Tf=["src","alt"],Vf={key:1,class:"bh-avatar-skeleton","aria-hidden":"true"},Af={key:2,class:"bh-avatar-login"},Mf=["href","target"],Lf={key:0},Rf=["href","target","aria-label","onClick","onKeydown"],Pf={class:"bh-right-icon"},If={key:0,class:"bh-right-label"},Ff={key:1,class:"bh-badge"},$f=200,Hf=200,Bf=130,zf=6e4,Uf=1200,Zo=800,jf=2e3,_a={__name:"NavbarApp",props:{state:{type:Object,required:!0}},setup(e){let t=e,n=new Set(["blank1","blank2","blank3","blank4"]),i=new Set(["reply","at","like","sys"]),o=new Set(["dynamics","messages"]),r=G(null),s=G(null),a=rt({dynamics:!1,favorites:!1,watchlater:!1,history:!1,live:!1}),l={dynamics:0,favorites:0,favItems:0,watchlater:0,history:0,live:0},p=G(!!Ke()),u=G("video"),v=rt({video:[],all:[]}),m=ge(()=>v[u.value]||[]),x=!1,b=null,N=G([]),P=G(null),K=G([]),L=G([]),q=G([]),ne=G([]),R=new Set,V=rt({isLogin:!1,mid:0,uname:"",face:"",money:0,bcoin:0,level:0,isSenior:!1,currentExp:0,nextExp:0,isVip:!1,vipLabel:""}),Ne=G(null),Y=rt({reply:0,at:0,like:0,sys:0,dm:0,messagesTotal:0,dynamicsTotal:0}),B=null,se=null,ee=null,M=null,ie=null,pe=0,Ae=ge(()=>new Set(t.state.settings.hiddenItems||[])),Qe=ge(()=>(t.state.settings.itemOrder||[]).filter(E=>!Ae.value.has(E)).map(E=>n.has(E)?{id:E,kind:"blank"}:E==="search"?{id:E,kind:"search"}:ci[E]?{id:E,kind:"nav",...ci[E]}:wn[E]?{id:E,kind:"action",...wn[E]}:null).filter(Boolean)),ye=ge(()=>t.state.settings.openInNewTab?"_blank":"_self"),zt=ge(()=>t.state.hasBanner&&t.state.settings.transparentOnBanner),at=ge(()=>t.state.site.allowGlobalFixed&&t.state.settings.globalFixed),xn=ge(()=>({"is-dark":t.state.isDark,"is-transparent":zt.value,"is-fixed":at.value,"is-static":!at.value,"is-shadow":t.state.settings.shadow,"is-hidden":t.state.isHiddenFullscreen})),Vt=ge(()=>({"--bh-height":`${t.state.settings.height||54}px`,"--bh-bounds-padding":`${t.state.settings.paddingPercent??4}%`,"--bh-search-width":`${t.state.settings.searchBarWidth??22}vw`}));function et(E){return E==="userInfo"?V.isLogin?`https://space.bilibili.com/${V.mid}`:"https://passport.bilibili.com/login":E==="favorites"&&V.mid?`https://space.bilibili.com/${V.mid}/favlist`:wn[E]?.href||"https://www.bilibili.com/"}function _e(E){return V.isLogin?E==="messages"?Y.messagesTotal:E==="dynamics"?Y.dynamicsTotal:0:0}function Fe(){clearTimeout(B),B=null}function gt(){clearTimeout(se),se=null}function $e(){Ft(()=>{let E=r.value?.querySelector?.(".bh-item.is-open .bh-panel");if(!E)return;let F=Ui(E),C=E.parentElement;C.style.setProperty("--bh-panel-width",E.offsetWidth+"px"),C.style.setProperty("--bh-panel-shift",(F||0)+"px")})}function qe(E){s.value!==E&&(E&&!s.value?(document.addEventListener("keydown",ke),window.addEventListener("resize",$e)):!E&&s.value&&(document.removeEventListener("keydown",ke),window.removeEventListener("resize",$e)),s.value=E,E&&$e())}function vt(E){if(Fe(),!s.value||se!==null)return;let F=E.relatedTarget?.closest?.("[data-bh-trigger]");se=setTimeout(()=>{se=null,qe(null)},F?Bf:Hf)}function At(E){Fe(),gt(),s.value!==E&&(qe(E),oe(E,o.has(E)))}function Ut(E){if(s.value===E){gt(),Fe();return}Fe(),B=setTimeout(()=>{B=null,At(E)},$f)}function He(E,F){(F.key==="ArrowDown"||F.key===" ")&&(F.preventDefault(),s.value===E?(Fe(),gt(),qe(null)):At(E))}function jt(){Y.dynamicsTotal=0,(V.isLogin||Ke())&&Wi(V.mid||Ke())}function tt(E){Object.assign(Y,nn(E))}async function c(E=!1){if(!V.isLogin||!V.mid)return;let F=++pe;try{let C=await Zs(E,V.mid,Y);if(F!==pe)return;tt(C)}catch{}}async function f(E=!1){if(!(!V.isLogin||!V.mid)){if(t.state.site.isDynamic){Y.dynamicsTotal=0;return}try{let F=await Js(E,V.mid);Y.dynamicsTotal=t.state.site.isDynamic?0:F}catch{}}}async function h(E=!1){!V.isLogin||!V.mid||await Promise.all([c(E),f(E)])}function g(E=Zo){clearTimeout(ie),ie=setTimeout(()=>{ie=null,!document.hidden&&V.isLogin&&V.mid&&c(!0)},E)}function y(){M===null&&(M=setInterval(()=>{!document.hidden&&V.isLogin&&V.mid&&h(!0)},zf))}function k(){if(!t.state.site.isDynamic)return;let E=V.mid||Ke();E&&(Y.dynamicsTotal=0,Wi(E))}function D(){if(document.hidden)return;let E=V.mid||Ke();if(E&&V.isLogin&&c(!0),t.state.site.isDynamic){k();return}E&&vn(E).then(()=>f(!1)).catch(()=>{})}function S(E){E.target?.closest?.(".bili-dyn-list-notification, .bili-dyn-up-list__item")&&k()}function T(){!t.state.site.isMessage||!V.isLogin||g(Zo)}function O(E){if(!t.state.site.isMessage||!V.isLogin||Y.messagesTotal<=0)return;let F=E.target;!F||F.id==="bewly-header-v3-host"||F.closest?.('input, textarea, [contenteditable="true"]')||g(Zo)}function $(E,F){if(!E?.key||!V.isLogin)return;let C=V.mid||Ke();if(!C)return;if((!F||F.button===0&&!F.metaKey&&!F.ctrlKey&&!F.shiftKey&&!F.altKey)&&i.has(E.key)&&Y[E.key]>0){pe+=1,Tt("unread:messages");let De=nn({...Y,[E.key]:0});tt(De),qo(C,De,{forceWrite:!0}).catch(()=>{}),ye.value==="_blank"&&g(jf)}}function A(E,F){if(F!=="local")return;let C=V.mid||Ke(),j=C?oi(C):"",De=C?Ko(C):"",Me=C?qi(C):"";if(C&&(E[j]||E[De])&&(Tt("unread:dynamics"),E[De]?Y.dynamicsTotal=t.state.site.isDynamic?0:Math.max(0,Number(E[De].newValue??0)):E[j]&&(Y.dynamicsTotal=0)),C&&E[Me]?.newValue&&(pe+=1,Tt("unread:messages"),tt(E[Me].newValue)),E[ai]){x=!0;let Kt=li(E[ai].newValue);u.value!==Kt&&(u.value=Kt,s.value==="dynamics"&&oe("dynamics",!0))}}function I(){return b=Ks().then(E=>{x||(u.value=E)}).catch(()=>{}),b}async function U(){try{let E=await Bs();if(E){let F=V.isLogin;Object.assign(V,E),p.value=!1,!F&&V.isLogin&&s.value&&oe(s.value,o.has(s.value))}}catch{}}async function Z(){try{let E=await Ys(),F=V.isLogin;Object.assign(V,E),p.value=!1,E.isLogin&&(!F&&s.value&&oe(s.value,o.has(s.value)),t.state.site.isDynamic&&(Y.dynamicsTotal=0,await Wi(E.mid)),await h(!1),t.state.site.isMessage&&Y.messagesTotal>0&&g(Uf),y())}catch{p.value=!1}}async function oe(E,F=!1){if(!(!E||E==="categories"||E==="upload")){if(E==="messages"){if(!V.isLogin)return;await c(F);return}if(E==="userInfo"){if(!V.isLogin)return;try{Ne.value=await Gs(F)}catch{}return}if(V.isLogin){if(E==="dynamics"){let C=++l.dynamics;if(a.dynamics=!0,b&&(await b,l.dynamics!==C))return;let j=u.value;j==="all"&&(Y.dynamicsTotal=0,Tt("unread:dynamics"));try{let De=await ia(j,F);if(l.dynamics===C&&u.value===j){v[j]=De.items||[];let Me=V.mid||Ke();if(Me)if(Tt("unread:dynamics"),j==="all")Y.dynamicsTotal=0,_n(Me,De.baseline||"",0).catch(()=>{});else{let Kt=await vn(Me),En=js(Kt,De.baseline),Zi=0;if(En)try{Zi=await Ws(En)}catch{Zi=Y.dynamicsTotal}if(l.dynamics===C&&u.value===j){let er=t.state.site.isDynamic?0:Zi;Y.dynamicsTotal=er,_n(Me,En,er).catch(()=>{})}}}}catch{}finally{l.dynamics===C&&(a.dynamics=!1)}return}if(E==="favorites"){let C=++l.favorites,j=l.favItems;a.favorites=!0;let De=!1;try{let Me=await oa(V.mid,F);if(l.favorites!==C)return;if(N.value=Me,Me.length){let Kt=P.value&&Me.some(En=>En.id===P.value)?P.value:Me[0].id;P.value=Kt,De=!0,await re(Kt,F)}else K.value=[]}catch{}finally{!De&&l.favorites===C&&l.favItems===j&&(a.favorites=!1)}return}if(E==="watchlater"){let C=++l.watchlater;a.watchlater=!0;try{let j=await sa(F);l.watchlater===C&&(L.value=j)}catch{}finally{l.watchlater===C&&(a.watchlater=!1)}return}if(E==="history"){let C=++l.history;a.history=!0;try{let j=await la(F);l.history===C&&(q.value=j)}catch{}finally{l.history===C&&(a.history=!1)}return}if(E==="live"){let C=++l.live;a.live=!0;try{let j=await ca(F);l.live===C&&(ne.value=j)}catch{}finally{l.live===C&&(a.live=!1)}}}}}async function re(E,F=!1){let C=++l.favItems;a.favorites=!0;try{let j=await ra(E,F);l.favItems===C&&P.value===E&&(K.value=j)}catch{l.favItems===C&&P.value===E&&(K.value=[])}finally{l.favItems===C&&(a.favorites=!1)}}async function Se(E){let F=li(E);u.value!==F&&(x=!0,u.value=F,qs(F).catch(()=>{}),await oe("dynamics",!0))}async function we(E){P.value!==E&&(P.value=E,K.value=[],await re(E,!1))}async function Be(E){if(!(!E||R.has(E))){R.add(E);try{await aa(E)&&(l.watchlater+=1,L.value=L.value.filter(C=>C.aid!==E))}catch{}finally{R.delete(E)}}}function ke(E){E.key==="Escape"&&s.value&&qe(null)}return Ht(()=>{I(),U(),chrome.storage?.onChanged?.addListener?.(A),document.addEventListener("visibilitychange",D),t.state.site.isDynamic&&document.addEventListener("click",S,!0),t.state.site.isMessage&&(window.addEventListener("hashchange",T),window.addEventListener("popstate",T),document.addEventListener("click",O,!0)),typeof requestIdleCallback=="function"?ee=requestIdleCallback(()=>Z()):ee=setTimeout(()=>Z(),80)}),Yn(()=>{Fe(),gt(),clearInterval(M),M=null,clearTimeout(ie),ie=null,window.removeEventListener("resize",$e),window.removeEventListener("hashchange",T),window.removeEventListener("popstate",T),document.removeEventListener("keydown",ke),document.removeEventListener("visibilitychange",D),document.removeEventListener("click",S,!0),document.removeEventListener("click",O,!0),chrome.runtime?.id&&chrome.storage?.onChanged?.removeListener?.(A),typeof cancelIdleCallback=="function"&&ee?cancelIdleCallback(ee):clearTimeout(ee)}),(E,F)=>(_(),w("header",{ref_key:"headerRef",ref:r,class:fe(["bh-root",xn.value]),style:Ye(Vt.value),"aria-label":"BewlyHeader \u81EA\u5B9A\u4E49\u5BFC\u822A\u680F"},[d("nav",wf,[F[2]||(F[2]=d("div",{class:"bh-pad bh-left-pad","aria-hidden":"true"},null,-1)),d("div",xf,[(_(!0),w(J,null,be(Qe.value,C=>(_(),w(J,{key:C.id},[C.kind==="blank"?(_(),w("div",{key:0,class:"bh-blank","data-blank":C.id,"aria-hidden":"true"},null,8,Ef)):C.kind==="search"?(_(),w("div",Nf,[z(ha,{personalized:e.state.settings.personalizedSearch,"open-in-new-tab":e.state.settings.openInNewTab,"is-video-page":e.state.site.isVideo},null,8,["personalized","open-in-new-tab","is-video-page"])])):C.kind==="nav"?(_(),w("div",{key:2,class:fe(["bh-item",{"is-open":s.value===C.id}]),onMouseenter:j=>C.hasPanel&&Ut(C.id),"data-bh-trigger":C.hasPanel?C.id:null,onMouseleave:j=>C.hasPanel&&vt(j)},[d("a",{class:fe(["bh-nav-trigger",{"bh-logo-trigger":C.id==="logo"}]),href:C.href,target:ye.value,onKeydown:j=>C.hasPanel&&He(C.id,j)},[C.id==="logo"?(_(),w("span",Of,[z(he,{name:"logo",size:22})])):X("v-if",!0),d("span",null,H(C.label),1),C.hasPanel?(_(),kt(he,{key:1,name:"chevron",size:13,class:"bh-caret"})):X("v-if",!0)],42,Cf),z(tn,{css:!1,onLeave:ce(ei)},{default:$t(()=>[C.hasPanel&&s.value===C.id?(_(),kt(Go,{key:0,panel:C.id,user:V,unread:Y,target:ye.value,loading:!!a[C.id],"live-list":ne.value},null,8,["panel","user","unread","target","loading","live-list"])):X("v-if",!0)]),_:2},1032,["onLeave"])],42,kf)):(_(),w("div",{key:3,class:fe(["bh-item",{"is-open":s.value===C.id}]),onMouseenter:j=>C.hasPanel&&Ut(C.id),"data-bh-trigger":C.hasPanel?C.id:null,onMouseleave:j=>C.hasPanel&&vt(j)},[C.id==="userInfo"?(_(),w("a",{key:0,class:"bh-avatar-btn",href:et("userInfo"),target:V.isLogin?ye.value:"_self","aria-label":V.isLogin?V.uname:p.value?null:"\u767B\u5F55 B \u7AD9",onKeydown:F[0]||(F[0]=j=>He("userInfo",j))},[V.isLogin&&V.face?(_(),w("img",{key:0,class:"bh-avatar-img",src:V.face,alt:V.uname,referrerpolicy:"no-referrer"},null,8,Tf)):p.value?(_(),w("span",Vf)):(_(),w("span",Af,"\u767B\u5F55"))],40,Df)):C.id==="upload"?(_(),w("a",{key:1,class:fe(["bh-upload-btn",{"is-icon-only":e.state.settings.hideRightText}]),href:et("upload"),target:ye.value,"aria-label":"\u6295\u7A3F",onKeydown:F[1]||(F[1]=j=>He("upload",j))},[z(he,{name:"upload",size:16}),e.state.settings.hideRightText?X("v-if",!0):(_(),w("span",Lf,"\u6295\u7A3F"))],42,Mf)):(_(),w("a",{key:2,class:fe(["bh-right-trigger",{"is-icon-only":e.state.settings.hideRightText}]),href:et(C.id),target:ye.value,"aria-label":C.label,onClick:j=>C.id==="dynamics"&&jt(),onKeydown:j=>C.hasPanel&&He(C.id,j)},[d("span",Pf,[z(he,{name:C.id,size:20},null,8,["name"])]),e.state.settings.hideRightText?X("v-if",!0):(_(),w("span",If,H(C.label),1)),_e(C.id)>0?(_(),w("span",Ff,H(_e(C.id)>99?"99+":_e(C.id)),1)):X("v-if",!0)],42,Rf)),z(tn,{css:!1,onLeave:ce(ei)},{default:$t(()=>[C.id==="userInfo"&&s.value==="userInfo"?(_(),kt(va,{key:0,user:V,stat:Ne.value,theme:e.state.settings.theme,dark:e.state.isDark,target:ye.value},null,8,["user","stat","theme","dark","target"])):C.hasPanel&&s.value===C.id?(_(),kt(Go,{key:1,panel:C.id,user:V,unread:Y,target:ye.value,loading:!!a[C.id],"dynamics-tab":u.value,dynamics:m.value,"fav-folders":N.value,"active-fav-id":P.value,"fav-items":K.value,watchlater:L.value,history:q.value,onChangeDynamicsTab:Se,onSelectFavFolder:we,onRemoveWatchlater:Be,onClickMessageLink:$},null,8,["panel","user","unread","target","loading","dynamics-tab","dynamics","fav-folders","active-fav-id","fav-items","watchlater","history"])):X("v-if",!0)]),_:2},1032,["onLeave"])],42,Sf))],64))),128))]),F[3]||(F[3]=d("div",{class:"bh-pad bh-right-pad","aria-hidden":"true"},null,-1))])],6))}};var Yi=`:host {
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
  --bh-shimmer: rgba(255, 255, 255, 0.65);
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
  --bh-shimmer: rgba(255, 255, 255, 0.07);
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
  .bh-search-panel,
  .bh-media-img-el,
  .bh-media-img-box.is-loading::after {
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
  display: inline-flex;
  align-items: center;
  gap: 5px;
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

.bh-tab-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #fa5a57;
  flex-shrink: 0;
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

.bh-media-img-box {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--bh-surface-2);
  color: var(--bh-text-3);
  flex-shrink: 0;
}

.bh-media-img-box.is-thumb {
  width: 100%;
  height: 100%;
}

.bh-media-img-box.is-thumb.is-error {
  box-shadow: inset 0 0 0 1px var(--bh-border);
}

.bh-media-img-box.is-avatar {
  border-radius: 50%;
}

.bh-media-author > .bh-media-img-box.is-avatar {
  width: 16px;
  height: 16px;
}

.bh-live-avatar-wrap > .bh-media-img-box.is-avatar {
  width: 40px;
  height: 40px;
  border: 2px solid var(--bh-pink);
  box-sizing: border-box;
}

.bh-media-img-box.is-loading::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    transparent 25%,
    var(--bh-shimmer) 50%,
    transparent 75%
  );
  transform: translateX(-100%);
  animation: bh-shimmer 1.4s ease-in-out infinite;
  pointer-events: none;
}

@keyframes bh-shimmer {
  100% {
    transform: translateX(100%);
  }
}

.bh-media-img-el {
  opacity: 0;
  transition: opacity 160ms ease;
}

.bh-media-img-el.is-loaded {
  opacity: 1;
}

.bh-img-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.bh-media-img-box.is-loading .bh-ph-tv-svg {
  opacity: 0.28;
}

.bh-media-img-box.is-error .bh-ph-tv-svg {
  opacity: 0.45;
}

.bh-ph-avatar-svg {
  width: 66%;
  height: 66%;
  opacity: 0.55;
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
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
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
`;var qf={"www.bilibili.com":"www","bilibili.com":"www","t.bilibili.com":"t","search.bilibili.com":"search","space.bilibili.com":"space","message.bilibili.com":"message"},Wf=["/blackboard/","/festival/","/activity/","/correspond/","/h5/","/player/"],Yf=["/read","/opus","/account/history","/history","/v/topic/detail","/watchlater/list"],Gf=/^\/(?:(?:zh-CN|zh-TW|zh-HK|zh-SG|en|ja|ko)\/)?(?:index\.html)?$/i;function wa(e=window.location,t=window.self===window.top){if(!t)return{supported:!1,reason:"iframe"};let n=(e.hostname||"").toLowerCase(),i=e.pathname||"/",o=qf[n];if(!o)return{supported:!1,reason:"host-excluded",hostname:n};if(o==="www"&&Wf.some(L=>i.startsWith(L)))return{supported:!1,reason:"path-excluded",siteId:o,hostname:n,pathname:i};let r=o==="www"&&Gf.test(i),s=o==="www"&&i.startsWith("/v/topic/detail"),a=o==="www"&&i.startsWith("/v/")&&!i.startsWith("/v/popular")&&!s,l=o==="space",p=o==="search",u=o==="message",v=o==="t",m=o==="www"&&(i.startsWith("/account/history")||i==="/history"||i.startsWith("/history/")),x=o==="www"&&(i.startsWith("/video/")||i.startsWith("/bangumi/play/")),b=!l&&!(o==="www"&&Yf.some(L=>i.startsWith(L))),N=r||l,P=a;return{supported:!0,siteId:o,hostname:n,pathname:i,isHome:r,isChannel:a,isSpace:l,isSearch:p,isMessage:u,isDynamic:v,isHistoryPage:m,isVideo:x,allowGlobalFixed:b,hasBannerImmediate:N,hasBannerCandidate:P,hasBanner:N||P}}function xa(e,t){return!e?.supported||!t?.enabled?!1:Array.isArray(t.enabledSites)&&t.enabledSites.includes(e.siteId)}function Ea(e=document){let t=e.querySelectorAll?.(".animated-banner video, .banner-img img, #banner_link, .international-header .bili-banner, .bili-header__banner");if(!t||!t.length)return!1;for(let n of t)if(n.style?.backgroundImage||n.getAttribute?.("src")||n.src||n.querySelector?.(".animated-banner, .banner-img img, video"))return!0;return!1}var Zf=[{id:"blank1",label:"\u5F39\u6027\u7A7A\u767D 1",desc:"\u6700\u5DE6\u4FA7\u5F39\u6027\u5360\u4F4D\uFF08\u9ED8\u8BA4\u9690\u85CF\uFF09",kind:"blank"},{id:"logo",label:"\u9996\u9875",desc:"B \u7AD9\u4E3B\u7AD9\u5165\u53E3",kind:"nav"},{id:"categories",label:"\u5206\u533A",desc:"\u5168\u7AD9\u5206\u533A\u5BFC\u822A\u7F51\u683C",kind:"nav"},{id:"bangumi",label:"\u756A\u5267",desc:"\u756A\u5267\u9891\u9053\u5165\u53E3",kind:"nav"},{id:"ranking",label:"\u6392\u884C\u699C",desc:"\u70ED\u95E8\u4E0E\u5168\u7AD9\u6392\u884C\u699C",kind:"nav"},{id:"live",label:"\u76F4\u64AD",desc:"\u76F4\u64AD\u5165\u53E3\u4E0E\u5173\u6CE8\u5F00\u64AD\u5217\u8868",kind:"nav"},{id:"game",label:"\u6E38\u620F\u4E2D\u5FC3",desc:"\u54D4\u54E9\u54D4\u54E9\u6E38\u620F\u4E2D\u5FC3",kind:"nav"},{id:"mall",label:"\u4F1A\u5458\u8D2D",desc:"\u5468\u8FB9\u4E0E\u6F2B\u5C55\u7968\u52A1",kind:"nav"},{id:"manga",label:"\u6F2B\u753B",desc:"\u54D4\u54E9\u54D4\u54E9\u6F2B\u753B",kind:"nav"},{id:"download",label:"\u4E0B\u8F7D\u5BA2\u6237\u7AEF",desc:"\u5BA2\u6237\u7AEF\u4E0B\u8F7D\u5165\u53E3",kind:"nav"},{id:"blank2",label:"\u5F39\u6027\u7A7A\u767D 2",desc:"\u5DE6\u4FA7\u5BFC\u822A\u4E0E\u641C\u7D22\u6846\u4E4B\u95F4\u7684\u5F39\u6027\u5360\u4F4D",kind:"blank"},{id:"search",label:"\u641C\u7D22\u6846",desc:"\u70ED\u641C\u3001\u641C\u7D22\u5386\u53F2\u4E0E\u5B9E\u65F6\u8054\u60F3",kind:"search"},{id:"blank3",label:"\u5F39\u6027\u7A7A\u767D 3",desc:"\u641C\u7D22\u6846\u4E0E\u53F3\u4FA7\u56FE\u6807\u4E4B\u95F4\u7684\u5F39\u6027\u5360\u4F4D",kind:"blank"},{id:"userInfo",label:"\u7528\u6237\u5934\u50CF",desc:"\u4E2A\u4EBA\u8D44\u4EA7\u5361\u7247\u4E0E\u8D26\u53F7\u7BA1\u7406",kind:"action"},{id:"vip",label:"\u5927\u4F1A\u5458",desc:"\u5927\u4F1A\u5458\u4E2D\u5FC3\u5165\u53E3",kind:"action"},{id:"messages",label:"\u6D88\u606F",desc:"\u672A\u8BFB\u6570\u63D0\u9192\u4E0E\u5206\u7C7B\u76F4\u8FBE",kind:"action"},{id:"dynamics",label:"\u52A8\u6001",desc:"\u5173\u6CE8 UP \u52A8\u6001\u56FE\u6587\u6D41",kind:"action"},{id:"favorites",label:"\u6536\u85CF",desc:"\u6536\u85CF\u5939\u5206\u7C7B\u4E0E\u89C6\u9891\u5217\u8868",kind:"action"},{id:"watchlater",label:"\u7A0D\u540E\u518D\u770B",desc:"\u5F85\u770B\u5217\u8868\u4E0E\u5FEB\u6377\u79FB\u9664",kind:"action"},{id:"history",label:"\u5386\u53F2",desc:"\u89C2\u770B\u5386\u53F2\u4E0E\u8FDB\u5EA6\u6761\u7B5B\u9009",kind:"action"},{id:"upload",label:"\u6295\u7A3F",desc:"\u521B\u4F5C\u4E2D\u5FC3\u4E0E\u6295\u7A3F\u5FEB\u6377\u5165\u53E3",kind:"action"},{id:"blank4",label:"\u5F39\u6027\u7A7A\u767D 4",desc:"\u6700\u53F3\u4FA7\u5F39\u6027\u5360\u4F4D\uFF08\u9ED8\u8BA4\u9690\u85CF\uFF09",kind:"blank"}],Jf=[{id:"www",label:"\u4E3B\u7AD9",desc:"\u9996\u9875\u3001\u89C6\u9891\u3001\u756A\u5267\u3001\u5206\u533A\u3001\u6392\u884C\u699C\u4E0E\u4E13\u680F"},{id:"t",label:"\u52A8\u6001\u9875",desc:"t.bilibili.com \u5173\u6CE8\u52A8\u6001\u6D41"},{id:"search",label:"\u641C\u7D22\u9875",desc:"search.bilibili.com \u641C\u7D22\u7ED3\u679C\u9875"},{id:"space",label:"\u4E2A\u4EBA\u7A7A\u95F4",desc:"space.bilibili.com UP \u4E3B\u4E0E\u4E2A\u4EBA\u4E3B\u9875"},{id:"message",label:"\u6D88\u606F\u4E2D\u5FC3",desc:"message.bilibili.com \u4E92\u52A8\u6D88\u606F\u4E0E\u79C1\u4FE1"}],ui=Zf.map(e=>e.id),Jo=new Set(ui),Xf=new Set(Jf.map(e=>e.id)),ka=new Set(["blank1","blank2","blank3","blank4"]),ve={enabled:!0,theme:"auto",transparentOnBanner:!0,globalFixed:!0,shadow:!0,height:54,paddingPercent:4,searchBarWidth:22,hideRightText:!1,hideFixedChannel:!0,openInNewTab:!1,personalizedSearch:!0,itemOrder:[...ui],hiddenItems:["blank1","blank4","game","mall","manga","download","vip"],enabledSites:["www","t","search","space","message"]};function Na(e,t){let n=new Set,i=new Set(t),o=[];if(Array.isArray(e))for(let r of e)typeof r=="string"&&i.has(r)&&!n.has(r)&&(n.add(r),o.push(r));for(let r of t)n.has(r)||o.push(r);return o}function Ca(e,t,n){if(!Array.isArray(e))return[...n];let i=new Set,o=[];for(let r of e)typeof r=="string"&&t.has(r)&&!i.has(r)&&(i.add(r),o.push(r));return o}function Oa(e){return Array.isArray(e.itemOrder)&&e.itemOrder.includes("blank4")}function Qf(e){if(Oa(e))return Na(e.itemOrder,ui);if(Array.isArray(e.itemOrder)||Array.isArray(e.leftOrder)||Array.isArray(e.rightOrder)){let n=(Array.isArray(e.itemOrder)?e.itemOrder:[...e.leftOrder||[],"search",...e.rightOrder||[]]).filter(o=>typeof o=="string"&&Jo.has(o)&&!ka.has(o)),i=n.indexOf("search");if(i>=0){let o=n.slice(0,i),r=n.slice(i+1);return Na(["blank1",...o,"blank2","search","blank3",...r,"blank4"],ui)}}return[...ui]}function eh(e){if(Oa(e))return Ca(e.hiddenItems,Jo,ve.hiddenItems);if(!Array.isArray(e.hiddenItems))return[...ve.hiddenItems];let t=e.hiddenItems.filter(n=>typeof n=="string"&&Jo.has(n)&&!ka.has(n));return e.showSearch===!1&&!t.includes("search")&&t.push("search"),[...new Set(["blank1","blank4",...t])]}function Gi(e={}){let t=Number(e.height),n=Number(e.paddingPercent),i=Number(e.searchBarWidth),o=e.theme==="light"||e.theme==="dark"?e.theme:"auto";return{enabled:typeof e.enabled=="boolean"?e.enabled:ve.enabled,theme:o,transparentOnBanner:typeof e.transparentOnBanner=="boolean"?e.transparentOnBanner:ve.transparentOnBanner,globalFixed:typeof e.globalFixed=="boolean"?e.globalFixed:ve.globalFixed,shadow:typeof e.shadow=="boolean"?e.shadow:ve.shadow,height:t>=48&&t<=64?t:ve.height,paddingPercent:Number.isFinite(n)&&n>=0&&n<=15?n:ve.paddingPercent,searchBarWidth:Number.isFinite(i)&&i>=10&&i<=45?i:ve.searchBarWidth,hideRightText:typeof e.hideRightText=="boolean"?e.hideRightText:ve.hideRightText,hideFixedChannel:typeof e.hideFixedChannel=="boolean"?e.hideFixedChannel:ve.hideFixedChannel,openInNewTab:typeof e.openInNewTab=="boolean"?e.openInNewTab:ve.openInNewTab,personalizedSearch:typeof e.personalizedSearch=="boolean"?e.personalizedSearch:ve.personalizedSearch,itemOrder:Qf(e),hiddenItems:eh(e),enabledSites:Ca(e.enabledSites,Xf,ve.enabledSites)}}function Sa(e,t){let n={},i=!1;function o(r,s){if(i||s!=="sync")return;let a={},l=!1;for(let p of Object.keys(ve))r[p]&&(a[p]=r[p].newValue??ve[p],l=!0);l&&(n?Object.assign(n,a):e(a))}return chrome.storage.onChanged.addListener(o),chrome.storage.sync.get(ve,r=>{if(i)return;let s=chrome.runtime.lastError,a=Gi({...ve,...r,...n});n=null,s?t?.():e(a)}),()=>{i=!0,chrome.runtime?.id&&chrome.storage.onChanged.removeListener(o)}}var Xo="bewly-header-v3-host",th="bewly-header-v3-sentinel",Qo=chrome.runtime.getManifest().version;function Da(e){if(e==="dark")return!0;if(e==="light")return!1;let t=document.documentElement;return t?.classList?.contains("dark")||t?.classList?.contains("bili_dark")||t?.getAttribute("data-dark")==="true"||t?.getAttribute("data-theme")==="dark"||document.body?.classList?.contains("dark")?!0:!!window.matchMedia?.("(prefers-color-scheme: dark)").matches}function nh(){if(document.fullscreenElement)return!0;let e=document.documentElement,t=document.body;return!!(e?.classList?.contains("player-full-win")||t?.classList?.contains("player-full-win")||t?.classList?.contains("webscreen-fix")||t?.classList?.contains("bpx-state-web-fullscreen"))}function ih(){let e=wa();if(!e.supported)return{version:Qo,dispose(){}};let t=rt({site:e,settings:Gi(ve),hasBanner:e.hasBannerImmediate,isDark:Da("auto"),isHiddenFullscreen:!1}),n=!1,i=!1,o=null,r=null,s=null,a=null,l=null,p=null;function u(){clearTimeout(l),l=null}function v(){if(u(),e.hasBannerImmediate){t.hasBanner=!0;return}if(!e.hasBannerCandidate){t.hasBanner=!1;return}let L=0,q=6,ne=()=>{if(!(n||!i)){if(Ea(document)){t.hasBanner=!0,l=null;return}L+=1,L<q?l=setTimeout(ne,250):(t.hasBanner=!1,l=null)}};ne()}function m(){t.isDark=Da(t.settings.theme)}function x(){t.isHiddenFullscreen=nh()}function b(){if(n||i)return;if(!document.body){document.addEventListener("DOMContentLoaded",b,{once:!0});return}document.getElementById(Xo)?.remove(),r=document.createElement("div"),r.id=Xo;let L=r.attachShadow({mode:"open"});if(typeof CSSStyleSheet=="function"&&Array.isArray(L.adoptedStyleSheets))try{let ne=new CSSStyleSheet;ne.replaceSync(Yi),L.adoptedStyleSheets=[ne]}catch{let ne=document.createElement("style");ne.textContent=Yi,L.append(ne)}else{let ne=document.createElement("style");ne.textContent=Yi,L.append(ne)}let q=document.createElement("div");L.append(q),document.body.insertAdjacentElement("beforeend",r),o=Vs(_a,{state:t}),o.mount(q),i=!0,e.isVideo&&(p=As()),m(),x(),v(),s=window.matchMedia?.("(prefers-color-scheme: dark)"),s?.addEventListener?.("change",m),document.addEventListener("fullscreenchange",x),typeof MutationObserver=="function"&&document.documentElement&&(a=new MutationObserver(()=>{m(),x()}),a.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-dark","data-theme"]}),e.isVideo&&document.body&&a.observe(document.body,{attributes:!0,attributeFilter:["class"]}))}function N(){p?.(),p=null,u(),document.removeEventListener("DOMContentLoaded",b),document.removeEventListener("fullscreenchange",x),s?.removeEventListener?.("change",m),s=null,a?.disconnect(),a=null,o&&(o.unmount(),o=null),r?.remove(),r=null,i=!1}function P(L){if(n)return;let q=Gi({...t.settings,...L});Object.assign(t.settings,q),xa(e,t.settings)?(m(),b()):N()}let K=Sa(P,()=>{console.warn("BewlyHeader \u65E0\u6CD5\u8BFB\u53D6\u8BBE\u7F6E\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u503C\u3002"),P(ve)});return{version:Qo,dispose(){n=!0,K(),N()}}}var Ta=window.__BILI_HF_CONTENT__;if(Ta?.version!==Qo){Ta?.dispose?.(),document.getElementById?.(Xo)?.remove(),document.getElementById?.(th)?.remove();for(let e of["hide-promo","hide-download","hide-right-text","hide-fixed-channel","motion"])document.documentElement?.removeAttribute("data-bili-hf-"+e);window.__BILI_HF_CONTENT__=ih()}})();
