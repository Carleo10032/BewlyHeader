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
**/function Ut(e){let t=Object.create(null);for(let n of e.split(","))t[n]=1;return n=>n in t}var ie={},Dt=[],Vt=()=>{},ki=()=>!1,jt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),an=e=>e.startsWith("onUpdate:"),Ce=Object.assign,Ci=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},Ks=Object.prototype.hasOwnProperty,Y=(e,t)=>Ks.call(e,t),j=Array.isArray,Tt=e=>qn(e)==="[object Map]",jn=e=>qn(e)==="[object Set]";var re=e=>typeof e=="function",fe=e=>typeof e=="string",Ke=e=>typeof e=="symbol",ce=e=>e!==null&&typeof e=="object",Oi=e=>(ce(e)||re(e))&&re(e.then)&&re(e.catch),Ao=Object.prototype.toString,qn=e=>Ao.call(e),Si=e=>qn(e).slice(8,-1),Kn=e=>qn(e)==="[object Object]",Wn=e=>fe(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,qt=Ut(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");var Gn=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},Ws=/-\w/g,Fe=Gn(e=>e.replace(Ws,t=>t.slice(1).toUpperCase())),Gs=/\B([A-Z])/g,dt=Gn(e=>e.replace(Gs,"-$1").toLowerCase()),ln=Gn(e=>e.charAt(0).toUpperCase()+e.slice(1)),cn=Gn(e=>e?`on${ln(e)}`:""),_t=(e,t)=>!Object.is(e,t),Kt=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Zn=(e,t,n,i=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:i,value:n})},un=e=>{let t=parseFloat(e);return isNaN(t)?e:t},Di=e=>{let t=fe(e)?Number(e):NaN;return isNaN(t)?e:t},To,dn=()=>To||(To=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function He(e){if(j(e)){let t={};for(let n=0;n<e.length;n++){let i=e[n],o=fe(i)?Xs(i):He(i);if(o)for(let r in o)t[r]=o[r]}return t}else if(fe(e)||ce(e))return e}var Zs=/;(?![^(]*\))/g,Ys=/:([^]+)/,Js=/\/\*[^]*?\*\//g;function Xs(e){let t={};return e.replace(Js,"").split(Zs).forEach(n=>{if(n){let i=n.split(Ys);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function ue(e){let t="";if(fe(e))t=e;else if(j(e))for(let n=0;n<e.length;n++){let i=ue(e[n]);i&&(t+=i+" ")}else if(ce(e))for(let n in e)e[n]&&(t+=n+" ");return t.trim()}var Mo="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Ro=Ut(Mo),Qs=Ut(Mo+",async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function Yn(e){return!!e||e===""}var Po=e=>!!(e&&e.__v_isRef===!0),I=e=>fe(e)?e:e==null?"":j(e)||ce(e)&&(e.toString===Ao||!re(e.toString))?Po(e)?I(e.value):JSON.stringify(e,Lo,2):String(e),Lo=(e,t)=>Po(t)?Lo(e,t.value):Tt(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[i,o],r)=>(n[Ni(i,r)+" =>"]=o,n),{})}:jn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Ni(n))}:Ke(t)?Ni(t):ce(t)&&!j(t)&&!Kn(t)?String(t):t,Ni=(e,t="")=>{var n;return Ke(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var Pe,mn=class{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Pe,!t&&Pe&&(this.index=(Pe.scopes||(Pe.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){let n=Pe;try{return Pe=this,t()}finally{Pe=n}}}on(){++this._on===1&&(this.prevScope=Pe,Pe=this)}off(){this._on>0&&--this._on===0&&(Pe=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,i=this.scopes.length;n<i;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){let o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}};var ae;var Vi=new WeakSet,bn=class{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Pe&&Pe.active&&Pe.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Vi.has(this)&&(Vi.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||$o(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Io(this),Bo(this);let t=ae,n=We;ae=this,We=!0;try{return this.fn()}finally{zo(this),ae=t,We=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Ui(t);this.deps=this.depsTail=void 0,Io(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Vi.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Mi(this)&&this.run()}get dirty(){return Mi(this)}},Ho=0,hn,pn;function $o(e,t=!1){if(e.flags|=8,t){e.next=pn,pn=e;return}e.next=hn,hn=e}function Bi(){Ho++}function zi(){if(--Ho>0)return;if(pn){let t=pn;for(pn=void 0;t;){let n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;hn;){let t=hn;for(hn=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){e||(e=i)}t=n}}if(e)throw e}function Bo(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function zo(e){let t,n=e.depsTail,i=n;for(;i;){let o=i.prevDep;i.version===-1?(i===n&&(n=o),Ui(i),ea(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=o}e.deps=t,e.depsTail=n}function Mi(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Uo(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Uo(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===gn)||(e.globalVersion=gn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Mi(e))))return;e.flags|=2;let t=e.dep,n=ae,i=We;ae=e,We=!0;try{Bo(e);let o=e.fn(e._value);(t.version===0||_t(o,e._value))&&(e.flags|=128,e._value=o,t.version++)}catch(o){throw t.version++,o}finally{ae=n,We=i,zo(e),e.flags&=-3}}function Ui(e,t=!1){let{dep:n,prevSub:i,nextSub:o}=e;if(i&&(i.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=i,e.nextSub=void 0),n.subs===e&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)Ui(r,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function ea(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var We=!0,jo=[];function wt(){jo.push(We),We=!1}function xt(){let e=jo.pop();We=e===void 0?!0:e}function Io(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let n=ae;ae=void 0;try{t()}finally{ae=n}}}var gn=0,Ri=class{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},vn=class{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!ae||!We||ae===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ae)n=this.activeLink=new Ri(ae,this),ae.deps?(n.prevDep=ae.depsTail,ae.depsTail.nextDep=n,ae.depsTail=n):ae.deps=ae.depsTail=n,qo(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=ae.depsTail,n.nextDep=void 0,ae.depsTail.nextDep=n,ae.depsTail=n,ae.deps===n&&(ae.deps=i)}return n}trigger(t){this.version++,gn++,this.notify(t)}notify(t){Bi();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{zi()}}};function qo(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)qo(i)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var Pi=new WeakMap,Mt=Symbol(""),Li=Symbol(""),yn=Symbol("");function ve(e,t,n){if(We&&ae){let i=Pi.get(e);i||Pi.set(e,i=new Map);let o=i.get(n);o||(i.set(n,o=new vn),o.map=i,o.key=n),o.track()}}function tt(e,t,n,i,o,r){let s=Pi.get(e);if(!s){gn++;return}let a=d=>{d&&d.trigger()};if(Bi(),t==="clear")s.forEach(a);else{let d=j(e),m=d&&Wn(n);if(d&&n==="length"){let f=Number(i);s.forEach((c,w)=>{(w==="length"||w===yn||!Ke(w)&&w>=f)&&a(c)})}else switch((n!==void 0||s.has(void 0))&&a(s.get(n)),m&&a(s.get(yn)),t){case"add":d?m&&a(s.get("length")):(a(s.get(Mt)),Tt(e)&&a(s.get(Li)));break;case"delete":d||(a(s.get(Mt)),Tt(e)&&a(s.get(Li)));break;case"set":Tt(e)&&a(s.get(Mt));break}}zi()}function Wt(e){let t=Z(e);return t===e?t:(ve(t,"iterate",yn),Ge(e)?t:t.map(ge))}function wn(e){return ve(e=Z(e),"iterate",yn),e}var ta={__proto__:null,[Symbol.iterator](){return Ti(this,Symbol.iterator,ge)},concat(...e){return Wt(this).concat(...e.map(t=>j(t)?Wt(t):t))},entries(){return Ti(this,"entries",e=>(e[1]=ge(e[1]),e))},every(e,t){return ft(this,"every",e,t,void 0,arguments)},filter(e,t){return ft(this,"filter",e,t,n=>n.map(ge),arguments)},find(e,t){return ft(this,"find",e,t,ge,arguments)},findIndex(e,t){return ft(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return ft(this,"findLast",e,t,ge,arguments)},findLastIndex(e,t){return ft(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return ft(this,"forEach",e,t,void 0,arguments)},includes(...e){return Ai(this,"includes",e)},indexOf(...e){return Ai(this,"indexOf",e)},join(e){return Wt(this).join(e)},lastIndexOf(...e){return Ai(this,"lastIndexOf",e)},map(e,t){return ft(this,"map",e,t,void 0,arguments)},pop(){return fn(this,"pop")},push(...e){return fn(this,"push",e)},reduce(e,...t){return Fo(this,"reduce",e,t)},reduceRight(e,...t){return Fo(this,"reduceRight",e,t)},shift(){return fn(this,"shift")},some(e,t){return ft(this,"some",e,t,void 0,arguments)},splice(...e){return fn(this,"splice",e)},toReversed(){return Wt(this).toReversed()},toSorted(e){return Wt(this).toSorted(e)},toSpliced(...e){return Wt(this).toSpliced(...e)},unshift(...e){return fn(this,"unshift",e)},values(){return Ti(this,"values",ge)}};function Ti(e,t,n){let i=wn(e),o=i[t]();return i!==e&&!Ge(e)&&(o._next=o.next,o.next=()=>{let r=o._next();return r.done||(r.value=n(r.value)),r}),o}var na=Array.prototype;function ft(e,t,n,i,o,r){let s=wn(e),a=s!==e&&!Ge(e),d=s[t];if(d!==na[t]){let c=d.apply(e,r);return a?ge(c):c}let m=n;s!==e&&(a?m=function(c,w){return n.call(this,ge(c),w,e)}:n.length>2&&(m=function(c,w){return n.call(this,c,w,e)}));let f=d.call(s,m,i);return a&&o?o(f):f}function Fo(e,t,n,i){let o=wn(e),r=n;return o!==e&&(Ge(e)?n.length>3&&(r=function(s,a,d){return n.call(this,s,a,d,e)}):r=function(s,a,d){return n.call(this,s,ge(a),d,e)}),o[t](r,...i)}function Ai(e,t,n){let i=Z(e);ve(i,"iterate",yn);let o=i[t](...n);return(o===-1||o===!1)&&En(n[0])?(n[0]=Z(n[0]),i[t](...n)):o}function fn(e,t,n=[]){wt(),Bi();let i=Z(e)[t].apply(e,n);return zi(),xt(),i}var ia=Ut("__proto__,__v_isRef,__isVue"),Ko=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ke));function oa(e){Ke(e)||(e=String(e));let t=Z(this);return ve(t,"has",e),t.hasOwnProperty(e)}var Qn=class{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,i){if(n==="__v_skip")return t.__v_skip;let o=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!o;if(n==="__v_isReadonly")return o;if(n==="__v_isShallow")return r;if(n==="__v_raw")return i===(o?r?ha:Zo:r?Go:Wo).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;let s=j(t);if(!o){let d;if(s&&(d=ta[n]))return d;if(n==="hasOwnProperty")return oa}let a=Reflect.get(t,n,Oe(t)?t:i);if((Ke(n)?Ko.has(n):ia(n))||(o||ve(t,"get",n),r))return a;if(Oe(a)){let d=s&&Wn(n)?a:a.value;return o&&ce(d)?ti(d):d}return ce(a)?o?ti(a):Ze(a):a}},ei=class extends Qn{constructor(t=!1){super(!1,t)}set(t,n,i,o){let r=t[n];if(!this._isShallow){let d=nt(r);if(!Ge(i)&&!nt(i)&&(r=Z(r),i=Z(i)),!j(t)&&Oe(r)&&!Oe(i))return d||(r.value=i),!0}let s=j(t)&&Wn(n)?Number(n)<t.length:Y(t,n),a=Reflect.set(t,n,i,Oe(t)?t:o);return t===Z(o)&&(s?_t(i,r)&&tt(t,"set",n,i,r):tt(t,"add",n,i)),a}deleteProperty(t,n){let i=Y(t,n),o=t[n],r=Reflect.deleteProperty(t,n);return r&&i&&tt(t,"delete",n,void 0,o),r}has(t,n){let i=Reflect.has(t,n);return(!Ke(n)||!Ko.has(n))&&ve(t,"has",n),i}ownKeys(t){return ve(t,"iterate",j(t)?"length":Mt),Reflect.ownKeys(t)}},Ii=class extends Qn{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}},ra=new ei,sa=new Ii,aa=new ei(!0);var Fi=e=>e,Jn=e=>Reflect.getPrototypeOf(e);function la(e,t,n){return function(...i){let o=this.__v_raw,r=Z(o),s=Tt(r),a=e==="entries"||e===Symbol.iterator&&s,d=e==="keys"&&s,m=o[e](...i),f=n?Fi:t?_n:ge;return!t&&ve(r,"iterate",d?Li:Mt),{next(){let{value:c,done:w}=m.next();return w?{value:c,done:w}:{value:a?[f(c[0]),f(c[1])]:f(c),done:w}},[Symbol.iterator](){return this}}}}function Xn(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function ca(e,t){let n={get(o){let r=this.__v_raw,s=Z(r),a=Z(o);e||(_t(o,a)&&ve(s,"get",o),ve(s,"get",a));let{has:d}=Jn(s),m=t?Fi:e?_n:ge;if(d.call(s,o))return m(r.get(o));if(d.call(s,a))return m(r.get(a));r!==s&&r.get(o)},get size(){let o=this.__v_raw;return!e&&ve(Z(o),"iterate",Mt),o.size},has(o){let r=this.__v_raw,s=Z(r),a=Z(o);return e||(_t(o,a)&&ve(s,"has",o),ve(s,"has",a)),o===a?r.has(o):r.has(o)||r.has(a)},forEach(o,r){let s=this,a=s.__v_raw,d=Z(a),m=t?Fi:e?_n:ge;return!e&&ve(d,"iterate",Mt),a.forEach((f,c)=>o.call(r,m(f),m(c),s))}};return Ce(n,e?{add:Xn("add"),set:Xn("set"),delete:Xn("delete"),clear:Xn("clear")}:{add(o){!t&&!Ge(o)&&!nt(o)&&(o=Z(o));let r=Z(this);return Jn(r).has.call(r,o)||(r.add(o),tt(r,"add",o,o)),this},set(o,r){!t&&!Ge(r)&&!nt(r)&&(r=Z(r));let s=Z(this),{has:a,get:d}=Jn(s),m=a.call(s,o);m||(o=Z(o),m=a.call(s,o));let f=d.call(s,o);return s.set(o,r),m?_t(r,f)&&tt(s,"set",o,r,f):tt(s,"add",o,r),this},delete(o){let r=Z(this),{has:s,get:a}=Jn(r),d=s.call(r,o);d||(o=Z(o),d=s.call(r,o));let m=a?a.call(r,o):void 0,f=r.delete(o);return d&&tt(r,"delete",o,void 0,m),f},clear(){let o=Z(this),r=o.size!==0,s=void 0,a=o.clear();return r&&tt(o,"clear",void 0,void 0,s),a}}),["keys","values","entries",Symbol.iterator].forEach(o=>{n[o]=la(o,e,t)}),n}function ji(e,t){let n=ca(e,t);return(i,o,r)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?i:Reflect.get(Y(n,o)&&o in i?n:i,o,r)}var ua={get:ji(!1,!1)},da={get:ji(!1,!0)},fa={get:ji(!0,!1)};var Wo=new WeakMap,Go=new WeakMap,Zo=new WeakMap,ha=new WeakMap;function pa(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function ma(e){return e.__v_skip||!Object.isExtensible(e)?0:pa(Si(e))}function Ze(e){return nt(e)?e:Ki(e,!1,ra,ua,Wo)}function qi(e){return Ki(e,!1,aa,da,Go)}function ti(e){return Ki(e,!0,sa,fa,Zo)}function Ki(e,t,n,i,o){if(!ce(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;let r=ma(e);if(r===0)return e;let s=o.get(e);if(s)return s;let a=new Proxy(e,r===2?i:n);return o.set(e,a),a}function xn(e){return nt(e)?xn(e.__v_raw):!!(e&&e.__v_isReactive)}function nt(e){return!!(e&&e.__v_isReadonly)}function Ge(e){return!!(e&&e.__v_isShallow)}function En(e){return e?!!e.__v_raw:!1}function Z(e){let t=e&&e.__v_raw;return t?Z(t):e}function Wi(e){return!Y(e,"__v_skip")&&Object.isExtensible(e)&&Zn(e,"__v_skip",!0),e}var ge=e=>ce(e)?Ze(e):e,_n=e=>ce(e)?ti(e):e;function Oe(e){return e?e.__v_isRef===!0:!1}function K(e){return ba(e,!1)}function ba(e,t){return Oe(e)?e:new Hi(e,t)}var Hi=class{constructor(t,n){this.dep=new vn,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Z(t),this._value=n?t:ge(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){let n=this._rawValue,i=this.__v_isShallow||Ge(t)||nt(t);t=i?t:Z(t),_t(t,n)&&(this._rawValue=t,this._value=i?t:ge(t),this.dep.trigger())}};function oe(e){return Oe(e)?e.value:e}var ga={get:(e,t,n)=>t==="__v_raw"?e:oe(Reflect.get(e,t,n)),set:(e,t,n,i)=>{let o=e[t];return Oe(o)&&!Oe(n)?(o.value=n,!0):Reflect.set(e,t,n,i)}};function ni(e){return xn(e)?e:new Proxy(e,ga)}var $i=class{constructor(t,n,i){this.fn=t,this.setter=n,this._value=void 0,this.dep=new vn(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=gn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&ae!==this)return $o(this,!0),!0}get value(){let t=this.dep.track();return Uo(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}};function Yo(e,t,n=!1){let i,o;return re(e)?i=e:(i=e.get,o=e.set),new $i(i,o,n)}function At(e,t=1/0,n){if(t<=0||!ce(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Oe(e))At(e.value,t,n);else if(j(e))for(let i=0;i<e.length;i++)At(e[i],t,n);else if(jn(e)||Tt(e))e.forEach(i=>{At(i,t,n)});else if(Kn(e)){for(let i in e)At(e[i],t,n);for(let i of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,i)&&At(e[i],t,n)}return e}/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Tn(e,t,n,i){try{return i?e(...i):e()}catch(o){fi(o,t,n)}}function st(e,t,n,i){if(re(e)){let o=Tn(e,t,n,i);return o&&Oi(o)&&o.catch(r=>{fi(r,t,n)}),o}if(j(e)){let o=[];for(let r=0;r<e.length;r++)o.push(st(e[r],t,n,i));return o}}function fi(e,t,n,i=!0){let o=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||ie;if(t){let a=t.parent,d=t.proxy,m=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){let f=a.ec;if(f){for(let c=0;c<f.length;c++)if(f[c](e,d,m)===!1)return}a=a.parent}if(r){wt(),Tn(r,null,10,[e,d,m]),xt();return}}wa(e,n,o,i,s)}function wa(e,t,n,i=!0,o=!1){if(o)throw e;console.error(e)}var Se=[],ot=-1,Zt=[],Et=null,Gt=0,ar=Promise.resolve(),ri=null;function Jt(e){let t=ri||ar;return e?t.then(this?e.bind(this):e):t}function xa(e){let t=ot+1,n=Se.length;for(;t<n;){let i=t+n>>>1,o=Se[i],r=Dn(o);r<e||r===e&&o.flags&2?t=i+1:n=i}return t}function lr(e){if(!(e.flags&1)){let t=Dn(e),n=Se[Se.length-1];!n||!(e.flags&2)&&t>=Dn(n)?Se.push(e):Se.splice(xa(t),0,e),e.flags|=1,cr()}}function cr(){ri||(ri=ar.then(fr))}function ur(e){j(e)?Zt.push(...e):Et&&e.id===-1?Et.splice(Gt+1,0,e):e.flags&1||(Zt.push(e),e.flags|=1),cr()}function Jo(e,t,n=ot+1){for(;n<Se.length;n++){let i=Se[n];if(i&&i.flags&2){if(e&&i.id!==e.uid)continue;Se.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function dr(e){if(Zt.length){let t=[...new Set(Zt)].sort((n,i)=>Dn(n)-Dn(i));if(Zt.length=0,Et){Et.push(...t);return}for(Et=t,Gt=0;Gt<Et.length;Gt++){let n=Et[Gt];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Et=null,Gt=0}}var Dn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function fr(e){let t=Vt;try{for(ot=0;ot<Se.length;ot++){let n=Se[ot];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),Tn(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;ot<Se.length;ot++){let n=Se[ot];n&&(n.flags&=-2)}ot=-1,Se.length=0,dr(e),ri=null,(Se.length||Zt.length)&&fr(e)}}var ze=null,hr=null;function si(e){let t=ze;return ze=e,hr=e&&e.type.__scopeId||null,t}function Xt(e,t=ze,n){if(!t||e._n)return e;let i=(...o)=>{i._d&&ci(-1);let r=si(t),s;try{s=e(...o)}finally{si(r),i._d&&ci(1)}return s};return i._n=!0,i._c=!0,i._d=!0,i}function hi(e,t){if(ze===null)return e;let n=bi(ze),i=e.dirs||(e.dirs=[]);for(let o=0;o<t.length;o++){let[r,s,a,d=ie]=t[o];r&&(re(r)&&(r={mounted:r,updated:r}),r.deep&&At(s),i.push({dir:r,instance:n,value:s,oldValue:void 0,arg:a,modifiers:d}))}return e}function Rt(e,t,n,i){let o=e.dirs,r=t&&t.dirs;for(let s=0;s<o.length;s++){let a=o[s];r&&(a.oldValue=r[s].value);let d=a.dir[i];d&&(wt(),st(d,n,8,[e.el,a,e,t]),xt())}}var Ea=Symbol("_vte"),pr=e=>e.__isTeleport;var ht=Symbol("_leaveCb"),ii=Symbol("_enterCb");function mr(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Qt(()=>{e.isMounted=!0}),An(()=>{e.isUnmounting=!0}),e}var $e=[Function,Array],no={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:$e,onEnter:$e,onAfterEnter:$e,onEnterCancelled:$e,onBeforeLeave:$e,onLeave:$e,onAfterLeave:$e,onLeaveCancelled:$e,onBeforeAppear:$e,onAppear:$e,onAfterAppear:$e,onAppearCancelled:$e},br=e=>{let t=e.subTree;return t.component?br(t.component):t},Na={name:"BaseTransition",props:no,setup(e,{slots:t}){let n=Rr(),i=mr();return()=>{let o=t.default&&io(t.default(),!0);if(!o||!o.length)return;let r=gr(o),s=Z(e),{mode:a}=s;if(i.isLeaving)return Gi(r);let d=Xo(r);if(!d)return Gi(r);let m=ai(d,s,i,n,c=>m=c);d.type!==De&&Yt(d,m);let f=n.subTree&&Xo(n.subTree);if(f&&f.type!==De&&!Lt(f,d)&&br(n).type!==De){let c=ai(f,s,i,n);if(Yt(f,c),a==="out-in"&&d.type!==De)return i.isLeaving=!0,c.afterLeave=()=>{i.isLeaving=!1,n.job.flags&8||n.update(),delete c.afterLeave,f=void 0},Gi(r);a==="in-out"&&d.type!==De?c.delayLeave=(w,V,T)=>{let x=yr(i,f);x[String(f.key)]=f,w[ht]=()=>{V(),w[ht]=void 0,delete m.delayedLeave,f=void 0},m.delayedLeave=()=>{T(),delete m.delayedLeave,f=void 0}}:f=void 0}else f&&(f=void 0);return r}}};function gr(e){let t=e[0];if(e.length>1){let n=!1;for(let i of e)if(i.type!==De){t=i,n=!0;break}}return t}var vr=Na;function yr(e,t){let{leavingVNodes:n}=e,i=n.get(t.type);return i||(i=Object.create(null),n.set(t.type,i)),i}function ai(e,t,n,i,o){let{appear:r,mode:s,persisted:a=!1,onBeforeEnter:d,onEnter:m,onAfterEnter:f,onEnterCancelled:c,onBeforeLeave:w,onLeave:V,onAfterLeave:T,onLeaveCancelled:x,onBeforeAppear:U,onAppear:S,onAfterAppear:B,onAppearCancelled:M}=t,ye=String(e.key),J=yr(n,e),de=(F,X)=>{F&&st(F,i,9,X)},Ae=(F,X)=>{let te=X[1];de(F,X),j(F)?F.every(A=>A.length<=1)&&te():F.length<=1&&te()},we={mode:s,persisted:a,beforeEnter(F){let X=d;if(!n.isMounted)if(r)X=U||d;else return;F[ht]&&F[ht](!0);let te=J[ye];te&&Lt(e,te)&&te.el[ht]&&te.el[ht](),de(X,[F])},enter(F){let X=m,te=f,A=c;if(!n.isMounted)if(r)X=S||m,te=B||f,A=M||c;else return;let ne=!1,le=F[ii]=xe=>{ne||(ne=!0,xe?de(A,[F]):de(te,[F]),we.delayedLeave&&we.delayedLeave(),F[ii]=void 0)};X?Ae(X,[F,le]):le()},leave(F,X){let te=String(e.key);if(F[ii]&&F[ii](!0),n.isUnmounting)return X();de(w,[F]);let A=!1,ne=F[ht]=le=>{A||(A=!0,X(),le?de(x,[F]):de(T,[F]),F[ht]=void 0,J[te]===e&&delete J[te])};J[te]=e,V?Ae(V,[F,ne]):ne()},clone(F){let X=ai(F,t,n,i,o);return o&&o(X),X}};return we}function Gi(e){if(oo(e))return e=kt(e),e.children=null,e}function Xo(e){if(!oo(e))return pr(e.type)&&e.children?gr(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&re(n.default))return n.default()}}function Yt(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Yt(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function io(e,t=!1,n){let i=[],o=0;for(let r=0;r<e.length;r++){let s=e[r],a=n==null?s.key:String(n)+String(s.key!=null?s.key:r);s.type===q?(s.patchFlag&128&&o++,i=i.concat(io(s.children,t,a))):(t||s.type!==De)&&i.push(a!=null?kt(s,{key:a}):s)}if(o>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function ka(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}var li=new WeakMap;function Nn(e,t,n,i,o=!1){if(j(e)){e.forEach((x,U)=>Nn(x,t&&(j(t)?t[U]:t),n,i,o));return}if(kn(i)&&!o){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Nn(e,t,n,i.component.subTree);return}let r=i.shapeFlag&4?bi(i.component):i.el,s=o?null:r,{i:a,r:d}=e,m=t&&t.r,f=a.refs===ie?a.refs={}:a.refs,c=a.setupState,w=Z(c),V=c===ie?ki:x=>Y(w,x),T=x=>!0;if(m!=null&&m!==d){if(Qo(t),fe(m))f[m]=null,V(m)&&(c[m]=null);else if(Oe(m)){T(m)&&(m.value=null);let x=t;x.k&&(f[x.k]=null)}}if(re(d))Tn(d,a,12,[s,f]);else{let x=fe(d),U=Oe(d);if(x||U){let S=()=>{if(e.f){let B=x?V(d)?c[d]:f[d]:T(d)||!e.k?d.value:f[e.k];if(o)j(B)&&Ci(B,r);else if(j(B))B.includes(r)||B.push(r);else if(x)f[d]=[r],V(d)&&(c[d]=f[d]);else{let M=[r];T(d)&&(d.value=M),e.k&&(f[e.k]=M)}}else x?(f[d]=s,V(d)&&(c[d]=s)):U&&(T(d)&&(d.value=s),e.k&&(f[e.k]=s))};if(s){let B=()=>{S(),li.delete(e)};B.id=-1,li.set(e,B),Be(B,n)}else Qo(e),S()}}}function Qo(e){let t=li.get(e);t&&(t.flags|=8,li.delete(e))}var Ff=dn().requestIdleCallback||(e=>setTimeout(e,1)),Hf=dn().cancelIdleCallback||(e=>clearTimeout(e));var kn=e=>!!e.type.__asyncLoader;var oo=e=>e.type.__isKeepAlive;function Ca(e,t,n=It,i=!1){if(n){let o=n[e]||(n[e]=[]),r=t.__weh||(t.__weh=(...s)=>{wt();let a=lo(n),d=st(t,n,e,s);return a(),xt(),d});return i?o.unshift(r):o.push(r),r}}var pt=e=>(t,n=It)=>{(!co||e==="sp")&&Ca(e,(...i)=>t(...i),n)},$f=pt("bm"),Qt=pt("m"),Oa=pt("bu"),Sa=pt("u"),An=pt("bum"),Da=pt("um"),Bf=pt("sp"),zf=pt("rtg"),Uf=pt("rtc");var Va=Symbol.for("v-ndc");function he(e,t,n,i){let o,r=n&&n[i],s=j(e);if(s||fe(e)){let a=s&&xn(e),d=!1,m=!1;a&&(d=!Ge(e),m=nt(e),e=wn(e)),o=new Array(e.length);for(let f=0,c=e.length;f<c;f++)o[f]=t(d?m?_n(ge(e[f])):ge(e[f]):e[f],f,void 0,r&&r[f])}else if(typeof e=="number"){o=new Array(e);for(let a=0;a<e;a++)o[a]=t(a+1,a,void 0,r&&r[a])}else if(ce(e))if(e[Symbol.iterator])o=Array.from(e,(a,d)=>t(a,d,void 0,r&&r[d]));else{let a=Object.keys(e);o=new Array(a.length);for(let d=0,m=a.length;d<m;d++){let f=a[d];o[d]=t(e[f],f,d,r&&r[d])}}else o=[];return n&&(n[i]=o),o}var Qi=e=>e?Pr(e)?bi(e):Qi(e.parent):null,Cn=Ce(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Qi(e.parent),$root:e=>Qi(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>e.type,$forceUpdate:e=>e.f||(e.f=()=>{lr(e.update)}),$nextTick:e=>e.n||(e.n=Jt.bind(e.proxy)),$watch:e=>Vt});var Zi=(e,t)=>e!==ie&&!e.__isScriptSetup&&Y(e,t),Ta={get({_:e},t){if(t==="__v_skip")return!0;let{ctx:n,setupState:i,data:o,props:r,accessCache:s,type:a,appContext:d}=e,m;if(t[0]!=="$"){let V=s[t];if(V!==void 0)switch(V){case 1:return i[t];case 2:return o[t];case 4:return n[t];case 3:return r[t]}else{if(Zi(i,t))return s[t]=1,i[t];if(o!==ie&&Y(o,t))return s[t]=2,o[t];if((m=e.propsOptions[0])&&Y(m,t))return s[t]=3,r[t];if(n!==ie&&Y(n,t))return s[t]=4,n[t];s[t]=0}}let f=Cn[t],c,w;if(f)return t==="$attrs"&&ve(e.attrs,"get",""),f(e);if((c=a.__cssModules)&&(c=c[t]))return c;if(n!==ie&&Y(n,t))return s[t]=4,n[t];if(w=d.config.globalProperties,Y(w,t))return w[t]},set({_:e},t,n){let{data:i,setupState:o,ctx:r}=e;return Zi(o,t)?(o[t]=n,!0):i!==ie&&Y(i,t)?(i[t]=n,!0):Y(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(r[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:i,appContext:o,propsOptions:r,type:s}},a){let d,m;return!!(n[a]||e!==ie&&a[0]!=="$"&&Y(e,a)||Zi(t,a)||(d=r[0])&&Y(d,a)||Y(i,a)||Y(Cn,a)||Y(o.config.globalProperties,a)||(m=s.__cssModules)&&m[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Y(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function _r(){return{app:null,config:{isNativeTag:ki,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Aa=0;function Ma(e,t){return function(i,o=null){re(i)||(i=Ce({},i)),o!=null&&!ce(o)&&(o=null);let r=_r(),s=new WeakSet,a=[],d=!1,m=r.app={_uid:Aa++,_component:i,_props:o,_container:null,_context:r,_instance:null,version:ul,get config(){return r.config},set config(f){},use(f,...c){return s.has(f)||(f&&re(f.install)?(s.add(f),f.install(m,...c)):re(f)&&(s.add(f),f(m,...c))),m},mixin(f){return m},component(f,c){return c?(r.components[f]=c,m):r.components[f]},directive(f,c){return c?(r.directives[f]=c,m):r.directives[f]},mount(f,c,w){if(!d){let V=m._ceVNode||$(i,o);return V.appContext=r,w===!0?w="svg":w===!1&&(w=void 0),c&&t?t(V,f):e(V,f,w),d=!0,m._container=f,f.__vue_app__=m,bi(V.component)}},onUnmount(f){a.push(f)},unmount(){d&&(st(a,m._instance,16),e(null,m._container),delete m._container.__vue_app__)},provide(f,c){return r.provides[f]=c,m},runWithContext(f){let c=Yi;Yi=m;try{return f()}finally{Yi=c}}};return m}}var Yi=null;var wr={},xr=()=>Object.create(wr),Er=e=>Object.getPrototypeOf(e)===wr;function Ra(e,t,n,i=!1){let o={},r=xr();e.propsDefaults=Object.create(null),Nr(e,t,o,r);for(let s in e.propsOptions[0])s in o||(o[s]=void 0);n?e.props=i?o:qi(o):e.type.props?e.props=o:e.props=r,e.attrs=r}function Pa(e,t,n,i){let{props:o,attrs:r,vnode:{patchFlag:s}}=e,a=Z(o),[d]=e.propsOptions,m=!1;if((i||s>0)&&!(s&16)){if(s&8){let f=e.vnode.dynamicProps;for(let c=0;c<f.length;c++){let w=f[c];if(pi(e.emitsOptions,w))continue;let V=t[w];if(d)if(Y(r,w))V!==r[w]&&(r[w]=V,m=!0);else{let T=Fe(w);o[T]=eo(d,a,T,V,e,!1)}else V!==r[w]&&(r[w]=V,m=!0)}}}else{Nr(e,t,o,r)&&(m=!0);let f;for(let c in a)(!t||!Y(t,c)&&((f=dt(c))===c||!Y(t,f)))&&(d?n&&(n[c]!==void 0||n[f]!==void 0)&&(o[c]=eo(d,a,c,void 0,e,!0)):delete o[c]);if(r!==a)for(let c in r)(!t||!Y(t,c))&&(delete r[c],m=!0)}m&&tt(e.attrs,"set","")}function Nr(e,t,n,i){let[o,r]=e.propsOptions,s=!1,a;if(t)for(let d in t){if(qt(d))continue;let m=t[d],f;o&&Y(o,f=Fe(d))?!r||!r.includes(f)?n[f]=m:(a||(a={}))[f]=m:pi(e.emitsOptions,d)||(!(d in i)||m!==i[d])&&(i[d]=m,s=!0)}if(r){let d=Z(n),m=a||ie;for(let f=0;f<r.length;f++){let c=r[f];n[c]=eo(o,d,c,m[c],e,!Y(m,c))}}return s}function eo(e,t,n,i,o,r){let s=e[n];if(s!=null){let a=Y(s,"default");if(a&&i===void 0){let d=s.default;if(s.type!==Function&&!s.skipFactory&&re(d)){let{propsDefaults:m}=o;if(n in m)i=m[n];else{let f=lo(o);i=m[n]=d.call(null,t),f()}}else i=d;o.ce&&o.ce._setProp(n,i)}s[0]&&(r&&!a?i=!1:s[1]&&(i===""||i===dt(n))&&(i=!0))}return i}function La(e,t,n=!1){let i=t.propsCache,o=i.get(e);if(o)return o;let r=e.props,s={},a=[];if(!r&&!!1)return ce(e)&&i.set(e,Dt),Dt;if(j(r))for(let f=0;f<r.length;f++){let c=Fe(r[f]);er(c)&&(s[c]=ie)}else if(r)for(let f in r){let c=Fe(f);if(er(c)){let w=r[f],V=s[c]=j(w)||re(w)?{type:w}:Ce({},w),T=V.type,x=!1,U=!0;if(j(T))for(let S=0;S<T.length;++S){let B=T[S],M=re(B)&&B.name;if(M==="Boolean"){x=!0;break}else M==="String"&&(U=!1)}else x=re(T)&&T.name==="Boolean";V[0]=x,V[1]=U,(x||Y(V,"default"))&&a.push(c)}}let m=[s,a];return ce(e)&&i.set(e,m),m}function er(e){return e[0]!=="$"&&!qt(e)}var ro=e=>e==="_"||e==="_ctx"||e==="$stable",so=e=>j(e)?e.map(rt):[rt(e)],Ia=(e,t,n)=>{if(t._n)return t;let i=Xt((...o)=>so(t(...o)),n);return i._c=!1,i},kr=(e,t,n)=>{let i=e._ctx;for(let o in e){if(ro(o))continue;let r=e[o];if(re(r))t[o]=Ia(o,r,i);else if(r!=null){let s=so(r);t[o]=()=>s}}},Cr=(e,t)=>{let n=so(t);e.slots.default=()=>n},Or=(e,t,n)=>{for(let i in t)(n||!ro(i))&&(e[i]=t[i])},Fa=(e,t,n)=>{let i=e.slots=xr();if(e.vnode.shapeFlag&32){let o=t._;o?(Or(i,t,n),n&&Zn(i,"_",o,!0)):kr(t,i)}else t&&Cr(e,t)},Ha=(e,t,n)=>{let{vnode:i,slots:o}=e,r=!0,s=ie;if(i.shapeFlag&32){let a=t._;a?n&&a===1?r=!1:Or(o,t,n):(r=!t.$stable,kr(t,o)),s=t}else t&&(Cr(e,t),s={default:1});if(r)for(let a in o)!ro(a)&&s[a]==null&&delete o[a]};function $a(){let e=[]}var Be=Ja;function Sr(e){return Ba(e)}function Ba(e,t){$a();let n=dn();n.__VUE__=!0;let{insert:i,remove:o,patchProp:r,createElement:s,createText:a,createComment:d,setText:m,setElementText:f,parentNode:c,nextSibling:w,setScopeId:V=Vt,insertStaticContent:T}=e,x=(u,l,b,p=null,y=null,_=null,C=void 0,O=null,k=!!l.dynamicChildren)=>{if(u===l)return;u&&!Lt(u,l)&&(p=je(u),Ne(u,y,_,!0),u=null),l.patchFlag===-2&&(k=!1,l.dynamicChildren=null);let{type:E,ref:H,shapeFlag:D}=l;switch(E){case mi:U(u,l,b,p);break;case De:S(u,l,b,p);break;case On:u==null&&B(l,b,p,C);break;case q:ne(u,l,b,p,y,_,C,O,k);break;default:D&1?de(u,l,b,p,y,_,C,O,k):D&6?le(u,l,b,p,y,_,C,O,k):(D&64||D&128)&&E.process(u,l,b,p,y,_,C,O,k,N)}H!=null&&y?Nn(H,u&&u.ref,_,l||u,!l):H==null&&u&&u.ref!=null&&Nn(u.ref,null,_,u,!0)},U=(u,l,b,p)=>{if(u==null)i(l.el=a(l.children),b,p);else{let y=l.el=u.el;l.children!==u.children&&m(y,l.children)}},S=(u,l,b,p)=>{u==null?i(l.el=d(l.children||""),b,p):l.el=u.el},B=(u,l,b,p)=>{[u.el,u.anchor]=T(u.children,l,b,p,u.el,u.anchor)},M=(u,l,b,p)=>{if(l.children!==u.children){let y=w(u.anchor);J(u),[l.el,l.anchor]=T(l.children,b,y,p)}else l.el=u.el,l.anchor=u.anchor},ye=({el:u,anchor:l},b,p)=>{let y;for(;u&&u!==l;)y=w(u),i(u,b,p),u=y;i(l,b,p)},J=({el:u,anchor:l})=>{let b;for(;u&&u!==l;)b=w(u),o(u),u=b;o(l)},de=(u,l,b,p,y,_,C,O,k)=>{l.type==="svg"?C="svg":l.type==="math"&&(C="mathml"),u==null?Ae(l,b,p,y,_,C,O,k):X(u,l,y,_,C,O,k)},Ae=(u,l,b,p,y,_,C,O)=>{let k,E,{props:H,shapeFlag:D,transition:L,dirs:z}=u;if(k=u.el=s(u.type,_,H&&H.is,H),D&8?f(k,u.children):D&16&&F(u.children,k,null,p,y,Ji(u,_),C,O),z&&Rt(u,null,p,"created"),we(k,u,u.scopeId,C,p),H){for(let se in H)se!=="value"&&!qt(se)&&r(k,se,null,H[se],_,p);"value"in H&&r(k,"value",null,H.value,_),(E=H.onVnodeBeforeMount)&&it(E,p,u)}z&&Rt(u,null,p,"beforeMount");let G=za(y,L);G&&L.beforeEnter(k),i(k,l,b),((E=H&&H.onVnodeMounted)||G||z)&&Be(()=>{E&&it(E,p,u),G&&L.enter(k),z&&Rt(u,null,p,"mounted")},y)},we=(u,l,b,p,y)=>{if(b&&V(u,b),p)for(let _=0;_<p.length;_++)V(u,p[_]);if(y){let _=y.subTree;if(l===_||Tr(_.type)&&(_.ssContent===l||_.ssFallback===l)){let C=y.vnode;we(u,C,C.scopeId,C.slotScopeIds,y.parent)}}},F=(u,l,b,p,y,_,C,O,k=0)=>{for(let E=k;E<u.length;E++){let H=u[E]=O?Nt(u[E]):rt(u[E]);x(null,H,l,b,p,y,_,C,O)}},X=(u,l,b,p,y,_,C)=>{let O=l.el=u.el,{patchFlag:k,dynamicChildren:E,dirs:H}=l;k|=u.patchFlag&16;let D=u.props||ie,L=l.props||ie,z;if(b&&Pt(b,!1),(z=L.onVnodeBeforeUpdate)&&it(z,b,l,u),H&&Rt(l,u,b,"beforeUpdate"),b&&Pt(b,!0),(D.innerHTML&&L.innerHTML==null||D.textContent&&L.textContent==null)&&f(O,""),E?te(u.dynamicChildren,E,O,b,p,Ji(l,y),_):C||Ee(u,l,O,null,b,p,Ji(l,y),_,!1),k>0){if(k&16)A(O,D,L,b,y);else if(k&2&&D.class!==L.class&&r(O,"class",null,L.class,y),k&4&&r(O,"style",D.style,L.style,y),k&8){let G=l.dynamicProps;for(let se=0;se<G.length;se++){let ee=G[se],Te=D[ee],_e=L[ee];(_e!==Te||ee==="value")&&r(O,ee,Te,_e,y,b)}}k&1&&u.children!==l.children&&f(O,l.children)}else!C&&E==null&&A(O,D,L,b,y);((z=L.onVnodeUpdated)||H)&&Be(()=>{z&&it(z,b,l,u),H&&Rt(l,u,b,"updated")},p)},te=(u,l,b,p,y,_,C)=>{for(let O=0;O<l.length;O++){let k=u[O],E=l[O],H=k.el&&(k.type===q||!Lt(k,E)||k.shapeFlag&198)?c(k.el):b;x(k,E,H,null,p,y,_,C,!0)}},A=(u,l,b,p,y)=>{if(l!==b){if(l!==ie)for(let _ in l)!qt(_)&&!(_ in b)&&r(u,_,l[_],null,y,p);for(let _ in b){if(qt(_))continue;let C=b[_],O=l[_];C!==O&&_!=="value"&&r(u,_,O,C,y,p)}"value"in b&&r(u,"value",l.value,b.value,y)}},ne=(u,l,b,p,y,_,C,O,k)=>{let E=l.el=u?u.el:a(""),H=l.anchor=u?u.anchor:a(""),{patchFlag:D,dynamicChildren:L,slotScopeIds:z}=l;z&&(O=O?O.concat(z):z),u==null?(i(E,b,p),i(H,b,p),F(l.children||[],b,H,y,_,C,O,k)):D>0&&D&64&&L&&u.dynamicChildren?(te(u.dynamicChildren,L,b,y,_,C,O),(l.key!=null||y&&l===y.subTree)&&Dr(u,l,!0)):Ee(u,l,b,H,y,_,C,O,k)},le=(u,l,b,p,y,_,C,O,k)=>{l.slotScopeIds=O,u==null?l.shapeFlag&512?y.ctx.activate(l,b,p,C,k):xe(l,b,p,y,_,C,k):Ve(u,l,k)},xe=(u,l,b,p,y,_,C)=>{let O=u.component=ol(u,p,y);if(oo(u)&&(O.ctx.renderer=N),rl(O,!1,C),O.asyncDep){if(y&&y.registerDep(O,ct,C),!u.el){let k=O.subTree=$(De);S(null,k,l,b),u.placeholder=k.el}}else ct(O,u,l,b,y,_,C)},Ve=(u,l,b)=>{let p=l.component=u.component;if(Za(u,l,b))if(p.asyncDep&&!p.asyncResolved){Ie(p,l,b);return}else p.next=l,p.update();else l.el=u.el,p.vnode=l},ct=(u,l,b,p,y,_,C)=>{let O=()=>{if(u.isMounted){let{next:D,bu:L,u:z,parent:G,vnode:se}=u;{let Me=Vr(u);if(Me){D&&(D.el=se.el,Ie(u,D,C)),Me.asyncDep.then(()=>{u.isUnmounted||O()});return}}let ee=D,Te;Pt(u,!1),D?(D.el=se.el,Ie(u,D,C)):D=se,L&&Kt(L),(Te=D.props&&D.props.onVnodeBeforeUpdate)&&it(Te,G,D,se),Pt(u,!0);let _e=Xi(u),qe=u.subTree;u.subTree=_e,x(qe,_e,c(qe.el),je(qe),u,y,_),D.el=_e.el,ee===null&&Ya(u,_e.el),z&&Be(z,y),(Te=D.props&&D.props.onVnodeUpdated)&&Be(()=>it(Te,G,D,se),y)}else{let D,{el:L,props:z}=l,{bm:G,m:se,parent:ee,root:Te,type:_e}=u,qe=kn(l);if(Pt(u,!1),G&&Kt(G),!qe&&(D=z&&z.onVnodeBeforeMount)&&it(D,ee,l),Pt(u,!0),L&&ke){let Me=()=>{u.subTree=Xi(u),ke(L,u.subTree,u,y,null)};qe&&_e.__asyncHydrate?_e.__asyncHydrate(L,u,Me):Me()}else{Te.ce&&Te.ce._def.shadowRoot!==!1&&Te.ce._injectChildStyle(_e);let Me=u.subTree=Xi(u);x(null,Me,b,p,u,y,_),l.el=Me.el}if(se&&Be(se,y),!qe&&(D=z&&z.onVnodeMounted)){let Me=l;Be(()=>it(D,ee,Me),y)}(l.shapeFlag&256||ee&&kn(ee.vnode)&&ee.vnode.shapeFlag&256)&&u.a&&Be(u.a,y),u.isMounted=!0,l=b=p=null}};u.scope.on();let k=u.effect=new bn(O);u.scope.off();let E=u.update=k.run.bind(k),H=u.job=k.runIfDirty.bind(k);H.i=u,H.id=u.uid,k.scheduler=()=>lr(H),Pt(u,!0),E()},Ie=(u,l,b)=>{l.component=u;let p=u.vnode.props;u.vnode=l,u.next=null,Pa(u,l.props,p,b),Ha(u,l.children,b),wt(),Jo(u),xt()},Ee=(u,l,b,p,y,_,C,O,k=!1)=>{let E=u&&u.children,H=u?u.shapeFlag:0,D=l.children,{patchFlag:L,shapeFlag:z}=l;if(L>0){if(L&128){Ot(E,D,b,p,y,_,C,O,k);return}else if(L&256){$t(E,D,b,p,y,_,C,O,k);return}}z&8?(H&16&&Ue(E,y,_),D!==E&&f(b,D)):H&16?z&16?Ot(E,D,b,p,y,_,C,O,k):Ue(E,y,_,!0):(H&8&&f(b,""),z&16&&F(D,b,p,y,_,C,O,k))},$t=(u,l,b,p,y,_,C,O,k)=>{u=u||Dt,l=l||Dt;let E=u.length,H=l.length,D=Math.min(E,H),L;for(L=0;L<D;L++){let z=l[L]=k?Nt(l[L]):rt(l[L]);x(u[L],z,b,null,y,_,C,O,k)}E>H?Ue(u,y,_,!0,!1,D):F(l,b,p,y,_,C,O,k,D)},Ot=(u,l,b,p,y,_,C,O,k)=>{let E=0,H=l.length,D=u.length-1,L=H-1;for(;E<=D&&E<=L;){let z=u[E],G=l[E]=k?Nt(l[E]):rt(l[E]);if(Lt(z,G))x(z,G,b,null,y,_,C,O,k);else break;E++}for(;E<=D&&E<=L;){let z=u[D],G=l[L]=k?Nt(l[L]):rt(l[L]);if(Lt(z,G))x(z,G,b,null,y,_,C,O,k);else break;D--,L--}if(E>D){if(E<=L){let z=L+1,G=z<H?l[z].el:p;for(;E<=L;)x(null,l[E]=k?Nt(l[E]):rt(l[E]),b,G,y,_,C,O,k),E++}}else if(E>L)for(;E<=D;)Ne(u[E],y,_,!0),E++;else{let z=E,G=E,se=new Map;for(E=G;E<=L;E++){let Re=l[E]=k?Nt(l[E]):rt(l[E]);Re.key!=null&&se.set(Re.key,E)}let ee,Te=0,_e=L-G+1,qe=!1,Me=0,sn=new Array(_e);for(E=0;E<_e;E++)sn[E]=0;for(E=z;E<=D;E++){let Re=u[E];if(Te>=_e){Ne(Re,y,_,!0);continue}let et;if(Re.key!=null)et=se.get(Re.key);else for(ee=G;ee<=L;ee++)if(sn[ee-G]===0&&Lt(Re,l[ee])){et=ee;break}et===void 0?Ne(Re,y,_,!0):(sn[et-G]=E+1,et>=Me?Me=et:qe=!0,x(Re,l[et],b,null,y,_,C,O,k),Te++)}let So=qe?Ua(sn):Dt;for(ee=So.length-1,E=_e-1;E>=0;E--){let Re=G+E,et=l[Re],Do=l[Re+1],Vo=Re+1<H?Do.el||Do.placeholder:p;sn[E]===0?x(null,et,b,Vo,y,_,C,O,k):qe&&(ee<0||E!==So[ee]?ut(et,b,Vo,2):ee--)}}},ut=(u,l,b,p,y=null)=>{let{el:_,type:C,transition:O,children:k,shapeFlag:E}=u;if(E&6){ut(u.component.subTree,l,b,p);return}if(E&128){u.suspense.move(l,b,p);return}if(E&64){C.move(u,l,b,N);return}if(C===q){i(_,l,b);for(let D=0;D<k.length;D++)ut(k[D],l,b,p);i(u.anchor,l,b);return}if(C===On){ye(u,l,b);return}if(p!==2&&E&1&&O)if(p===0)O.beforeEnter(_),i(_,l,b),Be(()=>O.enter(_),y);else{let{leave:D,delayLeave:L,afterLeave:z}=O,G=()=>{u.ctx.isUnmounted?o(_):i(_,l,b)},se=()=>{_._isLeaving&&_[ht](!0),D(_,()=>{G(),z&&z()})};L?L(_,G,se):se()}else i(_,l,b)},Ne=(u,l,b,p=!1,y=!1)=>{let{type:_,props:C,ref:O,children:k,dynamicChildren:E,shapeFlag:H,patchFlag:D,dirs:L,cacheIndex:z}=u;if(D===-2&&(y=!1),O!=null&&(wt(),Nn(O,null,b,u,!0),xt()),z!=null&&(l.renderCache[z]=void 0),H&256){l.ctx.deactivate(u);return}let G=H&1&&L,se=!kn(u),ee;if(se&&(ee=C&&C.onVnodeBeforeUnmount)&&it(ee,l,u),H&6)St(u.component,b,p);else{if(H&128){u.suspense.unmount(b,p);return}G&&Rt(u,null,l,"beforeUnmount"),H&64?u.type.remove(u,l,b,N,p):E&&!E.hasOnce&&(_!==q||D>0&&D&64)?Ue(E,l,b,!1,!0):(_===q&&D&384||!y&&H&16)&&Ue(k,l,b),p&&Bt(u)}(se&&(ee=C&&C.onVnodeUnmounted)||G)&&Be(()=>{ee&&it(ee,l,u),G&&Rt(u,null,l,"unmounted")},b)},Bt=u=>{let{type:l,el:b,anchor:p,transition:y}=u;if(l===q){zt(b,p);return}if(l===On){J(u);return}let _=()=>{o(b),y&&!y.persisted&&y.afterLeave&&y.afterLeave()};if(u.shapeFlag&1&&y&&!y.persisted){let{leave:C,delayLeave:O}=y,k=()=>C(b,_);O?O(u.el,_,k):k()}else _()},zt=(u,l)=>{let b;for(;u!==l;)b=w(u),o(u),u=b;o(l)},St=(u,l,b)=>{let{bum:p,scope:y,job:_,subTree:C,um:O,m:k,a:E}=u;tr(k),tr(E),p&&Kt(p),y.stop(),_&&(_.flags|=8,Ne(C,u,l,b)),O&&Be(O,l),Be(()=>{u.isUnmounted=!0},l)},Ue=(u,l,b,p=!1,y=!1,_=0)=>{for(let C=_;C<u.length;C++)Ne(u[C],l,b,p,y)},je=u=>{if(u.shapeFlag&6)return je(u.component.subTree);if(u.shapeFlag&128)return u.suspense.next();let l=w(u.anchor||u.el),b=l&&l[Ea];return b?w(b):l},yt=!1,R=(u,l,b)=>{u==null?l._vnode&&Ne(l._vnode,null,null,!0):x(l._vnode||null,u,l,null,null,null,b),l._vnode=u,yt||(yt=!0,Jo(),dr(),yt=!1)},N={p:x,um:Ne,m:ut,r:Bt,mt:xe,mc:F,pc:Ee,pbc:te,n:je,o:e},P,ke;return t&&([P,ke]=t(N)),{render:R,hydrate:P,createApp:Ma(R,P)}}function Ji({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Pt({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function za(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Dr(e,t,n=!1){let i=e.children,o=t.children;if(j(i)&&j(o))for(let r=0;r<i.length;r++){let s=i[r],a=o[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=o[r]=Nt(o[r]),a.el=s.el),!n&&a.patchFlag!==-2&&Dr(s,a)),a.type===mi&&a.patchFlag!==-1&&(a.el=s.el),a.type===De&&!a.el&&(a.el=s.el)}}function Ua(e){let t=e.slice(),n=[0],i,o,r,s,a,d=e.length;for(i=0;i<d;i++){let m=e[i];if(m!==0){if(o=n[n.length-1],e[o]<m){t[i]=o,n.push(i);continue}for(r=0,s=n.length-1;r<s;)a=r+s>>1,e[n[a]]<m?r=a+1:s=a;m<e[n[r]]&&(r>0&&(t[i]=n[r-1]),n[r]=i)}}for(r=n.length,s=n[r-1];r-- >0;)n[r]=s,s=t[s];return n}function Vr(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Vr(t)}function tr(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}var jf=Symbol.for("v-scx");var ja=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Fe(t)}Modifiers`]||e[`${dt(t)}Modifiers`];function qa(e,t,...n){if(e.isUnmounted)return;let i=e.vnode.props||ie,o=n,r=t.startsWith("update:"),s=r&&ja(i,t.slice(7));s&&(s.trim&&(o=n.map(f=>fe(f)?f.trim():f)),s.number&&(o=n.map(un)));let a,d=i[a=cn(t)]||i[a=cn(Fe(t))];!d&&r&&(d=i[a=cn(dt(t))]),d&&st(d,e,6,o);let m=i[a+"Once"];if(m){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,st(m,e,6,o)}}function Ka(e,t,n=!1){let i=t.emitsCache,o=i.get(e);if(o!==void 0)return o;let r=e.emits,s={};return!r&&!!1?(ce(e)&&i.set(e,null),null):(j(r)?r.forEach(d=>s[d]=null):Ce(s,r),ce(e)&&i.set(e,s),s)}function pi(e,t){return!e||!jt(t)?!1:(t=t.slice(2).replace(/Once$/,""),Y(e,t[0].toLowerCase()+t.slice(1))||Y(e,dt(t))||Y(e,t))}function Xi(e){let{type:t,vnode:n,proxy:i,withProxy:o,propsOptions:[r],slots:s,attrs:a,emit:d,render:m,renderCache:f,props:c,data:w,setupState:V,ctx:T,inheritAttrs:x}=e,U=si(e),S,B;try{if(n.shapeFlag&4){let J=o||i,de=J;S=rt(m.call(de,J,f,c,V,w,T)),B=a}else{let J=t;S=rt(J.length>1?J(c,{attrs:a,slots:s,emit:d}):J(c,null)),B=t.props?a:Wa(a)}}catch(J){Sn.length=0,fi(J,e,1),S=$(De)}let M=S,ye;if(B&&x!==!1){let J=Object.keys(B),{shapeFlag:de}=M;J.length&&de&7&&(r&&J.some(an)&&(B=Ga(B,r)),M=kt(M,B,!1,!0))}return n.dirs&&(M=kt(M,null,!1,!0),M.dirs=M.dirs?M.dirs.concat(n.dirs):n.dirs),n.transition&&Yt(M,n.transition),S=M,si(U),S}var Wa=e=>{let t;for(let n in e)(n==="class"||n==="style"||jt(n))&&((t||(t={}))[n]=e[n]);return t},Ga=(e,t)=>{let n={};for(let i in e)(!an(i)||!(i.slice(9)in t))&&(n[i]=e[i]);return n};function Za(e,t,n){let{props:i,children:o,component:r}=e,{props:s,children:a,patchFlag:d}=t,m=r.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&d>=0){if(d&1024)return!0;if(d&16)return i?nr(i,s,m):!!s;if(d&8){let f=t.dynamicProps;for(let c=0;c<f.length;c++){let w=f[c];if(s[w]!==i[w]&&!pi(m,w))return!0}}}else return(o||a)&&(!a||!a.$stable)?!0:i===s?!1:i?s?nr(i,s,m):!0:!!s;return!1}function nr(e,t,n){let i=Object.keys(t);if(i.length!==Object.keys(e).length)return!0;for(let o=0;o<i.length;o++){let r=i[o];if(t[r]!==e[r]&&!pi(n,r))return!0}return!1}function Ya({vnode:e,parent:t},n){for(;t;){let i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.el=e.el),i===e)(e=t.vnode).el=n,t=t.parent;else break}}var Tr=e=>e.__isSuspense;function Ja(e,t){t&&t.pendingBranch?j(e)?t.effects.push(...e):t.effects.push(e):ur(e)}var q=Symbol.for("v-fgt"),mi=Symbol.for("v-txt"),De=Symbol.for("v-cmt"),On=Symbol.for("v-stc"),Sn=[],Le=null;function g(e=!1){Sn.push(Le=e?null:[])}function Xa(){Sn.pop(),Le=Sn[Sn.length-1]||null}var Vn=1;function ci(e,t=!1){Vn+=e,e<0&&Le&&t&&(Le.hasOnce=!0)}function Ar(e){return e.dynamicChildren=Vn>0?Le||Dt:null,Xa(),Vn>0&&Le&&Le.push(e),e}function v(e,t,n,i,o,r){return Ar(h(e,t,n,i,o,r,!0))}function en(e,t,n,i,o){return Ar($(e,t,n,i,o,!0))}function ui(e){return e?e.__v_isVNode===!0:!1}function Lt(e,t){return e.type===t.type&&e.key===t.key}var Mr=({key:e})=>e??null,oi=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?fe(e)||Oe(e)||re(e)?{i:ze,r:e,k:t,f:!!n}:e:null);function h(e,t=null,n=null,i=0,o=null,r=e===q?0:1,s=!1,a=!1){let d={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Mr(t),ref:t&&oi(t),scopeId:hr,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:ze};return a?(ao(d,n),r&128&&e.normalize(d)):n&&(d.shapeFlag|=fe(n)?8:16),Vn>0&&!s&&Le&&(d.patchFlag>0||r&6)&&d.patchFlag!==32&&Le.push(d),d}var $=Qa;function Qa(e,t=null,n=null,i=0,o=null,r=!1){if((!e||e===Va)&&(e=De),ui(e)){let a=kt(e,t,!0);return n&&ao(a,n),Vn>0&&!r&&Le&&(a.shapeFlag&6?Le[Le.indexOf(e)]=a:Le.push(a)),a.patchFlag=-2,a}if(cl(e)&&(e=e.__vccOpts),t){t=el(t);let{class:a,style:d}=t;a&&!fe(a)&&(t.class=ue(a)),ce(d)&&(En(d)&&!j(d)&&(d=Ce({},d)),t.style=He(d))}let s=fe(e)?1:Tr(e)?128:pr(e)?64:ce(e)?4:re(e)?2:0;return h(e,t,n,i,o,s,r,!0)}function el(e){return e?En(e)||Er(e)?Ce({},e):e:null}function kt(e,t,n=!1,i=!1){let{props:o,ref:r,patchFlag:s,children:a,transition:d}=e,m=t?tl(o||{},t):o,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:m,key:m&&Mr(m),ref:t&&t.ref?n&&r?j(r)?r.concat(oi(t)):[r,oi(t)]:oi(t):r,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==q?s===-1?16:s|16:s,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:d,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&kt(e.ssContent),ssFallback:e.ssFallback&&kt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return d&&i&&Yt(f,d.clone(f)),f}function at(e=" ",t=0){return $(mi,null,e,t)}function Mn(e,t){let n=$(On,null,e);return n.staticCount=t,n}function W(e="",t=!1){return t?(g(),en(De,null,e)):$(De,null,e)}function rt(e){return e==null||typeof e=="boolean"?$(De):j(e)?$(q,null,e.slice()):ui(e)?Nt(e):$(mi,null,String(e))}function Nt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:kt(e)}function ao(e,t){let n=0,{shapeFlag:i}=e;if(t==null)t=null;else if(j(t))n=16;else if(typeof t=="object")if(i&65){let o=t.default;o&&(o._c&&(o._d=!1),ao(e,o()),o._c&&(o._d=!0));return}else{n=32;let o=t._;!o&&!Er(t)?t._ctx=ze:o===3&&ze&&(ze.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else re(t)?(t={default:t,_ctx:ze},n=32):(t=String(t),i&64?(n=16,t=[at(t)]):n=8);e.children=t,e.shapeFlag|=n}function tl(...e){let t={};for(let n=0;n<e.length;n++){let i=e[n];for(let o in i)if(o==="class")t.class!==i.class&&(t.class=ue([t.class,i.class]));else if(o==="style")t.style=He([t.style,i.style]);else if(jt(o)){let r=t[o],s=i[o];s&&r!==s&&!(j(r)&&r.includes(s))&&(t[o]=r?[].concat(r,s):s)}else o!==""&&(t[o]=i[o])}return t}function it(e,t,n,i=null){st(e,t,7,[n,i])}var nl=_r(),il=0;function ol(e,t,n){let i=e.type,o=(t?t.appContext:e.appContext)||nl,r={uid:il++,vnode:e,type:i,parent:t,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new mn(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(o.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:La(i,o),emitsOptions:Ka(i,o),emit:null,emitted:null,propsDefaults:ie,inheritAttrs:i.inheritAttrs,ctx:ie,data:ie,props:ie,attrs:ie,slots:ie,refs:ie,setupState:ie,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=qa.bind(null,r),e.ce&&e.ce(r),r}var It=null,Rr=()=>It||ze,di,to;{let e=dn(),t=(n,i)=>{let o;return(o=e[n])||(o=e[n]=[]),o.push(i),r=>{o.length>1?o.forEach(s=>s(r)):o[0](r)}};di=t("__VUE_INSTANCE_SETTERS__",n=>It=n),to=t("__VUE_SSR_SETTERS__",n=>co=n)}var lo=e=>{let t=It;return di(e),e.scope.on(),()=>{e.scope.off(),di(t)}},ir=()=>{It&&It.scope.off(),di(null)};function Pr(e){return e.vnode.shapeFlag&4}var co=!1;function rl(e,t=!1,n=!1){t&&to(t);let{props:i,children:o}=e.vnode,r=Pr(e);Ra(e,i,r,t),Fa(e,o,n||t);let s=r?sl(e,t):void 0;return t&&to(!1),s}function sl(e,t){var n;let i=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Ta);let{setup:o}=i;if(o){wt();let r=e.setupContext=o.length>1?ll(e):null,s=lo(e),a=Tn(o,e,0,[e.props,r]),d=Oi(a);if(xt(),s(),(d||e.sp)&&!kn(e)&&ka(e),d){if(a.then(ir,ir),t)return a.then(m=>{or(e,m,t)}).catch(m=>{fi(m,e,0)});e.asyncDep=a}else or(e,a,t)}else Lr(e,t)}function or(e,t,n){re(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:ce(t)&&(e.setupState=ni(t)),Lr(e,n)}var rr,sr;function Lr(e,t,n){let i=e.type;if(!e.render){if(!t&&rr&&!i.render){let o=i.template||!1;if(o){let{isCustomElement:r,compilerOptions:s}=e.appContext.config,{delimiters:a,compilerOptions:d}=i,m=Ce(Ce({isCustomElement:r,delimiters:a},s),d);i.render=rr(o,m)}}e.render=i.render||Vt,sr&&sr(e)}}var al={get(e,t){return ve(e,"get",""),e[t]}};function ll(e){let t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,al),slots:e.slots,emit:e.emit,expose:t}}function bi(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(ni(Wi(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Cn)return Cn[n](e)},has(t,n){return n in t||n in Cn}})):e.proxy}function cl(e){return re(e)&&"__vccOpts"in e}var pe=(e,t)=>Yo(e,t,co);function Ir(e,t,n){try{ci(-1);let i=arguments.length;return i===2?ce(t)&&!j(t)?ui(t)?$(e,null,[t]):$(e,t):$(e,null,t):(i>3?n=Array.prototype.slice.call(arguments,2):i===3&&ui(n)&&(n=[n]),$(e,t,n))}finally{ci(1)}}var ul="3.5.22";/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var mo,Fr=typeof window<"u"&&window.trustedTypes;if(Fr)try{mo=Fr.createPolicy("vue",{createHTML:e=>e})}catch{}var os=mo?e=>mo.createHTML(e):e=>e,dl="http://www.w3.org/2000/svg",fl="http://www.w3.org/1998/Math/MathML",bt=typeof document<"u"?document:null,Hr=bt&&bt.createElement("template"),hl={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,i)=>{let o=t==="svg"?bt.createElementNS(dl,e):t==="mathml"?bt.createElementNS(fl,e):n?bt.createElement(e,{is:n}):bt.createElement(e);return e==="select"&&i&&i.multiple!=null&&o.setAttribute("multiple",i.multiple),o},createText:e=>bt.createTextNode(e),createComment:e=>bt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>bt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,i,o,r){let s=n?n.previousSibling:t.lastChild;if(o&&(o===r||o.nextSibling))for(;t.insertBefore(o.cloneNode(!0),n),!(o===r||!(o=o.nextSibling)););else{Hr.innerHTML=os(i==="svg"?`<svg>${e}</svg>`:i==="mathml"?`<math>${e}</math>`:e);let a=Hr.content;if(i==="svg"||i==="mathml"){let d=a.firstChild;for(;d.firstChild;)a.appendChild(d.firstChild);a.removeChild(d)}t.insertBefore(a,n)}return[s?s.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Ct="transition",Rn="animation",Pn=Symbol("_vtc"),rs={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},pl=Ce({},no,rs),ml=e=>(e.displayName="Transition",e.props=pl,e),Ln=ml((e,{slots:t})=>Ir(vr,bl(e),t)),Ft=(e,t=[])=>{j(e)?e.forEach(n=>n(...t)):e&&e(...t)},$r=e=>e?j(e)?e.some(t=>t.length>1):e.length>1:!1;function bl(e){let t={};for(let A in e)A in rs||(t[A]=e[A]);if(e.css===!1)return t;let{name:n="v",type:i,duration:o,enterFromClass:r=`${n}-enter-from`,enterActiveClass:s=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:d=r,appearActiveClass:m=s,appearToClass:f=a,leaveFromClass:c=`${n}-leave-from`,leaveActiveClass:w=`${n}-leave-active`,leaveToClass:V=`${n}-leave-to`}=e,T=gl(o),x=T&&T[0],U=T&&T[1],{onBeforeEnter:S,onEnter:B,onEnterCancelled:M,onLeave:ye,onLeaveCancelled:J,onBeforeAppear:de=S,onAppear:Ae=B,onAppearCancelled:we=M}=t,F=(A,ne,le,xe)=>{A._enterCancelled=xe,Ht(A,ne?f:a),Ht(A,ne?m:s),le&&le()},X=(A,ne)=>{A._isLeaving=!1,Ht(A,c),Ht(A,V),Ht(A,w),ne&&ne()},te=A=>(ne,le)=>{let xe=A?Ae:B,Ve=()=>F(ne,A,le);Ft(xe,[ne,Ve]),Br(()=>{Ht(ne,A?d:r),mt(ne,A?f:a),$r(xe)||zr(ne,i,x,Ve)})};return Ce(t,{onBeforeEnter(A){Ft(S,[A]),mt(A,r),mt(A,s)},onBeforeAppear(A){Ft(de,[A]),mt(A,d),mt(A,m)},onEnter:te(!1),onAppear:te(!0),onLeave(A,ne){A._isLeaving=!0;let le=()=>X(A,ne);mt(A,c),A._enterCancelled?(mt(A,w),qr(A)):(qr(A),mt(A,w)),Br(()=>{A._isLeaving&&(Ht(A,c),mt(A,V),$r(ye)||zr(A,i,U,le))}),Ft(ye,[A,le])},onEnterCancelled(A){F(A,!1,void 0,!0),Ft(M,[A])},onAppearCancelled(A){F(A,!0,void 0,!0),Ft(we,[A])},onLeaveCancelled(A){X(A),Ft(J,[A])}})}function gl(e){if(e==null)return null;if(ce(e))return[uo(e.enter),uo(e.leave)];{let t=uo(e);return[t,t]}}function uo(e){return Di(e)}function mt(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Pn]||(e[Pn]=new Set)).add(t)}function Ht(e,t){t.split(/\s+/).forEach(i=>i&&e.classList.remove(i));let n=e[Pn];n&&(n.delete(t),n.size||(e[Pn]=void 0))}function Br(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var vl=0;function zr(e,t,n,i){let o=e._endId=++vl,r=()=>{o===e._endId&&i()};if(n!=null)return setTimeout(r,n);let{type:s,timeout:a,propCount:d}=yl(e,t);if(!s)return i();let m=s+"end",f=0,c=()=>{e.removeEventListener(m,w),r()},w=V=>{V.target===e&&++f>=d&&c()};setTimeout(()=>{f<d&&c()},a+1),e.addEventListener(m,w)}function yl(e,t){let n=window.getComputedStyle(e),i=T=>(n[T]||"").split(", "),o=i(`${Ct}Delay`),r=i(`${Ct}Duration`),s=Ur(o,r),a=i(`${Rn}Delay`),d=i(`${Rn}Duration`),m=Ur(a,d),f=null,c=0,w=0;t===Ct?s>0&&(f=Ct,c=s,w=r.length):t===Rn?m>0&&(f=Rn,c=m,w=d.length):(c=Math.max(s,m),f=c>0?s>m?Ct:Rn:null,w=f?f===Ct?r.length:d.length:0);let V=f===Ct&&/\b(?:transform|all)(?:,|$)/.test(i(`${Ct}Property`).toString());return{type:f,timeout:c,propCount:w,hasTransform:V}}function Ur(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,i)=>jr(n)+jr(e[i])))}function jr(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function qr(e){return(e?e.ownerDocument:document).body.offsetHeight}function _l(e,t,n){let i=e[Pn];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}var Kr=Symbol("_vod"),wl=Symbol("_vsh");var xl=Symbol("");var El=/(?:^|;)\s*display\s*:/;function Nl(e,t,n){let i=e.style,o=fe(n),r=!1;if(n&&!o){if(t)if(fe(t))for(let s of t.split(";")){let a=s.slice(0,s.indexOf(":")).trim();n[a]==null&&gi(i,a,"")}else for(let s in t)n[s]==null&&gi(i,s,"");for(let s in n)s==="display"&&(r=!0),gi(i,s,n[s])}else if(o){if(t!==n){let s=i[xl];s&&(n+=";"+s),i.cssText=n,r=El.test(n)}}else t&&e.removeAttribute("style");Kr in e&&(e[Kr]=r?i.display:"",e[wl]&&(i.display="none"))}var Wr=/\s*!important$/;function gi(e,t,n){if(j(n))n.forEach(i=>gi(e,t,i));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{let i=kl(e,t);Wr.test(n)?e.setProperty(dt(i),n.replace(Wr,""),"important"):e[i]=n}}var Gr=["Webkit","Moz","ms"],fo={};function kl(e,t){let n=fo[t];if(n)return n;let i=Fe(t);if(i!=="filter"&&i in e)return fo[t]=i;i=ln(i);for(let o=0;o<Gr.length;o++){let r=Gr[o]+i;if(r in e)return fo[t]=r}return t}var Zr="http://www.w3.org/1999/xlink";function Yr(e,t,n,i,o,r=Ro(t)){i&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Zr,t.slice(6,t.length)):e.setAttributeNS(Zr,t,n):n==null||r&&!Yn(n)?e.removeAttribute(t):e.setAttribute(t,r?"":Ke(n)?String(n):n)}function Jr(e,t,n,i,o){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?os(n):n);return}let r=e.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){let a=r==="OPTION"?e.getAttribute("value")||"":e.value,d=n==null?e.type==="checkbox"?"on":"":String(n);(a!==d||!("_value"in e))&&(e.value=d),n==null&&e.removeAttribute(t),e._value=n;return}let s=!1;if(n===""||n==null){let a=typeof e[t];a==="boolean"?n=Yn(n):n==null&&a==="string"?(n="",s=!0):a==="number"&&(n=0,s=!0)}try{e[t]=n}catch{}s&&e.removeAttribute(o||t)}function tn(e,t,n,i){e.addEventListener(t,n,i)}function Cl(e,t,n,i){e.removeEventListener(t,n,i)}var Xr=Symbol("_vei");function Ol(e,t,n,i,o=null){let r=e[Xr]||(e[Xr]={}),s=r[t];if(i&&s)s.value=i;else{let[a,d]=Sl(t);if(i){let m=r[t]=Tl(i,o);tn(e,a,m,d)}else s&&(Cl(e,a,s,d),r[t]=void 0)}}var Qr=/(?:Once|Passive|Capture)$/;function Sl(e){let t;if(Qr.test(e)){t={};let i;for(;i=e.match(Qr);)e=e.slice(0,e.length-i[0].length),t[i[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):dt(e.slice(2)),t]}var ho=0,Dl=Promise.resolve(),Vl=()=>ho||(Dl.then(()=>ho=0),ho=Date.now());function Tl(e,t){let n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;st(Al(i,n.value),t,5,[i])};return n.value=e,n.attached=Vl(),n}function Al(e,t){if(j(t)){let n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(i=>o=>!o._stopped&&i&&i(o))}else return t}var es=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Ml=(e,t,n,i,o,r)=>{let s=o==="svg";t==="class"?_l(e,i,s):t==="style"?Nl(e,n,i):jt(t)?an(t)||Ol(e,t,n,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Rl(e,t,i,s))?(Jr(e,t,i),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Yr(e,t,i,s,r,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!fe(i))?Jr(e,Fe(t),i,r,t):(t==="true-value"?e._trueValue=i:t==="false-value"&&(e._falseValue=i),Yr(e,t,i,s))};function Rl(e,t,n,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in e&&es(t)&&re(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){let o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return es(t)&&fe(n)?!1:t in e}var lh=Symbol("_moveCb"),ch=Symbol("_enterCb");var ts=e=>{let t=e.props["onUpdate:modelValue"]||!1;return j(t)?n=>Kt(t,n):t};function Pl(e){e.target.composing=!0}function ns(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}var po=Symbol("_assign"),vi={created(e,{modifiers:{lazy:t,trim:n,number:i}},o){e[po]=ts(o);let r=i||o.props&&o.props.type==="number";tn(e,t?"change":"input",s=>{if(s.target.composing)return;let a=e.value;n&&(a=a.trim()),r&&(a=un(a)),e[po](a)}),n&&tn(e,"change",()=>{e.value=e.value.trim()}),t||(tn(e,"compositionstart",Pl),tn(e,"compositionend",ns),tn(e,"change",ns))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:i,trim:o,number:r}},s){if(e[po]=ts(s),e.composing)return;let a=(r||e.type==="number")&&!/^0\d/.test(e.value)?un(e.value):e.value,d=t??"";a!==d&&(document.activeElement===e&&e.type!=="range"&&(i&&t===n||o&&e.value.trim()===d)||(e.value=d))}};var Ll=["ctrl","shift","alt","meta"],Il={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Ll.some(n=>e[`${n}Key`]&&!t.includes(n))},Ye=(e,t)=>{let n=e._withMods||(e._withMods={}),i=t.join(".");return n[i]||(n[i]=((o,...r)=>{for(let s=0;s<t.length;s++){let a=Il[t[s]];if(a&&a(o,t))return}return e(o,...r)}))};var Fl=Ce({patchProp:Ml},hl),is;function Hl(){return is||(is=Sr(Fl))}var ss=((...e)=>{let t=Hl().createApp(...e),{mount:n}=t;return t.mount=i=>{let o=Bl(i);if(!o)return;let r=t._component;!re(r)&&!r.render&&!r.template&&(r.template=o.innerHTML),o.nodeType===1&&(o.textContent="");let s=n(o,!1,$l(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),s},t});function $l(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Bl(e){return fe(e)?document.querySelector(e):e}/**
* vue v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function In(e,t){if(!e.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches){t();return}e.inert=!0,e.style.pointerEvents="none";for(let o of e.getAnimations?.()??[])o.animationName==="bh-pop-in"&&o.pause();let n={opacity:0,transform:"translateY(-5px)"};e.animate([{},n],{duration:300,easing:"ease",fill:"forwards"}).finished.then(t,t)}var zl=["width","height"],Ul=["width","height"],jl=["width","height"],ql=["width","height"],Kl=["width","height"],Wl=["width","height"],Gl=["width","height"],Zl=["width","height"],Yl=["width","height"],Jl=["width","height"],Xl=["width","height"],Ql=["width","height"],ec=["width","height"],tc=["width","height"],nc=["width","height"],ic=["width","height"],oc={key:0,d:"M17 7.5a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM3 21a9 9 0 0 1 18 0"},rc={key:2,d:"M11 2a10 10 0 1 0 11 11A10 10 0 0 1 11 2Z"},sc={key:3,d:"M17 5a9 9 0 1 0 0 14M10 12h12m-4-4 4 4-4 4"},ac=["width","height"],lc=["width","height"],cc=["width","height"],uc=["width","height"],dc=["width","height"],Q={__name:"IconSvg",props:{name:{type:String,required:!0},size:{type:Number,default:20}},setup(e){return(t,n)=>e.name==="logo"?(g(),v("svg",{key:0,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[0]||(n[0]=[h("path",{d:"M7.5 3.5L10 6H14L16.5 3.5M5 6H19C20.6569 6 22 7.34315 22 9V17C22 18.6569 20.6569 20 19 20H5C3.34315 20 2 18.6569 2 17V9C2 7.34315 3.34315 6 5 6Z",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),h("path",{d:"M8.5 11.5V14M15.5 11.5V14",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round"},null,-1)])],8,zl)):e.name==="vip"?(g(),v("svg",{key:1,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[1]||(n[1]=[h("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M10 1C5.02955 1 1 5.02955 1 10C1 14.9705 5.02955 19 10 19C14.9705 19 19 14.9705 19 10C19 5.02955 14.9705 1 10 1ZM10.0006 2.63614C14.0612 2.63614 17.3642 5.93996 17.3642 9.99977C17.3642 14.0604 14.0612 17.3634 10.0006 17.3634C5.93996 17.3634 2.63696 14.0604 2.63696 9.99977C2.63696 5.93996 5.93996 2.63614 10.0006 2.63614Z",fill:"currentColor"},null,-1),h("path",{d:"M13.1381 8.05573V8.05331H10.7706C10.7859 7.8643 10.7948 7.67286 10.7948 7.47981C10.7948 7.26414 10.7843 7.05008 10.7649 6.83926C10.7658 6.82552 10.7674 6.81179 10.7674 6.79725V6.79483C10.7674 6.35541 10.4111 6 9.97254 6C9.53312 6 9.17771 6.35622 9.17771 6.79483V6.79725C9.17771 6.85137 9.18336 6.90468 9.19386 6.95557L9.18255 6.95719C9.19871 7.12924 9.20759 7.30291 9.20759 7.479C9.20759 7.67286 9.19709 7.8643 9.17771 8.0525H6.74313V8.05573C6.32876 8.08239 6 8.42649 6 8.84814V8.85057C6 9.28998 6.33683 9.64216 6.77544 9.64216C6.80937 9.64216 6.8441 9.64378 6.89903 9.64297L8.7601 9.63893C8.28837 10.7294 7.47011 11.6341 6.44507 12.2149C6.44023 12.2173 6.43619 12.2197 6.43134 12.2229C6.42003 12.2294 6.40953 12.2359 6.39822 12.2423L6.39903 12.2431C6.17528 12.3837 6.02585 12.6325 6.02585 12.916V12.9184C6.02585 13.3578 6.38207 13.7132 6.82068 13.7132C6.99111 13.7132 7.14782 13.6591 7.27706 13.5687C8.7706 12.706 9.9168 11.3094 10.4556 9.64055H13.0105C13.0517 9.64136 13.1131 9.63893 13.1131 9.63893C13.5905 9.62924 13.9039 9.2916 13.9039 8.85299V8.85057C13.9047 8.42003 13.5638 8.07108 13.1381 8.05573Z",fill:"currentColor"},null,-1),h("path",{d:"M13.7731 12.5388C13.7715 12.5356 13.7691 12.5331 13.7674 12.5307C13.74 12.4814 13.7077 12.4362 13.6713 12.3942C13.1584 11.6672 12.513 11.0412 11.7674 10.5541L11.7666 10.555C11.6366 10.4613 11.4766 10.4055 11.3046 10.4055C10.8652 10.4055 10.5098 10.7617 10.5098 11.2003V11.2028C10.5098 11.5033 10.677 11.765 10.9233 11.8999C11.5615 12.3215 12.0825 12.8045 12.4944 13.4499L12.5372 13.5041C12.6786 13.6333 12.866 13.7133 13.0728 13.7133C13.5122 13.7133 13.8676 13.3571 13.8676 12.9184V12.916C13.8668 12.7795 13.8329 12.6511 13.7731 12.5388Z",fill:"currentColor"},null,-1)])],8,Ul)):e.name==="messages"?(g(),v("svg",{key:2,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[2]||(n[2]=[h("path",{d:"M15.435 17.7717H4.567C2.60143 17.7717 1 16.1723 1 14.2047V5.76702C1 3.80144 2.59942 2.20001 4.567 2.20001H15.433C17.3986 2.20001 19 3.79943 19 5.76702V14.2047C19.002 16.1703 17.4006 17.7717 15.435 17.7717ZM4.567 4.00062C3.59327 4.00062 2.8006 4.79328 2.8006 5.76702V14.2047C2.8006 15.1784 3.59327 15.9711 4.567 15.9711H15.433C16.4067 15.9711 17.1994 15.1784 17.1994 14.2047V5.76702C17.1994 4.79328 16.4067 4.00062 15.433 4.00062H4.567Z",fill:"currentColor"},null,-1),h("path",{d:"M9.99943 11.2C9.51188 11.2 9.02238 11.0667 8.59748 10.8019L8.5407 10.7635L4.3329 7.65675C3.95304 7.37731 3.88842 6.86226 4.18996 6.50976C4.48954 6.15544 5.0417 6.09699 5.4196 6.37643L9.59412 9.45943C9.84279 9.60189 10.1561 9.60189 10.4067 9.45943L14.5812 6.37643C14.9591 6.09699 15.5113 6.15544 15.8109 6.50976C16.1104 6.86409 16.0478 7.37731 15.6679 7.65675L11.4014 10.8019C10.9765 11.0667 10.487 11.2 9.99943 11.2Z",fill:"currentColor"},null,-1)])],8,jl)):e.name==="dynamics"?(g(),v("svg",{key:3,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[3]||(n[3]=[h("path",{d:"M10 10.743C7.69883 10.743 5.83333 8.87747 5.83333 6.5763C5.83333 4.27512 7.69883 2.40964 10 2.40964V10.743Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),h("path",{d:"M10 10.743C10 13.0441 8.1345 14.9096 5.83333 14.9096C3.53217 14.9096 1.66667 13.0441 1.66667 10.743H10Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),h("path",{d:"M10 10.743C10 8.44182 11.8655 6.57632 14.1667 6.57632C16.4679 6.57632 18.3333 8.44182 18.3333 10.743H10Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),h("path",{d:"M9.99999 10.743C12.3012 10.743 14.1667 12.6085 14.1667 14.9096C14.1667 17.2108 12.3012 19.0763 9.99999 19.0763V10.743Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1)])],8,ql)):e.name==="favorites"?(g(),v("svg",{key:4,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[4]||(n[4]=[h("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M11.0505 3.16759L12.7915 6.69573C12.954 7.02647 13.2702 7.25612 13.6349 7.30949L17.5294 7.87474C18.448 8.00817 18.8159 9.13785 18.1504 9.78639L15.3331 12.5334C15.0686 12.7905 14.9481 13.1609 15.0104 13.5256L15.6759 17.4031C15.8328 18.3184 14.8721 19.0171 14.0497 18.5845L10.5661 16.7537C10.2402 16.5823 9.85042 16.5823 9.52373 16.7537L6.04087 18.5845C5.21848 19.0171 4.2578 18.3184 4.41468 17.4031L5.07939 13.5256C5.14166 13.1609 5.02198 12.7905 4.75755 12.5334L1.9394 9.78639C1.27469 9.13785 1.64182 8.00817 2.56126 7.87474L6.4549 7.30949C6.82041 7.25612 7.13578 7.02647 7.29832 6.69573L9.04015 3.16759C9.45095 2.33468 10.6389 2.33468 11.0505 3.16759Z",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),h("path",{d:"M11.603 11.8739C11.413 12.5556 10.7871 13.0554 10.0447 13.0554C9.29592 13.0554 8.66679 12.5467 8.48242 11.8569",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,Kl)):e.name==="history"?(g(),v("svg",{key:5,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[5]||(n[5]=[h("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M10 1.74286C5.02955 1.74286 1 5.7724 1 10.7429C1 15.7133 5.02955 19.7429 10 19.7429C14.9705 19.7429 19 15.7133 19 10.7429C19 5.7724 14.9705 1.74286 10 1.74286ZM10.0006 3.379C14.0612 3.379 17.3642 6.68282 17.3642 10.7426C17.3642 14.8033 14.0612 18.1063 10.0006 18.1063C5.93996 18.1063 2.63696 14.8033 2.63696 10.7426C2.63696 6.68282 5.93996 3.379 10.0006 3.379Z",fill:"currentColor"},null,-1),h("path",{d:"M9.99985 6.6521V10.743",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1),h("path",{d:"M12.4545 10.7427H10",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1)])],8,Wl)):e.name==="watchlater"?(g(),v("svg",{key:6,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[6]||(n[6]=[h("rect",{x:"2",y:"3.5",width:"16",height:"13",rx:"2.8",stroke:"currentColor","stroke-width":"1.7"},null,-1),h("path",{d:"M8.5 7.4L13 10L8.5 12.6V7.4Z",fill:"currentColor"},null,-1)])],8,Gl)):e.name==="upload"?(g(),v("svg",{key:7,width:e.size,height:e.size,viewBox:"0 0 18 18",fill:"none","aria-hidden":"true"},[...n[7]||(n[7]=[h("path",{d:"M12.0824 10H14.1412C15.0508 10 15.7882 10.7374 15.7882 11.6471V12.8824C15.7882 13.792 15.0508 14.5294 14.1412 14.5294H3.84707C2.93743 14.5294 2.20001 13.792 2.20001 12.8824V11.6471C2.20001 10.7374 2.93743 10 3.84707 10H5.90589",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),h("path",{d:"M8.99413 11.2353L8.99413 3.82353",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),h("path",{d:"M12.0823 6.29413L8.9941 3.20589L5.90587 6.29413",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,Zl)):e.name==="upload-article"?(g(),v("svg",{key:8,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[8]||(n[8]=[Mn('<path fill-rule="evenodd" clip-rule="evenodd" d="M5.5 3.5H15.5C17.9853 3.5 20 5.51472 20 8V12.5C20 13.0523 20.4477 13.5 21 13.5C21.5523 13.5 22 13.0523 22 12.5V8C22 4.41015 19.0899 1.5 15.5 1.5H5.5C4.11929 1.5 3 2.61929 3 4V21C3 22.3807 4.11929 23.5 5.5 23.5H15.2615C15.8138 23.5 16.2615 23.0523 16.2615 22.5C16.2615 21.9477 15.8138 21.5 15.2615 21.5H5.5C5.22386 21.5 5 21.2761 5 21V4C5 3.72386 5.22386 3.5 5.5 3.5Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7 10C7 9.44772 7.44772 9 8 9H14C14.5523 9 15 9.44772 15 10C15 10.5523 14.5523 11 14 11H8C7.44772 11 7 10.5523 7 10Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7 14C7 13.4477 7.44772 13 8 13H11C11.5523 13 12 13.4477 12 14C12 14.5523 11.5523 15 11 15H8C7.44772 15 7 14.5523 7 14Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M22.0502 15.348C21.4644 14.7622 20.5146 14.7622 19.9288 15.348L17.454 17.8228C17.0634 18.2134 17.0634 18.8465 17.454 19.237C17.8445 19.6276 18.4777 19.6276 18.8682 19.237L20.9895 17.1157L23.1108 19.237C23.5013 19.6276 24.1345 19.6276 24.525 19.237C24.9156 18.8465 24.9156 18.2134 24.525 17.8228L22.0502 15.348Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M20.9895 14.9758C21.5418 14.9758 21.9895 15.4235 21.9895 15.9758V22.5C21.9895 23.0523 21.5418 23.5 20.9895 23.5C20.4372 23.5 19.9895 23.0523 19.9895 22.5V15.9758C19.9895 15.4235 20.4372 14.9758 20.9895 14.9758Z" fill="currentColor"></path>',5)])],8,Yl)):e.name==="upload-video"?(g(),v("svg",{key:9,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[9]||(n[9]=[Mn('<path fill-rule="evenodd" clip-rule="evenodd" d="M21.556 10.1866C21.0037 10.1866 20.556 10.6343 20.556 11.1866V12.5712C20.556 13.1234 21.0037 13.5712 21.556 13.5712C22.1083 13.5712 22.556 13.1234 22.556 12.5712V11.1866C22.556 10.6343 22.1083 10.1866 21.556 10.1866ZM14.556 20.5C14.0037 20.5 13.556 20.9477 13.556 21.5C13.556 22.0523 14.0037 22.5 14.556 22.5H15.556C16.1083 22.5 16.556 22.0523 16.556 21.5C16.556 20.9477 16.1083 20.5 15.556 20.5H14.556Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M22.6093 15.348C22.0235 14.7622 21.0738 14.7622 20.488 15.348L18.0131 17.8229C17.6226 18.2134 17.6226 18.8465 18.0131 19.2371C18.4037 19.6276 19.0368 19.6276 19.4274 19.2371L21.5487 17.1158L23.67 19.2371C24.0605 19.6276 24.6937 19.6276 25.0842 19.2371C25.4747 18.8465 25.4747 18.2134 25.0842 17.8229L22.6093 15.348Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M21.5487 14.9759C22.101 14.9759 22.5487 15.4236 22.5487 15.9759V22.5C22.5487 23.0523 22.101 23.5 21.5487 23.5C20.9964 23.5 20.5487 23.0523 20.5487 22.5V15.9759C20.5487 15.4236 20.9964 14.9759 21.5487 14.9759Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M3.20868 5.5H19.556C20.1083 5.5 20.556 5.94771 20.556 6.5V11.8911H22.556V6.5C22.556 4.84315 21.2129 3.5 19.556 3.5H3.20868C1.55183 3.5 0.208679 4.84315 0.208679 6.5V19.5C0.208679 21.1569 1.55182 22.5 3.20868 22.5H15.453V20.5H3.20868C2.65639 20.5 2.20868 20.0523 2.20868 19.5V6.5C2.20868 5.94772 2.6564 5.5 3.20868 5.5Z" fill="currentColor"></path><path d="M13.3617 12.134C14.0284 12.5189 14.0284 13.4811 13.3617 13.866L10.3617 15.5981C9.69503 15.983 8.86169 15.5019 8.86169 14.7321V11.2679C8.86169 10.4981 9.69503 10.017 10.3617 10.4019L13.3617 12.134Z" fill="currentColor"></path>',5)])],8,Jl)):e.name==="upload-manage"?(g(),v("svg",{key:10,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[10]||(n[10]=[h("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M16 3.5H6C5.72386 3.5 5.5 3.72386 5.5 4V21C5.5 21.2761 5.72386 21.5 6 21.5H11.5C12.0523 21.5 12.5 21.9477 12.5 22.5C12.5 23.0523 12.0523 23.5 11.5 23.5H6C4.61929 23.5 3.5 22.3807 3.5 21V4C3.5 2.61929 4.61929 1.5 6 1.5H16C19.5899 1.5 22.5 4.41015 22.5 8V12.2806C22.5 12.8329 22.0523 13.2806 21.5 13.2806C20.9477 13.2806 20.5 12.8329 20.5 12.2806V8C20.5 5.51472 18.4853 3.5 16 3.5ZM15 10.634C15.6667 11.0189 15.6667 11.9811 15 12.366L12 14.0981C11.3333 14.483 10.5 14.0019 10.5 13.2321V9.76795C10.5 8.99815 11.3333 8.51702 12 8.90192L15 10.634ZM23.9227 20.238C24.2799 19.6192 24.2799 18.8568 23.9227 18.238L22.3274 15.4748C21.9701 14.856 21.3098 14.4748 20.5953 14.4748H17.4047C16.6902 14.4748 16.0299 14.856 15.6727 15.4748L14.0774 18.238C13.7201 18.8568 13.7201 19.6192 14.0774 20.238L15.6727 23.0011C16.0299 23.6199 16.6902 24.0011 17.4047 24.0011H20.5953C21.3098 24.0011 21.9701 23.6199 22.3274 23.0011L23.9227 20.238ZM17.2604 16.7248C17.3497 16.5701 17.5148 16.4748 17.6934 16.4748H20.3066C20.4853 16.4748 20.6503 16.5701 20.7397 16.7248L22.0463 18.988C22.1356 19.1427 22.1356 19.3333 22.0463 19.488L20.7397 21.7511C20.6503 21.9058 20.4853 22.0011 20.3066 22.0011H17.6934C17.5148 22.0011 17.3497 21.9058 17.2604 21.7511L15.9538 19.488C15.8644 19.3333 15.8644 19.1427 15.9538 18.988L17.2604 16.7248ZM19 17.9879C18.3096 17.9879 17.75 18.5476 17.75 19.2379C17.75 19.9283 18.3096 20.4879 19 20.4879C19.6904 20.4879 20.25 19.9283 20.25 19.2379C20.25 18.5476 19.6904 17.9879 19 17.9879Z",fill:"currentColor"},null,-1)])],8,Xl)):e.name==="upload-audio"?(g(),v("svg",{key:11,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[11]||(n[11]=[h("path",{d:"M10.5 18.5V6.5L20.5 4.5V16.5",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),h("circle",{cx:"7.5",cy:"18.5",r:"3",stroke:"currentColor","stroke-width":"2"},null,-1),h("circle",{cx:"17.5",cy:"16.5",r:"3",stroke:"currentColor","stroke-width":"2"},null,-1)])],8,Ql)):e.name==="upload-creator"?(g(),v("svg",{key:12,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[12]||(n[12]=[h("path",{d:"M4.5 11.5L13 4.5L21.5 11.5V20.5C21.5 21.3284 20.8284 22 20 22H6C5.17157 22 4.5 21.3284 4.5 20.5V11.5Z",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"},null,-1),h("path",{d:"M10 22V14.5H16V22",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"},null,-1)])],8,ec)):e.name==="search"?(g(),v("svg",{key:13,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[13]||(n[13]=[h("circle",{cx:"11",cy:"11",r:"7",stroke:"currentColor","stroke-width":"2"},null,-1),h("path",{d:"M20 20L16.2 16.2",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,tc)):e.name==="close"?(g(),v("svg",{key:14,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[14]||(n[14]=[h("path",{d:"M7 7L17 17M17 7L7 17",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,nc)):["profile","services","moon","logout"].includes(e.name)?(g(),v("svg",{key:15,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[e.name==="profile"?(g(),v("path",oc)):e.name==="services"?(g(),v(q,{key:1},[n[15]||(n[15]=h("path",{d:"M10.4 2.9Q12 1 13.6 2.9L16 6l4.2 1.2q2.2.7 1 3L19 14l.3 4.6q0 2.6-2.5 2L12 19.3l-4.8 1.3q-2.5.6-2.5-2L5 14l-2.2-3.8q-1.2-2.3 1-3L8 6Z"},null,-1)),n[16]||(n[16]=h("path",{fill:"currentColor",stroke:"none",d:"m12 8 1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4Z"},null,-1))],64)):e.name==="moon"?(g(),v("path",rc)):(g(),v("path",sc))],8,ic)):e.name==="chevron"?(g(),v("svg",{key:16,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[17]||(n[17]=[h("path",{d:"M6 9L12 15L18 9",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,ac)):e.name==="refresh"?(g(),v("svg",{key:17,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[18]||(n[18]=[h("path",{d:"M19.5 12A7.5 7.5 0 1 1 17.3 6.7M19.5 4.5V8.5H15.5",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,lc)):e.name==="plus"?(g(),v("svg",{key:18,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[19]||(n[19]=[h("path",{d:"M12 5V19M5 12H19",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,cc)):e.name==="check"?(g(),v("svg",{key:19,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[20]||(n[20]=[h("path",{d:"M5 12.5L9.5 17L19 7.5",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,uc)):(g(),v("svg",{key:20,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[21]||(n[21]=[h("circle",{cx:"12",cy:"12",r:"8",stroke:"currentColor","stroke-width":"1.8"},null,-1)])],8,dc))}};function yi(e,t=12){if(!e||typeof e.getBoundingClientRect!="function")return;e.style.setProperty("--bh-shift-x","0px");let n=e.getBoundingClientRect(),i=window.innerWidth||document.documentElement?.clientWidth||0,o=Math.max(n.width,e.offsetWidth||0);if(!i||!o)return;let r=Math.max(n.right,n.left+o),s=0;return r>i-t&&(s=i-t-r),n.left+s<t&&(s=t-n.left),s=Math.round(s),s!==0&&e.style.setProperty("--bh-shift-x",`${s}px`),s}function _i(){let e=new Set;function t(r){r.code&&e.add(r.code),r.stopPropagation()}function n(r){r.stopPropagation()}function i(r){(!r.code||e.has(r.code))&&(r.code&&e.delete(r.code),r.stopPropagation())}function o(){e.clear()}return{onKeydown:t,onKeypress:n,onKeyup:i,onBlur:o}}var Je={nav:6e4,stat:6e4,unread:45e3,searchDefault:12e4,hotSearch:12e4,dynamics:3e4,favorites:6e4,watchlater:3e4,history:3e4,live:3e4},nn=new Map,Fn=new Map,gt="bewly_search_history",go="bewly_user_cache",fc="bewly_dyn_baseline_",hc=20;function Xe(e,t){let n=nn.get(e);return n?Date.now()-n.at>t?(nn.delete(e),null):n.value:null}function Qe(e,t){return nn.set(e,{value:t,at:Date.now()}),t}function Bn(e=""){if(!e){nn.clear();return}for(let t of nn.keys())t.startsWith(e)&&nn.delete(t)}function lt(e,t=""){if(!e||typeof e!="string")return"";let n=e.trim();return n.startsWith("//")?n="https:"+n:n.startsWith("http://")&&(n="https://"+n.slice(7)),t&&n.includes("hdslb.com")&&!n.includes("@")&&(n+=t),n}function yo(){let e=(document.cookie||"").match(/(?:^|;\s*)bili_jct=([^;]+)/);return e?decodeURIComponent(e[1]):""}function vt(){let e=(document.cookie||"").match(/(?:^|;\s*)DedeUserID=(\d+)/);return e?Number(e[1]):0}function ls(e,t){return typeof chrome<"u"&&chrome.storage?.local?new Promise(n=>{chrome.storage.local.get({[e]:t},i=>{n(i?i[e]:t)})}):Promise.resolve(t)}function vo(e,t){return typeof chrome<"u"&&chrome.storage?.local?new Promise(n=>{chrome.storage.local.set({[e]:t},n)}):Promise.resolve()}async function cs(){let e=vt();if(!e)return null;let t=await ls(go,null);return!t||!t.isLogin||Number(t.mid)!==e?null:t}async function us(e){if(!e||!e.isLogin||!e.mid){await vo(go,null);return}await vo(go,{isLogin:!0,mid:Number(e.mid),uname:String(e.uname||""),face:String(e.face||""),money:Number(e.money??0),bcoin:Number(e.bcoin??0),isSenior:!!e.isSenior,level:Number(e.level??0),currentExp:Number(e.currentExp??0),nextExp:Number(e.nextExp??0),isVip:!!e.isVip,vipLabel:String(e.vipLabel||"")})}function wi(e){return`${fc}${e}`}async function ds(e){if(!e)return"";let t=await ls(wi(e),"");return typeof t=="string"?t:""}function pc(e,t){let n=String(e||"").trim(),i=String(t||"").trim();if(!n&&!i)return 0;if(!n)return-1;if(!i)return 1;if(/^\d+$/.test(n)&&/^\d+$/.test(i)){let o=BigInt(n),r=BigInt(i);return o===r?0:o>r?1:-1}return n.localeCompare(i)}async function Hn(e,t){if(!e||!t)return;let n=String(t).trim();if(!n)return;let i=await ds(e);i&&pc(n,i)<=0||await vo(wi(e),n)}var mc=new Set(["s.search.bilibili.com","passport.bilibili.com"]);function bc(e){try{return mc.has(new URL(e).hostname)}catch{return!1}}async function bo(e,{method:t="GET",body:n,contentType:i}={}){let o=await new Promise((r,s)=>{chrome.runtime.sendMessage({type:"bewly-api",url:e,method:t,body:n,contentType:i},a=>{chrome.runtime.lastError?s(new Error(chrome.runtime.lastError.message)):r(a)})});if(o?.ok)return o.data;throw new Error(o?.status?`HTTP ${o.status}`:"Proxy request failed")}async function as(e,{method:t="GET",body:n,contentType:i}={}){let o={Accept:"application/json, text/plain, */*"};i&&(o["Content-Type"]=i);let r={method:t,credentials:"include",headers:o};n!==void 0&&t!=="GET"&&t!=="HEAD"&&(r.body=n);let s=await fetch(e,r);if(!s.ok)throw new Error(`HTTP ${s.status}`);return s.json()}async function be(e,t={}){let i=(t.method||"GET").toUpperCase()==="GET";if(i&&Fn.has(e))return Fn.get(e);let r=(async()=>{let s=typeof chrome<"u"&&typeof chrome.runtime?.sendMessage=="function",a=typeof fetch=="function";if(bc(e)&&s)try{return await bo(e,t)}catch{if(a)return as(e,t);throw new Error("Request failed")}if(a)try{return await as(e,t)}catch{if(s)return bo(e,t);throw new Error("Request failed")}if(s)return bo(e,t);throw new Error("No fetch implementation available")})();if(!i)return r;Fn.set(e,r);try{return await r}finally{Fn.get(e)===r&&Fn.delete(e)}}async function fs(e=!1){if(!e){let r=Xe("nav",Je.nav);if(r)return r}let i=(await be("https://api.bilibili.com/x/web-interface/nav"))?.data||{},o={isLogin:!!i.isLogin,mid:i.mid||0,uname:i.uname||"",face:lt(i.face,"@96w_96h_1c.webp"),money:Number(i.money??0),bcoin:Number(i.wallet?.bcoin_balance??0),isSenior:Number(i.is_senior_member)===1,level:Number(i.level_info?.current_level??0),currentExp:Number(i.level_info?.current_exp??0),nextExp:i.level_info?.next_exp==="--"?0:Number(i.level_info?.next_exp??0),isVip:Number(i.vipStatus)===1,vipLabel:i.vip?.label?.text||(Number(i.vipStatus)===1?"\u5927\u4F1A\u5458":"")};return us(o).catch(()=>{}),Qe("nav",o)}async function hs(e=!1){let t="stat";if(!e){let o=Xe(t,Je.stat);if(o)return o}let i=(await be("https://api.bilibili.com/x/web-interface/nav/stat"))?.data||{};return Qe(t,{following:Number(i.following??0),follower:Number(i.follower??0),dynamicCount:Number(i.dynamic_count??0)})}async function _o(e=!1,t=0){let n="unread";if(!e){let M=Xe(n,Je.unread);if(M)return M}let i=t||vt(),o=await ds(i),r=o?`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all/update?type=all&update_baseline=${encodeURIComponent(o)}`:"https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=all",[s,a,d]=await Promise.allSettled([be("https://api.bilibili.com/x/msgfeed/unread"),be("https://api.vc.bilibili.com/session_svr/v1/session_svr/single_unread?build=0&mobi_app=web"),be(r)]),m=s.status==="fulfilled"?s.value?.data||{}:{},f=a.status==="fulfilled"?a.value?.data||{}:{},c=d.status==="fulfilled"?d.value?.data||{}:{},w=0;if(o)w=Number(c.update_num??0);else if(i){let M=c.update_baseline||c.items?.[0]?.id_str||"";M&&Hn(i,M).catch(()=>{})}let V=Number(m.reply??0),T=Number(m.at??0),x=Number(m.like??0),U=Number(m.sys_msg??0),S=Number(f.follow_unread??0)+Number(f.unfollow_unread??0),B=V+T+x+U+S;return Qe(n,{reply:V,at:T,like:x,sys:U,dm:S,messagesTotal:B,dynamicsTotal:w})}async function wo(e,t=""){let n=e||vt();if(n){if(Bn("unread"),t){await Hn(n,t);return}try{let i=await be("https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=all"),o=i?.data?.update_baseline||i?.data?.items?.[0]?.id_str||"";o&&await Hn(n,o)}catch{}}}async function xo(){let e="searchDefault",t=Xe(e,Je.searchDefault);if(t)return t;try{let i=(await be("https://api.bilibili.com/x/web-interface/wbi/search/default"))?.data||{};return Qe(e,{showName:i.show_name||"\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",keyword:i.name||"",url:i.url||""})}catch{return{showName:"\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",keyword:"",url:""}}}async function ps(e=!1){let t="hotSearch";if(!e){let o=Xe(t,Je.hotSearch);if(o)return o}let n=[];try{n=(await be("https://api.bilibili.com/x/web-interface/wbi/search/square?limit=10"))?.data?.trending?.list||[]}catch{n=(await be("https://s.search.bilibili.com/main/hotword"))?.list||[]}let i=n.slice(0,10).map((o,r)=>({rank:r+1,keyword:o.keyword||o.show_name||"",showName:o.show_name||o.keyword||"",icon:lt(o.icon||""),isHot:!!(o.icon&&/hot|new|live/i.test(o.icon))||r<3}));return Qe(t,i)}async function ms(e){let t=(e||"").trim();if(!t)return[];let n=`https://s.search.bilibili.com/main/suggest?term=${encodeURIComponent(t)}&main_ver=v1&highlight=`,o=(await be(n))?.result?.tag;return Array.isArray(o)?o.slice(0,10).map(r=>({value:String(r.value||"").trim()})).filter(r=>r.value):[]}async function $n(){if(typeof chrome<"u"&&chrome.storage?.local){let e=await new Promise(t=>{chrome.storage.local.get({[gt]:[]},t)});return Array.isArray(e?.[gt])?e[gt]:[]}return[]}async function Eo(e){let t=(e||"").trim();if(!t)return $n();let n=await $n(),i=[t,...n.filter(o=>o!==t)].slice(0,hc);return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(o=>chrome.storage.local.set({[gt]:i},o)),i}async function bs(e){let n=(await $n()).filter(i=>i!==e);return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(i=>chrome.storage.local.set({[gt]:n},i)),n}async function gs(){return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(e=>chrome.storage.local.set({[gt]:[]},e)),[]}async function vs(e="video",t=!1){let n=`dynamics:${e}`;if(!t){let a=Xe(n,Je.dynamics);if(a)return a}let i=await be(`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=${encodeURIComponent(e)}`),o=i?.data?.update_baseline||i?.data?.items?.[0]?.id_str||"",s=(i?.data?.items||[]).map(a=>{let d=a.modules?.module_author||{},m=a.modules?.module_dynamic||{},f=m.major||{},c=f.archive,w=f.opus,V=f.article,T=m.desc?.text||w?.summary?.text||"";if(c)return{id:a.id_str||c.bvid,kind:"video",bvid:c.bvid||"",aid:c.aid||"",title:c.title||T||"\u65E0\u6807\u9898\u89C6\u9891",cover:lt(c.cover,"@320w_200h_1c.webp"),duration:c.duration_text||"",url:c.jump_url?c.jump_url.startsWith("//")?"https:"+c.jump_url:c.jump_url:`https://www.bilibili.com/video/${c.bvid}`,authorName:d.name||"",authorFace:lt(d.face,"@64w_64h_1c.webp"),pubTime:d.pub_time||""};if(w||V||T){let x=w?.pics?.[0]?.url||V?.covers?.[0]||"",U=w?.jump_url||V?.jump_url||`https://t.bilibili.com/${a.id_str}`;return{id:a.id_str||String(Math.random()),kind:"post",bvid:"",aid:"",title:w?.title||V?.title||T.slice(0,60)||"\u52A8\u6001\u66F4\u65B0",cover:lt(x,"@320w_200h_1c.webp"),duration:V?"\u4E13\u680F":"\u52A8\u6001",url:U.startsWith("//")?"https:"+U:U,authorName:d.name||"",authorFace:lt(d.face,"@64w_64h_1c.webp"),pubTime:d.pub_time||""}}return null}).filter(Boolean).slice(0,20);return Qe(n,{items:s,baseline:o})}async function ys(e,t=!1){if(!e)return[];let n=`favorites:folders:${e}`;if(!t){let r=Xe(n,Je.favorites);if(r)return r}let o=((await be(`https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=${encodeURIComponent(e)}`))?.data?.list||[]).map(r=>({id:r.id,title:r.title||"\u9ED8\u8BA4\u6536\u85CF\u5939",count:Number(r.media_count??0)}));return Qe(n,o)}async function _s(e,t=!1){if(!e)return[];let n=`favorites:items:${e}`;if(!t){let r=Xe(n,Je.favorites);if(r)return r}let o=((await be(`https://api.bilibili.com/x/v3/fav/resource/list?media_id=${encodeURIComponent(e)}&pn=1&ps=20&platform=web`))?.data?.medias||[]).map(r=>({id:r.id,bvid:r.bvid||"",title:r.title||"",cover:lt(r.cover,"@320w_200h_1c.webp"),duration:on(r.duration),authorName:r.upper?.name||"",url:r.bvid?`https://www.bilibili.com/video/${r.bvid}`:`https://www.bilibili.com/video/av${r.id}`}));return Qe(n,o)}async function ws(e=!1){let t="watchlater";if(!e){let o=Xe(t,Je.watchlater);if(o)return o}let i=((await be("https://api.bilibili.com/x/v2/history/toview/web"))?.data?.list||[]).slice(0,24).map(o=>({aid:o.aid,bvid:o.bvid||"",title:o.title||"",cover:lt(o.pic,"@320w_200h_1c.webp"),duration:on(o.duration),progressPercent:Os(o.progress,o.duration),authorName:o.owner?.name||"",url:o.bvid?`https://www.bilibili.com/list/watchlater?bvid=${o.bvid}`:`https://www.bilibili.com/list/watchlater?oid=${o.aid}`}));return Qe(t,i)}async function xs(e){let t=yo();if(!t||!e)return!1;let n=new URLSearchParams({bvid:e,csrf:t}).toString();return(await be("https://api.bilibili.com/x/v2/history/toview/add",{method:"POST",body:n,contentType:"application/x-www-form-urlencoded"}))?.code===0?(Bn("watchlater"),!0):!1}async function Es(e){let t=yo();if(!t||!e)return!1;let n=new URLSearchParams({aid:String(e),csrf:t}).toString();return(await be("https://api.bilibili.com/x/v2/history/toview/del",{method:"POST",body:n,contentType:"application/x-www-form-urlencoded"}))?.code===0?(Bn("watchlater"),!0):!1}async function Ns(e=!1){let t="history";if(!e){let o=Xe(t,Je.history);if(o)return o}let i=((await be("https://api.bilibili.com/x/web-interface/history/cursor?ps=30&type=all"))?.data?.list||[]).map(o=>{let r=o.history||{},s=o.uri||"";s||(r.bvid?s=`https://www.bilibili.com/video/${r.bvid}`:r.business==="pgc"&&r.epid?s=`https://www.bilibili.com/bangumi/play/ep${r.epid}`:r.business==="live"&&r.oid?s=`https://live.bilibili.com/${r.oid}`:r.business==="article"&&r.oid?s=`https://www.bilibili.com/read/cv${r.oid}`:s="https://www.bilibili.com/account/history");let a=o.cover||o.covers?.[0]||"";return{id:`${r.business||"v"}-${r.oid||r.bvid||o.view_at}`,bvid:r.bvid||"",title:o.title||"",cover:lt(a,"@320w_200h_1c.webp"),authorName:o.author_name||"",badge:o.badge||"",duration:on(o.duration),progressText:gc(o.progress,o.duration),progressPercent:Os(o.progress,o.duration),viewTime:vc(o.view_at),url:s}});return Qe(t,i)}async function ks(e=!1){let t="live";if(!e){let o=Xe(t,Je.live);if(o)return o}let i=((await be("https://api.live.bilibili.com/xlive/web-ucenter/user/following?page=1&page_size=24&ignoreRecord=1&hit_ab=true"))?.data?.list||[]).filter(o=>Number(o.live_status)===1).slice(0,12).map(o=>({roomid:o.roomid,uname:o.uname||"",title:o.title||"",face:lt(o.face,"@96w_96h_1c.webp"),area:o.area_name_v2||"",url:`https://live.bilibili.com/${o.roomid}`}));return Qe(t,i)}async function Cs(){let e=yo();if(!e)return!1;let t=new URLSearchParams({biliCSRF:e}).toString();return(await be("https://passport.bilibili.com/login/exit/v2",{method:"POST",body:t,contentType:"application/x-www-form-urlencoded"}))?.code===0?(us(null).catch(()=>{}),!0):!1}function on(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=Math.floor(t/3600),i=Math.floor(t%3600/60),o=Math.floor(t%60),r=s=>String(s).padStart(2,"0");return n>0?`${n}:${r(i)}:${r(o)}`:`${r(i)}:${r(o)}`}function Os(e,t){let n=Number(e),i=Number(t);return n===-1?100:!Number.isFinite(n)||!Number.isFinite(i)||i<=0||n<=0?0:Math.min(100,Math.max(4,Math.round(n/i*100)))}function gc(e,t){let n=Number(e);return n===-1?"\u5DF2\u770B\u5B8C":!Number.isFinite(n)||n<=0?"":Number(t)>0?`${on(n)} / ${on(t)}`:on(n)}function vc(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t*1e3),i=new Date,o=a=>String(a).padStart(2,"0"),r=`${o(n.getHours())}:${o(n.getMinutes())}`;if(n.toDateString()===i.toDateString())return`\u4ECA\u5929 ${r}`;let s=new Date(i);return s.setDate(i.getDate()-1),n.toDateString()===s.toDateString()?`\u6628\u5929 ${r}`:`${n.getMonth()+1}-${n.getDate()} ${r}`}var yc=["placeholder"],_c={type:"submit",class:"bh-search-btn","aria-label":"\u641C\u7D22"},wc={key:0,class:"bh-suggest-list"},xc=["onClick"],Ec={key:0,class:"bh-search-section"},Nc={class:"bh-section-head"},kc={class:"bh-history-tags"},Cc=["onClick"],Oc={class:"bh-history-label"},Sc=["aria-label","onClick"],Dc={class:"bh-search-section"},Vc={key:0,class:"bh-state-box"},Tc={key:1,class:"bh-trending-grid"},Ac=["onClick"],Mc={class:"bh-trending-text"},Rc={key:2,class:"bh-state-box"},Ss={__name:"SearchBar",props:{openInNewTab:{type:Boolean,default:!1},isVideoPage:{type:Boolean,default:!1}},setup(e){let t=e,n=K(null),i=K(null),o=K(null),r=K(""),s=K(""),a=K(!1),d=K(!1),m=K("\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B"),f=K(""),c=K(""),w=K([]),V=K([]),T=K([]),x=K(-1),U=K(!1),S=_i(),B=null,M=0,ye=!1;function J(R){if(!R||typeof R!="string")return"";let N=R.trim();N.startsWith("//")&&(N="https:"+N);try{let P=new URL(N);if((P.protocol==="https:"||P.protocol==="http:")&&(P.hostname==="bilibili.com"||P.hostname.endsWith(".bilibili.com")))return P.href}catch{return""}return""}function de(){if(location.hostname==="search.bilibili.com"){let N=new URLSearchParams(location.search).get("keyword");N&&(r.value=N,s.value=N)}}let Ae=!1;function we(R,N){if(N!=="local"||!R[gt])return;Ae=!0;let P=R[gt].newValue;w.value=Array.isArray(P)?P:[]}async function F(){if(ye)return;ye=!0,U.value=!0,chrome.storage.onChanged.addListener(we),$n().then(P=>{Ae||(w.value=P)}).catch(()=>{});let[R,N]=await Promise.allSettled([ps(),xo()]);R.status==="fulfilled"&&(V.value=R.value),N.status==="fulfilled"&&N.value&&(m.value=N.value.showName||m.value,f.value=N.value.keyword||"",c.value=J(N.value.url)),U.value=!1}function X(){Jt(()=>{o.value&&yi(o.value)})}function te(){a.value||(a.value=!0,document.addEventListener("pointerdown",St,!0),X()),F()}function A(){a.value||(te(),Ve(0))}function ne(){clearTimeout(B),M+=1,T.value=[],x.value=-1}function le(){a.value&&(a.value=!1,document.removeEventListener("pointerdown",St,!0)),ne()}function xe(R){R.isComposing||(a.value||te(),Ve(180))}function Ve(R){ne(),s.value=r.value;let N=s.value.trim();if(!N){X();return}let P=M;B=setTimeout(async()=>{try{let ke=await ms(N);M===P&&s.value.trim()===N&&(T.value=ke,ke.length&&X())}catch{M===P&&(T.value=[])}},R)}function ct(R,N){let P=(N||"").trim();if(!P)return[{text:R,match:!1}];let ke=R.toLowerCase(),u=P.toLowerCase(),l=ke.indexOf(u);return l<0?[{text:R,match:!1}]:[...l>0?[{text:R.slice(0,l),match:!1}]:[],{text:R.slice(l,l+P.length),match:!0},...l+P.length<R.length?[{text:R.slice(l+P.length),match:!1}]:[]]}function Ie(R){t.isVideoPage||t.openInNewTab?window.open(R,"_blank","noopener"):location.href=R}async function Ee(R){let N=(R??r.value).trim();if(!N){if(c.value){le(),Ie(c.value);return}let P=f.value.trim();if(!P)return;r.value=P,s.value=P,await Eo(P),le(),Ie(`https://search.bilibili.com/all?keyword=${encodeURIComponent(P)}`);return}r.value=N,s.value=N,await Eo(N),le(),Ie(`https://search.bilibili.com/all?keyword=${encodeURIComponent(N)}`)}function $t(){r.value="",s.value="",ne(),i.value?.focus(),A(),X()}async function Ot(R){await bs(R)}async function ut(){await gs()}function Ne(R){return d.value||R.isComposing||R.keyCode===229}function Bt(R){if(S.onKeydown(R),!Ne(R)){if(R.key==="Escape"){R.preventDefault(),le(),i.value?.blur();return}if(R.key==="Enter"){if(R.preventDefault(),R.repeat)return;x.value>=0&&T.value[x.value]?Ee(T.value[x.value].value):Ee();return}if(T.value.length){if(R.key==="ArrowDown"){R.preventDefault();let N=x.value<0?0:Math.min(T.value.length-1,x.value+1);x.value=N,r.value=T.value[N].value}else if(R.key==="ArrowUp")if(R.preventDefault(),x.value<=0)x.value=-1,r.value=s.value;else{let N=x.value-1;x.value=N,r.value=T.value[N].value}}}}function zt(R){S.onBlur();let N=R.relatedTarget;(!N||!n.value?.contains(N))&&le()}function St(R){if(!a.value)return;let N=R.composedPath?.()||[];n.value&&!N.includes(n.value)&&le()}let Ue=pe(()=>s.value.trim().length>0),je=pe(()=>Ue.value&&T.value.length>0),yt=pe(()=>a.value&&(!Ue.value||T.value.length>0));return Qt(()=>{de();let R=()=>{xo().then(N=>{N?.showName&&(m.value=N.showName),N?.keyword&&(f.value=N.keyword),N?.url&&(c.value=J(N.url))}).catch(()=>{})};typeof requestIdleCallback=="function"?requestIdleCallback(R):setTimeout(R,300)}),An(()=>{ye&&chrome.runtime?.id&&chrome.storage.onChanged.removeListener(we),ne(),S.onBlur(),document.removeEventListener("pointerdown",St,!0)}),(R,N)=>(g(),v("div",{ref_key:"rootRef",ref:n,class:"bh-search-wrap",onFocusout:zt},[h("form",{class:ue(["bh-search-box",{"is-focused":a.value}]),role:"search",onSubmit:N[6]||(N[6]=Ye(P=>Ee(),["prevent"]))},[hi(h("input",{ref_key:"inputRef",ref:i,"onUpdate:modelValue":N[0]||(N[0]=P=>r.value=P),class:"bh-search-input",type:"text",inputmode:"search",enterkeyhint:"search",accesskey:"s",maxlength:"100",autocomplete:"off",placeholder:m.value,"aria-label":"\u641C\u7D22 B \u7AD9\u5185\u5BB9",onFocus:A,onClick:A,onInput:xe,onCompositionstart:N[1]||(N[1]=P=>d.value=!0),onCompositionend:N[2]||(N[2]=P=>d.value=!1),onKeydown:Bt,onKeypress:N[3]||(N[3]=(...P)=>oe(S).onKeypress&&oe(S).onKeypress(...P)),onKeyup:N[4]||(N[4]=(...P)=>oe(S).onKeyup&&oe(S).onKeyup(...P))},null,40,yc),[[vi,r.value]]),r.value?(g(),v("button",{key:0,type:"button",class:"bh-search-clear","aria-label":"\u6E05\u7A7A\u641C\u7D22\u8BCD",onMousedown:N[5]||(N[5]=Ye(()=>{},["prevent"])),onClick:$t},[$(Q,{name:"close",size:14})],32)):W("v-if",!0),h("button",_c,[$(Q,{name:"search",size:16})])],34),$(Ln,{css:!1,onLeave:oe(In)},{default:Xt(()=>[yt.value?(g(),v("div",{key:0,ref_key:"panelRef",ref:o,class:"bh-search-panel"},[je.value?(g(),v("div",wc,[(g(!0),v(q,null,he(T.value,(P,ke)=>(g(),v("button",{key:P.value,type:"button",class:ue(["bh-suggest-item",{"is-active":ke===x.value}]),onMousedown:N[7]||(N[7]=Ye(()=>{},["prevent"])),onClick:u=>Ee(P.value)},[$(Q,{name:"search",size:14}),h("span",null,[(g(!0),v(q,null,he(ct(P.value,s.value),(u,l)=>(g(),v("span",{key:l,class:ue({"bh-suggest-hl":u.match})},I(u.text),3))),128))])],42,xc))),128))])):(g(),v(q,{key:1},[w.value.length?(g(),v("div",Ec,[h("div",Nc,[N[12]||(N[12]=h("span",{class:"bh-section-title"},"\u641C\u7D22\u5386\u53F2",-1)),h("button",{type:"button",class:"bh-text-btn",onMousedown:N[8]||(N[8]=Ye(()=>{},["prevent"])),onClick:ut},"\u6E05\u7A7A",32)]),h("div",kc,[(g(!0),v(q,null,he(w.value,P=>(g(),v("span",{key:P,class:"bh-history-tag"},[h("button",{type:"button",class:"bh-history-btn",onMousedown:N[9]||(N[9]=Ye(()=>{},["prevent"])),onClick:ke=>Ee(P)},[h("span",Oc,I(P),1)],40,Cc),h("button",{type:"button",class:"bh-history-del","aria-label":`\u5220\u9664\u641C\u7D22\u5386\u53F2 ${P}`,onMousedown:N[10]||(N[10]=Ye(()=>{},["prevent"])),onClick:ke=>Ot(P)}," \xD7 ",40,Sc)]))),128))])])):W("v-if",!0),h("div",Dc,[N[13]||(N[13]=h("div",{class:"bh-section-head"},[h("span",{class:"bh-section-title"},"bilibili \u70ED\u641C")],-1)),U.value&&!V.value.length?(g(),v("div",Vc,"\u6B63\u5728\u52A0\u8F7D\u70ED\u641C...")):V.value.length?(g(),v("div",Tc,[(g(!0),v(q,null,he(V.value,P=>(g(),v("button",{key:P.keyword+P.rank,type:"button",class:"bh-trending-item",onMousedown:N[11]||(N[11]=Ye(()=>{},["prevent"])),onClick:ke=>Ee(P.keyword)},[h("span",{class:ue(["bh-rank",{"is-top":P.rank<=3}])},I(P.rank),3),h("span",Mc,I(P.showName),1)],40,Ac))),128))])):(g(),v("div",Rc,"\u6682\u65E0\u70ED\u641C\u6570\u636E"))])],64))],512)):W("v-if",!0)]),_:1},8,["onLeave"])],544))}};var zn={logo:{label:"\u9996\u9875",href:"https://www.bilibili.com/",hasPanel:!1},categories:{label:"\u5206\u533A",href:"https://www.bilibili.com/",hasPanel:!0},bangumi:{label:"\u756A\u5267",href:"https://www.bilibili.com/anime/",hasPanel:!1},live:{label:"\u76F4\u64AD",href:"https://live.bilibili.com/",hasPanel:!0},ranking:{label:"\u6392\u884C\u699C",href:"https://www.bilibili.com/v/popular/rank/all",hasPanel:!1},game:{label:"\u6E38\u620F\u4E2D\u5FC3",href:"https://game.bilibili.com/platform",hasPanel:!1},mall:{label:"\u4F1A\u5458\u8D2D",href:"https://show.bilibili.com/platform/home.html",hasPanel:!1},manga:{label:"\u6F2B\u753B",href:"https://manga.bilibili.com/",hasPanel:!1},download:{label:"\u4E0B\u8F7D\u5BA2\u6237\u7AEF",href:"https://app.bilibili.com/",hasPanel:!1}},rn={userInfo:{label:"\u767B\u5F55",href:"https://space.bilibili.com/",hasPanel:!0},vip:{label:"\u5927\u4F1A\u5458",href:"https://account.bilibili.com/big",hasPanel:!1},messages:{label:"\u6D88\u606F",href:"https://message.bilibili.com/",hasPanel:!0},dynamics:{label:"\u52A8\u6001",href:"https://t.bilibili.com/",hasPanel:!0},favorites:{label:"\u6536\u85CF",href:"https://space.bilibili.com/",hasPanel:!0},watchlater:{label:"\u7A0D\u540E\u518D\u770B",href:"https://www.bilibili.com/list/watchlater",hasPanel:!0},history:{label:"\u5386\u53F2",href:"https://www.bilibili.com/account/history",hasPanel:!0},upload:{label:"\u6295\u7A3F",href:"https://member.bilibili.com/platform/upload/video/frame",hasPanel:!0}},Ds=[{name:"\u756A\u5267",href:"https://www.bilibili.com/anime/",icon:"header-icon-anime"},{name:"\u56FD\u521B",href:"https://www.bilibili.com/guochuang/",icon:"header-icon-guochuang"},{name:"\u7535\u5F71",href:"https://www.bilibili.com/movie/",icon:"header-icon-movie"},{name:"\u7535\u89C6\u5267",href:"https://www.bilibili.com/tv/",icon:"header-icon-tv"},{name:"\u7EFC\u827A",href:"https://www.bilibili.com/variety/",icon:"header-icon-zongyi"},{name:"\u7EAA\u5F55\u7247",href:"https://www.bilibili.com/documentary/",icon:"header-icon-documentary"},{name:"\u52A8\u753B",href:"https://www.bilibili.com/v/douga/",icon:"header-icon-douga"},{name:"\u6E38\u620F",href:"https://www.bilibili.com/v/game/",icon:"header-icon-game"},{name:"\u9B3C\u755C",href:"https://www.bilibili.com/v/kichiku/",icon:"header-icon-kichiku"},{name:"\u97F3\u4E50",href:"https://www.bilibili.com/v/music/",icon:"header-icon-music"},{name:"\u821E\u8E48",href:"https://www.bilibili.com/v/dance/",icon:"header-icon-dance"},{name:"\u5F71\u89C6",href:"https://www.bilibili.com/v/cinephile/",icon:"header-icon-cinephile"},{name:"\u5A31\u4E50",href:"https://www.bilibili.com/v/ent/",icon:"header-icon-ent"},{name:"\u77E5\u8BC6",href:"https://www.bilibili.com/v/knowledge/",icon:"header-icon-knowledge"},{name:"\u79D1\u6280",href:"https://www.bilibili.com/v/tech/",icon:"header-icon-tech"},{name:"\u8D44\u8BAF",href:"https://www.bilibili.com/v/information/",icon:"header-icon-information"},{name:"\u7F8E\u98DF",href:"https://www.bilibili.com/v/food/",icon:"header-icon-food"},{name:"\u751F\u6D3B",href:"https://www.bilibili.com/v/life/",icon:"header-icon-life"},{name:"\u6C7D\u8F66",href:"https://www.bilibili.com/v/car/",icon:"header-icon-car"},{name:"\u65F6\u5C1A",href:"https://www.bilibili.com/v/fashion/",icon:"header-icon-fashion"},{name:"\u8FD0\u52A8",href:"https://www.bilibili.com/v/sports/",icon:"header-icon-sports"},{name:"\u52A8\u7269\u5708",href:"https://www.bilibili.com/v/animal/",icon:"header-icon-animal"}],Vs=[{name:"\u4E13\u680F",href:"https://www.bilibili.com/read/home",icon:"header-icon-read"},{name:"\u76F4\u64AD",href:"https://live.bilibili.com/",icon:"header-icon-live"},{name:"\u6D3B\u52A8",href:"https://www.bilibili.com/blackboard/x/act_list",icon:"header-icon-activit"},{name:"\u8BFE\u5802",href:"https://www.bilibili.com/cheese/",icon:"header-icon-mooc"},{name:"\u65B0\u6B4C\u70ED\u699C",href:"https://music.bilibili.com/pc/music-center/",icon:"header-icon-musicplus"},{name:"\u641E\u7B11",href:"https://www.bilibili.com/v/life/funny/",icon:"header-icon-gaoxiao"}],Ts=[{key:"reply",label:"\u56DE\u590D\u6211\u7684",href:"https://message.bilibili.com/#/reply"},{key:"at",label:"@ \u6211\u7684",href:"https://message.bilibili.com/#/at"},{key:"like",label:"\u6536\u5230\u7684\u8D5E",href:"https://message.bilibili.com/#/love"},{key:"sys",label:"\u7CFB\u7EDF\u6D88\u606F",href:"https://message.bilibili.com/#/system"},{key:"dm",label:"\u6211\u7684\u6D88\u606F",href:"https://message.bilibili.com/#/whisper"}],As=[{id:"article",label:"\u4E13\u680F\u6295\u7A3F",icon:"upload-article",href:"https://member.bilibili.com/platform/upload/text/apply"},{id:"audio",label:"\u97F3\u9891\u6295\u7A3F",icon:"upload-audio",href:"https://member.bilibili.com/platform/upload/audio/frame"},{id:"video",label:"\u89C6\u9891\u6295\u7A3F",icon:"upload-video",href:"https://member.bilibili.com/platform/upload/video/frame"},{id:"manage",label:"\u6295\u7A3F\u7BA1\u7406",icon:"upload-manage",href:"https://member.bilibili.com/platform/upload-manager/article"},{id:"creator",label:"\u521B\u4F5C\u9996\u9875",icon:"upload-creator",href:"https://member.bilibili.com/platform/home"}];var Pc={class:"bh-panel bh-user-panel"},Lc=["href","target"],Ic={class:"bh-user-badges"},Fc={key:0,class:"bh-vip-pill"},Hc={key:1,class:"bh-senior"},$c=["aria-label","width","viewBox"],Bc=["width","fill"],zc={fill:"white",transform:"translate(2 2)"},Uc=["d"],jc={key:0,d:"M28 0L24 5H27L26 9L31 3.5H28Z"},qc={key:0,class:"bh-exp-box"},Kc={class:"bh-exp-row"},Wc={class:"bh-exp-bar"},Gc={class:"bh-coins-row"},Zc={class:"bh-coins-val"},Yc={class:"bh-coins-val"},Jc={class:"bh-stats-grid"},Xc=["href","target"],Qc={class:"bh-stat-num"},eu=["href","target"],tu={class:"bh-stat-num"},nu=["href","target"],iu={class:"bh-stat-num"},ou=["href","target"],ru={class:"bh-user-links"},su=["target"],au=["target"],lu=["aria-expanded"],cu=["inert"],uu={class:"bh-user-options"},du=["href","target"],fu=["aria-expanded"],hu=["inert"],pu={class:"bh-user-options"},mu=["aria-pressed","onClick"],bu=["disabled"],gu={key:1,class:"bh-state-box"},Ms={__name:"UserCard",props:{user:{type:Object,required:!0},stat:{type:Object,default:null},target:{type:String,default:"_self"},theme:{type:String,default:"auto"},dark:Boolean},setup(e){let t=e,n=K(!1),i=K(""),o=["game","mall","manga","download"].map(T=>zn[T]),r={auto:"\u81EA\u52A8",light:"\u6D45\u8272",dark:"\u6DF1\u8272"};function s(T){chrome.storage.sync.set({theme:T}),i.value=""}let a=["M0 0H7V9H0ZM2 2V7H5V2Z","M1 0H5V7H7V9H0V7H3V2H1Z","M0 0H7V5H2V7H7V9H0V3H5V2H0Z","M0 0H7V9H0V7H5V5H2V3H5V2H0Z","M0 0H2V4H5V0H7V9H5V6H0Z","M0 0H7V2H2V3H7V9H0V7H5V5H0Z","M0 0H7V2H2V3H7V9H0ZM2 5V7H5V5Z"],d=["#c0c4cc","#c0c4cc","#95ddb2","#92d1e5","#ffb37c","#ff6c00","#ff0000"],m=pe(()=>t.user.isSenior&&t.user.level===6),f=pe(()=>Math.min(100,Math.max(0,Math.round(t.user.currentExp/t.user.nextExp*100)))),c=pe(()=>t.user?.mid?`https://space.bilibili.com/${t.user.mid}`:"https://space.bilibili.com/");function w(T){let x=Number(T??0);return Number.isFinite(x)?x>=1e4?(x/1e4).toFixed(1).replace(/\.0$/,"")+"\u4E07":String(x):"-"}async function V(){if(!n.value){n.value=!0;try{await Cs()&&location.reload()}finally{n.value=!1}}}return(T,x)=>(g(),v("div",Pc,[e.user.isLogin?(g(),v(q,{key:0},[h("div",{class:ue(["bh-user-head",{"has-face":e.user.face}])},[h("a",{class:"bh-user-name",href:c.value,target:e.target},I(e.user.uname),9,Lc),h("div",Ic,[e.user.isVip?(g(),v("span",Fc,I(e.user.vipLabel||"\u5927\u4F1A\u5458"),1)):W("v-if",!0),e.user.isSenior?(g(),v("span",Hc,"\u786C\u6838\u4F1A\u5458")):W("v-if",!0),(g(),v("svg",{class:"bh-level",role:"img","aria-label":"LV"+e.user.level,width:m.value?34:26,height:"13",viewBox:m.value?"0 0 34 13":"0 0 26 13"},[h("rect",{width:m.value?34:26,height:"13",rx:"1",fill:d[e.user.level]},null,8,Bc),h("g",zc,[x[2]||(x[2]=h("path",{d:"M0 0H2V7H6V9H0ZM7 0H9V5L10.5 6.5 12 5V0H14V6L11 9H10L7 6Z"},null,-1)),h("path",{transform:"translate(15 0)","fill-rule":"evenodd",d:a[e.user.level]},null,8,Uc),m.value?(g(),v("path",jc)):W("v-if",!0)])],8,$c))]),e.user.level<6&&e.user.nextExp>0?(g(),v("div",qc,[h("div",Kc,[h("span",null,"\u5F53\u524D\u6210\u957F "+I(e.user.currentExp),1),h("span",null,"\u4E0B\u4E00\u7EA7 "+I(e.user.nextExp),1)]),h("div",Wc,[h("div",{class:"bh-exp-fill",style:He({width:f.value+"%"})},null,4)])])):W("v-if",!0)],2),h("div",Gc,[h("span",null,[x[3]||(x[3]=at("\u786C\u5E01: ",-1)),h("strong",Zc,I(e.user.money),1)]),h("span",null,[x[4]||(x[4]=at("B\u5E01: ",-1)),h("strong",Yc,I(e.user.bcoin),1)])]),h("div",Jc,[h("a",{class:"bh-stat-item",href:`${c.value}/fans/follow`,target:e.target},[h("span",Qc,I(e.stat?w(e.stat.following):"-"),1),x[5]||(x[5]=h("span",{class:"bh-stat-label"},"\u5173\u6CE8",-1))],8,Xc),h("a",{class:"bh-stat-item",href:`${c.value}/fans/fans`,target:e.target},[h("span",tu,I(e.stat?w(e.stat.follower):"-"),1),x[6]||(x[6]=h("span",{class:"bh-stat-label"},"\u7C89\u4E1D",-1))],8,eu),h("a",{class:"bh-stat-item",href:`${c.value}/dynamic`,target:e.target},[h("span",iu,I(e.stat?w(e.stat.dynamicCount):"-"),1),x[7]||(x[7]=h("span",{class:"bh-stat-label"},"\u52A8\u6001",-1))],8,nu)]),h("a",{class:"bh-user-vip",href:oe(rn).vip.href,target:e.target},[$(Q,{name:"vip",size:20}),x[8]||(x[8]=at("\u5927\u4F1A\u5458\u4E2D\u5FC3",-1)),$(Q,{name:"chevron",size:15})],8,ou),h("div",ru,[h("a",{class:"bh-menu-row",href:"https://account.bilibili.com/account/home",target:e.target},[$(Q,{name:"profile",size:18}),x[9]||(x[9]=at("\u4E2A\u4EBA\u4E2D\u5FC3",-1)),$(Q,{name:"chevron",size:16})],8,su),h("a",{class:"bh-menu-row",href:"https://member.bilibili.com/platform/upload-manager/article",target:e.target},[$(Q,{name:"upload-manage",size:18}),x[10]||(x[10]=at("\u6295\u7A3F\u7BA1\u7406",-1)),$(Q,{name:"chevron",size:16})],8,au),h("button",{type:"button",class:"bh-menu-row","aria-expanded":i.value==="services",onClick:x[0]||(x[0]=U=>i.value=i.value==="services"?"":"services")},[$(Q,{name:"services",size:18}),x[11]||(x[11]=at("\u63A8\u8350\u670D\u52A1",-1)),$(Q,{name:"chevron",size:16})],8,lu),h("div",{class:"bh-user-drawer",inert:i.value==="services"?null:!0},[h("div",uu,[(g(!0),v(q,null,he(oe(o),U=>(g(),v("a",{key:U.href,href:U.href,target:e.target},I(U.label),9,du))),128))])],8,cu),x[12]||(x[12]=h("div",{class:"bh-user-divider"},null,-1)),h("button",{type:"button",class:"bh-menu-row","aria-expanded":i.value==="theme",title:"\u8BBE\u7F6E BewlyHeader \u9876\u680F\u4E3B\u9898",onClick:x[1]||(x[1]=U=>i.value=i.value==="theme"?"":"theme")},[$(Q,{name:"moon",size:18}),at("\u4E3B\u9898: "+I(e.dark?"\u6DF1\u8272":"\u6D45\u8272"),1),$(Q,{name:"chevron",size:16})],8,fu),h("div",{class:"bh-user-drawer",inert:i.value==="theme"?null:!0},[h("div",pu,[(g(),v(q,null,he(r,(U,S)=>h("button",{key:S,type:"button","aria-pressed":e.theme===S,onClick:B=>s(S)},I(U),9,mu)),64))])],8,hu),x[13]||(x[13]=h("div",{class:"bh-user-divider"},null,-1)),h("button",{type:"button",class:"bh-menu-row is-danger",disabled:n.value,onClick:V},[$(Q,{name:"logout",size:18}),at(I(n.value?"\u6B63\u5728\u9000\u51FA...":"\u9000\u51FA\u767B\u5F55"),1)],8,bu)])],64)):(g(),v("div",gu,[...x[14]||(x[14]=[h("div",{style:{"font-weight":"600",color:"var(--bh-text-1)","font-size":"14px"}},"\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4F53\u9A8C",-1),h("div",null,"\u540C\u6B65\u5173\u6CE8\u52A8\u6001\u3001\u6536\u85CF\u5939\u3001\u7A0D\u540E\u518D\u770B\u4E0E\u5386\u53F2\u8FDB\u5EA6",-1),h("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]))}};var vu={"aria-hidden":"true",style:{position:"absolute",width:"0",height:"0",overflow:"hidden"}},Rs=Object.assign({name:"CategoryIconsSprite"},{__name:"CategoryIconsSprite",setup(e){return(t,n)=>(g(),v("svg",vu,[...n[0]||(n[0]=[Mn('<symbol id="header-icon-live" viewBox="0 0 1024 1024"><path d="M392.448 275.911a92.416 92.416 0 1 1-184.832 0 92.416 92.416 0 0 1 184.832 0" fill="#23ADE5"></path><path d="m826.624 464.583-63.744 36.864v-48.64a72.206 72.206 0 0 0-71.68-71.936H190.72a72.192 72.192 0 0 0-71.936 71.936v295.424a71.936 71.936 0 0 0 71.936 71.936H691.2a71.936 71.936 0 0 0 71.936-71.936v-23.808l63.488 37.888a51.2 51.2 0 0 0 76.8-44.544V508.871a51.2 51.2 0 0 0-76.8-44.288m-253.696-95.232c79.46.142 143.986-64.156 144.128-143.616.142-79.46-64.156-143.986-143.616-144.128-79.26-.142-143.701 63.858-144.128 143.104-.427 79.46 63.644 144.213 143.104 144.64h.512" fill="#48CFE5"></path><path d="m425.216 512.967 124.16 71.936a25.6 25.6 0 0 1 0 42.496l-124.16 71.68a25.6 25.6 0 0 1-37.12-21.248v-143.36a25.6 25.6 0 0 1 37.12-21.504" fill="#FDDE80"></path></symbol><symbol id="header-icon-anime" viewBox="0 0 1024 1024"><path d="m588.8 359.68-12.032-7.424L727.04 145.664a30.976 30.976 0 0 0-51.2-36.352l-153.6 210.176L281.6 170.24a30.976 30.976 0 1 0-33.024 52.736L486.4 369.92l-22.784 31.488a30.976 30.976 0 1 0 51.2 36.352l25.6-35.072 16.128 9.728A30.976 30.976 0 1 0 588.8 359.68zM710.4 850.688a53.248 53.248 0 1 0 106.496 0 53.248 53.248 0 1 0-106.496 0ZM261.12 797.44a53.248 53.248 0 1 0 53.504 53.248 53.248 53.248 0 0 0-53.504-53.248z" fill="#FB813A"></path><path d="M234.24 314.368h556.288q92.928 0 92.928 92.928V768q0 92.928-92.928 92.928H234.24q-92.928 0-92.928-92.928V407.296q0-92.928 92.928-92.928Z" fill="#FDDE80"></path><path d="M392.192 575.232a128.256 128.256 0 1 0 256.512 0 128.256 128.256 0 1 0-256.512 0Z" fill="#FFF"></path><path d="M476.928 546.56c0-26.88 19.2-37.632 42.24-25.6l49.664 28.672a25.6 25.6 0 0 1 0 48.64l-49.664 28.672c-23.04 13.568-42.24 2.56-42.24-24.32z" fill="#FB813A"></path></symbol><symbol id="header-icon-movie" viewBox="0 0 1024 1024"><path d="M954.624 452.864H919.04v-168.96a37.376 37.376 0 0 0-25.6-36.608 36.608 36.608 0 0 0-46.592 34.304v170.24H199.936V282.88a37.632 37.632 0 0 0-25.6-36.608A36.352 36.352 0 0 0 128 281.6v170.24H92.16a15.616 15.616 0 0 0-15.36 15.872V550.4a15.36 15.36 0 0 0 15.36 15.616h26.88v85.248a135.68 135.68 0 0 0 134.4 136.192h114.432a135.68 135.68 0 0 0 134.4-136.192v-20.992a7.936 7.936 0 0 1 7.68-7.936h25.6a7.68 7.68 0 0 1 7.68 7.936v20.992a135.936 135.936 0 0 0 134.4 136.192H793.6A135.68 135.68 0 0 0 928 651.264v-85.248h25.6a15.36 15.36 0 0 0 15.36-15.616v-81.664a15.616 15.616 0 0 0-15.36-15.872" fill="#E5E6E6"></path><path d="M361.216 727.552h-102.4A87.296 87.296 0 0 1 172.8 640v-79.872a61.184 61.184 0 0 1 60.416-61.44h153.6a61.184 61.184 0 0 1 60.416 61.44V640a87.296 87.296 0 0 1-86.528 87.552" fill="#FF5C7A"></path><path d="M685.568 727.552h102.4A87.296 87.296 0 0 0 873.984 640v-79.872a61.184 61.184 0 0 0-60.416-61.44h-153.6a61.184 61.184 0 0 0-60.416 61.44V640a87.296 87.296 0 0 0 86.528 87.552" fill="#2CBAE5"></path></symbol><symbol id="header-icon-guochuang" viewBox="0 0 1024 1024"><path d="M873.472 321.792c-46.08-46.592-102.4-73.472-161.536-40.192a177.152 177.152 0 0 0-51.2-161.536s-83.456 107.52-15.104 219.648c-12.288 13.568-24.32 27.136-36.352 39.424-26.88 27.136 14.592 69.12 41.216 41.984l68.608-69.632c40.704-40.96 76.8-23.808 112.896 12.288 26.624 26.88 68.096-15.104 41.472-41.984z" fill="#58D598"></path><path d="M705.024 344.576a189.696 189.696 0 0 0-270.848 0 195.072 195.072 0 0 0-41.216 62.464 249.088 249.088 0 0 0-177.664 74.496 256 256 0 0 0 0 359.68 248.576 248.576 0 0 0 354.816 0 256 256 0 0 0 73.472-179.2 190.976 190.976 0 0 0 61.44-41.728 195.84 195.84 0 0 0 0-275.712z" fill="#FF5C7A"></path><path d="M514.304 808.704a187.136 187.136 0 0 1-267.264-5.12 193.536 193.536 0 0 1 5.12-271.104s-45.056 120.832 43.776 214.272a210.176 210.176 0 0 0 218.368 61.952" fill="#F14767"></path></symbol><symbol id="header-icon-tv" viewBox="0 0 1024 1024"><path d="M271.616 247.808a212.224 212.224 0 0 0-49.664 172.8l25.6 126.72c56.832 21.76 60.16 87.552 67.328 149.248a1167.872 1167.872 0 0 1 190.208-14.08 1247.488 1247.488 0 0 1 196.096 14.08c7.68-61.696 4.352-126.72 59.904-148.736l25.6-128a211.712 211.712 0 0 0-49.92-172.288 218.624 218.624 0 0 0-165.12-74.752H436.736a218.624 218.624 0 0 0-165.12 74.752" fill="#FFB161"></path><path d="m505.088 412.672-34.816-34.56a19.456 19.456 0 0 0-27.392 27.392l25.6 25.6-25.6 25.6a19.456 19.456 0 0 0 27.392 27.392l34.816-34.56 35.072 34.56a18.688 18.688 0 0 0 13.568 5.632 19.456 19.456 0 0 0 13.824-33.024l-25.6-25.6 25.6-25.6a19.456 19.456 0 0 0-13.824-33.024 18.688 18.688 0 0 0-13.568 5.632z" fill="#FFE494"></path><path d="M822.016 482.56a130.816 130.816 0 0 0-133.888 128v68.864L320 680.96v-69.376a130.304 130.304 0 0 0-120.32-128h-13.568A81.92 81.92 0 0 0 102.4 563.2a76.8 76.8 0 0 0 0 13.312 79.104 79.104 0 0 0 38.912 54.784l8.96 4.352h2.304a25.6 25.6 0 0 1 15.36 22.016v63.744a112.384 112.384 0 0 0 80.896 105.472 51.2 51.2 0 0 0 98.816 5.888h313.088a51.2 51.2 0 0 0 98.816-5.888 112.384 112.384 0 0 0 79.104-105.472v-70.656a25.6 25.6 0 0 1 8.192-11.52h1.536l4.608-2.816a80.384 80.384 0 0 0 51.2-61.44v-12.032a81.92 81.92 0 0 0-83.712-79.616" fill="#FB952C"></path></symbol><symbol id="header-icon-zongyi" viewBox="0 0 1024 1024"><path d="M25.115 625.015c127-67.634 201.653-43.033 188.69 73.103l-.724 5.894c-13.961 104.648 52.674 162.367 81.945 128.3l1.698-2.123a24.976 24.976 0 1 1 40.211 29.646c-28.747 39.012-82.12 39.936-122.33 6.444-39.312-32.768-59.442-90.661-51.95-161.018l1.449-12.088.8-7.992c3.695-46.13-12.14-59.967-61.416-41.76l-8.517 3.347-9.166 3.922-9.79 4.495-10.49 5.145-11.114 5.695-5.844 3.072a24.976 24.976 0 1 1-23.477-44.082z" fill="#EC0000"></path><path d="m419.355 437.872 237.268 148.256-217.887 254.8a79.922 79.922 0 0 1-103.1 15.835l-18.806-11.738a79.922 79.922 0 0 1-30.97-99.628l133.52-307.525z" fill="#FF5C00"></path><path d="M385.488 416.718 690.49 607.282l-92.335 72.38c-29.621 20.454-77.899 9.74-144.859-32.094-66.984-41.86-97.78-80.572-92.384-116.137l24.576-114.713z" fill="#EC0000"></path><path d="M432.167 681.484a26.524 26.524 0 0 1 6.569 39.187l-19.107 23.577a22.828 22.828 0 0 1-38.412-23.976l12.862-27.499a26.524 26.524 0 0 1 38.088-11.289z" fill="#FFD3A5"></path><path d="M391.831 255.75c-76.025 121.631-39.036 281.9 82.62 357.9 121.656 76.026 281.924 39.038 357.925-82.619 76.026-121.63 39.037-281.9-82.62-357.9-121.655-76.026-281.899-39.037-357.925 82.62z" fill="#FF962A"></path><path d="m749.757 173.106 5.145 3.322a258.997 258.997 0 0 1 112.165 167.336 77.55 77.55 0 0 1-11.413 36.89c-35.066 56.17-139.364 54.271-232.973-4.222-93.584-58.443-140.987-151.377-105.897-207.547 6.894-11.04 16.484-19.856 28.148-26.4a259.047 259.047 0 0 1 204.8 30.621z" fill="#FFB468"></path><path d="M842.317 513.698a264.242 264.242 0 0 1-9.94 17.333c-76.026 121.657-236.27 158.645-357.901 82.645-121.681-76.026-158.67-236.27-82.67-357.926a278.773 278.773 0 0 1 11.24-16.559c-62.44 119.159-23.353 268.139 92.584 340.593 114.713 71.68 263.718 42.883 344.09-62.614l2.597-3.497z" fill="#FF6B18"></path><path d="M380.168 236.694c-49.702 79.522 16.234 210.394 147.231 292.24 131.022 81.87 277.53 83.743 327.23 4.22 16.434-26.299 20.23-58.193 13.188-92.11 13.986 45.955 11.189 90.787-12.138 128.125-58.468 93.559-219.686 98.33-360.049 10.615-140.363-87.715-206.748-234.696-148.28-328.28 23.477-37.588 62.889-59.816 110.717-67.309-33.967 8.492-61.315 25.975-77.9 52.499z" fill="#FFB468"></path><path d="m458.017 184.22 2.298-1.798c-26.824 21.054-43.833 37.338-51.05 48.877-43.858 70.182 17.657 187.742 139.313 263.743 121.657 76.025 253.952 79.572 297.81 9.39 7.742-12.388 14.86-33.642 21.354-63.787 7.143 34.041 3.396 66.085-13.112 92.51-49.702 79.522-196.209 77.673-327.23-4.222-131.023-81.845-196.934-212.717-147.232-292.24 16.584-26.523 43.932-44.006 77.849-52.473z" fill="#FFD3A5"></path></symbol><symbol id="header-icon-documentary" viewBox="0 0 1024 1024"><path d="M404.9 386.765c-70.897-2.565-143.347 12.06-196.65 38.182-48.848 23.963-117.63 89.46-121.928 135.563h735.323c-3.217 0-12.015-9.428-14.738-11.52-5.017-3.825-9.742-7.808-14.76-11.543-11.902-8.91-24.66-16.897-37.147-24.975a1040.175 1040.175 0 0 0-77.063-45.585c-52.47-27.945-107.865-50.805-165.69-65.002a533.88 533.88 0 0 0-107.347-15.12" fill="#47CFE5"></path><path d="M744.605 489.163c-12.713 32.31-136.71 36.765-181.395 36.765H137.802c-15.232 0-29.767 5.197-39.757 14.265-9.9 8.977-14.107 20.767-11.7 32.355 0 .112 0 .27.09.337 9.293 43.672 35.73 83.34 76.365 114.683 1.62 1.26 3.263 2.52 4.928 3.735 106.74 78.457 292.522 81.157 423.45 43.875 41.445-11.79 80.865-28.17 115.177-49.635 38.992-24.39 78.795-57.308 102.308-91.733 3.465-5.062 41.22-61.177 41.962-60.885l-106.02-43.762z" fill="#47CFE5"></path><path d="m918.058 505.317-29.88-17.077a75.082 75.082 0 0 0-70.11-2.138 75.375 75.375 0 0 0-37.418-59.354l-29.925-17.078a11.453 11.453 0 0 0-15.66 4.275l-7.83 13.703a59.063 59.063 0 0 0 21.96 80.572l15.795 9.045a.045.045 0 0 1-.045.045l51.48 29.43.045-.045 17.46 9.99a59.085 59.085 0 0 0 80.573-21.938l7.83-13.725a11.543 11.543 0 0 0-4.275-15.705" fill="#2BBAE4"></path><path d="M654.515 712.497C351.327 720.867 266.3 564.425 266.3 564.425H85.782a31.995 31.995 0 0 0 .63 8.46c9.293 43.672 35.73 83.34 76.365 114.683 1.62 1.282 3.263 2.52 4.928 3.735 106.717 78.457 292.5 81.18 423.428 43.875a509.692 509.692 0 0 0 63.382-22.68" fill="#E5E6E6"></path><path d="M654.515 712.497c-65.16 1.8-120.15-4.41-166.567-14.242-49.005-10.373-26.168 59.31-3.218 56.79 37.485-4.072 73.665-10.598 106.403-19.913a502.358 502.358 0 0 0 63.382-22.635" fill="#E4E5E4"></path><path d="M407.127 674.923c21.578 69.84 69.705 117.652 116.775 113.647 3.735-.338 6.233-4.072 5.513-7.74L504.98 655.212a5.715 5.715 0 0 0-6.682-4.5l-86.715 16.898a5.782 5.782 0 0 0-4.455 7.313" fill="#47CFE5"></path><path d="M441.238 614.712a29.295 29.295 0 1 1-58.613.023 29.295 29.295 0 0 1 58.612-.022" fill="#0099BC"></path><path d="M252.597 310.467a64.282 64.282 0 0 1 64.305-64.102c18.81 0 35.73 8.122 47.52 21.127a64.17 64.17 0 0 1 111.713 42.975 16.56 16.56 0 0 1-16.582 16.583 16.56 16.56 0 0 1-16.605-16.583 31.05 31.05 0 0 0-61.988-2.16h-.18l.113 77.468a16.582 16.582 0 1 1-33.188 0v-75.397c0-17.033-13.928-30.938-30.96-30.938a31.05 31.05 0 0 0-31.027 31.027 16.56 16.56 0 1 1-33.12 0" fill="#47CFE5"></path><path d="M364.332 408.027a22.253 22.253 0 0 1-22.207-22.23V310.4a25.358 25.358 0 1 0-50.715.09 22.23 22.23 0 0 1-44.415 0c0-38.453 31.365-69.75 69.907-69.75a69.75 69.75 0 0 1 47.52 18.765 70.2 70.2 0 0 1 47.61-18.765c38.453 0 69.75 31.297 69.75 69.75a22.23 22.23 0 0 1-44.437 0 25.425 25.425 0 0 0-50.738-1.778l-.157 2.385.09 74.7a22.253 22.253 0 0 1-22.208 22.23zm-47.542-134.19c20.16 0 36.562 16.403 36.562 36.563v75.42a10.98 10.98 0 1 0 21.915 0l-.09-83.093h.923a36.742 36.742 0 0 1 35.82-28.867c20.205 0 36.653 16.447 36.653 36.652a10.98 10.98 0 0 0 21.937 0c0-32.265-26.235-58.5-58.5-58.5-16.448 0-32.288 7.02-43.447 19.305l-4.163 4.545-4.162-4.612a58.635 58.635 0 0 0-43.336-19.283 58.635 58.635 0 0 0-58.657 58.5 10.957 10.957 0 0 0 21.915 0 36.675 36.675 0 0 1 36.63-36.63z" fill="#47CFE5"></path><path d="M389.87 621.283h-66.33a47.79 47.79 0 0 1-35.032-15.593l-23.715-25.695a28.575 28.575 0 0 0-20.88-9.293H91.048a6.525 6.525 0 1 1 0-13.095h152.887c11.453 0 22.567 4.928 30.488 13.523l23.715 25.718c6.66 7.2 15.93 11.34 25.425 11.34h66.33a6.525 6.525 0 1 1-.023 13.095" fill="#0099BC"></path></symbol><symbol id="header-icon-douga" viewBox="0 0 1024 1024"><path d="M273.408 166.912h477.696c58.368 0 105.984 47.616 105.984 105.984v477.696c0 58.368-47.616 105.984-105.984 105.984H273.408c-58.368 0-105.984-47.616-105.984-105.984V273.408c-.512-58.368 47.616-106.496 105.984-106.496z" fill="#7B78EB"></path><path d="M512 525.312v98.816c33.28-14.848 72.704.512 87.552 33.792 14.848 33.28-.512 72.704-33.792 87.552-16.896 7.68-35.84 7.68-53.248 0v111.616H273.408c-58.368 0-105.984-47.616-105.984-105.984V512H304.64c-21.504 19.456-24.064 53.248-4.608 74.752 19.456 21.504 53.248 24.064 74.752 4.608 21.504-18.944 24.064-53.248 4.608-74.752L374.784 512H512v-40.96c-4.096.512-9.216.512-13.312 0-51.2 0-86.016-47.616-86.016-105.984s20.992-108.032 86.016-108.032H512v-90.112h238.592c58.368 0 105.984 47.616 105.984 105.984V524.8H735.744c20.992-23.552 19.456-59.392-3.584-80.896-23.552-20.992-59.392-19.456-80.896 3.584-19.968 21.504-19.968 55.296 0 76.8H512z" fill="#9796ED"></path><path d="M512 525.312v98.816l13.312-4.096c35.84-7.68 72.704 15.872 79.872 52.224 7.68 35.84-18.432 72.192-54.272 78.848-4.096 1.024-8.704 1.024-13.312 1.024-9.216 0-16.384-3.072-25.088-6.144V857.6h-14.336V724.992l18.432 8.192c27.136 11.776 58.368-.512 70.144-27.648 11.776-27.136-.512-58.368-27.648-70.144-13.312-5.632-28.672-5.632-42.496 0l-18.432 8.192v-117.76h-98.304c14.848 33.28-.512 72.704-33.792 87.552-33.28 14.848-72.704-.512-87.552-33.792-7.68-16.896-7.68-35.84 0-53.248H166.912V512h137.216c-21.504 19.456-24.064 53.248-4.608 74.752 19.456 21.504 53.248 24.064 74.752 4.608 21.504-19.456 24.064-53.248 4.608-74.752L374.272 512H512v-39.936h-13.312c-51.2 0-86.016-47.104-86.016-105.984s20.992-109.568 86.016-109.568H512v-89.6h13.312v105.984h-26.624c-49.664 0-73.216 33.28-73.216 94.208 0 53.248 30.72 92.672 73.216 92.672 3.584.512 7.68.512 11.264 0l15.36-2.048V512h102.912c-13.824-35.84 4.096-76.8 40.448-90.624 35.84-13.824 76.8 4.096 90.624 40.448 6.144 15.872 6.144 33.792 0 50.176h97.792v13.312H736.256c20.992-23.552 19.456-59.392-3.584-80.896-23.552-20.992-59.392-19.456-80.896 3.584-19.968 21.504-19.968 55.296 0 76.8H512z" fill="#6A68C6"></path><path d="M444.928 693.248c-23.04 13.312-52.224 5.12-65.024-17.408-4.096-7.68-6.144-15.36-6.144-24.064V392.192c0-26.624 20.992-47.616 47.616-47.616 8.704 0 16.896 2.048 24.576 6.656L667.648 483.84c23.04 13.312 30.208 42.496 16.896 65.024-4.096 6.656-10.24 12.8-16.896 16.896" fill="#FDDE80"></path></symbol><symbol id="header-icon-game" viewBox="0 0 1024 1024"><path d="M256.512 166.144h510.976q90.112 0 90.112 90.112v510.976q0 90.112-90.112 90.112H256.512q-90.112 0-90.112-90.112V256.256q0-90.112 90.112-90.112Z" fill="#58D598"></path><path d="M307.2 325.632h136.448V462.08H307.2zm272.896 0h136.448V462.08H580.096zM443.648 462.336v75.776h-64.256v204.544h59.392V674.56h146.432v68.096h59.136V538.112h-64.256v-75.776H443.648z" fill="#17AD8A"></path></symbol><symbol id="header-icon-kichiku" viewBox="0 0 1024 1024"><path d="M918.784 510.208a187.904 187.904 0 0 0-88.832-159.488 156.416 156.416 0 0 0 1.792-22.016A150.784 150.784 0 0 0 620.8 190.208a151.04 151.04 0 0 0-216.32 0 150.784 150.784 0 0 0-210.944 138.496 156.416 156.416 0 0 0 1.792 22.016 187.648 187.648 0 0 0-13.824 309.504v1.536a215.296 215.296 0 0 0 332.8 179.2 215.04 215.04 0 0 0 332.8-179.2v-2.56a187.904 187.904 0 0 0 71.68-148.992z" fill="#FC6B8A"></path><path d="M680.704 479.744A150.528 150.528 0 0 1 572.672 435.2a150.016 150.016 0 0 1-120.064 0 150.528 150.528 0 0 1-108.032 45.824h-11.264v167.168A166.4 166.4 0 0 0 499.2 814.08h33.536a166.4 166.4 0 0 0 165.888-165.888V478.464a137.216 137.216 0 0 1-17.92 1.28z" fill="#FFF"></path><path d="M476.928 651.264a33.536 33.536 0 1 0 67.072 0 33.536 33.536 0 1 0-67.072 0Z" fill="#E2006C"></path><path d="M635.904 554.496H614.4v-21.504a12.032 12.032 0 0 0-11.776-11.776h-4.864a12.032 12.032 0 0 0-11.776 11.776v21.504h-21.248a11.776 11.776 0 0 0-11.776 11.52v5.12a11.776 11.776 0 0 0 11.776 11.52h21.248v21.504a12.032 12.032 0 0 0 11.776 11.776h4.864A12.032 12.032 0 0 0 614.4 604.16v-21.504h21.248a11.776 11.776 0 0 0 11.776-11.52v-5.12a11.776 11.776 0 0 0-11.52-11.52zm-179.968 0H435.2v-21.504a12.032 12.032 0 0 0-11.776-11.776h-4.864a12.032 12.032 0 0 0-11.776 11.776v21.504H384a11.776 11.776 0 0 0-11.776 11.52v5.12A11.776 11.776 0 0 0 384 582.656h21.248v21.504a12.032 12.032 0 0 0 11.776 11.776h4.864A12.032 12.032 0 0 0 435.2 604.16v-21.504h21.248a11.52 11.52 0 0 0 11.776-11.52v-5.12a11.52 11.52 0 0 0-12.288-11.52z" fill="#FF5C7A"></path><path d="M600.32 651.008a12.288 12.288 0 0 0-12.288 12.544c0 34.048-34.816 61.696-76.8 61.696s-76.8-27.648-76.8-61.696a12.544 12.544 0 1 0-25.6 0c0 47.616 45.824 86.528 102.4 86.528s102.4-38.912 102.4-86.528a12.544 12.544 0 0 0-13.312-12.544z" fill="#EB53A8"></path></symbol><symbol id="header-icon-music" viewBox="0 0 1024 1024"><path d="M881.92 460.8a335.36 335.36 0 0 0-334.336-335.104h-73.216A335.616 335.616 0 0 0 139.776 460.8v313.6a18.688 18.688 0 0 0 18.432 18.688h41.984c13.568 46.336 37.888 80.384 88.576 80.384h98.304a37.376 37.376 0 0 0 37.376-36.864l1.28-284.672a36.864 36.864 0 0 0-37.12-37.12h-99.84a111.616 111.616 0 0 0-51.2 12.8V454.4a242.432 242.432 0 0 1 241.664-241.664h67.328A242.176 242.176 0 0 1 787.968 454.4v74.496a110.592 110.592 0 0 0-54.272-14.08h-99.84a36.864 36.864 0 0 0-37.12 37.12v284.672a37.376 37.376 0 0 0 37.376 36.864h98.304c51.2 0 75.008-34.048 88.576-80.384h41.984a18.688 18.688 0 0 0 18.432-18.688z" fill="#45C7DD"></path><path d="m646.1859999999999 792.7090000000001.274-196.096q.046-32.512 32.558-32.466l1.024.001q32.512.045 32.466 32.557l-.274 196.096q-.045 32.512-32.557 32.467l-1.024-.002q-32.512-.045-32.467-32.557ZM307.26800000000003 792.7349999999999l.274-196.096q.045-32.512 32.557-32.467l1.024.002q32.512.045 32.467 32.557l-.274 196.096q-.045 32.512-32.557 32.466l-1.024-.001q-32.512-.045-32.467-32.557Z" fill="#FF5C7A"></path></symbol><symbol id="header-icon-dance" viewBox="0 0 1024 1024"><path d="M956.672 513.792a476.416 476.416 0 0 0-890.368 0L512 727.296l-95.232 45.568a117.76 117.76 0 0 0 192.256 0L512 727.04z" fill="#FC6B8A"></path><path d="m512 727.296 208.64-99.84a222.976 222.976 0 0 0-416.768 0z" fill="#FFF"></path><path d="m405.453 751.54 541.184-258.586 14.029 29.312-541.184 258.61z" fill="#FF5C7A"></path><path d="m666.624 545.792-18.688-15.36-112.64 135.424L575.488 492.8l-23.552-5.632-40.192 172.544-40.448-172.544-23.808 5.632 40.704 173.056-112.896-135.424-18.688 15.36 111.616 134.144-391.68-186.88L62.72 522.24 603.904 780.8l14.08-29.44-87.552-41.728 136.192-163.84z" fill="#F14767"></path></symbol><symbol id="header-icon-cinephile" viewBox="0 0 1024 1024"><path d="M226.816 201.728h571.136q79.616 0 79.616 79.616v458.24q0 79.616-79.616 79.616H226.816q-79.616 0-79.616-79.616v-458.24q0-79.616 79.616-79.616Z" fill="#9796ED"></path><path d="M222.976 269.312h77.056v57.856h-77.056zm167.168 0H467.2v57.856h-77.056zm167.168 0h77.056v57.856h-77.056zm167.168 0h77.056v57.856H724.48zM222.976 693.76h77.056v57.856h-77.056zm167.168 0H467.2v57.856h-77.056zm167.168 0h77.056v57.856h-77.056zM147.2 375.296h730.368v270.08H147.2z" fill="#7B78EA"></path><path d="m544.721 506.356 2.535-2.535q23.351-23.351 46.703 0l199.664 199.665q23.351 23.351 0 46.703l-2.534 2.534q-23.352 23.351-46.703 0L544.72 553.059q-23.351-23.352 0-46.703Z" fill="#FFD043"></path><path d="M708.352 418.816h-25.6v-24.32a13.568 13.568 0 0 0-13.568-13.568H665.6a13.312 13.312 0 0 0-13.312 13.568v24.32h-25.6a13.568 13.568 0 0 0-13.568 13.568v5.632a13.568 13.568 0 0 0 13.568 13.568h25.6v24.32a13.312 13.312 0 0 0 13.312 13.568h5.632a13.568 13.568 0 0 0 13.568-13.568v-24.32h25.6a13.312 13.312 0 0 0 13.312-13.568v-5.632a13.312 13.312 0 0 0-15.36-13.568zm-190.464 0h-25.6v-24.32a13.312 13.312 0 0 0-13.312-13.568h-5.632a13.568 13.568 0 0 0-13.568 13.568v24.32H435.2a13.312 13.312 0 0 0-13.312 13.568v5.632a13.312 13.312 0 0 0 13.312 13.568h25.6v24.32a13.568 13.568 0 0 0 13.568 13.568H480a13.312 13.312 0 0 0 13.312-13.568v-24.32h25.6a13.312 13.312 0 0 0 13.312-13.568v-5.632a13.312 13.312 0 0 0-14.336-13.568zm-24.32 153.344h-18.432v-18.432a10.24 10.24 0 0 0-10.24-10.24H460.8a10.24 10.24 0 0 0-10.24 10.24v18.432h-18.432a10.24 10.24 0 0 0-10.24 10.24v4.352a10.24 10.24 0 0 0 10.24 10.24h18.432V614.4a10.24 10.24 0 0 0 10.24 10.24h4.352a10.24 10.24 0 0 0 10.24-10.24v-18.432h18.432a10.24 10.24 0 0 0 10.24-10.24v-4.352a10.24 10.24 0 0 0-10.496-9.216z" fill="#FFD778"></path></symbol><symbol id="header-icon-ent" viewBox="0 0 1024 1024"><path d="m570.647 415.186 30.592 30.592q36.204 36.204 0 72.408l-360.59 360.59q-36.204 36.204-72.408 0l-30.593-30.592q-36.203-36.204 0-72.407l360.59-360.591q36.205-36.204 72.409 0Z" fill="#FF8693"></path><path d="m369.92 543.744 137.472-137.472a38.912 38.912 0 0 1 54.528 0l48.384 48.64a38.4 38.4 0 0 1 0 54.528L472.32 647.424z" fill="#FC6376"></path><path d="m298.989 643.872 72.601 72.576q12.855 12.85.004 25.705l-1.628 1.63q-12.85 12.854-25.705.004l-72.602-72.576q-12.854-12.85-.004-25.705l1.629-1.63q12.85-12.854 25.705-.004Z" fill="#FFA9B1"></path><path d="M737.024 547.584a99.328 99.328 0 0 1 62.72-62.72l51.2-13.568A27.136 27.136 0 0 0 864 421.632L826.624 384a98.816 98.816 0 0 1-22.784-85.76l16.896-63.232c7.168-27.136-8.96-43.52-36.096-36.096l-63.232 16.896a98.816 98.816 0 0 1-85.76-23.04l-37.376-36.864a27.136 27.136 0 0 0-49.408 13.312l-13.824 51.2a97.792 97.792 0 0 1-62.464 62.72l-51.2 13.824a27.136 27.136 0 0 0-13.312 49.408L445.44 384a97.536 97.536 0 0 1 23.04 85.504l-16.896 63.232c-7.424 27.392 8.96 43.52 36.096 36.352l63.232-16.896a97.792 97.792 0 0 1 85.76 22.784l37.376 37.376a26.88 26.88 0 0 0 49.408-13.312z" fill="#FDDE80"></path><path d="m886.272 417.536-74.752-75.008 30.464-114.432a41.216 41.216 0 0 0-8.704-41.472 41.728 41.728 0 0 0-41.472-7.424l-114.432 30.72-74.752-76.032a41.728 41.728 0 0 0-39.424-13.312 41.216 41.216 0 0 0-28.416 31.488l-27.392 102.4L404.48 281.6a42.24 42.24 0 0 0-31.744 28.16 42.24 42.24 0 0 0 13.312 40.448l74.752 75.008-30.72 114.432a41.728 41.728 0 0 0 8.96 41.472 37.888 37.888 0 0 0 27.392 10.752 56.832 56.832 0 0 0 14.08-2.048l114.432-30.72 74.752 75.008a45.824 45.824 0 0 0 31.232 14.336 34.304 34.304 0 0 0 8.96 0 41.216 41.216 0 0 0 28.416-31.488l27.392-102.4 102.4-27.392a41.984 41.984 0 0 0 31.488-28.416 40.96 40.96 0 0 0-13.312-41.216zm-84.736-203.52h5.12a16.896 16.896 0 0 1 0 5.12l-25.6 93.696-72.96-73.728zm-32 139.776-34.56 128-128 34.56-102.4-102.4 34.56-128 128-34.56zm-199.424-192c0-2.56 1.792-4.096 1.792-4.608a9.984 9.984 0 0 1 4.096 3.072l59.648 59.648-87.296 23.296zM412.416 323.84 409.6 320a12.8 12.8 0 0 1 4.864-2.048l81.152-21.76L472.064 384zm58.368 230.4a18.944 18.944 0 0 1-5.12 0 17.92 17.92 0 0 1 0-5.12l25.6-93.696L563.2 528.64zm230.4 51.2c0 2.816-1.536 4.096-1.536 4.864a20.992 20.992 0 0 1-4.352-3.328l-59.392-59.392 87.296-23.552zm156.16-156.16-81.152 21.76L799.488 384l59.392 59.392a40.96 40.96 0 0 1 3.328 3.84 12.8 12.8 0 0 1-4.096 2.56z" fill="#FCC029"></path></symbol><symbol id="header-icon-knowledge" viewBox="0 0 1024 1024"><path d="M492.27 147.73A255.343 255.343 0 0 1 627.2 620.261v51.2a37.547 37.547 0 0 1-25.6 34.134H379.733a44.655 44.655 0 0 1-25.6-34.134v-51.2A256.649 256.649 0 0 1 492.271 147.73z" fill="#FFA200"></path><path d="M550.4 534.93v-76.8h51.2c46.61 0 51.2-26.787 51.2-42.668v-128c0-23.116-17.203-42.666-51.2-42.666H388.267c-42.104 0-59.734 21.111-59.734 42.666v76.8h102.4v-68.266H550.4v119.466h-51.2c-60.501-.563-76.8 24.406-76.8 42.667v76.8h128zm-62.669 24.532a59.733 59.733 0 1 1-59.733 59.734 59.733 59.733 0 0 1 59.733-59.734z" fill="#FFF0D3"></path><path d="M354.133 739.738H627.2v8.533a128 128 0 0 1-128 128h-17.067a128 128 0 0 1-128-128v-8.533z" fill="#5FB5EC"></path><path d="M746.667 210.662h119.466a17.067 17.067 0 0 1 0 34.134H746.667a17.067 17.067 0 0 1 0-34.134zM806.4 150.93a17.067 17.067 0 0 1 17.067 17.067v119.466a17.067 17.067 0 0 1-34.134 0V167.996a17.067 17.067 0 0 1 17.067-17.067zM157.867 662.93h119.466a17.067 17.067 0 0 1 0 34.132H157.867a17.067 17.067 0 0 1 0-34.133zm59.733-59.734a17.067 17.067 0 0 1 17.067 17.066V739.73a17.067 17.067 0 0 1-34.134 0V620.262a17.067 17.067 0 0 1 17.067-17.066z" fill="#FFE074"></path><path d="M200.533 662.938h34.134v34.133h-34.134zM789.333 210.67h34.134v34.134h-34.134z" fill="#FFE074"></path></symbol><symbol id="header-icon-tech" viewBox="0 0 1024 1024"><path d="M510.208 683.264H396.032l-50.688 209.408h329.472l-50.688-209.408h-113.92z" fill="#FFD778"></path><path d="M535.552 150.528v-28.16a25.6 25.6 0 1 0-51.2 0v28.16A271.872 271.872 0 0 0 239.36 420.096v97.28a25.6 25.6 0 0 0 26.88 26.88h487.936a25.6 25.6 0 0 0 25.6-26.88v-97.28a271.616 271.616 0 0 0-244.224-269.568z" fill="#48CFE5"></path><path d="M228.864 464.64h562.432q103.168 0 103.168 103.168v15.36q0 103.168-103.168 103.168H228.864q-103.168 0-103.168-103.168v-15.36q0-103.168 103.168-103.168Z" fill="#2CBAE5"></path><path d="M742.4 537.6a37.632 37.632 0 1 0 37.632 37.632A37.376 37.376 0 0 0 742.4 537.6zm-465.664 0a37.632 37.632 0 1 0 37.632 37.632 37.632 37.632 0 0 0-37.632-37.632z" fill="#FFD778"></path></symbol><symbol id="header-icon-information" viewBox="0 0 1024 1024"><path d="M760.686 768a21.943 21.943 0 0 0 19.836 21.84l2.107.103a21.943 21.943 0 0 0 21.84-19.836l.102-2.107V321.829h29.258a58.514 58.514 0 0 1 58.514 58.514V819.2a58.514 58.514 0 0 1-58.514 58.514H190.17a58.514 58.514 0 0 1-58.514-58.514V204.8a58.514 58.514 0 0 1 58.514-58.514h512a58.514 58.514 0 0 1 58.515 58.514V768z" fill="#7DD3E0"></path><path d="M248.686 234.057h394.971q29.257 0 29.257 29.257V526.63q0 29.257-29.257 29.257H248.686q-29.257 0-29.257-29.257V263.314q0-29.257 29.257-29.257Z" fill="#3DA9D3"></path><path d="m404.773 300.515 129.462 80.925a15.945 15.945 0 0 1 0 27.063l-129.462 80.925a15.945 15.945 0 0 1-24.43-13.531v-161.85a15.945 15.945 0 0 1 24.43-13.532z" fill="#FFD469"></path><path d="M248.686 614.4h394.971q29.257 0 29.257 29.257t-29.257 29.257H248.686q-29.257 0-29.257-29.257t29.257-29.257ZM248.686 731.429h219.428q29.257 0 29.257 29.257t-29.257 29.257H248.686q-29.257 0-29.257-29.257t29.257-29.257Z" fill="#3DA9D3"></path></symbol><symbol id="header-icon-food" viewBox="0 0 1024 1024"><path d="M116.78099999999999 503.883a75.294 75.294 0 1 0 150.588 0 75.294 75.294 0 1 0-150.588 0ZM267.36899999999997 411.211a75.294 75.294 0 1 0 150.589 0 75.294 75.294 0 1 0-150.589 0Z" fill="#FA942D"></path><path d="M209.453 480.723a75.294 75.294 0 1 0 150.588 0 75.294 75.294 0 1 0-150.588 0Z" fill="#FE5D79"></path><path d="M638.042 532.841a127.428 127.428 0 1 0 254.856 0 127.428 127.428 0 1 0-254.856 0Z" fill="#FA942D"></path><path d="M499.05 457.547a133.21 133.21 0 1 0 266.42 0 133.21 133.21 0 1 0-266.42 0Z" fill="#FA942D"></path><path d="M522.21 556.017a150.588 150.588 0 1 0 301.176 0 150.588 150.588 0 1 0-301.176 0Z" fill="#FE5D79"></path><path d="M932.292 474.925a28.762 28.762 0 0 1 28.747 28.763l-.045 1.355-.09 1.355c-14.306 150.92-130.606 272.866-280.742 299.189l20.179 80.745a23.16 23.16 0 0 1-22.468 28.778H343.37a23.16 23.16 0 0 1-22.467-28.778l20.178-80.745C192.813 779.595 77.552 660.329 60.928 512.015l-.557-5.376a28.958 28.958 0 0 1 28.822-31.714h843.084z" fill="#FDDC7A"></path><path d="M442.549 196.924h136.147c21.263 0 39.8 14.457 44.95 35.087l60.732 242.914H336.866l60.732-242.899a46.336 46.336 0 0 1 44.95-35.102z" fill="#F6C338"></path><path d="M688.038 192.904c9.442-30.178 28.386-29.41 34.68-47.586 7.063-20.45 9.367-45.719 6.927-75.822 16.851 17.936 25.977 37.015 30.946 62.284 4.894 24.937-9.126 44.182-29.063 74.48-19.923 30.314-8.81 67.615 0 94.916-16.851-17.92-59.904-55.777-43.475-108.272zm-404.676-38.656c11.324-37.708 34.063-36.774 41.607-59.483C333.463 69.21 336.233 37.632 333.282 0c20.239 22.408 31.202 46.26 37.165 77.854 5.873 31.172-10.948 55.22-34.876 93.109-23.944 37.873-10.602 84.48 0 118.633-20.24-22.422-71.936-69.722-52.21-135.348z" fill="#C6D2E1"></path><path d="M510.63 706.605a92.672 92.672 0 0 1 92.672 92.672V915.11H417.958V799.277a92.672 92.672 0 0 1 92.672-92.672z" fill="#F5BC20"></path></symbol><symbol id="header-icon-life" viewBox="0 0 1024 1024"><path d="M881.408 664.064V504.32a168.192 168.192 0 0 0-128-162.56l-7.936-1.792v144.896a12.288 12.288 0 0 1-14.592 11.776 170.752 170.752 0 0 0-30.464-2.816H561.664v-27.648a37.632 37.632 0 0 1 11.776-27.648 175.872 175.872 0 0 0 57.856-135.68A179.2 179.2 0 0 0 460.8 132.352 175.872 175.872 0 0 0 279.808 308.48V409.6h32.256a225.536 225.536 0 0 0 15.872 19.2 36.608 36.608 0 0 1 9.472 25.6v42.496A193.792 193.792 0 0 0 179.2 712.96a197.12 197.12 0 0 0 197.12 166.656h325.12a148.48 148.48 0 0 0 45.568-6.144 217.088 217.088 0 0 0 64.256-31.744 176.896 176.896 0 0 0 18.176-15.616l4.608-4.352a156.16 156.16 0 0 0 47.36-111.872v-35.84c.512-3.072.256-6.656 0-9.984z" fill="#FFD778"></path><path d="M468.736 238.592a40.192 40.192 0 1 0 40.192 40.192 40.192 40.192 0 0 0-40.192-40.192zm-145.152 124.16H217.6a34.816 34.816 0 1 0 0 69.376h106.24a34.816 34.816 0 1 0 0-69.376z" fill="#FB813A"></path></symbol><symbol id="header-icon-car" viewBox="0 0 1024 1024"><path d="M210.688 588.8h25.6a51.2 51.2 0 0 1 51.2 45.568l14.08 128A51.2 51.2 0 0 1 256 819.2h-30.976a51.2 51.2 0 0 1-51.2-45.568l-14.08-128A51.2 51.2 0 0 1 204.8 588.8zm577.536 0h25.6a51.2 51.2 0 0 1 51.2 51.2 41.984 41.984 0 0 1 0 5.632l-14.08 128a51.2 51.2 0 0 1-51.2 45.568h-25.6a51.2 51.2 0 0 1-51.2-51.2 41.984 41.984 0 0 1 0-5.632l14.08-128a51.2 51.2 0 0 1 51.2-45.568zm118.272-195.84a38.656 38.656 0 0 1-25.6 48.128l-25.6 7.424a38.4 38.4 0 0 1-22.528-73.472l25.6-7.424a38.144 38.144 0 0 1 48.128 25.344zm-691.2 29.952a38.4 38.4 0 0 1-47.872 25.6l-25.6-7.424a38.656 38.656 0 0 1-25.6-48.128 38.144 38.144 0 0 1 47.872-25.6l25.6 7.424a38.4 38.4 0 0 1 25.6 48.128z" fill="#23ADE5"></path><path d="M292.608 201.216A1109.76 1109.76 0 0 1 512 179.2a1165.568 1165.568 0 0 1 224 22.016 51.2 51.2 0 0 1 38.144 32L870.4 486.4v230.4a25.6 25.6 0 0 1-25.6 25.6H179.2a25.6 25.6 0 0 1-25.6-25.6V486.4L256 232.704a51.2 51.2 0 0 1 36.608-31.488z" fill="#48CFE5"></path><path d="M230.4 512h102.4q25.6 0 25.6 25.6v25.6q0 25.6-25.6 25.6H230.4q-25.6 0-25.6-25.6v-25.6q0-25.6 25.6-25.6ZM691.2 512h102.4q25.6 0 25.6 25.6v25.6q0 25.6-25.6 25.6H691.2q-25.6 0-25.6-25.6v-25.6q0-25.6 25.6-25.6Z" fill="#FFF"></path><path d="M327.68 270.848A1000.96 1000.96 0 0 1 499.712 256a1429.248 1429.248 0 0 1 196.864 15.36 25.6 25.6 0 0 1 20.992 18.176l39.68 134.656a25.6 25.6 0 0 1-17.408 31.744 24.064 24.064 0 0 1-9.472 0q-125.184-12.032-230.4-12.032a1894.4 1894.4 0 0 0-204.8 11.264 25.6 25.6 0 0 1-28.16-22.784 25.6 25.6 0 0 1 0-9.984L307.2 288.768a25.6 25.6 0 0 1 20.48-17.92z" fill="#FDDE80"></path><path d="M614.4 358.4a102.4 102.4 0 0 0-100.864 86.784h51.2a51.2 51.2 0 0 1 99.072 5.12l51.2 4.352A102.4 102.4 0 0 0 614.4 358.4z" fill="#23ADE5"></path></symbol><symbol id="header-icon-fashion" viewBox="0 0 1024 1024"><path d="M691.2 204.8a44.032 44.032 0 0 1 29.952 34.048 117.76 117.76 0 0 1-13.056 76.8s-19.2 29.952-24.32 39.936a235.008 235.008 0 0 0-25.6 107.008v40.704H365.312v-39.424a235.008 235.008 0 0 0-25.6-107.008c-5.12-9.984-24.32-39.936-24.32-39.936a117.76 117.76 0 0 1-13.056-76.8 44.544 44.544 0 0 1 34.56-35.328v-57.088a29.952 29.952 0 0 1 27.136-31.744 29.952 29.952 0 0 1 27.648 31.744v73.728A237.056 237.056 0 0 0 512 253.952a241.408 241.408 0 0 0 125.184-35.072v-71.168a27.136 27.136 0 1 1 53.76 0z" fill="#FF6A9B"></path><path d="M658.432 487.936h-293.12L204.8 780.288a36.352 36.352 0 0 0 10.24 46.592 492.288 492.288 0 0 0 595.456 0 36.608 36.608 0 0 0 8.704-47.36z" fill="#FF9DC6"></path><path d="M409.6 537.6a9.984 9.984 0 0 0-13.568 4.608l-124.16 250.624a10.496 10.496 0 0 0 4.608 13.568 14.848 14.848 0 0 0 4.608 0 9.984 9.984 0 0 0 8.96-5.632l124.16-250.88A10.24 10.24 0 0 0 409.6 537.6zm46.336 105.472a9.984 9.984 0 0 0-12.032 7.424l-40.448 170.752a10.24 10.24 0 0 0 7.424 12.288h2.304a9.728 9.728 0 0 0 9.728-7.936l40.448-170.752a9.984 9.984 0 0 0-7.424-11.776zm294.912 148.736-124.16-250.624A9.984 9.984 0 0 0 614.4 537.6a10.24 10.24 0 0 0-4.608 13.312l124.16 250.88a9.984 9.984 0 0 0 8.96 5.632 14.848 14.848 0 0 0 4.608 0 10.496 10.496 0 0 0 3.328-15.616zM579.84 650.496a9.984 9.984 0 0 0-19.456 4.608l40.448 170.752a9.728 9.728 0 0 0 9.728 7.936h2.304a10.24 10.24 0 0 0 7.424-12.288z" fill="#FF6A9B"></path></symbol><symbol id="header-icon-sports" viewBox="0 0 1024 1024"><path d="m497.894 517.862 23.885 29.261a58.573 58.573 0 0 1-5.606 80.051L241.946 880.742a47.718 47.718 0 0 1-65.613-.768 49.818 49.818 0 0 1-4.301-66.816l108.57-136.37 126.105-158.362a58.573 58.573 0 0 1 91.187-.564z" fill="#1BAD8B"></path><path d="M698.931 153.6a117.146 117.146 0 0 1 11.418 233.728l60.416 45.9c4.352 3.329 10.163 3.918 15.104 1.588l73.625-34.637a46.285 46.285 0 0 1 59.11 17.587 44.34 44.34 0 0 1-11.929 59.316l-125.952 90.265a58.573 58.573 0 0 1-65.945 1.562l-66.048-42.752-44.135 47.77 70.605 83.327a58.012 58.012 0 0 1 4.608 6.196l1.946 3.302a58.573 58.573 0 0 1-22.861 79.616L466.79 852.71a49.382 49.382 0 0 1-65.74-16.998 52.096 52.096 0 0 1 11.904-68.582l105.548-83.175-106.29-68.3-1.537-1.025a59.75 59.75 0 0 1-.896-.614l-13.824-7.168a58.573 58.573 0 0 1-23.296-82.278l71.68-118.887-30.72-13.824a14.643 14.643 0 0 0-14.336 1.331l-80.486 55.604a48.87 48.87 0 0 1-62.669-5.965 39.347 39.347 0 0 1 1.792-56.858l128.282-115.149a58.573 58.573 0 0 1 57.446-12.032l143.54 47.258A117.146 117.146 0 0 1 698.93 153.6z" fill="#57D59A"></path></symbol><symbol id="header-icon-animal" viewBox="0 0 1024 1024"><path d="M517.376 465.152a144.924 144.924 0 0 1 137.529 99.214c1.28 3.926 2.275 7.85 2.901 11.805a132.267 132.267 0 0 1-14.279 263.765H380.473a132.267 132.267 0 0 1-14.25-263.794 74.044 74.044 0 0 1 2.872-11.776 144.924 144.924 0 0 1 137.529-99.214h10.752zm-96.683-47.047c50.262-3.783 85.618-59.165 79.047-123.733-6.599-64.57-52.65-113.892-102.912-110.109-50.232 3.755-85.617 59.165-79.018 123.733 6.599 64.57 52.65 113.864 102.912 110.08zm182.614 0c50.233 3.755 96.284-45.511 102.883-110.109 6.6-64.568-28.786-119.978-79.018-123.733-50.262-3.783-96.313 45.511-102.912 110.08-6.6 64.569 28.785 119.979 79.018 123.733zM717.426 551.14c39.082 21.816 96.91-4.267 129.138-58.226 32.256-53.96 26.709-115.37-12.374-137.188-39.11-21.817-96.938 4.267-129.166 58.226-32.256 53.96-26.71 115.37 12.402 137.188zm-410.852 0c39.111-21.817 44.658-83.229 12.402-137.188-32.228-53.96-90.055-80.043-129.138-58.226-39.11 21.817-44.658 83.229-12.43 137.188 32.256 53.959 90.084 80.042 129.166 58.226z" fill="#FB7299"></path><path d="M621.511 113.778c76.231-.939 138.468 74.012 149.504 173.34 37.746-13.312 75.861-12.914 107.293 4.324 70.712 38.77 80.753 147.968 22.442 243.91a272.327 272.327 0 0 1-71.11 78.337c9.158 22.87 14.221 47.843 14.221 73.984v23.438a199.111 199.111 0 0 1-199.11 199.111H379.25a199.111 199.111 0 0 1-199.111-199.11v-23.44c0-26.168 5.063-51.114 14.222-74.012a272.1 272.1 0 0 1-71.111-78.307c-58.311-95.943-48.27-205.141 22.442-243.911 31.432-17.238 69.547-17.636 107.321-4.352 11.008-99.3 73.245-174.25 149.476-173.312 42.41.54 81.152 24.462 109.511 62.777 28.36-38.287 67.1-62.237 109.511-62.777z" fill="#FFD7E7"></path><path d="M512 465.152a141.198 141.198 0 0 1 134.741 98.958l.086.256c1.905 6.087 3.015 12.231 3.356 18.29a132.267 132.267 0 0 1-9.728 264.164h-256.91a132.267 132.267 0 0 1-9.671-264.192l-.2 4.58a76.853 76.853 0 0 1 3.5-22.842l.085-.284A141.198 141.198 0 0 1 512 465.18zm-91.307-47.047c50.262-3.783 85.618-59.165 79.047-123.733-6.599-64.57-52.65-113.892-102.912-110.109-50.232 3.755-85.617 59.165-79.018 123.733 6.599 64.57 52.65 113.864 102.912 110.08zm182.614 0c50.233 3.755 96.284-45.511 102.883-110.109 6.6-64.568-28.786-119.978-79.018-123.733-50.262-3.783-96.313 45.511-102.912 110.08-6.6 64.569 28.785 119.979 79.018 123.733zM717.426 551.14c39.082 21.816 96.91-4.267 129.138-58.226 32.256-53.96 26.709-115.37-12.374-137.188-39.11-21.817-96.938 4.267-129.166 58.226-32.256 53.96-26.71 115.37 12.402 137.188zm-410.852 0c39.111-21.817 44.658-83.229 12.402-137.188-32.228-53.96-90.055-80.043-129.138-58.226-39.11 21.817-44.658 83.229-12.43 137.188 32.256 53.959 90.084 80.042 129.166 58.226z" fill="#FB7299"></path></symbol><symbol id="header-icon-read" viewBox="0 0 1024 1024"><path d="M778.496 142.08h-537.6a56.832 56.832 0 0 0-60.16 54.016v630.528a56.832 56.832 0 0 0 59.136 54.016h537.6a56.832 56.832 0 0 0 59.136-54.016V196.096a56.832 56.832 0 0 0-59.136-54.016z" fill="#54E2E2"></path><path d="M298.496 679.168h421.376a25.6 25.6 0 0 0 0-52.736H298.496a25.6 25.6 0 1 0 0 52.736zm421.376 53.76H298.496a25.6 25.6 0 1 0 0 52.736h421.376a25.6 25.6 0 0 0 0-52.736zM352.256 237.056h314.112q80.128 0 80.128 80.128v154.368q0 80.128-80.128 80.128H352.256q-80.128 0-80.128-80.128V317.184q0-80.128 80.128-80.128Z" fill="#23ADE5"></path><path d="M355.584 361.472a49.408 49.408 0 1 0 98.816 0 49.408 49.408 0 1 0-98.816 0ZM375.552 551.936l120.832-144.384a44.544 44.544 0 0 1 68.352 0l120.832 144.384z" fill="#2EC3E5"></path></symbol><symbol id="header-icon-activit" viewBox="0 0 1024 1024"><path d="M518.656 475.904a223.488 223.488 0 0 1-23.296-75.52 366.08 366.08 0 0 1 81.408 14.592 623.104 623.104 0 0 1-58.112 60.928m-69.888-119.04c-11.52-58.112-8.704-55.296-25.6-156.928a265.984 265.984 0 0 0-78.336 46.592c51.2 104.448 60.928 165.376 92.928 290.304 51.2-5.632 211.968-40.704 226.56-130.56 8.704-64-142.336-64-215.04-49.408m37.12 267.264a263.424 263.424 0 0 0-107.52 69.632l43.52 153.6a47.872 47.872 0 0 1-92.928 23.296L216.576 473.088l-72.704-204.8c2.816-5.632 5.888-8.704 8.704-14.336l-14.592-51.2a46.08 46.08 0 0 1 32-57.856 47.616 47.616 0 0 1 58.112 34.304v2.816a334.848 334.848 0 0 1 98.816-43.52c177.152-46.592 203.264 55.04 429.824 23.296L890.368 588.8c-171.52 90.112-232.448-11.52-403.712 35.072" fill="#F39800"></path></symbol><symbol id="header-icon-musicplus" viewBox="0 0 1024 1024"><path d="M153.6 256h716.8q25.6 0 25.6 25.6v512q0 25.6-25.6 25.6H153.6q-25.6 0-25.6-25.6v-512q0-25.6 25.6-25.6Z" fill="#3DA9D3"></path><path d="M153.6 256h153.6v563.2H153.6a25.6 25.6 0 0 1-25.6-25.6v-512a25.6 25.6 0 0 1 25.6-25.6zm716.8 0H716.8v563.2h153.6a25.6 25.6 0 0 0 25.6-25.6v-512a25.6 25.6 0 0 0-25.6-25.6z" fill="#7DD3E0"></path><path d="M783.36 320h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 320 783.36 320ZM783.36 448h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 448 783.36 448ZM783.36 576h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 576 783.36 576ZM783.36 704h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 704 783.36 704Z" fill="#3DA9D3"></path><path d="M576 180.736c8.78-2.611 15.898-1.92 21.35 2.074 5.479 3.993 11.008 9.83 16.64 17.459 5.607 7.654 12.544 16.256 20.762 25.856 8.243 9.574 19.456 18.509 33.69 26.777 12.236 7.68 22.963 12.954 32.204 15.77l25.959 7.86a146.846 146.846 0 0 1 23.654 9.266s17.741 9.984 25.523 20.48c8.116 10.906 14.874 19.661 16.615 30.976 1.715 11.341 1.613 21.914-.461 31.693a72.73 72.73 0 0 1-9.574 24.576c-4.276 6.58-7.86 9.933-10.752 9.933-2.868.026-5.402-1.613-7.604-5.043-2.227-3.38-3.84-9.984-4.864-19.763-1.69-15.872-6.656-27.034-14.976-33.46-8.32-6.425-21.35-9.984-39.142-10.726a96.051 96.051 0 0 1-48.922-15.616 283.047 283.047 0 0 1-34.97-26.803c-8.882-7.373-15.794-9.549-20.889-6.298-4.992 3.226-7.577 8.115-7.731 14.746l-.563 26.752-6.707 273.792-.794 35.405c.154 9.856-1.664 21.196-5.427 33.996-3.789 12.8-10.675 25.293-20.66 37.453-9.932 12.16-23.09 23.22-39.475 33.229s-36.582 17.357-60.595 22.067c-24.448 4.762-46.413 3.584-65.894-3.507-19.456-7.091-34.381-17.434-44.775-31.027-10.24-12.928-15.436-29.594-14.77-47.514.69-18.048 8.857-36.045 24.473-53.965s32.435-31.283 50.432-40.115a198.81 198.81 0 0 1 51.814-17.715 178.842 178.842 0 0 1 44.314-3.02c13.005 1.049 22.579 2.38 28.749 3.942 0 0 6.45-280.167 8.294-341.607.23-12.109 3.584-22.323 9.933-30.976 6.4-8.55 14.771-14.208 25.139-16.947zm160.922 288.18a12.8 12.8 0 0 1 .358 2.969v40.96l41.728-6.912a12.8 12.8 0 0 1 14.9 12.595v15.002a12.8 12.8 0 0 1-10.702 12.646l-45.952 7.629.026 45.363a12.8 12.8 0 0 1-9.83 12.442l-15.36 3.66a12.8 12.8 0 0 1-15.77-12.441V560.64l-41.114 6.86a12.8 12.8 0 0 1-14.899-12.62v-15.002a12.8 12.8 0 0 1 10.701-12.646l45.312-7.552v-44.134a12.8 12.8 0 0 1 9.83-12.468l15.36-3.635a12.8 12.8 0 0 1 15.412 9.472z" fill="#FFD469"></path><path d="M194.56 320h46.08Q256 320 256 335.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 448h46.08Q256 448 256 463.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 576h46.08Q256 576 256 591.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 704h46.08Q256 704 256 719.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36Z" fill="#3DA9D3"></path></symbol><symbol id="header-icon-gaoxiao" viewBox="0 0 1024 1024"><path d="M512 131.282c-210.288 0-380.718 170.43-380.718 380.718S301.712 892.718 512 892.718 892.718 722.288 892.718 512c0-209.841-170.43-380.718-380.718-380.718zm0 675.998c-132.359 0-239.511-102.715-239.511-229.744 0-110.697 107.126-42.64 239.511-42.64 132.359 0 239.511-65.825 239.511 42.614C751.065 704.118 643.912 807.253 512 807.253z" fill="#FFD46A"></path><path d="M512 807.28c-132.359 0-239.511-102.715-239.511-229.744 0-110.697 107.126-42.64 239.511-42.64 132.359 0 239.511-65.825 239.511 42.614C751.065 704.118 643.912 807.253 512 807.253z" fill="#FFF"></path><path d="M511.79 667.097c-61.571 0-112.955 30.877-126.687 72.651a220.554 220.554 0 0 0 253.794 0C624.3 698 572.915 667.097 511.79 667.097zM280.839 304.102a26.256 26.256 0 0 1 32.111-13.654l2.862 1.13 127.344 60.205a26.256 26.256 0 0 1 3.36 45.608l-2.966 1.706-122.224 60.206a26.256 26.256 0 0 1-25.863-45.607l2.652-1.497 73.44-36.207-78.192-36.943a26.256 26.256 0 0 1-13.653-32.112l1.129-2.835zm463.662 0a26.256 26.256 0 0 0-32.112-13.654l-2.836 1.13-127.37 60.205a26.256 26.256 0 0 0-3.334 45.608l2.94 1.706 122.224 60.206a26.256 26.256 0 0 0 25.889-45.607l-2.678-1.497-73.413-36.207 78.191-36.943a26.256 26.256 0 0 0 13.654-32.112l-1.155-2.835z" fill="#FD621D"></path></symbol><symbol viewBox="0 0 40 40" id="header-icon-mooc"><rect width="14" height="3" rx="1.5" transform="matrix(-.17365 .9848 -.98266 -.18541 17.38 20)" fill="#FFD778"></rect><rect width="14" height="3" rx="1.5" transform="matrix(-.17365 -.9848 .98681 -.16186 26.425 33.752)" fill="#FFD778"></rect><rect x="7" y="6" width="26.654" height="20.042" rx="2" fill="#7B78EA"></rect><rect x="4" y="23.815" width="32" height="3" rx="1.5" fill="#FFD778"></rect><path fill-rule="evenodd" clip-rule="evenodd" d="m24.638 15.197-5.43 3.671a.753.753 0 0 1-.59.113.756.756 0 0 1-.279-.13.8.8 0 0 1-.21-.235.82.82 0 0 1-.129-.442v-7.35a.854.854 0 0 1 .233-.583.767.767 0 0 1 .555-.24.715.715 0 0 1 .42.129l5.43 3.67a.832.832 0 0 1 .344.521.87.87 0 0 1-.105.624.79.79 0 0 1-.239.252Z" fill="#FFD778"></path></symbol>',28)])]))}});var yu={key:0,class:"bh-panel bh-categories-panel"},_u={class:"bh-cat-grid"},wu=["href","target"],xu={class:"bh-cat-svg","aria-hidden":"true"},Eu=["href"],Nu={class:"bh-cat-extra"},ku=["href","target"],Cu={class:"bh-cat-chip-svg","aria-hidden":"true"},Ou=["href"],Su={key:1,class:"bh-panel bh-live-panel"},Du={class:"bh-panel-head"},Vu={class:"bh-panel-body"},Tu={key:0,class:"bh-state-box"},Au={key:1,class:"bh-state-box"},Mu={key:2,class:"bh-state-box"},Ru={key:3,class:"bh-media-list"},Pu=["href","target"],Lu={class:"bh-live-avatar-wrap"},Iu=["src","alt"],Fu={class:"bh-live-info"},Hu={class:"bh-live-name"},$u={class:"bh-live-title"},Bu={class:"bh-panel-footer"},zu=["target"],Uu={key:2,class:"bh-panel bh-messages-panel"},ju=["href","target"],qu={key:0,class:"bh-row-badge"},Ku={key:3,class:"bh-panel bh-feed-panel"},Wu={class:"bh-panel-head"},Gu={class:"bh-panel-tabs"},Zu={class:"bh-panel-body"},Yu={key:0,class:"bh-state-box"},Ju={key:1,class:"bh-state-box"},Xu={key:2,class:"bh-state-box"},Qu={key:3,class:"bh-media-list"},e1=["href","target"],t1={key:0,class:"bh-thumb-wrap"},n1=["src","alt"],i1={key:0,class:"bh-thumb-badge"},o1={class:"bh-media-info"},r1={class:"bh-media-title"},s1={class:"bh-media-meta"},a1={class:"bh-media-author"},l1=["src"],c1=["title","aria-label","onClick"],u1={class:"bh-panel-footer"},d1=["target"],f1={key:4,class:"bh-panel bh-fav-panel"},h1={class:"bh-panel-head"},p1={key:0,class:"bh-state-box"},m1={key:1,class:"bh-fav-layout"},b1={class:"bh-fav-folders"},g1=["onClick"],v1={class:"bh-fav-folder-name"},y1={class:"bh-fav-folder-count"},_1={class:"bh-fav-items"},w1={key:0,class:"bh-state-box"},x1={key:1,class:"bh-state-box"},E1={key:2,class:"bh-media-list"},N1=["href","target"],k1={class:"bh-thumb-wrap"},C1=["src","alt"],O1={key:1,class:"bh-thumb-badge"},S1={class:"bh-media-info"},D1={class:"bh-media-title"},V1={class:"bh-media-meta"},T1={class:"bh-media-author"},A1={key:2,class:"bh-panel-footer"},M1=["href","target"],R1=["href","target"],P1={key:5,class:"bh-panel bh-feed-panel"},L1={class:"bh-panel-head"},I1={class:"bh-panel-title"},F1={class:"bh-panel-body"},H1={key:0,class:"bh-state-box"},$1={key:1,class:"bh-state-box"},B1={key:2,class:"bh-state-box"},z1={key:3,class:"bh-media-list"},U1=["href","target"],j1={class:"bh-thumb-wrap"},q1=["src","alt"],K1={key:1,class:"bh-thumb-badge"},W1={key:2,class:"bh-thumb-progress"},G1={class:"bh-media-info"},Z1={class:"bh-media-title"},Y1={class:"bh-media-meta"},J1={class:"bh-media-author"},X1=["onClick"],Q1={key:0,class:"bh-panel-footer"},ed=["target"],td=["target"],nd={key:6,class:"bh-panel bh-feed-panel"},id={class:"bh-panel-head"},od={class:"bh-panel-body"},rd={key:0,class:"bh-state-box"},sd={key:1,class:"bh-state-box"},ad={key:2,class:"bh-state-box"},ld={key:3,class:"bh-media-list"},cd=["href","target"],ud={class:"bh-thumb-wrap"},dd=["src","alt"],fd={key:1,class:"bh-thumb-badge"},hd={key:2,class:"bh-thumb-progress"},pd={class:"bh-media-info"},md={class:"bh-media-title"},bd={class:"bh-media-meta"},gd={class:"bh-media-author"},vd={class:"bh-panel-footer"},yd=["target"],_d={key:7,class:"bh-panel bh-upload-panel"},wd={class:"bh-upload-row"},xd=["href","target"],Ed={class:"bh-upload-icon"},Nd={class:"bh-upload-label"},No={__name:"FeedPopovers",props:{panel:{type:String,required:!0},user:{type:Object,required:!0},unread:{type:Object,required:!0},target:{type:String,default:"_self"},loading:{type:Boolean,default:!1},dynamicsTab:{type:String,default:"video"},dynamics:{type:Array,default:()=>[]},favFolders:{type:Array,default:()=>[]},activeFavId:{type:[Number,String,null],default:null},favItems:{type:Array,default:()=>[]},watchlater:{type:Array,default:()=>[]},history:{type:Array,default:()=>[]},liveList:{type:Array,default:()=>[]},addedWatchLater:{type:Object,default:()=>({})}},emits:["change-dynamics-tab","select-fav-folder","refresh","add-watchlater","remove-watchlater"],setup(e,{emit:t}){let n=e,i=t,o=K(""),r=_i(),s=pe(()=>{let m=o.value.trim().toLowerCase();return m?n.history.filter(f=>(f.title||"").toLowerCase().includes(m)||(f.authorName||"").toLowerCase().includes(m)):n.history}),a=pe(()=>n.user?.mid?`https://space.bilibili.com/${n.user.mid}/favlist`:"https://space.bilibili.com/"),d=pe(()=>n.activeFavId?`https://www.bilibili.com/list/ml${n.activeFavId}`:a.value);return(m,f)=>e.panel==="categories"?(g(),v("div",yu,[$(Rs),h("div",_u,[(g(!0),v(q,null,he(oe(Ds),c=>(g(),v("a",{key:c.name,class:"bh-cat-item",href:c.href,target:e.target},[(g(),v("svg",xu,[h("use",{href:"#"+c.icon},null,8,Eu)])),h("span",null,I(c.name),1)],8,wu))),128))]),h("div",Nu,[(g(!0),v(q,null,he(oe(Vs),c=>(g(),v("a",{key:c.name,class:"bh-cat-chip",href:c.href,target:e.target},[(g(),v("svg",Cu,[h("use",{href:"#"+c.icon},null,8,Ou)])),h("span",null,I(c.name),1)],8,ku))),128))])])):e.panel==="live"?(g(),v("div",Su,[h("div",Du,[f[13]||(f[13]=h("span",{class:"bh-panel-title"},"\u6B63\u5728\u76F4\u64AD",-1)),h("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u76F4\u64AD\u5217\u8868",onClick:f[0]||(f[0]=c=>i("refresh","live"))},[$(Q,{name:"refresh",size:15})])]),h("div",Vu,[e.user.isLogin?e.loading&&!e.liveList.length?(g(),v("div",Au,"\u6B63\u5728\u52A0\u8F7D\u5F00\u64AD\u5217\u8868...")):e.liveList.length?(g(),v("div",Ru,[(g(!0),v(q,null,he(e.liveList,c=>(g(),v("a",{key:c.roomid,class:"bh-live-item",href:c.url,target:e.target},[h("div",Lu,[c.face?(g(),v("img",{key:0,class:"bh-live-avatar",src:c.face,alt:c.uname,referrerpolicy:"no-referrer"},null,8,Iu)):W("v-if",!0),f[15]||(f[15]=h("span",{class:"bh-live-tag"},"LIVE",-1))]),h("div",Fu,[h("div",Hu,I(c.uname),1),h("div",$u,I(c.title||c.area),1)])],8,Pu))),128))])):(g(),v("div",Mu,"\u5173\u6CE8\u7684 UP \u4E3B\u6682\u65F6\u90FD\u6CA1\u6709\u5F00\u64AD")):(g(),v("div",Tu,[...f[14]||(f[14]=[h("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u5173\u6CE8\u7684\u5F00\u64AD\u4E3B\u64AD",-1),h("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),h("div",Bu,[h("a",{class:"bh-footer-link",href:"https://live.bilibili.com/",target:e.target},"\u524D\u5F80\u76F4\u64AD\u9996\u9875",8,zu)])])):e.panel==="messages"?(g(),v("div",Uu,[(g(!0),v(q,null,he(oe(Ts),c=>(g(),v("a",{key:c.key,class:"bh-menu-row",href:c.href,target:e.target},[h("span",null,I(c.label),1),e.unread[c.key]>0?(g(),v("span",qu,I(e.unread[c.key]>99?"99+":e.unread[c.key]),1)):W("v-if",!0)],8,ju))),128))])):e.panel==="dynamics"?(g(),v("div",Ku,[h("div",Wu,[h("div",Gu,[h("button",{type:"button",class:ue(["bh-panel-tab",{"is-active":e.dynamicsTab==="video"}]),onClick:f[1]||(f[1]=c=>i("change-dynamics-tab","video"))}," \u89C6\u9891\u52A8\u6001 ",2),h("button",{type:"button",class:ue(["bh-panel-tab",{"is-active":e.dynamicsTab==="all"}]),onClick:f[2]||(f[2]=c=>i("change-dynamics-tab","all"))}," \u7EFC\u5408 ",2),h("button",{type:"button",class:ue(["bh-panel-tab",{"is-active":e.dynamicsTab==="article"}]),onClick:f[3]||(f[3]=c=>i("change-dynamics-tab","article"))}," \u4E13\u680F ",2)]),h("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u52A8\u6001",onClick:f[4]||(f[4]=c=>i("refresh","dynamics"))},[$(Q,{name:"refresh",size:15})])]),h("div",Zu,[e.user.isLogin?e.loading&&!e.dynamics.length?(g(),v("div",Ju,"\u6B63\u5728\u52A0\u8F7D\u52A8\u6001...")):e.dynamics.length?(g(),v("div",Qu,[(g(!0),v(q,null,he(e.dynamics,c=>(g(),v("a",{key:c.id,class:"bh-media-card",href:c.url,target:e.target},[c.cover?(g(),v("div",t1,[h("img",{class:"bh-thumb-img",src:c.cover,alt:c.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,n1),c.duration?(g(),v("span",i1,I(c.duration),1)):W("v-if",!0)])):W("v-if",!0),h("div",o1,[h("div",r1,I(c.title),1),h("div",s1,[h("span",a1,[c.authorFace?(g(),v("img",{key:0,class:"bh-mini-avatar",src:c.authorFace,alt:"",referrerpolicy:"no-referrer"},null,8,l1)):W("v-if",!0),h("span",null,I(c.authorName),1)]),h("span",null,I(c.pubTime),1)])]),c.bvid?(g(),v("button",{key:1,type:"button",class:"bh-card-action",title:e.addedWatchLater[c.bvid]?"\u5DF2\u52A0\u5165\u7A0D\u540E\u518D\u770B":"\u52A0\u5165\u7A0D\u540E\u518D\u770B","aria-label":e.addedWatchLater[c.bvid]?"\u5DF2\u52A0\u5165\u7A0D\u540E\u518D\u770B":"\u52A0\u5165\u7A0D\u540E\u518D\u770B",onClick:Ye(w=>i("add-watchlater",c.bvid),["prevent","stop"])},[$(Q,{name:e.addedWatchLater[c.bvid]?"check":"plus",size:13},null,8,["name"])],8,c1)):W("v-if",!0)],8,e1))),128))])):(g(),v("div",Xu,"\u6682\u65E0\u6700\u65B0\u52A8\u6001")):(g(),v("div",Yu,[...f[16]||(f[16]=[h("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u5173\u6CE8 UP \u4E3B\u7684\u6700\u65B0\u52A8\u6001",-1),h("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),h("div",u1,[h("a",{class:"bh-footer-link",href:"https://t.bilibili.com/",target:e.target},"\u67E5\u770B\u5168\u90E8\u52A8\u6001",8,d1)])])):e.panel==="favorites"?(g(),v("div",f1,[h("div",h1,[f[17]||(f[17]=h("span",{class:"bh-panel-title"},"\u6211\u7684\u6536\u85CF",-1)),h("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u6536\u85CF",onClick:f[5]||(f[5]=c=>i("refresh","favorites"))},[$(Q,{name:"refresh",size:15})])]),e.user.isLogin?(g(),v("div",m1,[h("div",b1,[(g(!0),v(q,null,he(e.favFolders,c=>(g(),v("button",{key:c.id,type:"button",class:ue(["bh-fav-folder",{"is-active":c.id===e.activeFavId}]),onClick:w=>i("select-fav-folder",c.id)},[h("span",v1,I(c.title),1),h("span",y1,I(c.count),1)],10,g1))),128))]),h("div",_1,[e.loading&&!e.favItems.length?(g(),v("div",w1,"\u6B63\u5728\u52A0\u8F7D\u6536\u85CF\u5185\u5BB9...")):e.favItems.length?(g(),v("div",E1,[(g(!0),v(q,null,he(e.favItems,c=>(g(),v("a",{key:c.id,class:"bh-media-card",href:c.url,target:e.target},[h("div",k1,[c.cover?(g(),v("img",{key:0,class:"bh-thumb-img",src:c.cover,alt:c.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,C1)):W("v-if",!0),c.duration?(g(),v("span",O1,I(c.duration),1)):W("v-if",!0)]),h("div",S1,[h("div",D1,I(c.title),1),h("div",V1,[h("span",T1,I(c.authorName),1)])])],8,N1))),128))])):(g(),v("div",x1,"\u8BE5\u6536\u85CF\u5939\u6682\u65E0\u89C6\u9891"))])])):(g(),v("div",p1,[...f[18]||(f[18]=[h("div",null,"\u767B\u5F55\u540E\u7BA1\u7406\u4E0E\u6D4F\u89C8\u6536\u85CF\u5939",-1),h("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])])),e.user.isLogin?(g(),v("div",A1,[h("a",{class:"bh-footer-link",href:a.value,target:e.target},"\u67E5\u770B\u5168\u90E8",8,M1),h("a",{class:"bh-footer-link is-primary",href:d.value,target:e.target},"\u64AD\u653E\u5168\u90E8",8,R1)])):W("v-if",!0)])):e.panel==="watchlater"?(g(),v("div",P1,[h("div",L1,[h("span",I1,"\u7A0D\u540E\u518D\u770B\uFF08"+I(e.watchlater.length)+"\uFF09",1),h("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u7A0D\u540E\u518D\u770B",onClick:f[6]||(f[6]=c=>i("refresh","watchlater"))},[$(Q,{name:"refresh",size:15})])]),h("div",F1,[e.user.isLogin?e.loading&&!e.watchlater.length?(g(),v("div",$1,"\u6B63\u5728\u52A0\u8F7D\u7A0D\u540E\u518D\u770B...")):e.watchlater.length?(g(),v("div",z1,[(g(!0),v(q,null,he(e.watchlater,c=>(g(),v("a",{key:c.aid,class:"bh-media-card",href:c.url,target:e.target},[h("div",j1,[c.cover?(g(),v("img",{key:0,class:"bh-thumb-img",src:c.cover,alt:c.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,q1)):W("v-if",!0),c.duration?(g(),v("span",K1,I(c.duration),1)):W("v-if",!0),c.progressPercent>0?(g(),v("div",W1,[h("div",{class:"bh-thumb-progress-fill",style:He({width:c.progressPercent+"%"})},null,4)])):W("v-if",!0)]),h("div",G1,[h("div",Z1,I(c.title),1),h("div",Y1,[h("span",J1,I(c.authorName),1)])]),h("button",{type:"button",class:"bh-card-action",title:"\u4ECE\u7A0D\u540E\u518D\u770B\u79FB\u9664","aria-label":"\u4ECE\u7A0D\u540E\u518D\u770B\u79FB\u9664",onClick:Ye(w=>i("remove-watchlater",c.aid),["prevent","stop"])},[$(Q,{name:"close",size:13})],8,X1)],8,U1))),128))])):(g(),v("div",B1,"\u7A0D\u540E\u518D\u770B\u5217\u8868\u4E3A\u7A7A")):(g(),v("div",H1,[...f[19]||(f[19]=[h("div",null,"\u767B\u5F55\u540E\u540C\u6B65\u7A0D\u540E\u518D\u770B\u5217\u8868",-1),h("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),e.user.isLogin?(g(),v("div",Q1,[h("a",{class:"bh-footer-link",href:"https://www.bilibili.com/watchlater/#/list",target:e.target},"\u7BA1\u7406\u5217\u8868",8,ed),h("a",{class:"bh-footer-link is-primary",href:"https://www.bilibili.com/list/watchlater",target:e.target},"\u64AD\u653E\u5168\u90E8",8,td)])):W("v-if",!0)])):e.panel==="history"?(g(),v("div",nd,[h("div",id,[hi(h("input",{"onUpdate:modelValue":f[7]||(f[7]=c=>o.value=c),class:"bh-filter-input",type:"text",inputmode:"search",placeholder:"\u7B5B\u9009\u6700\u8FD1\u89C2\u770B\u7684\u89C6\u9891\u6216 UP \u4E3B...","aria-label":"\u7B5B\u9009\u5386\u53F2\u8BB0\u5F55",onKeydown:f[8]||(f[8]=(...c)=>oe(r).onKeydown&&oe(r).onKeydown(...c)),onKeypress:f[9]||(f[9]=(...c)=>oe(r).onKeypress&&oe(r).onKeypress(...c)),onKeyup:f[10]||(f[10]=(...c)=>oe(r).onKeyup&&oe(r).onKeyup(...c)),onBlur:f[11]||(f[11]=(...c)=>oe(r).onBlur&&oe(r).onBlur(...c))},null,544),[[vi,o.value]]),h("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u5386\u53F2\u8BB0\u5F55",onClick:f[12]||(f[12]=c=>i("refresh","history"))},[$(Q,{name:"refresh",size:15})])]),h("div",od,[e.user.isLogin?e.loading&&!e.history.length?(g(),v("div",sd,"\u6B63\u5728\u52A0\u8F7D\u5386\u53F2\u8BB0\u5F55...")):s.value.length?(g(),v("div",ld,[(g(!0),v(q,null,he(s.value,c=>(g(),v("a",{key:c.id,class:"bh-media-card",href:c.url,target:e.target},[h("div",ud,[c.cover?(g(),v("img",{key:0,class:"bh-thumb-img",src:c.cover,alt:c.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,dd)):W("v-if",!0),c.badge||c.duration?(g(),v("span",fd,I(c.badge||c.duration),1)):W("v-if",!0),c.progressPercent>0?(g(),v("div",hd,[h("div",{class:"bh-thumb-progress-fill",style:He({width:c.progressPercent+"%"})},null,4)])):W("v-if",!0)]),h("div",pd,[h("div",md,I(c.title),1),h("div",bd,[h("span",gd,I(c.authorName),1),h("span",null,I(c.progressText||c.viewTime),1)])])],8,cd))),128))])):(g(),v("div",ad,I(o.value?"\u6CA1\u6709\u5339\u914D\u7684\u5386\u53F2\u8BB0\u5F55":"\u6682\u65E0\u89C2\u770B\u5386\u53F2"),1)):(g(),v("div",rd,[...f[20]||(f[20]=[h("div",null,"\u767B\u5F55\u540E\u540C\u6B65\u4E91\u7AEF\u89C2\u770B\u5386\u53F2",-1),h("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),h("div",vd,[h("a",{class:"bh-footer-link",href:"https://www.bilibili.com/account/history",target:e.target},"\u67E5\u770B\u5168\u90E8\u5386\u53F2",8,yd)])])):e.panel==="upload"?(g(),v("div",_d,[h("div",wd,[(g(!0),v(q,null,he(oe(As),c=>(g(),v("a",{key:c.id,class:"bh-upload-tile",href:c.href,target:e.target},[h("span",Ed,[$(Q,{name:c.icon,size:24},null,8,["name"])]),h("span",Nd,I(c.label),1)],8,xd))),128))])])):W("v-if",!0)}};var kd={class:"bh-bar"},Cd={class:"bh-items"},Od=["data-blank"],Sd={key:1,class:"bh-search-slot"},Dd=["onMouseenter","data-bh-trigger","onMouseleave"],Vd=["href","target","onKeydown"],Td={key:0,class:"bh-logo-icon"},Ad=["onMouseenter","data-bh-trigger","onMouseleave"],Md=["href","target","title"],Rd=["src","alt"],Pd={key:1,class:"bh-avatar-skeleton","aria-hidden":"true"},Ld={key:2,class:"bh-avatar-login"},Id=["href","target"],Fd={key:0},Hd=["href","target","title","onClick","onKeydown"],$d={class:"bh-right-icon"},Bd={key:0,class:"bh-right-label"},zd={key:1,class:"bh-badge"},Ud=200,jd=200,qd=130,Ps={__name:"NavbarApp",props:{state:{type:Object,required:!0}},setup(e){let t=e,n=new Set(["blank1","blank2","blank3","blank4"]),i=K(null),o=K(null),r=Ze({dynamics:!1,favorites:!1,watchlater:!1,history:!1,live:!1}),s={dynamics:0,favorites:0,favItems:0,watchlater:0,history:0,live:0},a=K(!!vt()),d=K("video"),m=K([]),f=K([]),c=K(null),w=K([]),V=K([]),T=K([]),x=K([]),U=Ze({}),S=Ze({isLogin:!1,mid:0,uname:"",face:"",money:0,bcoin:0,level:0,isSenior:!1,currentExp:0,nextExp:0,isVip:!1,vipLabel:""}),B=K(null),M=Ze({reply:0,at:0,like:0,sys:0,dm:0,messagesTotal:0,dynamicsTotal:0}),ye=null,J=null,de=null,Ae=pe(()=>new Set(t.state.settings.hiddenItems||[])),we=pe(()=>(t.state.settings.itemOrder||[]).filter(l=>!Ae.value.has(l)).map(l=>n.has(l)?{id:l,kind:"blank"}:l==="search"?{id:l,kind:"search"}:zn[l]?{id:l,kind:"nav",...zn[l]}:rn[l]?{id:l,kind:"action",...rn[l]}:null).filter(Boolean)),F=pe(()=>t.state.settings.openInNewTab?"_blank":"_self"),X=pe(()=>t.state.hasBanner&&t.state.settings.transparentOnBanner),te=pe(()=>t.state.site.allowGlobalFixed&&t.state.settings.globalFixed),A=pe(()=>({"is-dark":t.state.isDark,"is-transparent":X.value,"is-fixed":te.value,"is-static":!te.value,"is-shadow":t.state.settings.shadow,"is-hidden":t.state.isHiddenFullscreen})),ne=pe(()=>({"--bh-height":`${t.state.settings.height||54}px`,"--bh-bounds-padding":`${t.state.settings.paddingPercent??4}%`,"--bh-search-width":`${t.state.settings.searchBarWidth??22}vw`}));function le(l){return l==="userInfo"?S.isLogin?`https://space.bilibili.com/${S.mid}`:"https://passport.bilibili.com/login":l==="favorites"&&S.mid?`https://space.bilibili.com/${S.mid}/favlist`:rn[l]?.href||"https://www.bilibili.com/"}function xe(l){return S.isLogin?l==="messages"?M.messagesTotal:l==="dynamics"?M.dynamicsTotal:0:0}function Ve(){clearTimeout(ye),ye=null}function ct(){clearTimeout(J),J=null}function Ie(){Jt(()=>{let l=i.value?.querySelector?.(".bh-item.is-open .bh-panel");if(!l)return;let b=yi(l),p=l.parentElement;p.style.setProperty("--bh-panel-width",l.offsetWidth+"px"),p.style.setProperty("--bh-panel-shift",(b||0)+"px")})}function Ee(l){o.value!==l&&(l&&!o.value?(document.addEventListener("keydown",u),window.addEventListener("resize",Ie)):!l&&o.value&&(document.removeEventListener("keydown",u),window.removeEventListener("resize",Ie)),o.value=l,l&&Ie())}function $t(l){if(Ve(),!o.value||J!==null)return;let b=l.relatedTarget?.closest?.("[data-bh-trigger]");J=setTimeout(()=>{J=null,Ee(null)},b?qd:jd)}function Ot(l){Ve(),ct(),o.value!==l&&(Ee(l),je(l,!1))}function ut(l){if(o.value===l){ct(),Ve();return}Ve(),ye=setTimeout(()=>{ye=null,Ot(l)},Ud)}function Ne(l,b){(b.key==="ArrowDown"||b.key===" ")&&(b.preventDefault(),o.value===l?(Ve(),ct(),Ee(null)):Ot(l))}function Bt(){M.dynamicsTotal=0,(S.isLogin||vt())&&wo(S.mid||vt())}function zt(l,b){if(b!=="local")return;let p=S.mid||vt();p&&l[wi(p)]&&(M.dynamicsTotal=0)}async function St(){try{let l=await cs();l&&(Object.assign(S,l),a.value=!1)}catch{}}async function Ue(){try{let l=await fs();if(Object.assign(S,l),a.value=!1,l.isLogin){t.state.site.isDynamic&&(M.dynamicsTotal=0,await wo(l.mid));let b=await _o(!1,l.mid);Object.assign(M,b),t.state.site.isDynamic&&(M.dynamicsTotal=0)}}catch{a.value=!1}}async function je(l,b=!1){if(!(!l||l==="categories"||l==="upload")){if(l==="messages"){if(!S.isLogin)return;try{let p=await _o(b,S.mid);Object.assign(M,p)}catch{}return}if(l==="userInfo"){if(!S.isLogin)return;try{B.value=await hs(b)}catch{}return}if(S.isLogin){if(l==="dynamics"){let p=++s.dynamics,y=d.value;M.dynamicsTotal=0,r.dynamics=!0;try{let _=await vs(y,b);if(s.dynamics===p&&d.value===y){m.value=_.items||[];let C=S.mid||vt();C&&_.baseline&&(Bn("unread"),Hn(C,_.baseline).catch(()=>{}))}}catch{}finally{s.dynamics===p&&(r.dynamics=!1)}return}if(l==="favorites"){let p=++s.favorites,y=s.favItems;r.favorites=!0;let _=!1;try{let C=await ys(S.mid,b);if(s.favorites!==p)return;if(f.value=C,C.length){let O=c.value&&C.some(k=>k.id===c.value)?c.value:C[0].id;c.value=O,_=!0,await yt(O,b)}else w.value=[]}catch{}finally{!_&&s.favorites===p&&s.favItems===y&&(r.favorites=!1)}return}if(l==="watchlater"){let p=++s.watchlater;r.watchlater=!0;try{let y=await ws(b);s.watchlater===p&&(V.value=y)}catch{}finally{s.watchlater===p&&(r.watchlater=!1)}return}if(l==="history"){let p=++s.history;r.history=!0;try{let y=await Ns(b);s.history===p&&(T.value=y)}catch{}finally{s.history===p&&(r.history=!1)}return}if(l==="live"){let p=++s.live;r.live=!0;try{let y=await ks(b);s.live===p&&(x.value=y)}catch{}finally{s.live===p&&(r.live=!1)}}}}}async function yt(l,b=!1){let p=++s.favItems;r.favorites=!0;try{let y=await _s(l,b);s.favItems===p&&c.value===l&&(w.value=y)}catch{s.favItems===p&&c.value===l&&(w.value=[])}finally{s.favItems===p&&(r.favorites=!1)}}async function R(l){d.value!==l&&(d.value=l,await je("dynamics",!1))}async function N(l){c.value!==l&&(c.value=l,w.value=[],await yt(l,!1))}async function P(l){if(!l||U[l])return;await xs(l)&&(U[l]=!0)}async function ke(l){await Es(l)&&(V.value=V.value.filter(p=>p.aid!==l))}function u(l){l.key==="Escape"&&o.value&&Ee(null)}return Qt(()=>{St(),chrome.storage?.onChanged?.addListener?.(zt),typeof requestIdleCallback=="function"?de=requestIdleCallback(()=>Ue()):de=setTimeout(()=>Ue(),80)}),An(()=>{Ve(),ct(),window.removeEventListener("resize",Ie),document.removeEventListener("keydown",u),chrome.runtime?.id&&chrome.storage?.onChanged?.removeListener?.(zt),typeof cancelIdleCallback=="function"&&de?cancelIdleCallback(de):clearTimeout(de)}),(l,b)=>(g(),v("header",{ref_key:"headerRef",ref:i,class:ue(["bh-root",A.value]),style:He(ne.value),"aria-label":"BewlyHeader \u81EA\u5B9A\u4E49\u5BFC\u822A\u680F"},[h("nav",kd,[b[4]||(b[4]=h("div",{class:"bh-pad bh-left-pad","aria-hidden":"true"},null,-1)),h("div",Cd,[(g(!0),v(q,null,he(we.value,p=>(g(),v(q,{key:p.id},[p.kind==="blank"?(g(),v("div",{key:0,class:"bh-blank","data-blank":p.id,"aria-hidden":"true"},null,8,Od)):p.kind==="search"?(g(),v("div",Sd,[$(Ss,{"open-in-new-tab":e.state.settings.openInNewTab,"is-video-page":e.state.site.isVideo},null,8,["open-in-new-tab","is-video-page"])])):p.kind==="nav"?(g(),v("div",{key:2,class:ue(["bh-item",{"is-open":o.value===p.id}]),onMouseenter:y=>p.hasPanel&&ut(p.id),"data-bh-trigger":p.hasPanel?p.id:null,onMouseleave:y=>p.hasPanel&&$t(y)},[h("a",{class:ue(["bh-nav-trigger",{"bh-logo-trigger":p.id==="logo"}]),href:p.href,target:F.value,onKeydown:y=>p.hasPanel&&Ne(p.id,y)},[p.id==="logo"?(g(),v("span",Td,[$(Q,{name:"logo",size:22})])):W("v-if",!0),h("span",null,I(p.label),1),p.hasPanel?(g(),en(Q,{key:1,name:"chevron",size:13,class:"bh-caret"})):W("v-if",!0)],42,Vd),$(Ln,{css:!1,onLeave:oe(In)},{default:Xt(()=>[p.hasPanel&&o.value===p.id?(g(),en(No,{key:0,panel:p.id,user:S,unread:M,target:F.value,loading:!!r[p.id],"live-list":x.value,onRefresh:b[0]||(b[0]=y=>je(y,!0))},null,8,["panel","user","unread","target","loading","live-list"])):W("v-if",!0)]),_:2},1032,["onLeave"])],42,Dd)):(g(),v("div",{key:3,class:ue(["bh-item",{"is-open":o.value===p.id}]),onMouseenter:y=>p.hasPanel&&ut(p.id),"data-bh-trigger":p.hasPanel?p.id:null,onMouseleave:y=>p.hasPanel&&$t(y)},[p.id==="userInfo"?(g(),v("a",{key:0,class:ue(["bh-avatar-btn",{"has-face":S.isLogin&&S.face}]),href:le("userInfo"),target:S.isLogin?F.value:"_self",title:S.isLogin?S.uname:a.value?"":"\u767B\u5F55 B \u7AD9",onKeydown:b[1]||(b[1]=y=>Ne("userInfo",y))},[S.isLogin&&S.face?(g(),v("img",{key:0,class:"bh-avatar-img",src:S.face,alt:S.uname,referrerpolicy:"no-referrer"},null,8,Rd)):a.value?(g(),v("span",Pd)):(g(),v("span",Ld,"\u767B\u5F55"))],42,Md)):p.id==="upload"?(g(),v("a",{key:1,class:ue(["bh-upload-btn",{"is-icon-only":e.state.settings.hideRightText}]),href:le("upload"),target:F.value,title:"\u6295\u7A3F",onKeydown:b[2]||(b[2]=y=>Ne("upload",y))},[$(Q,{name:"upload",size:16}),e.state.settings.hideRightText?W("v-if",!0):(g(),v("span",Fd,"\u6295\u7A3F"))],42,Id)):(g(),v("a",{key:2,class:ue(["bh-right-trigger",{"is-icon-only":e.state.settings.hideRightText}]),href:le(p.id),target:F.value,title:p.label,onClick:y=>p.id==="dynamics"&&Bt(),onKeydown:y=>p.hasPanel&&Ne(p.id,y)},[h("span",$d,[$(Q,{name:p.id,size:20},null,8,["name"])]),e.state.settings.hideRightText?W("v-if",!0):(g(),v("span",Bd,I(p.label),1)),xe(p.id)>0?(g(),v("span",zd,I(xe(p.id)>99?"99+":xe(p.id)),1)):W("v-if",!0)],42,Hd)),$(Ln,{css:!1,onLeave:oe(In)},{default:Xt(()=>[p.id==="userInfo"&&o.value==="userInfo"?(g(),en(Ms,{key:0,user:S,stat:B.value,theme:e.state.settings.theme,dark:e.state.isDark,target:F.value},null,8,["user","stat","theme","dark","target"])):p.hasPanel&&o.value===p.id?(g(),en(No,{key:1,panel:p.id,user:S,unread:M,target:F.value,loading:!!r[p.id],"dynamics-tab":d.value,dynamics:m.value,"fav-folders":f.value,"active-fav-id":c.value,"fav-items":w.value,watchlater:V.value,history:T.value,"added-watch-later":U,onChangeDynamicsTab:R,onSelectFavFolder:N,onRefresh:b[3]||(b[3]=y=>je(y,!0)),onAddWatchlater:P,onRemoveWatchlater:ke},null,8,["panel","user","unread","target","loading","dynamics-tab","dynamics","fav-folders","active-fav-id","fav-items","watchlater","history","added-watch-later"])):W("v-if",!0)]),_:2},1032,["onLeave"])],42,Ad))],64))),128))]),b[5]||(b[5]=h("div",{class:"bh-pad bh-right-pad","aria-hidden":"true"},null,-1))])],6))}};var xi=`:host {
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
  animation: bh-pop-in 300ms ease both;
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

.bh-avatar-btn.has-face {
  position: relative;
  z-index: 10031;
  overflow: visible;
  background: none;
  margin: 0 2px;
}

.bh-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  display: block;
  pointer-events: none;
  box-shadow: 0 0 0 1px var(--bh-surface);
  transition: transform 350ms ease;
}

.bh-item.is-open .bh-avatar-img {
  transform: translate(var(--bh-panel-shift, 0px), calc(var(--bh-height) / 2 + var(--bh-panel-gap))) scale(2.1);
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
  animation: bh-pop-in 300ms ease both;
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
  .bh-avatar-img,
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
  padding-top: 16px;
}

.bh-user-head.has-face {
  padding-top: 50px;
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
`;var Wd={"www.bilibili.com":"www","bilibili.com":"www","t.bilibili.com":"t","search.bilibili.com":"search","space.bilibili.com":"space","message.bilibili.com":"message"},Gd=["/blackboard/","/festival/","/activity/","/correspond/","/h5/","/player/"],Zd=["/read","/opus","/account/history","/history","/v/topic/detail","/watchlater/list"],Yd=/^\/(?:(?:zh-CN|zh-TW|zh-HK|zh-SG|en|ja|ko)\/)?(?:index\.html)?$/i;function Ls(e=window.location,t=window.self===window.top){if(!t)return{supported:!1,reason:"iframe"};let n=(e.hostname||"").toLowerCase(),i=e.pathname||"/",o=Wd[n];if(!o)return{supported:!1,reason:"host-excluded",hostname:n};if(o==="www"&&Gd.some(B=>i.startsWith(B)))return{supported:!1,reason:"path-excluded",siteId:o,hostname:n,pathname:i};let r=o==="www"&&Yd.test(i),s=o==="www"&&i.startsWith("/v/topic/detail"),a=o==="www"&&i.startsWith("/v/")&&!i.startsWith("/v/popular")&&!s,d=o==="space",m=o==="search",f=o==="message",c=o==="t",w=o==="www"&&(i.startsWith("/account/history")||i==="/history"||i.startsWith("/history/")),V=o==="www"&&(i.startsWith("/video/")||i.startsWith("/bangumi/play/")),T=!d&&!(o==="www"&&Zd.some(B=>i.startsWith(B))),x=r||d,U=a;return{supported:!0,siteId:o,hostname:n,pathname:i,isHome:r,isChannel:a,isSpace:d,isSearch:m,isMessage:f,isDynamic:c,isHistoryPage:w,isVideo:V,allowGlobalFixed:T,hasBannerImmediate:x,hasBannerCandidate:U,hasBanner:x||U}}function Is(e,t){return!e?.supported||!t?.enabled?!1:Array.isArray(t.enabledSites)&&t.enabledSites.includes(e.siteId)}function Fs(e=document){let t=e.querySelectorAll?.(".animated-banner video, .banner-img img, #banner_link, .international-header .bili-banner, .bili-header__banner");if(!t||!t.length)return!1;for(let n of t)if(n.style?.backgroundImage||n.getAttribute?.("src")||n.src||n.querySelector?.(".animated-banner, .banner-img img, video"))return!0;return!1}var Jd=[{id:"blank1",label:"\u5F39\u6027\u7A7A\u767D 1",desc:"\u6700\u5DE6\u4FA7\u5F39\u6027\u5360\u4F4D\uFF08\u9ED8\u8BA4\u9690\u85CF\uFF09",kind:"blank"},{id:"logo",label:"\u9996\u9875",desc:"B \u7AD9\u4E3B\u7AD9\u5165\u53E3",kind:"nav"},{id:"categories",label:"\u5206\u533A",desc:"\u5168\u7AD9\u5206\u533A\u5BFC\u822A\u7F51\u683C",kind:"nav"},{id:"bangumi",label:"\u756A\u5267",desc:"\u756A\u5267\u9891\u9053\u5165\u53E3",kind:"nav"},{id:"ranking",label:"\u6392\u884C\u699C",desc:"\u70ED\u95E8\u4E0E\u5168\u7AD9\u6392\u884C\u699C",kind:"nav"},{id:"live",label:"\u76F4\u64AD",desc:"\u76F4\u64AD\u5165\u53E3\u4E0E\u5173\u6CE8\u5F00\u64AD\u5217\u8868",kind:"nav"},{id:"game",label:"\u6E38\u620F\u4E2D\u5FC3",desc:"\u54D4\u54E9\u54D4\u54E9\u6E38\u620F\u4E2D\u5FC3",kind:"nav"},{id:"mall",label:"\u4F1A\u5458\u8D2D",desc:"\u5468\u8FB9\u4E0E\u6F2B\u5C55\u7968\u52A1",kind:"nav"},{id:"manga",label:"\u6F2B\u753B",desc:"\u54D4\u54E9\u54D4\u54E9\u6F2B\u753B",kind:"nav"},{id:"download",label:"\u4E0B\u8F7D\u5BA2\u6237\u7AEF",desc:"\u5BA2\u6237\u7AEF\u4E0B\u8F7D\u5165\u53E3",kind:"nav"},{id:"blank2",label:"\u5F39\u6027\u7A7A\u767D 2",desc:"\u5DE6\u4FA7\u5BFC\u822A\u4E0E\u641C\u7D22\u6846\u4E4B\u95F4\u7684\u5F39\u6027\u5360\u4F4D",kind:"blank"},{id:"search",label:"\u641C\u7D22\u6846",desc:"\u70ED\u641C\u3001\u641C\u7D22\u5386\u53F2\u4E0E\u5B9E\u65F6\u8054\u60F3",kind:"search"},{id:"blank3",label:"\u5F39\u6027\u7A7A\u767D 3",desc:"\u641C\u7D22\u6846\u4E0E\u53F3\u4FA7\u56FE\u6807\u4E4B\u95F4\u7684\u5F39\u6027\u5360\u4F4D",kind:"blank"},{id:"userInfo",label:"\u7528\u6237\u5934\u50CF",desc:"\u4E2A\u4EBA\u8D44\u4EA7\u5361\u7247\u4E0E\u8D26\u53F7\u7BA1\u7406",kind:"action"},{id:"vip",label:"\u5927\u4F1A\u5458",desc:"\u5927\u4F1A\u5458\u4E2D\u5FC3\u5165\u53E3",kind:"action"},{id:"messages",label:"\u6D88\u606F",desc:"\u672A\u8BFB\u6570\u63D0\u9192\u4E0E\u5206\u7C7B\u76F4\u8FBE",kind:"action"},{id:"dynamics",label:"\u52A8\u6001",desc:"\u5173\u6CE8 UP \u52A8\u6001\u56FE\u6587\u6D41",kind:"action"},{id:"favorites",label:"\u6536\u85CF",desc:"\u6536\u85CF\u5939\u5206\u7C7B\u4E0E\u89C6\u9891\u5217\u8868",kind:"action"},{id:"watchlater",label:"\u7A0D\u540E\u518D\u770B",desc:"\u5F85\u770B\u5217\u8868\u4E0E\u5FEB\u6377\u79FB\u9664",kind:"action"},{id:"history",label:"\u5386\u53F2",desc:"\u89C2\u770B\u5386\u53F2\u4E0E\u8FDB\u5EA6\u6761\u7B5B\u9009",kind:"action"},{id:"upload",label:"\u6295\u7A3F",desc:"\u521B\u4F5C\u4E2D\u5FC3\u4E0E\u6295\u7A3F\u5FEB\u6377\u5165\u53E3",kind:"action"},{id:"blank4",label:"\u5F39\u6027\u7A7A\u767D 4",desc:"\u6700\u53F3\u4FA7\u5F39\u6027\u5360\u4F4D\uFF08\u9ED8\u8BA4\u9690\u85CF\uFF09",kind:"blank"}],Xd=[{id:"www",label:"\u4E3B\u7AD9",desc:"\u9996\u9875\u3001\u89C6\u9891\u3001\u756A\u5267\u3001\u5206\u533A\u3001\u6392\u884C\u699C\u4E0E\u4E13\u680F"},{id:"t",label:"\u52A8\u6001\u9875",desc:"t.bilibili.com \u5173\u6CE8\u52A8\u6001\u6D41"},{id:"search",label:"\u641C\u7D22\u9875",desc:"search.bilibili.com \u641C\u7D22\u7ED3\u679C\u9875"},{id:"space",label:"\u4E2A\u4EBA\u7A7A\u95F4",desc:"space.bilibili.com UP \u4E3B\u4E0E\u4E2A\u4EBA\u4E3B\u9875"},{id:"message",label:"\u6D88\u606F\u4E2D\u5FC3",desc:"message.bilibili.com \u4E92\u52A8\u6D88\u606F\u4E0E\u79C1\u4FE1"}],Un=Jd.map(e=>e.id),ko=new Set(Un),Qd=new Set(Xd.map(e=>e.id)),$s=new Set(["blank1","blank2","blank3","blank4"]),me={enabled:!0,theme:"auto",transparentOnBanner:!0,globalFixed:!0,shadow:!0,height:54,paddingPercent:4,searchBarWidth:22,hideRightText:!1,hideFixedChannel:!0,disableHoverPreview:!1,openInNewTab:!1,itemOrder:[...Un],hiddenItems:["blank1","blank4","game","mall","manga","download","vip"],enabledSites:["www","t","search","space","message"]};function Hs(e,t){let n=new Set,i=new Set(t),o=[];if(Array.isArray(e))for(let r of e)typeof r=="string"&&i.has(r)&&!n.has(r)&&(n.add(r),o.push(r));for(let r of t)n.has(r)||o.push(r);return o}function Bs(e,t,n){if(!Array.isArray(e))return[...n];let i=new Set,o=[];for(let r of e)typeof r=="string"&&t.has(r)&&!i.has(r)&&(i.add(r),o.push(r));return o}function zs(e){return Array.isArray(e.itemOrder)&&e.itemOrder.includes("blank4")}function ef(e){if(zs(e))return Hs(e.itemOrder,Un);if(Array.isArray(e.itemOrder)||Array.isArray(e.leftOrder)||Array.isArray(e.rightOrder)){let n=(Array.isArray(e.itemOrder)?e.itemOrder:[...e.leftOrder||[],"search",...e.rightOrder||[]]).filter(o=>typeof o=="string"&&ko.has(o)&&!$s.has(o)),i=n.indexOf("search");if(i>=0){let o=n.slice(0,i),r=n.slice(i+1);return Hs(["blank1",...o,"blank2","search","blank3",...r,"blank4"],Un)}}return[...Un]}function tf(e){if(zs(e))return Bs(e.hiddenItems,ko,me.hiddenItems);if(!Array.isArray(e.hiddenItems))return[...me.hiddenItems];let t=e.hiddenItems.filter(n=>typeof n=="string"&&ko.has(n)&&!$s.has(n));return e.showSearch===!1&&!t.includes("search")&&t.push("search"),[...new Set(["blank1","blank4",...t])]}function Ei(e={}){let t=Number(e.height),n=Number(e.paddingPercent),i=Number(e.searchBarWidth),o=e.theme==="light"||e.theme==="dark"?e.theme:"auto";return{enabled:typeof e.enabled=="boolean"?e.enabled:me.enabled,theme:o,transparentOnBanner:typeof e.transparentOnBanner=="boolean"?e.transparentOnBanner:me.transparentOnBanner,globalFixed:typeof e.globalFixed=="boolean"?e.globalFixed:me.globalFixed,shadow:typeof e.shadow=="boolean"?e.shadow:me.shadow,height:t>=48&&t<=64?t:me.height,paddingPercent:Number.isFinite(n)&&n>=0&&n<=15?n:me.paddingPercent,searchBarWidth:Number.isFinite(i)&&i>=10&&i<=45?i:me.searchBarWidth,hideRightText:typeof e.hideRightText=="boolean"?e.hideRightText:me.hideRightText,disableHoverPreview:e.disableHoverPreview===!0,hideFixedChannel:typeof e.hideFixedChannel=="boolean"?e.hideFixedChannel:me.hideFixedChannel,openInNewTab:typeof e.openInNewTab=="boolean"?e.openInNewTab:me.openInNewTab,itemOrder:ef(e),hiddenItems:tf(e),enabledSites:Bs(e.enabledSites,Qd,me.enabledSites)}}function Us(e,t){let n={},i=!1;function o(r,s){if(i||s!=="sync")return;let a={},d=!1;for(let m of Object.keys(me))r[m]&&(a[m]=r[m].newValue??me[m],d=!0);d&&(n?Object.assign(n,a):e(a))}return chrome.storage.onChanged.addListener(o),chrome.storage.sync.get(me,r=>{if(i)return;let s=chrome.runtime.lastError,a=Ei({...me,...r,...n});n=null,s?t?.():e(a)}),()=>{i=!0,chrome.runtime?.id&&chrome.storage.onChanged.removeListener(o)}}var Co="bewly-header-v3-host",nf="bewly-header-v3-sentinel",Oo=chrome.runtime.getManifest().version;function js(e){if(e==="dark")return!0;if(e==="light")return!1;let t=document.documentElement;return t?.classList?.contains("dark")||t?.classList?.contains("bili_dark")||t?.getAttribute("data-dark")==="true"||t?.getAttribute("data-theme")==="dark"||document.body?.classList?.contains("dark")?!0:!!window.matchMedia?.("(prefers-color-scheme: dark)").matches}function of(){if(document.fullscreenElement)return!0;let e=document.documentElement,t=document.body;return!!(e?.classList?.contains("player-full-win")||t?.classList?.contains("player-full-win")||t?.classList?.contains("webscreen-fix")||t?.classList?.contains("bpx-state-web-fullscreen"))}function rf(){let e=Ls();if(!e.supported)return{version:Oo,dispose(){}};let t=Ze({site:e,settings:Ei(me),hasBanner:e.hasBannerImmediate,isDark:js("auto"),isHiddenFullscreen:!1}),n=!1,i=!1,o=null,r=null,s=null,a=null,d=null;function m(){clearTimeout(d),d=null}function f(){if(m(),e.hasBannerImmediate){t.hasBanner=!0;return}if(!e.hasBannerCandidate){t.hasBanner=!1;return}let S=0,B=6,M=()=>{if(!(n||!i)){if(Fs(document)){t.hasBanner=!0,d=null;return}S+=1,S<B?d=setTimeout(M,250):(t.hasBanner=!1,d=null)}};M()}function c(){t.isDark=js(t.settings.theme)}function w(){t.isHiddenFullscreen=of()}function V(){if(n||i)return;if(!document.body){document.addEventListener("DOMContentLoaded",V,{once:!0});return}document.getElementById(Co)?.remove(),r=document.createElement("div"),r.id=Co;let S=r.attachShadow({mode:"open"});if(typeof CSSStyleSheet=="function"&&Array.isArray(S.adoptedStyleSheets))try{let M=new CSSStyleSheet;M.replaceSync(xi),S.adoptedStyleSheets=[M]}catch{let M=document.createElement("style");M.textContent=xi,S.append(M)}else{let M=document.createElement("style");M.textContent=xi,S.append(M)}let B=document.createElement("div");S.append(B),document.body.insertAdjacentElement("beforeend",r),o=ss(Ps,{state:t}),o.mount(B),i=!0,c(),w(),f(),s=window.matchMedia?.("(prefers-color-scheme: dark)"),s?.addEventListener?.("change",c),document.addEventListener("fullscreenchange",w),typeof MutationObserver=="function"&&document.documentElement&&(a=new MutationObserver(()=>{c(),w()}),a.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-dark","data-theme"]}),e.isVideo&&document.body&&a.observe(document.body,{attributes:!0,attributeFilter:["class"]}))}function T(){m(),document.removeEventListener("DOMContentLoaded",V),document.removeEventListener("fullscreenchange",w),s?.removeEventListener?.("change",c),s=null,a?.disconnect(),a=null,o&&(o.unmount(),o=null),r?.remove(),r=null,i=!1}function x(S){if(n)return;let B=Ei({...t.settings,...S});Object.assign(t.settings,B),Is(e,t.settings)?(c(),V()):T()}let U=Us(x,()=>{console.warn("BewlyHeader \u65E0\u6CD5\u8BFB\u53D6\u8BBE\u7F6E\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u503C\u3002"),x(me)});return{version:Oo,dispose(){n=!0,U(),T()}}}var qs=window.__BILI_HF_CONTENT__;if(qs?.version!==Oo){qs?.dispose?.(),document.getElementById?.(Co)?.remove(),document.getElementById?.(nf)?.remove();for(let e of["hide-promo","hide-download","hide-right-text","hide-fixed-channel","motion"])document.documentElement?.removeAttribute("data-bili-hf-"+e);window.__BILI_HF_CONTENT__=rf()}})();
