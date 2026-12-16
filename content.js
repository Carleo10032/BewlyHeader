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
**/function At(e){let t=Object.create(null);for(let n of e.split(","))t[n]=1;return n=>n in t}var J={},kt=[],Ct=()=>{},ci=()=>!1,Mt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Gt=e=>e.startsWith("onUpdate:"),Ee=Object.assign,ui=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},fs=Object.prototype.hasOwnProperty,q=(e,t)=>fs.call(e,t),z=Array.isArray,Ot=e=>Dn(e)==="[object Map]",Sn=e=>Dn(e)==="[object Set]";var Q=e=>typeof e=="function",oe=e=>typeof e=="string",Re=e=>typeof e=="symbol",te=e=>e!==null&&typeof e=="object",di=e=>(te(e)||Q(e))&&Q(e.then)&&Q(e.catch),uo=Object.prototype.toString,Dn=e=>uo.call(e),fi=e=>Dn(e).slice(8,-1),Tn=e=>Dn(e)==="[object Object]",Vn=e=>oe(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Rt=At(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");var An=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},hs=/-\w/g,Se=An(e=>e.replace(hs,t=>t.slice(1).toUpperCase())),ps=/\B([A-Z])/g,rt=An(e=>e.replace(ps,"-$1").toLowerCase()),Yt=An(e=>e.charAt(0).toUpperCase()+e.slice(1)),Zt=An(e=>e?`on${Yt(e)}`:""),vt=(e,t)=>!Object.is(e,t),Pt=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Mn=(e,t,n,i=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:i,value:n})},Jt=e=>{let t=parseFloat(e);return isNaN(t)?e:t};var co,Xt=()=>co||(co=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function De(e){if(z(e)){let t={};for(let n=0;n<e.length;n++){let i=e[n],o=oe(i)?vs(i):De(i);if(o)for(let r in o)t[r]=o[r]}return t}else if(oe(e)||te(e))return e}var ms=/;(?![^(]*\))/g,bs=/:([^]+)/,gs=/\/\*[^]*?\*\//g;function vs(e){let t={};return e.replace(gs,"").split(ms).forEach(n=>{if(n){let i=n.split(bs);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function W(e){let t="";if(oe(e))t=e;else if(z(e))for(let n=0;n<e.length;n++){let i=W(e[n]);i&&(t+=i+" ")}else if(te(e))for(let n in e)e[n]&&(t+=n+" ");return t.trim()}var fo="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",ho=At(fo),ys=At(fo+",async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function Rn(e){return!!e||e===""}var po=e=>!!(e&&e.__v_isRef===!0),F=e=>oe(e)?e:e==null?"":z(e)||te(e)&&(e.toString===uo||!Q(e.toString))?po(e)?F(e.value):JSON.stringify(e,mo,2):String(e),mo=(e,t)=>po(t)?mo(e,t.value):Ot(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[i,o],r)=>(n[li(i,r)+" =>"]=o,n),{})}:Sn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>li(n))}:Re(t)?li(t):te(t)&&!z(t)&&!Tn(t)?String(t):t,li=(e,t="")=>{var n;return Re(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var Ne,nn=class{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Ne,!t&&Ne&&(this.index=(Ne.scopes||(Ne.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){let n=Ne;try{return Ne=this,t()}finally{Ne=n}}}on(){++this._on===1&&(this.prevScope=Ne,Ne=this)}off(){this._on>0&&--this._on===0&&(Ne=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,i=this.scopes.length;n<i;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){let o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}};var ee;var hi=new WeakSet,on=class{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ne&&Ne.active&&Ne.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,hi.has(this)&&(hi.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||yo(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,bo(this),_o(this);let t=ee,n=Pe;ee=this,Pe=!0;try{return this.fn()}finally{wo(this),ee=t,Pe=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Ci(t);this.deps=this.depsTail=void 0,bo(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?hi.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){bi(this)&&this.run()}get dirty(){return bi(this)}},vo=0,en,tn;function yo(e,t=!1){if(e.flags|=8,t){e.next=tn,tn=e;return}e.next=en,en=e}function Ni(){vo++}function ki(){if(--vo>0)return;if(tn){let t=tn;for(tn=void 0;t;){let n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;en;){let t=en;for(en=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){e||(e=i)}t=n}}if(e)throw e}function _o(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function wo(e){let t,n=e.depsTail,i=n;for(;i;){let o=i.prevDep;i.version===-1?(i===n&&(n=o),Ci(i),_s(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=o}e.deps=t,e.depsTail=n}function bi(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(xo(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function xo(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===rn)||(e.globalVersion=rn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!bi(e))))return;e.flags|=2;let t=e.dep,n=ee,i=Pe;ee=e,Pe=!0;try{_o(e);let o=e.fn(e._value);(t.version===0||vt(o,e._value))&&(e.flags|=128,e._value=o,t.version++)}catch(o){throw t.version++,o}finally{ee=n,Pe=i,wo(e),e.flags&=-3}}function Ci(e,t=!1){let{dep:n,prevSub:i,nextSub:o}=e;if(i&&(i.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=i,e.nextSub=void 0),n.subs===e&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)Ci(r,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function _s(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Pe=!0,Eo=[];function yt(){Eo.push(Pe),Pe=!1}function _t(){let e=Eo.pop();Pe=e===void 0?!0:e}function bo(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let n=ee;ee=void 0;try{t()}finally{ee=n}}}var rn=0,gi=class{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},sn=class{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!ee||!Pe||ee===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ee)n=this.activeLink=new gi(ee,this),ee.deps?(n.prevDep=ee.depsTail,ee.depsTail.nextDep=n,ee.depsTail=n):ee.deps=ee.depsTail=n,No(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=ee.depsTail,n.nextDep=void 0,ee.depsTail.nextDep=n,ee.depsTail=n,ee.deps===n&&(ee.deps=i)}return n}trigger(t){this.version++,rn++,this.notify(t)}notify(t){Ni();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ki()}}};function No(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)No(i)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var vi=new WeakMap,Dt=Symbol(""),yi=Symbol(""),an=Symbol("");function fe(e,t,n){if(Pe&&ee){let i=vi.get(e);i||vi.set(e,i=new Map);let o=i.get(n);o||(i.set(n,o=new sn),o.map=i,o.key=n),o.track()}}function Ge(e,t,n,i,o,r){let s=vi.get(e);if(!s){rn++;return}let a=u=>{u&&u.trigger()};if(Ni(),t==="clear")s.forEach(a);else{let u=z(e),g=u&&Vn(n);if(u&&n==="length"){let p=Number(i);s.forEach((l,C)=>{(C==="length"||C===an||!Re(C)&&C>=p)&&a(l)})}else switch((n!==void 0||s.has(void 0))&&a(s.get(n)),g&&a(s.get(an)),t){case"add":u?g&&a(s.get("length")):(a(s.get(Dt)),Ot(e)&&a(s.get(yi)));break;case"delete":u||(a(s.get(Dt)),Ot(e)&&a(s.get(yi)));break;case"set":Ot(e)&&a(s.get(Dt));break}}ki()}function It(e){let t=K(e);return t===e?t:(fe(t,"iterate",an),Ie(e)?t:t.map(le))}function cn(e){return fe(e=K(e),"iterate",an),e}var ws={__proto__:null,[Symbol.iterator](){return pi(this,Symbol.iterator,le)},concat(...e){return It(this).concat(...e.map(t=>z(t)?It(t):t))},entries(){return pi(this,"entries",e=>(e[1]=le(e[1]),e))},every(e,t){return st(this,"every",e,t,void 0,arguments)},filter(e,t){return st(this,"filter",e,t,n=>n.map(le),arguments)},find(e,t){return st(this,"find",e,t,le,arguments)},findIndex(e,t){return st(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return st(this,"findLast",e,t,le,arguments)},findLastIndex(e,t){return st(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return st(this,"forEach",e,t,void 0,arguments)},includes(...e){return mi(this,"includes",e)},indexOf(...e){return mi(this,"indexOf",e)},join(e){return It(this).join(e)},lastIndexOf(...e){return mi(this,"lastIndexOf",e)},map(e,t){return st(this,"map",e,t,void 0,arguments)},pop(){return Qt(this,"pop")},push(...e){return Qt(this,"push",e)},reduce(e,...t){return go(this,"reduce",e,t)},reduceRight(e,...t){return go(this,"reduceRight",e,t)},shift(){return Qt(this,"shift")},some(e,t){return st(this,"some",e,t,void 0,arguments)},splice(...e){return Qt(this,"splice",e)},toReversed(){return It(this).toReversed()},toSorted(e){return It(this).toSorted(e)},toSpliced(...e){return It(this).toSpliced(...e)},unshift(...e){return Qt(this,"unshift",e)},values(){return pi(this,"values",le)}};function pi(e,t,n){let i=cn(e),o=i[t]();return i!==e&&!Ie(e)&&(o._next=o.next,o.next=()=>{let r=o._next();return r.done||(r.value=n(r.value)),r}),o}var xs=Array.prototype;function st(e,t,n,i,o,r){let s=cn(e),a=s!==e&&!Ie(e),u=s[t];if(u!==xs[t]){let l=u.apply(e,r);return a?le(l):l}let g=n;s!==e&&(a?g=function(l,C){return n.call(this,le(l),C,e)}:n.length>2&&(g=function(l,C){return n.call(this,l,C,e)}));let p=u.call(s,g,i);return a&&o?o(p):p}function go(e,t,n,i){let o=cn(e),r=n;return o!==e&&(Ie(e)?n.length>3&&(r=function(s,a,u){return n.call(this,s,a,u,e)}):r=function(s,a,u){return n.call(this,s,le(a),u,e)}),o[t](r,...i)}function mi(e,t,n){let i=K(e);fe(i,"iterate",an);let o=i[t](...n);return(o===-1||o===!1)&&dn(n[0])?(n[0]=K(n[0]),i[t](...n)):o}function Qt(e,t,n=[]){yt(),Ni();let i=K(e)[t].apply(e,n);return ki(),_t(),i}var Es=At("__proto__,__v_isRef,__isVue"),ko=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Re));function Ns(e){Re(e)||(e=String(e));let t=K(this);return fe(t,"has",e),t.hasOwnProperty(e)}var Ln=class{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,i){if(n==="__v_skip")return t.__v_skip;let o=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!o;if(n==="__v_isReadonly")return o;if(n==="__v_isShallow")return r;if(n==="__v_raw")return i===(o?r?Ms:So:r?Oo:Co).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;let s=z(t);if(!o){let u;if(s&&(u=ws[n]))return u;if(n==="hasOwnProperty")return Ns}let a=Reflect.get(t,n,me(t)?t:i);if((Re(n)?ko.has(n):Es(n))||(o||fe(t,"get",n),r))return a;if(me(a)){let u=s&&Vn(n)?a:a.value;return o&&te(u)?$n(u):u}return te(a)?o?$n(a):Le(a):a}},Fn=class extends Ln{constructor(t=!1){super(!1,t)}set(t,n,i,o){let r=t[n];if(!this._isShallow){let u=Ye(r);if(!Ie(i)&&!Ye(i)&&(r=K(r),i=K(i)),!z(t)&&me(r)&&!me(i))return u||(r.value=i),!0}let s=z(t)&&Vn(n)?Number(n)<t.length:q(t,n),a=Reflect.set(t,n,i,me(t)?t:o);return t===K(o)&&(s?vt(i,r)&&Ge(t,"set",n,i,r):Ge(t,"add",n,i)),a}deleteProperty(t,n){let i=q(t,n),o=t[n],r=Reflect.deleteProperty(t,n);return r&&i&&Ge(t,"delete",n,void 0,o),r}has(t,n){let i=Reflect.has(t,n);return(!Re(n)||!ko.has(n))&&fe(t,"has",n),i}ownKeys(t){return fe(t,"iterate",z(t)?"length":Dt),Reflect.ownKeys(t)}},_i=class extends Ln{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}},ks=new Fn,Cs=new _i,Os=new Fn(!0);var wi=e=>e,Pn=e=>Reflect.getPrototypeOf(e);function Ss(e,t,n){return function(...i){let o=this.__v_raw,r=K(o),s=Ot(r),a=e==="entries"||e===Symbol.iterator&&s,u=e==="keys"&&s,g=o[e](...i),p=n?wi:t?ln:le;return!t&&fe(r,"iterate",u?yi:Dt),{next(){let{value:l,done:C}=g.next();return C?{value:l,done:C}:{value:a?[p(l[0]),p(l[1])]:p(l),done:C}},[Symbol.iterator](){return this}}}}function In(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Ds(e,t){let n={get(o){let r=this.__v_raw,s=K(r),a=K(o);e||(vt(o,a)&&fe(s,"get",o),fe(s,"get",a));let{has:u}=Pn(s),g=t?wi:e?ln:le;if(u.call(s,o))return g(r.get(o));if(u.call(s,a))return g(r.get(a));r!==s&&r.get(o)},get size(){let o=this.__v_raw;return!e&&fe(K(o),"iterate",Dt),o.size},has(o){let r=this.__v_raw,s=K(r),a=K(o);return e||(vt(o,a)&&fe(s,"has",o),fe(s,"has",a)),o===a?r.has(o):r.has(o)||r.has(a)},forEach(o,r){let s=this,a=s.__v_raw,u=K(a),g=t?wi:e?ln:le;return!e&&fe(u,"iterate",Dt),a.forEach((p,l)=>o.call(r,g(p),g(l),s))}};return Ee(n,e?{add:In("add"),set:In("set"),delete:In("delete"),clear:In("clear")}:{add(o){!t&&!Ie(o)&&!Ye(o)&&(o=K(o));let r=K(this);return Pn(r).has.call(r,o)||(r.add(o),Ge(r,"add",o,o)),this},set(o,r){!t&&!Ie(r)&&!Ye(r)&&(r=K(r));let s=K(this),{has:a,get:u}=Pn(s),g=a.call(s,o);g||(o=K(o),g=a.call(s,o));let p=u.call(s,o);return s.set(o,r),g?vt(r,p)&&Ge(s,"set",o,r,p):Ge(s,"add",o,r),this},delete(o){let r=K(this),{has:s,get:a}=Pn(r),u=s.call(r,o);u||(o=K(o),u=s.call(r,o));let g=a?a.call(r,o):void 0,p=r.delete(o);return u&&Ge(r,"delete",o,void 0,g),p},clear(){let o=K(this),r=o.size!==0,s=void 0,a=o.clear();return r&&Ge(o,"clear",void 0,void 0,s),a}}),["keys","values","entries",Symbol.iterator].forEach(o=>{n[o]=Ss(o,e,t)}),n}function Oi(e,t){let n=Ds(e,t);return(i,o,r)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?i:Reflect.get(q(n,o)&&o in i?n:i,o,r)}var Ts={get:Oi(!1,!1)},Vs={get:Oi(!1,!0)},As={get:Oi(!0,!1)};var Co=new WeakMap,Oo=new WeakMap,So=new WeakMap,Ms=new WeakMap;function Rs(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Ps(e){return e.__v_skip||!Object.isExtensible(e)?0:Rs(fi(e))}function Le(e){return Ye(e)?e:Di(e,!1,ks,Ts,Co)}function Si(e){return Di(e,!1,Os,Vs,Oo)}function $n(e){return Di(e,!0,Cs,As,So)}function Di(e,t,n,i,o){if(!te(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;let r=Ps(e);if(r===0)return e;let s=o.get(e);if(s)return s;let a=new Proxy(e,r===2?i:n);return o.set(e,a),a}function un(e){return Ye(e)?un(e.__v_raw):!!(e&&e.__v_isReactive)}function Ye(e){return!!(e&&e.__v_isReadonly)}function Ie(e){return!!(e&&e.__v_isShallow)}function dn(e){return e?!!e.__v_raw:!1}function K(e){let t=e&&e.__v_raw;return t?K(t):e}function Ti(e){return!q(e,"__v_skip")&&Object.isExtensible(e)&&Mn(e,"__v_skip",!0),e}var le=e=>te(e)?Le(e):e,ln=e=>te(e)?$n(e):e;function me(e){return e?e.__v_isRef===!0:!1}function U(e){return Is(e,!1)}function Is(e,t){return me(e)?e:new xi(e,t)}var xi=class{constructor(t,n){this.dep=new sn,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:K(t),this._value=n?t:le(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){let n=this._rawValue,i=this.__v_isShallow||Ie(t)||Ye(t);t=i?t:K(t),vt(t,n)&&(this._rawValue=t,this._value=i?t:le(t),this.dep.trigger())}};function ie(e){return me(e)?e.value:e}var Ls={get:(e,t,n)=>t==="__v_raw"?e:ie(Reflect.get(e,t,n)),set:(e,t,n,i)=>{let o=e[t];return me(o)&&!me(n)?(o.value=n,!0):Reflect.set(e,t,n,i)}};function Hn(e){return un(e)?e:new Proxy(e,Ls)}var Ei=class{constructor(t,n,i){this.fn=t,this.setter=n,this._value=void 0,this.dep=new sn(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=rn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&ee!==this)return yo(this,!0),!0}get value(){let t=this.dep.track();return xo(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}};function Do(e,t,n=!1){let i,o;return Q(e)?i=e:(i=e.get,o=e.set),new Ei(i,o,n)}function St(e,t=1/0,n){if(t<=0||!te(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,me(e))St(e.value,t,n);else if(z(e))for(let i=0;i<e.length;i++)St(e[i],t,n);else if(Sn(e)||Ot(e))e.forEach(i=>{St(i,t,n)});else if(Tn(e)){for(let i in e)St(e[i],t,n);for(let i of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,i)&&St(e[i],t,n)}return e}/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function _n(e,t,n,i){try{return i?e(...i):e()}catch(o){Kn(o,t,n)}}function at(e,t,n,i){if(Q(e)){let o=_n(e,t,n,i);return o&&di(o)&&o.catch(r=>{Kn(r,t,n)}),o}if(z(e)){let o=[];for(let r=0;r<e.length;r++)o.push(at(e[r],t,n,i));return o}}function Kn(e,t,n,i=!0){let o=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||J;if(t){let a=t.parent,u=t.proxy,g=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){let p=a.ec;if(p){for(let l=0;l<p.length;l++)if(p[l](e,u,g)===!1)return}a=a.parent}if(r){yt(),_n(r,null,10,[e,u,g]),_t();return}}zs(e,n,o,i,s)}function zs(e,t,n,i=!0,o=!1){if(o)throw e;console.error(e)}var be=[],Je=-1,Ft=[],wt=null,Lt=0,Ho=Promise.resolve(),zn=null;function Bt(e){let t=zn||Ho;return e?t.then(this?e.bind(this):e):t}function Us(e){let t=Je+1,n=be.length;for(;t<n;){let i=t+n>>>1,o=be[i],r=vn(o);r<e||r===e&&o.flags&2?t=i+1:n=i}return t}function Bo(e){if(!(e.flags&1)){let t=vn(e),n=be[be.length-1];!n||!(e.flags&2)&&t>=vn(n)?be.push(e):be.splice(Us(t),0,e),e.flags|=1,zo()}}function zo(){zn||(zn=Ho.then(qo))}function Uo(e){z(e)?Ft.push(...e):wt&&e.id===-1?wt.splice(Lt+1,0,e):e.flags&1||(Ft.push(e),e.flags|=1),zo()}function To(e,t,n=Je+1){for(;n<be.length;n++){let i=be[n];if(i&&i.flags&2){if(e&&i.id!==e.uid)continue;be.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function jo(e){if(Ft.length){let t=[...new Set(Ft)].sort((n,i)=>vn(n)-vn(i));if(Ft.length=0,wt){wt.push(...t);return}for(wt=t,Lt=0;Lt<wt.length;Lt++){let n=wt[Lt];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}wt=null,Lt=0}}var vn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function qo(e){let t=Ct;try{for(Je=0;Je<be.length;Je++){let n=be[Je];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),_n(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;Je<be.length;Je++){let n=be[Je];n&&(n.flags&=-2)}Je=-1,be.length=0,jo(e),zn=null,(be.length||Ft.length)&&qo(e)}}var Fe=null,Ko=null;function Un(e){let t=Fe;return Fe=e,Ko=e&&e.type.__scopeId||null,t}function js(e,t=Fe,n){if(!t||e._n)return e;let i=(...o)=>{i._d&&Po(-1);let r=Un(t),s;try{s=e(...o)}finally{Un(r),i._d&&Po(1)}return s};return i._n=!0,i._c=!0,i._d=!0,i}function Wn(e,t){if(Fe===null)return e;let n=Qn(Fe),i=e.dirs||(e.dirs=[]);for(let o=0;o<t.length;o++){let[r,s,a,u=J]=t[o];r&&(Q(r)&&(r={mounted:r,updated:r}),r.deep&&St(s),i.push({dir:r,instance:n,value:s,oldValue:void 0,arg:a,modifiers:u}))}return e}function Tt(e,t,n,i){let o=e.dirs,r=t&&t.dirs;for(let s=0;s<o.length;s++){let a=o[s];r&&(a.oldValue=r[s].value);let u=a.dir[i];u&&(yt(),at(u,n,8,[e.el,a,e,t]),_t())}}var qs=Symbol("_vte"),Ks=e=>e.__isTeleport;var Ws=Symbol("_leaveCb"),Td=Symbol("_enterCb");function Gn(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Gn(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function Gs(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}var jn=new WeakMap;function hn(e,t,n,i,o=!1){if(z(e)){e.forEach((D,G)=>hn(D,t&&(z(t)?t[G]:t),n,i,o));return}if(pn(i)&&!o){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&hn(e,t,n,i.component.subTree);return}let r=i.shapeFlag&4?Qn(i.component):i.el,s=o?null:r,{i:a,r:u}=e,g=t&&t.r,p=a.refs===J?a.refs={}:a.refs,l=a.setupState,C=K(l),A=l===J?ci:D=>q(C,D),$=D=>!0;if(g!=null&&g!==u){if(Vo(t),oe(g))p[g]=null,A(g)&&(l[g]=null);else if(me(g)){$(g)&&(g.value=null);let D=t;D.k&&(p[D.k]=null)}}if(Q(u))_n(u,a,12,[s,p]);else{let D=oe(u),G=me(u);if(D||G){let S=()=>{if(e.f){let B=D?A(u)?l[u]:p[u]:$(u)||!e.k?u.value:p[e.k];if(o)z(B)&&ui(B,r);else if(z(B))B.includes(r)||B.push(r);else if(D)p[u]=[r],A(u)&&(l[u]=p[u]);else{let P=[r];$(u)&&(u.value=P),e.k&&(p[e.k]=P)}}else D?(p[u]=s,A(u)&&(l[u]=s)):G&&($(u)&&(u.value=s),e.k&&(p[e.k]=s))};if(s){let B=()=>{S(),jn.delete(e)};B.id=-1,jn.set(e,B),Te(B,n)}else Vo(e),S()}}}function Vo(e){let t=jn.get(e);t&&(t.flags|=8,jn.delete(e))}var Vd=Xt().requestIdleCallback||(e=>setTimeout(e,1)),Ad=Xt().cancelIdleCallback||(e=>clearTimeout(e));var pn=e=>!!e.type.__asyncLoader;var Ys=e=>e.type.__isKeepAlive;function Zs(e,t,n=Ht,i=!1){if(n){let o=n[e]||(n[e]=[]),r=t.__weh||(t.__weh=(...s)=>{yt();let a=Bi(n),u=at(t,n,e,s);return a(),_t(),u});return i?o.unshift(r):o.push(r),r}}var lt=e=>(t,n=Ht)=>{(!zi||e==="sp")&&Zs(e,(...i)=>t(...i),n)},Md=lt("bm"),wn=lt("m"),Js=lt("bu"),Xs=lt("u"),Yn=lt("bum"),Qs=lt("um"),Rd=lt("sp"),Pd=lt("rtg"),Id=lt("rtc");var ea=Symbol.for("v-ndc");function ce(e,t,n,i){let o,r=n&&n[i],s=z(e);if(s||oe(e)){let a=s&&un(e),u=!1,g=!1;a&&(u=!Ie(e),g=Ye(e),e=cn(e)),o=new Array(e.length);for(let p=0,l=e.length;p<l;p++)o[p]=t(u?g?ln(le(e[p])):le(e[p]):e[p],p,void 0,r&&r[p])}else if(typeof e=="number"){o=new Array(e);for(let a=0;a<e;a++)o[a]=t(a+1,a,void 0,r&&r[a])}else if(te(e))if(e[Symbol.iterator])o=Array.from(e,(a,u)=>t(a,u,void 0,r&&r[u]));else{let a=Object.keys(e);o=new Array(a.length);for(let u=0,g=a.length;u<g;u++){let p=a[u];o[u]=t(e[p],p,u,r&&r[u])}}else o=[];return n&&(n[i]=o),o}var Pi=e=>e?lr(e)?Qn(e):Pi(e.parent):null,mn=Ee(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Pi(e.parent),$root:e=>Pi(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>e.type,$forceUpdate:e=>e.f||(e.f=()=>{Bo(e.update)}),$nextTick:e=>e.n||(e.n=Bt.bind(e.proxy)),$watch:e=>Ct});var Vi=(e,t)=>e!==J&&!e.__isScriptSetup&&q(e,t),ta={get({_:e},t){if(t==="__v_skip")return!0;let{ctx:n,setupState:i,data:o,props:r,accessCache:s,type:a,appContext:u}=e,g;if(t[0]!=="$"){let A=s[t];if(A!==void 0)switch(A){case 1:return i[t];case 2:return o[t];case 4:return n[t];case 3:return r[t]}else{if(Vi(i,t))return s[t]=1,i[t];if(o!==J&&q(o,t))return s[t]=2,o[t];if((g=e.propsOptions[0])&&q(g,t))return s[t]=3,r[t];if(n!==J&&q(n,t))return s[t]=4,n[t];s[t]=0}}let p=mn[t],l,C;if(p)return t==="$attrs"&&fe(e.attrs,"get",""),p(e);if((l=a.__cssModules)&&(l=l[t]))return l;if(n!==J&&q(n,t))return s[t]=4,n[t];if(C=u.config.globalProperties,q(C,t))return C[t]},set({_:e},t,n){let{data:i,setupState:o,ctx:r}=e;return Vi(o,t)?(o[t]=n,!0):i!==J&&q(i,t)?(i[t]=n,!0):q(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(r[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:i,appContext:o,propsOptions:r,type:s}},a){let u,g;return!!(n[a]||e!==J&&a[0]!=="$"&&q(e,a)||Vi(t,a)||(u=r[0])&&q(u,a)||q(i,a)||q(mn,a)||q(o.config.globalProperties,a)||(g=s.__cssModules)&&g[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:q(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Wo(){return{app:null,config:{isNativeTag:ci,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var na=0;function ia(e,t){return function(i,o=null){Q(i)||(i=Ee({},i)),o!=null&&!te(o)&&(o=null);let r=Wo(),s=new WeakSet,a=[],u=!1,g=r.app={_uid:na++,_component:i,_props:o,_container:null,_context:r,_instance:null,version:Ra,get config(){return r.config},set config(p){},use(p,...l){return s.has(p)||(p&&Q(p.install)?(s.add(p),p.install(g,...l)):Q(p)&&(s.add(p),p(g,...l))),g},mixin(p){return g},component(p,l){return l?(r.components[p]=l,g):r.components[p]},directive(p,l){return l?(r.directives[p]=l,g):r.directives[p]},mount(p,l,C){if(!u){let A=g._ceVNode||Y(i,o);return A.appContext=r,C===!0?C="svg":C===!1&&(C=void 0),l&&t?t(A,p):e(A,p,C),u=!0,g._container=p,p.__vue_app__=g,Qn(A.component)}},onUnmount(p){a.push(p)},unmount(){u&&(at(a,g._instance,16),e(null,g._container),delete g._container.__vue_app__)},provide(p,l){return r.provides[p]=l,g},runWithContext(p){let l=Ai;Ai=g;try{return p()}finally{Ai=l}}};return g}}var Ai=null;var Go={},Yo=()=>Object.create(Go),Zo=e=>Object.getPrototypeOf(e)===Go;function oa(e,t,n,i=!1){let o={},r=Yo();e.propsDefaults=Object.create(null),Jo(e,t,o,r);for(let s in e.propsOptions[0])s in o||(o[s]=void 0);n?e.props=i?o:Si(o):e.type.props?e.props=o:e.props=r,e.attrs=r}function ra(e,t,n,i){let{props:o,attrs:r,vnode:{patchFlag:s}}=e,a=K(o),[u]=e.propsOptions,g=!1;if((i||s>0)&&!(s&16)){if(s&8){let p=e.vnode.dynamicProps;for(let l=0;l<p.length;l++){let C=p[l];if(Zn(e.emitsOptions,C))continue;let A=t[C];if(u)if(q(r,C))A!==r[C]&&(r[C]=A,g=!0);else{let $=Se(C);o[$]=Ii(u,a,$,A,e,!1)}else A!==r[C]&&(r[C]=A,g=!0)}}}else{Jo(e,t,o,r)&&(g=!0);let p;for(let l in a)(!t||!q(t,l)&&((p=rt(l))===l||!q(t,p)))&&(u?n&&(n[l]!==void 0||n[p]!==void 0)&&(o[l]=Ii(u,a,l,void 0,e,!0)):delete o[l]);if(r!==a)for(let l in r)(!t||!q(t,l))&&(delete r[l],g=!0)}g&&Ge(e.attrs,"set","")}function Jo(e,t,n,i){let[o,r]=e.propsOptions,s=!1,a;if(t)for(let u in t){if(Rt(u))continue;let g=t[u],p;o&&q(o,p=Se(u))?!r||!r.includes(p)?n[p]=g:(a||(a={}))[p]=g:Zn(e.emitsOptions,u)||(!(u in i)||g!==i[u])&&(i[u]=g,s=!0)}if(r){let u=K(n),g=a||J;for(let p=0;p<r.length;p++){let l=r[p];n[l]=Ii(o,u,l,g[l],e,!q(g,l))}}return s}function Ii(e,t,n,i,o,r){let s=e[n];if(s!=null){let a=q(s,"default");if(a&&i===void 0){let u=s.default;if(s.type!==Function&&!s.skipFactory&&Q(u)){let{propsDefaults:g}=o;if(n in g)i=g[n];else{let p=Bi(o);i=g[n]=u.call(null,t),p()}}else i=u;o.ce&&o.ce._setProp(n,i)}s[0]&&(r&&!a?i=!1:s[1]&&(i===""||i===rt(n))&&(i=!0))}return i}function sa(e,t,n=!1){let i=t.propsCache,o=i.get(e);if(o)return o;let r=e.props,s={},a=[];if(!r&&!!1)return te(e)&&i.set(e,kt),kt;if(z(r))for(let p=0;p<r.length;p++){let l=Se(r[p]);Ao(l)&&(s[l]=J)}else if(r)for(let p in r){let l=Se(p);if(Ao(l)){let C=r[p],A=s[l]=z(C)||Q(C)?{type:C}:Ee({},C),$=A.type,D=!1,G=!0;if(z($))for(let S=0;S<$.length;++S){let B=$[S],P=Q(B)&&B.name;if(P==="Boolean"){D=!0;break}else P==="String"&&(G=!1)}else D=Q($)&&$.name==="Boolean";A[0]=D,A[1]=G,(D||q(A,"default"))&&a.push(l)}}let g=[s,a];return te(e)&&i.set(e,g),g}function Ao(e){return e[0]!=="$"&&!Rt(e)}var Fi=e=>e==="_"||e==="_ctx"||e==="$stable",$i=e=>z(e)?e.map(Xe):[Xe(e)],aa=(e,t,n)=>{if(t._n)return t;let i=js((...o)=>$i(t(...o)),n);return i._c=!1,i},Xo=(e,t,n)=>{let i=e._ctx;for(let o in e){if(Fi(o))continue;let r=e[o];if(Q(r))t[o]=aa(o,r,i);else if(r!=null){let s=$i(r);t[o]=()=>s}}},Qo=(e,t)=>{let n=$i(t);e.slots.default=()=>n},er=(e,t,n)=>{for(let i in t)(n||!Fi(i))&&(e[i]=t[i])},la=(e,t,n)=>{let i=e.slots=Yo();if(e.vnode.shapeFlag&32){let o=t._;o?(er(i,t,n),n&&Mn(i,"_",o,!0)):Xo(t,i)}else t&&Qo(e,t)},ca=(e,t,n)=>{let{vnode:i,slots:o}=e,r=!0,s=J;if(i.shapeFlag&32){let a=t._;a?n&&a===1?r=!1:er(o,t,n):(r=!t.$stable,Xo(t,o)),s=t}else t&&(Qo(e,t),s={default:1});if(r)for(let a in o)!Fi(a)&&s[a]==null&&delete o[a]};function ua(){let e=[]}var Te=wa;function tr(e){return da(e)}function da(e,t){ua();let n=Xt();n.__VUE__=!0;let{insert:i,remove:o,patchProp:r,createElement:s,createText:a,createComment:u,setText:g,setElementText:p,parentNode:l,nextSibling:C,setScopeId:A=Ct,insertStaticContent:$}=e,D=(c,h,d,y=null,m=null,_=null,w=void 0,E=null,k=!!h.dynamicChildren)=>{if(c===h)return;c&&!fn(c,h)&&(y=ot(c),_e(c,m,_,!0),c=null),h.patchFlag===-2&&(k=!1,h.dynamicChildren=null);let{type:x,ref:L,shapeFlag:O}=h;switch(x){case Jn:G(c,h,d,y);break;case Et:S(c,h,d,y);break;case bn:c==null&&B(h,d,y,w);break;case I:ht(c,h,d,y,m,_,w,E,k);break;default:O&1?ve(c,h,d,y,m,_,w,E,k):O&6?Ce(c,h,d,y,m,_,w,E,k):(O&64||O&128)&&x.process(c,h,d,y,m,_,w,E,k,N)}L!=null&&m?hn(L,c&&c.ref,_,h||c,!h):L==null&&c&&c.ref!=null&&hn(c.ref,null,_,c,!0)},G=(c,h,d,y)=>{if(c==null)i(h.el=a(h.children),d,y);else{let m=h.el=c.el;h.children!==c.children&&g(m,h.children)}},S=(c,h,d,y)=>{c==null?i(h.el=u(h.children||""),d,y):h.el=c.el},B=(c,h,d,y)=>{[c.el,c.anchor]=$(c.children,h,d,y,c.el,c.anchor)},P=(c,h,d,y)=>{if(h.children!==c.children){let m=C(c.anchor);ne(c),[h.el,h.anchor]=$(h.children,d,m,y)}else h.el=c.el,h.anchor=c.anchor},Ve=({el:c,anchor:h},d,y)=>{let m;for(;c&&c!==h;)m=C(c),i(c,d,y),c=m;i(h,d,y)},ne=({el:c,anchor:h})=>{let d;for(;c&&c!==h;)d=C(c),o(c),c=d;o(h)},ve=(c,h,d,y,m,_,w,E,k)=>{h.type==="svg"?w="svg":h.type==="math"&&(w="mathml"),c==null?ft(h,d,y,m,_,w,E,k):et(c,h,m,_,w,E,k)},ft=(c,h,d,y,m,_,w,E)=>{let k,x,{props:L,shapeFlag:O,transition:M,dirs:H}=c;if(k=c.el=s(c.type,_,L&&L.is,L),O&8?p(k,c.children):O&16&&de(c.children,k,null,y,m,Mi(c,_),w,E),H&&Tt(c,null,y,"created"),Ue(k,c,c.scopeId,w,y),L){for(let X in L)X!=="value"&&!Rt(X)&&r(k,X,null,L[X],_,y);"value"in L&&r(k,"value",null,L.value,_),(x=L.onVnodeBeforeMount)&&Ze(x,y,c)}H&&Tt(c,null,y,"beforeMount");let j=fa(m,M);j&&M.beforeEnter(k),i(k,h,d),((x=L&&L.onVnodeMounted)||j||H)&&Te(()=>{x&&Ze(x,y,c),j&&M.enter(k),H&&Tt(c,null,y,"mounted")},m)},Ue=(c,h,d,y,m)=>{if(d&&A(c,d),y)for(let _=0;_<y.length;_++)A(c,y[_]);if(m){let _=m.subTree;if(h===_||or(_.type)&&(_.ssContent===h||_.ssFallback===h)){let w=m.vnode;Ue(c,w,w.scopeId,w.slotScopeIds,m.parent)}}},de=(c,h,d,y,m,_,w,E,k=0)=>{for(let x=k;x<c.length;x++){let L=c[x]=E?xt(c[x]):Xe(c[x]);D(null,L,h,d,y,m,_,w,E)}},et=(c,h,d,y,m,_,w)=>{let E=h.el=c.el,{patchFlag:k,dynamicChildren:x,dirs:L}=h;k|=c.patchFlag&16;let O=c.props||J,M=h.props||J,H;if(d&&Vt(d,!1),(H=M.onVnodeBeforeUpdate)&&Ze(H,d,h,c),L&&Tt(h,c,d,"beforeUpdate"),d&&Vt(d,!0),(O.innerHTML&&M.innerHTML==null||O.textContent&&M.textContent==null)&&p(E,""),x?je(c.dynamicChildren,x,E,d,y,Mi(h,m),_):w||Oe(c,h,E,null,d,y,Mi(h,m),_,!1),k>0){if(k&16)tt(E,O,M,d,m);else if(k&2&&O.class!==M.class&&r(E,"class",null,M.class,m),k&4&&r(E,"style",O.style,M.style,m),k&8){let j=h.dynamicProps;for(let X=0;X<j.length;X++){let Z=j[X],ge=O[Z],he=M[Z];(he!==ge||Z==="value")&&r(E,Z,ge,he,m,d)}}k&1&&c.children!==h.children&&p(E,h.children)}else!w&&x==null&&tt(E,O,M,d,m);((H=M.onVnodeUpdated)||L)&&Te(()=>{H&&Ze(H,d,h,c),L&&Tt(h,c,d,"updated")},y)},je=(c,h,d,y,m,_,w)=>{for(let E=0;E<h.length;E++){let k=c[E],x=h[E],L=k.el&&(k.type===I||!fn(k,x)||k.shapeFlag&198)?l(k.el):d;D(k,x,L,null,y,m,_,w,!0)}},tt=(c,h,d,y,m)=>{if(h!==d){if(h!==J)for(let _ in h)!Rt(_)&&!(_ in d)&&r(c,_,h[_],null,m,y);for(let _ in d){if(Rt(_))continue;let w=d[_],E=h[_];w!==E&&_!=="value"&&r(c,_,E,w,m,y)}"value"in d&&r(c,"value",h.value,d.value,m)}},ht=(c,h,d,y,m,_,w,E,k)=>{let x=h.el=c?c.el:a(""),L=h.anchor=c?c.anchor:a(""),{patchFlag:O,dynamicChildren:M,slotScopeIds:H}=h;H&&(E=E?E.concat(H):H),c==null?(i(x,d,y),i(L,d,y),de(h.children||[],d,L,m,_,w,E,k)):O>0&&O&64&&M&&c.dynamicChildren?(je(c.dynamicChildren,M,d,m,_,w,E),(h.key!=null||m&&h===m.subTree)&&nr(c,h,!0)):Oe(c,h,d,L,m,_,w,E,k)},Ce=(c,h,d,y,m,_,w,E,k)=>{h.slotScopeIds=E,c==null?h.shapeFlag&512?m.ctx.activate(h,d,y,w,k):pt(h,d,y,m,_,w,k):mt(c,h,k)},pt=(c,h,d,y,m,_,w)=>{let E=c.component=Sa(c,y,m);if(Ys(c)&&(E.ctx.renderer=N),Da(E,!1,w),E.asyncDep){if(m&&m.registerDep(E,Ae,w),!c.el){let k=E.subTree=Y(Et);S(null,k,h,d),c.placeholder=k.el}}else Ae(E,c,h,d,m,_,w)},mt=(c,h,d)=>{let y=h.component=c.component;if(ya(c,h,d))if(y.asyncDep&&!y.asyncResolved){ye(y,h,d);return}else y.next=h,y.update();else h.el=c.el,y.vnode=h},Ae=(c,h,d,y,m,_,w)=>{let E=()=>{if(c.isMounted){let{next:O,bu:M,u:H,parent:j,vnode:X}=c;{let we=ir(c);if(we){O&&(O.el=X.el,ye(c,O,w)),we.asyncDep.then(()=>{c.isUnmounted||E()});return}}let Z=O,ge;Vt(c,!1),O?(O.el=X.el,ye(c,O,w)):O=X,M&&Pt(M),(ge=O.props&&O.props.onVnodeBeforeUpdate)&&Ze(ge,j,O,X),Vt(c,!0);let he=Ri(c),Me=c.subTree;c.subTree=he,D(Me,he,l(Me.el),ot(Me),c,m,_),O.el=he.el,Z===null&&_a(c,he.el),H&&Te(H,m),(ge=O.props&&O.props.onVnodeUpdated)&&Te(()=>Ze(ge,j,O,X),m)}else{let O,{el:M,props:H}=h,{bm:j,m:X,parent:Z,root:ge,type:he}=c,Me=pn(h);if(Vt(c,!1),j&&Pt(j),!Me&&(O=H&&H.onVnodeBeforeMount)&&Ze(O,Z,h),Vt(c,!0),M&&pe){let we=()=>{c.subTree=Ri(c),pe(M,c.subTree,c,m,null)};Me&&he.__asyncHydrate?he.__asyncHydrate(M,c,we):we()}else{ge.ce&&ge.ce._def.shadowRoot!==!1&&ge.ce._injectChildStyle(he);let we=c.subTree=Ri(c);D(null,we,d,y,c,m,_),h.el=we.el}if(X&&Te(X,m),!Me&&(O=H&&H.onVnodeMounted)){let we=h;Te(()=>Ze(O,Z,we),m)}(h.shapeFlag&256||Z&&pn(Z.vnode)&&Z.vnode.shapeFlag&256)&&c.a&&Te(c.a,m),c.isMounted=!0,h=d=y=null}};c.scope.on();let k=c.effect=new on(E);c.scope.off();let x=c.update=k.run.bind(k),L=c.job=k.runIfDirty.bind(k);L.i=c,L.id=c.uid,k.scheduler=()=>Bo(L),Vt(c,!0),x()},ye=(c,h,d)=>{h.component=c;let y=c.vnode.props;c.vnode=h,c.next=null,ra(c,h.props,y,d),ca(c,h.children,d),yt(),To(c),_t()},Oe=(c,h,d,y,m,_,w,E,k=!1)=>{let x=c&&c.children,L=c?c.shapeFlag:0,O=h.children,{patchFlag:M,shapeFlag:H}=h;if(M>0){if(M&128){Nt(x,O,d,y,m,_,w,E,k);return}else if(M&256){bt(x,O,d,y,m,_,w,E,k);return}}H&8?(L&16&&qe(x,m,_),O!==x&&p(d,O)):L&16?H&16?Nt(x,O,d,y,m,_,w,E,k):qe(x,m,_,!0):(L&8&&p(d,""),H&16&&de(O,d,y,m,_,w,E,k))},bt=(c,h,d,y,m,_,w,E,k)=>{c=c||kt,h=h||kt;let x=c.length,L=h.length,O=Math.min(x,L),M;for(M=0;M<O;M++){let H=h[M]=k?xt(h[M]):Xe(h[M]);D(c[M],H,d,null,m,_,w,E,k)}x>L?qe(c,m,_,!0,!1,O):de(h,d,y,m,_,w,E,k,O)},Nt=(c,h,d,y,m,_,w,E,k)=>{let x=0,L=h.length,O=c.length-1,M=L-1;for(;x<=O&&x<=M;){let H=c[x],j=h[x]=k?xt(h[x]):Xe(h[x]);if(fn(H,j))D(H,j,d,null,m,_,w,E,k);else break;x++}for(;x<=O&&x<=M;){let H=c[O],j=h[M]=k?xt(h[M]):Xe(h[M]);if(fn(H,j))D(H,j,d,null,m,_,w,E,k);else break;O--,M--}if(x>O){if(x<=M){let H=M+1,j=H<L?h[H].el:y;for(;x<=M;)D(null,h[x]=k?xt(h[x]):Xe(h[x]),d,j,m,_,w,E,k),x++}}else if(x>M)for(;x<=O;)_e(c[x],m,_,!0),x++;else{let H=x,j=x,X=new Map;for(x=j;x<=M;x++){let xe=h[x]=k?xt(h[x]):Xe(h[x]);xe.key!=null&&X.set(xe.key,x)}let Z,ge=0,he=M-j+1,Me=!1,we=0,Wt=new Array(he);for(x=0;x<he;x++)Wt[x]=0;for(x=H;x<=O;x++){let xe=c[x];if(ge>=he){_e(xe,m,_,!0);continue}let We;if(xe.key!=null)We=X.get(xe.key);else for(Z=j;Z<=M;Z++)if(Wt[Z-j]===0&&fn(xe,h[Z])){We=Z;break}We===void 0?_e(xe,m,_,!0):(Wt[We-j]=x+1,We>=we?we=We:Me=!0,D(xe,h[We],d,null,m,_,w,E,k),ge++)}let so=Me?ha(Wt):kt;for(Z=so.length-1,x=he-1;x>=0;x--){let xe=j+x,We=h[xe],ao=h[xe+1],lo=xe+1<L?ao.el||ao.placeholder:y;Wt[x]===0?D(null,We,d,lo,m,_,w,E,k):Me&&(Z<0||x!==so[Z]?nt(We,d,lo,2):Z--)}}},nt=(c,h,d,y,m=null)=>{let{el:_,type:w,transition:E,children:k,shapeFlag:x}=c;if(x&6){nt(c.component.subTree,h,d,y);return}if(x&128){c.suspense.move(h,d,y);return}if(x&64){w.move(c,h,d,N);return}if(w===I){i(_,h,d);for(let O=0;O<k.length;O++)nt(k[O],h,d,y);i(c.anchor,h,d);return}if(w===bn){Ve(c,h,d);return}if(y!==2&&x&1&&E)if(y===0)E.beforeEnter(_),i(_,h,d),Te(()=>E.enter(_),m);else{let{leave:O,delayLeave:M,afterLeave:H}=E,j=()=>{c.ctx.isUnmounted?o(_):i(_,h,d)},X=()=>{_._isLeaving&&_[Ws](!0),O(_,()=>{j(),H&&H()})};M?M(_,j,X):X()}else i(_,h,d)},_e=(c,h,d,y=!1,m=!1)=>{let{type:_,props:w,ref:E,children:k,dynamicChildren:x,shapeFlag:L,patchFlag:O,dirs:M,cacheIndex:H}=c;if(O===-2&&(m=!1),E!=null&&(yt(),hn(E,null,d,c,!0),_t()),H!=null&&(h.renderCache[H]=void 0),L&256){h.ctx.deactivate(c);return}let j=L&1&&M,X=!pn(c),Z;if(X&&(Z=w&&w.onVnodeBeforeUnmount)&&Ze(Z,h,c),L&6)gt(c.component,d,y);else{if(L&128){c.suspense.unmount(d,y);return}j&&Tt(c,null,h,"beforeUnmount"),L&64?c.type.remove(c,h,d,N,y):x&&!x.hasOnce&&(_!==I||O>0&&O&64)?qe(x,h,d,!1,!0):(_===I&&O&384||!m&&L&16)&&qe(k,h,d),y&&it(c)}(X&&(Z=w&&w.onVnodeUnmounted)||j)&&Te(()=>{Z&&Ze(Z,h,c),j&&Tt(c,null,h,"unmounted")},d)},it=c=>{let{type:h,el:d,anchor:y,transition:m}=c;if(h===I){Kt(d,y);return}if(h===bn){ne(c);return}let _=()=>{o(d),m&&!m.persisted&&m.afterLeave&&m.afterLeave()};if(c.shapeFlag&1&&m&&!m.persisted){let{leave:w,delayLeave:E}=m,k=()=>w(d,_);E?E(c.el,_,k):k()}else _()},Kt=(c,h)=>{let d;for(;c!==h;)d=C(c),o(c),c=d;o(h)},gt=(c,h,d)=>{let{bum:y,scope:m,job:_,subTree:w,um:E,m:k,a:x}=c;Mo(k),Mo(x),y&&Pt(y),m.stop(),_&&(_.flags|=8,_e(w,c,h,d)),E&&Te(E,h),Te(()=>{c.isUnmounted=!0},h)},qe=(c,h,d,y=!1,m=!1,_=0)=>{for(let w=_;w<c.length;w++)_e(c[w],h,d,y,m)},ot=c=>{if(c.shapeFlag&6)return ot(c.component.subTree);if(c.shapeFlag&128)return c.suspense.next();let h=C(c.anchor||c.el),d=h&&h[qs];return d?C(d):h},Ke=!1,T=(c,h,d)=>{c==null?h._vnode&&_e(h._vnode,null,null,!0):D(h._vnode||null,c,h,null,null,null,d),h._vnode=c,Ke||(Ke=!0,To(),jo(),Ke=!1)},N={p:D,um:_e,m:nt,r:it,mt:pt,mc:de,pc:Oe,pbc:je,n:ot,o:e},V,pe;return t&&([V,pe]=t(N)),{render:T,hydrate:V,createApp:ia(T,V)}}function Mi({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Vt({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function fa(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function nr(e,t,n=!1){let i=e.children,o=t.children;if(z(i)&&z(o))for(let r=0;r<i.length;r++){let s=i[r],a=o[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=o[r]=xt(o[r]),a.el=s.el),!n&&a.patchFlag!==-2&&nr(s,a)),a.type===Jn&&a.patchFlag!==-1&&(a.el=s.el),a.type===Et&&!a.el&&(a.el=s.el)}}function ha(e){let t=e.slice(),n=[0],i,o,r,s,a,u=e.length;for(i=0;i<u;i++){let g=e[i];if(g!==0){if(o=n[n.length-1],e[o]<g){t[i]=o,n.push(i);continue}for(r=0,s=n.length-1;r<s;)a=r+s>>1,e[n[a]]<g?r=a+1:s=a;g<e[n[r]]&&(r>0&&(t[i]=n[r-1]),n[r]=i)}}for(r=n.length,s=n[r-1];r-- >0;)n[r]=s,s=t[s];return n}function ir(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:ir(t)}function Mo(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}var Ld=Symbol.for("v-scx");var pa=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Se(t)}Modifiers`]||e[`${rt(t)}Modifiers`];function ma(e,t,...n){if(e.isUnmounted)return;let i=e.vnode.props||J,o=n,r=t.startsWith("update:"),s=r&&pa(i,t.slice(7));s&&(s.trim&&(o=n.map(p=>oe(p)?p.trim():p)),s.number&&(o=n.map(Jt)));let a,u=i[a=Zt(t)]||i[a=Zt(Se(t))];!u&&r&&(u=i[a=Zt(rt(t))]),u&&at(u,e,6,o);let g=i[a+"Once"];if(g){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,at(g,e,6,o)}}function ba(e,t,n=!1){let i=t.emitsCache,o=i.get(e);if(o!==void 0)return o;let r=e.emits,s={};return!r&&!!1?(te(e)&&i.set(e,null),null):(z(r)?r.forEach(u=>s[u]=null):Ee(s,r),te(e)&&i.set(e,s),s)}function Zn(e,t){return!e||!Mt(t)?!1:(t=t.slice(2).replace(/Once$/,""),q(e,t[0].toLowerCase()+t.slice(1))||q(e,rt(t))||q(e,t))}function Ri(e){let{type:t,vnode:n,proxy:i,withProxy:o,propsOptions:[r],slots:s,attrs:a,emit:u,render:g,renderCache:p,props:l,data:C,setupState:A,ctx:$,inheritAttrs:D}=e,G=Un(e),S,B;try{if(n.shapeFlag&4){let ne=o||i,ve=ne;S=Xe(g.call(ve,ne,p,l,A,C,$)),B=a}else{let ne=t;S=Xe(ne.length>1?ne(l,{attrs:a,slots:s,emit:u}):ne(l,null)),B=t.props?a:ga(a)}}catch(ne){gn.length=0,Kn(ne,e,1),S=Y(Et)}let P=S,Ve;if(B&&D!==!1){let ne=Object.keys(B),{shapeFlag:ve}=P;ne.length&&ve&7&&(r&&ne.some(Gt)&&(B=va(B,r)),P=$t(P,B,!1,!0))}return n.dirs&&(P=$t(P,null,!1,!0),P.dirs=P.dirs?P.dirs.concat(n.dirs):n.dirs),n.transition&&Gn(P,n.transition),S=P,Un(G),S}var ga=e=>{let t;for(let n in e)(n==="class"||n==="style"||Mt(n))&&((t||(t={}))[n]=e[n]);return t},va=(e,t)=>{let n={};for(let i in e)(!Gt(i)||!(i.slice(9)in t))&&(n[i]=e[i]);return n};function ya(e,t,n){let{props:i,children:o,component:r}=e,{props:s,children:a,patchFlag:u}=t,g=r.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&u>=0){if(u&1024)return!0;if(u&16)return i?Ro(i,s,g):!!s;if(u&8){let p=t.dynamicProps;for(let l=0;l<p.length;l++){let C=p[l];if(s[C]!==i[C]&&!Zn(g,C))return!0}}}else return(o||a)&&(!a||!a.$stable)?!0:i===s?!1:i?s?Ro(i,s,g):!0:!!s;return!1}function Ro(e,t,n){let i=Object.keys(t);if(i.length!==Object.keys(e).length)return!0;for(let o=0;o<i.length;o++){let r=i[o];if(t[r]!==e[r]&&!Zn(n,r))return!0}return!1}function _a({vnode:e,parent:t},n){for(;t;){let i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.el=e.el),i===e)(e=t.vnode).el=n,t=t.parent;else break}}var or=e=>e.__isSuspense;function wa(e,t){t&&t.pendingBranch?z(e)?t.effects.push(...e):t.effects.push(e):Uo(e)}var I=Symbol.for("v-fgt"),Jn=Symbol.for("v-txt"),Et=Symbol.for("v-cmt"),bn=Symbol.for("v-stc"),gn=[],ke=null;function b(e=!1){gn.push(ke=e?null:[])}function xa(){gn.pop(),ke=gn[gn.length-1]||null}var yn=1;function Po(e,t=!1){yn+=e,e<0&&ke&&t&&(ke.hasOnce=!0)}function rr(e){return e.dynamicChildren=yn>0?ke||kt:null,xa(),yn>0&&ke&&ke.push(e),e}function v(e,t,n,i,o,r){return rr(f(e,t,n,i,o,r,!0))}function zt(e,t,n,i,o){return rr(Y(e,t,n,i,o,!0))}function sr(e){return e?e.__v_isVNode===!0:!1}function fn(e,t){return e.type===t.type&&e.key===t.key}var ar=({key:e})=>e??null,Bn=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?oe(e)||me(e)||Q(e)?{i:Fe,r:e,k:t,f:!!n}:e:null);function f(e,t=null,n=null,i=0,o=null,r=e===I?0:1,s=!1,a=!1){let u={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&ar(t),ref:t&&Bn(t),scopeId:Ko,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:Fe};return a?(Hi(u,n),r&128&&e.normalize(u)):n&&(u.shapeFlag|=oe(n)?8:16),yn>0&&!s&&ke&&(u.patchFlag>0||r&6)&&u.patchFlag!==32&&ke.push(u),u}var Y=Ea;function Ea(e,t=null,n=null,i=0,o=null,r=!1){if((!e||e===ea)&&(e=Et),sr(e)){let a=$t(e,t,!0);return n&&Hi(a,n),yn>0&&!r&&ke&&(a.shapeFlag&6?ke[ke.indexOf(e)]=a:ke.push(a)),a.patchFlag=-2,a}if(Ma(e)&&(e=e.__vccOpts),t){t=Na(t);let{class:a,style:u}=t;a&&!oe(a)&&(t.class=W(a)),te(u)&&(dn(u)&&!z(u)&&(u=Ee({},u)),t.style=De(u))}let s=oe(e)?1:or(e)?128:Ks(e)?64:te(e)?4:Q(e)?2:0;return f(e,t,n,i,o,s,r,!0)}function Na(e){return e?dn(e)||Zo(e)?Ee({},e):e:null}function $t(e,t,n=!1,i=!1){let{props:o,ref:r,patchFlag:s,children:a,transition:u}=e,g=t?ka(o||{},t):o,p={__v_isVNode:!0,__v_skip:!0,type:e.type,props:g,key:g&&ar(g),ref:t&&t.ref?n&&r?z(r)?r.concat(Bn(t)):[r,Bn(t)]:Bn(t):r,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==I?s===-1?16:s|16:s,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:u,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&$t(e.ssContent),ssFallback:e.ssFallback&&$t(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return u&&i&&Gn(p,u.clone(p)),p}function Xn(e=" ",t=0){return Y(Jn,null,e,t)}function xn(e,t){let n=Y(bn,null,e);return n.staticCount=t,n}function R(e="",t=!1){return t?(b(),zt(Et,null,e)):Y(Et,null,e)}function Xe(e){return e==null||typeof e=="boolean"?Y(Et):z(e)?Y(I,null,e.slice()):sr(e)?xt(e):Y(Jn,null,String(e))}function xt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:$t(e)}function Hi(e,t){let n=0,{shapeFlag:i}=e;if(t==null)t=null;else if(z(t))n=16;else if(typeof t=="object")if(i&65){let o=t.default;o&&(o._c&&(o._d=!1),Hi(e,o()),o._c&&(o._d=!0));return}else{n=32;let o=t._;!o&&!Zo(t)?t._ctx=Fe:o===3&&Fe&&(Fe.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else Q(t)?(t={default:t,_ctx:Fe},n=32):(t=String(t),i&64?(n=16,t=[Xn(t)]):n=8);e.children=t,e.shapeFlag|=n}function ka(...e){let t={};for(let n=0;n<e.length;n++){let i=e[n];for(let o in i)if(o==="class")t.class!==i.class&&(t.class=W([t.class,i.class]));else if(o==="style")t.style=De([t.style,i.style]);else if(Mt(o)){let r=t[o],s=i[o];s&&r!==s&&!(z(r)&&r.includes(s))&&(t[o]=r?[].concat(r,s):s)}else o!==""&&(t[o]=i[o])}return t}function Ze(e,t,n,i=null){at(e,t,7,[n,i])}var Ca=Wo(),Oa=0;function Sa(e,t,n){let i=e.type,o=(t?t.appContext:e.appContext)||Ca,r={uid:Oa++,vnode:e,type:i,parent:t,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new nn(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(o.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:sa(i,o),emitsOptions:ba(i,o),emit:null,emitted:null,propsDefaults:J,inheritAttrs:i.inheritAttrs,ctx:J,data:J,props:J,attrs:J,slots:J,refs:J,setupState:J,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=ma.bind(null,r),e.ce&&e.ce(r),r}var Ht=null;var qn,Li;{let e=Xt(),t=(n,i)=>{let o;return(o=e[n])||(o=e[n]=[]),o.push(i),r=>{o.length>1?o.forEach(s=>s(r)):o[0](r)}};qn=t("__VUE_INSTANCE_SETTERS__",n=>Ht=n),Li=t("__VUE_SSR_SETTERS__",n=>zi=n)}var Bi=e=>{let t=Ht;return qn(e),e.scope.on(),()=>{e.scope.off(),qn(t)}},Io=()=>{Ht&&Ht.scope.off(),qn(null)};function lr(e){return e.vnode.shapeFlag&4}var zi=!1;function Da(e,t=!1,n=!1){t&&Li(t);let{props:i,children:o}=e.vnode,r=lr(e);oa(e,i,r,t),la(e,o,n||t);let s=r?Ta(e,t):void 0;return t&&Li(!1),s}function Ta(e,t){var n;let i=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,ta);let{setup:o}=i;if(o){yt();let r=e.setupContext=o.length>1?Aa(e):null,s=Bi(e),a=_n(o,e,0,[e.props,r]),u=di(a);if(_t(),s(),(u||e.sp)&&!pn(e)&&Gs(e),u){if(a.then(Io,Io),t)return a.then(g=>{Lo(e,g,t)}).catch(g=>{Kn(g,e,0)});e.asyncDep=a}else Lo(e,a,t)}else cr(e,t)}function Lo(e,t,n){Q(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:te(t)&&(e.setupState=Hn(t)),cr(e,n)}var Fo,$o;function cr(e,t,n){let i=e.type;if(!e.render){if(!t&&Fo&&!i.render){let o=i.template||!1;if(o){let{isCustomElement:r,compilerOptions:s}=e.appContext.config,{delimiters:a,compilerOptions:u}=i,g=Ee(Ee({isCustomElement:r,delimiters:a},s),u);i.render=Fo(o,g)}}e.render=i.render||Ct,$o&&$o(e)}}var Va={get(e,t){return fe(e,"get",""),e[t]}};function Aa(e){let t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Va),slots:e.slots,emit:e.emit,expose:t}}function Qn(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Hn(Ti(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in mn)return mn[n](e)},has(t,n){return n in t||n in mn}})):e.proxy}function Ma(e){return Q(e)&&"__vccOpts"in e}var se=(e,t)=>Do(e,t,zi);var Ra="3.5.22";/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var Ki,ur=typeof window<"u"&&window.trustedTypes;if(ur)try{Ki=ur.createPolicy("vue",{createHTML:e=>e})}catch{}var Nr=Ki?e=>Ki.createHTML(e):e=>e,Pa="http://www.w3.org/2000/svg",Ia="http://www.w3.org/1998/Math/MathML",ct=typeof document<"u"?document:null,dr=ct&&ct.createElement("template"),La={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,i)=>{let o=t==="svg"?ct.createElementNS(Pa,e):t==="mathml"?ct.createElementNS(Ia,e):n?ct.createElement(e,{is:n}):ct.createElement(e);return e==="select"&&i&&i.multiple!=null&&o.setAttribute("multiple",i.multiple),o},createText:e=>ct.createTextNode(e),createComment:e=>ct.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>ct.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,i,o,r){let s=n?n.previousSibling:t.lastChild;if(o&&(o===r||o.nextSibling))for(;t.insertBefore(o.cloneNode(!0),n),!(o===r||!(o=o.nextSibling)););else{dr.innerHTML=Nr(i==="svg"?`<svg>${e}</svg>`:i==="mathml"?`<math>${e}</math>`:e);let a=dr.content;if(i==="svg"||i==="mathml"){let u=a.firstChild;for(;u.firstChild;)a.appendChild(u.firstChild);a.removeChild(u)}t.insertBefore(a,n)}return[s?s.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}};var Fa=Symbol("_vtc");function $a(e,t,n){let i=e[Fa];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}var fr=Symbol("_vod"),Ha=Symbol("_vsh");var Ba=Symbol("");var za=/(?:^|;)\s*display\s*:/;function Ua(e,t,n){let i=e.style,o=oe(n),r=!1;if(n&&!o){if(t)if(oe(t))for(let s of t.split(";")){let a=s.slice(0,s.indexOf(":")).trim();n[a]==null&&ei(i,a,"")}else for(let s in t)n[s]==null&&ei(i,s,"");for(let s in n)s==="display"&&(r=!0),ei(i,s,n[s])}else if(o){if(t!==n){let s=i[Ba];s&&(n+=";"+s),i.cssText=n,r=za.test(n)}}else t&&e.removeAttribute("style");fr in e&&(e[fr]=r?i.display:"",e[Ha]&&(i.display="none"))}var hr=/\s*!important$/;function ei(e,t,n){if(z(n))n.forEach(i=>ei(e,t,i));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{let i=ja(e,t);hr.test(n)?e.setProperty(rt(i),n.replace(hr,""),"important"):e[i]=n}}var pr=["Webkit","Moz","ms"],Ui={};function ja(e,t){let n=Ui[t];if(n)return n;let i=Se(t);if(i!=="filter"&&i in e)return Ui[t]=i;i=Yt(i);for(let o=0;o<pr.length;o++){let r=pr[o]+i;if(r in e)return Ui[t]=r}return t}var mr="http://www.w3.org/1999/xlink";function br(e,t,n,i,o,r=ho(t)){i&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(mr,t.slice(6,t.length)):e.setAttributeNS(mr,t,n):n==null||r&&!Rn(n)?e.removeAttribute(t):e.setAttribute(t,r?"":Re(n)?String(n):n)}function gr(e,t,n,i,o){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Nr(n):n);return}let r=e.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){let a=r==="OPTION"?e.getAttribute("value")||"":e.value,u=n==null?e.type==="checkbox"?"on":"":String(n);(a!==u||!("_value"in e))&&(e.value=u),n==null&&e.removeAttribute(t),e._value=n;return}let s=!1;if(n===""||n==null){let a=typeof e[t];a==="boolean"?n=Rn(n):n==null&&a==="string"?(n="",s=!0):a==="number"&&(n=0,s=!0)}try{e[t]=n}catch{}s&&e.removeAttribute(o||t)}function Ut(e,t,n,i){e.addEventListener(t,n,i)}function qa(e,t,n,i){e.removeEventListener(t,n,i)}var vr=Symbol("_vei");function Ka(e,t,n,i,o=null){let r=e[vr]||(e[vr]={}),s=r[t];if(i&&s)s.value=i;else{let[a,u]=Wa(t);if(i){let g=r[t]=Za(i,o);Ut(e,a,g,u)}else s&&(qa(e,a,s,u),r[t]=void 0)}}var yr=/(?:Once|Passive|Capture)$/;function Wa(e){let t;if(yr.test(e)){t={};let i;for(;i=e.match(yr);)e=e.slice(0,e.length-i[0].length),t[i[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):rt(e.slice(2)),t]}var ji=0,Ga=Promise.resolve(),Ya=()=>ji||(Ga.then(()=>ji=0),ji=Date.now());function Za(e,t){let n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;at(Ja(i,n.value),t,5,[i])};return n.value=e,n.attached=Ya(),n}function Ja(e,t){if(z(t)){let n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(i=>o=>!o._stopped&&i&&i(o))}else return t}var _r=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Xa=(e,t,n,i,o,r)=>{let s=o==="svg";t==="class"?$a(e,i,s):t==="style"?Ua(e,n,i):Mt(t)?Gt(t)||Ka(e,t,n,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Qa(e,t,i,s))?(gr(e,t,i),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&br(e,t,i,s,r,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!oe(i))?gr(e,Se(t),i,r,t):(t==="true-value"?e._trueValue=i:t==="false-value"&&(e._falseValue=i),br(e,t,i,s))};function Qa(e,t,n,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in e&&_r(t)&&Q(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){let o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return _r(t)&&oe(n)?!1:t in e}var cf=Symbol("_moveCb"),uf=Symbol("_enterCb");var wr=e=>{let t=e.props["onUpdate:modelValue"]||!1;return z(t)?n=>Pt(t,n):t};function el(e){e.target.composing=!0}function xr(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}var qi=Symbol("_assign"),ti={created(e,{modifiers:{lazy:t,trim:n,number:i}},o){e[qi]=wr(o);let r=i||o.props&&o.props.type==="number";Ut(e,t?"change":"input",s=>{if(s.target.composing)return;let a=e.value;n&&(a=a.trim()),r&&(a=Jt(a)),e[qi](a)}),n&&Ut(e,"change",()=>{e.value=e.value.trim()}),t||(Ut(e,"compositionstart",el),Ut(e,"compositionend",xr),Ut(e,"change",xr))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:i,trim:o,number:r}},s){if(e[qi]=wr(s),e.composing)return;let a=(r||e.type==="number")&&!/^0\d/.test(e.value)?Jt(e.value):e.value,u=t??"";a!==u&&(document.activeElement===e&&e.type!=="range"&&(i&&t===n||o&&e.value.trim()===u)||(e.value=u))}};var tl=["ctrl","shift","alt","meta"],nl={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>tl.some(n=>e[`${n}Key`]&&!t.includes(n))},$e=(e,t)=>{let n=e._withMods||(e._withMods={}),i=t.join(".");return n[i]||(n[i]=((o,...r)=>{for(let s=0;s<t.length;s++){let a=nl[t[s]];if(a&&a(o,t))return}return e(o,...r)}))};var il=Ee({patchProp:Xa},La),Er;function ol(){return Er||(Er=tr(il))}var kr=((...e)=>{let t=ol().createApp(...e),{mount:n}=t;return t.mount=i=>{let o=sl(i);if(!o)return;let r=t._component;!Q(r)&&!r.render&&!r.template&&(r.template=o.innerHTML),o.nodeType===1&&(o.textContent="");let s=n(o,!1,rl(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),s},t});function rl(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function sl(e){return oe(e)?document.querySelector(e):e}/**
* vue v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var al=["width","height"],ll=["width","height"],cl=["width","height"],ul=["width","height"],dl=["width","height"],fl=["width","height"],hl=["width","height"],pl=["width","height"],ml=["width","height"],bl=["width","height"],gl=["width","height"],vl=["width","height"],yl=["width","height"],_l=["width","height"],wl=["width","height"],xl=["width","height"],El=["width","height"],Nl=["width","height"],kl=["width","height"],Cl=["width","height"],ue={__name:"IconSvg",props:{name:{type:String,required:!0},size:{type:Number,default:20}},setup(e){return(t,n)=>(b(),v(I,null,[R(" B \u7AD9\u5C0F\u7535\u89C6 Logo "),e.name==="logo"?(b(),v("svg",{key:0,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[0]||(n[0]=[f("path",{d:"M7.5 3.5L10 6H14L16.5 3.5M5 6H19C20.6569 6 22 7.34315 22 9V17C22 18.6569 20.6569 20 19 20H5C3.34315 20 2 18.6569 2 17V9C2 7.34315 3.34315 6 5 6Z",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),f("path",{d:"M8.5 11.5V14M15.5 11.5V14",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round"},null,-1)])],8,al)):e.name==="vip"?(b(),v(I,{key:1},[R(" \u5B98\u65B9\u539F\u751F \u5927\u4F1A\u5458 "),(b(),v("svg",{width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[1]||(n[1]=[f("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M10 1C5.02955 1 1 5.02955 1 10C1 14.9705 5.02955 19 10 19C14.9705 19 19 14.9705 19 10C19 5.02955 14.9705 1 10 1ZM10.0006 2.63614C14.0612 2.63614 17.3642 5.93996 17.3642 9.99977C17.3642 14.0604 14.0612 17.3634 10.0006 17.3634C5.93996 17.3634 2.63696 14.0604 2.63696 9.99977C2.63696 5.93996 5.93996 2.63614 10.0006 2.63614Z",fill:"currentColor"},null,-1),f("path",{d:"M13.1381 8.05573V8.05331H10.7706C10.7859 7.8643 10.7948 7.67286 10.7948 7.47981C10.7948 7.26414 10.7843 7.05008 10.7649 6.83926C10.7658 6.82552 10.7674 6.81179 10.7674 6.79725V6.79483C10.7674 6.35541 10.4111 6 9.97254 6C9.53312 6 9.17771 6.35622 9.17771 6.79483V6.79725C9.17771 6.85137 9.18336 6.90468 9.19386 6.95557L9.18255 6.95719C9.19871 7.12924 9.20759 7.30291 9.20759 7.479C9.20759 7.67286 9.19709 7.8643 9.17771 8.0525H6.74313V8.05573C6.32876 8.08239 6 8.42649 6 8.84814V8.85057C6 9.28998 6.33683 9.64216 6.77544 9.64216C6.80937 9.64216 6.8441 9.64378 6.89903 9.64297L8.7601 9.63893C8.28837 10.7294 7.47011 11.6341 6.44507 12.2149C6.44023 12.2173 6.43619 12.2197 6.43134 12.2229C6.42003 12.2294 6.40953 12.2359 6.39822 12.2423L6.39903 12.2431C6.17528 12.3837 6.02585 12.6325 6.02585 12.916V12.9184C6.02585 13.3578 6.38207 13.7132 6.82068 13.7132C6.99111 13.7132 7.14782 13.6591 7.27706 13.5687C8.7706 12.706 9.9168 11.3094 10.4556 9.64055H13.0105C13.0517 9.64136 13.1131 9.63893 13.1131 9.63893C13.5905 9.62924 13.9039 9.2916 13.9039 8.85299V8.85057C13.9047 8.42003 13.5638 8.07108 13.1381 8.05573Z",fill:"currentColor"},null,-1),f("path",{d:"M13.7731 12.5388C13.7715 12.5356 13.7691 12.5331 13.7674 12.5307C13.74 12.4814 13.7077 12.4362 13.6713 12.3942C13.1584 11.6672 12.513 11.0412 11.7674 10.5541L11.7666 10.555C11.6366 10.4613 11.4766 10.4055 11.3046 10.4055C10.8652 10.4055 10.5098 10.7617 10.5098 11.2003V11.2028C10.5098 11.5033 10.677 11.765 10.9233 11.8999C11.5615 12.3215 12.0825 12.8045 12.4944 13.4499L12.5372 13.5041C12.6786 13.6333 12.866 13.7133 13.0728 13.7133C13.5122 13.7133 13.8676 13.3571 13.8676 12.9184V12.916C13.8668 12.7795 13.8329 12.6511 13.7731 12.5388Z",fill:"currentColor"},null,-1)])],8,ll))],2112)):e.name==="messages"?(b(),v(I,{key:2},[R(" \u5B98\u65B9\u539F\u751F \u6D88\u606F "),(b(),v("svg",{width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[2]||(n[2]=[f("path",{d:"M15.435 17.7717H4.567C2.60143 17.7717 1 16.1723 1 14.2047V5.76702C1 3.80144 2.59942 2.20001 4.567 2.20001H15.433C17.3986 2.20001 19 3.79943 19 5.76702V14.2047C19.002 16.1703 17.4006 17.7717 15.435 17.7717ZM4.567 4.00062C3.59327 4.00062 2.8006 4.79328 2.8006 5.76702V14.2047C2.8006 15.1784 3.59327 15.9711 4.567 15.9711H15.433C16.4067 15.9711 17.1994 15.1784 17.1994 14.2047V5.76702C17.1994 4.79328 16.4067 4.00062 15.433 4.00062H4.567Z",fill:"currentColor"},null,-1),f("path",{d:"M9.99943 11.2C9.51188 11.2 9.02238 11.0667 8.59748 10.8019L8.5407 10.7635L4.3329 7.65675C3.95304 7.37731 3.88842 6.86226 4.18996 6.50976C4.48954 6.15544 5.0417 6.09699 5.4196 6.37643L9.59412 9.45943C9.84279 9.60189 10.1561 9.60189 10.4067 9.45943L14.5812 6.37643C14.9591 6.09699 15.5113 6.15544 15.8109 6.50976C16.1104 6.86409 16.0478 7.37731 15.6679 7.65675L11.4014 10.8019C10.9765 11.0667 10.487 11.2 9.99943 11.2Z",fill:"currentColor"},null,-1)])],8,cl))],2112)):e.name==="dynamics"?(b(),v(I,{key:3},[R(" \u5B98\u65B9\u539F\u751F \u52A8\u6001\uFF08\u56DB\u53F6\u98CE\u8F66\uFF09 "),(b(),v("svg",{width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[3]||(n[3]=[f("path",{d:"M10 10.743C7.69883 10.743 5.83333 8.87747 5.83333 6.5763C5.83333 4.27512 7.69883 2.40964 10 2.40964V10.743Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),f("path",{d:"M10 10.743C10 13.0441 8.1345 14.9096 5.83333 14.9096C3.53217 14.9096 1.66667 13.0441 1.66667 10.743H10Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),f("path",{d:"M10 10.743C10 8.44182 11.8655 6.57632 14.1667 6.57632C16.4679 6.57632 18.3333 8.44182 18.3333 10.743H10Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),f("path",{d:"M9.99999 10.743C12.3012 10.743 14.1667 12.6085 14.1667 14.9096C14.1667 17.2108 12.3012 19.0763 9.99999 19.0763V10.743Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1)])],8,ul))],2112)):e.name==="favorites"?(b(),v(I,{key:4},[R(" \u5B98\u65B9\u539F\u751F \u6536\u85CF\uFF08\u5E26\u7B11\u8138\u5706\u89D2\u661F\uFF09 "),(b(),v("svg",{width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[4]||(n[4]=[f("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M11.0505 3.16759L12.7915 6.69573C12.954 7.02647 13.2702 7.25612 13.6349 7.30949L17.5294 7.87474C18.448 8.00817 18.8159 9.13785 18.1504 9.78639L15.3331 12.5334C15.0686 12.7905 14.9481 13.1609 15.0104 13.5256L15.6759 17.4031C15.8328 18.3184 14.8721 19.0171 14.0497 18.5845L10.5661 16.7537C10.2402 16.5823 9.85042 16.5823 9.52373 16.7537L6.04087 18.5845C5.21848 19.0171 4.2578 18.3184 4.41468 17.4031L5.07939 13.5256C5.14166 13.1609 5.02198 12.7905 4.75755 12.5334L1.9394 9.78639C1.27469 9.13785 1.64182 8.00817 2.56126 7.87474L6.4549 7.30949C6.82041 7.25612 7.13578 7.02647 7.29832 6.69573L9.04015 3.16759C9.45095 2.33468 10.6389 2.33468 11.0505 3.16759Z",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),f("path",{d:"M11.603 11.8739C11.413 12.5556 10.7871 13.0554 10.0447 13.0554C9.29592 13.0554 8.66679 12.5467 8.48242 11.8569",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,dl))],2112)):e.name==="history"?(b(),v(I,{key:5},[R(" \u5B98\u65B9\u539F\u751F \u5386\u53F2 "),(b(),v("svg",{width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[5]||(n[5]=[f("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M10 1.74286C5.02955 1.74286 1 5.7724 1 10.7429C1 15.7133 5.02955 19.7429 10 19.7429C14.9705 19.7429 19 15.7133 19 10.7429C19 5.7724 14.9705 1.74286 10 1.74286ZM10.0006 3.379C14.0612 3.379 17.3642 6.68282 17.3642 10.7426C17.3642 14.8033 14.0612 18.1063 10.0006 18.1063C5.93996 18.1063 2.63696 14.8033 2.63696 10.7426C2.63696 6.68282 5.93996 3.379 10.0006 3.379Z",fill:"currentColor"},null,-1),f("path",{d:"M9.99985 6.6521V10.743",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1),f("path",{d:"M12.4545 10.7427H10",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1)])],8,fl))],2112)):e.name==="watchlater"?(b(),v(I,{key:6},[R(" \u7A0D\u540E\u518D\u770B "),(b(),v("svg",{width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[6]||(n[6]=[f("rect",{x:"2",y:"3.5",width:"16",height:"13",rx:"2.8",stroke:"currentColor","stroke-width":"1.7"},null,-1),f("path",{d:"M8.5 7.4L13 10L8.5 12.6V7.4Z",fill:"currentColor"},null,-1)])],8,hl))],2112)):e.name==="upload"?(b(),v(I,{key:7},[R(" \u5B98\u65B9\u539F\u751F \u6295\u7A3F "),(b(),v("svg",{width:e.size,height:e.size,viewBox:"0 0 18 18",fill:"none","aria-hidden":"true"},[...n[7]||(n[7]=[f("path",{d:"M12.0824 10H14.1412C15.0508 10 15.7882 10.7374 15.7882 11.6471V12.8824C15.7882 13.792 15.0508 14.5294 14.1412 14.5294H3.84707C2.93743 14.5294 2.20001 13.792 2.20001 12.8824V11.6471C2.20001 10.7374 2.93743 10 3.84707 10H5.90589",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),f("path",{d:"M8.99413 11.2353L8.99413 3.82353",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),f("path",{d:"M12.0823 6.29413L8.9941 3.20589L5.90587 6.29413",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,pl))],2112)):e.name==="upload-article"?(b(),v("svg",{key:8,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[8]||(n[8]=[xn('<path fill-rule="evenodd" clip-rule="evenodd" d="M5.5 3.5H15.5C17.9853 3.5 20 5.51472 20 8V12.5C20 13.0523 20.4477 13.5 21 13.5C21.5523 13.5 22 13.0523 22 12.5V8C22 4.41015 19.0899 1.5 15.5 1.5H5.5C4.11929 1.5 3 2.61929 3 4V21C3 22.3807 4.11929 23.5 5.5 23.5H15.2615C15.8138 23.5 16.2615 23.0523 16.2615 22.5C16.2615 21.9477 15.8138 21.5 15.2615 21.5H5.5C5.22386 21.5 5 21.2761 5 21V4C5 3.72386 5.22386 3.5 5.5 3.5Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7 10C7 9.44772 7.44772 9 8 9H14C14.5523 9 15 9.44772 15 10C15 10.5523 14.5523 11 14 11H8C7.44772 11 7 10.5523 7 10Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7 14C7 13.4477 7.44772 13 8 13H11C11.5523 13 12 13.4477 12 14C12 14.5523 11.5523 15 11 15H8C7.44772 15 7 14.5523 7 14Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M22.0502 15.348C21.4644 14.7622 20.5146 14.7622 19.9288 15.348L17.454 17.8228C17.0634 18.2134 17.0634 18.8465 17.454 19.237C17.8445 19.6276 18.4777 19.6276 18.8682 19.237L20.9895 17.1157L23.1108 19.237C23.5013 19.6276 24.1345 19.6276 24.525 19.237C24.9156 18.8465 24.9156 18.2134 24.525 17.8228L22.0502 15.348Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M20.9895 14.9758C21.5418 14.9758 21.9895 15.4235 21.9895 15.9758V22.5C21.9895 23.0523 21.5418 23.5 20.9895 23.5C20.4372 23.5 19.9895 23.0523 19.9895 22.5V15.9758C19.9895 15.4235 20.4372 14.9758 20.9895 14.9758Z" fill="currentColor"></path>',5)])],8,ml)):e.name==="upload-video"?(b(),v("svg",{key:9,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[9]||(n[9]=[xn('<path fill-rule="evenodd" clip-rule="evenodd" d="M21.556 10.1866C21.0037 10.1866 20.556 10.6343 20.556 11.1866V12.5712C20.556 13.1234 21.0037 13.5712 21.556 13.5712C22.1083 13.5712 22.556 13.1234 22.556 12.5712V11.1866C22.556 10.6343 22.1083 10.1866 21.556 10.1866ZM14.556 20.5C14.0037 20.5 13.556 20.9477 13.556 21.5C13.556 22.0523 14.0037 22.5 14.556 22.5H15.556C16.1083 22.5 16.556 22.0523 16.556 21.5C16.556 20.9477 16.1083 20.5 15.556 20.5H14.556Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M22.6093 15.348C22.0235 14.7622 21.0738 14.7622 20.488 15.348L18.0131 17.8229C17.6226 18.2134 17.6226 18.8465 18.0131 19.2371C18.4037 19.6276 19.0368 19.6276 19.4274 19.2371L21.5487 17.1158L23.67 19.2371C24.0605 19.6276 24.6937 19.6276 25.0842 19.2371C25.4747 18.8465 25.4747 18.2134 25.0842 17.8229L22.6093 15.348Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M21.5487 14.9759C22.101 14.9759 22.5487 15.4236 22.5487 15.9759V22.5C22.5487 23.0523 22.101 23.5 21.5487 23.5C20.9964 23.5 20.5487 23.0523 20.5487 22.5V15.9759C20.5487 15.4236 20.9964 14.9759 21.5487 14.9759Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M3.20868 5.5H19.556C20.1083 5.5 20.556 5.94771 20.556 6.5V11.8911H22.556V6.5C22.556 4.84315 21.2129 3.5 19.556 3.5H3.20868C1.55183 3.5 0.208679 4.84315 0.208679 6.5V19.5C0.208679 21.1569 1.55182 22.5 3.20868 22.5H15.453V20.5H3.20868C2.65639 20.5 2.20868 20.0523 2.20868 19.5V6.5C2.20868 5.94772 2.6564 5.5 3.20868 5.5Z" fill="currentColor"></path><path d="M13.3617 12.134C14.0284 12.5189 14.0284 13.4811 13.3617 13.866L10.3617 15.5981C9.69503 15.983 8.86169 15.5019 8.86169 14.7321V11.2679C8.86169 10.4981 9.69503 10.017 10.3617 10.4019L13.3617 12.134Z" fill="currentColor"></path>',5)])],8,bl)):e.name==="upload-manage"?(b(),v("svg",{key:10,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[10]||(n[10]=[f("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M16 3.5H6C5.72386 3.5 5.5 3.72386 5.5 4V21C5.5 21.2761 5.72386 21.5 6 21.5H11.5C12.0523 21.5 12.5 21.9477 12.5 22.5C12.5 23.0523 12.0523 23.5 11.5 23.5H6C4.61929 23.5 3.5 22.3807 3.5 21V4C3.5 2.61929 4.61929 1.5 6 1.5H16C19.5899 1.5 22.5 4.41015 22.5 8V12.2806C22.5 12.8329 22.0523 13.2806 21.5 13.2806C20.9477 13.2806 20.5 12.8329 20.5 12.2806V8C20.5 5.51472 18.4853 3.5 16 3.5ZM15 10.634C15.6667 11.0189 15.6667 11.9811 15 12.366L12 14.0981C11.3333 14.483 10.5 14.0019 10.5 13.2321V9.76795C10.5 8.99815 11.3333 8.51702 12 8.90192L15 10.634ZM23.9227 20.238C24.2799 19.6192 24.2799 18.8568 23.9227 18.238L22.3274 15.4748C21.9701 14.856 21.3098 14.4748 20.5953 14.4748H17.4047C16.6902 14.4748 16.0299 14.856 15.6727 15.4748L14.0774 18.238C13.7201 18.8568 13.7201 19.6192 14.0774 20.238L15.6727 23.0011C16.0299 23.6199 16.6902 24.0011 17.4047 24.0011H20.5953C21.3098 24.0011 21.9701 23.6199 22.3274 23.0011L23.9227 20.238ZM17.2604 16.7248C17.3497 16.5701 17.5148 16.4748 17.6934 16.4748H20.3066C20.4853 16.4748 20.6503 16.5701 20.7397 16.7248L22.0463 18.988C22.1356 19.1427 22.1356 19.3333 22.0463 19.488L20.7397 21.7511C20.6503 21.9058 20.4853 22.0011 20.3066 22.0011H17.6934C17.5148 22.0011 17.3497 21.9058 17.2604 21.7511L15.9538 19.488C15.8644 19.3333 15.8644 19.1427 15.9538 18.988L17.2604 16.7248ZM19 17.9879C18.3096 17.9879 17.75 18.5476 17.75 19.2379C17.75 19.9283 18.3096 20.4879 19 20.4879C19.6904 20.4879 20.25 19.9283 20.25 19.2379C20.25 18.5476 19.6904 17.9879 19 17.9879Z",fill:"currentColor"},null,-1)])],8,gl)):e.name==="upload-audio"?(b(),v("svg",{key:11,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[11]||(n[11]=[f("path",{d:"M10.5 18.5V6.5L20.5 4.5V16.5",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),f("circle",{cx:"7.5",cy:"18.5",r:"3",stroke:"currentColor","stroke-width":"2"},null,-1),f("circle",{cx:"17.5",cy:"16.5",r:"3",stroke:"currentColor","stroke-width":"2"},null,-1)])],8,vl)):e.name==="upload-creator"?(b(),v("svg",{key:12,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[12]||(n[12]=[f("path",{d:"M4.5 11.5L13 4.5L21.5 11.5V20.5C21.5 21.3284 20.8284 22 20 22H6C5.17157 22 4.5 21.3284 4.5 20.5V11.5Z",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"},null,-1),f("path",{d:"M10 22V14.5H16V22",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"},null,-1)])],8,yl)):e.name==="search"?(b(),v("svg",{key:13,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[13]||(n[13]=[f("circle",{cx:"11",cy:"11",r:"7",stroke:"currentColor","stroke-width":"2"},null,-1),f("path",{d:"M20 20L16.2 16.2",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,_l)):e.name==="close"?(b(),v("svg",{key:14,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[14]||(n[14]=[f("path",{d:"M7 7L17 17M17 7L7 17",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,wl)):e.name==="chevron"?(b(),v("svg",{key:15,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[15]||(n[15]=[f("path",{d:"M6 9L12 15L18 9",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,xl)):e.name==="refresh"?(b(),v("svg",{key:16,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[16]||(n[16]=[f("path",{d:"M19.5 12A7.5 7.5 0 1 1 17.3 6.7M19.5 4.5V8.5H15.5",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,El)):e.name==="plus"?(b(),v("svg",{key:17,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[17]||(n[17]=[f("path",{d:"M12 5V19M5 12H19",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,Nl)):e.name==="check"?(b(),v("svg",{key:18,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[18]||(n[18]=[f("path",{d:"M5 12.5L9.5 17L19 7.5",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,kl)):(b(),v("svg",{key:19,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[19]||(n[19]=[f("circle",{cx:"12",cy:"12",r:"8",stroke:"currentColor","stroke-width":"1.8"},null,-1)])],8,Cl))],2112))}};function ni(e,t=12){if(!e||typeof e.getBoundingClientRect!="function")return;e.style.setProperty("--bh-shift-x","0px");let n=e.getBoundingClientRect(),i=window.innerWidth||document.documentElement?.clientWidth||0,o=Math.max(n.width,e.offsetWidth||0);if(!i||!o)return;let r=Math.max(n.right,n.left+o),s=0;r>i-t&&(s=i-t-r),n.left+s<t&&(s=t-n.left),s!==0&&e.style.setProperty("--bh-shift-x",`${Math.round(s)}px`)}function ii(){let e=new Set;function t(r){r.code&&e.add(r.code),r.stopPropagation()}function n(r){r.stopPropagation()}function i(r){(!r.code||e.has(r.code))&&(r.code&&e.delete(r.code),r.stopPropagation())}function o(){e.clear()}return{onKeydown:t,onKeypress:n,onKeyup:i,onBlur:o}}var He={nav:6e4,stat:6e4,unread:45e3,searchDefault:12e4,hotSearch:12e4,dynamics:3e4,favorites:6e4,watchlater:3e4,history:3e4,live:3e4},jt=new Map,En=new Map,ut="bewly_search_history",Gi="bewly_user_cache",Ol="bewly_dyn_baseline_",Sl=20;function Be(e,t){let n=jt.get(e);return n?Date.now()-n.at>t?(jt.delete(e),null):n.value:null}function ze(e,t){return jt.set(e,{value:t,at:Date.now()}),t}function Cn(e=""){if(!e){jt.clear();return}for(let t of jt.keys())t.startsWith(e)&&jt.delete(t)}function Qe(e,t=""){if(!e||typeof e!="string")return"";let n=e.trim();return n.startsWith("//")?n="https:"+n:n.startsWith("http://")&&(n="https://"+n.slice(7)),t&&n.includes("hdslb.com")&&!n.includes("@")&&(n+=t),n}function Zi(){let e=(document.cookie||"").match(/(?:^|;\s*)bili_jct=([^;]+)/);return e?decodeURIComponent(e[1]):""}function dt(){let e=(document.cookie||"").match(/(?:^|;\s*)DedeUserID=(\d+)/);return e?Number(e[1]):0}function Or(e,t){return typeof chrome<"u"&&chrome.storage?.local?new Promise(n=>{chrome.storage.local.get({[e]:t},i=>{n(i?i[e]:t)})}):Promise.resolve(t)}function Yi(e,t){return typeof chrome<"u"&&chrome.storage?.local?new Promise(n=>{chrome.storage.local.set({[e]:t},n)}):Promise.resolve()}async function Sr(){let e=dt();if(!e)return null;let t=await Or(Gi,null);return!t||!t.isLogin||Number(t.mid)!==e?null:t}async function Dr(e){if(!e||!e.isLogin||!e.mid){await Yi(Gi,null);return}await Yi(Gi,{isLogin:!0,mid:Number(e.mid),uname:String(e.uname||""),face:String(e.face||""),money:Number(e.money??0),bcoin:Number(e.bcoin??0),level:Number(e.level??0),currentExp:Number(e.currentExp??0),nextExp:Number(e.nextExp??0),isVip:!!e.isVip,vipLabel:String(e.vipLabel||"")})}function oi(e){return`${Ol}${e}`}async function Tr(e){if(!e)return"";let t=await Or(oi(e),"");return typeof t=="string"?t:""}function Dl(e,t){let n=String(e||"").trim(),i=String(t||"").trim();if(!n&&!i)return 0;if(!n)return-1;if(!i)return 1;if(/^\d+$/.test(n)&&/^\d+$/.test(i)){let o=BigInt(n),r=BigInt(i);return o===r?0:o>r?1:-1}return n.localeCompare(i)}async function Nn(e,t){if(!e||!t)return;let n=String(t).trim();if(!n)return;let i=await Tr(e);i&&Dl(n,i)<=0||await Yi(oi(e),n)}var Tl=new Set(["s.search.bilibili.com","passport.bilibili.com"]);function Vl(e){try{return Tl.has(new URL(e).hostname)}catch{return!1}}async function Wi(e,{method:t="GET",body:n,contentType:i}={}){let o=await new Promise((r,s)=>{chrome.runtime.sendMessage({type:"bewly-api",url:e,method:t,body:n,contentType:i},a=>{chrome.runtime.lastError?s(new Error(chrome.runtime.lastError.message)):r(a)})});if(o?.ok)return o.data;throw new Error(o?.status?`HTTP ${o.status}`:"Proxy request failed")}async function Cr(e,{method:t="GET",body:n,contentType:i}={}){let o={Accept:"application/json, text/plain, */*"};i&&(o["Content-Type"]=i);let r={method:t,credentials:"include",headers:o};n!==void 0&&t!=="GET"&&t!=="HEAD"&&(r.body=n);let s=await fetch(e,r);if(!s.ok)throw new Error(`HTTP ${s.status}`);return s.json()}async function ae(e,t={}){let i=(t.method||"GET").toUpperCase()==="GET";if(i&&En.has(e))return En.get(e);let r=(async()=>{let s=typeof chrome<"u"&&typeof chrome.runtime?.sendMessage=="function",a=typeof fetch=="function";if(Vl(e)&&s)try{return await Wi(e,t)}catch{if(a)return Cr(e,t);throw new Error("Request failed")}if(a)try{return await Cr(e,t)}catch{if(s)return Wi(e,t);throw new Error("Request failed")}if(s)return Wi(e,t);throw new Error("No fetch implementation available")})();if(!i)return r;En.set(e,r);try{return await r}finally{En.get(e)===r&&En.delete(e)}}async function Vr(e=!1){if(!e){let r=Be("nav",He.nav);if(r)return r}let i=(await ae("https://api.bilibili.com/x/web-interface/nav"))?.data||{},o={isLogin:!!i.isLogin,mid:i.mid||0,uname:i.uname||"",face:Qe(i.face,"@96w_96h_1c.webp"),money:Number(i.money??0),bcoin:Number(i.wallet?.bcoin_balance??0),level:Number(i.level_info?.current_level??0),currentExp:Number(i.level_info?.current_exp??0),nextExp:i.level_info?.next_exp==="--"?0:Number(i.level_info?.next_exp??0),isVip:Number(i.vipStatus)===1,vipLabel:i.vip?.label?.text||(Number(i.vipStatus)===1?"\u5927\u4F1A\u5458":"")};return Dr(o).catch(()=>{}),ze("nav",o)}async function Ar(e=!1){let t="stat";if(!e){let o=Be(t,He.stat);if(o)return o}let i=(await ae("https://api.bilibili.com/x/web-interface/nav/stat"))?.data||{};return ze(t,{following:Number(i.following??0),follower:Number(i.follower??0),dynamicCount:Number(i.dynamic_count??0)})}async function Ji(e=!1,t=0){let n="unread";if(!e){let P=Be(n,He.unread);if(P)return P}let i=t||dt(),o=await Tr(i),r=o?`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all/update?type=all&update_baseline=${encodeURIComponent(o)}`:"https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=all",[s,a,u]=await Promise.allSettled([ae("https://api.bilibili.com/x/msgfeed/unread"),ae("https://api.vc.bilibili.com/session_svr/v1/session_svr/single_unread?build=0&mobi_app=web"),ae(r)]),g=s.status==="fulfilled"?s.value?.data||{}:{},p=a.status==="fulfilled"?a.value?.data||{}:{},l=u.status==="fulfilled"?u.value?.data||{}:{},C=0;if(o)C=Number(l.update_num??0);else if(i){let P=l.update_baseline||l.items?.[0]?.id_str||"";P&&Nn(i,P).catch(()=>{})}let A=Number(g.reply??0),$=Number(g.at??0),D=Number(g.like??0),G=Number(g.sys_msg??0),S=Number(p.follow_unread??0)+Number(p.unfollow_unread??0),B=A+$+D+G+S;return ze(n,{reply:A,at:$,like:D,sys:G,dm:S,messagesTotal:B,dynamicsTotal:C})}async function Xi(e,t=""){let n=e||dt();if(n){if(Cn("unread"),t){await Nn(n,t);return}try{let i=await ae("https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=all"),o=i?.data?.update_baseline||i?.data?.items?.[0]?.id_str||"";o&&await Nn(n,o)}catch{}}}async function Qi(){let e="searchDefault",t=Be(e,He.searchDefault);if(t)return t;try{let i=(await ae("https://api.bilibili.com/x/web-interface/wbi/search/default"))?.data||{};return ze(e,{showName:i.show_name||"\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",keyword:i.name||"",url:i.url||""})}catch{return{showName:"\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",keyword:"",url:""}}}async function Mr(e=!1){let t="hotSearch";if(!e){let o=Be(t,He.hotSearch);if(o)return o}let n=[];try{n=(await ae("https://api.bilibili.com/x/web-interface/wbi/search/square?limit=10"))?.data?.trending?.list||[]}catch{n=(await ae("https://s.search.bilibili.com/main/hotword"))?.list||[]}let i=n.slice(0,10).map((o,r)=>({rank:r+1,keyword:o.keyword||o.show_name||"",showName:o.show_name||o.keyword||"",icon:Qe(o.icon||""),isHot:!!(o.icon&&/hot|new|live/i.test(o.icon))||r<3}));return ze(t,i)}async function Rr(e){let t=(e||"").trim();if(!t)return[];let n=`https://s.search.bilibili.com/main/suggest?term=${encodeURIComponent(t)}&main_ver=v1&highlight=`,o=(await ae(n))?.result?.tag;return Array.isArray(o)?o.slice(0,10).map(r=>({value:String(r.value||"").trim()})).filter(r=>r.value):[]}async function kn(){if(typeof chrome<"u"&&chrome.storage?.local){let e=await new Promise(t=>{chrome.storage.local.get({[ut]:[]},t)});return Array.isArray(e?.[ut])?e[ut]:[]}return[]}async function eo(e){let t=(e||"").trim();if(!t)return kn();let n=await kn(),i=[t,...n.filter(o=>o!==t)].slice(0,Sl);return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(o=>chrome.storage.local.set({[ut]:i},o)),i}async function Pr(e){let n=(await kn()).filter(i=>i!==e);return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(i=>chrome.storage.local.set({[ut]:n},i)),n}async function Ir(){return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(e=>chrome.storage.local.set({[ut]:[]},e)),[]}async function Lr(e="video",t=!1){let n=`dynamics:${e}`;if(!t){let a=Be(n,He.dynamics);if(a)return a}let i=await ae(`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=${encodeURIComponent(e)}`),o=i?.data?.update_baseline||i?.data?.items?.[0]?.id_str||"",s=(i?.data?.items||[]).map(a=>{let u=a.modules?.module_author||{},g=a.modules?.module_dynamic||{},p=g.major||{},l=p.archive,C=p.opus,A=p.article,$=g.desc?.text||C?.summary?.text||"";if(l)return{id:a.id_str||l.bvid,kind:"video",bvid:l.bvid||"",aid:l.aid||"",title:l.title||$||"\u65E0\u6807\u9898\u89C6\u9891",cover:Qe(l.cover,"@320w_200h_1c.webp"),duration:l.duration_text||"",url:l.jump_url?l.jump_url.startsWith("//")?"https:"+l.jump_url:l.jump_url:`https://www.bilibili.com/video/${l.bvid}`,authorName:u.name||"",authorFace:Qe(u.face,"@64w_64h_1c.webp"),pubTime:u.pub_time||""};if(C||A||$){let D=C?.pics?.[0]?.url||A?.covers?.[0]||"",G=C?.jump_url||A?.jump_url||`https://t.bilibili.com/${a.id_str}`;return{id:a.id_str||String(Math.random()),kind:"post",bvid:"",aid:"",title:C?.title||A?.title||$.slice(0,60)||"\u52A8\u6001\u66F4\u65B0",cover:Qe(D,"@320w_200h_1c.webp"),duration:A?"\u4E13\u680F":"\u52A8\u6001",url:G.startsWith("//")?"https:"+G:G,authorName:u.name||"",authorFace:Qe(u.face,"@64w_64h_1c.webp"),pubTime:u.pub_time||""}}return null}).filter(Boolean).slice(0,20);return ze(n,{items:s,baseline:o})}async function Fr(e,t=!1){if(!e)return[];let n=`favorites:folders:${e}`;if(!t){let r=Be(n,He.favorites);if(r)return r}let o=((await ae(`https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=${encodeURIComponent(e)}`))?.data?.list||[]).map(r=>({id:r.id,title:r.title||"\u9ED8\u8BA4\u6536\u85CF\u5939",count:Number(r.media_count??0)}));return ze(n,o)}async function $r(e,t=!1){if(!e)return[];let n=`favorites:items:${e}`;if(!t){let r=Be(n,He.favorites);if(r)return r}let o=((await ae(`https://api.bilibili.com/x/v3/fav/resource/list?media_id=${encodeURIComponent(e)}&pn=1&ps=20&platform=web`))?.data?.medias||[]).map(r=>({id:r.id,bvid:r.bvid||"",title:r.title||"",cover:Qe(r.cover,"@320w_200h_1c.webp"),duration:qt(r.duration),authorName:r.upper?.name||"",url:r.bvid?`https://www.bilibili.com/video/${r.bvid}`:`https://www.bilibili.com/video/av${r.id}`}));return ze(n,o)}async function Hr(e=!1){let t="watchlater";if(!e){let o=Be(t,He.watchlater);if(o)return o}let i=((await ae("https://api.bilibili.com/x/v2/history/toview/web"))?.data?.list||[]).slice(0,24).map(o=>({aid:o.aid,bvid:o.bvid||"",title:o.title||"",cover:Qe(o.pic,"@320w_200h_1c.webp"),duration:qt(o.duration),progressPercent:Kr(o.progress,o.duration),authorName:o.owner?.name||"",url:o.bvid?`https://www.bilibili.com/list/watchlater?bvid=${o.bvid}`:`https://www.bilibili.com/list/watchlater?oid=${o.aid}`}));return ze(t,i)}async function Br(e){let t=Zi();if(!t||!e)return!1;let n=new URLSearchParams({bvid:e,csrf:t}).toString();return(await ae("https://api.bilibili.com/x/v2/history/toview/add",{method:"POST",body:n,contentType:"application/x-www-form-urlencoded"}))?.code===0?(Cn("watchlater"),!0):!1}async function zr(e){let t=Zi();if(!t||!e)return!1;let n=new URLSearchParams({aid:String(e),csrf:t}).toString();return(await ae("https://api.bilibili.com/x/v2/history/toview/del",{method:"POST",body:n,contentType:"application/x-www-form-urlencoded"}))?.code===0?(Cn("watchlater"),!0):!1}async function Ur(e=!1){let t="history";if(!e){let o=Be(t,He.history);if(o)return o}let i=((await ae("https://api.bilibili.com/x/web-interface/history/cursor?ps=30&type=all"))?.data?.list||[]).map(o=>{let r=o.history||{},s=o.uri||"";s||(r.bvid?s=`https://www.bilibili.com/video/${r.bvid}`:r.business==="pgc"&&r.epid?s=`https://www.bilibili.com/bangumi/play/ep${r.epid}`:r.business==="live"&&r.oid?s=`https://live.bilibili.com/${r.oid}`:r.business==="article"&&r.oid?s=`https://www.bilibili.com/read/cv${r.oid}`:s="https://www.bilibili.com/account/history");let a=o.cover||o.covers?.[0]||"";return{id:`${r.business||"v"}-${r.oid||r.bvid||o.view_at}`,bvid:r.bvid||"",title:o.title||"",cover:Qe(a,"@320w_200h_1c.webp"),authorName:o.author_name||"",badge:o.badge||"",duration:qt(o.duration),progressText:Al(o.progress,o.duration),progressPercent:Kr(o.progress,o.duration),viewTime:Ml(o.view_at),url:s}});return ze(t,i)}async function jr(e=!1){let t="live";if(!e){let o=Be(t,He.live);if(o)return o}let i=((await ae("https://api.live.bilibili.com/xlive/web-ucenter/user/following?page=1&page_size=24&ignoreRecord=1&hit_ab=true"))?.data?.list||[]).filter(o=>Number(o.live_status)===1).slice(0,12).map(o=>({roomid:o.roomid,uname:o.uname||"",title:o.title||"",face:Qe(o.face,"@96w_96h_1c.webp"),area:o.area_name_v2||"",url:`https://live.bilibili.com/${o.roomid}`}));return ze(t,i)}async function qr(){let e=Zi();if(!e)return!1;let t=new URLSearchParams({biliCSRF:e}).toString();return(await ae("https://passport.bilibili.com/login/exit/v2",{method:"POST",body:t,contentType:"application/x-www-form-urlencoded"}))?.code===0?(Dr(null).catch(()=>{}),!0):!1}function qt(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=Math.floor(t/3600),i=Math.floor(t%3600/60),o=Math.floor(t%60),r=s=>String(s).padStart(2,"0");return n>0?`${n}:${r(i)}:${r(o)}`:`${r(i)}:${r(o)}`}function Kr(e,t){let n=Number(e),i=Number(t);return n===-1?100:!Number.isFinite(n)||!Number.isFinite(i)||i<=0||n<=0?0:Math.min(100,Math.max(4,Math.round(n/i*100)))}function Al(e,t){let n=Number(e);return n===-1?"\u5DF2\u770B\u5B8C":!Number.isFinite(n)||n<=0?"":Number(t)>0?`${qt(n)} / ${qt(t)}`:qt(n)}function Ml(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t*1e3),i=new Date,o=a=>String(a).padStart(2,"0"),r=`${o(n.getHours())}:${o(n.getMinutes())}`;if(n.toDateString()===i.toDateString())return`\u4ECA\u5929 ${r}`;let s=new Date(i);return s.setDate(i.getDate()-1),n.toDateString()===s.toDateString()?`\u6628\u5929 ${r}`:`${n.getMonth()+1}-${n.getDate()} ${r}`}var Rl=["placeholder"],Pl={type:"submit",class:"bh-search-btn","aria-label":"\u641C\u7D22"},Il={key:0,class:"bh-suggest-list"},Ll=["onClick"],Fl={key:0,class:"bh-search-section"},$l={class:"bh-section-head"},Hl={class:"bh-history-tags"},Bl=["onClick"],zl={class:"bh-history-label"},Ul=["aria-label","onClick"],jl={class:"bh-search-section"},ql={key:0,class:"bh-state-box"},Kl={key:1,class:"bh-trending-grid"},Wl=["onClick"],Gl={class:"bh-trending-text"},Yl={key:2,class:"bh-state-box"},Wr={__name:"SearchBar",props:{openInNewTab:{type:Boolean,default:!1},isVideoPage:{type:Boolean,default:!1}},setup(e){let t=e,n=U(null),i=U(null),o=U(null),r=U(""),s=U(""),a=U(!1),u=U(!1),g=U("\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B"),p=U(""),l=U(""),C=U([]),A=U([]),$=U([]),D=U(-1),G=U(!1),S=ii(),B=null,P=0,Ve=!1;function ne(T){if(!T||typeof T!="string")return"";let N=T.trim();N.startsWith("//")&&(N="https:"+N);try{let V=new URL(N);if((V.protocol==="https:"||V.protocol==="http:")&&(V.hostname==="bilibili.com"||V.hostname.endsWith(".bilibili.com")))return V.href}catch{return""}return""}function ve(){if(location.hostname==="search.bilibili.com"){let N=new URLSearchParams(location.search).get("keyword");N&&(r.value=N,s.value=N)}}let ft=!1;function Ue(T,N){if(N!=="local"||!T[ut])return;ft=!0;let V=T[ut].newValue;C.value=Array.isArray(V)?V:[]}async function de(){if(Ve)return;Ve=!0,G.value=!0,chrome.storage.onChanged.addListener(Ue),kn().then(V=>{ft||(C.value=V)}).catch(()=>{});let[T,N]=await Promise.allSettled([Mr(),Qi()]);T.status==="fulfilled"&&(A.value=T.value),N.status==="fulfilled"&&N.value&&(g.value=N.value.showName||g.value,p.value=N.value.keyword||"",l.value=ne(N.value.url)),G.value=!1}function et(){Bt(()=>{o.value&&ni(o.value)})}function je(){a.value||(a.value=!0,document.addEventListener("pointerdown",gt,!0),et()),de()}function tt(){a.value||(je(),mt(0))}function ht(){clearTimeout(B),P+=1,$.value=[],D.value=-1}function Ce(){a.value&&(a.value=!1,document.removeEventListener("pointerdown",gt,!0)),ht()}function pt(T){T.isComposing||(a.value||je(),mt(180))}function mt(T){ht(),s.value=r.value;let N=s.value.trim();if(!N){et();return}let V=P;B=setTimeout(async()=>{try{let pe=await Rr(N);P===V&&s.value.trim()===N&&($.value=pe,pe.length&&et())}catch{P===V&&($.value=[])}},T)}function Ae(T,N){let V=(N||"").trim();if(!V)return[{text:T,match:!1}];let pe=T.toLowerCase(),c=V.toLowerCase(),h=pe.indexOf(c);return h<0?[{text:T,match:!1}]:[...h>0?[{text:T.slice(0,h),match:!1}]:[],{text:T.slice(h,h+V.length),match:!0},...h+V.length<T.length?[{text:T.slice(h+V.length),match:!1}]:[]]}function ye(T){t.isVideoPage||t.openInNewTab?window.open(T,"_blank","noopener"):location.href=T}async function Oe(T){let N=(T??r.value).trim();if(!N){if(l.value){Ce(),ye(l.value);return}let V=p.value.trim();if(!V)return;r.value=V,s.value=V,await eo(V),Ce(),ye(`https://search.bilibili.com/all?keyword=${encodeURIComponent(V)}`);return}r.value=N,s.value=N,await eo(N),Ce(),ye(`https://search.bilibili.com/all?keyword=${encodeURIComponent(N)}`)}function bt(){r.value="",s.value="",ht(),i.value?.focus(),tt(),et()}async function Nt(T){await Pr(T)}async function nt(){await Ir()}function _e(T){return u.value||T.isComposing||T.keyCode===229}function it(T){if(S.onKeydown(T),!_e(T)){if(T.key==="Escape"){T.preventDefault(),Ce(),i.value?.blur();return}if(T.key==="Enter"){if(T.preventDefault(),T.repeat)return;D.value>=0&&$.value[D.value]?Oe($.value[D.value].value):Oe();return}if($.value.length){if(T.key==="ArrowDown"){T.preventDefault();let N=D.value<0?0:Math.min($.value.length-1,D.value+1);D.value=N,r.value=$.value[N].value}else if(T.key==="ArrowUp")if(T.preventDefault(),D.value<=0)D.value=-1,r.value=s.value;else{let N=D.value-1;D.value=N,r.value=$.value[N].value}}}}function Kt(T){S.onBlur();let N=T.relatedTarget;(!N||!n.value?.contains(N))&&Ce()}function gt(T){if(!a.value)return;let N=T.composedPath?.()||[];n.value&&!N.includes(n.value)&&Ce()}let qe=se(()=>s.value.trim().length>0),ot=se(()=>qe.value&&$.value.length>0),Ke=se(()=>a.value&&(!qe.value||$.value.length>0));return wn(()=>{ve();let T=()=>{Qi().then(N=>{N?.showName&&(g.value=N.showName),N?.keyword&&(p.value=N.keyword),N?.url&&(l.value=ne(N.url))}).catch(()=>{})};typeof requestIdleCallback=="function"?requestIdleCallback(T):setTimeout(T,300)}),Yn(()=>{Ve&&chrome.runtime?.id&&chrome.storage.onChanged.removeListener(Ue),ht(),S.onBlur(),document.removeEventListener("pointerdown",gt,!0)}),(T,N)=>(b(),v("div",{ref_key:"rootRef",ref:n,class:"bh-search-wrap",onFocusout:Kt},[f("form",{class:W(["bh-search-box",{"is-focused":a.value}]),role:"search",onSubmit:N[6]||(N[6]=$e(V=>Oe(),["prevent"]))},[Wn(f("input",{ref_key:"inputRef",ref:i,"onUpdate:modelValue":N[0]||(N[0]=V=>r.value=V),class:"bh-search-input",type:"text",inputmode:"search",enterkeyhint:"search",accesskey:"s",maxlength:"100",autocomplete:"off",placeholder:g.value,"aria-label":"\u641C\u7D22 B \u7AD9\u5185\u5BB9",onFocus:tt,onClick:tt,onInput:pt,onCompositionstart:N[1]||(N[1]=V=>u.value=!0),onCompositionend:N[2]||(N[2]=V=>u.value=!1),onKeydown:it,onKeypress:N[3]||(N[3]=(...V)=>ie(S).onKeypress&&ie(S).onKeypress(...V)),onKeyup:N[4]||(N[4]=(...V)=>ie(S).onKeyup&&ie(S).onKeyup(...V))},null,40,Rl),[[ti,r.value]]),r.value?(b(),v("button",{key:0,type:"button",class:"bh-search-clear","aria-label":"\u6E05\u7A7A\u641C\u7D22\u8BCD",onMousedown:N[5]||(N[5]=$e(()=>{},["prevent"])),onClick:bt},[Y(ue,{name:"close",size:14})],32)):R("v-if",!0),f("button",Pl,[Y(ue,{name:"search",size:16})])],34),Ke.value?(b(),v("div",{key:0,ref_key:"panelRef",ref:o,class:"bh-search-panel"},[ot.value?(b(),v("div",Il,[(b(!0),v(I,null,ce($.value,(V,pe)=>(b(),v("button",{key:V.value,type:"button",class:W(["bh-suggest-item",{"is-active":pe===D.value}]),onMousedown:N[7]||(N[7]=$e(()=>{},["prevent"])),onClick:c=>Oe(V.value)},[Y(ue,{name:"search",size:14}),f("span",null,[(b(!0),v(I,null,ce(Ae(V.value,s.value),(c,h)=>(b(),v("span",{key:h,class:W({"bh-suggest-hl":c.match})},F(c.text),3))),128))])],42,Ll))),128))])):(b(),v(I,{key:1},[C.value.length?(b(),v("div",Fl,[f("div",$l,[N[12]||(N[12]=f("span",{class:"bh-section-title"},"\u641C\u7D22\u5386\u53F2",-1)),f("button",{type:"button",class:"bh-text-btn",onMousedown:N[8]||(N[8]=$e(()=>{},["prevent"])),onClick:nt},"\u6E05\u7A7A",32)]),f("div",Hl,[(b(!0),v(I,null,ce(C.value,V=>(b(),v("span",{key:V,class:"bh-history-tag"},[f("button",{type:"button",class:"bh-history-btn",onMousedown:N[9]||(N[9]=$e(()=>{},["prevent"])),onClick:pe=>Oe(V)},[f("span",zl,F(V),1)],40,Bl),f("button",{type:"button",class:"bh-history-del","aria-label":`\u5220\u9664\u641C\u7D22\u5386\u53F2 ${V}`,onMousedown:N[10]||(N[10]=$e(()=>{},["prevent"])),onClick:pe=>Nt(V)}," \xD7 ",40,Ul)]))),128))])])):R("v-if",!0),f("div",jl,[N[13]||(N[13]=f("div",{class:"bh-section-head"},[f("span",{class:"bh-section-title"},"bilibili \u70ED\u641C")],-1)),G.value&&!A.value.length?(b(),v("div",ql,"\u6B63\u5728\u52A0\u8F7D\u70ED\u641C...")):A.value.length?(b(),v("div",Kl,[(b(!0),v(I,null,ce(A.value,V=>(b(),v("button",{key:V.keyword+V.rank,type:"button",class:"bh-trending-item",onMousedown:N[11]||(N[11]=$e(()=>{},["prevent"])),onClick:pe=>Oe(V.keyword)},[f("span",{class:W(["bh-rank",{"is-top":V.rank<=3}])},F(V.rank),3),f("span",Gl,F(V.showName),1)],40,Wl))),128))])):(b(),v("div",Yl,"\u6682\u65E0\u70ED\u641C\u6570\u636E"))])],64))],512)):R("v-if",!0)],544))}};var Zl={class:"bh-user-head"},Jl=["href","target"],Xl=["src","alt"],Ql={class:"bh-user-name"},ec={class:"bh-user-badges"},tc={key:0,class:"bh-vip-pill"},nc={class:"bh-lv-pill"},ic={class:"bh-exp-box"},oc={class:"bh-exp-row"},rc={class:"bh-exp-bar"},sc={class:"bh-coins-row"},ac={class:"bh-coins-val"},lc={class:"bh-coins-val"},cc={class:"bh-stats-grid"},uc=["href","target"],dc={class:"bh-stat-num"},fc=["href","target"],hc={class:"bh-stat-num"},pc=["href","target"],mc={class:"bh-stat-num"},bc={class:"bh-user-links"},gc=["target"],vc=["target"],yc=["target"],_c=["disabled"],wc={key:1,class:"bh-state-box"},Gr={__name:"UserCard",props:{user:{type:Object,required:!0},stat:{type:Object,default:null},target:{type:String,default:"_self"},align:{type:String,default:"right"}},setup(e){let t=e,n=U(!1),i=se(()=>t.user?.isLogin?t.user.level>=6||!t.user.nextExp?100:Math.min(100,Math.max(2,Math.round(t.user.currentExp/t.user.nextExp*100))):0),o=se(()=>t.user?.mid?`https://space.bilibili.com/${t.user.mid}`:"https://space.bilibili.com/");function r(a){let u=Number(a??0);return Number.isFinite(u)?u>=1e4?(u/1e4).toFixed(1).replace(/\.0$/,"")+"\u4E07":String(u):"-"}async function s(){if(!n.value){n.value=!0;try{await qr()&&location.reload()}finally{n.value=!1}}}return(a,u)=>(b(),v("div",{class:W(["bh-panel bh-user-panel",e.align==="left"?"bh-panel-left":"bh-panel-right"])},[e.user.isLogin?(b(),v(I,{key:0},[f("div",Zl,[f("a",{href:o.value,target:e.target},[e.user.face?(b(),v("img",{key:0,class:"bh-user-avatar-lg",src:e.user.face,alt:e.user.uname,referrerpolicy:"no-referrer"},null,8,Xl)):R("v-if",!0)],8,Jl),f("div",Ql,F(e.user.uname),1),f("div",ec,[e.user.isVip?(b(),v("span",tc,F(e.user.vipLabel||"\u5927\u4F1A\u5458"),1)):R("v-if",!0),f("span",nc,"LV"+F(e.user.level),1)]),f("div",ic,[f("div",oc,[f("span",null,"\u5F53\u524D\u6210\u957F "+F(e.user.currentExp),1),f("span",null,F(e.user.level>=6?"\u5DF2\u6EE1\u7EA7":`\u4E0B\u4E00\u7EA7 ${e.user.nextExp}`),1)]),f("div",rc,[f("div",{class:"bh-exp-fill",style:De({width:i.value+"%"})},null,4)])])]),f("div",sc,[f("span",null,[u[0]||(u[0]=Xn("\u786C\u5E01",-1)),f("strong",ac,F(e.user.money),1)]),f("span",null,[u[1]||(u[1]=Xn("B\u5E01",-1)),f("strong",lc,F(e.user.bcoin),1)])]),f("div",cc,[f("a",{class:"bh-stat-item",href:`${o.value}/fans/follow`,target:e.target},[f("span",dc,F(e.stat?r(e.stat.following):"-"),1),u[2]||(u[2]=f("span",{class:"bh-stat-label"},"\u5173\u6CE8",-1))],8,uc),f("a",{class:"bh-stat-item",href:`${o.value}/fans/fans`,target:e.target},[f("span",hc,F(e.stat?r(e.stat.follower):"-"),1),u[3]||(u[3]=f("span",{class:"bh-stat-label"},"\u7C89\u4E1D",-1))],8,fc),f("a",{class:"bh-stat-item",href:`${o.value}/dynamic`,target:e.target},[f("span",mc,F(e.stat?r(e.stat.dynamicCount):"-"),1),u[4]||(u[4]=f("span",{class:"bh-stat-label"},"\u52A8\u6001",-1))],8,pc)]),f("div",bc,[f("a",{class:"bh-menu-row",href:"https://account.bilibili.com/account/home",target:e.target},[...u[5]||(u[5]=[f("span",null,"\u4E2A\u4EBA\u4E2D\u5FC3",-1),f("span",null,"\u203A",-1)])],8,gc),f("a",{class:"bh-menu-row",href:"https://member.bilibili.com/platform/upload-manager/article",target:e.target},[...u[6]||(u[6]=[f("span",null,"\u6295\u7A3F\u7BA1\u7406",-1),f("span",null,"\u203A",-1)])],8,vc),f("a",{class:"bh-menu-row",href:"https://account.bilibili.com/big",target:e.target},[...u[7]||(u[7]=[f("span",null,"\u5927\u4F1A\u5458\u4E2D\u5FC3",-1),f("span",null,"\u203A",-1)])],8,yc),f("button",{type:"button",class:"bh-menu-row is-danger",disabled:n.value,onClick:s},[f("span",null,F(n.value?"\u6B63\u5728\u9000\u51FA...":"\u9000\u51FA\u767B\u5F55"),1),u[8]||(u[8]=f("span",null,"\u238B",-1))],8,_c)])],64)):(b(),v("div",wc,[...u[9]||(u[9]=[f("div",{style:{"font-weight":"600",color:"var(--bh-text-1)","font-size":"14px"}},"\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4F53\u9A8C",-1),f("div",null,"\u540C\u6B65\u5173\u6CE8\u52A8\u6001\u3001\u6536\u85CF\u5939\u3001\u7A0D\u540E\u518D\u770B\u4E0E\u5386\u53F2\u8FDB\u5EA6",-1),f("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))],2))}};var xc={"aria-hidden":"true",style:{position:"absolute",width:"0",height:"0",overflow:"hidden"}},Yr=Object.assign({name:"CategoryIconsSprite"},{__name:"CategoryIconsSprite",setup(e){return(t,n)=>(b(),v("svg",xc,[...n[0]||(n[0]=[xn('<symbol id="header-icon-live" viewBox="0 0 1024 1024"><path d="M392.448 275.911a92.416 92.416 0 1 1-184.832 0 92.416 92.416 0 0 1 184.832 0" fill="#23ADE5"></path><path d="m826.624 464.583-63.744 36.864v-48.64a72.206 72.206 0 0 0-71.68-71.936H190.72a72.192 72.192 0 0 0-71.936 71.936v295.424a71.936 71.936 0 0 0 71.936 71.936H691.2a71.936 71.936 0 0 0 71.936-71.936v-23.808l63.488 37.888a51.2 51.2 0 0 0 76.8-44.544V508.871a51.2 51.2 0 0 0-76.8-44.288m-253.696-95.232c79.46.142 143.986-64.156 144.128-143.616.142-79.46-64.156-143.986-143.616-144.128-79.26-.142-143.701 63.858-144.128 143.104-.427 79.46 63.644 144.213 143.104 144.64h.512" fill="#48CFE5"></path><path d="m425.216 512.967 124.16 71.936a25.6 25.6 0 0 1 0 42.496l-124.16 71.68a25.6 25.6 0 0 1-37.12-21.248v-143.36a25.6 25.6 0 0 1 37.12-21.504" fill="#FDDE80"></path></symbol><symbol id="header-icon-anime" viewBox="0 0 1024 1024"><path d="m588.8 359.68-12.032-7.424L727.04 145.664a30.976 30.976 0 0 0-51.2-36.352l-153.6 210.176L281.6 170.24a30.976 30.976 0 1 0-33.024 52.736L486.4 369.92l-22.784 31.488a30.976 30.976 0 1 0 51.2 36.352l25.6-35.072 16.128 9.728A30.976 30.976 0 1 0 588.8 359.68zM710.4 850.688a53.248 53.248 0 1 0 106.496 0 53.248 53.248 0 1 0-106.496 0ZM261.12 797.44a53.248 53.248 0 1 0 53.504 53.248 53.248 53.248 0 0 0-53.504-53.248z" fill="#FB813A"></path><path d="M234.24 314.368h556.288q92.928 0 92.928 92.928V768q0 92.928-92.928 92.928H234.24q-92.928 0-92.928-92.928V407.296q0-92.928 92.928-92.928Z" fill="#FDDE80"></path><path d="M392.192 575.232a128.256 128.256 0 1 0 256.512 0 128.256 128.256 0 1 0-256.512 0Z" fill="#FFF"></path><path d="M476.928 546.56c0-26.88 19.2-37.632 42.24-25.6l49.664 28.672a25.6 25.6 0 0 1 0 48.64l-49.664 28.672c-23.04 13.568-42.24 2.56-42.24-24.32z" fill="#FB813A"></path></symbol><symbol id="header-icon-movie" viewBox="0 0 1024 1024"><path d="M954.624 452.864H919.04v-168.96a37.376 37.376 0 0 0-25.6-36.608 36.608 36.608 0 0 0-46.592 34.304v170.24H199.936V282.88a37.632 37.632 0 0 0-25.6-36.608A36.352 36.352 0 0 0 128 281.6v170.24H92.16a15.616 15.616 0 0 0-15.36 15.872V550.4a15.36 15.36 0 0 0 15.36 15.616h26.88v85.248a135.68 135.68 0 0 0 134.4 136.192h114.432a135.68 135.68 0 0 0 134.4-136.192v-20.992a7.936 7.936 0 0 1 7.68-7.936h25.6a7.68 7.68 0 0 1 7.68 7.936v20.992a135.936 135.936 0 0 0 134.4 136.192H793.6A135.68 135.68 0 0 0 928 651.264v-85.248h25.6a15.36 15.36 0 0 0 15.36-15.616v-81.664a15.616 15.616 0 0 0-15.36-15.872" fill="#E5E6E6"></path><path d="M361.216 727.552h-102.4A87.296 87.296 0 0 1 172.8 640v-79.872a61.184 61.184 0 0 1 60.416-61.44h153.6a61.184 61.184 0 0 1 60.416 61.44V640a87.296 87.296 0 0 1-86.528 87.552" fill="#FF5C7A"></path><path d="M685.568 727.552h102.4A87.296 87.296 0 0 0 873.984 640v-79.872a61.184 61.184 0 0 0-60.416-61.44h-153.6a61.184 61.184 0 0 0-60.416 61.44V640a87.296 87.296 0 0 0 86.528 87.552" fill="#2CBAE5"></path></symbol><symbol id="header-icon-guochuang" viewBox="0 0 1024 1024"><path d="M873.472 321.792c-46.08-46.592-102.4-73.472-161.536-40.192a177.152 177.152 0 0 0-51.2-161.536s-83.456 107.52-15.104 219.648c-12.288 13.568-24.32 27.136-36.352 39.424-26.88 27.136 14.592 69.12 41.216 41.984l68.608-69.632c40.704-40.96 76.8-23.808 112.896 12.288 26.624 26.88 68.096-15.104 41.472-41.984z" fill="#58D598"></path><path d="M705.024 344.576a189.696 189.696 0 0 0-270.848 0 195.072 195.072 0 0 0-41.216 62.464 249.088 249.088 0 0 0-177.664 74.496 256 256 0 0 0 0 359.68 248.576 248.576 0 0 0 354.816 0 256 256 0 0 0 73.472-179.2 190.976 190.976 0 0 0 61.44-41.728 195.84 195.84 0 0 0 0-275.712z" fill="#FF5C7A"></path><path d="M514.304 808.704a187.136 187.136 0 0 1-267.264-5.12 193.536 193.536 0 0 1 5.12-271.104s-45.056 120.832 43.776 214.272a210.176 210.176 0 0 0 218.368 61.952" fill="#F14767"></path></symbol><symbol id="header-icon-tv" viewBox="0 0 1024 1024"><path d="M271.616 247.808a212.224 212.224 0 0 0-49.664 172.8l25.6 126.72c56.832 21.76 60.16 87.552 67.328 149.248a1167.872 1167.872 0 0 1 190.208-14.08 1247.488 1247.488 0 0 1 196.096 14.08c7.68-61.696 4.352-126.72 59.904-148.736l25.6-128a211.712 211.712 0 0 0-49.92-172.288 218.624 218.624 0 0 0-165.12-74.752H436.736a218.624 218.624 0 0 0-165.12 74.752" fill="#FFB161"></path><path d="m505.088 412.672-34.816-34.56a19.456 19.456 0 0 0-27.392 27.392l25.6 25.6-25.6 25.6a19.456 19.456 0 0 0 27.392 27.392l34.816-34.56 35.072 34.56a18.688 18.688 0 0 0 13.568 5.632 19.456 19.456 0 0 0 13.824-33.024l-25.6-25.6 25.6-25.6a19.456 19.456 0 0 0-13.824-33.024 18.688 18.688 0 0 0-13.568 5.632z" fill="#FFE494"></path><path d="M822.016 482.56a130.816 130.816 0 0 0-133.888 128v68.864L320 680.96v-69.376a130.304 130.304 0 0 0-120.32-128h-13.568A81.92 81.92 0 0 0 102.4 563.2a76.8 76.8 0 0 0 0 13.312 79.104 79.104 0 0 0 38.912 54.784l8.96 4.352h2.304a25.6 25.6 0 0 1 15.36 22.016v63.744a112.384 112.384 0 0 0 80.896 105.472 51.2 51.2 0 0 0 98.816 5.888h313.088a51.2 51.2 0 0 0 98.816-5.888 112.384 112.384 0 0 0 79.104-105.472v-70.656a25.6 25.6 0 0 1 8.192-11.52h1.536l4.608-2.816a80.384 80.384 0 0 0 51.2-61.44v-12.032a81.92 81.92 0 0 0-83.712-79.616" fill="#FB952C"></path></symbol><symbol id="header-icon-zongyi" viewBox="0 0 1024 1024"><path d="M25.115 625.015c127-67.634 201.653-43.033 188.69 73.103l-.724 5.894c-13.961 104.648 52.674 162.367 81.945 128.3l1.698-2.123a24.976 24.976 0 1 1 40.211 29.646c-28.747 39.012-82.12 39.936-122.33 6.444-39.312-32.768-59.442-90.661-51.95-161.018l1.449-12.088.8-7.992c3.695-46.13-12.14-59.967-61.416-41.76l-8.517 3.347-9.166 3.922-9.79 4.495-10.49 5.145-11.114 5.695-5.844 3.072a24.976 24.976 0 1 1-23.477-44.082z" fill="#EC0000"></path><path d="m419.355 437.872 237.268 148.256-217.887 254.8a79.922 79.922 0 0 1-103.1 15.835l-18.806-11.738a79.922 79.922 0 0 1-30.97-99.628l133.52-307.525z" fill="#FF5C00"></path><path d="M385.488 416.718 690.49 607.282l-92.335 72.38c-29.621 20.454-77.899 9.74-144.859-32.094-66.984-41.86-97.78-80.572-92.384-116.137l24.576-114.713z" fill="#EC0000"></path><path d="M432.167 681.484a26.524 26.524 0 0 1 6.569 39.187l-19.107 23.577a22.828 22.828 0 0 1-38.412-23.976l12.862-27.499a26.524 26.524 0 0 1 38.088-11.289z" fill="#FFD3A5"></path><path d="M391.831 255.75c-76.025 121.631-39.036 281.9 82.62 357.9 121.656 76.026 281.924 39.038 357.925-82.619 76.026-121.63 39.037-281.9-82.62-357.9-121.655-76.026-281.899-39.037-357.925 82.62z" fill="#FF962A"></path><path d="m749.757 173.106 5.145 3.322a258.997 258.997 0 0 1 112.165 167.336 77.55 77.55 0 0 1-11.413 36.89c-35.066 56.17-139.364 54.271-232.973-4.222-93.584-58.443-140.987-151.377-105.897-207.547 6.894-11.04 16.484-19.856 28.148-26.4a259.047 259.047 0 0 1 204.8 30.621z" fill="#FFB468"></path><path d="M842.317 513.698a264.242 264.242 0 0 1-9.94 17.333c-76.026 121.657-236.27 158.645-357.901 82.645-121.681-76.026-158.67-236.27-82.67-357.926a278.773 278.773 0 0 1 11.24-16.559c-62.44 119.159-23.353 268.139 92.584 340.593 114.713 71.68 263.718 42.883 344.09-62.614l2.597-3.497z" fill="#FF6B18"></path><path d="M380.168 236.694c-49.702 79.522 16.234 210.394 147.231 292.24 131.022 81.87 277.53 83.743 327.23 4.22 16.434-26.299 20.23-58.193 13.188-92.11 13.986 45.955 11.189 90.787-12.138 128.125-58.468 93.559-219.686 98.33-360.049 10.615-140.363-87.715-206.748-234.696-148.28-328.28 23.477-37.588 62.889-59.816 110.717-67.309-33.967 8.492-61.315 25.975-77.9 52.499z" fill="#FFB468"></path><path d="m458.017 184.22 2.298-1.798c-26.824 21.054-43.833 37.338-51.05 48.877-43.858 70.182 17.657 187.742 139.313 263.743 121.657 76.025 253.952 79.572 297.81 9.39 7.742-12.388 14.86-33.642 21.354-63.787 7.143 34.041 3.396 66.085-13.112 92.51-49.702 79.522-196.209 77.673-327.23-4.222-131.023-81.845-196.934-212.717-147.232-292.24 16.584-26.523 43.932-44.006 77.849-52.473z" fill="#FFD3A5"></path></symbol><symbol id="header-icon-documentary" viewBox="0 0 1024 1024"><path d="M404.9 386.765c-70.897-2.565-143.347 12.06-196.65 38.182-48.848 23.963-117.63 89.46-121.928 135.563h735.323c-3.217 0-12.015-9.428-14.738-11.52-5.017-3.825-9.742-7.808-14.76-11.543-11.902-8.91-24.66-16.897-37.147-24.975a1040.175 1040.175 0 0 0-77.063-45.585c-52.47-27.945-107.865-50.805-165.69-65.002a533.88 533.88 0 0 0-107.347-15.12" fill="#47CFE5"></path><path d="M744.605 489.163c-12.713 32.31-136.71 36.765-181.395 36.765H137.802c-15.232 0-29.767 5.197-39.757 14.265-9.9 8.977-14.107 20.767-11.7 32.355 0 .112 0 .27.09.337 9.293 43.672 35.73 83.34 76.365 114.683 1.62 1.26 3.263 2.52 4.928 3.735 106.74 78.457 292.522 81.157 423.45 43.875 41.445-11.79 80.865-28.17 115.177-49.635 38.992-24.39 78.795-57.308 102.308-91.733 3.465-5.062 41.22-61.177 41.962-60.885l-106.02-43.762z" fill="#47CFE5"></path><path d="m918.058 505.317-29.88-17.077a75.082 75.082 0 0 0-70.11-2.138 75.375 75.375 0 0 0-37.418-59.354l-29.925-17.078a11.453 11.453 0 0 0-15.66 4.275l-7.83 13.703a59.063 59.063 0 0 0 21.96 80.572l15.795 9.045a.045.045 0 0 1-.045.045l51.48 29.43.045-.045 17.46 9.99a59.085 59.085 0 0 0 80.573-21.938l7.83-13.725a11.543 11.543 0 0 0-4.275-15.705" fill="#2BBAE4"></path><path d="M654.515 712.497C351.327 720.867 266.3 564.425 266.3 564.425H85.782a31.995 31.995 0 0 0 .63 8.46c9.293 43.672 35.73 83.34 76.365 114.683 1.62 1.282 3.263 2.52 4.928 3.735 106.717 78.457 292.5 81.18 423.428 43.875a509.692 509.692 0 0 0 63.382-22.68" fill="#E5E6E6"></path><path d="M654.515 712.497c-65.16 1.8-120.15-4.41-166.567-14.242-49.005-10.373-26.168 59.31-3.218 56.79 37.485-4.072 73.665-10.598 106.403-19.913a502.358 502.358 0 0 0 63.382-22.635" fill="#E4E5E4"></path><path d="M407.127 674.923c21.578 69.84 69.705 117.652 116.775 113.647 3.735-.338 6.233-4.072 5.513-7.74L504.98 655.212a5.715 5.715 0 0 0-6.682-4.5l-86.715 16.898a5.782 5.782 0 0 0-4.455 7.313" fill="#47CFE5"></path><path d="M441.238 614.712a29.295 29.295 0 1 1-58.613.023 29.295 29.295 0 0 1 58.612-.022" fill="#0099BC"></path><path d="M252.597 310.467a64.282 64.282 0 0 1 64.305-64.102c18.81 0 35.73 8.122 47.52 21.127a64.17 64.17 0 0 1 111.713 42.975 16.56 16.56 0 0 1-16.582 16.583 16.56 16.56 0 0 1-16.605-16.583 31.05 31.05 0 0 0-61.988-2.16h-.18l.113 77.468a16.582 16.582 0 1 1-33.188 0v-75.397c0-17.033-13.928-30.938-30.96-30.938a31.05 31.05 0 0 0-31.027 31.027 16.56 16.56 0 1 1-33.12 0" fill="#47CFE5"></path><path d="M364.332 408.027a22.253 22.253 0 0 1-22.207-22.23V310.4a25.358 25.358 0 1 0-50.715.09 22.23 22.23 0 0 1-44.415 0c0-38.453 31.365-69.75 69.907-69.75a69.75 69.75 0 0 1 47.52 18.765 70.2 70.2 0 0 1 47.61-18.765c38.453 0 69.75 31.297 69.75 69.75a22.23 22.23 0 0 1-44.437 0 25.425 25.425 0 0 0-50.738-1.778l-.157 2.385.09 74.7a22.253 22.253 0 0 1-22.208 22.23zm-47.542-134.19c20.16 0 36.562 16.403 36.562 36.563v75.42a10.98 10.98 0 1 0 21.915 0l-.09-83.093h.923a36.742 36.742 0 0 1 35.82-28.867c20.205 0 36.653 16.447 36.653 36.652a10.98 10.98 0 0 0 21.937 0c0-32.265-26.235-58.5-58.5-58.5-16.448 0-32.288 7.02-43.447 19.305l-4.163 4.545-4.162-4.612a58.635 58.635 0 0 0-43.336-19.283 58.635 58.635 0 0 0-58.657 58.5 10.957 10.957 0 0 0 21.915 0 36.675 36.675 0 0 1 36.63-36.63z" fill="#47CFE5"></path><path d="M389.87 621.283h-66.33a47.79 47.79 0 0 1-35.032-15.593l-23.715-25.695a28.575 28.575 0 0 0-20.88-9.293H91.048a6.525 6.525 0 1 1 0-13.095h152.887c11.453 0 22.567 4.928 30.488 13.523l23.715 25.718c6.66 7.2 15.93 11.34 25.425 11.34h66.33a6.525 6.525 0 1 1-.023 13.095" fill="#0099BC"></path></symbol><symbol id="header-icon-douga" viewBox="0 0 1024 1024"><path d="M273.408 166.912h477.696c58.368 0 105.984 47.616 105.984 105.984v477.696c0 58.368-47.616 105.984-105.984 105.984H273.408c-58.368 0-105.984-47.616-105.984-105.984V273.408c-.512-58.368 47.616-106.496 105.984-106.496z" fill="#7B78EB"></path><path d="M512 525.312v98.816c33.28-14.848 72.704.512 87.552 33.792 14.848 33.28-.512 72.704-33.792 87.552-16.896 7.68-35.84 7.68-53.248 0v111.616H273.408c-58.368 0-105.984-47.616-105.984-105.984V512H304.64c-21.504 19.456-24.064 53.248-4.608 74.752 19.456 21.504 53.248 24.064 74.752 4.608 21.504-18.944 24.064-53.248 4.608-74.752L374.784 512H512v-40.96c-4.096.512-9.216.512-13.312 0-51.2 0-86.016-47.616-86.016-105.984s20.992-108.032 86.016-108.032H512v-90.112h238.592c58.368 0 105.984 47.616 105.984 105.984V524.8H735.744c20.992-23.552 19.456-59.392-3.584-80.896-23.552-20.992-59.392-19.456-80.896 3.584-19.968 21.504-19.968 55.296 0 76.8H512z" fill="#9796ED"></path><path d="M512 525.312v98.816l13.312-4.096c35.84-7.68 72.704 15.872 79.872 52.224 7.68 35.84-18.432 72.192-54.272 78.848-4.096 1.024-8.704 1.024-13.312 1.024-9.216 0-16.384-3.072-25.088-6.144V857.6h-14.336V724.992l18.432 8.192c27.136 11.776 58.368-.512 70.144-27.648 11.776-27.136-.512-58.368-27.648-70.144-13.312-5.632-28.672-5.632-42.496 0l-18.432 8.192v-117.76h-98.304c14.848 33.28-.512 72.704-33.792 87.552-33.28 14.848-72.704-.512-87.552-33.792-7.68-16.896-7.68-35.84 0-53.248H166.912V512h137.216c-21.504 19.456-24.064 53.248-4.608 74.752 19.456 21.504 53.248 24.064 74.752 4.608 21.504-19.456 24.064-53.248 4.608-74.752L374.272 512H512v-39.936h-13.312c-51.2 0-86.016-47.104-86.016-105.984s20.992-109.568 86.016-109.568H512v-89.6h13.312v105.984h-26.624c-49.664 0-73.216 33.28-73.216 94.208 0 53.248 30.72 92.672 73.216 92.672 3.584.512 7.68.512 11.264 0l15.36-2.048V512h102.912c-13.824-35.84 4.096-76.8 40.448-90.624 35.84-13.824 76.8 4.096 90.624 40.448 6.144 15.872 6.144 33.792 0 50.176h97.792v13.312H736.256c20.992-23.552 19.456-59.392-3.584-80.896-23.552-20.992-59.392-19.456-80.896 3.584-19.968 21.504-19.968 55.296 0 76.8H512z" fill="#6A68C6"></path><path d="M444.928 693.248c-23.04 13.312-52.224 5.12-65.024-17.408-4.096-7.68-6.144-15.36-6.144-24.064V392.192c0-26.624 20.992-47.616 47.616-47.616 8.704 0 16.896 2.048 24.576 6.656L667.648 483.84c23.04 13.312 30.208 42.496 16.896 65.024-4.096 6.656-10.24 12.8-16.896 16.896" fill="#FDDE80"></path></symbol><symbol id="header-icon-game" viewBox="0 0 1024 1024"><path d="M256.512 166.144h510.976q90.112 0 90.112 90.112v510.976q0 90.112-90.112 90.112H256.512q-90.112 0-90.112-90.112V256.256q0-90.112 90.112-90.112Z" fill="#58D598"></path><path d="M307.2 325.632h136.448V462.08H307.2zm272.896 0h136.448V462.08H580.096zM443.648 462.336v75.776h-64.256v204.544h59.392V674.56h146.432v68.096h59.136V538.112h-64.256v-75.776H443.648z" fill="#17AD8A"></path></symbol><symbol id="header-icon-kichiku" viewBox="0 0 1024 1024"><path d="M918.784 510.208a187.904 187.904 0 0 0-88.832-159.488 156.416 156.416 0 0 0 1.792-22.016A150.784 150.784 0 0 0 620.8 190.208a151.04 151.04 0 0 0-216.32 0 150.784 150.784 0 0 0-210.944 138.496 156.416 156.416 0 0 0 1.792 22.016 187.648 187.648 0 0 0-13.824 309.504v1.536a215.296 215.296 0 0 0 332.8 179.2 215.04 215.04 0 0 0 332.8-179.2v-2.56a187.904 187.904 0 0 0 71.68-148.992z" fill="#FC6B8A"></path><path d="M680.704 479.744A150.528 150.528 0 0 1 572.672 435.2a150.016 150.016 0 0 1-120.064 0 150.528 150.528 0 0 1-108.032 45.824h-11.264v167.168A166.4 166.4 0 0 0 499.2 814.08h33.536a166.4 166.4 0 0 0 165.888-165.888V478.464a137.216 137.216 0 0 1-17.92 1.28z" fill="#FFF"></path><path d="M476.928 651.264a33.536 33.536 0 1 0 67.072 0 33.536 33.536 0 1 0-67.072 0Z" fill="#E2006C"></path><path d="M635.904 554.496H614.4v-21.504a12.032 12.032 0 0 0-11.776-11.776h-4.864a12.032 12.032 0 0 0-11.776 11.776v21.504h-21.248a11.776 11.776 0 0 0-11.776 11.52v5.12a11.776 11.776 0 0 0 11.776 11.52h21.248v21.504a12.032 12.032 0 0 0 11.776 11.776h4.864A12.032 12.032 0 0 0 614.4 604.16v-21.504h21.248a11.776 11.776 0 0 0 11.776-11.52v-5.12a11.776 11.776 0 0 0-11.52-11.52zm-179.968 0H435.2v-21.504a12.032 12.032 0 0 0-11.776-11.776h-4.864a12.032 12.032 0 0 0-11.776 11.776v21.504H384a11.776 11.776 0 0 0-11.776 11.52v5.12A11.776 11.776 0 0 0 384 582.656h21.248v21.504a12.032 12.032 0 0 0 11.776 11.776h4.864A12.032 12.032 0 0 0 435.2 604.16v-21.504h21.248a11.52 11.52 0 0 0 11.776-11.52v-5.12a11.52 11.52 0 0 0-12.288-11.52z" fill="#FF5C7A"></path><path d="M600.32 651.008a12.288 12.288 0 0 0-12.288 12.544c0 34.048-34.816 61.696-76.8 61.696s-76.8-27.648-76.8-61.696a12.544 12.544 0 1 0-25.6 0c0 47.616 45.824 86.528 102.4 86.528s102.4-38.912 102.4-86.528a12.544 12.544 0 0 0-13.312-12.544z" fill="#EB53A8"></path></symbol><symbol id="header-icon-music" viewBox="0 0 1024 1024"><path d="M881.92 460.8a335.36 335.36 0 0 0-334.336-335.104h-73.216A335.616 335.616 0 0 0 139.776 460.8v313.6a18.688 18.688 0 0 0 18.432 18.688h41.984c13.568 46.336 37.888 80.384 88.576 80.384h98.304a37.376 37.376 0 0 0 37.376-36.864l1.28-284.672a36.864 36.864 0 0 0-37.12-37.12h-99.84a111.616 111.616 0 0 0-51.2 12.8V454.4a242.432 242.432 0 0 1 241.664-241.664h67.328A242.176 242.176 0 0 1 787.968 454.4v74.496a110.592 110.592 0 0 0-54.272-14.08h-99.84a36.864 36.864 0 0 0-37.12 37.12v284.672a37.376 37.376 0 0 0 37.376 36.864h98.304c51.2 0 75.008-34.048 88.576-80.384h41.984a18.688 18.688 0 0 0 18.432-18.688z" fill="#45C7DD"></path><path d="m646.1859999999999 792.7090000000001.274-196.096q.046-32.512 32.558-32.466l1.024.001q32.512.045 32.466 32.557l-.274 196.096q-.045 32.512-32.557 32.467l-1.024-.002q-32.512-.045-32.467-32.557ZM307.26800000000003 792.7349999999999l.274-196.096q.045-32.512 32.557-32.467l1.024.002q32.512.045 32.467 32.557l-.274 196.096q-.045 32.512-32.557 32.466l-1.024-.001q-32.512-.045-32.467-32.557Z" fill="#FF5C7A"></path></symbol><symbol id="header-icon-dance" viewBox="0 0 1024 1024"><path d="M956.672 513.792a476.416 476.416 0 0 0-890.368 0L512 727.296l-95.232 45.568a117.76 117.76 0 0 0 192.256 0L512 727.04z" fill="#FC6B8A"></path><path d="m512 727.296 208.64-99.84a222.976 222.976 0 0 0-416.768 0z" fill="#FFF"></path><path d="m405.453 751.54 541.184-258.586 14.029 29.312-541.184 258.61z" fill="#FF5C7A"></path><path d="m666.624 545.792-18.688-15.36-112.64 135.424L575.488 492.8l-23.552-5.632-40.192 172.544-40.448-172.544-23.808 5.632 40.704 173.056-112.896-135.424-18.688 15.36 111.616 134.144-391.68-186.88L62.72 522.24 603.904 780.8l14.08-29.44-87.552-41.728 136.192-163.84z" fill="#F14767"></path></symbol><symbol id="header-icon-cinephile" viewBox="0 0 1024 1024"><path d="M226.816 201.728h571.136q79.616 0 79.616 79.616v458.24q0 79.616-79.616 79.616H226.816q-79.616 0-79.616-79.616v-458.24q0-79.616 79.616-79.616Z" fill="#9796ED"></path><path d="M222.976 269.312h77.056v57.856h-77.056zm167.168 0H467.2v57.856h-77.056zm167.168 0h77.056v57.856h-77.056zm167.168 0h77.056v57.856H724.48zM222.976 693.76h77.056v57.856h-77.056zm167.168 0H467.2v57.856h-77.056zm167.168 0h77.056v57.856h-77.056zM147.2 375.296h730.368v270.08H147.2z" fill="#7B78EA"></path><path d="m544.721 506.356 2.535-2.535q23.351-23.351 46.703 0l199.664 199.665q23.351 23.351 0 46.703l-2.534 2.534q-23.352 23.351-46.703 0L544.72 553.059q-23.351-23.352 0-46.703Z" fill="#FFD043"></path><path d="M708.352 418.816h-25.6v-24.32a13.568 13.568 0 0 0-13.568-13.568H665.6a13.312 13.312 0 0 0-13.312 13.568v24.32h-25.6a13.568 13.568 0 0 0-13.568 13.568v5.632a13.568 13.568 0 0 0 13.568 13.568h25.6v24.32a13.312 13.312 0 0 0 13.312 13.568h5.632a13.568 13.568 0 0 0 13.568-13.568v-24.32h25.6a13.312 13.312 0 0 0 13.312-13.568v-5.632a13.312 13.312 0 0 0-15.36-13.568zm-190.464 0h-25.6v-24.32a13.312 13.312 0 0 0-13.312-13.568h-5.632a13.568 13.568 0 0 0-13.568 13.568v24.32H435.2a13.312 13.312 0 0 0-13.312 13.568v5.632a13.312 13.312 0 0 0 13.312 13.568h25.6v24.32a13.568 13.568 0 0 0 13.568 13.568H480a13.312 13.312 0 0 0 13.312-13.568v-24.32h25.6a13.312 13.312 0 0 0 13.312-13.568v-5.632a13.312 13.312 0 0 0-14.336-13.568zm-24.32 153.344h-18.432v-18.432a10.24 10.24 0 0 0-10.24-10.24H460.8a10.24 10.24 0 0 0-10.24 10.24v18.432h-18.432a10.24 10.24 0 0 0-10.24 10.24v4.352a10.24 10.24 0 0 0 10.24 10.24h18.432V614.4a10.24 10.24 0 0 0 10.24 10.24h4.352a10.24 10.24 0 0 0 10.24-10.24v-18.432h18.432a10.24 10.24 0 0 0 10.24-10.24v-4.352a10.24 10.24 0 0 0-10.496-9.216z" fill="#FFD778"></path></symbol><symbol id="header-icon-ent" viewBox="0 0 1024 1024"><path d="m570.647 415.186 30.592 30.592q36.204 36.204 0 72.408l-360.59 360.59q-36.204 36.204-72.408 0l-30.593-30.592q-36.203-36.204 0-72.407l360.59-360.591q36.205-36.204 72.409 0Z" fill="#FF8693"></path><path d="m369.92 543.744 137.472-137.472a38.912 38.912 0 0 1 54.528 0l48.384 48.64a38.4 38.4 0 0 1 0 54.528L472.32 647.424z" fill="#FC6376"></path><path d="m298.989 643.872 72.601 72.576q12.855 12.85.004 25.705l-1.628 1.63q-12.85 12.854-25.705.004l-72.602-72.576q-12.854-12.85-.004-25.705l1.629-1.63q12.85-12.854 25.705-.004Z" fill="#FFA9B1"></path><path d="M737.024 547.584a99.328 99.328 0 0 1 62.72-62.72l51.2-13.568A27.136 27.136 0 0 0 864 421.632L826.624 384a98.816 98.816 0 0 1-22.784-85.76l16.896-63.232c7.168-27.136-8.96-43.52-36.096-36.096l-63.232 16.896a98.816 98.816 0 0 1-85.76-23.04l-37.376-36.864a27.136 27.136 0 0 0-49.408 13.312l-13.824 51.2a97.792 97.792 0 0 1-62.464 62.72l-51.2 13.824a27.136 27.136 0 0 0-13.312 49.408L445.44 384a97.536 97.536 0 0 1 23.04 85.504l-16.896 63.232c-7.424 27.392 8.96 43.52 36.096 36.352l63.232-16.896a97.792 97.792 0 0 1 85.76 22.784l37.376 37.376a26.88 26.88 0 0 0 49.408-13.312z" fill="#FDDE80"></path><path d="m886.272 417.536-74.752-75.008 30.464-114.432a41.216 41.216 0 0 0-8.704-41.472 41.728 41.728 0 0 0-41.472-7.424l-114.432 30.72-74.752-76.032a41.728 41.728 0 0 0-39.424-13.312 41.216 41.216 0 0 0-28.416 31.488l-27.392 102.4L404.48 281.6a42.24 42.24 0 0 0-31.744 28.16 42.24 42.24 0 0 0 13.312 40.448l74.752 75.008-30.72 114.432a41.728 41.728 0 0 0 8.96 41.472 37.888 37.888 0 0 0 27.392 10.752 56.832 56.832 0 0 0 14.08-2.048l114.432-30.72 74.752 75.008a45.824 45.824 0 0 0 31.232 14.336 34.304 34.304 0 0 0 8.96 0 41.216 41.216 0 0 0 28.416-31.488l27.392-102.4 102.4-27.392a41.984 41.984 0 0 0 31.488-28.416 40.96 40.96 0 0 0-13.312-41.216zm-84.736-203.52h5.12a16.896 16.896 0 0 1 0 5.12l-25.6 93.696-72.96-73.728zm-32 139.776-34.56 128-128 34.56-102.4-102.4 34.56-128 128-34.56zm-199.424-192c0-2.56 1.792-4.096 1.792-4.608a9.984 9.984 0 0 1 4.096 3.072l59.648 59.648-87.296 23.296zM412.416 323.84 409.6 320a12.8 12.8 0 0 1 4.864-2.048l81.152-21.76L472.064 384zm58.368 230.4a18.944 18.944 0 0 1-5.12 0 17.92 17.92 0 0 1 0-5.12l25.6-93.696L563.2 528.64zm230.4 51.2c0 2.816-1.536 4.096-1.536 4.864a20.992 20.992 0 0 1-4.352-3.328l-59.392-59.392 87.296-23.552zm156.16-156.16-81.152 21.76L799.488 384l59.392 59.392a40.96 40.96 0 0 1 3.328 3.84 12.8 12.8 0 0 1-4.096 2.56z" fill="#FCC029"></path></symbol><symbol id="header-icon-knowledge" viewBox="0 0 1024 1024"><path d="M492.27 147.73A255.343 255.343 0 0 1 627.2 620.261v51.2a37.547 37.547 0 0 1-25.6 34.134H379.733a44.655 44.655 0 0 1-25.6-34.134v-51.2A256.649 256.649 0 0 1 492.271 147.73z" fill="#FFA200"></path><path d="M550.4 534.93v-76.8h51.2c46.61 0 51.2-26.787 51.2-42.668v-128c0-23.116-17.203-42.666-51.2-42.666H388.267c-42.104 0-59.734 21.111-59.734 42.666v76.8h102.4v-68.266H550.4v119.466h-51.2c-60.501-.563-76.8 24.406-76.8 42.667v76.8h128zm-62.669 24.532a59.733 59.733 0 1 1-59.733 59.734 59.733 59.733 0 0 1 59.733-59.734z" fill="#FFF0D3"></path><path d="M354.133 739.738H627.2v8.533a128 128 0 0 1-128 128h-17.067a128 128 0 0 1-128-128v-8.533z" fill="#5FB5EC"></path><path d="M746.667 210.662h119.466a17.067 17.067 0 0 1 0 34.134H746.667a17.067 17.067 0 0 1 0-34.134zM806.4 150.93a17.067 17.067 0 0 1 17.067 17.067v119.466a17.067 17.067 0 0 1-34.134 0V167.996a17.067 17.067 0 0 1 17.067-17.067zM157.867 662.93h119.466a17.067 17.067 0 0 1 0 34.132H157.867a17.067 17.067 0 0 1 0-34.133zm59.733-59.734a17.067 17.067 0 0 1 17.067 17.066V739.73a17.067 17.067 0 0 1-34.134 0V620.262a17.067 17.067 0 0 1 17.067-17.066z" fill="#FFE074"></path><path d="M200.533 662.938h34.134v34.133h-34.134zM789.333 210.67h34.134v34.134h-34.134z" fill="#FFE074"></path></symbol><symbol id="header-icon-tech" viewBox="0 0 1024 1024"><path d="M510.208 683.264H396.032l-50.688 209.408h329.472l-50.688-209.408h-113.92z" fill="#FFD778"></path><path d="M535.552 150.528v-28.16a25.6 25.6 0 1 0-51.2 0v28.16A271.872 271.872 0 0 0 239.36 420.096v97.28a25.6 25.6 0 0 0 26.88 26.88h487.936a25.6 25.6 0 0 0 25.6-26.88v-97.28a271.616 271.616 0 0 0-244.224-269.568z" fill="#48CFE5"></path><path d="M228.864 464.64h562.432q103.168 0 103.168 103.168v15.36q0 103.168-103.168 103.168H228.864q-103.168 0-103.168-103.168v-15.36q0-103.168 103.168-103.168Z" fill="#2CBAE5"></path><path d="M742.4 537.6a37.632 37.632 0 1 0 37.632 37.632A37.376 37.376 0 0 0 742.4 537.6zm-465.664 0a37.632 37.632 0 1 0 37.632 37.632 37.632 37.632 0 0 0-37.632-37.632z" fill="#FFD778"></path></symbol><symbol id="header-icon-information" viewBox="0 0 1024 1024"><path d="M760.686 768a21.943 21.943 0 0 0 19.836 21.84l2.107.103a21.943 21.943 0 0 0 21.84-19.836l.102-2.107V321.829h29.258a58.514 58.514 0 0 1 58.514 58.514V819.2a58.514 58.514 0 0 1-58.514 58.514H190.17a58.514 58.514 0 0 1-58.514-58.514V204.8a58.514 58.514 0 0 1 58.514-58.514h512a58.514 58.514 0 0 1 58.515 58.514V768z" fill="#7DD3E0"></path><path d="M248.686 234.057h394.971q29.257 0 29.257 29.257V526.63q0 29.257-29.257 29.257H248.686q-29.257 0-29.257-29.257V263.314q0-29.257 29.257-29.257Z" fill="#3DA9D3"></path><path d="m404.773 300.515 129.462 80.925a15.945 15.945 0 0 1 0 27.063l-129.462 80.925a15.945 15.945 0 0 1-24.43-13.531v-161.85a15.945 15.945 0 0 1 24.43-13.532z" fill="#FFD469"></path><path d="M248.686 614.4h394.971q29.257 0 29.257 29.257t-29.257 29.257H248.686q-29.257 0-29.257-29.257t29.257-29.257ZM248.686 731.429h219.428q29.257 0 29.257 29.257t-29.257 29.257H248.686q-29.257 0-29.257-29.257t29.257-29.257Z" fill="#3DA9D3"></path></symbol><symbol id="header-icon-food" viewBox="0 0 1024 1024"><path d="M116.78099999999999 503.883a75.294 75.294 0 1 0 150.588 0 75.294 75.294 0 1 0-150.588 0ZM267.36899999999997 411.211a75.294 75.294 0 1 0 150.589 0 75.294 75.294 0 1 0-150.589 0Z" fill="#FA942D"></path><path d="M209.453 480.723a75.294 75.294 0 1 0 150.588 0 75.294 75.294 0 1 0-150.588 0Z" fill="#FE5D79"></path><path d="M638.042 532.841a127.428 127.428 0 1 0 254.856 0 127.428 127.428 0 1 0-254.856 0Z" fill="#FA942D"></path><path d="M499.05 457.547a133.21 133.21 0 1 0 266.42 0 133.21 133.21 0 1 0-266.42 0Z" fill="#FA942D"></path><path d="M522.21 556.017a150.588 150.588 0 1 0 301.176 0 150.588 150.588 0 1 0-301.176 0Z" fill="#FE5D79"></path><path d="M932.292 474.925a28.762 28.762 0 0 1 28.747 28.763l-.045 1.355-.09 1.355c-14.306 150.92-130.606 272.866-280.742 299.189l20.179 80.745a23.16 23.16 0 0 1-22.468 28.778H343.37a23.16 23.16 0 0 1-22.467-28.778l20.178-80.745C192.813 779.595 77.552 660.329 60.928 512.015l-.557-5.376a28.958 28.958 0 0 1 28.822-31.714h843.084z" fill="#FDDC7A"></path><path d="M442.549 196.924h136.147c21.263 0 39.8 14.457 44.95 35.087l60.732 242.914H336.866l60.732-242.899a46.336 46.336 0 0 1 44.95-35.102z" fill="#F6C338"></path><path d="M688.038 192.904c9.442-30.178 28.386-29.41 34.68-47.586 7.063-20.45 9.367-45.719 6.927-75.822 16.851 17.936 25.977 37.015 30.946 62.284 4.894 24.937-9.126 44.182-29.063 74.48-19.923 30.314-8.81 67.615 0 94.916-16.851-17.92-59.904-55.777-43.475-108.272zm-404.676-38.656c11.324-37.708 34.063-36.774 41.607-59.483C333.463 69.21 336.233 37.632 333.282 0c20.239 22.408 31.202 46.26 37.165 77.854 5.873 31.172-10.948 55.22-34.876 93.109-23.944 37.873-10.602 84.48 0 118.633-20.24-22.422-71.936-69.722-52.21-135.348z" fill="#C6D2E1"></path><path d="M510.63 706.605a92.672 92.672 0 0 1 92.672 92.672V915.11H417.958V799.277a92.672 92.672 0 0 1 92.672-92.672z" fill="#F5BC20"></path></symbol><symbol id="header-icon-life" viewBox="0 0 1024 1024"><path d="M881.408 664.064V504.32a168.192 168.192 0 0 0-128-162.56l-7.936-1.792v144.896a12.288 12.288 0 0 1-14.592 11.776 170.752 170.752 0 0 0-30.464-2.816H561.664v-27.648a37.632 37.632 0 0 1 11.776-27.648 175.872 175.872 0 0 0 57.856-135.68A179.2 179.2 0 0 0 460.8 132.352 175.872 175.872 0 0 0 279.808 308.48V409.6h32.256a225.536 225.536 0 0 0 15.872 19.2 36.608 36.608 0 0 1 9.472 25.6v42.496A193.792 193.792 0 0 0 179.2 712.96a197.12 197.12 0 0 0 197.12 166.656h325.12a148.48 148.48 0 0 0 45.568-6.144 217.088 217.088 0 0 0 64.256-31.744 176.896 176.896 0 0 0 18.176-15.616l4.608-4.352a156.16 156.16 0 0 0 47.36-111.872v-35.84c.512-3.072.256-6.656 0-9.984z" fill="#FFD778"></path><path d="M468.736 238.592a40.192 40.192 0 1 0 40.192 40.192 40.192 40.192 0 0 0-40.192-40.192zm-145.152 124.16H217.6a34.816 34.816 0 1 0 0 69.376h106.24a34.816 34.816 0 1 0 0-69.376z" fill="#FB813A"></path></symbol><symbol id="header-icon-car" viewBox="0 0 1024 1024"><path d="M210.688 588.8h25.6a51.2 51.2 0 0 1 51.2 45.568l14.08 128A51.2 51.2 0 0 1 256 819.2h-30.976a51.2 51.2 0 0 1-51.2-45.568l-14.08-128A51.2 51.2 0 0 1 204.8 588.8zm577.536 0h25.6a51.2 51.2 0 0 1 51.2 51.2 41.984 41.984 0 0 1 0 5.632l-14.08 128a51.2 51.2 0 0 1-51.2 45.568h-25.6a51.2 51.2 0 0 1-51.2-51.2 41.984 41.984 0 0 1 0-5.632l14.08-128a51.2 51.2 0 0 1 51.2-45.568zm118.272-195.84a38.656 38.656 0 0 1-25.6 48.128l-25.6 7.424a38.4 38.4 0 0 1-22.528-73.472l25.6-7.424a38.144 38.144 0 0 1 48.128 25.344zm-691.2 29.952a38.4 38.4 0 0 1-47.872 25.6l-25.6-7.424a38.656 38.656 0 0 1-25.6-48.128 38.144 38.144 0 0 1 47.872-25.6l25.6 7.424a38.4 38.4 0 0 1 25.6 48.128z" fill="#23ADE5"></path><path d="M292.608 201.216A1109.76 1109.76 0 0 1 512 179.2a1165.568 1165.568 0 0 1 224 22.016 51.2 51.2 0 0 1 38.144 32L870.4 486.4v230.4a25.6 25.6 0 0 1-25.6 25.6H179.2a25.6 25.6 0 0 1-25.6-25.6V486.4L256 232.704a51.2 51.2 0 0 1 36.608-31.488z" fill="#48CFE5"></path><path d="M230.4 512h102.4q25.6 0 25.6 25.6v25.6q0 25.6-25.6 25.6H230.4q-25.6 0-25.6-25.6v-25.6q0-25.6 25.6-25.6ZM691.2 512h102.4q25.6 0 25.6 25.6v25.6q0 25.6-25.6 25.6H691.2q-25.6 0-25.6-25.6v-25.6q0-25.6 25.6-25.6Z" fill="#FFF"></path><path d="M327.68 270.848A1000.96 1000.96 0 0 1 499.712 256a1429.248 1429.248 0 0 1 196.864 15.36 25.6 25.6 0 0 1 20.992 18.176l39.68 134.656a25.6 25.6 0 0 1-17.408 31.744 24.064 24.064 0 0 1-9.472 0q-125.184-12.032-230.4-12.032a1894.4 1894.4 0 0 0-204.8 11.264 25.6 25.6 0 0 1-28.16-22.784 25.6 25.6 0 0 1 0-9.984L307.2 288.768a25.6 25.6 0 0 1 20.48-17.92z" fill="#FDDE80"></path><path d="M614.4 358.4a102.4 102.4 0 0 0-100.864 86.784h51.2a51.2 51.2 0 0 1 99.072 5.12l51.2 4.352A102.4 102.4 0 0 0 614.4 358.4z" fill="#23ADE5"></path></symbol><symbol id="header-icon-fashion" viewBox="0 0 1024 1024"><path d="M691.2 204.8a44.032 44.032 0 0 1 29.952 34.048 117.76 117.76 0 0 1-13.056 76.8s-19.2 29.952-24.32 39.936a235.008 235.008 0 0 0-25.6 107.008v40.704H365.312v-39.424a235.008 235.008 0 0 0-25.6-107.008c-5.12-9.984-24.32-39.936-24.32-39.936a117.76 117.76 0 0 1-13.056-76.8 44.544 44.544 0 0 1 34.56-35.328v-57.088a29.952 29.952 0 0 1 27.136-31.744 29.952 29.952 0 0 1 27.648 31.744v73.728A237.056 237.056 0 0 0 512 253.952a241.408 241.408 0 0 0 125.184-35.072v-71.168a27.136 27.136 0 1 1 53.76 0z" fill="#FF6A9B"></path><path d="M658.432 487.936h-293.12L204.8 780.288a36.352 36.352 0 0 0 10.24 46.592 492.288 492.288 0 0 0 595.456 0 36.608 36.608 0 0 0 8.704-47.36z" fill="#FF9DC6"></path><path d="M409.6 537.6a9.984 9.984 0 0 0-13.568 4.608l-124.16 250.624a10.496 10.496 0 0 0 4.608 13.568 14.848 14.848 0 0 0 4.608 0 9.984 9.984 0 0 0 8.96-5.632l124.16-250.88A10.24 10.24 0 0 0 409.6 537.6zm46.336 105.472a9.984 9.984 0 0 0-12.032 7.424l-40.448 170.752a10.24 10.24 0 0 0 7.424 12.288h2.304a9.728 9.728 0 0 0 9.728-7.936l40.448-170.752a9.984 9.984 0 0 0-7.424-11.776zm294.912 148.736-124.16-250.624A9.984 9.984 0 0 0 614.4 537.6a10.24 10.24 0 0 0-4.608 13.312l124.16 250.88a9.984 9.984 0 0 0 8.96 5.632 14.848 14.848 0 0 0 4.608 0 10.496 10.496 0 0 0 3.328-15.616zM579.84 650.496a9.984 9.984 0 0 0-19.456 4.608l40.448 170.752a9.728 9.728 0 0 0 9.728 7.936h2.304a10.24 10.24 0 0 0 7.424-12.288z" fill="#FF6A9B"></path></symbol><symbol id="header-icon-sports" viewBox="0 0 1024 1024"><path d="m497.894 517.862 23.885 29.261a58.573 58.573 0 0 1-5.606 80.051L241.946 880.742a47.718 47.718 0 0 1-65.613-.768 49.818 49.818 0 0 1-4.301-66.816l108.57-136.37 126.105-158.362a58.573 58.573 0 0 1 91.187-.564z" fill="#1BAD8B"></path><path d="M698.931 153.6a117.146 117.146 0 0 1 11.418 233.728l60.416 45.9c4.352 3.329 10.163 3.918 15.104 1.588l73.625-34.637a46.285 46.285 0 0 1 59.11 17.587 44.34 44.34 0 0 1-11.929 59.316l-125.952 90.265a58.573 58.573 0 0 1-65.945 1.562l-66.048-42.752-44.135 47.77 70.605 83.327a58.012 58.012 0 0 1 4.608 6.196l1.946 3.302a58.573 58.573 0 0 1-22.861 79.616L466.79 852.71a49.382 49.382 0 0 1-65.74-16.998 52.096 52.096 0 0 1 11.904-68.582l105.548-83.175-106.29-68.3-1.537-1.025a59.75 59.75 0 0 1-.896-.614l-13.824-7.168a58.573 58.573 0 0 1-23.296-82.278l71.68-118.887-30.72-13.824a14.643 14.643 0 0 0-14.336 1.331l-80.486 55.604a48.87 48.87 0 0 1-62.669-5.965 39.347 39.347 0 0 1 1.792-56.858l128.282-115.149a58.573 58.573 0 0 1 57.446-12.032l143.54 47.258A117.146 117.146 0 0 1 698.93 153.6z" fill="#57D59A"></path></symbol><symbol id="header-icon-animal" viewBox="0 0 1024 1024"><path d="M517.376 465.152a144.924 144.924 0 0 1 137.529 99.214c1.28 3.926 2.275 7.85 2.901 11.805a132.267 132.267 0 0 1-14.279 263.765H380.473a132.267 132.267 0 0 1-14.25-263.794 74.044 74.044 0 0 1 2.872-11.776 144.924 144.924 0 0 1 137.529-99.214h10.752zm-96.683-47.047c50.262-3.783 85.618-59.165 79.047-123.733-6.599-64.57-52.65-113.892-102.912-110.109-50.232 3.755-85.617 59.165-79.018 123.733 6.599 64.57 52.65 113.864 102.912 110.08zm182.614 0c50.233 3.755 96.284-45.511 102.883-110.109 6.6-64.568-28.786-119.978-79.018-123.733-50.262-3.783-96.313 45.511-102.912 110.08-6.6 64.569 28.785 119.979 79.018 123.733zM717.426 551.14c39.082 21.816 96.91-4.267 129.138-58.226 32.256-53.96 26.709-115.37-12.374-137.188-39.11-21.817-96.938 4.267-129.166 58.226-32.256 53.96-26.71 115.37 12.402 137.188zm-410.852 0c39.111-21.817 44.658-83.229 12.402-137.188-32.228-53.96-90.055-80.043-129.138-58.226-39.11 21.817-44.658 83.229-12.43 137.188 32.256 53.959 90.084 80.042 129.166 58.226z" fill="#FB7299"></path><path d="M621.511 113.778c76.231-.939 138.468 74.012 149.504 173.34 37.746-13.312 75.861-12.914 107.293 4.324 70.712 38.77 80.753 147.968 22.442 243.91a272.327 272.327 0 0 1-71.11 78.337c9.158 22.87 14.221 47.843 14.221 73.984v23.438a199.111 199.111 0 0 1-199.11 199.111H379.25a199.111 199.111 0 0 1-199.111-199.11v-23.44c0-26.168 5.063-51.114 14.222-74.012a272.1 272.1 0 0 1-71.111-78.307c-58.311-95.943-48.27-205.141 22.442-243.911 31.432-17.238 69.547-17.636 107.321-4.352 11.008-99.3 73.245-174.25 149.476-173.312 42.41.54 81.152 24.462 109.511 62.777 28.36-38.287 67.1-62.237 109.511-62.777z" fill="#FFD7E7"></path><path d="M512 465.152a141.198 141.198 0 0 1 134.741 98.958l.086.256c1.905 6.087 3.015 12.231 3.356 18.29a132.267 132.267 0 0 1-9.728 264.164h-256.91a132.267 132.267 0 0 1-9.671-264.192l-.2 4.58a76.853 76.853 0 0 1 3.5-22.842l.085-.284A141.198 141.198 0 0 1 512 465.18zm-91.307-47.047c50.262-3.783 85.618-59.165 79.047-123.733-6.599-64.57-52.65-113.892-102.912-110.109-50.232 3.755-85.617 59.165-79.018 123.733 6.599 64.57 52.65 113.864 102.912 110.08zm182.614 0c50.233 3.755 96.284-45.511 102.883-110.109 6.6-64.568-28.786-119.978-79.018-123.733-50.262-3.783-96.313 45.511-102.912 110.08-6.6 64.569 28.785 119.979 79.018 123.733zM717.426 551.14c39.082 21.816 96.91-4.267 129.138-58.226 32.256-53.96 26.709-115.37-12.374-137.188-39.11-21.817-96.938 4.267-129.166 58.226-32.256 53.96-26.71 115.37 12.402 137.188zm-410.852 0c39.111-21.817 44.658-83.229 12.402-137.188-32.228-53.96-90.055-80.043-129.138-58.226-39.11 21.817-44.658 83.229-12.43 137.188 32.256 53.959 90.084 80.042 129.166 58.226z" fill="#FB7299"></path></symbol><symbol id="header-icon-read" viewBox="0 0 1024 1024"><path d="M778.496 142.08h-537.6a56.832 56.832 0 0 0-60.16 54.016v630.528a56.832 56.832 0 0 0 59.136 54.016h537.6a56.832 56.832 0 0 0 59.136-54.016V196.096a56.832 56.832 0 0 0-59.136-54.016z" fill="#54E2E2"></path><path d="M298.496 679.168h421.376a25.6 25.6 0 0 0 0-52.736H298.496a25.6 25.6 0 1 0 0 52.736zm421.376 53.76H298.496a25.6 25.6 0 1 0 0 52.736h421.376a25.6 25.6 0 0 0 0-52.736zM352.256 237.056h314.112q80.128 0 80.128 80.128v154.368q0 80.128-80.128 80.128H352.256q-80.128 0-80.128-80.128V317.184q0-80.128 80.128-80.128Z" fill="#23ADE5"></path><path d="M355.584 361.472a49.408 49.408 0 1 0 98.816 0 49.408 49.408 0 1 0-98.816 0ZM375.552 551.936l120.832-144.384a44.544 44.544 0 0 1 68.352 0l120.832 144.384z" fill="#2EC3E5"></path></symbol><symbol id="header-icon-activit" viewBox="0 0 1024 1024"><path d="M518.656 475.904a223.488 223.488 0 0 1-23.296-75.52 366.08 366.08 0 0 1 81.408 14.592 623.104 623.104 0 0 1-58.112 60.928m-69.888-119.04c-11.52-58.112-8.704-55.296-25.6-156.928a265.984 265.984 0 0 0-78.336 46.592c51.2 104.448 60.928 165.376 92.928 290.304 51.2-5.632 211.968-40.704 226.56-130.56 8.704-64-142.336-64-215.04-49.408m37.12 267.264a263.424 263.424 0 0 0-107.52 69.632l43.52 153.6a47.872 47.872 0 0 1-92.928 23.296L216.576 473.088l-72.704-204.8c2.816-5.632 5.888-8.704 8.704-14.336l-14.592-51.2a46.08 46.08 0 0 1 32-57.856 47.616 47.616 0 0 1 58.112 34.304v2.816a334.848 334.848 0 0 1 98.816-43.52c177.152-46.592 203.264 55.04 429.824 23.296L890.368 588.8c-171.52 90.112-232.448-11.52-403.712 35.072" fill="#F39800"></path></symbol><symbol id="header-icon-musicplus" viewBox="0 0 1024 1024"><path d="M153.6 256h716.8q25.6 0 25.6 25.6v512q0 25.6-25.6 25.6H153.6q-25.6 0-25.6-25.6v-512q0-25.6 25.6-25.6Z" fill="#3DA9D3"></path><path d="M153.6 256h153.6v563.2H153.6a25.6 25.6 0 0 1-25.6-25.6v-512a25.6 25.6 0 0 1 25.6-25.6zm716.8 0H716.8v563.2h153.6a25.6 25.6 0 0 0 25.6-25.6v-512a25.6 25.6 0 0 0-25.6-25.6z" fill="#7DD3E0"></path><path d="M783.36 320h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 320 783.36 320ZM783.36 448h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 448 783.36 448ZM783.36 576h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 576 783.36 576ZM783.36 704h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 704 783.36 704Z" fill="#3DA9D3"></path><path d="M576 180.736c8.78-2.611 15.898-1.92 21.35 2.074 5.479 3.993 11.008 9.83 16.64 17.459 5.607 7.654 12.544 16.256 20.762 25.856 8.243 9.574 19.456 18.509 33.69 26.777 12.236 7.68 22.963 12.954 32.204 15.77l25.959 7.86a146.846 146.846 0 0 1 23.654 9.266s17.741 9.984 25.523 20.48c8.116 10.906 14.874 19.661 16.615 30.976 1.715 11.341 1.613 21.914-.461 31.693a72.73 72.73 0 0 1-9.574 24.576c-4.276 6.58-7.86 9.933-10.752 9.933-2.868.026-5.402-1.613-7.604-5.043-2.227-3.38-3.84-9.984-4.864-19.763-1.69-15.872-6.656-27.034-14.976-33.46-8.32-6.425-21.35-9.984-39.142-10.726a96.051 96.051 0 0 1-48.922-15.616 283.047 283.047 0 0 1-34.97-26.803c-8.882-7.373-15.794-9.549-20.889-6.298-4.992 3.226-7.577 8.115-7.731 14.746l-.563 26.752-6.707 273.792-.794 35.405c.154 9.856-1.664 21.196-5.427 33.996-3.789 12.8-10.675 25.293-20.66 37.453-9.932 12.16-23.09 23.22-39.475 33.229s-36.582 17.357-60.595 22.067c-24.448 4.762-46.413 3.584-65.894-3.507-19.456-7.091-34.381-17.434-44.775-31.027-10.24-12.928-15.436-29.594-14.77-47.514.69-18.048 8.857-36.045 24.473-53.965s32.435-31.283 50.432-40.115a198.81 198.81 0 0 1 51.814-17.715 178.842 178.842 0 0 1 44.314-3.02c13.005 1.049 22.579 2.38 28.749 3.942 0 0 6.45-280.167 8.294-341.607.23-12.109 3.584-22.323 9.933-30.976 6.4-8.55 14.771-14.208 25.139-16.947zm160.922 288.18a12.8 12.8 0 0 1 .358 2.969v40.96l41.728-6.912a12.8 12.8 0 0 1 14.9 12.595v15.002a12.8 12.8 0 0 1-10.702 12.646l-45.952 7.629.026 45.363a12.8 12.8 0 0 1-9.83 12.442l-15.36 3.66a12.8 12.8 0 0 1-15.77-12.441V560.64l-41.114 6.86a12.8 12.8 0 0 1-14.899-12.62v-15.002a12.8 12.8 0 0 1 10.701-12.646l45.312-7.552v-44.134a12.8 12.8 0 0 1 9.83-12.468l15.36-3.635a12.8 12.8 0 0 1 15.412 9.472z" fill="#FFD469"></path><path d="M194.56 320h46.08Q256 320 256 335.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 448h46.08Q256 448 256 463.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 576h46.08Q256 576 256 591.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 704h46.08Q256 704 256 719.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36Z" fill="#3DA9D3"></path></symbol><symbol id="header-icon-gaoxiao" viewBox="0 0 1024 1024"><path d="M512 131.282c-210.288 0-380.718 170.43-380.718 380.718S301.712 892.718 512 892.718 892.718 722.288 892.718 512c0-209.841-170.43-380.718-380.718-380.718zm0 675.998c-132.359 0-239.511-102.715-239.511-229.744 0-110.697 107.126-42.64 239.511-42.64 132.359 0 239.511-65.825 239.511 42.614C751.065 704.118 643.912 807.253 512 807.253z" fill="#FFD46A"></path><path d="M512 807.28c-132.359 0-239.511-102.715-239.511-229.744 0-110.697 107.126-42.64 239.511-42.64 132.359 0 239.511-65.825 239.511 42.614C751.065 704.118 643.912 807.253 512 807.253z" fill="#FFF"></path><path d="M511.79 667.097c-61.571 0-112.955 30.877-126.687 72.651a220.554 220.554 0 0 0 253.794 0C624.3 698 572.915 667.097 511.79 667.097zM280.839 304.102a26.256 26.256 0 0 1 32.111-13.654l2.862 1.13 127.344 60.205a26.256 26.256 0 0 1 3.36 45.608l-2.966 1.706-122.224 60.206a26.256 26.256 0 0 1-25.863-45.607l2.652-1.497 73.44-36.207-78.192-36.943a26.256 26.256 0 0 1-13.653-32.112l1.129-2.835zm463.662 0a26.256 26.256 0 0 0-32.112-13.654l-2.836 1.13-127.37 60.205a26.256 26.256 0 0 0-3.334 45.608l2.94 1.706 122.224 60.206a26.256 26.256 0 0 0 25.889-45.607l-2.678-1.497-73.413-36.207 78.191-36.943a26.256 26.256 0 0 0 13.654-32.112l-1.155-2.835z" fill="#FD621D"></path></symbol><symbol viewBox="0 0 40 40" id="header-icon-mooc"><rect width="14" height="3" rx="1.5" transform="matrix(-.17365 .9848 -.98266 -.18541 17.38 20)" fill="#FFD778"></rect><rect width="14" height="3" rx="1.5" transform="matrix(-.17365 -.9848 .98681 -.16186 26.425 33.752)" fill="#FFD778"></rect><rect x="7" y="6" width="26.654" height="20.042" rx="2" fill="#7B78EA"></rect><rect x="4" y="23.815" width="32" height="3" rx="1.5" fill="#FFD778"></rect><path fill-rule="evenodd" clip-rule="evenodd" d="m24.638 15.197-5.43 3.671a.753.753 0 0 1-.59.113.756.756 0 0 1-.279-.13.8.8 0 0 1-.21-.235.82.82 0 0 1-.129-.442v-7.35a.854.854 0 0 1 .233-.583.767.767 0 0 1 .555-.24.715.715 0 0 1 .42.129l5.43 3.67a.832.832 0 0 1 .344.521.87.87 0 0 1-.105.624.79.79 0 0 1-.239.252Z" fill="#FFD778"></path></symbol>',28)])]))}});var to={logo:{label:"\u9996\u9875",href:"https://www.bilibili.com/",hasPanel:!1},categories:{label:"\u5206\u533A",href:"https://www.bilibili.com/",hasPanel:!0},bangumi:{label:"\u756A\u5267",href:"https://www.bilibili.com/anime/",hasPanel:!1},live:{label:"\u76F4\u64AD",href:"https://live.bilibili.com/",hasPanel:!0},ranking:{label:"\u6392\u884C\u699C",href:"https://www.bilibili.com/v/popular/rank/all",hasPanel:!1},game:{label:"\u6E38\u620F\u4E2D\u5FC3",href:"https://game.bilibili.com/platform",hasPanel:!1},mall:{label:"\u4F1A\u5458\u8D2D",href:"https://show.bilibili.com/platform/home.html",hasPanel:!1},manga:{label:"\u6F2B\u753B",href:"https://manga.bilibili.com/",hasPanel:!1},download:{label:"\u4E0B\u8F7D\u5BA2\u6237\u7AEF",href:"https://app.bilibili.com/",hasPanel:!1}},ri={userInfo:{label:"\u767B\u5F55",href:"https://space.bilibili.com/",hasPanel:!0},vip:{label:"\u5927\u4F1A\u5458",href:"https://account.bilibili.com/big",hasPanel:!1},messages:{label:"\u6D88\u606F",href:"https://message.bilibili.com/",hasPanel:!0},dynamics:{label:"\u52A8\u6001",href:"https://t.bilibili.com/",hasPanel:!0},favorites:{label:"\u6536\u85CF",href:"https://space.bilibili.com/",hasPanel:!0},watchlater:{label:"\u7A0D\u540E\u518D\u770B",href:"https://www.bilibili.com/list/watchlater",hasPanel:!0},history:{label:"\u5386\u53F2",href:"https://www.bilibili.com/account/history",hasPanel:!0},upload:{label:"\u6295\u7A3F",href:"https://member.bilibili.com/platform/upload/video/frame",hasPanel:!0}},Zr=[{name:"\u756A\u5267",href:"https://www.bilibili.com/anime/",icon:"header-icon-anime"},{name:"\u56FD\u521B",href:"https://www.bilibili.com/guochuang/",icon:"header-icon-guochuang"},{name:"\u7535\u5F71",href:"https://www.bilibili.com/movie/",icon:"header-icon-movie"},{name:"\u7535\u89C6\u5267",href:"https://www.bilibili.com/tv/",icon:"header-icon-tv"},{name:"\u7EFC\u827A",href:"https://www.bilibili.com/variety/",icon:"header-icon-zongyi"},{name:"\u7EAA\u5F55\u7247",href:"https://www.bilibili.com/documentary/",icon:"header-icon-documentary"},{name:"\u52A8\u753B",href:"https://www.bilibili.com/v/douga/",icon:"header-icon-douga"},{name:"\u6E38\u620F",href:"https://www.bilibili.com/v/game/",icon:"header-icon-game"},{name:"\u9B3C\u755C",href:"https://www.bilibili.com/v/kichiku/",icon:"header-icon-kichiku"},{name:"\u97F3\u4E50",href:"https://www.bilibili.com/v/music/",icon:"header-icon-music"},{name:"\u821E\u8E48",href:"https://www.bilibili.com/v/dance/",icon:"header-icon-dance"},{name:"\u5F71\u89C6",href:"https://www.bilibili.com/v/cinephile/",icon:"header-icon-cinephile"},{name:"\u5A31\u4E50",href:"https://www.bilibili.com/v/ent/",icon:"header-icon-ent"},{name:"\u77E5\u8BC6",href:"https://www.bilibili.com/v/knowledge/",icon:"header-icon-knowledge"},{name:"\u79D1\u6280",href:"https://www.bilibili.com/v/tech/",icon:"header-icon-tech"},{name:"\u8D44\u8BAF",href:"https://www.bilibili.com/v/information/",icon:"header-icon-information"},{name:"\u7F8E\u98DF",href:"https://www.bilibili.com/v/food/",icon:"header-icon-food"},{name:"\u751F\u6D3B",href:"https://www.bilibili.com/v/life/",icon:"header-icon-life"},{name:"\u6C7D\u8F66",href:"https://www.bilibili.com/v/car/",icon:"header-icon-car"},{name:"\u65F6\u5C1A",href:"https://www.bilibili.com/v/fashion/",icon:"header-icon-fashion"},{name:"\u8FD0\u52A8",href:"https://www.bilibili.com/v/sports/",icon:"header-icon-sports"},{name:"\u52A8\u7269\u5708",href:"https://www.bilibili.com/v/animal/",icon:"header-icon-animal"}],Jr=[{name:"\u4E13\u680F",href:"https://www.bilibili.com/read/home",icon:"header-icon-read"},{name:"\u76F4\u64AD",href:"https://live.bilibili.com/",icon:"header-icon-live"},{name:"\u6D3B\u52A8",href:"https://www.bilibili.com/blackboard/x/act_list",icon:"header-icon-activit"},{name:"\u8BFE\u5802",href:"https://www.bilibili.com/cheese/",icon:"header-icon-mooc"},{name:"\u65B0\u6B4C\u70ED\u699C",href:"https://music.bilibili.com/pc/music-center/",icon:"header-icon-musicplus"},{name:"\u641E\u7B11",href:"https://www.bilibili.com/v/life/funny/",icon:"header-icon-gaoxiao"}],Xr=[{key:"reply",label:"\u56DE\u590D\u6211\u7684",href:"https://message.bilibili.com/#/reply"},{key:"at",label:"@ \u6211\u7684",href:"https://message.bilibili.com/#/at"},{key:"like",label:"\u6536\u5230\u7684\u8D5E",href:"https://message.bilibili.com/#/love"},{key:"sys",label:"\u7CFB\u7EDF\u6D88\u606F",href:"https://message.bilibili.com/#/system"},{key:"dm",label:"\u6211\u7684\u6D88\u606F",href:"https://message.bilibili.com/#/whisper"}],Qr=[{id:"article",label:"\u4E13\u680F\u6295\u7A3F",icon:"upload-article",href:"https://member.bilibili.com/platform/upload/text/apply"},{id:"audio",label:"\u97F3\u9891\u6295\u7A3F",icon:"upload-audio",href:"https://member.bilibili.com/platform/upload/audio/frame"},{id:"video",label:"\u89C6\u9891\u6295\u7A3F",icon:"upload-video",href:"https://member.bilibili.com/platform/upload/video/frame"},{id:"manage",label:"\u6295\u7A3F\u7BA1\u7406",icon:"upload-manage",href:"https://member.bilibili.com/platform/upload-manager/article"},{id:"creator",label:"\u521B\u4F5C\u9996\u9875",icon:"upload-creator",href:"https://member.bilibili.com/platform/home"}];var Ec={class:"bh-cat-grid"},Nc=["href","target"],kc={class:"bh-cat-svg","aria-hidden":"true"},Cc=["href"],Oc={class:"bh-cat-extra"},Sc=["href","target"],Dc={class:"bh-cat-chip-svg","aria-hidden":"true"},Tc=["href"],Vc={class:"bh-panel-head"},Ac={class:"bh-panel-body"},Mc={key:0,class:"bh-state-box"},Rc={key:1,class:"bh-state-box"},Pc={key:2,class:"bh-state-box"},Ic={key:3,class:"bh-media-list"},Lc=["href","target"],Fc={class:"bh-live-avatar-wrap"},$c=["src","alt"],Hc={class:"bh-live-info"},Bc={class:"bh-live-name"},zc={class:"bh-live-title"},Uc={class:"bh-panel-footer"},jc=["target"],qc=["href","target"],Kc={key:0,class:"bh-row-badge"},Wc={class:"bh-panel-head"},Gc={class:"bh-panel-tabs"},Yc={class:"bh-panel-body"},Zc={key:0,class:"bh-state-box"},Jc={key:1,class:"bh-state-box"},Xc={key:2,class:"bh-state-box"},Qc={key:3,class:"bh-media-list"},eu=["href","target"],tu={key:0,class:"bh-thumb-wrap"},nu=["src","alt"],iu={key:0,class:"bh-thumb-badge"},ou={class:"bh-media-info"},ru={class:"bh-media-title"},su={class:"bh-media-meta"},au={class:"bh-media-author"},lu=["src"],cu=["title","aria-label","onClick"],uu={class:"bh-panel-footer"},du=["target"],fu={class:"bh-panel-head"},hu={key:0,class:"bh-state-box"},pu={key:1,class:"bh-fav-layout"},mu={class:"bh-fav-folders"},bu=["onClick"],gu={class:"bh-fav-folder-name"},vu={class:"bh-fav-folder-count"},yu={class:"bh-fav-items"},_u={key:0,class:"bh-state-box"},wu={key:1,class:"bh-state-box"},xu={key:2,class:"bh-media-list"},Eu=["href","target"],Nu={class:"bh-thumb-wrap"},ku=["src","alt"],Cu={key:1,class:"bh-thumb-badge"},Ou={class:"bh-media-info"},Su={class:"bh-media-title"},Du={class:"bh-media-meta"},Tu={class:"bh-media-author"},Vu={key:2,class:"bh-panel-footer"},Au=["href","target"],Mu=["href","target"],Ru={class:"bh-panel-head"},Pu={class:"bh-panel-title"},Iu={class:"bh-panel-body"},Lu={key:0,class:"bh-state-box"},Fu={key:1,class:"bh-state-box"},$u={key:2,class:"bh-state-box"},Hu={key:3,class:"bh-media-list"},Bu=["href","target"],zu={class:"bh-thumb-wrap"},Uu=["src","alt"],ju={key:1,class:"bh-thumb-badge"},qu={key:2,class:"bh-thumb-progress"},Ku={class:"bh-media-info"},Wu={class:"bh-media-title"},Gu={class:"bh-media-meta"},Yu={class:"bh-media-author"},Zu=["onClick"],Ju={key:0,class:"bh-panel-footer"},Xu=["target"],Qu=["target"],e1={class:"bh-panel-head"},t1={class:"bh-panel-body"},n1={key:0,class:"bh-state-box"},i1={key:1,class:"bh-state-box"},o1={key:2,class:"bh-state-box"},r1={key:3,class:"bh-media-list"},s1=["href","target"],a1={class:"bh-thumb-wrap"},l1=["src","alt"],c1={key:1,class:"bh-thumb-badge"},u1={key:2,class:"bh-thumb-progress"},d1={class:"bh-media-info"},f1={class:"bh-media-title"},h1={class:"bh-media-meta"},p1={class:"bh-media-author"},m1={class:"bh-panel-footer"},b1=["target"],g1={class:"bh-upload-row"},v1=["href","target"],y1={class:"bh-upload-icon"},_1={class:"bh-upload-label"},no={__name:"FeedPopovers",props:{panel:{type:String,required:!0},align:{type:String,default:"right"},user:{type:Object,required:!0},unread:{type:Object,required:!0},target:{type:String,default:"_self"},loading:{type:Boolean,default:!1},dynamicsTab:{type:String,default:"video"},dynamics:{type:Array,default:()=>[]},favFolders:{type:Array,default:()=>[]},activeFavId:{type:[Number,String,null],default:null},favItems:{type:Array,default:()=>[]},watchlater:{type:Array,default:()=>[]},history:{type:Array,default:()=>[]},liveList:{type:Array,default:()=>[]},addedWatchLater:{type:Object,default:()=>({})}},emits:["change-dynamics-tab","select-fav-folder","refresh","add-watchlater","remove-watchlater"],setup(e,{emit:t}){let n=e,i=t,o=U(""),r=ii(),s=se(()=>{let g=o.value.trim().toLowerCase();return g?n.history.filter(p=>(p.title||"").toLowerCase().includes(g)||(p.authorName||"").toLowerCase().includes(g)):n.history}),a=se(()=>n.user?.mid?`https://space.bilibili.com/${n.user.mid}/favlist`:"https://space.bilibili.com/"),u=se(()=>n.activeFavId?`https://www.bilibili.com/list/ml${n.activeFavId}`:a.value);return(g,p)=>(b(),v(I,null,[R(" \u5206\u533A\u5BFC\u822A\u7F51\u683C\uFF08\u539F\u7248\u5F69\u8272\u5206\u533A\u56FE\u6807\uFF09 "),e.panel==="categories"?(b(),v("div",{key:0,class:W(["bh-panel bh-categories-panel",e.align==="left"?"bh-panel-left":"bh-panel-right"])},[Y(Yr),f("div",Ec,[(b(!0),v(I,null,ce(ie(Zr),l=>(b(),v("a",{key:l.name,class:"bh-cat-item",href:l.href,target:e.target},[(b(),v("svg",kc,[f("use",{href:"#"+l.icon},null,8,Cc)])),f("span",null,F(l.name),1)],8,Nc))),128))]),f("div",Oc,[(b(!0),v(I,null,ce(ie(Jr),l=>(b(),v("a",{key:l.name,class:"bh-cat-chip",href:l.href,target:e.target},[(b(),v("svg",Dc,[f("use",{href:"#"+l.icon},null,8,Tc)])),f("span",null,F(l.name),1)],8,Sc))),128))])],2)):e.panel==="live"?(b(),v(I,{key:1},[R(" \u76F4\u64AD\uFF1A\u6B63\u5728\u76F4\u64AD\u7684\u5173\u6CE8 UP "),f("div",{class:W(["bh-panel bh-live-panel",e.align==="left"?"bh-panel-left":"bh-panel-right"])},[f("div",Vc,[p[13]||(p[13]=f("span",{class:"bh-panel-title"},"\u6B63\u5728\u76F4\u64AD",-1)),f("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u76F4\u64AD\u5217\u8868",onClick:p[0]||(p[0]=l=>i("refresh","live"))},[Y(ue,{name:"refresh",size:15})])]),f("div",Ac,[e.user.isLogin?e.loading&&!e.liveList.length?(b(),v("div",Rc,"\u6B63\u5728\u52A0\u8F7D\u5F00\u64AD\u5217\u8868...")):e.liveList.length?(b(),v("div",Ic,[(b(!0),v(I,null,ce(e.liveList,l=>(b(),v("a",{key:l.roomid,class:"bh-live-item",href:l.url,target:e.target},[f("div",Fc,[l.face?(b(),v("img",{key:0,class:"bh-live-avatar",src:l.face,alt:l.uname,referrerpolicy:"no-referrer"},null,8,$c)):R("v-if",!0),p[15]||(p[15]=f("span",{class:"bh-live-tag"},"LIVE",-1))]),f("div",Hc,[f("div",Bc,F(l.uname),1),f("div",zc,F(l.title||l.area),1)])],8,Lc))),128))])):(b(),v("div",Pc,"\u5173\u6CE8\u7684 UP \u4E3B\u6682\u65F6\u90FD\u6CA1\u6709\u5F00\u64AD")):(b(),v("div",Mc,[...p[14]||(p[14]=[f("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u5173\u6CE8\u7684\u5F00\u64AD\u4E3B\u64AD",-1),f("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),f("div",Uc,[f("a",{class:"bh-footer-link",href:"https://live.bilibili.com/",target:e.target},"\u524D\u5F80\u76F4\u64AD\u9996\u9875",8,jc)])],2)],2112)):e.panel==="messages"?(b(),v(I,{key:2},[R(" \u6D88\u606F "),f("div",{class:W(["bh-panel bh-messages-panel",e.align==="left"?"bh-panel-left":"bh-panel-right"])},[(b(!0),v(I,null,ce(ie(Xr),l=>(b(),v("a",{key:l.key,class:"bh-menu-row",href:l.href,target:e.target},[f("span",null,F(l.label),1),e.unread[l.key]>0?(b(),v("span",Kc,F(e.unread[l.key]>99?"99+":e.unread[l.key]),1)):R("v-if",!0)],8,qc))),128))],2)],2112)):e.panel==="dynamics"?(b(),v(I,{key:3},[R(" \u52A8\u6001 "),f("div",{class:W(["bh-panel bh-feed-panel",e.align==="left"?"bh-panel-left":"bh-panel-right"])},[f("div",Wc,[f("div",Gc,[f("button",{type:"button",class:W(["bh-panel-tab",{"is-active":e.dynamicsTab==="video"}]),onClick:p[1]||(p[1]=l=>i("change-dynamics-tab","video"))}," \u89C6\u9891\u52A8\u6001 ",2),f("button",{type:"button",class:W(["bh-panel-tab",{"is-active":e.dynamicsTab==="all"}]),onClick:p[2]||(p[2]=l=>i("change-dynamics-tab","all"))}," \u7EFC\u5408 ",2),f("button",{type:"button",class:W(["bh-panel-tab",{"is-active":e.dynamicsTab==="article"}]),onClick:p[3]||(p[3]=l=>i("change-dynamics-tab","article"))}," \u4E13\u680F ",2)]),f("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u52A8\u6001",onClick:p[4]||(p[4]=l=>i("refresh","dynamics"))},[Y(ue,{name:"refresh",size:15})])]),f("div",Yc,[e.user.isLogin?e.loading&&!e.dynamics.length?(b(),v("div",Jc,"\u6B63\u5728\u52A0\u8F7D\u52A8\u6001...")):e.dynamics.length?(b(),v("div",Qc,[(b(!0),v(I,null,ce(e.dynamics,l=>(b(),v("a",{key:l.id,class:"bh-media-card",href:l.url,target:e.target},[l.cover?(b(),v("div",tu,[f("img",{class:"bh-thumb-img",src:l.cover,alt:l.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,nu),l.duration?(b(),v("span",iu,F(l.duration),1)):R("v-if",!0)])):R("v-if",!0),f("div",ou,[f("div",ru,F(l.title),1),f("div",su,[f("span",au,[l.authorFace?(b(),v("img",{key:0,class:"bh-mini-avatar",src:l.authorFace,alt:"",referrerpolicy:"no-referrer"},null,8,lu)):R("v-if",!0),f("span",null,F(l.authorName),1)]),f("span",null,F(l.pubTime),1)])]),l.bvid?(b(),v("button",{key:1,type:"button",class:"bh-card-action",title:e.addedWatchLater[l.bvid]?"\u5DF2\u52A0\u5165\u7A0D\u540E\u518D\u770B":"\u52A0\u5165\u7A0D\u540E\u518D\u770B","aria-label":e.addedWatchLater[l.bvid]?"\u5DF2\u52A0\u5165\u7A0D\u540E\u518D\u770B":"\u52A0\u5165\u7A0D\u540E\u518D\u770B",onClick:$e(C=>i("add-watchlater",l.bvid),["prevent","stop"])},[Y(ue,{name:e.addedWatchLater[l.bvid]?"check":"plus",size:13},null,8,["name"])],8,cu)):R("v-if",!0)],8,eu))),128))])):(b(),v("div",Xc,"\u6682\u65E0\u6700\u65B0\u52A8\u6001")):(b(),v("div",Zc,[...p[16]||(p[16]=[f("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u5173\u6CE8 UP \u4E3B\u7684\u6700\u65B0\u52A8\u6001",-1),f("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),f("div",uu,[f("a",{class:"bh-footer-link",href:"https://t.bilibili.com/",target:e.target},"\u67E5\u770B\u5168\u90E8\u52A8\u6001",8,du)])],2)],2112)):e.panel==="favorites"?(b(),v(I,{key:4},[R(" \u6536\u85CF\uFF08\u53CC\u680F\u6536\u85CF\u5939\u6D4F\u89C8\u5668\uFF09 "),f("div",{class:W(["bh-panel bh-fav-panel",e.align==="left"?"bh-panel-left":"bh-panel-right"])},[f("div",fu,[p[17]||(p[17]=f("span",{class:"bh-panel-title"},"\u6211\u7684\u6536\u85CF",-1)),f("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u6536\u85CF",onClick:p[5]||(p[5]=l=>i("refresh","favorites"))},[Y(ue,{name:"refresh",size:15})])]),e.user.isLogin?(b(),v("div",pu,[f("div",mu,[(b(!0),v(I,null,ce(e.favFolders,l=>(b(),v("button",{key:l.id,type:"button",class:W(["bh-fav-folder",{"is-active":l.id===e.activeFavId}]),onClick:C=>i("select-fav-folder",l.id)},[f("span",gu,F(l.title),1),f("span",vu,F(l.count),1)],10,bu))),128))]),f("div",yu,[e.loading&&!e.favItems.length?(b(),v("div",_u,"\u6B63\u5728\u52A0\u8F7D\u6536\u85CF\u5185\u5BB9...")):e.favItems.length?(b(),v("div",xu,[(b(!0),v(I,null,ce(e.favItems,l=>(b(),v("a",{key:l.id,class:"bh-media-card",href:l.url,target:e.target},[f("div",Nu,[l.cover?(b(),v("img",{key:0,class:"bh-thumb-img",src:l.cover,alt:l.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,ku)):R("v-if",!0),l.duration?(b(),v("span",Cu,F(l.duration),1)):R("v-if",!0)]),f("div",Ou,[f("div",Su,F(l.title),1),f("div",Du,[f("span",Tu,F(l.authorName),1)])])],8,Eu))),128))])):(b(),v("div",wu,"\u8BE5\u6536\u85CF\u5939\u6682\u65E0\u89C6\u9891"))])])):(b(),v("div",hu,[...p[18]||(p[18]=[f("div",null,"\u767B\u5F55\u540E\u7BA1\u7406\u4E0E\u6D4F\u89C8\u6536\u85CF\u5939",-1),f("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])])),e.user.isLogin?(b(),v("div",Vu,[f("a",{class:"bh-footer-link",href:a.value,target:e.target},"\u67E5\u770B\u5168\u90E8",8,Au),f("a",{class:"bh-footer-link is-primary",href:u.value,target:e.target},"\u64AD\u653E\u5168\u90E8",8,Mu)])):R("v-if",!0)],2)],2112)):e.panel==="watchlater"?(b(),v(I,{key:5},[R(" \u7A0D\u540E\u518D\u770B "),f("div",{class:W(["bh-panel bh-feed-panel",e.align==="left"?"bh-panel-left":"bh-panel-right"])},[f("div",Ru,[f("span",Pu,"\u7A0D\u540E\u518D\u770B\uFF08"+F(e.watchlater.length)+"\uFF09",1),f("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u7A0D\u540E\u518D\u770B",onClick:p[6]||(p[6]=l=>i("refresh","watchlater"))},[Y(ue,{name:"refresh",size:15})])]),f("div",Iu,[e.user.isLogin?e.loading&&!e.watchlater.length?(b(),v("div",Fu,"\u6B63\u5728\u52A0\u8F7D\u7A0D\u540E\u518D\u770B...")):e.watchlater.length?(b(),v("div",Hu,[(b(!0),v(I,null,ce(e.watchlater,l=>(b(),v("a",{key:l.aid,class:"bh-media-card",href:l.url,target:e.target},[f("div",zu,[l.cover?(b(),v("img",{key:0,class:"bh-thumb-img",src:l.cover,alt:l.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,Uu)):R("v-if",!0),l.duration?(b(),v("span",ju,F(l.duration),1)):R("v-if",!0),l.progressPercent>0?(b(),v("div",qu,[f("div",{class:"bh-thumb-progress-fill",style:De({width:l.progressPercent+"%"})},null,4)])):R("v-if",!0)]),f("div",Ku,[f("div",Wu,F(l.title),1),f("div",Gu,[f("span",Yu,F(l.authorName),1)])]),f("button",{type:"button",class:"bh-card-action",title:"\u4ECE\u7A0D\u540E\u518D\u770B\u79FB\u9664","aria-label":"\u4ECE\u7A0D\u540E\u518D\u770B\u79FB\u9664",onClick:$e(C=>i("remove-watchlater",l.aid),["prevent","stop"])},[Y(ue,{name:"close",size:13})],8,Zu)],8,Bu))),128))])):(b(),v("div",$u,"\u7A0D\u540E\u518D\u770B\u5217\u8868\u4E3A\u7A7A")):(b(),v("div",Lu,[...p[19]||(p[19]=[f("div",null,"\u767B\u5F55\u540E\u540C\u6B65\u7A0D\u540E\u518D\u770B\u5217\u8868",-1),f("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),e.user.isLogin?(b(),v("div",Ju,[f("a",{class:"bh-footer-link",href:"https://www.bilibili.com/watchlater/#/list",target:e.target},"\u7BA1\u7406\u5217\u8868",8,Xu),f("a",{class:"bh-footer-link is-primary",href:"https://www.bilibili.com/list/watchlater",target:e.target},"\u64AD\u653E\u5168\u90E8",8,Qu)])):R("v-if",!0)],2)],2112)):e.panel==="history"?(b(),v(I,{key:6},[R(" \u5386\u53F2\u8BB0\u5F55 "),f("div",{class:W(["bh-panel bh-feed-panel",e.align==="left"?"bh-panel-left":"bh-panel-right"])},[f("div",e1,[Wn(f("input",{"onUpdate:modelValue":p[7]||(p[7]=l=>o.value=l),class:"bh-filter-input",type:"text",inputmode:"search",placeholder:"\u7B5B\u9009\u6700\u8FD1\u89C2\u770B\u7684\u89C6\u9891\u6216 UP \u4E3B...","aria-label":"\u7B5B\u9009\u5386\u53F2\u8BB0\u5F55",onKeydown:p[8]||(p[8]=(...l)=>ie(r).onKeydown&&ie(r).onKeydown(...l)),onKeypress:p[9]||(p[9]=(...l)=>ie(r).onKeypress&&ie(r).onKeypress(...l)),onKeyup:p[10]||(p[10]=(...l)=>ie(r).onKeyup&&ie(r).onKeyup(...l)),onBlur:p[11]||(p[11]=(...l)=>ie(r).onBlur&&ie(r).onBlur(...l))},null,544),[[ti,o.value]]),f("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u5386\u53F2\u8BB0\u5F55",onClick:p[12]||(p[12]=l=>i("refresh","history"))},[Y(ue,{name:"refresh",size:15})])]),f("div",t1,[e.user.isLogin?e.loading&&!e.history.length?(b(),v("div",i1,"\u6B63\u5728\u52A0\u8F7D\u5386\u53F2\u8BB0\u5F55...")):s.value.length?(b(),v("div",r1,[(b(!0),v(I,null,ce(s.value,l=>(b(),v("a",{key:l.id,class:"bh-media-card",href:l.url,target:e.target},[f("div",a1,[l.cover?(b(),v("img",{key:0,class:"bh-thumb-img",src:l.cover,alt:l.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,l1)):R("v-if",!0),l.badge||l.duration?(b(),v("span",c1,F(l.badge||l.duration),1)):R("v-if",!0),l.progressPercent>0?(b(),v("div",u1,[f("div",{class:"bh-thumb-progress-fill",style:De({width:l.progressPercent+"%"})},null,4)])):R("v-if",!0)]),f("div",d1,[f("div",f1,F(l.title),1),f("div",h1,[f("span",p1,F(l.authorName),1),f("span",null,F(l.progressText||l.viewTime),1)])])],8,s1))),128))])):(b(),v("div",o1,F(o.value?"\u6CA1\u6709\u5339\u914D\u7684\u5386\u53F2\u8BB0\u5F55":"\u6682\u65E0\u89C2\u770B\u5386\u53F2"),1)):(b(),v("div",n1,[...p[20]||(p[20]=[f("div",null,"\u767B\u5F55\u540E\u540C\u6B65\u4E91\u7AEF\u89C2\u770B\u5386\u53F2",-1),f("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),f("div",m1,[f("a",{class:"bh-footer-link",href:"https://www.bilibili.com/account/history",target:e.target},"\u67E5\u770B\u5168\u90E8\u5386\u53F2",8,b1)])],2)],2112)):e.panel==="upload"?(b(),v(I,{key:7},[R(" \u6295\u7A3F\u83DC\u5355\uFF08\u8D34\u8FD1 B \u7AD9\u539F\u7248\u5355\u884C\u56FE\u6587\u6837\u5F0F\uFF09 "),f("div",{class:W(["bh-panel bh-upload-panel",e.align==="left"?"bh-panel-left":"bh-panel-right"])},[f("div",g1,[(b(!0),v(I,null,ce(ie(Qr),l=>(b(),v("a",{key:l.id,class:"bh-upload-tile",href:l.href,target:e.target},[f("span",y1,[Y(ue,{name:l.icon,size:24},null,8,["name"])]),f("span",_1,F(l.label),1)],8,v1))),128))])],2)],2112)):R("v-if",!0)],2112))}};var w1={class:"bh-bar"},x1={class:"bh-items"},E1=["data-blank"],N1={class:"bh-search-slot"},k1=["onMouseenter","onMouseleave"],C1=["href","target","onKeydown"],O1={key:0,class:"bh-logo-icon"},S1=["onMouseenter","onMouseleave"],D1=["href","target","title"],T1=["src","alt"],V1={key:1,class:"bh-avatar-skeleton","aria-hidden":"true"},A1={key:2,class:"bh-avatar-login"},M1=["href","target"],R1={key:0},P1=["href","target","title","onClick","onKeydown"],I1={class:"bh-right-icon"},L1={key:0,class:"bh-right-label"},F1={key:1,class:"bh-badge"},es=200,ts={__name:"NavbarApp",props:{state:{type:Object,required:!0}},setup(e){let t=e,n=new Set(["blank1","blank2","blank3","blank4"]),i=U(null),o=U(null),r=Le({dynamics:!1,favorites:!1,watchlater:!1,history:!1,live:!1}),s={dynamics:0,favorites:0,favItems:0,watchlater:0,history:0,live:0},a=U(!!dt()),u=U("video"),g=U([]),p=U([]),l=U(null),C=U([]),A=U([]),$=U([]),D=U([]),G=Le({}),S=Le({isLogin:!1,mid:0,uname:"",face:"",money:0,bcoin:0,level:0,currentExp:0,nextExp:0,isVip:!1,vipLabel:""}),B=U(null),P=Le({reply:0,at:0,like:0,sys:0,dm:0,messagesTotal:0,dynamicsTotal:0}),Ve=null,ne=null,ve=null,ft=se(()=>new Set(t.state.settings.hiddenItems||[])),Ue=se(()=>(t.state.settings.itemOrder||[]).filter(d=>!ft.value.has(d)).map(d=>n.has(d)?{id:d,kind:"blank"}:d==="search"?{id:d,kind:"search"}:to[d]?{id:d,kind:"nav",...to[d]}:ri[d]?{id:d,kind:"action",...ri[d]}:null).filter(Boolean)),de=se(()=>t.state.settings.openInNewTab?"_blank":"_self"),et=se(()=>t.state.hasBanner&&t.state.settings.transparentOnBanner),je=se(()=>t.state.site.allowGlobalFixed&&t.state.settings.globalFixed),tt=se(()=>({"is-dark":t.state.isDark,"is-transparent":et.value,"is-fixed":je.value,"is-static":!je.value,"is-shadow":t.state.settings.shadow,"is-hidden":t.state.isHiddenFullscreen})),ht=se(()=>({"--bh-height":`${t.state.settings.height||54}px`,"--bh-bounds-padding":`${t.state.settings.paddingPercent??4}%`,"--bh-search-width":`${t.state.settings.searchBarWidth??22}vw`}));function Ce(d){return d<Ue.value.length/2?"left":"right"}function pt(d){return d==="userInfo"?S.isLogin?`https://space.bilibili.com/${S.mid}`:"https://passport.bilibili.com/login":d==="favorites"&&S.mid?`https://space.bilibili.com/${S.mid}/favlist`:ri[d]?.href||"https://www.bilibili.com/"}function mt(d){return S.isLogin?d==="messages"?P.messagesTotal:d==="dynamics"?P.dynamicsTotal:0:0}function Ae(){clearTimeout(Ve),Ve=null}function ye(){clearTimeout(ne),ne=null}function Oe(){Bt(()=>{let d=i.value?.querySelector?.(".bh-item.is-open .bh-panel");d&&ni(d)})}function bt(d){o.value!==d&&(d&&!o.value?document.addEventListener("keydown",h):!d&&o.value&&document.removeEventListener("keydown",h),o.value=d,d&&Oe())}function Nt(){Ae(),ye(),ne=setTimeout(()=>{bt(null)},es)}function nt(d){Ae(),ye(),o.value!==d&&(bt(d),Ke(d,!1))}function _e(d){if(ye(),o.value===d){Ae();return}Ae(),Ve=setTimeout(()=>{Ve=null,nt(d)},es)}function it(d,y){(y.key==="ArrowDown"||y.key===" ")&&(y.preventDefault(),o.value===d?(Ae(),ye(),bt(null)):nt(d))}function Kt(){P.dynamicsTotal=0,(S.isLogin||dt())&&Xi(S.mid||dt())}function gt(d,y){if(y!=="local")return;let m=S.mid||dt();m&&d[oi(m)]&&(P.dynamicsTotal=0)}async function qe(){try{let d=await Sr();d&&(Object.assign(S,d),a.value=!1)}catch{}}async function ot(){try{let d=await Vr();if(Object.assign(S,d),a.value=!1,d.isLogin){t.state.site.isDynamic&&(P.dynamicsTotal=0,await Xi(d.mid));let y=await Ji(!1,d.mid);Object.assign(P,y),t.state.site.isDynamic&&(P.dynamicsTotal=0)}}catch{a.value=!1}}async function Ke(d,y=!1){if(!(!d||d==="categories"||d==="upload")){if(d==="messages"){if(!S.isLogin)return;try{let m=await Ji(y,S.mid);Object.assign(P,m)}catch{}return}if(d==="userInfo"){if(!S.isLogin)return;try{B.value=await Ar(y)}catch{}return}if(S.isLogin){if(d==="dynamics"){let m=++s.dynamics,_=u.value;P.dynamicsTotal=0,r.dynamics=!0;try{let w=await Lr(_,y);if(s.dynamics===m&&u.value===_){g.value=w.items||[];let E=S.mid||dt();E&&w.baseline&&(Cn("unread"),Nn(E,w.baseline).catch(()=>{}))}}catch{}finally{s.dynamics===m&&(r.dynamics=!1)}return}if(d==="favorites"){let m=++s.favorites,_=s.favItems;r.favorites=!0;let w=!1;try{let E=await Fr(S.mid,y);if(s.favorites!==m)return;if(p.value=E,E.length){let k=l.value&&E.some(x=>x.id===l.value)?l.value:E[0].id;l.value=k,w=!0,await T(k,y)}else C.value=[]}catch{}finally{!w&&s.favorites===m&&s.favItems===_&&(r.favorites=!1)}return}if(d==="watchlater"){let m=++s.watchlater;r.watchlater=!0;try{let _=await Hr(y);s.watchlater===m&&(A.value=_)}catch{}finally{s.watchlater===m&&(r.watchlater=!1)}return}if(d==="history"){let m=++s.history;r.history=!0;try{let _=await Ur(y);s.history===m&&($.value=_)}catch{}finally{s.history===m&&(r.history=!1)}return}if(d==="live"){let m=++s.live;r.live=!0;try{let _=await jr(y);s.live===m&&(D.value=_)}catch{}finally{s.live===m&&(r.live=!1)}}}}}async function T(d,y=!1){let m=++s.favItems;r.favorites=!0;try{let _=await $r(d,y);s.favItems===m&&l.value===d&&(C.value=_)}catch{s.favItems===m&&l.value===d&&(C.value=[])}finally{s.favItems===m&&(r.favorites=!1)}}async function N(d){u.value!==d&&(u.value=d,await Ke("dynamics",!1))}async function V(d){l.value!==d&&(l.value=d,C.value=[],await T(d,!1))}async function pe(d){if(!d||G[d])return;await Br(d)&&(G[d]=!0)}async function c(d){await zr(d)&&(A.value=A.value.filter(m=>m.aid!==d))}function h(d){d.key==="Escape"&&o.value&&bt(null)}return wn(()=>{qe(),chrome.storage?.onChanged?.addListener?.(gt),typeof requestIdleCallback=="function"?ve=requestIdleCallback(()=>ot()):ve=setTimeout(()=>ot(),80)}),Yn(()=>{Ae(),ye(),document.removeEventListener("keydown",h),chrome.runtime?.id&&chrome.storage?.onChanged?.removeListener?.(gt),typeof cancelIdleCallback=="function"&&ve?cancelIdleCallback(ve):clearTimeout(ve)}),(d,y)=>(b(),v("header",{ref_key:"headerRef",ref:i,class:W(["bh-root",tt.value]),style:De(ht.value),"aria-label":"BewlyHeader \u81EA\u5B9A\u4E49\u5BFC\u822A\u680F"},[f("nav",w1,[y[4]||(y[4]=f("div",{class:"bh-pad bh-left-pad","aria-hidden":"true"},null,-1)),f("div",x1,[(b(!0),v(I,null,ce(Ue.value,(m,_)=>(b(),v(I,{key:m.id},[R(" \u5F39\u6027\u7A7A\u767D 1/2/3 "),m.kind==="blank"?(b(),v("div",{key:0,class:"bh-blank","data-blank":m.id,"aria-hidden":"true"},null,8,E1)):m.kind==="search"?(b(),v(I,{key:1},[R(" \u641C\u7D22\u6846 "),f("div",N1,[Y(Wr,{"open-in-new-tab":e.state.settings.openInNewTab,"is-video-page":e.state.site.isVideo},null,8,["open-in-new-tab","is-video-page"])])],2112)):m.kind==="nav"?(b(),v(I,{key:2},[R(" \u6587\u672C\u5BFC\u822A\u9879\uFF08\u9996\u9875/\u5206\u533A/\u756A\u5267/\u76F4\u64AD/\u6392\u884C\u699C\u7B49\uFF09 "),f("div",{class:W(["bh-item",{"is-open":o.value===m.id}]),onMouseenter:w=>m.hasPanel&&_e(m.id),onMouseleave:w=>m.hasPanel&&Nt()},[f("a",{class:W(["bh-nav-trigger",{"bh-logo-trigger":m.id==="logo"}]),href:m.href,target:de.value,onKeydown:w=>m.hasPanel&&it(m.id,w)},[m.id==="logo"?(b(),v("span",O1,[Y(ue,{name:"logo",size:22})])):R("v-if",!0),f("span",null,F(m.label),1),m.hasPanel?(b(),zt(ue,{key:1,name:"chevron",size:13,class:"bh-caret"})):R("v-if",!0)],42,C1),m.hasPanel&&o.value===m.id?(b(),zt(no,{key:0,panel:m.id,align:Ce(_),user:S,unread:P,target:de.value,loading:!!r[m.id],"live-list":D.value,onRefresh:y[0]||(y[0]=w=>Ke(w,!0))},null,8,["panel","align","user","unread","target","loading","live-list"])):R("v-if",!0)],42,k1)],2112)):(b(),v(I,{key:3},[R(" \u56FE\u6807\u529F\u80FD\u9879\uFF08\u5934\u50CF/\u5927\u4F1A\u5458/\u6D88\u606F/\u52A8\u6001/\u6536\u85CF/\u7A0D\u540E\u518D\u770B/\u5386\u53F2/\u6295\u7A3F\uFF09 "),f("div",{class:W(["bh-item",{"is-open":o.value===m.id}]),onMouseenter:w=>m.hasPanel&&_e(m.id),onMouseleave:w=>m.hasPanel&&Nt()},[m.id==="userInfo"?(b(),v("a",{key:0,class:"bh-avatar-btn",href:pt("userInfo"),target:S.isLogin?de.value:"_self",title:S.isLogin?S.uname:a.value?"":"\u767B\u5F55 B \u7AD9",onKeydown:y[1]||(y[1]=w=>it("userInfo",w))},[S.isLogin&&S.face?(b(),v("img",{key:0,class:"bh-avatar-img",src:S.face,alt:S.uname,referrerpolicy:"no-referrer"},null,8,T1)):a.value?(b(),v("span",V1)):(b(),v("span",A1,"\u767B\u5F55"))],40,D1)):m.id==="upload"?(b(),v("a",{key:1,class:W(["bh-upload-btn",{"is-icon-only":e.state.settings.hideRightText}]),href:pt("upload"),target:de.value,title:"\u6295\u7A3F",onKeydown:y[2]||(y[2]=w=>it("upload",w))},[Y(ue,{name:"upload",size:16}),e.state.settings.hideRightText?R("v-if",!0):(b(),v("span",R1,"\u6295\u7A3F"))],42,M1)):(b(),v("a",{key:2,class:W(["bh-right-trigger",{"is-icon-only":e.state.settings.hideRightText}]),href:pt(m.id),target:de.value,title:m.label,onClick:w=>m.id==="dynamics"&&Kt(),onKeydown:w=>m.hasPanel&&it(m.id,w)},[f("span",I1,[Y(ue,{name:m.id,size:20},null,8,["name"])]),e.state.settings.hideRightText?R("v-if",!0):(b(),v("span",L1,F(m.label),1)),mt(m.id)>0?(b(),v("span",F1,F(mt(m.id)>99?"99+":mt(m.id)),1)):R("v-if",!0)],42,P1)),m.id==="userInfo"&&o.value==="userInfo"?(b(),zt(Gr,{key:3,user:S,stat:B.value,target:de.value,align:Ce(_)},null,8,["user","stat","target","align"])):m.hasPanel&&o.value===m.id?(b(),zt(no,{key:4,panel:m.id,align:Ce(_),user:S,unread:P,target:de.value,loading:!!r[m.id],"dynamics-tab":u.value,dynamics:g.value,"fav-folders":p.value,"active-fav-id":l.value,"fav-items":C.value,watchlater:A.value,history:$.value,"added-watch-later":G,onChangeDynamicsTab:N,onSelectFavFolder:V,onRefresh:y[3]||(y[3]=w=>Ke(w,!0)),onAddWatchlater:pe,onRemoveWatchlater:c},null,8,["panel","align","user","unread","target","loading","dynamics-tab","dynamics","fav-folders","active-fav-id","fav-items","watchlater","history","added-watch-later"])):R("v-if",!0)],42,S1)],2112))],64))),128))]),y[5]||(y[5]=f("div",{class:"bh-pad bh-right-pad","aria-hidden":"true"},null,-1))])],6))}};var si=`:host {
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
  animation: bh-pop-in 150ms ease-out both;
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
  transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}

.bh-avatar-btn:hover,
.bh-item.is-open .bh-avatar-btn {
  transform: scale(1.08);
  border-color: var(--bh-pink);
  box-shadow: 0 4px 12px rgba(251, 114, 153, 0.3);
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
  top: calc(100% + 4px);
  max-width: calc(100vw - 24px);
  border-radius: var(--bh-radius-panel);
  background: var(--bh-surface);
  border: 1px solid var(--bh-border);
  box-shadow: var(--bh-shadow-panel);
  color: var(--bh-text-1);
  box-sizing: border-box;
  overflow: hidden;
  z-index: 10030;
  translate: var(--bh-shift-x, 0px) 0;
  animation: bh-pop-in 160ms ease-out both;
}

/* Invisible hover bridge so moving from trigger to panel never drops hover */
.bh-panel::before {
  content: "";
  position: absolute;
  top: -12px;
  left: 0;
  right: 0;
  height: 12px;
}

.bh-panel-left {
  left: 0;
  transform-origin: top left;
}

.bh-panel-center {
  left: 50%;
  transform: translateX(-50%);
  transform-origin: top center;
  animation-name: bh-pop-in-center;
}

.bh-panel-right {
  right: 0;
  transform-origin: top right;
}

@keyframes bh-pop-in {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bh-pop-in-center {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bh-bar,
  .bh-nav-trigger,
  .bh-right-trigger,
  .bh-avatar-btn,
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

.bh-icon-btn {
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
  transition: background-color 130ms ease, color 130ms ease;
}

.bh-icon-btn:hover {
  background: var(--bh-surface-hover);
  color: var(--bh-pink);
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
  padding: 18px 16px 14px;
}

.bh-user-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
}

.bh-user-avatar-lg {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--bh-pink);
  box-shadow: 0 4px 14px rgba(251, 114, 153, 0.25);
}

.bh-user-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--bh-text-1);
}

.bh-user-badges {
  display: flex;
  align-items: center;
  gap: 6px;
}

.bh-vip-pill {
  padding: 2px 8px;
  border-radius: 999px;
  background: linear-gradient(135deg, #fb7299, #ff5c8a);
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
}

.bh-lv-pill {
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--bh-blue-soft);
  color: var(--bh-blue);
  font-size: 11px;
  font-weight: 700;
}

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
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 10px;
  padding: 7px 10px;
  border-radius: 9px;
  background: var(--bh-surface-2);
  font-size: 12px;
  color: var(--bh-text-2);
}

.bh-coins-val {
  color: var(--bh-text-1);
  font-weight: 600;
  margin-left: 3px;
}

.bh-stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-top: 12px;
  padding: 10px 0;
  border-top: 1px solid var(--bh-border);
  border-bottom: 1px solid var(--bh-border);
}

.bh-stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-decoration: none;
  color: var(--bh-text-1);
  padding: 4px;
  border-radius: 8px;
  transition: background-color 130ms ease, color 130ms ease;
}

.bh-stat-item:hover {
  background: var(--bh-surface-hover);
  color: var(--bh-pink);
}

.bh-stat-num {
  font-size: 15px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.bh-stat-label {
  font-size: 11.5px;
  color: var(--bh-text-3);
}

.bh-user-links {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 10px;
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
  width: auto;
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
`;var H1={"www.bilibili.com":"www","bilibili.com":"www","t.bilibili.com":"t","search.bilibili.com":"search","space.bilibili.com":"space","message.bilibili.com":"message"},B1=["/blackboard/","/festival/","/activity/","/correspond/","/h5/","/player/"],z1=["/read","/opus","/account/history","/history","/v/topic/detail","/watchlater/list"],U1=/^\/(?:(?:zh-CN|zh-TW|zh-HK|zh-SG|en|ja|ko)\/)?(?:index\.html)?$/i;function ns(e=window.location,t=window.self===window.top){if(!t)return{supported:!1,reason:"iframe"};let n=(e.hostname||"").toLowerCase(),i=e.pathname||"/",o=H1[n];if(!o)return{supported:!1,reason:"host-excluded",hostname:n};if(o==="www"&&B1.some(B=>i.startsWith(B)))return{supported:!1,reason:"path-excluded",siteId:o,hostname:n,pathname:i};let r=o==="www"&&U1.test(i),s=o==="www"&&i.startsWith("/v/topic/detail"),a=o==="www"&&i.startsWith("/v/")&&!i.startsWith("/v/popular")&&!s,u=o==="space",g=o==="search",p=o==="message",l=o==="t",C=o==="www"&&(i.startsWith("/account/history")||i==="/history"||i.startsWith("/history/")),A=o==="www"&&(i.startsWith("/video/")||i.startsWith("/bangumi/play/")),$=!u&&!(o==="www"&&z1.some(B=>i.startsWith(B))),D=r||u,G=a;return{supported:!0,siteId:o,hostname:n,pathname:i,isHome:r,isChannel:a,isSpace:u,isSearch:g,isMessage:p,isDynamic:l,isHistoryPage:C,isVideo:A,allowGlobalFixed:$,hasBannerImmediate:D,hasBannerCandidate:G,hasBanner:D||G}}function is(e,t){return!e?.supported||!t?.enabled?!1:Array.isArray(t.enabledSites)&&t.enabledSites.includes(e.siteId)}function os(e=document){let t=e.querySelectorAll?.(".animated-banner video, .banner-img img, #banner_link, .international-header .bili-banner, .bili-header__banner");if(!t||!t.length)return!1;for(let n of t)if(n.style?.backgroundImage||n.getAttribute?.("src")||n.src||n.querySelector?.(".animated-banner, .banner-img img, video"))return!0;return!1}var j1=[{id:"blank1",label:"\u5F39\u6027\u7A7A\u767D 1",desc:"\u6700\u5DE6\u4FA7\u5F39\u6027\u5360\u4F4D\uFF08\u9ED8\u8BA4\u9690\u85CF\uFF09",kind:"blank"},{id:"logo",label:"\u9996\u9875",desc:"B \u7AD9\u4E3B\u7AD9\u5165\u53E3",kind:"nav"},{id:"categories",label:"\u5206\u533A",desc:"\u5168\u7AD9\u5206\u533A\u5BFC\u822A\u7F51\u683C",kind:"nav"},{id:"bangumi",label:"\u756A\u5267",desc:"\u756A\u5267\u9891\u9053\u5165\u53E3",kind:"nav"},{id:"ranking",label:"\u6392\u884C\u699C",desc:"\u70ED\u95E8\u4E0E\u5168\u7AD9\u6392\u884C\u699C",kind:"nav"},{id:"live",label:"\u76F4\u64AD",desc:"\u76F4\u64AD\u5165\u53E3\u4E0E\u5173\u6CE8\u5F00\u64AD\u5217\u8868",kind:"nav"},{id:"game",label:"\u6E38\u620F\u4E2D\u5FC3",desc:"\u54D4\u54E9\u54D4\u54E9\u6E38\u620F\u4E2D\u5FC3",kind:"nav"},{id:"mall",label:"\u4F1A\u5458\u8D2D",desc:"\u5468\u8FB9\u4E0E\u6F2B\u5C55\u7968\u52A1",kind:"nav"},{id:"manga",label:"\u6F2B\u753B",desc:"\u54D4\u54E9\u54D4\u54E9\u6F2B\u753B",kind:"nav"},{id:"download",label:"\u4E0B\u8F7D\u5BA2\u6237\u7AEF",desc:"\u5BA2\u6237\u7AEF\u4E0B\u8F7D\u5165\u53E3",kind:"nav"},{id:"blank2",label:"\u5F39\u6027\u7A7A\u767D 2",desc:"\u5DE6\u4FA7\u5BFC\u822A\u4E0E\u641C\u7D22\u6846\u4E4B\u95F4\u7684\u5F39\u6027\u5360\u4F4D",kind:"blank"},{id:"search",label:"\u641C\u7D22\u6846",desc:"\u70ED\u641C\u3001\u641C\u7D22\u5386\u53F2\u4E0E\u5B9E\u65F6\u8054\u60F3",kind:"search"},{id:"blank3",label:"\u5F39\u6027\u7A7A\u767D 3",desc:"\u641C\u7D22\u6846\u4E0E\u53F3\u4FA7\u56FE\u6807\u4E4B\u95F4\u7684\u5F39\u6027\u5360\u4F4D",kind:"blank"},{id:"userInfo",label:"\u7528\u6237\u5934\u50CF",desc:"\u4E2A\u4EBA\u8D44\u4EA7\u5361\u7247\u4E0E\u8D26\u53F7\u7BA1\u7406",kind:"action"},{id:"vip",label:"\u5927\u4F1A\u5458",desc:"\u5927\u4F1A\u5458\u4E2D\u5FC3\u5165\u53E3",kind:"action"},{id:"messages",label:"\u6D88\u606F",desc:"\u672A\u8BFB\u6570\u63D0\u9192\u4E0E\u5206\u7C7B\u76F4\u8FBE",kind:"action"},{id:"dynamics",label:"\u52A8\u6001",desc:"\u5173\u6CE8 UP \u52A8\u6001\u56FE\u6587\u6D41",kind:"action"},{id:"favorites",label:"\u6536\u85CF",desc:"\u6536\u85CF\u5939\u5206\u7C7B\u4E0E\u89C6\u9891\u5217\u8868",kind:"action"},{id:"watchlater",label:"\u7A0D\u540E\u518D\u770B",desc:"\u5F85\u770B\u5217\u8868\u4E0E\u5FEB\u6377\u79FB\u9664",kind:"action"},{id:"history",label:"\u5386\u53F2",desc:"\u89C2\u770B\u5386\u53F2\u4E0E\u8FDB\u5EA6\u6761\u7B5B\u9009",kind:"action"},{id:"upload",label:"\u6295\u7A3F",desc:"\u521B\u4F5C\u4E2D\u5FC3\u4E0E\u6295\u7A3F\u5FEB\u6377\u5165\u53E3",kind:"action"},{id:"blank4",label:"\u5F39\u6027\u7A7A\u767D 4",desc:"\u6700\u53F3\u4FA7\u5F39\u6027\u5360\u4F4D\uFF08\u9ED8\u8BA4\u9690\u85CF\uFF09",kind:"blank"}],q1=[{id:"www",label:"\u4E3B\u7AD9",desc:"\u9996\u9875\u3001\u89C6\u9891\u3001\u756A\u5267\u3001\u5206\u533A\u3001\u6392\u884C\u699C\u4E0E\u4E13\u680F"},{id:"t",label:"\u52A8\u6001\u9875",desc:"t.bilibili.com \u5173\u6CE8\u52A8\u6001\u6D41"},{id:"search",label:"\u641C\u7D22\u9875",desc:"search.bilibili.com \u641C\u7D22\u7ED3\u679C\u9875"},{id:"space",label:"\u4E2A\u4EBA\u7A7A\u95F4",desc:"space.bilibili.com UP \u4E3B\u4E0E\u4E2A\u4EBA\u4E3B\u9875"},{id:"message",label:"\u6D88\u606F\u4E2D\u5FC3",desc:"message.bilibili.com \u4E92\u52A8\u6D88\u606F\u4E0E\u79C1\u4FE1"}],On=j1.map(e=>e.id),io=new Set(On),K1=new Set(q1.map(e=>e.id)),ss=new Set(["blank1","blank2","blank3","blank4"]),re={enabled:!0,theme:"auto",transparentOnBanner:!0,globalFixed:!0,shadow:!0,height:54,paddingPercent:4,searchBarWidth:22,hideRightText:!1,hideFixedChannel:!0,disableHoverPreview:!1,openInNewTab:!1,itemOrder:[...On],hiddenItems:["blank1","blank4","game","mall","manga","download","vip"],enabledSites:["www","t","search","space","message"]};function rs(e,t){let n=new Set,i=new Set(t),o=[];if(Array.isArray(e))for(let r of e)typeof r=="string"&&i.has(r)&&!n.has(r)&&(n.add(r),o.push(r));for(let r of t)n.has(r)||o.push(r);return o}function as(e,t,n){if(!Array.isArray(e))return[...n];let i=new Set,o=[];for(let r of e)typeof r=="string"&&t.has(r)&&!i.has(r)&&(i.add(r),o.push(r));return o}function ls(e){return Array.isArray(e.itemOrder)&&e.itemOrder.includes("blank4")}function W1(e){if(ls(e))return rs(e.itemOrder,On);if(Array.isArray(e.itemOrder)||Array.isArray(e.leftOrder)||Array.isArray(e.rightOrder)){let n=(Array.isArray(e.itemOrder)?e.itemOrder:[...e.leftOrder||[],"search",...e.rightOrder||[]]).filter(o=>typeof o=="string"&&io.has(o)&&!ss.has(o)),i=n.indexOf("search");if(i>=0){let o=n.slice(0,i),r=n.slice(i+1);return rs(["blank1",...o,"blank2","search","blank3",...r,"blank4"],On)}}return[...On]}function G1(e){if(ls(e))return as(e.hiddenItems,io,re.hiddenItems);if(!Array.isArray(e.hiddenItems))return[...re.hiddenItems];let t=e.hiddenItems.filter(n=>typeof n=="string"&&io.has(n)&&!ss.has(n));return e.showSearch===!1&&!t.includes("search")&&t.push("search"),[...new Set(["blank1","blank4",...t])]}function ai(e={}){let t=Number(e.height),n=Number(e.paddingPercent),i=Number(e.searchBarWidth),o=e.theme==="light"||e.theme==="dark"?e.theme:"auto";return{enabled:typeof e.enabled=="boolean"?e.enabled:re.enabled,theme:o,transparentOnBanner:typeof e.transparentOnBanner=="boolean"?e.transparentOnBanner:re.transparentOnBanner,globalFixed:typeof e.globalFixed=="boolean"?e.globalFixed:re.globalFixed,shadow:typeof e.shadow=="boolean"?e.shadow:re.shadow,height:t>=48&&t<=64?t:re.height,paddingPercent:Number.isFinite(n)&&n>=0&&n<=15?n:re.paddingPercent,searchBarWidth:Number.isFinite(i)&&i>=10&&i<=45?i:re.searchBarWidth,hideRightText:typeof e.hideRightText=="boolean"?e.hideRightText:re.hideRightText,disableHoverPreview:e.disableHoverPreview===!0,hideFixedChannel:typeof e.hideFixedChannel=="boolean"?e.hideFixedChannel:re.hideFixedChannel,openInNewTab:typeof e.openInNewTab=="boolean"?e.openInNewTab:re.openInNewTab,itemOrder:W1(e),hiddenItems:G1(e),enabledSites:as(e.enabledSites,K1,re.enabledSites)}}function cs(e,t){let n={},i=!1;function o(r,s){if(i||s!=="sync")return;let a={},u=!1;for(let g of Object.keys(re))r[g]&&(a[g]=r[g].newValue??re[g],u=!0);u&&(n?Object.assign(n,a):e(a))}return chrome.storage.onChanged.addListener(o),chrome.storage.sync.get(re,r=>{if(i)return;let s=chrome.runtime.lastError,a=ai({...re,...r,...n});n=null,s?t?.():e(a)}),()=>{i=!0,chrome.runtime?.id&&chrome.storage.onChanged.removeListener(o)}}var oo="bewly-header-v3-host",Y1="bewly-header-v3-sentinel",ro=chrome.runtime.getManifest().version;function us(e){if(e==="dark")return!0;if(e==="light")return!1;let t=document.documentElement;return t?.classList?.contains("dark")||t?.classList?.contains("bili_dark")||t?.getAttribute("data-dark")==="true"||t?.getAttribute("data-theme")==="dark"||document.body?.classList?.contains("dark")?!0:!!window.matchMedia?.("(prefers-color-scheme: dark)").matches}function Z1(){if(document.fullscreenElement)return!0;let e=document.documentElement,t=document.body;return!!(e?.classList?.contains("player-full-win")||t?.classList?.contains("player-full-win")||t?.classList?.contains("webscreen-fix")||t?.classList?.contains("bpx-state-web-fullscreen"))}function J1(){let e=ns();if(!e.supported)return{version:ro,dispose(){}};let t=Le({site:e,settings:ai(re),hasBanner:e.hasBannerImmediate,isDark:us("auto"),isHiddenFullscreen:!1}),n=!1,i=!1,o=null,r=null,s=null,a=null,u=null;function g(){clearTimeout(u),u=null}function p(){if(g(),e.hasBannerImmediate){t.hasBanner=!0;return}if(!e.hasBannerCandidate){t.hasBanner=!1;return}let S=0,B=6,P=()=>{if(!(n||!i)){if(os(document)){t.hasBanner=!0,u=null;return}S+=1,S<B?u=setTimeout(P,250):(t.hasBanner=!1,u=null)}};P()}function l(){t.isDark=us(t.settings.theme)}function C(){t.isHiddenFullscreen=Z1()}function A(){if(n||i)return;if(!document.body){document.addEventListener("DOMContentLoaded",A,{once:!0});return}document.getElementById(oo)?.remove(),r=document.createElement("div"),r.id=oo;let S=r.attachShadow({mode:"open"});if(typeof CSSStyleSheet=="function"&&Array.isArray(S.adoptedStyleSheets))try{let P=new CSSStyleSheet;P.replaceSync(si),S.adoptedStyleSheets=[P]}catch{let P=document.createElement("style");P.textContent=si,S.append(P)}else{let P=document.createElement("style");P.textContent=si,S.append(P)}let B=document.createElement("div");S.append(B),document.body.insertAdjacentElement("beforeend",r),o=kr(ts,{state:t}),o.mount(B),i=!0,l(),C(),p(),s=window.matchMedia?.("(prefers-color-scheme: dark)"),s?.addEventListener?.("change",l),document.addEventListener("fullscreenchange",C),typeof MutationObserver=="function"&&document.documentElement&&(a=new MutationObserver(()=>{l(),C()}),a.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-dark","data-theme"]}),e.isVideo&&document.body&&a.observe(document.body,{attributes:!0,attributeFilter:["class"]}))}function $(){g(),document.removeEventListener("DOMContentLoaded",A),document.removeEventListener("fullscreenchange",C),s?.removeEventListener?.("change",l),s=null,a?.disconnect(),a=null,o&&(o.unmount(),o=null),r?.remove(),r=null,i=!1}function D(S){if(n)return;let B=ai({...t.settings,...S});Object.assign(t.settings,B),is(e,t.settings)?(l(),A()):$()}let G=cs(D,()=>{console.warn("BewlyHeader \u65E0\u6CD5\u8BFB\u53D6\u8BBE\u7F6E\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u503C\u3002"),D(re)});return{version:ro,dispose(){n=!0,G(),$()}}}var ds=window.__BILI_HF_CONTENT__;if(ds?.version!==ro){ds?.dispose?.(),document.getElementById?.(oo)?.remove(),document.getElementById?.(Y1)?.remove();for(let e of["hide-promo","hide-download","hide-right-text","hide-fixed-channel","motion"])document.documentElement?.removeAttribute("data-bili-hf-"+e);window.__BILI_HF_CONTENT__=J1()}})();
