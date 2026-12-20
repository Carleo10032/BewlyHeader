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
**/function jt(e){let t=Object.create(null);for(let n of e.split(","))t[n]=1;return n=>n in t}var te={},At=[],qe=()=>{},Mi=()=>!1,qt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),dn=e=>e.startsWith("onUpdate:"),Ne=Object.assign,Gn=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},ta=Object.prototype.hasOwnProperty,X=(e,t)=>ta.call(e,t),j=Array.isArray,Mt=e=>Yn(e)==="[object Map]",Zn=e=>Yn(e)==="[object Set]";var ee=e=>typeof e=="function",fe=e=>typeof e=="string",Ke=e=>typeof e=="symbol",ce=e=>e!==null&&typeof e=="object",Ri=e=>(ce(e)||ee(e))&&ee(e.then)&&ee(e.catch),Ir=Object.prototype.toString,Yn=e=>Ir.call(e),Pi=e=>Yn(e).slice(8,-1),Jn=e=>Yn(e)==="[object Object]",Xn=e=>fe(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Kt=jt(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");var Qn=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},na=/-\w/g,He=Qn(e=>e.replace(na,t=>t.slice(1).toUpperCase())),ia=/\B([A-Z])/g,mt=Qn(e=>e.replace(ia,"-$1").toLowerCase()),fn=Qn(e=>e.charAt(0).toUpperCase()+e.slice(1)),hn=Qn(e=>e?`on${fn(e)}`:""),rt=(e,t)=>!Object.is(e,t),Wt=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},ei=(e,t,n,i=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:i,value:n})},pn=e=>{let t=parseFloat(e);return isNaN(t)?e:t},Li=e=>{let t=fe(e)?Number(e):NaN;return isNaN(t)?e:t},Lr,mn=()=>Lr||(Lr=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function $e(e){if(j(e)){let t={};for(let n=0;n<e.length;n++){let i=e[n],r=fe(i)?aa(i):$e(i);if(r)for(let o in r)t[o]=r[o]}return t}else if(fe(e)||ce(e))return e}var ra=/;(?![^(]*\))/g,oa=/:([^]+)/,sa=/\/\*[^]*?\*\//g;function aa(e){let t={};return e.replace(sa,"").split(ra).forEach(n=>{if(n){let i=n.split(oa);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function ue(e){let t="";if(fe(e))t=e;else if(j(e))for(let n=0;n<e.length;n++){let i=ue(e[n]);i&&(t+=i+" ")}else if(ce(e))for(let n in e)e[n]&&(t+=n+" ");return t.trim()}var Fr="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Hr=jt(Fr),la=jt(Fr+",async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function ti(e){return!!e||e===""}var $r=e=>!!(e&&e.__v_isRef===!0),$=e=>fe(e)?e:e==null?"":j(e)||ce(e)&&(e.toString===Ir||!ee(e.toString))?$r(e)?$(e.value):JSON.stringify(e,zr,2):String(e),zr=(e,t)=>$r(t)?zr(e,t.value):Mt(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[i,r],o)=>(n[Ai(i,o)+" =>"]=r,n),{})}:Zn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Ai(n))}:Ke(t)?Ai(t):ce(t)&&!j(t)&&!Jn(t)?String(t):t,Ai=(e,t="")=>{var n;return Ke(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ca(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var Ae,yn=class{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Ae,!t&&Ae&&(this.index=(Ae.scopes||(Ae.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){let n=Ae;try{return Ae=this,t()}finally{Ae=n}}}on(){++this._on===1&&(this.prevScope=Ae,Ae=this)}off(){this._on>0&&--this._on===0&&(Ae=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,i=this.scopes.length;n<i;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){let r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}};function jr(){return Ae}var le;var Ii=new WeakSet,Zt=class{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ae&&Ae.active&&Ae.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ii.has(this)&&(Ii.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Kr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Br(this),Wr(this);let t=le,n=We;le=this,We=!0;try{return this.fn()}finally{Gr(this),le=t,We=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Yi(t);this.deps=this.depsTail=void 0,Br(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ii.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){$i(this)&&this.run()}get dirty(){return $i(this)}},qr=0,gn,vn;function Kr(e,t=!1){if(e.flags|=8,t){e.next=vn,vn=e;return}e.next=gn,gn=e}function Gi(){qr++}function Zi(){if(--qr>0)return;if(vn){let t=vn;for(vn=void 0;t;){let n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;gn;){let t=gn;for(gn=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){e||(e=i)}t=n}}if(e)throw e}function Wr(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Gr(e){let t,n=e.depsTail,i=n;for(;i;){let r=i.prevDep;i.version===-1?(i===n&&(n=r),Yi(i),ua(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}e.deps=t,e.depsTail=n}function $i(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Zr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Zr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===_n)||(e.globalVersion=_n,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!$i(e))))return;e.flags|=2;let t=e.dep,n=le,i=We;le=e,We=!0;try{Wr(e);let r=e.fn(e._value);(t.version===0||rt(r,e._value))&&(e.flags|=128,e._value=r,t.version++)}catch(r){throw t.version++,r}finally{le=n,We=i,Gr(e),e.flags&=-3}}function Yi(e,t=!1){let{dep:n,prevSub:i,nextSub:r}=e;if(i&&(i.nextSub=r,e.prevSub=void 0),r&&(r.prevSub=i,e.nextSub=void 0),n.subs===e&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let o=n.computed.deps;o;o=o.nextDep)Yi(o,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function ua(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var We=!0,Yr=[];function gt(){Yr.push(We),We=!1}function vt(){let e=Yr.pop();We=e===void 0?!0:e}function Br(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let n=le;le=void 0;try{t()}finally{le=n}}}var _n=0,zi=class{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},wn=class{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!le||!We||le===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==le)n=this.activeLink=new zi(le,this),le.deps?(n.prevDep=le.depsTail,le.depsTail.nextDep=n,le.depsTail=n):le.deps=le.depsTail=n,Jr(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=le.depsTail,n.nextDep=void 0,le.depsTail.nextDep=n,le.depsTail=n,le.deps===n&&(le.deps=i)}return n}trigger(t){this.version++,_n++,this.notify(t)}notify(t){Gi();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Zi()}}};function Jr(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)Jr(i)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var Bi=new WeakMap,Pt=Symbol(""),Ui=Symbol(""),xn=Symbol("");function ye(e,t,n){if(We&&le){let i=Bi.get(e);i||Bi.set(e,i=new Map);let r=i.get(n);r||(i.set(n,r=new wn),r.map=i,r.key=n),r.track()}}function ot(e,t,n,i,r,o){let a=Bi.get(e);if(!a){_n++;return}let l=u=>{u&&u.trigger()};if(Gi(),t==="clear")a.forEach(l);else{let u=j(e),m=u&&Xn(n);if(u&&n==="length"){let f=Number(i);a.forEach((c,y)=>{(y==="length"||y===xn||!Ke(y)&&y>=f)&&l(c)})}else switch((n!==void 0||a.has(void 0))&&l(a.get(n)),m&&l(a.get(xn)),t){case"add":u?m&&l(a.get("length")):(l(a.get(Pt)),Mt(e)&&l(a.get(Ui)));break;case"delete":u||(l(a.get(Pt)),Mt(e)&&l(a.get(Ui)));break;case"set":Mt(e)&&l(a.get(Pt));break}}Zi()}function Gt(e){let t=J(e);return t===e?t:(ye(t,"iterate",xn),Me(e)?t:t.map(ge))}function Nn(e){return ye(e=J(e),"iterate",xn),e}var da={__proto__:null,[Symbol.iterator](){return Fi(this,Symbol.iterator,ge)},concat(...e){return Gt(this).concat(...e.map(t=>j(t)?Gt(t):t))},entries(){return Fi(this,"entries",e=>(e[1]=ge(e[1]),e))},every(e,t){return bt(this,"every",e,t,void 0,arguments)},filter(e,t){return bt(this,"filter",e,t,n=>n.map(ge),arguments)},find(e,t){return bt(this,"find",e,t,ge,arguments)},findIndex(e,t){return bt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return bt(this,"findLast",e,t,ge,arguments)},findLastIndex(e,t){return bt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return bt(this,"forEach",e,t,void 0,arguments)},includes(...e){return Hi(this,"includes",e)},indexOf(...e){return Hi(this,"indexOf",e)},join(e){return Gt(this).join(e)},lastIndexOf(...e){return Hi(this,"lastIndexOf",e)},map(e,t){return bt(this,"map",e,t,void 0,arguments)},pop(){return bn(this,"pop")},push(...e){return bn(this,"push",e)},reduce(e,...t){return Ur(this,"reduce",e,t)},reduceRight(e,...t){return Ur(this,"reduceRight",e,t)},shift(){return bn(this,"shift")},some(e,t){return bt(this,"some",e,t,void 0,arguments)},splice(...e){return bn(this,"splice",e)},toReversed(){return Gt(this).toReversed()},toSorted(e){return Gt(this).toSorted(e)},toSpliced(...e){return Gt(this).toSpliced(...e)},unshift(...e){return bn(this,"unshift",e)},values(){return Fi(this,"values",ge)}};function Fi(e,t,n){let i=Nn(e),r=i[t]();return i!==e&&!Me(e)&&(r._next=r.next,r.next=()=>{let o=r._next();return o.done||(o.value=n(o.value)),o}),r}var fa=Array.prototype;function bt(e,t,n,i,r,o){let a=Nn(e),l=a!==e&&!Me(e),u=a[t];if(u!==fa[t]){let c=u.apply(e,o);return l?ge(c):c}let m=n;a!==e&&(l?m=function(c,y){return n.call(this,ge(c),y,e)}:n.length>2&&(m=function(c,y){return n.call(this,c,y,e)}));let f=u.call(a,m,i);return l&&r?r(f):f}function Ur(e,t,n,i){let r=Nn(e),o=n;return r!==e&&(Me(e)?n.length>3&&(o=function(a,l,u){return n.call(this,a,l,u,e)}):o=function(a,l,u){return n.call(this,a,ge(l),u,e)}),r[t](o,...i)}function Hi(e,t,n){let i=J(e);ye(i,"iterate",xn);let r=i[t](...n);return(r===-1||r===!1)&&kn(n[0])?(n[0]=J(n[0]),i[t](...n)):r}function bn(e,t,n=[]){gt(),Gi();let i=J(e)[t].apply(e,n);return Zi(),vt(),i}var ha=jt("__proto__,__v_isRef,__isVue"),Xr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ke));function pa(e){Ke(e)||(e=String(e));let t=J(this);return ye(t,"has",e),t.hasOwnProperty(e)}var oi=class{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,i){if(n==="__v_skip")return t.__v_skip;let r=this._isReadonly,o=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return o;if(n==="__v_raw")return i===(r?o?Ea:to:o?eo:Qr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;let a=j(t);if(!r){let u;if(a&&(u=da[n]))return u;if(n==="hasOwnProperty")return pa}let l=Reflect.get(t,n,_e(t)?t:i);if((Ke(n)?Xr.has(n):ha(n))||(r||ye(t,"get",n),o))return l;if(_e(l)){let u=a&&Xn(n)?l:l.value;return r&&ce(u)?ai(u):u}return ce(l)?r?ai(l):lt(l):l}},si=class extends oi{constructor(t=!1){super(!1,t)}set(t,n,i,r){let o=t[n];if(!this._isShallow){let u=at(o);if(!Me(i)&&!at(i)&&(o=J(o),i=J(i)),!j(t)&&_e(o)&&!_e(i))return u||(o.value=i),!0}let a=j(t)&&Xn(n)?Number(n)<t.length:X(t,n),l=Reflect.set(t,n,i,_e(t)?t:r);return t===J(r)&&(a?rt(i,o)&&ot(t,"set",n,i,o):ot(t,"add",n,i)),l}deleteProperty(t,n){let i=X(t,n),r=t[n],o=Reflect.deleteProperty(t,n);return o&&i&&ot(t,"delete",n,void 0,r),o}has(t,n){let i=Reflect.has(t,n);return(!Ke(n)||!Xr.has(n))&&ye(t,"has",n),i}ownKeys(t){return ye(t,"iterate",j(t)?"length":Pt),Reflect.ownKeys(t)}},ji=class extends oi{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}},ma=new si,ba=new ji,ga=new si(!0);var qi=e=>e,ni=e=>Reflect.getPrototypeOf(e);function va(e,t,n){return function(...i){let r=this.__v_raw,o=J(r),a=Mt(o),l=e==="entries"||e===Symbol.iterator&&a,u=e==="keys"&&a,m=r[e](...i),f=n?qi:t?En:ge;return!t&&ye(o,"iterate",u?Ui:Pt),{next(){let{value:c,done:y}=m.next();return y?{value:c,done:y}:{value:l?[f(c[0]),f(c[1])]:f(c),done:y}},[Symbol.iterator](){return this}}}}function ii(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function ya(e,t){let n={get(r){let o=this.__v_raw,a=J(o),l=J(r);e||(rt(r,l)&&ye(a,"get",r),ye(a,"get",l));let{has:u}=ni(a),m=t?qi:e?En:ge;if(u.call(a,r))return m(o.get(r));if(u.call(a,l))return m(o.get(l));o!==a&&o.get(r)},get size(){let r=this.__v_raw;return!e&&ye(J(r),"iterate",Pt),r.size},has(r){let o=this.__v_raw,a=J(o),l=J(r);return e||(rt(r,l)&&ye(a,"has",r),ye(a,"has",l)),r===l?o.has(r):o.has(r)||o.has(l)},forEach(r,o){let a=this,l=a.__v_raw,u=J(l),m=t?qi:e?En:ge;return!e&&ye(u,"iterate",Pt),l.forEach((f,c)=>r.call(o,m(f),m(c),a))}};return Ne(n,e?{add:ii("add"),set:ii("set"),delete:ii("delete"),clear:ii("clear")}:{add(r){!t&&!Me(r)&&!at(r)&&(r=J(r));let o=J(this);return ni(o).has.call(o,r)||(o.add(r),ot(o,"add",r,r)),this},set(r,o){!t&&!Me(o)&&!at(o)&&(o=J(o));let a=J(this),{has:l,get:u}=ni(a),m=l.call(a,r);m||(r=J(r),m=l.call(a,r));let f=u.call(a,r);return a.set(r,o),m?rt(o,f)&&ot(a,"set",r,o,f):ot(a,"add",r,o),this},delete(r){let o=J(this),{has:a,get:l}=ni(o),u=a.call(o,r);u||(r=J(r),u=a.call(o,r));let m=l?l.call(o,r):void 0,f=o.delete(r);return u&&ot(o,"delete",r,void 0,m),f},clear(){let r=J(this),o=r.size!==0,a=void 0,l=r.clear();return o&&ot(r,"clear",void 0,void 0,a),l}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=va(r,e,t)}),n}function Ji(e,t){let n=ya(e,t);return(i,r,o)=>r==="__v_isReactive"?!e:r==="__v_isReadonly"?e:r==="__v_raw"?i:Reflect.get(X(n,r)&&r in i?n:i,r,o)}var _a={get:Ji(!1,!1)},wa={get:Ji(!1,!0)},xa={get:Ji(!0,!1)};var Qr=new WeakMap,eo=new WeakMap,to=new WeakMap,Ea=new WeakMap;function Na(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function ka(e){return e.__v_skip||!Object.isExtensible(e)?0:Na(Pi(e))}function lt(e){return at(e)?e:Qi(e,!1,ma,_a,Qr)}function Xi(e){return Qi(e,!1,ga,wa,eo)}function ai(e){return Qi(e,!0,ba,xa,to)}function Qi(e,t,n,i,r){if(!ce(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;let o=ka(e);if(o===0)return e;let a=r.get(e);if(a)return a;let l=new Proxy(e,o===2?i:n);return r.set(e,l),l}function Ct(e){return at(e)?Ct(e.__v_raw):!!(e&&e.__v_isReactive)}function at(e){return!!(e&&e.__v_isReadonly)}function Me(e){return!!(e&&e.__v_isShallow)}function kn(e){return e?!!e.__v_raw:!1}function J(e){let t=e&&e.__v_raw;return t?J(t):e}function er(e){return!X(e,"__v_skip")&&Object.isExtensible(e)&&ei(e,"__v_skip",!0),e}var ge=e=>ce(e)?lt(e):e,En=e=>ce(e)?ai(e):e;function _e(e){return e?e.__v_isRef===!0:!1}function q(e){return Ca(e,!1)}function Ca(e,t){return _e(e)?e:new Ki(e,t)}var Ki=class{constructor(t,n){this.dep=new wn,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:J(t),this._value=n?t:ge(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){let n=this._rawValue,i=this.__v_isShallow||Me(t)||at(t);t=i?t:J(t),rt(t,n)&&(this._rawValue=t,this._value=i?t:ge(t),this.dep.trigger())}};function oe(e){return _e(e)?e.value:e}var Oa={get:(e,t,n)=>t==="__v_raw"?e:oe(Reflect.get(e,t,n)),set:(e,t,n,i)=>{let r=e[t];return _e(r)&&!_e(n)?(r.value=n,!0):Reflect.set(e,t,n,i)}};function ci(e){return Ct(e)?e:new Proxy(e,Oa)}var Wi=class{constructor(t,n,i){this.fn=t,this.setter=n,this._value=void 0,this.dep=new wn(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=_n-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&le!==this)return Kr(this,!0),!0}get value(){let t=this.dep.track();return Zr(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}};function no(e,t,n=!1){let i,r;return ee(e)?i=e:(i=e.get,r=e.set),new Wi(i,r,n)}var ri={},li=new WeakMap,Rt;function io(e,t=!1,n=Rt){if(n){let i=li.get(n);i||li.set(n,i=[]),i.push(e)}}function ro(e,t,n=te){let{immediate:i,deep:r,once:o,scheduler:a,augmentJob:l,call:u}=n,m=M=>{(n.onWarn||ca)("Invalid watch source: ",M,"A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.")},f=M=>r?M:Me(M)||r===!1||r===0?st(M,1):st(M),c,y,E,k,x=!1,L=!1;if(_e(e)?(y=()=>e.value,x=Me(e)):Ct(e)?(y=()=>f(e),x=!0):j(e)?(L=!0,x=e.some(M=>Ct(M)||Me(M)),y=()=>e.map(M=>{if(_e(M))return M.value;if(Ct(M))return f(M);if(ee(M))return u?u(M,2):M()})):ee(e)?t?y=u?()=>u(e,2):e:y=()=>{if(E){gt();try{E()}finally{vt()}}let M=Rt;Rt=c;try{return u?u(e,3,[k]):e(k)}finally{Rt=M}}:y=qe,t&&r){let M=y,Z=r===!0?1/0:r;y=()=>st(M(),Z)}let T=jr(),R=()=>{c.stop(),T&&T.active&&Gn(T.effects,c)};if(o&&t){let M=t;t=(...Z)=>{M(...Z),R()}}let I=L?new Array(e.length).fill(ri):ri,G=M=>{if(!(!(c.flags&1)||!c.dirty&&!M))if(t){let Z=c.run();if(r||x||(L?Z.some((we,me)=>rt(we,I[me])):rt(Z,I))){E&&E();let we=Rt;Rt=c;try{let me=[Z,I===ri?void 0:L&&I[0]===ri?[]:I,k];I=Z,u?u(t,3,me):t(...me)}finally{Rt=we}}}else c.run()};return l&&l(G),c=new Zt(y),c.scheduler=a?()=>a(G,!1):G,k=M=>io(M,!1,c),E=c.onStop=()=>{let M=li.get(c);if(M){if(u)u(M,4);else for(let Z of M)Z();li.delete(c)}},t?i?G(!0):I=c.run():a?a(G.bind(null,!0),!0):c.run(),R.pause=c.pause.bind(c),R.resume=c.resume.bind(c),R.stop=R,R}function st(e,t=1/0,n){if(t<=0||!ce(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,_e(e))st(e.value,t,n);else if(j(e))for(let i=0;i<e.length;i++)st(e[i],t,n);else if(Zn(e)||Mt(e))e.forEach(i=>{st(i,t,n)});else if(Jn(e)){for(let i in e)st(e[i],t,n);for(let i of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,i)&&st(e[i],t,n)}return e}/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Rn(e,t,n,i){try{return i?e(...i):e()}catch(r){yi(r,t,n)}}function Ge(e,t,n,i){if(ee(e)){let r=Rn(e,t,n,i);return r&&Ri(r)&&r.catch(o=>{yi(o,t,n)}),r}if(j(e)){let r=[];for(let o=0;o<e.length;o++)r.push(Ge(e[o],t,n,i));return r}}function yi(e,t,n,i=!0){let r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||te;if(t){let l=t.parent,u=t.proxy,m=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){let f=l.ec;if(f){for(let c=0;c<f.length;c++)if(f[c](e,u,m)===!1)return}l=l.parent}if(o){gt(),Rn(o,null,10,[e,u,m]),vt();return}}Ta(e,n,r,i,a)}function Ta(e,t,n,i=!0,r=!1){if(r)throw e;console.error(e)}var Ce=[],ut=-1,Jt=[],Ot=null,Yt=0,bo=Promise.resolve(),fi=null;function en(e){let t=fi||bo;return e?t.then(this?e.bind(this):e):t}function Aa(e){let t=ut+1,n=Ce.length;for(;t<n;){let i=t+n>>>1,r=Ce[i],o=Tn(r);o<e||o===e&&r.flags&2?t=i+1:n=i}return t}function lr(e){if(!(e.flags&1)){let t=Tn(e),n=Ce[Ce.length-1];!n||!(e.flags&2)&&t>=Tn(n)?Ce.push(e):Ce.splice(Aa(t),0,e),e.flags|=1,go()}}function go(){fi||(fi=bo.then(_o))}function vo(e){j(e)?Jt.push(...e):Ot&&e.id===-1?Ot.splice(Yt+1,0,e):e.flags&1||(Jt.push(e),e.flags|=1),go()}function oo(e,t,n=ut+1){for(;n<Ce.length;n++){let i=Ce[n];if(i&&i.flags&2){if(e&&i.id!==e.uid)continue;Ce.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function yo(e){if(Jt.length){let t=[...new Set(Jt)].sort((n,i)=>Tn(n)-Tn(i));if(Jt.length=0,Ot){Ot.push(...t);return}for(Ot=t,Yt=0;Yt<Ot.length;Yt++){let n=Ot[Yt];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Ot=null,Yt=0}}var Tn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function _o(e){let t=qe;try{for(ut=0;ut<Ce.length;ut++){let n=Ce[ut];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),Rn(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;ut<Ce.length;ut++){let n=Ce[ut];n&&(n.flags&=-2)}ut=-1,Ce.length=0,yo(e),fi=null,(Ce.length||Jt.length)&&_o(e)}}var Be=null,wo=null;function hi(e){let t=Be;return Be=e,wo=e&&e.type.__scopeId||null,t}function tn(e,t=Be,n){if(!t||e._n)return e;let i=(...r)=>{i._d&&bi(-1);let o=hi(t),a;try{a=e(...r)}finally{hi(o),i._d&&bi(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function _i(e,t){if(Be===null)return e;let n=Ei(Be),i=e.dirs||(e.dirs=[]);for(let r=0;r<t.length;r++){let[o,a,l,u=te]=t[r];o&&(ee(o)&&(o={mounted:o,updated:o}),o.deep&&st(a),i.push({dir:o,instance:n,value:a,oldValue:void 0,arg:l,modifiers:u}))}return e}function Lt(e,t,n,i){let r=e.dirs,o=t&&t.dirs;for(let a=0;a<r.length;a++){let l=r[a];o&&(l.oldValue=o[a].value);let u=l.dir[i];u&&(gt(),Ge(u,n,8,[e.el,l,e,t]),vt())}}var Ma=Symbol("_vte"),xo=e=>e.__isTeleport;var yt=Symbol("_leaveCb"),ui=Symbol("_enterCb");function Eo(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return nn(()=>{e.isMounted=!0}),Pn(()=>{e.isUnmounting=!0}),e}var ze=[Function,Array],cr={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:ze,onEnter:ze,onAfterEnter:ze,onEnterCancelled:ze,onBeforeLeave:ze,onLeave:ze,onAfterLeave:ze,onLeaveCancelled:ze,onBeforeAppear:ze,onAppear:ze,onAfterAppear:ze,onAppearCancelled:ze},No=e=>{let t=e.subTree;return t.component?No(t.component):t},Ra={name:"BaseTransition",props:cr,setup(e,{slots:t}){let n=br(),i=Eo();return()=>{let r=t.default&&ur(t.default(),!0);if(!r||!r.length)return;let o=ko(r),a=J(e),{mode:l}=a;if(i.isLeaving)return tr(o);let u=so(o);if(!u)return tr(o);let m=pi(u,a,i,n,c=>m=c);u.type!==Oe&&Qt(u,m);let f=n.subTree&&so(n.subTree);if(f&&f.type!==Oe&&!Ft(f,u)&&No(n).type!==Oe){let c=pi(f,a,i,n);if(Qt(f,c),l==="out-in"&&u.type!==Oe)return i.isLeaving=!0,c.afterLeave=()=>{i.isLeaving=!1,n.job.flags&8||n.update(),delete c.afterLeave,f=void 0},tr(o);l==="in-out"&&u.type!==Oe?c.delayLeave=(y,E,k)=>{let x=Oo(i,f);x[String(f.key)]=f,y[yt]=()=>{E(),y[yt]=void 0,delete m.delayedLeave,f=void 0},m.delayedLeave=()=>{k(),delete m.delayedLeave,f=void 0}}:f=void 0}else f&&(f=void 0);return o}}};function ko(e){let t=e[0];if(e.length>1){let n=!1;for(let i of e)if(i.type!==Oe){t=i,n=!0;break}}return t}var Co=Ra;function Oo(e,t){let{leavingVNodes:n}=e,i=n.get(t.type);return i||(i=Object.create(null),n.set(t.type,i)),i}function pi(e,t,n,i,r){let{appear:o,mode:a,persisted:l=!1,onBeforeEnter:u,onEnter:m,onAfterEnter:f,onEnterCancelled:c,onBeforeLeave:y,onLeave:E,onAfterLeave:k,onLeaveCancelled:x,onBeforeAppear:L,onAppear:T,onAfterAppear:R,onAppearCancelled:I}=t,G=String(e.key),M=Oo(n,e),Z=(H,se)=>{H&&Ge(H,i,9,se)},we=(H,se)=>{let Q=se[1];Z(H,se),j(H)?H.every(A=>A.length<=1)&&Q():H.length<=1&&Q()},me={mode:a,persisted:l,beforeEnter(H){let se=u;if(!n.isMounted)if(o)se=L||u;else return;H[yt]&&H[yt](!0);let Q=M[G];Q&&Ft(e,Q)&&Q.el[yt]&&Q.el[yt](),Z(se,[H])},enter(H){let se=m,Q=f,A=c;if(!n.isMounted)if(o)se=T||m,Q=R||f,A=I||c;else return;let re=!1,de=H[ui]=ve=>{re||(re=!0,ve?Z(A,[H]):Z(Q,[H]),me.delayedLeave&&me.delayedLeave(),H[ui]=void 0)};se?we(se,[H,de]):de()},leave(H,se){let Q=String(e.key);if(H[ui]&&H[ui](!0),n.isUnmounting)return se();Z(y,[H]);let A=!1,re=H[yt]=de=>{A||(A=!0,se(),de?Z(x,[H]):Z(k,[H]),H[yt]=void 0,M[Q]===e&&delete M[Q])};M[Q]=e,E?we(E,[H,re]):re()},clone(H){let se=pi(H,t,n,i,r);return r&&r(se),se}};return me}function tr(e){if(dr(e))return e=Dt(e),e.children=null,e}function so(e){if(!dr(e))return xo(e.type)&&e.children?ko(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ee(n.default))return n.default()}}function Qt(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Qt(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function ur(e,t=!1,n){let i=[],r=0;for(let o=0;o<e.length;o++){let a=e[o],l=n==null?a.key:String(n)+String(a.key!=null?a.key:o);a.type===K?(a.patchFlag&128&&r++,i=i.concat(ur(a.children,t,l))):(t||a.type!==Oe)&&i.push(l!=null?Dt(a,{key:l}):a)}if(r>1)for(let o=0;o<i.length;o++)i[o].patchFlag=-2;return i}function Pa(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}var mi=new WeakMap;function Cn(e,t,n,i,r=!1){if(j(e)){e.forEach((x,L)=>Cn(x,t&&(j(t)?t[L]:t),n,i,r));return}if(On(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Cn(e,t,n,i.component.subTree);return}let o=i.shapeFlag&4?Ei(i.component):i.el,a=r?null:o,{i:l,r:u}=e,m=t&&t.r,f=l.refs===te?l.refs={}:l.refs,c=l.setupState,y=J(c),E=c===te?Mi:x=>X(y,x),k=x=>!0;if(m!=null&&m!==u){if(ao(t),fe(m))f[m]=null,E(m)&&(c[m]=null);else if(_e(m)){k(m)&&(m.value=null);let x=t;x.k&&(f[x.k]=null)}}if(ee(u))Rn(u,l,12,[a,f]);else{let x=fe(u),L=_e(u);if(x||L){let T=()=>{if(e.f){let R=x?E(u)?c[u]:f[u]:k(u)||!e.k?u.value:f[e.k];if(r)j(R)&&Gn(R,o);else if(j(R))R.includes(o)||R.push(o);else if(x)f[u]=[o],E(u)&&(c[u]=f[u]);else{let I=[o];k(u)&&(u.value=I),e.k&&(f[e.k]=I)}}else x?(f[u]=a,E(u)&&(c[u]=a)):L&&(k(u)&&(u.value=a),e.k&&(f[e.k]=a))};if(a){let R=()=>{T(),mi.delete(e)};R.id=-1,mi.set(e,R),Le(R,n)}else ao(e),T()}}}function ao(e){let t=mi.get(e);t&&(t.flags|=8,mi.delete(e))}var Qf=mn().requestIdleCallback||(e=>setTimeout(e,1)),eh=mn().cancelIdleCallback||(e=>clearTimeout(e));var On=e=>!!e.type.__asyncLoader;var dr=e=>e.type.__isKeepAlive;function La(e,t,n=Vt,i=!1){if(n){let r=n[e]||(n[e]=[]),o=t.__weh||(t.__weh=(...a)=>{gt();let l=gr(n),u=Ge(t,n,e,a);return l(),vt(),u});return i?r.unshift(o):r.push(o),o}}var _t=e=>(t,n=Vt)=>{(!Mn||e==="sp")&&La(e,(...i)=>t(...i),n)},th=_t("bm"),nn=_t("m"),Ia=_t("bu"),Fa=_t("u"),Pn=_t("bum"),Ha=_t("um"),nh=_t("sp"),ih=_t("rtg"),rh=_t("rtc");var $a=Symbol.for("v-ndc");function he(e,t,n,i){let r,o=n&&n[i],a=j(e);if(a||fe(e)){let l=a&&Ct(e),u=!1,m=!1;l&&(u=!Me(e),m=at(e),e=Nn(e)),r=new Array(e.length);for(let f=0,c=e.length;f<c;f++)r[f]=t(u?m?En(ge(e[f])):ge(e[f]):e[f],f,void 0,o&&o[f])}else if(typeof e=="number"){r=new Array(e);for(let l=0;l<e;l++)r[l]=t(l+1,l,void 0,o&&o[l])}else if(ce(e))if(e[Symbol.iterator])r=Array.from(e,(l,u)=>t(l,u,void 0,o&&o[u]));else{let l=Object.keys(e);r=new Array(l.length);for(let u=0,m=l.length;u<m;u++){let f=l[u];r[u]=t(e[f],f,u,o&&o[u])}}else r=[];return n&&(n[i]=r),r}var or=e=>e?Bo(e)?Ei(e):or(e.parent):null,Sn=Ne(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>or(e.parent),$root:e=>or(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>e.type,$forceUpdate:e=>e.f||(e.f=()=>{lr(e.update)}),$nextTick:e=>e.n||(e.n=en.bind(e.proxy)),$watch:e=>qe});var nr=(e,t)=>e!==te&&!e.__isScriptSetup&&X(e,t),za={get({_:e},t){if(t==="__v_skip")return!0;let{ctx:n,setupState:i,data:r,props:o,accessCache:a,type:l,appContext:u}=e,m;if(t[0]!=="$"){let E=a[t];if(E!==void 0)switch(E){case 1:return i[t];case 2:return r[t];case 4:return n[t];case 3:return o[t]}else{if(nr(i,t))return a[t]=1,i[t];if(r!==te&&X(r,t))return a[t]=2,r[t];if((m=e.propsOptions[0])&&X(m,t))return a[t]=3,o[t];if(n!==te&&X(n,t))return a[t]=4,n[t];a[t]=0}}let f=Sn[t],c,y;if(f)return t==="$attrs"&&ye(e.attrs,"get",""),f(e);if((c=l.__cssModules)&&(c=c[t]))return c;if(n!==te&&X(n,t))return a[t]=4,n[t];if(y=u.config.globalProperties,X(y,t))return y[t]},set({_:e},t,n){let{data:i,setupState:r,ctx:o}=e;return nr(r,t)?(r[t]=n,!0):i!==te&&X(i,t)?(i[t]=n,!0):X(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(o[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:i,appContext:r,propsOptions:o,type:a}},l){let u,m;return!!(n[l]||e!==te&&l[0]!=="$"&&X(e,l)||nr(t,l)||(u=o[0])&&X(u,l)||X(i,l)||X(Sn,l)||X(r.config.globalProperties,l)||(m=a.__cssModules)&&m[l])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:X(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function So(){return{app:null,config:{isNativeTag:Mi,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Ba=0;function Ua(e,t){return function(i,r=null){ee(i)||(i=Ne({},i)),r!=null&&!ce(r)&&(r=null);let o=So(),a=new WeakSet,l=[],u=!1,m=o.app={_uid:Ba++,_component:i,_props:r,_container:null,_context:o,_instance:null,version:Nl,get config(){return o.config},set config(f){},use(f,...c){return a.has(f)||(f&&ee(f.install)?(a.add(f),f.install(m,...c)):ee(f)&&(a.add(f),f(m,...c))),m},mixin(f){return m},component(f,c){return c?(o.components[f]=c,m):o.components[f]},directive(f,c){return c?(o.directives[f]=c,m):o.directives[f]},mount(f,c,y){if(!u){let E=m._ceVNode||B(i,r);return E.appContext=o,y===!0?y="svg":y===!1&&(y=void 0),c&&t?t(E,f):e(E,f,y),u=!0,m._container=f,f.__vue_app__=m,Ei(E.component)}},onUnmount(f){l.push(f)},unmount(){u&&(Ge(l,m._instance,16),e(null,m._container),delete m._container.__vue_app__)},provide(f,c){return o.provides[f]=c,m},runWithContext(f){let c=Xt;Xt=m;try{return f()}finally{Xt=c}}};return m}}var Xt=null;function ja(e,t,n=!1){let i=br();if(i||Xt){let r=Xt?Xt._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&e in r)return r[e];if(arguments.length>1)return n&&ee(t)?t.call(i&&i.proxy):t}}var Do={},Vo=()=>Object.create(Do),To=e=>Object.getPrototypeOf(e)===Do;function qa(e,t,n,i=!1){let r={},o=Vo();e.propsDefaults=Object.create(null),Ao(e,t,r,o);for(let a in e.propsOptions[0])a in r||(r[a]=void 0);n?e.props=i?r:Xi(r):e.type.props?e.props=r:e.props=o,e.attrs=o}function Ka(e,t,n,i){let{props:r,attrs:o,vnode:{patchFlag:a}}=e,l=J(r),[u]=e.propsOptions,m=!1;if((i||a>0)&&!(a&16)){if(a&8){let f=e.vnode.dynamicProps;for(let c=0;c<f.length;c++){let y=f[c];if(wi(e.emitsOptions,y))continue;let E=t[y];if(u)if(X(o,y))E!==o[y]&&(o[y]=E,m=!0);else{let k=He(y);r[k]=sr(u,l,k,E,e,!1)}else E!==o[y]&&(o[y]=E,m=!0)}}}else{Ao(e,t,r,o)&&(m=!0);let f;for(let c in l)(!t||!X(t,c)&&((f=mt(c))===c||!X(t,f)))&&(u?n&&(n[c]!==void 0||n[f]!==void 0)&&(r[c]=sr(u,l,c,void 0,e,!0)):delete r[c]);if(o!==l)for(let c in o)(!t||!X(t,c))&&(delete o[c],m=!0)}m&&ot(e.attrs,"set","")}function Ao(e,t,n,i){let[r,o]=e.propsOptions,a=!1,l;if(t)for(let u in t){if(Kt(u))continue;let m=t[u],f;r&&X(r,f=He(u))?!o||!o.includes(f)?n[f]=m:(l||(l={}))[f]=m:wi(e.emitsOptions,u)||(!(u in i)||m!==i[u])&&(i[u]=m,a=!0)}if(o){let u=J(n),m=l||te;for(let f=0;f<o.length;f++){let c=o[f];n[c]=sr(r,u,c,m[c],e,!X(m,c))}}return a}function sr(e,t,n,i,r,o){let a=e[n];if(a!=null){let l=X(a,"default");if(l&&i===void 0){let u=a.default;if(a.type!==Function&&!a.skipFactory&&ee(u)){let{propsDefaults:m}=r;if(n in m)i=m[n];else{let f=gr(r);i=m[n]=u.call(null,t),f()}}else i=u;r.ce&&r.ce._setProp(n,i)}a[0]&&(o&&!l?i=!1:a[1]&&(i===""||i===mt(n))&&(i=!0))}return i}function Wa(e,t,n=!1){let i=t.propsCache,r=i.get(e);if(r)return r;let o=e.props,a={},l=[];if(!o&&!!1)return ce(e)&&i.set(e,At),At;if(j(o))for(let f=0;f<o.length;f++){let c=He(o[f]);lo(c)&&(a[c]=te)}else if(o)for(let f in o){let c=He(f);if(lo(c)){let y=o[f],E=a[c]=j(y)||ee(y)?{type:y}:Ne({},y),k=E.type,x=!1,L=!0;if(j(k))for(let T=0;T<k.length;++T){let R=k[T],I=ee(R)&&R.name;if(I==="Boolean"){x=!0;break}else I==="String"&&(L=!1)}else x=ee(k)&&k.name==="Boolean";E[0]=x,E[1]=L,(x||X(E,"default"))&&l.push(c)}}let m=[a,l];return ce(e)&&i.set(e,m),m}function lo(e){return e[0]!=="$"&&!Kt(e)}var fr=e=>e==="_"||e==="_ctx"||e==="$stable",hr=e=>j(e)?e.map(dt):[dt(e)],Ga=(e,t,n)=>{if(t._n)return t;let i=tn((...r)=>hr(t(...r)),n);return i._c=!1,i},Mo=(e,t,n)=>{let i=e._ctx;for(let r in e){if(fr(r))continue;let o=e[r];if(ee(o))t[r]=Ga(r,o,i);else if(o!=null){let a=hr(o);t[r]=()=>a}}},Ro=(e,t)=>{let n=hr(t);e.slots.default=()=>n},Po=(e,t,n)=>{for(let i in t)(n||!fr(i))&&(e[i]=t[i])},Za=(e,t,n)=>{let i=e.slots=Vo();if(e.vnode.shapeFlag&32){let r=t._;r?(Po(i,t,n),n&&ei(i,"_",r,!0)):Mo(t,i)}else t&&Ro(e,t)},Ya=(e,t,n)=>{let{vnode:i,slots:r}=e,o=!0,a=te;if(i.shapeFlag&32){let l=t._;l?n&&l===1?o=!1:Po(r,t,n):(o=!t.$stable,Mo(t,r)),a=t}else t&&(Ro(e,t),a={default:1});if(o)for(let l in r)!fr(l)&&a[l]==null&&delete r[l]};function Ja(){let e=[]}var Le=dl;function Lo(e){return Xa(e)}function Xa(e,t){Ja();let n=mn();n.__VUE__=!0;let{insert:i,remove:r,patchProp:o,createElement:a,createText:l,createComment:u,setText:m,setElementText:f,parentNode:c,nextSibling:y,setScopeId:E=qe,insertStaticContent:k}=e,x=(s,d,h,v=null,_=null,w=null,S=void 0,O=null,C=!!d.dynamicChildren)=>{if(s===d)return;s&&!Ft(s,d)&&(v=Ue(s),ke(s,_,w,!0),s=null),d.patchFlag===-2&&(C=!1,d.dynamicChildren=null);let{type:N,ref:z,shapeFlag:V}=d;switch(N){case xi:L(s,d,h,v);break;case Oe:T(s,d,h,v);break;case Dn:s==null&&R(d,h,v,S);break;case K:re(s,d,h,v,_,w,S,O,C);break;default:V&1?Z(s,d,h,v,_,w,S,O,C):V&6?de(s,d,h,v,_,w,S,O,C):(V&64||V&128)&&N.process(s,d,h,v,_,w,S,O,C,nt)}z!=null&&_?Cn(z,s&&s.ref,w,d||s,!d):z==null&&s&&s.ref!=null&&Cn(s.ref,null,w,s,!0)},L=(s,d,h,v)=>{if(s==null)i(d.el=l(d.children),h,v);else{let _=d.el=s.el;d.children!==s.children&&m(_,d.children)}},T=(s,d,h,v)=>{s==null?i(d.el=u(d.children||""),h,v):d.el=s.el},R=(s,d,h,v)=>{[s.el,s.anchor]=k(s.children,d,h,v,s.el,s.anchor)},I=(s,d,h,v)=>{if(d.children!==s.children){let _=y(s.anchor);M(s),[d.el,d.anchor]=k(d.children,h,_,v)}else d.el=s.el,d.anchor=s.anchor},G=({el:s,anchor:d},h,v)=>{let _;for(;s&&s!==d;)_=y(s),i(s,h,v),s=_;i(d,h,v)},M=({el:s,anchor:d})=>{let h;for(;s&&s!==d;)h=y(s),r(s),s=h;r(d)},Z=(s,d,h,v,_,w,S,O,C)=>{d.type==="svg"?S="svg":d.type==="math"&&(S="mathml"),s==null?we(d,h,v,_,w,S,O,C):se(s,d,_,w,S,O,C)},we=(s,d,h,v,_,w,S,O)=>{let C,N,{props:z,shapeFlag:V,transition:F,dirs:U}=s;if(C=s.el=a(s.type,w,z&&z.is,z),V&8?f(C,s.children):V&16&&H(s.children,C,null,v,_,ir(s,w),S,O),U&&Lt(s,null,v,"created"),me(C,s,s.scopeId,S,v),z){for(let ae in z)ae!=="value"&&!Kt(ae)&&o(C,ae,null,z[ae],w,v);"value"in z&&o(C,"value",null,z.value,w),(N=z.onVnodeBeforeMount)&&ct(N,v,s)}U&&Lt(s,null,v,"beforeMount");let Y=Qa(_,F);Y&&F.beforeEnter(C),i(C,d,h),((N=z&&z.onVnodeMounted)||Y||U)&&Le(()=>{N&&ct(N,v,s),Y&&F.enter(C),U&&Lt(s,null,v,"mounted")},_)},me=(s,d,h,v,_)=>{if(h&&E(s,h),v)for(let w=0;w<v.length;w++)E(s,v[w]);if(_){let w=_.subTree;if(d===w||Ho(w.type)&&(w.ssContent===d||w.ssFallback===d)){let S=_.vnode;me(s,S,S.scopeId,S.slotScopeIds,_.parent)}}},H=(s,d,h,v,_,w,S,O,C=0)=>{for(let N=C;N<s.length;N++){let z=s[N]=O?St(s[N]):dt(s[N]);x(null,z,d,h,v,_,w,S,O)}},se=(s,d,h,v,_,w,S)=>{let O=d.el=s.el,{patchFlag:C,dynamicChildren:N,dirs:z}=d;C|=s.patchFlag&16;let V=s.props||te,F=d.props||te,U;if(h&&It(h,!1),(U=F.onVnodeBeforeUpdate)&&ct(U,h,d,s),z&&Lt(d,s,h,"beforeUpdate"),h&&It(h,!0),(V.innerHTML&&F.innerHTML==null||V.textContent&&F.textContent==null)&&f(O,""),N?Q(s.dynamicChildren,N,O,h,v,ir(d,_),w):S||Fe(s,d,O,null,h,v,ir(d,_),w,!1),C>0){if(C&16)A(O,V,F,h,_);else if(C&2&&V.class!==F.class&&o(O,"class",null,F.class,_),C&4&&o(O,"style",V.style,F.style,_),C&8){let Y=d.dynamicProps;for(let ae=0;ae<Y.length;ae++){let ne=Y[ae],Te=V[ne],Ee=F[ne];(Ee!==Te||ne==="value")&&o(O,ne,Te,Ee,_,h)}}C&1&&s.children!==d.children&&f(O,d.children)}else!S&&N==null&&A(O,V,F,h,_);((U=F.onVnodeUpdated)||z)&&Le(()=>{U&&ct(U,h,d,s),z&&Lt(d,s,h,"updated")},v)},Q=(s,d,h,v,_,w,S)=>{for(let O=0;O<d.length;O++){let C=s[O],N=d[O],z=C.el&&(C.type===K||!Ft(C,N)||C.shapeFlag&198)?c(C.el):h;x(C,N,z,null,v,_,w,S,!0)}},A=(s,d,h,v,_)=>{if(d!==h){if(d!==te)for(let w in d)!Kt(w)&&!(w in h)&&o(s,w,d[w],null,_,v);for(let w in h){if(Kt(w))continue;let S=h[w],O=d[w];S!==O&&w!=="value"&&o(s,w,O,S,_,v)}"value"in h&&o(s,"value",d.value,h.value,_)}},re=(s,d,h,v,_,w,S,O,C)=>{let N=d.el=s?s.el:l(""),z=d.anchor=s?s.anchor:l(""),{patchFlag:V,dynamicChildren:F,slotScopeIds:U}=d;U&&(O=O?O.concat(U):U),s==null?(i(N,h,v),i(z,h,v),H(d.children||[],h,z,_,w,S,O,C)):V>0&&V&64&&F&&s.dynamicChildren?(Q(s.dynamicChildren,F,h,_,w,S,O),(d.key!=null||_&&d===_.subTree)&&Io(s,d,!0)):Fe(s,d,h,z,_,w,S,O,C)},de=(s,d,h,v,_,w,S,O,C)=>{d.slotScopeIds=O,s==null?d.shapeFlag&512?_.ctx.activate(d,h,v,S,C):ve(d,h,v,_,w,S,C):xe(s,d,C)},ve=(s,d,h,v,_,w,S)=>{let O=s.component=vl(s,v,_);if(dr(s)&&(O.ctx.renderer=nt),yl(O,!1,S),O.asyncDep){if(_&&_.registerDep(O,De,S),!s.el){let C=O.subTree=B(Oe);T(null,C,d,h),s.placeholder=C.el}}else De(O,s,d,h,_,w,S)},xe=(s,d,h)=>{let v=d.component=s.component;if(cl(s,d,h))if(v.asyncDep&&!v.asyncResolved){Xe(v,d,h);return}else v.next=d,v.update();else d.el=s.el,v.vnode=d},De=(s,d,h,v,_,w,S)=>{let O=()=>{if(s.isMounted){let{next:V,bu:F,u:U,parent:Y,vnode:ae}=s;{let Re=Fo(s);if(Re){V&&(V.el=ae.el,Xe(s,V,S)),Re.asyncDep.then(()=>{s.isUnmounted||O()});return}}let ne=V,Te;It(s,!1),V?(V.el=ae.el,Xe(s,V,S)):V=ae,F&&Wt(F),(Te=V.props&&V.props.onVnodeBeforeUpdate)&&ct(Te,Y,V,ae),It(s,!0);let Ee=rr(s),je=s.subTree;s.subTree=Ee,x(je,Ee,c(je.el),Ue(je),s,_,w),V.el=Ee.el,ne===null&&ul(s,Ee.el),U&&Le(U,_),(Te=V.props&&V.props.onVnodeUpdated)&&Le(()=>ct(Te,Y,V,ae),_)}else{let V,{el:F,props:U}=d,{bm:Y,m:ae,parent:ne,root:Te,type:Ee}=s,je=On(d);if(It(s,!1),Y&&Wt(Y),!je&&(V=U&&U.onVnodeBeforeMount)&&ct(V,ne,d),It(s,!0),F&&D){let Re=()=>{s.subTree=rr(s),D(F,s.subTree,s,_,null)};je&&Ee.__asyncHydrate?Ee.__asyncHydrate(F,s,Re):Re()}else{Te.ce&&Te.ce._def.shadowRoot!==!1&&Te.ce._injectChildStyle(Ee);let Re=s.subTree=rr(s);x(null,Re,h,v,s,_,w),d.el=Re.el}if(ae&&Le(ae,_),!je&&(V=U&&U.onVnodeMounted)){let Re=d;Le(()=>ct(V,ne,Re),_)}(d.shapeFlag&256||ne&&On(ne.vnode)&&ne.vnode.shapeFlag&256)&&s.a&&Le(s.a,_),s.isMounted=!0,d=h=v=null}};s.scope.on();let C=s.effect=new Zt(O);s.scope.off();let N=s.update=C.run.bind(C),z=s.job=C.runIfDirty.bind(C);z.i=s,z.id=s.uid,C.scheduler=()=>lr(z),It(s,!0),N()},Xe=(s,d,h)=>{d.component=s;let v=s.vnode.props;s.vnode=d,s.next=null,Ka(s,d.props,v,h),Ya(s,d.children,h),gt(),oo(s),vt()},Fe=(s,d,h,v,_,w,S,O,C=!1)=>{let N=s&&s.children,z=s?s.shapeFlag:0,V=d.children,{patchFlag:F,shapeFlag:U}=d;if(F>0){if(F&128){pt(N,V,h,v,_,w,S,O,C);return}else if(F&256){zt(N,V,h,v,_,w,S,O,C);return}}U&8?(z&16&&Qe(N,_,w),V!==N&&f(h,V)):z&16?U&16?pt(N,V,h,v,_,w,S,O,C):Qe(N,_,w,!0):(z&8&&f(h,""),U&16&&H(V,h,v,_,w,S,O,C))},zt=(s,d,h,v,_,w,S,O,C)=>{s=s||At,d=d||At;let N=s.length,z=d.length,V=Math.min(N,z),F;for(F=0;F<V;F++){let U=d[F]=C?St(d[F]):dt(d[F]);x(s[F],U,h,null,_,w,S,O,C)}N>z?Qe(s,_,w,!0,!1,V):H(d,h,v,_,w,S,O,C,V)},pt=(s,d,h,v,_,w,S,O,C)=>{let N=0,z=d.length,V=s.length-1,F=z-1;for(;N<=V&&N<=F;){let U=s[N],Y=d[N]=C?St(d[N]):dt(d[N]);if(Ft(U,Y))x(U,Y,h,null,_,w,S,O,C);else break;N++}for(;N<=V&&N<=F;){let U=s[V],Y=d[F]=C?St(d[F]):dt(d[F]);if(Ft(U,Y))x(U,Y,h,null,_,w,S,O,C);else break;V--,F--}if(N>V){if(N<=F){let U=F+1,Y=U<z?d[U].el:v;for(;N<=F;)x(null,d[N]=C?St(d[N]):dt(d[N]),h,Y,_,w,S,O,C),N++}}else if(N>F)for(;N<=V;)ke(s[N],_,w,!0),N++;else{let U=N,Y=N,ae=new Map;for(N=Y;N<=F;N++){let Pe=d[N]=C?St(d[N]):dt(d[N]);Pe.key!=null&&ae.set(Pe.key,N)}let ne,Te=0,Ee=F-Y+1,je=!1,Re=0,un=new Array(Ee);for(N=0;N<Ee;N++)un[N]=0;for(N=U;N<=V;N++){let Pe=s[N];if(Te>=Ee){ke(Pe,_,w,!0);continue}let it;if(Pe.key!=null)it=ae.get(Pe.key);else for(ne=Y;ne<=F;ne++)if(un[ne-Y]===0&&Ft(Pe,d[ne])){it=ne;break}it===void 0?ke(Pe,_,w,!0):(un[it-Y]=N+1,it>=Re?Re=it:je=!0,x(Pe,d[it],h,null,_,w,S,O,C),Te++)}let Mr=je?el(un):At;for(ne=Mr.length-1,N=Ee-1;N>=0;N--){let Pe=Y+N,it=d[Pe],Rr=d[Pe+1],Pr=Pe+1<z?Rr.el||Rr.placeholder:v;un[N]===0?x(null,it,h,Pr,_,w,S,O,C):je&&(ne<0||N!==Mr[ne]?Ve(it,h,Pr,2):ne--)}}},Ve=(s,d,h,v,_=null)=>{let{el:w,type:S,transition:O,children:C,shapeFlag:N}=s;if(N&6){Ve(s.component.subTree,d,h,v);return}if(N&128){s.suspense.move(d,h,v);return}if(N&64){S.move(s,d,h,nt);return}if(S===K){i(w,d,h);for(let V=0;V<C.length;V++)Ve(C[V],d,h,v);i(s.anchor,d,h);return}if(S===Dn){G(s,d,h);return}if(v!==2&&N&1&&O)if(v===0)O.beforeEnter(w),i(w,d,h),Le(()=>O.enter(w),_);else{let{leave:V,delayLeave:F,afterLeave:U}=O,Y=()=>{s.ctx.isUnmounted?r(w):i(w,d,h)},ae=()=>{w._isLeaving&&w[yt](!0),V(w,()=>{Y(),U&&U()})};F?F(w,Y,ae):ae()}else i(w,d,h)},ke=(s,d,h,v=!1,_=!1)=>{let{type:w,props:S,ref:O,children:C,dynamicChildren:N,shapeFlag:z,patchFlag:V,dirs:F,cacheIndex:U}=s;if(V===-2&&(_=!1),O!=null&&(gt(),Cn(O,null,h,s,!0),vt()),U!=null&&(d.renderCache[U]=void 0),z&256){d.ctx.deactivate(s);return}let Y=z&1&&F,ae=!On(s),ne;if(ae&&(ne=S&&S.onVnodeBeforeUnmount)&&ct(ne,d,s),z&6)cn(s.component,h,v);else{if(z&128){s.suspense.unmount(h,v);return}Y&&Lt(s,null,d,"beforeUnmount"),z&64?s.type.remove(s,d,h,nt,v):N&&!N.hasOnce&&(w!==K||V>0&&V&64)?Qe(N,d,h,!1,!0):(w===K&&V&384||!_&&z&16)&&Qe(C,d,h),v&&Bt(s)}(ae&&(ne=S&&S.onVnodeUnmounted)||Y)&&Le(()=>{ne&&ct(ne,d,s),Y&&Lt(s,null,d,"unmounted")},h)},Bt=s=>{let{type:d,el:h,anchor:v,transition:_}=s;if(d===K){Ut(h,v);return}if(d===Dn){M(s);return}let w=()=>{r(h),_&&!_.persisted&&_.afterLeave&&_.afterLeave()};if(s.shapeFlag&1&&_&&!_.persisted){let{leave:S,delayLeave:O}=_,C=()=>S(h,w);O?O(s.el,w,C):C()}else w()},Ut=(s,d)=>{let h;for(;s!==d;)h=y(s),r(s),s=h;r(d)},cn=(s,d,h)=>{let{bum:v,scope:_,job:w,subTree:S,um:O,m:C,a:N}=s;co(C),co(N),v&&Wt(v),_.stop(),w&&(w.flags|=8,ke(S,s,d,h)),O&&Le(O,d),Le(()=>{s.isUnmounted=!0},d)},Qe=(s,d,h,v=!1,_=!1,w=0)=>{for(let S=w;S<s.length;S++)ke(s[S],d,h,v,_)},Ue=s=>{if(s.shapeFlag&6)return Ue(s.component.subTree);if(s.shapeFlag&128)return s.suspense.next();let d=y(s.anchor||s.el),h=d&&d[Ma];return h?y(h):d},et=!1,tt=(s,d,h)=>{s==null?d._vnode&&ke(d._vnode,null,null,!0):x(d._vnode||null,s,d,null,null,null,h),d._vnode=s,et||(et=!0,oo(),yo(),et=!1)},nt={p:x,um:ke,m:Ve,r:Bt,mt:ve,mc:H,pc:Fe,pbc:Q,n:Ue,o:e},P,D;return t&&([P,D]=t(nt)),{render:tt,hydrate:P,createApp:Ua(tt,P)}}function ir({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function It({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Qa(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Io(e,t,n=!1){let i=e.children,r=t.children;if(j(i)&&j(r))for(let o=0;o<i.length;o++){let a=i[o],l=r[o];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=r[o]=St(r[o]),l.el=a.el),!n&&l.patchFlag!==-2&&Io(a,l)),l.type===xi&&l.patchFlag!==-1&&(l.el=a.el),l.type===Oe&&!l.el&&(l.el=a.el)}}function el(e){let t=e.slice(),n=[0],i,r,o,a,l,u=e.length;for(i=0;i<u;i++){let m=e[i];if(m!==0){if(r=n[n.length-1],e[r]<m){t[i]=r,n.push(i);continue}for(o=0,a=n.length-1;o<a;)l=o+a>>1,e[n[l]]<m?o=l+1:a=l;m<e[n[o]]&&(o>0&&(t[i]=n[o-1]),n[o]=i)}}for(o=n.length,a=n[o-1];o-- >0;)n[o]=a,a=t[a];return n}function Fo(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Fo(t)}function co(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}var tl=Symbol.for("v-scx"),nl=()=>{{let e=ja(tl);return e}};function pr(e,t,n){return il(e,t,n)}function il(e,t,n=te){let{immediate:i,deep:r,flush:o,once:a}=n,l=Ne({},n),u=t&&i||!t&&o!=="post",m;if(Mn){if(o==="sync"){let E=nl();m=E.__watcherHandles||(E.__watcherHandles=[])}else if(!u){let E=()=>{};return E.stop=qe,E.resume=qe,E.pause=qe,E}}let f=Vt;l.call=(E,k,x)=>Ge(E,f,k,x);let c=!1;o==="post"?l.scheduler=E=>{Le(E,f&&f.suspense)}:o!=="sync"&&(c=!0,l.scheduler=(E,k)=>{k?E():lr(E)}),l.augmentJob=E=>{t&&(E.flags|=4),c&&(E.flags|=2,f&&(E.id=f.uid,E.i=f))};let y=ro(e,t,l);return Mn&&(m?m.push(y):u&&y()),y}var rl=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${He(t)}Modifiers`]||e[`${mt(t)}Modifiers`];function ol(e,t,...n){if(e.isUnmounted)return;let i=e.vnode.props||te,r=n,o=t.startsWith("update:"),a=o&&rl(i,t.slice(7));a&&(a.trim&&(r=n.map(f=>fe(f)?f.trim():f)),a.number&&(r=n.map(pn)));let l,u=i[l=hn(t)]||i[l=hn(He(t))];!u&&o&&(u=i[l=hn(mt(t))]),u&&Ge(u,e,6,r);let m=i[l+"Once"];if(m){if(!e.emitted)e.emitted={};else if(e.emitted[l])return;e.emitted[l]=!0,Ge(m,e,6,r)}}function sl(e,t,n=!1){let i=t.emitsCache,r=i.get(e);if(r!==void 0)return r;let o=e.emits,a={};return!o&&!!1?(ce(e)&&i.set(e,null),null):(j(o)?o.forEach(u=>a[u]=null):Ne(a,o),ce(e)&&i.set(e,a),a)}function wi(e,t){return!e||!qt(t)?!1:(t=t.slice(2).replace(/Once$/,""),X(e,t[0].toLowerCase()+t.slice(1))||X(e,mt(t))||X(e,t))}function rr(e){let{type:t,vnode:n,proxy:i,withProxy:r,propsOptions:[o],slots:a,attrs:l,emit:u,render:m,renderCache:f,props:c,data:y,setupState:E,ctx:k,inheritAttrs:x}=e,L=hi(e),T,R;try{if(n.shapeFlag&4){let M=r||i,Z=M;T=dt(m.call(Z,M,f,c,E,y,k)),R=l}else{let M=t;T=dt(M.length>1?M(c,{attrs:l,slots:a,emit:u}):M(c,null)),R=t.props?l:al(l)}}catch(M){Vn.length=0,yi(M,e,1),T=B(Oe)}let I=T,G;if(R&&x!==!1){let M=Object.keys(R),{shapeFlag:Z}=I;M.length&&Z&7&&(o&&M.some(dn)&&(R=ll(R,o)),I=Dt(I,R,!1,!0))}return n.dirs&&(I=Dt(I,null,!1,!0),I.dirs=I.dirs?I.dirs.concat(n.dirs):n.dirs),n.transition&&Qt(I,n.transition),T=I,hi(L),T}var al=e=>{let t;for(let n in e)(n==="class"||n==="style"||qt(n))&&((t||(t={}))[n]=e[n]);return t},ll=(e,t)=>{let n={};for(let i in e)(!dn(i)||!(i.slice(9)in t))&&(n[i]=e[i]);return n};function cl(e,t,n){let{props:i,children:r,component:o}=e,{props:a,children:l,patchFlag:u}=t,m=o.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&u>=0){if(u&1024)return!0;if(u&16)return i?uo(i,a,m):!!a;if(u&8){let f=t.dynamicProps;for(let c=0;c<f.length;c++){let y=f[c];if(a[y]!==i[y]&&!wi(m,y))return!0}}}else return(r||l)&&(!l||!l.$stable)?!0:i===a?!1:i?a?uo(i,a,m):!0:!!a;return!1}function uo(e,t,n){let i=Object.keys(t);if(i.length!==Object.keys(e).length)return!0;for(let r=0;r<i.length;r++){let o=i[r];if(t[o]!==e[o]&&!wi(n,o))return!0}return!1}function ul({vnode:e,parent:t},n){for(;t;){let i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.el=e.el),i===e)(e=t.vnode).el=n,t=t.parent;else break}}var Ho=e=>e.__isSuspense;function dl(e,t){t&&t.pendingBranch?j(e)?t.effects.push(...e):t.effects.push(e):vo(e)}var K=Symbol.for("v-fgt"),xi=Symbol.for("v-txt"),Oe=Symbol.for("v-cmt"),Dn=Symbol.for("v-stc"),Vn=[],Ie=null;function b(e=!1){Vn.push(Ie=e?null:[])}function fl(){Vn.pop(),Ie=Vn[Vn.length-1]||null}var An=1;function bi(e,t=!1){An+=e,e<0&&Ie&&t&&(Ie.hasOnce=!0)}function $o(e){return e.dynamicChildren=An>0?Ie||At:null,fl(),An>0&&Ie&&Ie.push(e),e}function g(e,t,n,i,r,o){return $o(p(e,t,n,i,r,o,!0))}function rn(e,t,n,i,r){return $o(B(e,t,n,i,r,!0))}function gi(e){return e?e.__v_isVNode===!0:!1}function Ft(e,t){return e.type===t.type&&e.key===t.key}var zo=({key:e})=>e??null,di=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?fe(e)||_e(e)||ee(e)?{i:Be,r:e,k:t,f:!!n}:e:null);function p(e,t=null,n=null,i=0,r=null,o=e===K?0:1,a=!1,l=!1){let u={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&zo(t),ref:t&&di(t),scopeId:wo,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Be};return l?(mr(u,n),o&128&&e.normalize(u)):n&&(u.shapeFlag|=fe(n)?8:16),An>0&&!a&&Ie&&(u.patchFlag>0||o&6)&&u.patchFlag!==32&&Ie.push(u),u}var B=hl;function hl(e,t=null,n=null,i=0,r=null,o=!1){if((!e||e===$a)&&(e=Oe),gi(e)){let l=Dt(e,t,!0);return n&&mr(l,n),An>0&&!o&&Ie&&(l.shapeFlag&6?Ie[Ie.indexOf(e)]=l:Ie.push(l)),l.patchFlag=-2,l}if(El(e)&&(e=e.__vccOpts),t){t=pl(t);let{class:l,style:u}=t;l&&!fe(l)&&(t.class=ue(l)),ce(u)&&(kn(u)&&!j(u)&&(u=Ne({},u)),t.style=$e(u))}let a=fe(e)?1:Ho(e)?128:xo(e)?64:ce(e)?4:ee(e)?2:0;return p(e,t,n,i,r,a,o,!0)}function pl(e){return e?kn(e)||To(e)?Ne({},e):e:null}function Dt(e,t,n=!1,i=!1){let{props:r,ref:o,patchFlag:a,children:l,transition:u}=e,m=t?ml(r||{},t):r,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:m,key:m&&zo(m),ref:t&&t.ref?n&&o?j(o)?o.concat(di(t)):[o,di(t)]:di(t):o,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:l,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==K?a===-1?16:a|16:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:u,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Dt(e.ssContent),ssFallback:e.ssFallback&&Dt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return u&&i&&Qt(f,u.clone(f)),f}function ft(e=" ",t=0){return B(xi,null,e,t)}function Ln(e,t){let n=B(Dn,null,e);return n.staticCount=t,n}function W(e="",t=!1){return t?(b(),rn(Oe,null,e)):B(Oe,null,e)}function dt(e){return e==null||typeof e=="boolean"?B(Oe):j(e)?B(K,null,e.slice()):gi(e)?St(e):B(xi,null,String(e))}function St(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Dt(e)}function mr(e,t){let n=0,{shapeFlag:i}=e;if(t==null)t=null;else if(j(t))n=16;else if(typeof t=="object")if(i&65){let r=t.default;r&&(r._c&&(r._d=!1),mr(e,r()),r._c&&(r._d=!0));return}else{n=32;let r=t._;!r&&!To(t)?t._ctx=Be:r===3&&Be&&(Be.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else ee(t)?(t={default:t,_ctx:Be},n=32):(t=String(t),i&64?(n=16,t=[ft(t)]):n=8);e.children=t,e.shapeFlag|=n}function ml(...e){let t={};for(let n=0;n<e.length;n++){let i=e[n];for(let r in i)if(r==="class")t.class!==i.class&&(t.class=ue([t.class,i.class]));else if(r==="style")t.style=$e([t.style,i.style]);else if(qt(r)){let o=t[r],a=i[r];a&&o!==a&&!(j(o)&&o.includes(a))&&(t[r]=o?[].concat(o,a):a)}else r!==""&&(t[r]=i[r])}return t}function ct(e,t,n,i=null){Ge(e,t,7,[n,i])}var bl=So(),gl=0;function vl(e,t,n){let i=e.type,r=(t?t.appContext:e.appContext)||bl,o={uid:gl++,vnode:e,type:i,parent:t,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new yn(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(r.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Wa(i,r),emitsOptions:sl(i,r),emit:null,emitted:null,propsDefaults:te,inheritAttrs:i.inheritAttrs,ctx:te,data:te,props:te,attrs:te,slots:te,refs:te,setupState:te,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=ol.bind(null,o),e.ce&&e.ce(o),o}var Vt=null,br=()=>Vt||Be,vi,ar;{let e=mn(),t=(n,i)=>{let r;return(r=e[n])||(r=e[n]=[]),r.push(i),o=>{r.length>1?r.forEach(a=>a(o)):r[0](o)}};vi=t("__VUE_INSTANCE_SETTERS__",n=>Vt=n),ar=t("__VUE_SSR_SETTERS__",n=>Mn=n)}var gr=e=>{let t=Vt;return vi(e),e.scope.on(),()=>{e.scope.off(),vi(t)}},fo=()=>{Vt&&Vt.scope.off(),vi(null)};function Bo(e){return e.vnode.shapeFlag&4}var Mn=!1;function yl(e,t=!1,n=!1){t&&ar(t);let{props:i,children:r}=e.vnode,o=Bo(e);qa(e,i,o,t),Za(e,r,n||t);let a=o?_l(e,t):void 0;return t&&ar(!1),a}function _l(e,t){var n;let i=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,za);let{setup:r}=i;if(r){gt();let o=e.setupContext=r.length>1?xl(e):null,a=gr(e),l=Rn(r,e,0,[e.props,o]),u=Ri(l);if(vt(),a(),(u||e.sp)&&!On(e)&&Pa(e),u){if(l.then(fo,fo),t)return l.then(m=>{ho(e,m,t)}).catch(m=>{yi(m,e,0)});e.asyncDep=l}else ho(e,l,t)}else Uo(e,t)}function ho(e,t,n){ee(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:ce(t)&&(e.setupState=ci(t)),Uo(e,n)}var po,mo;function Uo(e,t,n){let i=e.type;if(!e.render){if(!t&&po&&!i.render){let r=i.template||!1;if(r){let{isCustomElement:o,compilerOptions:a}=e.appContext.config,{delimiters:l,compilerOptions:u}=i,m=Ne(Ne({isCustomElement:o,delimiters:l},a),u);i.render=po(r,m)}}e.render=i.render||qe,mo&&mo(e)}}var wl={get(e,t){return ye(e,"get",""),e[t]}};function xl(e){let t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,wl),slots:e.slots,emit:e.emit,expose:t}}function Ei(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(ci(er(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Sn)return Sn[n](e)},has(t,n){return n in t||n in Sn}})):e.proxy}function El(e){return ee(e)&&"__vccOpts"in e}var be=(e,t)=>no(e,t,Mn);function jo(e,t,n){try{bi(-1);let i=arguments.length;return i===2?ce(t)&&!j(t)?gi(t)?B(e,null,[t]):B(e,t):B(e,null,t):(i>3?n=Array.prototype.slice.call(arguments,2):i===3&&gi(n)&&(n=[n]),B(e,t,n))}finally{bi(1)}}var Nl="3.5.22";/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var xr,qo=typeof window<"u"&&window.trustedTypes;if(qo)try{xr=qo.createPolicy("vue",{createHTML:e=>e})}catch{}var ds=xr?e=>xr.createHTML(e):e=>e,kl="http://www.w3.org/2000/svg",Cl="http://www.w3.org/1998/Math/MathML",xt=typeof document<"u"?document:null,Ko=xt&&xt.createElement("template"),Ol={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,i)=>{let r=t==="svg"?xt.createElementNS(kl,e):t==="mathml"?xt.createElementNS(Cl,e):n?xt.createElement(e,{is:n}):xt.createElement(e);return e==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:e=>xt.createTextNode(e),createComment:e=>xt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>xt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,i,r,o){let a=n?n.previousSibling:t.lastChild;if(r&&(r===o||r.nextSibling))for(;t.insertBefore(r.cloneNode(!0),n),!(r===o||!(r=r.nextSibling)););else{Ko.innerHTML=ds(i==="svg"?`<svg>${e}</svg>`:i==="mathml"?`<math>${e}</math>`:e);let l=Ko.content;if(i==="svg"||i==="mathml"){let u=l.firstChild;for(;u.firstChild;)l.appendChild(u.firstChild);l.removeChild(u)}t.insertBefore(l,n)}return[a?a.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Tt="transition",In="animation",Fn=Symbol("_vtc"),fs={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Sl=Ne({},cr,fs),Dl=e=>(e.displayName="Transition",e.props=Sl,e),Hn=Dl((e,{slots:t})=>jo(Co,Vl(e),t)),Ht=(e,t=[])=>{j(e)?e.forEach(n=>n(...t)):e&&e(...t)},Wo=e=>e?j(e)?e.some(t=>t.length>1):e.length>1:!1;function Vl(e){let t={};for(let A in e)A in fs||(t[A]=e[A]);if(e.css===!1)return t;let{name:n="v",type:i,duration:r,enterFromClass:o=`${n}-enter-from`,enterActiveClass:a=`${n}-enter-active`,enterToClass:l=`${n}-enter-to`,appearFromClass:u=o,appearActiveClass:m=a,appearToClass:f=l,leaveFromClass:c=`${n}-leave-from`,leaveActiveClass:y=`${n}-leave-active`,leaveToClass:E=`${n}-leave-to`}=e,k=Tl(r),x=k&&k[0],L=k&&k[1],{onBeforeEnter:T,onEnter:R,onEnterCancelled:I,onLeave:G,onLeaveCancelled:M,onBeforeAppear:Z=T,onAppear:we=R,onAppearCancelled:me=I}=t,H=(A,re,de,ve)=>{A._enterCancelled=ve,$t(A,re?f:l),$t(A,re?m:a),de&&de()},se=(A,re)=>{A._isLeaving=!1,$t(A,c),$t(A,E),$t(A,y),re&&re()},Q=A=>(re,de)=>{let ve=A?we:R,xe=()=>H(re,A,de);Ht(ve,[re,xe]),Go(()=>{$t(re,A?u:o),wt(re,A?f:l),Wo(ve)||Zo(re,i,x,xe)})};return Ne(t,{onBeforeEnter(A){Ht(T,[A]),wt(A,o),wt(A,a)},onBeforeAppear(A){Ht(Z,[A]),wt(A,u),wt(A,m)},onEnter:Q(!1),onAppear:Q(!0),onLeave(A,re){A._isLeaving=!0;let de=()=>se(A,re);wt(A,c),A._enterCancelled?(wt(A,y),Xo(A)):(Xo(A),wt(A,y)),Go(()=>{A._isLeaving&&($t(A,c),wt(A,E),Wo(G)||Zo(A,i,L,de))}),Ht(G,[A,de])},onEnterCancelled(A){H(A,!1,void 0,!0),Ht(I,[A])},onAppearCancelled(A){H(A,!0,void 0,!0),Ht(me,[A])},onLeaveCancelled(A){se(A),Ht(M,[A])}})}function Tl(e){if(e==null)return null;if(ce(e))return[vr(e.enter),vr(e.leave)];{let t=vr(e);return[t,t]}}function vr(e){return Li(e)}function wt(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Fn]||(e[Fn]=new Set)).add(t)}function $t(e,t){t.split(/\s+/).forEach(i=>i&&e.classList.remove(i));let n=e[Fn];n&&(n.delete(t),n.size||(e[Fn]=void 0))}function Go(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var Al=0;function Zo(e,t,n,i){let r=e._endId=++Al,o=()=>{r===e._endId&&i()};if(n!=null)return setTimeout(o,n);let{type:a,timeout:l,propCount:u}=Ml(e,t);if(!a)return i();let m=a+"end",f=0,c=()=>{e.removeEventListener(m,y),o()},y=E=>{E.target===e&&++f>=u&&c()};setTimeout(()=>{f<u&&c()},l+1),e.addEventListener(m,y)}function Ml(e,t){let n=window.getComputedStyle(e),i=k=>(n[k]||"").split(", "),r=i(`${Tt}Delay`),o=i(`${Tt}Duration`),a=Yo(r,o),l=i(`${In}Delay`),u=i(`${In}Duration`),m=Yo(l,u),f=null,c=0,y=0;t===Tt?a>0&&(f=Tt,c=a,y=o.length):t===In?m>0&&(f=In,c=m,y=u.length):(c=Math.max(a,m),f=c>0?a>m?Tt:In:null,y=f?f===Tt?o.length:u.length:0);let E=f===Tt&&/\b(?:transform|all)(?:,|$)/.test(i(`${Tt}Property`).toString());return{type:f,timeout:c,propCount:y,hasTransform:E}}function Yo(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,i)=>Jo(n)+Jo(e[i])))}function Jo(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function Xo(e){return(e?e.ownerDocument:document).body.offsetHeight}function Rl(e,t,n){let i=e[Fn];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}var Qo=Symbol("_vod"),Pl=Symbol("_vsh");var Ll=Symbol("");var Il=/(?:^|;)\s*display\s*:/;function Fl(e,t,n){let i=e.style,r=fe(n),o=!1;if(n&&!r){if(t)if(fe(t))for(let a of t.split(";")){let l=a.slice(0,a.indexOf(":")).trim();n[l]==null&&Ni(i,l,"")}else for(let a in t)n[a]==null&&Ni(i,a,"");for(let a in n)a==="display"&&(o=!0),Ni(i,a,n[a])}else if(r){if(t!==n){let a=i[Ll];a&&(n+=";"+a),i.cssText=n,o=Il.test(n)}}else t&&e.removeAttribute("style");Qo in e&&(e[Qo]=o?i.display:"",e[Pl]&&(i.display="none"))}var es=/\s*!important$/;function Ni(e,t,n){if(j(n))n.forEach(i=>Ni(e,t,i));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{let i=Hl(e,t);es.test(n)?e.setProperty(mt(i),n.replace(es,""),"important"):e[i]=n}}var ts=["Webkit","Moz","ms"],yr={};function Hl(e,t){let n=yr[t];if(n)return n;let i=He(t);if(i!=="filter"&&i in e)return yr[t]=i;i=fn(i);for(let r=0;r<ts.length;r++){let o=ts[r]+i;if(o in e)return yr[t]=o}return t}var ns="http://www.w3.org/1999/xlink";function is(e,t,n,i,r,o=Hr(t)){i&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(ns,t.slice(6,t.length)):e.setAttributeNS(ns,t,n):n==null||o&&!ti(n)?e.removeAttribute(t):e.setAttribute(t,o?"":Ke(n)?String(n):n)}function rs(e,t,n,i,r){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?ds(n):n);return}let o=e.tagName;if(t==="value"&&o!=="PROGRESS"&&!o.includes("-")){let l=o==="OPTION"?e.getAttribute("value")||"":e.value,u=n==null?e.type==="checkbox"?"on":"":String(n);(l!==u||!("_value"in e))&&(e.value=u),n==null&&e.removeAttribute(t),e._value=n;return}let a=!1;if(n===""||n==null){let l=typeof e[t];l==="boolean"?n=ti(n):n==null&&l==="string"?(n="",a=!0):l==="number"&&(n=0,a=!0)}try{e[t]=n}catch{}a&&e.removeAttribute(r||t)}function on(e,t,n,i){e.addEventListener(t,n,i)}function $l(e,t,n,i){e.removeEventListener(t,n,i)}var os=Symbol("_vei");function zl(e,t,n,i,r=null){let o=e[os]||(e[os]={}),a=o[t];if(i&&a)a.value=i;else{let[l,u]=Bl(t);if(i){let m=o[t]=ql(i,r);on(e,l,m,u)}else a&&($l(e,l,a,u),o[t]=void 0)}}var ss=/(?:Once|Passive|Capture)$/;function Bl(e){let t;if(ss.test(e)){t={};let i;for(;i=e.match(ss);)e=e.slice(0,e.length-i[0].length),t[i[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):mt(e.slice(2)),t]}var _r=0,Ul=Promise.resolve(),jl=()=>_r||(Ul.then(()=>_r=0),_r=Date.now());function ql(e,t){let n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;Ge(Kl(i,n.value),t,5,[i])};return n.value=e,n.attached=jl(),n}function Kl(e,t){if(j(t)){let n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(i=>r=>!r._stopped&&i&&i(r))}else return t}var as=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Wl=(e,t,n,i,r,o)=>{let a=r==="svg";t==="class"?Rl(e,i,a):t==="style"?Fl(e,n,i):qt(t)?dn(t)||zl(e,t,n,i,o):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Gl(e,t,i,a))?(rs(e,t,i),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&is(e,t,i,a,o,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!fe(i))?rs(e,He(t),i,o,t):(t==="true-value"?e._trueValue=i:t==="false-value"&&(e._falseValue=i),is(e,t,i,a))};function Gl(e,t,n,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in e&&as(t)&&ee(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){let r=e.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return as(t)&&fe(n)?!1:t in e}var wh=Symbol("_moveCb"),xh=Symbol("_enterCb");var ls=e=>{let t=e.props["onUpdate:modelValue"]||!1;return j(t)?n=>Wt(t,n):t};function Zl(e){e.target.composing=!0}function cs(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}var wr=Symbol("_assign"),ki={created(e,{modifiers:{lazy:t,trim:n,number:i}},r){e[wr]=ls(r);let o=i||r.props&&r.props.type==="number";on(e,t?"change":"input",a=>{if(a.target.composing)return;let l=e.value;n&&(l=l.trim()),o&&(l=pn(l)),e[wr](l)}),n&&on(e,"change",()=>{e.value=e.value.trim()}),t||(on(e,"compositionstart",Zl),on(e,"compositionend",cs),on(e,"change",cs))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:i,trim:r,number:o}},a){if(e[wr]=ls(a),e.composing)return;let l=(o||e.type==="number")&&!/^0\d/.test(e.value)?pn(e.value):e.value,u=t??"";l!==u&&(document.activeElement===e&&e.type!=="range"&&(i&&t===n||r&&e.value.trim()===u)||(e.value=u))}};var Yl=["ctrl","shift","alt","meta"],Jl={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Yl.some(n=>e[`${n}Key`]&&!t.includes(n))},ht=(e,t)=>{let n=e._withMods||(e._withMods={}),i=t.join(".");return n[i]||(n[i]=((r,...o)=>{for(let a=0;a<t.length;a++){let l=Jl[t[a]];if(l&&l(r,t))return}return e(r,...o)}))};var Xl=Ne({patchProp:Wl},Ol),us;function Ql(){return us||(us=Lo(Xl))}var hs=((...e)=>{let t=Ql().createApp(...e),{mount:n}=t;return t.mount=i=>{let r=tc(i);if(!r)return;let o=t._component;!ee(o)&&!o.render&&!o.template&&(o.template=r.innerHTML),r.nodeType===1&&(r.textContent="");let a=n(r,!1,ec(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),a},t});function ec(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function tc(e){return fe(e)?document.querySelector(e):e}/**
* vue v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var nc=".rec-list :is(.video-page-card-small, .video-page-operator-card-small) a[href]",$n=e=>e.match(/^\/video\/(BV[\da-z]+|av\d+)(?:\/|$)/i)?.[1],ic=new Set(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "]);function rc(e){if(e===0||e===1)return e;let t=0,n=1;for(let r=0;r<20;r++){let o=(t+n)/2;.6*o*(1-o)**2+o**3<e?t=o:n=o}let i=(t+n)/2;return i*i*(3-2*i)}function ps(){let e;function t(r){if(e?.(),r.button!==0||r.metaKey||r.ctrlKey||r.altKey||r.shiftKey)return;let o=r.target.closest?.(nc);if(!o||o.origin!==location.origin||o.target&&o.target!=="_self")return;let a=$n(location.pathname),l=$n(o.pathname);!a||!l||a===l||window.scrollY<=0||i(a,l)}function n(r){if(r.navigationType!=="traverse")return;e?.();let o=window.navigation.currentEntry;if(!o||!r.from.url||r.from.index<=o.index)return;let a=$n(new URL(r.from.url).pathname),l=$n(location.pathname);a&&l&&a!==l&&window.scrollY>0&&i(a,l)}function i(r,o){let a=new AbortController,l={signal:a.signal,passive:!0,capture:!0},u=performance.now(),m,f,c;function y(){e=null,a.abort(),cancelAnimationFrame(m)}e=y;for(let k of["wheel","pointerdown","touchstart","pagehide"])window.addEventListener(k,y,l);window.addEventListener("keydown",k=>{ic.has(k.key)&&y()},l);function E(k){let x=$n(location.pathname);if(f===void 0){if(k-u>180)return y();if(x===r){m=requestAnimationFrame(E);return}if(x!==o||window.scrollY<=0)return y();if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return window.scrollTo({top:0,behavior:"instant"}),y();c=window.scrollY,f=k}if(x!==o)return y();let L=Math.min(1,(k-f)/260),T=c*(1-rc(L));window.scrollTo({top:T,behavior:"instant"}),L===1?y():m=requestAnimationFrame(E)}m=requestAnimationFrame(E)}return window.navigation?.addEventListener("currententrychange",n),document.addEventListener("click",t,!0),()=>{e?.(),window.navigation?.removeEventListener("currententrychange",n),document.removeEventListener("click",t,!0)}}function zn(e,t){if(!e.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches){t();return}e.inert=!0,e.style.pointerEvents="none";let n=window.getComputedStyle?.(e),i={opacity:n?.opacity||"1",transform:n?.transform&&n.transform!=="none"?n.transform:"translateY(0)"};e.style.animation="none";let r={opacity:0,transform:"translateY(-5px)"};e.animate([i,r],{duration:220,easing:"cubic-bezier(0.22, 0.61, 0.36, 1)",fill:"forwards"}).finished.then(t,t)}var oc=["width","height"],sc=["width","height"],ac=["width","height"],lc=["width","height"],cc=["width","height"],uc=["width","height"],dc=["width","height"],fc=["width","height"],hc=["width","height"],pc=["width","height"],mc=["width","height"],bc=["width","height"],gc=["width","height"],vc=["width","height"],yc=["width","height"],_c=["width","height"],wc={key:0,d:"M17 7.5a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM3 21a9 9 0 0 1 18 0"},xc={key:2,d:"M11 2a10 10 0 1 0 11 11A10 10 0 0 1 11 2Z"},Ec={key:3,d:"M17 5a9 9 0 1 0 0 14M10 12h12m-4-4 4 4-4 4"},Nc=["width","height"],kc=["width","height"],Cc=["width","height"],ie={__name:"IconSvg",props:{name:{type:String,required:!0},size:{type:Number,default:20}},setup(e){return(t,n)=>e.name==="logo"?(b(),g("svg",{key:0,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[0]||(n[0]=[p("path",{d:"M7.5 3.5L10 6H14L16.5 3.5M5 6H19C20.6569 6 22 7.34315 22 9V17C22 18.6569 20.6569 20 19 20H5C3.34315 20 2 18.6569 2 17V9C2 7.34315 3.34315 6 5 6Z",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),p("path",{d:"M8.5 11.5V14M15.5 11.5V14",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round"},null,-1)])],8,oc)):e.name==="vip"?(b(),g("svg",{key:1,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[1]||(n[1]=[p("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M10 1C5.02955 1 1 5.02955 1 10C1 14.9705 5.02955 19 10 19C14.9705 19 19 14.9705 19 10C19 5.02955 14.9705 1 10 1ZM10.0006 2.63614C14.0612 2.63614 17.3642 5.93996 17.3642 9.99977C17.3642 14.0604 14.0612 17.3634 10.0006 17.3634C5.93996 17.3634 2.63696 14.0604 2.63696 9.99977C2.63696 5.93996 5.93996 2.63614 10.0006 2.63614Z",fill:"currentColor"},null,-1),p("path",{d:"M13.1381 8.05573V8.05331H10.7706C10.7859 7.8643 10.7948 7.67286 10.7948 7.47981C10.7948 7.26414 10.7843 7.05008 10.7649 6.83926C10.7658 6.82552 10.7674 6.81179 10.7674 6.79725V6.79483C10.7674 6.35541 10.4111 6 9.97254 6C9.53312 6 9.17771 6.35622 9.17771 6.79483V6.79725C9.17771 6.85137 9.18336 6.90468 9.19386 6.95557L9.18255 6.95719C9.19871 7.12924 9.20759 7.30291 9.20759 7.479C9.20759 7.67286 9.19709 7.8643 9.17771 8.0525H6.74313V8.05573C6.32876 8.08239 6 8.42649 6 8.84814V8.85057C6 9.28998 6.33683 9.64216 6.77544 9.64216C6.80937 9.64216 6.8441 9.64378 6.89903 9.64297L8.7601 9.63893C8.28837 10.7294 7.47011 11.6341 6.44507 12.2149C6.44023 12.2173 6.43619 12.2197 6.43134 12.2229C6.42003 12.2294 6.40953 12.2359 6.39822 12.2423L6.39903 12.2431C6.17528 12.3837 6.02585 12.6325 6.02585 12.916V12.9184C6.02585 13.3578 6.38207 13.7132 6.82068 13.7132C6.99111 13.7132 7.14782 13.6591 7.27706 13.5687C8.7706 12.706 9.9168 11.3094 10.4556 9.64055H13.0105C13.0517 9.64136 13.1131 9.63893 13.1131 9.63893C13.5905 9.62924 13.9039 9.2916 13.9039 8.85299V8.85057C13.9047 8.42003 13.5638 8.07108 13.1381 8.05573Z",fill:"currentColor"},null,-1),p("path",{d:"M13.7731 12.5388C13.7715 12.5356 13.7691 12.5331 13.7674 12.5307C13.74 12.4814 13.7077 12.4362 13.6713 12.3942C13.1584 11.6672 12.513 11.0412 11.7674 10.5541L11.7666 10.555C11.6366 10.4613 11.4766 10.4055 11.3046 10.4055C10.8652 10.4055 10.5098 10.7617 10.5098 11.2003V11.2028C10.5098 11.5033 10.677 11.765 10.9233 11.8999C11.5615 12.3215 12.0825 12.8045 12.4944 13.4499L12.5372 13.5041C12.6786 13.6333 12.866 13.7133 13.0728 13.7133C13.5122 13.7133 13.8676 13.3571 13.8676 12.9184V12.916C13.8668 12.7795 13.8329 12.6511 13.7731 12.5388Z",fill:"currentColor"},null,-1)])],8,sc)):e.name==="messages"?(b(),g("svg",{key:2,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[2]||(n[2]=[p("path",{d:"M15.435 17.7717H4.567C2.60143 17.7717 1 16.1723 1 14.2047V5.76702C1 3.80144 2.59942 2.20001 4.567 2.20001H15.433C17.3986 2.20001 19 3.79943 19 5.76702V14.2047C19.002 16.1703 17.4006 17.7717 15.435 17.7717ZM4.567 4.00062C3.59327 4.00062 2.8006 4.79328 2.8006 5.76702V14.2047C2.8006 15.1784 3.59327 15.9711 4.567 15.9711H15.433C16.4067 15.9711 17.1994 15.1784 17.1994 14.2047V5.76702C17.1994 4.79328 16.4067 4.00062 15.433 4.00062H4.567Z",fill:"currentColor"},null,-1),p("path",{d:"M9.99943 11.2C9.51188 11.2 9.02238 11.0667 8.59748 10.8019L8.5407 10.7635L4.3329 7.65675C3.95304 7.37731 3.88842 6.86226 4.18996 6.50976C4.48954 6.15544 5.0417 6.09699 5.4196 6.37643L9.59412 9.45943C9.84279 9.60189 10.1561 9.60189 10.4067 9.45943L14.5812 6.37643C14.9591 6.09699 15.5113 6.15544 15.8109 6.50976C16.1104 6.86409 16.0478 7.37731 15.6679 7.65675L11.4014 10.8019C10.9765 11.0667 10.487 11.2 9.99943 11.2Z",fill:"currentColor"},null,-1)])],8,ac)):e.name==="dynamics"?(b(),g("svg",{key:3,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[3]||(n[3]=[p("path",{d:"M10 10.743C7.69883 10.743 5.83333 8.87747 5.83333 6.5763C5.83333 4.27512 7.69883 2.40964 10 2.40964V10.743Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),p("path",{d:"M10 10.743C10 13.0441 8.1345 14.9096 5.83333 14.9096C3.53217 14.9096 1.66667 13.0441 1.66667 10.743H10Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),p("path",{d:"M10 10.743C10 8.44182 11.8655 6.57632 14.1667 6.57632C16.4679 6.57632 18.3333 8.44182 18.3333 10.743H10Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),p("path",{d:"M9.99999 10.743C12.3012 10.743 14.1667 12.6085 14.1667 14.9096C14.1667 17.2108 12.3012 19.0763 9.99999 19.0763V10.743Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1)])],8,lc)):e.name==="favorites"?(b(),g("svg",{key:4,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[4]||(n[4]=[p("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M11.0505 3.16759L12.7915 6.69573C12.954 7.02647 13.2702 7.25612 13.6349 7.30949L17.5294 7.87474C18.448 8.00817 18.8159 9.13785 18.1504 9.78639L15.3331 12.5334C15.0686 12.7905 14.9481 13.1609 15.0104 13.5256L15.6759 17.4031C15.8328 18.3184 14.8721 19.0171 14.0497 18.5845L10.5661 16.7537C10.2402 16.5823 9.85042 16.5823 9.52373 16.7537L6.04087 18.5845C5.21848 19.0171 4.2578 18.3184 4.41468 17.4031L5.07939 13.5256C5.14166 13.1609 5.02198 12.7905 4.75755 12.5334L1.9394 9.78639C1.27469 9.13785 1.64182 8.00817 2.56126 7.87474L6.4549 7.30949C6.82041 7.25612 7.13578 7.02647 7.29832 6.69573L9.04015 3.16759C9.45095 2.33468 10.6389 2.33468 11.0505 3.16759Z",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),p("path",{d:"M11.603 11.8739C11.413 12.5556 10.7871 13.0554 10.0447 13.0554C9.29592 13.0554 8.66679 12.5467 8.48242 11.8569",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,cc)):e.name==="history"?(b(),g("svg",{key:5,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[5]||(n[5]=[p("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M10 1.74286C5.02955 1.74286 1 5.7724 1 10.7429C1 15.7133 5.02955 19.7429 10 19.7429C14.9705 19.7429 19 15.7133 19 10.7429C19 5.7724 14.9705 1.74286 10 1.74286ZM10.0006 3.379C14.0612 3.379 17.3642 6.68282 17.3642 10.7426C17.3642 14.8033 14.0612 18.1063 10.0006 18.1063C5.93996 18.1063 2.63696 14.8033 2.63696 10.7426C2.63696 6.68282 5.93996 3.379 10.0006 3.379Z",fill:"currentColor"},null,-1),p("path",{d:"M9.99985 6.6521V10.743",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1),p("path",{d:"M12.4545 10.7427H10",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1)])],8,uc)):e.name==="watchlater"?(b(),g("svg",{key:6,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[6]||(n[6]=[p("rect",{x:"2",y:"3.5",width:"16",height:"13",rx:"2.8",stroke:"currentColor","stroke-width":"1.7"},null,-1),p("path",{d:"M8.5 7.4L13 10L8.5 12.6V7.4Z",fill:"currentColor"},null,-1)])],8,dc)):e.name==="upload"?(b(),g("svg",{key:7,width:e.size,height:e.size,viewBox:"0 0 18 18",fill:"none","aria-hidden":"true"},[...n[7]||(n[7]=[p("path",{d:"M12.0824 10H14.1412C15.0508 10 15.7882 10.7374 15.7882 11.6471V12.8824C15.7882 13.792 15.0508 14.5294 14.1412 14.5294H3.84707C2.93743 14.5294 2.20001 13.792 2.20001 12.8824V11.6471C2.20001 10.7374 2.93743 10 3.84707 10H5.90589",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),p("path",{d:"M8.99413 11.2353L8.99413 3.82353",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),p("path",{d:"M12.0823 6.29413L8.9941 3.20589L5.90587 6.29413",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,fc)):e.name==="upload-article"?(b(),g("svg",{key:8,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[8]||(n[8]=[Ln('<path fill-rule="evenodd" clip-rule="evenodd" d="M5.5 3.5H15.5C17.9853 3.5 20 5.51472 20 8V12.5C20 13.0523 20.4477 13.5 21 13.5C21.5523 13.5 22 13.0523 22 12.5V8C22 4.41015 19.0899 1.5 15.5 1.5H5.5C4.11929 1.5 3 2.61929 3 4V21C3 22.3807 4.11929 23.5 5.5 23.5H15.2615C15.8138 23.5 16.2615 23.0523 16.2615 22.5C16.2615 21.9477 15.8138 21.5 15.2615 21.5H5.5C5.22386 21.5 5 21.2761 5 21V4C5 3.72386 5.22386 3.5 5.5 3.5Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7 10C7 9.44772 7.44772 9 8 9H14C14.5523 9 15 9.44772 15 10C15 10.5523 14.5523 11 14 11H8C7.44772 11 7 10.5523 7 10Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7 14C7 13.4477 7.44772 13 8 13H11C11.5523 13 12 13.4477 12 14C12 14.5523 11.5523 15 11 15H8C7.44772 15 7 14.5523 7 14Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M22.0502 15.348C21.4644 14.7622 20.5146 14.7622 19.9288 15.348L17.454 17.8228C17.0634 18.2134 17.0634 18.8465 17.454 19.237C17.8445 19.6276 18.4777 19.6276 18.8682 19.237L20.9895 17.1157L23.1108 19.237C23.5013 19.6276 24.1345 19.6276 24.525 19.237C24.9156 18.8465 24.9156 18.2134 24.525 17.8228L22.0502 15.348Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M20.9895 14.9758C21.5418 14.9758 21.9895 15.4235 21.9895 15.9758V22.5C21.9895 23.0523 21.5418 23.5 20.9895 23.5C20.4372 23.5 19.9895 23.0523 19.9895 22.5V15.9758C19.9895 15.4235 20.4372 14.9758 20.9895 14.9758Z" fill="currentColor"></path>',5)])],8,hc)):e.name==="upload-video"?(b(),g("svg",{key:9,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[9]||(n[9]=[Ln('<path fill-rule="evenodd" clip-rule="evenodd" d="M21.556 10.1866C21.0037 10.1866 20.556 10.6343 20.556 11.1866V12.5712C20.556 13.1234 21.0037 13.5712 21.556 13.5712C22.1083 13.5712 22.556 13.1234 22.556 12.5712V11.1866C22.556 10.6343 22.1083 10.1866 21.556 10.1866ZM14.556 20.5C14.0037 20.5 13.556 20.9477 13.556 21.5C13.556 22.0523 14.0037 22.5 14.556 22.5H15.556C16.1083 22.5 16.556 22.0523 16.556 21.5C16.556 20.9477 16.1083 20.5 15.556 20.5H14.556Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M22.6093 15.348C22.0235 14.7622 21.0738 14.7622 20.488 15.348L18.0131 17.8229C17.6226 18.2134 17.6226 18.8465 18.0131 19.2371C18.4037 19.6276 19.0368 19.6276 19.4274 19.2371L21.5487 17.1158L23.67 19.2371C24.0605 19.6276 24.6937 19.6276 25.0842 19.2371C25.4747 18.8465 25.4747 18.2134 25.0842 17.8229L22.6093 15.348Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M21.5487 14.9759C22.101 14.9759 22.5487 15.4236 22.5487 15.9759V22.5C22.5487 23.0523 22.101 23.5 21.5487 23.5C20.9964 23.5 20.5487 23.0523 20.5487 22.5V15.9759C20.5487 15.4236 20.9964 14.9759 21.5487 14.9759Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M3.20868 5.5H19.556C20.1083 5.5 20.556 5.94771 20.556 6.5V11.8911H22.556V6.5C22.556 4.84315 21.2129 3.5 19.556 3.5H3.20868C1.55183 3.5 0.208679 4.84315 0.208679 6.5V19.5C0.208679 21.1569 1.55182 22.5 3.20868 22.5H15.453V20.5H3.20868C2.65639 20.5 2.20868 20.0523 2.20868 19.5V6.5C2.20868 5.94772 2.6564 5.5 3.20868 5.5Z" fill="currentColor"></path><path d="M13.3617 12.134C14.0284 12.5189 14.0284 13.4811 13.3617 13.866L10.3617 15.5981C9.69503 15.983 8.86169 15.5019 8.86169 14.7321V11.2679C8.86169 10.4981 9.69503 10.017 10.3617 10.4019L13.3617 12.134Z" fill="currentColor"></path>',5)])],8,pc)):e.name==="upload-manage"?(b(),g("svg",{key:10,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[10]||(n[10]=[p("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M16 3.5H6C5.72386 3.5 5.5 3.72386 5.5 4V21C5.5 21.2761 5.72386 21.5 6 21.5H11.5C12.0523 21.5 12.5 21.9477 12.5 22.5C12.5 23.0523 12.0523 23.5 11.5 23.5H6C4.61929 23.5 3.5 22.3807 3.5 21V4C3.5 2.61929 4.61929 1.5 6 1.5H16C19.5899 1.5 22.5 4.41015 22.5 8V12.2806C22.5 12.8329 22.0523 13.2806 21.5 13.2806C20.9477 13.2806 20.5 12.8329 20.5 12.2806V8C20.5 5.51472 18.4853 3.5 16 3.5ZM15 10.634C15.6667 11.0189 15.6667 11.9811 15 12.366L12 14.0981C11.3333 14.483 10.5 14.0019 10.5 13.2321V9.76795C10.5 8.99815 11.3333 8.51702 12 8.90192L15 10.634ZM23.9227 20.238C24.2799 19.6192 24.2799 18.8568 23.9227 18.238L22.3274 15.4748C21.9701 14.856 21.3098 14.4748 20.5953 14.4748H17.4047C16.6902 14.4748 16.0299 14.856 15.6727 15.4748L14.0774 18.238C13.7201 18.8568 13.7201 19.6192 14.0774 20.238L15.6727 23.0011C16.0299 23.6199 16.6902 24.0011 17.4047 24.0011H20.5953C21.3098 24.0011 21.9701 23.6199 22.3274 23.0011L23.9227 20.238ZM17.2604 16.7248C17.3497 16.5701 17.5148 16.4748 17.6934 16.4748H20.3066C20.4853 16.4748 20.6503 16.5701 20.7397 16.7248L22.0463 18.988C22.1356 19.1427 22.1356 19.3333 22.0463 19.488L20.7397 21.7511C20.6503 21.9058 20.4853 22.0011 20.3066 22.0011H17.6934C17.5148 22.0011 17.3497 21.9058 17.2604 21.7511L15.9538 19.488C15.8644 19.3333 15.8644 19.1427 15.9538 18.988L17.2604 16.7248ZM19 17.9879C18.3096 17.9879 17.75 18.5476 17.75 19.2379C17.75 19.9283 18.3096 20.4879 19 20.4879C19.6904 20.4879 20.25 19.9283 20.25 19.2379C20.25 18.5476 19.6904 17.9879 19 17.9879Z",fill:"currentColor"},null,-1)])],8,mc)):e.name==="upload-audio"?(b(),g("svg",{key:11,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[11]||(n[11]=[p("path",{d:"M10.5 18.5V6.5L20.5 4.5V16.5",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),p("circle",{cx:"7.5",cy:"18.5",r:"3",stroke:"currentColor","stroke-width":"2"},null,-1),p("circle",{cx:"17.5",cy:"16.5",r:"3",stroke:"currentColor","stroke-width":"2"},null,-1)])],8,bc)):e.name==="upload-creator"?(b(),g("svg",{key:12,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[12]||(n[12]=[p("path",{d:"M4.5 11.5L13 4.5L21.5 11.5V20.5C21.5 21.3284 20.8284 22 20 22H6C5.17157 22 4.5 21.3284 4.5 20.5V11.5Z",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"},null,-1),p("path",{d:"M10 22V14.5H16V22",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"},null,-1)])],8,gc)):e.name==="search"?(b(),g("svg",{key:13,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[13]||(n[13]=[p("circle",{cx:"11",cy:"11",r:"7",stroke:"currentColor","stroke-width":"2"},null,-1),p("path",{d:"M20 20L16.2 16.2",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,vc)):e.name==="close"?(b(),g("svg",{key:14,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[14]||(n[14]=[p("path",{d:"M7 7L17 17M17 7L7 17",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,yc)):["profile","services","moon","logout"].includes(e.name)?(b(),g("svg",{key:15,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[e.name==="profile"?(b(),g("path",wc)):e.name==="services"?(b(),g(K,{key:1},[n[15]||(n[15]=p("path",{d:"M10.4 2.9Q12 1 13.6 2.9L16 6l4.2 1.2q2.2.7 1 3L19 14l.3 4.6q0 2.6-2.5 2L12 19.3l-4.8 1.3q-2.5.6-2.5-2L5 14l-2.2-3.8q-1.2-2.3 1-3L8 6Z"},null,-1)),n[16]||(n[16]=p("path",{fill:"currentColor",stroke:"none",d:"m12 8 1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4Z"},null,-1))],64)):e.name==="moon"?(b(),g("path",xc)):(b(),g("path",Ec))],8,_c)):e.name==="chevron"?(b(),g("svg",{key:16,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[17]||(n[17]=[p("path",{d:"M6 9L12 15L18 9",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,Nc)):e.name==="refresh"?(b(),g("svg",{key:17,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[18]||(n[18]=[p("path",{d:"M19.5 12A7.5 7.5 0 1 1 17.3 6.7M19.5 4.5V8.5H15.5",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,kc)):(b(),g("svg",{key:18,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[19]||(n[19]=[p("circle",{cx:"12",cy:"12",r:"8",stroke:"currentColor","stroke-width":"1.8"},null,-1)])],8,Cc))}};function Ci(e,t=12){if(!e||typeof e.getBoundingClientRect!="function")return;e.style.setProperty("--bh-shift-x","0px");let n=e.getBoundingClientRect(),i=window.innerWidth||document.documentElement?.clientWidth||0,r=Math.max(n.width,e.offsetWidth||0);if(!i||!r)return;let o=Math.max(n.right,n.left+r),a=0;return o>i-t&&(a=i-t-o),n.left+a<t&&(a=t-n.left),a=Math.round(a),a!==0&&e.style.setProperty("--bh-shift-x",`${a}px`),a}function Oi(){let e=new Set;function t(o){o.code&&e.add(o.code),o.stopPropagation()}function n(o){o.stopPropagation()}function i(o){(!o.code||e.has(o.code))&&(o.code&&e.delete(o.code),o.stopPropagation())}function r(){e.clear()}return{onKeydown:t,onKeypress:n,onKeyup:i,onBlur:r}}var Ze={nav:6e4,stat:6e4,unread:45e3,searchDefault:12e4,hotSearch:12e4,dynamics:3e4,favorites:6e4,watchlater:3e4,history:3e4,live:3e4},sn=new Map,Bn=new Map,Nt="bewly_search_history",Nr="bewly_user_cache",Oc="bewly_dyn_baseline_",Sc=20;function Ye(e,t){let n=sn.get(e);return n?Date.now()-n.at>t?(sn.delete(e),null):n.value:null}function Je(e,t){return sn.set(e,{value:t,at:Date.now()}),t}function Si(e=""){if(!e){sn.clear();return}for(let t of sn.keys())t.startsWith(e)&&sn.delete(t)}function Et(e,t=""){if(!e||typeof e!="string")return"";let n=e.trim();return n.startsWith("//")?n="https:"+n:n.startsWith("http://")&&(n="https://"+n.slice(7)),t&&n.includes("hdslb.com")&&!n.includes("@")&&(n+=t),n}function bs(){let e=(document.cookie||"").match(/(?:^|;\s*)bili_jct=([^;]+)/);return e?decodeURIComponent(e[1]):""}function kt(){let e=(document.cookie||"").match(/(?:^|;\s*)DedeUserID=(\d+)/);return e?Number(e[1]):0}function gs(e,t){return typeof chrome<"u"&&chrome.storage?.local?new Promise(n=>{chrome.storage.local.get({[e]:t},i=>{n(i?i[e]:t)})}):Promise.resolve(t)}function kr(e,t){return typeof chrome<"u"&&chrome.storage?.local?new Promise(n=>{chrome.storage.local.set({[e]:t},n)}):Promise.resolve()}async function vs(){let e=kt();if(!e)return null;let t=await gs(Nr,null);return!t||!t.isLogin||Number(t.mid)!==e?null:t}async function ys(e){if(!e||!e.isLogin||!e.mid){await kr(Nr,null);return}await kr(Nr,{isLogin:!0,mid:Number(e.mid),uname:String(e.uname||""),face:String(e.face||""),money:Number(e.money??0),bcoin:Number(e.bcoin??0),isSenior:!!e.isSenior,level:Number(e.level??0),currentExp:Number(e.currentExp??0),nextExp:Number(e.nextExp??0),isVip:!!e.isVip,vipLabel:String(e.vipLabel||"")})}function Di(e){return`${Oc}${e}`}async function _s(e){if(!e)return"";let t=await gs(Di(e),"");return typeof t=="string"?t:""}function Dc(e,t){let n=String(e||"").trim(),i=String(t||"").trim();if(!n&&!i)return 0;if(!n)return-1;if(!i)return 1;if(/^\d+$/.test(n)&&/^\d+$/.test(i)){let r=BigInt(n),o=BigInt(i);return r===o?0:r>o?1:-1}return n.localeCompare(i)}async function Un(e,t){if(!e||!t)return;let n=String(t).trim();if(!n)return;let i=await _s(e);i&&Dc(n,i)<=0||await kr(Di(e),n)}var Vc=new Set(["s.search.bilibili.com","passport.bilibili.com"]);function Tc(e){try{return Vc.has(new URL(e).hostname)}catch{return!1}}async function Er(e,{method:t="GET",body:n,contentType:i,credentials:r="include"}={}){let o=await new Promise((a,l)=>{chrome.runtime.sendMessage({type:"bewly-api",url:e,method:t,body:n,contentType:i,credentials:r},u=>{chrome.runtime.lastError?l(new Error(chrome.runtime.lastError.message)):a(u)})});if(o?.ok)return o.data;throw new Error(o?.status?`HTTP ${o.status}`:"Proxy request failed")}async function ms(e,{method:t="GET",body:n,contentType:i,credentials:r="include"}={}){let o={Accept:"application/json, text/plain, */*"};i&&(o["Content-Type"]=i);let a={method:t,credentials:r,headers:o};n!==void 0&&t!=="GET"&&t!=="HEAD"&&(a.body=n);let l=await fetch(e,a);if(!l.ok)throw new Error(`HTTP ${l.status}`);return l.json()}async function Se(e,t={}){let n=(t.method||"GET").toUpperCase(),i=(t.credentials||"include")+":"+e,r=n==="GET";if(r&&Bn.has(i))return Bn.get(i);let a=(async()=>{let l=typeof chrome<"u"&&typeof chrome.runtime?.sendMessage=="function",u=typeof fetch=="function";if(Tc(e)&&l)try{return await Er(e,t)}catch{if(u)return ms(e,t);throw new Error("Request failed")}if(u)try{return await ms(e,t)}catch{if(l)return Er(e,t);throw new Error("Request failed")}if(l)return Er(e,t);throw new Error("No fetch implementation available")})();if(!r)return a;Bn.set(i,a);try{return await a}finally{Bn.get(i)===a&&Bn.delete(i)}}async function ws(e=!1){if(!e){let o=Ye("nav",Ze.nav);if(o)return o}let i=(await Se("https://api.bilibili.com/x/web-interface/nav"))?.data||{},r={isLogin:!!i.isLogin,mid:i.mid||0,uname:i.uname||"",face:Et(i.face,"@160w_160h_1c.webp"),money:Number(i.money??0),bcoin:Number(i.wallet?.bcoin_balance??0),isSenior:Number(i.is_senior_member)===1,level:Number(i.level_info?.current_level??0),currentExp:Number(i.level_info?.current_exp??0),nextExp:i.level_info?.next_exp==="--"?0:Number(i.level_info?.next_exp??0),isVip:Number(i.vipStatus)===1,vipLabel:i.vip?.label?.text||(Number(i.vipStatus)===1?"\u5927\u4F1A\u5458":"")};return ys(r).catch(()=>{}),Je("nav",r)}async function xs(e=!1){let t="stat";if(!e){let r=Ye(t,Ze.stat);if(r)return r}let i=(await Se("https://api.bilibili.com/x/web-interface/nav/stat"))?.data||{};return Je(t,{following:Number(i.following??0),follower:Number(i.follower??0),dynamicCount:Number(i.dynamic_count??0)})}async function Cr(e=!1,t=0){let n="unread";if(!e){let I=Ye(n,Ze.unread);if(I)return I}let i=t||kt(),r=await _s(i),o=r?`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all/update?type=all&update_baseline=${encodeURIComponent(r)}`:"https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=all",[a,l,u]=await Promise.allSettled([Se("https://api.bilibili.com/x/msgfeed/unread"),Se("https://api.vc.bilibili.com/session_svr/v1/session_svr/single_unread?build=0&mobi_app=web"),Se(o)]),m=a.status==="fulfilled"?a.value?.data||{}:{},f=l.status==="fulfilled"?l.value?.data||{}:{},c=u.status==="fulfilled"?u.value?.data||{}:{},y=0;if(r)y=Number(c.update_num??0);else if(i){let I=c.update_baseline||c.items?.[0]?.id_str||"";I&&Un(i,I).catch(()=>{})}let E=Number(m.reply??0),k=Number(m.at??0),x=Number(m.like??0),L=Number(m.sys_msg??0),T=Number(f.follow_unread??0)+Number(f.unfollow_unread??0),R=E+k+x+L+T;return Je(n,{reply:E,at:k,like:x,sys:L,dm:T,messagesTotal:R,dynamicsTotal:y})}async function Or(e,t=""){let n=e||kt();if(n){if(Si("unread"),t){await Un(n,t);return}try{let i=await Se("https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=all"),r=i?.data?.update_baseline||i?.data?.items?.[0]?.id_str||"";r&&await Un(n,r)}catch{}}}function jn(e,t){return Se(e,{credentials:t?"include":"omit"})}async function Es(e=!0){let t="searchDefault:"+e,n=Ye(t,Ze.searchDefault);if(n)return n;try{let r=(await jn("https://api.bilibili.com/x/web-interface/wbi/search/default?web_location=333.337",e))?.data||{};return Je(t,{showName:r.show_name||"\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",keyword:r.name||"",url:r.url||""})}catch{return{showName:"\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",keyword:"",url:""}}}async function Ns(e=!0){let t="hotSearch:"+e,n=Ye(t,Ze.hotSearch);if(n)return n;let i=[];try{i=(await jn("https://api.bilibili.com/x/web-interface/wbi/search/square?limit=10&platform=web&web_location=333.337",e))?.data?.trending?.list||[]}catch{i=(await jn("https://s.search.bilibili.com/main/hotword",e))?.list||[]}let r=i.slice(0,10).map((o,a)=>({rank:a+1,keyword:o.keyword||o.show_name||"",showName:o.show_name||o.keyword||""}));return Je(t,r)}async function ks(e,t=!0){let n=(e||"").trim();if(!n)return[];let i=encodeURIComponent(n),r;try{let o=await jn(`https://api.bilibili.com/x/web-interface/suggest?term=${i}&highlight=0&spmid=333.337&web_location=333.337`,t);if(o?.code!==0||o.data?.code!==0)throw new Error("Suggestion request failed");r=o.data.result?.tag}catch{r=(await jn(`https://s.search.bilibili.com/main/suggest?term=${i}&main_ver=v1&highlight=`,t))?.result?.tag}return Array.isArray(r)?r.slice(0,10).map(o=>({value:String(o.value||"").trim()})).filter(o=>o.value):[]}async function qn(){if(typeof chrome<"u"&&chrome.storage?.local){let e=await new Promise(t=>{chrome.storage.local.get({[Nt]:[]},t)});return Array.isArray(e?.[Nt])?e[Nt]:[]}return[]}async function Sr(e){let t=(e||"").trim();if(!t)return qn();let n=await qn(),i=[t,...n.filter(r=>r!==t)].slice(0,Sc);return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(r=>chrome.storage.local.set({[Nt]:i},r)),i}async function Cs(e){let n=(await qn()).filter(i=>i!==e);return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(i=>chrome.storage.local.set({[Nt]:n},i)),n}async function Os(){return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(e=>chrome.storage.local.set({[Nt]:[]},e)),[]}async function Ss(e="video",t=!1){let n=`dynamics:${e}`;if(!t){let l=Ye(n,Ze.dynamics);if(l)return l}let i=await Se(`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=${encodeURIComponent(e)}`),r=i?.data?.update_baseline||i?.data?.items?.[0]?.id_str||"",a=(i?.data?.items||[]).map(l=>{let u=l.modules?.module_author||{},m=l.modules?.module_dynamic||{},f=m.major||{},c=f.archive,y=f.opus,E=f.article,k=m.desc?.text||y?.summary?.text||"";if(c)return{id:l.id_str||c.bvid,kind:"video",bvid:c.bvid||"",aid:c.aid||"",title:c.title||k||"\u65E0\u6807\u9898\u89C6\u9891",cover:Et(c.cover,"@320w_200h_1c.webp"),duration:c.duration_text||"",url:c.jump_url?c.jump_url.startsWith("//")?"https:"+c.jump_url:c.jump_url:`https://www.bilibili.com/video/${c.bvid}`,authorName:u.name||"",authorFace:Et(u.face,"@64w_64h_1c.webp"),pubTime:u.pub_time||""};if(y||E||k){let x=y?.pics?.[0]?.url||E?.covers?.[0]||"",L=y?.jump_url||E?.jump_url||`https://t.bilibili.com/${l.id_str}`;return{id:l.id_str||String(Math.random()),kind:"post",bvid:"",aid:"",title:y?.title||E?.title||k.slice(0,60)||"\u52A8\u6001\u66F4\u65B0",cover:Et(x,"@320w_200h_1c.webp"),duration:E?"\u4E13\u680F":"\u52A8\u6001",url:L.startsWith("//")?"https:"+L:L,authorName:u.name||"",authorFace:Et(u.face,"@64w_64h_1c.webp"),pubTime:u.pub_time||""}}return null}).filter(Boolean).slice(0,20);return Je(n,{items:a,baseline:r})}async function Ds(e,t=!1){if(!e)return[];let n=`favorites:folders:${e}`;if(!t){let o=Ye(n,Ze.favorites);if(o)return o}let r=((await Se(`https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=${encodeURIComponent(e)}`))?.data?.list||[]).map(o=>({id:o.id,title:o.title||"\u9ED8\u8BA4\u6536\u85CF\u5939",count:Number(o.media_count??0)}));return Je(n,r)}async function Vs(e,t=!1){if(!e)return[];let n=`favorites:items:${e}`;if(!t){let o=Ye(n,Ze.favorites);if(o)return o}let r=((await Se(`https://api.bilibili.com/x/v3/fav/resource/list?media_id=${encodeURIComponent(e)}&pn=1&ps=20&platform=web`))?.data?.medias||[]).map(o=>({id:o.id,bvid:o.bvid||"",title:o.title||"",cover:Et(o.cover,"@320w_200h_1c.webp"),duration:an(o.duration),authorName:o.upper?.name||"",url:o.bvid?`https://www.bilibili.com/video/${o.bvid}`:`https://www.bilibili.com/video/av${o.id}`}));return Je(n,r)}async function Ts(e=!1){let t="watchlater";if(!e){let r=Ye(t,Ze.watchlater);if(r)return r}let i=((await Se("https://api.bilibili.com/x/v2/history/toview/web"))?.data?.list||[]).slice(0,24).map(r=>({aid:r.aid,bvid:r.bvid||"",title:r.title||"",cover:Et(r.pic,"@320w_200h_1c.webp"),duration:an(r.duration),progressPercent:Ls(r.progress,r.duration),authorName:r.owner?.name||"",url:r.bvid?`https://www.bilibili.com/list/watchlater?bvid=${r.bvid}`:`https://www.bilibili.com/list/watchlater?oid=${r.aid}`}));return Je(t,i)}async function As(e){let t=bs();if(!t||!e)return!1;let n=new URLSearchParams({aid:String(e),csrf:t}).toString();return(await Se("https://api.bilibili.com/x/v2/history/toview/del",{method:"POST",body:n,contentType:"application/x-www-form-urlencoded"}))?.code===0?(Si("watchlater"),!0):!1}async function Ms(e=!1){let t="history";if(!e){let r=Ye(t,Ze.history);if(r)return r}let i=((await Se("https://api.bilibili.com/x/web-interface/history/cursor?ps=30&type=all"))?.data?.list||[]).map(r=>{let o=r.history||{},a=r.uri||"";a||(o.bvid?a=`https://www.bilibili.com/video/${o.bvid}`:o.business==="pgc"&&o.epid?a=`https://www.bilibili.com/bangumi/play/ep${o.epid}`:o.business==="live"&&o.oid?a=`https://live.bilibili.com/${o.oid}`:o.business==="article"&&o.oid?a=`https://www.bilibili.com/read/cv${o.oid}`:a="https://www.bilibili.com/account/history");let l=r.cover||r.covers?.[0]||"";return{id:`${o.business||"v"}-${o.oid||o.bvid||r.view_at}`,bvid:o.bvid||"",title:r.title||"",cover:Et(l,"@320w_200h_1c.webp"),authorName:r.author_name||"",badge:r.badge||"",duration:an(r.duration),progressText:Ac(r.progress,r.duration),progressPercent:Ls(r.progress,r.duration),viewTime:Mc(r.view_at),url:a}});return Je(t,i)}async function Rs(e=!1){let t="live";if(!e){let r=Ye(t,Ze.live);if(r)return r}let i=((await Se("https://api.live.bilibili.com/xlive/web-ucenter/user/following?page=1&page_size=24&ignoreRecord=1&hit_ab=true"))?.data?.list||[]).filter(r=>Number(r.live_status)===1).slice(0,12).map(r=>({roomid:r.roomid,uname:r.uname||"",title:r.title||"",face:Et(r.face,"@96w_96h_1c.webp"),area:r.area_name_v2||"",url:`https://live.bilibili.com/${r.roomid}`}));return Je(t,i)}async function Ps(){let e=bs();if(!e)return!1;let t=new URLSearchParams({biliCSRF:e}).toString();return(await Se("https://passport.bilibili.com/login/exit/v2",{method:"POST",body:t,contentType:"application/x-www-form-urlencoded"}))?.code===0?(ys(null).catch(()=>{}),!0):!1}function an(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=Math.floor(t/3600),i=Math.floor(t%3600/60),r=Math.floor(t%60),o=a=>String(a).padStart(2,"0");return n>0?`${n}:${o(i)}:${o(r)}`:`${o(i)}:${o(r)}`}function Ls(e,t){let n=Number(e),i=Number(t);return n===-1?100:!Number.isFinite(n)||!Number.isFinite(i)||i<=0||n<=0?0:Math.min(100,Math.max(4,Math.round(n/i*100)))}function Ac(e,t){let n=Number(e);return n===-1?"\u5DF2\u770B\u5B8C":!Number.isFinite(n)||n<=0?"":Number(t)>0?`${an(n)} / ${an(t)}`:an(n)}function Mc(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t*1e3),i=new Date,r=l=>String(l).padStart(2,"0"),o=`${r(n.getHours())}:${r(n.getMinutes())}`;if(n.toDateString()===i.toDateString())return`\u4ECA\u5929 ${o}`;let a=new Date(i);return a.setDate(i.getDate()-1),n.toDateString()===a.toDateString()?`\u6628\u5929 ${o}`:`${n.getMonth()+1}-${n.getDate()} ${o}`}var Rc=["placeholder"],Pc={type:"submit",class:"bh-search-btn","aria-label":"\u641C\u7D22"},Lc=["aria-busy"],Ic=["inert"],Fc=["onClick"],Hc=["inert"],$c={class:"bh-section-head"},zc={class:"bh-history-tags"},Bc=["onClick"],Uc={class:"bh-history-label"},jc=["aria-label","onClick"],qc=["inert"],Kc={key:0,class:"bh-state-box"},Wc={key:1,class:"bh-trending-grid"},Gc=["onClick"],Zc={class:"bh-trending-text"},Yc={key:2,class:"bh-state-box"},Is={__name:"SearchBar",props:{personalized:{type:Boolean,default:!0},openInNewTab:{type:Boolean,default:!1},isVideoPage:{type:Boolean,default:!1}},setup(e){let t=e,n=q(null),i=q(null),r=q(null),o=q(""),a=q(""),l=q(!1),u=q(!1),m=q("\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B"),f=q(""),c=q(""),y=q([]),E=q([]),k=q([]),x=q(""),L=q(-1),T=q(!1),R=Oi(),I=null,G=0,M=!1;function Z(P){if(!P||typeof P!="string")return"";let D=P.trim();D.startsWith("//")&&(D="https:"+D);try{let s=new URL(D);if((s.protocol==="https:"||s.protocol==="http:")&&(s.hostname==="bilibili.com"||s.hostname.endsWith(".bilibili.com")))return s.href}catch{return""}return""}function we(){if(location.hostname==="search.bilibili.com"){let D=new URLSearchParams(location.search).get("keyword");D&&(o.value=D,a.value=D)}}let me=!1;function H(P,D){if(D!=="local"||!P[Nt])return;me=!0;let s=P[Nt].newValue;y.value=Array.isArray(s)?s:[]}function se(){M||(M=!0,chrome.storage.onChanged.addListener(H),qn().then(P=>{me||(y.value=P)}).catch(()=>{}),Q(),A())}async function Q(){let P=t.personalized,D=await Es(P);P===t.personalized&&(m.value=D.showName,f.value=D.keyword,c.value=Z(D.url))}async function A(){let P=t.personalized;T.value=!0;let D=await Ns(P).catch(()=>[]);P===t.personalized&&(E.value=D,T.value=!1)}pr(()=>t.personalized,()=>{m.value="\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",f.value=c.value="",E.value=[],Q(),M&&A(),l.value&&Fe(0)});function re(){en(()=>{r.value&&Ci(r.value)})}function de(){l.value=!0,document.addEventListener("pointerdown",et,!0),re(),se()}function ve(){l.value||(de(),Fe(0))}function xe(P=!1){clearTimeout(I),G+=1,P||(x.value="",k.value=[]),L.value=-1}function De(){l.value&&(l.value=!1,document.removeEventListener("pointerdown",et,!0)),xe()}function Xe(P){P.isComposing||(l.value||de(),Fe(180,!0))}function Fe(P,D=!1){a.value=o.value;let s=a.value.trim();if(xe(D&&!!s),!s){re();return}let d=G;I=setTimeout(async()=>{let h=await ks(s,t.personalized).catch(()=>[]);G===d&&(x.value=s,k.value=h,h.length&&re())},P)}function zt(P,D){let s=(D||"").trim();if(!s)return[{text:P,match:!1}];let d=P.toLowerCase(),h=s.toLowerCase(),v=d.indexOf(h);return v<0?[{text:P,match:!1}]:[...v>0?[{text:P.slice(0,v),match:!1}]:[],{text:P.slice(v,v+s.length),match:!0},...v+s.length<P.length?[{text:P.slice(v+s.length),match:!1}]:[]]}function pt(P){t.isVideoPage||t.openInNewTab?window.open(P,"_blank","noopener"):location.href=P}async function Ve(P){let D=(P??o.value).trim();if(!D){if(c.value){De(),pt(c.value);return}let s=f.value.trim();if(!s)return;o.value=s,a.value=s,await Sr(s),De(),pt(`https://search.bilibili.com/all?keyword=${encodeURIComponent(s)}`);return}o.value=D,a.value=D,await Sr(D),De(),pt(`https://search.bilibili.com/all?keyword=${encodeURIComponent(D)}`)}function ke(){o.value="",a.value="",xe(),i.value?.focus(),ve(),re()}async function Bt(P){await Cs(P)}async function Ut(){await Os()}function cn(P){return u.value||P.isComposing||P.keyCode===229}function Qe(P){if(R.onKeydown(P),!cn(P)){if(P.key==="Escape"){P.preventDefault(),De(),i.value?.blur();return}if(P.key==="Enter"){if(P.preventDefault(),P.repeat)return;L.value>=0&&k.value[L.value]?Ve(k.value[L.value].value):Ve();return}if(!(tt.value||!k.value.length)){if(P.key==="ArrowDown"){P.preventDefault();let D=L.value<0?0:Math.min(k.value.length-1,L.value+1);L.value=D,o.value=k.value[D].value}else if(P.key==="ArrowUp")if(P.preventDefault(),L.value<=0)L.value=-1,o.value=a.value;else{let D=L.value-1;L.value=D,o.value=k.value[D].value}}}}function Ue(P){R.onBlur();let D=P.relatedTarget;(!D||!n.value?.contains(D))&&De()}function et(P){if(!l.value)return;let D=P.composedPath?.()||[];n.value&&!D.includes(n.value)&&De()}let tt=be(()=>x.value!==a.value.trim()),nt=be(()=>l.value&&(!x.value||k.value.length>0));return nn(()=>{we(),typeof requestIdleCallback=="function"?requestIdleCallback(Q):setTimeout(Q,300)}),Pn(()=>{M&&chrome.runtime?.id&&chrome.storage.onChanged.removeListener(H),xe(),R.onBlur(),document.removeEventListener("pointerdown",et,!0)}),(P,D)=>(b(),g("div",{ref_key:"rootRef",ref:n,class:"bh-search-wrap",onFocusout:Ue},[p("form",{class:ue(["bh-search-box",{"is-focused":l.value}]),role:"search",onSubmit:D[6]||(D[6]=ht(s=>Ve(),["prevent"]))},[_i(p("input",{ref_key:"inputRef",ref:i,"onUpdate:modelValue":D[0]||(D[0]=s=>o.value=s),class:"bh-search-input",type:"text",inputmode:"search",enterkeyhint:"search",accesskey:"s",maxlength:"100",autocomplete:"off",placeholder:m.value,"aria-label":"\u641C\u7D22 B \u7AD9\u5185\u5BB9",onFocus:ve,onClick:ve,onInput:Xe,onCompositionstart:D[1]||(D[1]=s=>u.value=!0),onCompositionend:D[2]||(D[2]=s=>u.value=!1),onKeydown:Qe,onKeypress:D[3]||(D[3]=(...s)=>oe(R).onKeypress&&oe(R).onKeypress(...s)),onKeyup:D[4]||(D[4]=(...s)=>oe(R).onKeyup&&oe(R).onKeyup(...s))},null,40,Rc),[[ki,o.value]]),o.value?(b(),g("button",{key:0,type:"button",class:"bh-search-clear","aria-label":"\u6E05\u7A7A\u641C\u7D22\u8BCD",onMousedown:D[5]||(D[5]=ht(()=>{},["prevent"])),onClick:ke},[B(ie,{name:"close",size:14})],32)):W("v-if",!0),p("button",Pc,[B(ie,{name:"search",size:16})])],34),B(Hn,{css:!1,onLeave:oe(zn)},{default:tn(()=>[nt.value?(b(),g("div",{key:0,ref_key:"panelRef",ref:r,class:"bh-search-panel","aria-busy":tt.value},[k.value.length?(b(),g("div",{key:0,class:"bh-suggest-list",inert:tt.value},[(b(!0),g(K,null,he(k.value,(s,d)=>(b(),g("button",{key:s.value,type:"button",class:ue(["bh-suggest-item",{"is-active":d===L.value}]),onMousedown:D[7]||(D[7]=ht(()=>{},["prevent"])),onClick:h=>Ve(s.value)},[B(ie,{name:"search",size:14}),p("span",null,[(b(!0),g(K,null,he(zt(s.value,x.value),(h,v)=>(b(),g("span",{key:v,class:ue({"bh-suggest-hl":h.match})},$(h.text),3))),128))])],42,Fc))),128))],8,Ic)):(b(),g(K,{key:1},[y.value.length?(b(),g("div",{key:0,class:"bh-search-section",inert:tt.value},[p("div",$c,[D[12]||(D[12]=p("span",{class:"bh-section-title"},"\u641C\u7D22\u5386\u53F2",-1)),p("button",{type:"button",class:"bh-text-btn",onMousedown:D[8]||(D[8]=ht(()=>{},["prevent"])),onClick:Ut},"\u6E05\u7A7A",32)]),p("div",zc,[(b(!0),g(K,null,he(y.value,s=>(b(),g("span",{key:s,class:"bh-history-tag"},[p("button",{type:"button",class:"bh-history-btn",onMousedown:D[9]||(D[9]=ht(()=>{},["prevent"])),onClick:d=>Ve(s)},[p("span",Uc,$(s),1)],40,Bc),p("button",{type:"button",class:"bh-history-del","aria-label":`\u5220\u9664\u641C\u7D22\u5386\u53F2 ${s}`,onMousedown:D[10]||(D[10]=ht(()=>{},["prevent"])),onClick:d=>Bt(s)}," \xD7 ",40,jc)]))),128))])],8,Hc)):W("v-if",!0),p("div",{class:"bh-search-section",inert:tt.value},[D[13]||(D[13]=p("div",{class:"bh-section-head"},[p("span",{class:"bh-section-title"},"bilibili \u70ED\u641C")],-1)),T.value&&!E.value.length?(b(),g("div",Kc,"\u6B63\u5728\u52A0\u8F7D\u70ED\u641C...")):E.value.length?(b(),g("div",Wc,[(b(!0),g(K,null,he(E.value,s=>(b(),g("button",{key:s.keyword+s.rank,type:"button",class:"bh-trending-item",onMousedown:D[11]||(D[11]=ht(()=>{},["prevent"])),onClick:d=>Ve(s.keyword)},[p("span",{class:ue(["bh-rank",{"is-top":s.rank<=3}])},$(s.rank),3),p("span",Zc,$(s.showName),1)],40,Gc))),128))])):(b(),g("div",Yc,"\u6682\u65E0\u70ED\u641C\u6570\u636E"))],8,qc)],64))],8,Lc)):W("v-if",!0)]),_:1},8,["onLeave"])],544))}};var Kn={logo:{label:"\u9996\u9875",href:"https://www.bilibili.com/",hasPanel:!1},categories:{label:"\u5206\u533A",href:"https://www.bilibili.com/",hasPanel:!0},bangumi:{label:"\u756A\u5267",href:"https://www.bilibili.com/anime/",hasPanel:!1},live:{label:"\u76F4\u64AD",href:"https://live.bilibili.com/",hasPanel:!0},ranking:{label:"\u6392\u884C\u699C",href:"https://www.bilibili.com/v/popular/rank/all",hasPanel:!1},game:{label:"\u6E38\u620F\u4E2D\u5FC3",href:"https://game.bilibili.com/platform",hasPanel:!1},mall:{label:"\u4F1A\u5458\u8D2D",href:"https://show.bilibili.com/platform/home.html",hasPanel:!1},manga:{label:"\u6F2B\u753B",href:"https://manga.bilibili.com/",hasPanel:!1},download:{label:"\u4E0B\u8F7D\u5BA2\u6237\u7AEF",href:"https://app.bilibili.com/",hasPanel:!1}},ln={userInfo:{label:"\u767B\u5F55",href:"https://space.bilibili.com/",hasPanel:!0},vip:{label:"\u5927\u4F1A\u5458",href:"https://account.bilibili.com/big",hasPanel:!1},messages:{label:"\u6D88\u606F",href:"https://message.bilibili.com/",hasPanel:!0},dynamics:{label:"\u52A8\u6001",href:"https://t.bilibili.com/",hasPanel:!0},favorites:{label:"\u6536\u85CF",href:"https://space.bilibili.com/",hasPanel:!0},watchlater:{label:"\u7A0D\u540E\u518D\u770B",href:"https://www.bilibili.com/list/watchlater",hasPanel:!0},history:{label:"\u5386\u53F2",href:"https://www.bilibili.com/account/history",hasPanel:!0},upload:{label:"\u6295\u7A3F",href:"https://member.bilibili.com/platform/upload/video/frame",hasPanel:!0}},Fs=[{name:"\u756A\u5267",href:"https://www.bilibili.com/anime/",icon:"header-icon-anime"},{name:"\u56FD\u521B",href:"https://www.bilibili.com/guochuang/",icon:"header-icon-guochuang"},{name:"\u7535\u5F71",href:"https://www.bilibili.com/movie/",icon:"header-icon-movie"},{name:"\u7535\u89C6\u5267",href:"https://www.bilibili.com/tv/",icon:"header-icon-tv"},{name:"\u7EFC\u827A",href:"https://www.bilibili.com/variety/",icon:"header-icon-zongyi"},{name:"\u7EAA\u5F55\u7247",href:"https://www.bilibili.com/documentary/",icon:"header-icon-documentary"},{name:"\u52A8\u753B",href:"https://www.bilibili.com/v/douga/",icon:"header-icon-douga"},{name:"\u6E38\u620F",href:"https://www.bilibili.com/v/game/",icon:"header-icon-game"},{name:"\u9B3C\u755C",href:"https://www.bilibili.com/v/kichiku/",icon:"header-icon-kichiku"},{name:"\u97F3\u4E50",href:"https://www.bilibili.com/v/music/",icon:"header-icon-music"},{name:"\u821E\u8E48",href:"https://www.bilibili.com/v/dance/",icon:"header-icon-dance"},{name:"\u5F71\u89C6",href:"https://www.bilibili.com/v/cinephile/",icon:"header-icon-cinephile"},{name:"\u5A31\u4E50",href:"https://www.bilibili.com/v/ent/",icon:"header-icon-ent"},{name:"\u77E5\u8BC6",href:"https://www.bilibili.com/v/knowledge/",icon:"header-icon-knowledge"},{name:"\u79D1\u6280",href:"https://www.bilibili.com/v/tech/",icon:"header-icon-tech"},{name:"\u8D44\u8BAF",href:"https://www.bilibili.com/v/information/",icon:"header-icon-information"},{name:"\u7F8E\u98DF",href:"https://www.bilibili.com/v/food/",icon:"header-icon-food"},{name:"\u751F\u6D3B",href:"https://www.bilibili.com/v/life/",icon:"header-icon-life"},{name:"\u6C7D\u8F66",href:"https://www.bilibili.com/v/car/",icon:"header-icon-car"},{name:"\u65F6\u5C1A",href:"https://www.bilibili.com/v/fashion/",icon:"header-icon-fashion"},{name:"\u8FD0\u52A8",href:"https://www.bilibili.com/v/sports/",icon:"header-icon-sports"},{name:"\u52A8\u7269\u5708",href:"https://www.bilibili.com/v/animal/",icon:"header-icon-animal"}],Hs=[{name:"\u4E13\u680F",href:"https://www.bilibili.com/read/home",icon:"header-icon-read"},{name:"\u76F4\u64AD",href:"https://live.bilibili.com/",icon:"header-icon-live"},{name:"\u6D3B\u52A8",href:"https://www.bilibili.com/blackboard/x/act_list",icon:"header-icon-activit"},{name:"\u8BFE\u5802",href:"https://www.bilibili.com/cheese/",icon:"header-icon-mooc"},{name:"\u65B0\u6B4C\u70ED\u699C",href:"https://music.bilibili.com/pc/music-center/",icon:"header-icon-musicplus"},{name:"\u641E\u7B11",href:"https://www.bilibili.com/v/life/funny/",icon:"header-icon-gaoxiao"}],$s=[{key:"reply",label:"\u56DE\u590D\u6211\u7684",href:"https://message.bilibili.com/#/reply"},{key:"at",label:"@ \u6211\u7684",href:"https://message.bilibili.com/#/at"},{key:"like",label:"\u6536\u5230\u7684\u8D5E",href:"https://message.bilibili.com/#/love"},{key:"sys",label:"\u7CFB\u7EDF\u6D88\u606F",href:"https://message.bilibili.com/#/system"},{key:"dm",label:"\u6211\u7684\u6D88\u606F",href:"https://message.bilibili.com/#/whisper"}],zs=[{id:"article",label:"\u4E13\u680F\u6295\u7A3F",icon:"upload-article",href:"https://member.bilibili.com/platform/upload/text/apply"},{id:"audio",label:"\u97F3\u9891\u6295\u7A3F",icon:"upload-audio",href:"https://member.bilibili.com/platform/upload/audio/frame"},{id:"video",label:"\u89C6\u9891\u6295\u7A3F",icon:"upload-video",href:"https://member.bilibili.com/platform/upload/video/frame"},{id:"manage",label:"\u6295\u7A3F\u7BA1\u7406",icon:"upload-manage",href:"https://member.bilibili.com/platform/upload-manager/article"},{id:"creator",label:"\u521B\u4F5C\u9996\u9875",icon:"upload-creator",href:"https://member.bilibili.com/platform/home"}];var Jc={class:"bh-panel bh-user-panel"},Xc={class:"bh-user-head"},Qc=["href","target","aria-label"],eu=["src","alt"],tu=["href","target"],nu={class:"bh-user-badges"},iu={key:0,class:"bh-vip-pill"},ru={key:1,class:"bh-senior"},ou=["aria-label","width","viewBox"],su=["width","fill"],au={fill:"white",transform:"translate(2 2)"},lu=["d"],cu={key:0,d:"M28 0L24 5H27L26 9L31 3.5H28Z"},uu={key:1,class:"bh-exp-box"},du={class:"bh-exp-row"},fu={class:"bh-exp-bar"},hu={class:"bh-coins-row"},pu={class:"bh-coins-val"},mu={class:"bh-coins-val"},bu={class:"bh-stats-grid"},gu=["href","target"],vu={class:"bh-stat-num"},yu=["href","target"],_u={class:"bh-stat-num"},wu=["href","target"],xu={class:"bh-stat-num"},Eu=["href","target"],Nu={class:"bh-user-links"},ku=["target"],Cu=["target"],Ou=["aria-expanded"],Su=["inert"],Du={class:"bh-user-options"},Vu=["href","target"],Tu=["aria-expanded"],Au=["inert"],Mu={class:"bh-user-options"},Ru=["aria-pressed","onClick"],Pu=["disabled"],Lu={key:1,class:"bh-state-box"},Bs={__name:"UserCard",props:{user:{type:Object,required:!0},stat:{type:Object,default:null},target:{type:String,default:"_self"},theme:{type:String,default:"auto"},dark:Boolean},setup(e){let t=e,n=q(!1),i=q(""),r=["game","mall","manga","download"].map(k=>Kn[k]),o={auto:"\u81EA\u52A8",light:"\u6D45\u8272",dark:"\u6DF1\u8272"};function a(k){chrome.storage.sync.set({theme:k}),i.value=""}let l=["M0 0H7V9H0ZM2 2V7H5V2Z","M1 0H5V7H7V9H0V7H3V2H1Z","M0 0H7V5H2V7H7V9H0V3H5V2H0Z","M0 0H7V9H0V7H5V5H2V3H5V2H0Z","M0 0H2V4H5V0H7V9H5V6H0Z","M0 0H7V2H2V3H7V9H0V7H5V5H0Z","M0 0H7V2H2V3H7V9H0ZM2 5V7H5V5Z"],u=["#c0c4cc","#c0c4cc","#95ddb2","#92d1e5","#ffb37c","#ff6c00","#ff0000"],m=be(()=>t.user.isSenior&&t.user.level===6),f=be(()=>Math.min(100,Math.max(0,Math.round(t.user.currentExp/t.user.nextExp*100)))),c=be(()=>t.user?.mid?`https://space.bilibili.com/${t.user.mid}`:"https://space.bilibili.com/");function y(k){let x=Number(k??0);return Number.isFinite(x)?x>=1e4?(x/1e4).toFixed(1).replace(/\.0$/,"")+"\u4E07":String(x):"-"}async function E(){if(!n.value){n.value=!0;try{await Ps()&&location.reload()}finally{n.value=!1}}}return(k,x)=>(b(),g("div",Jc,[e.user.isLogin?(b(),g(K,{key:0},[p("div",Xc,[e.user.face?(b(),g("a",{key:0,class:"bh-user-avatar-link",href:c.value,target:e.target,"aria-label":e.user.uname},[p("img",{class:"bh-user-avatar",src:e.user.face,alt:e.user.uname,referrerpolicy:"no-referrer"},null,8,eu)],8,Qc)):W("v-if",!0),p("a",{class:"bh-user-name",href:c.value,target:e.target},$(e.user.uname),9,tu),p("div",nu,[e.user.isVip?(b(),g("span",iu,$(e.user.vipLabel||"\u5927\u4F1A\u5458"),1)):W("v-if",!0),e.user.isSenior?(b(),g("span",ru,"\u786C\u6838\u4F1A\u5458")):W("v-if",!0),(b(),g("svg",{class:"bh-level",role:"img","aria-label":"LV"+e.user.level,width:m.value?34:26,height:"13",viewBox:m.value?"0 0 34 13":"0 0 26 13"},[p("rect",{width:m.value?34:26,height:"13",rx:"1",fill:u[e.user.level]},null,8,su),p("g",au,[x[2]||(x[2]=p("path",{d:"M0 0H2V7H6V9H0ZM7 0H9V5L10.5 6.5 12 5V0H14V6L11 9H10L7 6Z"},null,-1)),p("path",{transform:"translate(15 0)","fill-rule":"evenodd",d:l[e.user.level]},null,8,lu),m.value?(b(),g("path",cu)):W("v-if",!0)])],8,ou))]),e.user.level<6&&e.user.nextExp>0?(b(),g("div",uu,[p("div",du,[p("span",null,"\u5F53\u524D\u6210\u957F "+$(e.user.currentExp),1),p("span",null,"\u4E0B\u4E00\u7EA7 "+$(e.user.nextExp),1)]),p("div",fu,[p("div",{class:"bh-exp-fill",style:$e({width:f.value+"%"})},null,4)])])):W("v-if",!0)]),p("div",hu,[p("span",null,[x[3]||(x[3]=ft("\u786C\u5E01: ",-1)),p("strong",pu,$(e.user.money),1)]),p("span",null,[x[4]||(x[4]=ft("B\u5E01: ",-1)),p("strong",mu,$(e.user.bcoin),1)])]),p("div",bu,[p("a",{class:"bh-stat-item",href:`${c.value}/fans/follow`,target:e.target},[p("span",vu,$(e.stat?y(e.stat.following):"-"),1),x[5]||(x[5]=p("span",{class:"bh-stat-label"},"\u5173\u6CE8",-1))],8,gu),p("a",{class:"bh-stat-item",href:`${c.value}/fans/fans`,target:e.target},[p("span",_u,$(e.stat?y(e.stat.follower):"-"),1),x[6]||(x[6]=p("span",{class:"bh-stat-label"},"\u7C89\u4E1D",-1))],8,yu),p("a",{class:"bh-stat-item",href:`${c.value}/dynamic`,target:e.target},[p("span",xu,$(e.stat?y(e.stat.dynamicCount):"-"),1),x[7]||(x[7]=p("span",{class:"bh-stat-label"},"\u52A8\u6001",-1))],8,wu)]),p("a",{class:"bh-user-vip",href:oe(ln).vip.href,target:e.target},[B(ie,{name:"vip",size:20}),x[8]||(x[8]=ft("\u5927\u4F1A\u5458\u4E2D\u5FC3",-1)),B(ie,{name:"chevron",size:15})],8,Eu),p("div",Nu,[p("a",{class:"bh-menu-row",href:"https://account.bilibili.com/account/home",target:e.target},[B(ie,{name:"profile",size:18}),x[9]||(x[9]=ft("\u4E2A\u4EBA\u4E2D\u5FC3",-1)),B(ie,{name:"chevron",size:16})],8,ku),p("a",{class:"bh-menu-row",href:"https://member.bilibili.com/platform/upload-manager/article",target:e.target},[B(ie,{name:"upload-manage",size:18}),x[10]||(x[10]=ft("\u6295\u7A3F\u7BA1\u7406",-1)),B(ie,{name:"chevron",size:16})],8,Cu),p("button",{type:"button",class:"bh-menu-row","aria-expanded":i.value==="services",onClick:x[0]||(x[0]=L=>i.value=i.value==="services"?"":"services")},[B(ie,{name:"services",size:18}),x[11]||(x[11]=ft("\u63A8\u8350\u670D\u52A1",-1)),B(ie,{name:"chevron",size:16})],8,Ou),p("div",{class:"bh-user-drawer",inert:i.value==="services"?null:!0},[p("div",Du,[(b(!0),g(K,null,he(oe(r),L=>(b(),g("a",{key:L.href,href:L.href,target:e.target},$(L.label),9,Vu))),128))])],8,Su),x[12]||(x[12]=p("div",{class:"bh-user-divider"},null,-1)),p("button",{type:"button",class:"bh-menu-row","aria-expanded":i.value==="theme",title:"\u8BBE\u7F6E BewlyHeader \u9876\u680F\u4E3B\u9898",onClick:x[1]||(x[1]=L=>i.value=i.value==="theme"?"":"theme")},[B(ie,{name:"moon",size:18}),ft("\u4E3B\u9898: "+$(e.dark?"\u6DF1\u8272":"\u6D45\u8272"),1),B(ie,{name:"chevron",size:16})],8,Tu),p("div",{class:"bh-user-drawer",inert:i.value==="theme"?null:!0},[p("div",Mu,[(b(),g(K,null,he(o,(L,T)=>p("button",{key:T,type:"button","aria-pressed":e.theme===T,onClick:R=>a(T)},$(L),9,Ru)),64))])],8,Au),x[13]||(x[13]=p("div",{class:"bh-user-divider"},null,-1)),p("button",{type:"button",class:"bh-menu-row is-danger",disabled:n.value,onClick:E},[B(ie,{name:"logout",size:18}),ft($(n.value?"\u6B63\u5728\u9000\u51FA...":"\u9000\u51FA\u767B\u5F55"),1)],8,Pu)])],64)):(b(),g("div",Lu,[...x[14]||(x[14]=[p("div",{style:{"font-weight":"600",color:"var(--bh-text-1)","font-size":"14px"}},"\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4F53\u9A8C",-1),p("div",null,"\u540C\u6B65\u5173\u6CE8\u52A8\u6001\u3001\u6536\u85CF\u5939\u3001\u7A0D\u540E\u518D\u770B\u4E0E\u5386\u53F2\u8FDB\u5EA6",-1),p("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]))}};var Iu={"aria-hidden":"true",style:{position:"absolute",width:"0",height:"0",overflow:"hidden"}},Us=Object.assign({name:"CategoryIconsSprite"},{__name:"CategoryIconsSprite",setup(e){return(t,n)=>(b(),g("svg",Iu,[...n[0]||(n[0]=[Ln('<symbol id="header-icon-live" viewBox="0 0 1024 1024"><path d="M392.448 275.911a92.416 92.416 0 1 1-184.832 0 92.416 92.416 0 0 1 184.832 0" fill="#23ADE5"></path><path d="m826.624 464.583-63.744 36.864v-48.64a72.206 72.206 0 0 0-71.68-71.936H190.72a72.192 72.192 0 0 0-71.936 71.936v295.424a71.936 71.936 0 0 0 71.936 71.936H691.2a71.936 71.936 0 0 0 71.936-71.936v-23.808l63.488 37.888a51.2 51.2 0 0 0 76.8-44.544V508.871a51.2 51.2 0 0 0-76.8-44.288m-253.696-95.232c79.46.142 143.986-64.156 144.128-143.616.142-79.46-64.156-143.986-143.616-144.128-79.26-.142-143.701 63.858-144.128 143.104-.427 79.46 63.644 144.213 143.104 144.64h.512" fill="#48CFE5"></path><path d="m425.216 512.967 124.16 71.936a25.6 25.6 0 0 1 0 42.496l-124.16 71.68a25.6 25.6 0 0 1-37.12-21.248v-143.36a25.6 25.6 0 0 1 37.12-21.504" fill="#FDDE80"></path></symbol><symbol id="header-icon-anime" viewBox="0 0 1024 1024"><path d="m588.8 359.68-12.032-7.424L727.04 145.664a30.976 30.976 0 0 0-51.2-36.352l-153.6 210.176L281.6 170.24a30.976 30.976 0 1 0-33.024 52.736L486.4 369.92l-22.784 31.488a30.976 30.976 0 1 0 51.2 36.352l25.6-35.072 16.128 9.728A30.976 30.976 0 1 0 588.8 359.68zM710.4 850.688a53.248 53.248 0 1 0 106.496 0 53.248 53.248 0 1 0-106.496 0ZM261.12 797.44a53.248 53.248 0 1 0 53.504 53.248 53.248 53.248 0 0 0-53.504-53.248z" fill="#FB813A"></path><path d="M234.24 314.368h556.288q92.928 0 92.928 92.928V768q0 92.928-92.928 92.928H234.24q-92.928 0-92.928-92.928V407.296q0-92.928 92.928-92.928Z" fill="#FDDE80"></path><path d="M392.192 575.232a128.256 128.256 0 1 0 256.512 0 128.256 128.256 0 1 0-256.512 0Z" fill="#FFF"></path><path d="M476.928 546.56c0-26.88 19.2-37.632 42.24-25.6l49.664 28.672a25.6 25.6 0 0 1 0 48.64l-49.664 28.672c-23.04 13.568-42.24 2.56-42.24-24.32z" fill="#FB813A"></path></symbol><symbol id="header-icon-movie" viewBox="0 0 1024 1024"><path d="M954.624 452.864H919.04v-168.96a37.376 37.376 0 0 0-25.6-36.608 36.608 36.608 0 0 0-46.592 34.304v170.24H199.936V282.88a37.632 37.632 0 0 0-25.6-36.608A36.352 36.352 0 0 0 128 281.6v170.24H92.16a15.616 15.616 0 0 0-15.36 15.872V550.4a15.36 15.36 0 0 0 15.36 15.616h26.88v85.248a135.68 135.68 0 0 0 134.4 136.192h114.432a135.68 135.68 0 0 0 134.4-136.192v-20.992a7.936 7.936 0 0 1 7.68-7.936h25.6a7.68 7.68 0 0 1 7.68 7.936v20.992a135.936 135.936 0 0 0 134.4 136.192H793.6A135.68 135.68 0 0 0 928 651.264v-85.248h25.6a15.36 15.36 0 0 0 15.36-15.616v-81.664a15.616 15.616 0 0 0-15.36-15.872" fill="#E5E6E6"></path><path d="M361.216 727.552h-102.4A87.296 87.296 0 0 1 172.8 640v-79.872a61.184 61.184 0 0 1 60.416-61.44h153.6a61.184 61.184 0 0 1 60.416 61.44V640a87.296 87.296 0 0 1-86.528 87.552" fill="#FF5C7A"></path><path d="M685.568 727.552h102.4A87.296 87.296 0 0 0 873.984 640v-79.872a61.184 61.184 0 0 0-60.416-61.44h-153.6a61.184 61.184 0 0 0-60.416 61.44V640a87.296 87.296 0 0 0 86.528 87.552" fill="#2CBAE5"></path></symbol><symbol id="header-icon-guochuang" viewBox="0 0 1024 1024"><path d="M873.472 321.792c-46.08-46.592-102.4-73.472-161.536-40.192a177.152 177.152 0 0 0-51.2-161.536s-83.456 107.52-15.104 219.648c-12.288 13.568-24.32 27.136-36.352 39.424-26.88 27.136 14.592 69.12 41.216 41.984l68.608-69.632c40.704-40.96 76.8-23.808 112.896 12.288 26.624 26.88 68.096-15.104 41.472-41.984z" fill="#58D598"></path><path d="M705.024 344.576a189.696 189.696 0 0 0-270.848 0 195.072 195.072 0 0 0-41.216 62.464 249.088 249.088 0 0 0-177.664 74.496 256 256 0 0 0 0 359.68 248.576 248.576 0 0 0 354.816 0 256 256 0 0 0 73.472-179.2 190.976 190.976 0 0 0 61.44-41.728 195.84 195.84 0 0 0 0-275.712z" fill="#FF5C7A"></path><path d="M514.304 808.704a187.136 187.136 0 0 1-267.264-5.12 193.536 193.536 0 0 1 5.12-271.104s-45.056 120.832 43.776 214.272a210.176 210.176 0 0 0 218.368 61.952" fill="#F14767"></path></symbol><symbol id="header-icon-tv" viewBox="0 0 1024 1024"><path d="M271.616 247.808a212.224 212.224 0 0 0-49.664 172.8l25.6 126.72c56.832 21.76 60.16 87.552 67.328 149.248a1167.872 1167.872 0 0 1 190.208-14.08 1247.488 1247.488 0 0 1 196.096 14.08c7.68-61.696 4.352-126.72 59.904-148.736l25.6-128a211.712 211.712 0 0 0-49.92-172.288 218.624 218.624 0 0 0-165.12-74.752H436.736a218.624 218.624 0 0 0-165.12 74.752" fill="#FFB161"></path><path d="m505.088 412.672-34.816-34.56a19.456 19.456 0 0 0-27.392 27.392l25.6 25.6-25.6 25.6a19.456 19.456 0 0 0 27.392 27.392l34.816-34.56 35.072 34.56a18.688 18.688 0 0 0 13.568 5.632 19.456 19.456 0 0 0 13.824-33.024l-25.6-25.6 25.6-25.6a19.456 19.456 0 0 0-13.824-33.024 18.688 18.688 0 0 0-13.568 5.632z" fill="#FFE494"></path><path d="M822.016 482.56a130.816 130.816 0 0 0-133.888 128v68.864L320 680.96v-69.376a130.304 130.304 0 0 0-120.32-128h-13.568A81.92 81.92 0 0 0 102.4 563.2a76.8 76.8 0 0 0 0 13.312 79.104 79.104 0 0 0 38.912 54.784l8.96 4.352h2.304a25.6 25.6 0 0 1 15.36 22.016v63.744a112.384 112.384 0 0 0 80.896 105.472 51.2 51.2 0 0 0 98.816 5.888h313.088a51.2 51.2 0 0 0 98.816-5.888 112.384 112.384 0 0 0 79.104-105.472v-70.656a25.6 25.6 0 0 1 8.192-11.52h1.536l4.608-2.816a80.384 80.384 0 0 0 51.2-61.44v-12.032a81.92 81.92 0 0 0-83.712-79.616" fill="#FB952C"></path></symbol><symbol id="header-icon-zongyi" viewBox="0 0 1024 1024"><path d="M25.115 625.015c127-67.634 201.653-43.033 188.69 73.103l-.724 5.894c-13.961 104.648 52.674 162.367 81.945 128.3l1.698-2.123a24.976 24.976 0 1 1 40.211 29.646c-28.747 39.012-82.12 39.936-122.33 6.444-39.312-32.768-59.442-90.661-51.95-161.018l1.449-12.088.8-7.992c3.695-46.13-12.14-59.967-61.416-41.76l-8.517 3.347-9.166 3.922-9.79 4.495-10.49 5.145-11.114 5.695-5.844 3.072a24.976 24.976 0 1 1-23.477-44.082z" fill="#EC0000"></path><path d="m419.355 437.872 237.268 148.256-217.887 254.8a79.922 79.922 0 0 1-103.1 15.835l-18.806-11.738a79.922 79.922 0 0 1-30.97-99.628l133.52-307.525z" fill="#FF5C00"></path><path d="M385.488 416.718 690.49 607.282l-92.335 72.38c-29.621 20.454-77.899 9.74-144.859-32.094-66.984-41.86-97.78-80.572-92.384-116.137l24.576-114.713z" fill="#EC0000"></path><path d="M432.167 681.484a26.524 26.524 0 0 1 6.569 39.187l-19.107 23.577a22.828 22.828 0 0 1-38.412-23.976l12.862-27.499a26.524 26.524 0 0 1 38.088-11.289z" fill="#FFD3A5"></path><path d="M391.831 255.75c-76.025 121.631-39.036 281.9 82.62 357.9 121.656 76.026 281.924 39.038 357.925-82.619 76.026-121.63 39.037-281.9-82.62-357.9-121.655-76.026-281.899-39.037-357.925 82.62z" fill="#FF962A"></path><path d="m749.757 173.106 5.145 3.322a258.997 258.997 0 0 1 112.165 167.336 77.55 77.55 0 0 1-11.413 36.89c-35.066 56.17-139.364 54.271-232.973-4.222-93.584-58.443-140.987-151.377-105.897-207.547 6.894-11.04 16.484-19.856 28.148-26.4a259.047 259.047 0 0 1 204.8 30.621z" fill="#FFB468"></path><path d="M842.317 513.698a264.242 264.242 0 0 1-9.94 17.333c-76.026 121.657-236.27 158.645-357.901 82.645-121.681-76.026-158.67-236.27-82.67-357.926a278.773 278.773 0 0 1 11.24-16.559c-62.44 119.159-23.353 268.139 92.584 340.593 114.713 71.68 263.718 42.883 344.09-62.614l2.597-3.497z" fill="#FF6B18"></path><path d="M380.168 236.694c-49.702 79.522 16.234 210.394 147.231 292.24 131.022 81.87 277.53 83.743 327.23 4.22 16.434-26.299 20.23-58.193 13.188-92.11 13.986 45.955 11.189 90.787-12.138 128.125-58.468 93.559-219.686 98.33-360.049 10.615-140.363-87.715-206.748-234.696-148.28-328.28 23.477-37.588 62.889-59.816 110.717-67.309-33.967 8.492-61.315 25.975-77.9 52.499z" fill="#FFB468"></path><path d="m458.017 184.22 2.298-1.798c-26.824 21.054-43.833 37.338-51.05 48.877-43.858 70.182 17.657 187.742 139.313 263.743 121.657 76.025 253.952 79.572 297.81 9.39 7.742-12.388 14.86-33.642 21.354-63.787 7.143 34.041 3.396 66.085-13.112 92.51-49.702 79.522-196.209 77.673-327.23-4.222-131.023-81.845-196.934-212.717-147.232-292.24 16.584-26.523 43.932-44.006 77.849-52.473z" fill="#FFD3A5"></path></symbol><symbol id="header-icon-documentary" viewBox="0 0 1024 1024"><path d="M404.9 386.765c-70.897-2.565-143.347 12.06-196.65 38.182-48.848 23.963-117.63 89.46-121.928 135.563h735.323c-3.217 0-12.015-9.428-14.738-11.52-5.017-3.825-9.742-7.808-14.76-11.543-11.902-8.91-24.66-16.897-37.147-24.975a1040.175 1040.175 0 0 0-77.063-45.585c-52.47-27.945-107.865-50.805-165.69-65.002a533.88 533.88 0 0 0-107.347-15.12" fill="#47CFE5"></path><path d="M744.605 489.163c-12.713 32.31-136.71 36.765-181.395 36.765H137.802c-15.232 0-29.767 5.197-39.757 14.265-9.9 8.977-14.107 20.767-11.7 32.355 0 .112 0 .27.09.337 9.293 43.672 35.73 83.34 76.365 114.683 1.62 1.26 3.263 2.52 4.928 3.735 106.74 78.457 292.522 81.157 423.45 43.875 41.445-11.79 80.865-28.17 115.177-49.635 38.992-24.39 78.795-57.308 102.308-91.733 3.465-5.062 41.22-61.177 41.962-60.885l-106.02-43.762z" fill="#47CFE5"></path><path d="m918.058 505.317-29.88-17.077a75.082 75.082 0 0 0-70.11-2.138 75.375 75.375 0 0 0-37.418-59.354l-29.925-17.078a11.453 11.453 0 0 0-15.66 4.275l-7.83 13.703a59.063 59.063 0 0 0 21.96 80.572l15.795 9.045a.045.045 0 0 1-.045.045l51.48 29.43.045-.045 17.46 9.99a59.085 59.085 0 0 0 80.573-21.938l7.83-13.725a11.543 11.543 0 0 0-4.275-15.705" fill="#2BBAE4"></path><path d="M654.515 712.497C351.327 720.867 266.3 564.425 266.3 564.425H85.782a31.995 31.995 0 0 0 .63 8.46c9.293 43.672 35.73 83.34 76.365 114.683 1.62 1.282 3.263 2.52 4.928 3.735 106.717 78.457 292.5 81.18 423.428 43.875a509.692 509.692 0 0 0 63.382-22.68" fill="#E5E6E6"></path><path d="M654.515 712.497c-65.16 1.8-120.15-4.41-166.567-14.242-49.005-10.373-26.168 59.31-3.218 56.79 37.485-4.072 73.665-10.598 106.403-19.913a502.358 502.358 0 0 0 63.382-22.635" fill="#E4E5E4"></path><path d="M407.127 674.923c21.578 69.84 69.705 117.652 116.775 113.647 3.735-.338 6.233-4.072 5.513-7.74L504.98 655.212a5.715 5.715 0 0 0-6.682-4.5l-86.715 16.898a5.782 5.782 0 0 0-4.455 7.313" fill="#47CFE5"></path><path d="M441.238 614.712a29.295 29.295 0 1 1-58.613.023 29.295 29.295 0 0 1 58.612-.022" fill="#0099BC"></path><path d="M252.597 310.467a64.282 64.282 0 0 1 64.305-64.102c18.81 0 35.73 8.122 47.52 21.127a64.17 64.17 0 0 1 111.713 42.975 16.56 16.56 0 0 1-16.582 16.583 16.56 16.56 0 0 1-16.605-16.583 31.05 31.05 0 0 0-61.988-2.16h-.18l.113 77.468a16.582 16.582 0 1 1-33.188 0v-75.397c0-17.033-13.928-30.938-30.96-30.938a31.05 31.05 0 0 0-31.027 31.027 16.56 16.56 0 1 1-33.12 0" fill="#47CFE5"></path><path d="M364.332 408.027a22.253 22.253 0 0 1-22.207-22.23V310.4a25.358 25.358 0 1 0-50.715.09 22.23 22.23 0 0 1-44.415 0c0-38.453 31.365-69.75 69.907-69.75a69.75 69.75 0 0 1 47.52 18.765 70.2 70.2 0 0 1 47.61-18.765c38.453 0 69.75 31.297 69.75 69.75a22.23 22.23 0 0 1-44.437 0 25.425 25.425 0 0 0-50.738-1.778l-.157 2.385.09 74.7a22.253 22.253 0 0 1-22.208 22.23zm-47.542-134.19c20.16 0 36.562 16.403 36.562 36.563v75.42a10.98 10.98 0 1 0 21.915 0l-.09-83.093h.923a36.742 36.742 0 0 1 35.82-28.867c20.205 0 36.653 16.447 36.653 36.652a10.98 10.98 0 0 0 21.937 0c0-32.265-26.235-58.5-58.5-58.5-16.448 0-32.288 7.02-43.447 19.305l-4.163 4.545-4.162-4.612a58.635 58.635 0 0 0-43.336-19.283 58.635 58.635 0 0 0-58.657 58.5 10.957 10.957 0 0 0 21.915 0 36.675 36.675 0 0 1 36.63-36.63z" fill="#47CFE5"></path><path d="M389.87 621.283h-66.33a47.79 47.79 0 0 1-35.032-15.593l-23.715-25.695a28.575 28.575 0 0 0-20.88-9.293H91.048a6.525 6.525 0 1 1 0-13.095h152.887c11.453 0 22.567 4.928 30.488 13.523l23.715 25.718c6.66 7.2 15.93 11.34 25.425 11.34h66.33a6.525 6.525 0 1 1-.023 13.095" fill="#0099BC"></path></symbol><symbol id="header-icon-douga" viewBox="0 0 1024 1024"><path d="M273.408 166.912h477.696c58.368 0 105.984 47.616 105.984 105.984v477.696c0 58.368-47.616 105.984-105.984 105.984H273.408c-58.368 0-105.984-47.616-105.984-105.984V273.408c-.512-58.368 47.616-106.496 105.984-106.496z" fill="#7B78EB"></path><path d="M512 525.312v98.816c33.28-14.848 72.704.512 87.552 33.792 14.848 33.28-.512 72.704-33.792 87.552-16.896 7.68-35.84 7.68-53.248 0v111.616H273.408c-58.368 0-105.984-47.616-105.984-105.984V512H304.64c-21.504 19.456-24.064 53.248-4.608 74.752 19.456 21.504 53.248 24.064 74.752 4.608 21.504-18.944 24.064-53.248 4.608-74.752L374.784 512H512v-40.96c-4.096.512-9.216.512-13.312 0-51.2 0-86.016-47.616-86.016-105.984s20.992-108.032 86.016-108.032H512v-90.112h238.592c58.368 0 105.984 47.616 105.984 105.984V524.8H735.744c20.992-23.552 19.456-59.392-3.584-80.896-23.552-20.992-59.392-19.456-80.896 3.584-19.968 21.504-19.968 55.296 0 76.8H512z" fill="#9796ED"></path><path d="M512 525.312v98.816l13.312-4.096c35.84-7.68 72.704 15.872 79.872 52.224 7.68 35.84-18.432 72.192-54.272 78.848-4.096 1.024-8.704 1.024-13.312 1.024-9.216 0-16.384-3.072-25.088-6.144V857.6h-14.336V724.992l18.432 8.192c27.136 11.776 58.368-.512 70.144-27.648 11.776-27.136-.512-58.368-27.648-70.144-13.312-5.632-28.672-5.632-42.496 0l-18.432 8.192v-117.76h-98.304c14.848 33.28-.512 72.704-33.792 87.552-33.28 14.848-72.704-.512-87.552-33.792-7.68-16.896-7.68-35.84 0-53.248H166.912V512h137.216c-21.504 19.456-24.064 53.248-4.608 74.752 19.456 21.504 53.248 24.064 74.752 4.608 21.504-19.456 24.064-53.248 4.608-74.752L374.272 512H512v-39.936h-13.312c-51.2 0-86.016-47.104-86.016-105.984s20.992-109.568 86.016-109.568H512v-89.6h13.312v105.984h-26.624c-49.664 0-73.216 33.28-73.216 94.208 0 53.248 30.72 92.672 73.216 92.672 3.584.512 7.68.512 11.264 0l15.36-2.048V512h102.912c-13.824-35.84 4.096-76.8 40.448-90.624 35.84-13.824 76.8 4.096 90.624 40.448 6.144 15.872 6.144 33.792 0 50.176h97.792v13.312H736.256c20.992-23.552 19.456-59.392-3.584-80.896-23.552-20.992-59.392-19.456-80.896 3.584-19.968 21.504-19.968 55.296 0 76.8H512z" fill="#6A68C6"></path><path d="M444.928 693.248c-23.04 13.312-52.224 5.12-65.024-17.408-4.096-7.68-6.144-15.36-6.144-24.064V392.192c0-26.624 20.992-47.616 47.616-47.616 8.704 0 16.896 2.048 24.576 6.656L667.648 483.84c23.04 13.312 30.208 42.496 16.896 65.024-4.096 6.656-10.24 12.8-16.896 16.896" fill="#FDDE80"></path></symbol><symbol id="header-icon-game" viewBox="0 0 1024 1024"><path d="M256.512 166.144h510.976q90.112 0 90.112 90.112v510.976q0 90.112-90.112 90.112H256.512q-90.112 0-90.112-90.112V256.256q0-90.112 90.112-90.112Z" fill="#58D598"></path><path d="M307.2 325.632h136.448V462.08H307.2zm272.896 0h136.448V462.08H580.096zM443.648 462.336v75.776h-64.256v204.544h59.392V674.56h146.432v68.096h59.136V538.112h-64.256v-75.776H443.648z" fill="#17AD8A"></path></symbol><symbol id="header-icon-kichiku" viewBox="0 0 1024 1024"><path d="M918.784 510.208a187.904 187.904 0 0 0-88.832-159.488 156.416 156.416 0 0 0 1.792-22.016A150.784 150.784 0 0 0 620.8 190.208a151.04 151.04 0 0 0-216.32 0 150.784 150.784 0 0 0-210.944 138.496 156.416 156.416 0 0 0 1.792 22.016 187.648 187.648 0 0 0-13.824 309.504v1.536a215.296 215.296 0 0 0 332.8 179.2 215.04 215.04 0 0 0 332.8-179.2v-2.56a187.904 187.904 0 0 0 71.68-148.992z" fill="#FC6B8A"></path><path d="M680.704 479.744A150.528 150.528 0 0 1 572.672 435.2a150.016 150.016 0 0 1-120.064 0 150.528 150.528 0 0 1-108.032 45.824h-11.264v167.168A166.4 166.4 0 0 0 499.2 814.08h33.536a166.4 166.4 0 0 0 165.888-165.888V478.464a137.216 137.216 0 0 1-17.92 1.28z" fill="#FFF"></path><path d="M476.928 651.264a33.536 33.536 0 1 0 67.072 0 33.536 33.536 0 1 0-67.072 0Z" fill="#E2006C"></path><path d="M635.904 554.496H614.4v-21.504a12.032 12.032 0 0 0-11.776-11.776h-4.864a12.032 12.032 0 0 0-11.776 11.776v21.504h-21.248a11.776 11.776 0 0 0-11.776 11.52v5.12a11.776 11.776 0 0 0 11.776 11.52h21.248v21.504a12.032 12.032 0 0 0 11.776 11.776h4.864A12.032 12.032 0 0 0 614.4 604.16v-21.504h21.248a11.776 11.776 0 0 0 11.776-11.52v-5.12a11.776 11.776 0 0 0-11.52-11.52zm-179.968 0H435.2v-21.504a12.032 12.032 0 0 0-11.776-11.776h-4.864a12.032 12.032 0 0 0-11.776 11.776v21.504H384a11.776 11.776 0 0 0-11.776 11.52v5.12A11.776 11.776 0 0 0 384 582.656h21.248v21.504a12.032 12.032 0 0 0 11.776 11.776h4.864A12.032 12.032 0 0 0 435.2 604.16v-21.504h21.248a11.52 11.52 0 0 0 11.776-11.52v-5.12a11.52 11.52 0 0 0-12.288-11.52z" fill="#FF5C7A"></path><path d="M600.32 651.008a12.288 12.288 0 0 0-12.288 12.544c0 34.048-34.816 61.696-76.8 61.696s-76.8-27.648-76.8-61.696a12.544 12.544 0 1 0-25.6 0c0 47.616 45.824 86.528 102.4 86.528s102.4-38.912 102.4-86.528a12.544 12.544 0 0 0-13.312-12.544z" fill="#EB53A8"></path></symbol><symbol id="header-icon-music" viewBox="0 0 1024 1024"><path d="M881.92 460.8a335.36 335.36 0 0 0-334.336-335.104h-73.216A335.616 335.616 0 0 0 139.776 460.8v313.6a18.688 18.688 0 0 0 18.432 18.688h41.984c13.568 46.336 37.888 80.384 88.576 80.384h98.304a37.376 37.376 0 0 0 37.376-36.864l1.28-284.672a36.864 36.864 0 0 0-37.12-37.12h-99.84a111.616 111.616 0 0 0-51.2 12.8V454.4a242.432 242.432 0 0 1 241.664-241.664h67.328A242.176 242.176 0 0 1 787.968 454.4v74.496a110.592 110.592 0 0 0-54.272-14.08h-99.84a36.864 36.864 0 0 0-37.12 37.12v284.672a37.376 37.376 0 0 0 37.376 36.864h98.304c51.2 0 75.008-34.048 88.576-80.384h41.984a18.688 18.688 0 0 0 18.432-18.688z" fill="#45C7DD"></path><path d="m646.1859999999999 792.7090000000001.274-196.096q.046-32.512 32.558-32.466l1.024.001q32.512.045 32.466 32.557l-.274 196.096q-.045 32.512-32.557 32.467l-1.024-.002q-32.512-.045-32.467-32.557ZM307.26800000000003 792.7349999999999l.274-196.096q.045-32.512 32.557-32.467l1.024.002q32.512.045 32.467 32.557l-.274 196.096q-.045 32.512-32.557 32.466l-1.024-.001q-32.512-.045-32.467-32.557Z" fill="#FF5C7A"></path></symbol><symbol id="header-icon-dance" viewBox="0 0 1024 1024"><path d="M956.672 513.792a476.416 476.416 0 0 0-890.368 0L512 727.296l-95.232 45.568a117.76 117.76 0 0 0 192.256 0L512 727.04z" fill="#FC6B8A"></path><path d="m512 727.296 208.64-99.84a222.976 222.976 0 0 0-416.768 0z" fill="#FFF"></path><path d="m405.453 751.54 541.184-258.586 14.029 29.312-541.184 258.61z" fill="#FF5C7A"></path><path d="m666.624 545.792-18.688-15.36-112.64 135.424L575.488 492.8l-23.552-5.632-40.192 172.544-40.448-172.544-23.808 5.632 40.704 173.056-112.896-135.424-18.688 15.36 111.616 134.144-391.68-186.88L62.72 522.24 603.904 780.8l14.08-29.44-87.552-41.728 136.192-163.84z" fill="#F14767"></path></symbol><symbol id="header-icon-cinephile" viewBox="0 0 1024 1024"><path d="M226.816 201.728h571.136q79.616 0 79.616 79.616v458.24q0 79.616-79.616 79.616H226.816q-79.616 0-79.616-79.616v-458.24q0-79.616 79.616-79.616Z" fill="#9796ED"></path><path d="M222.976 269.312h77.056v57.856h-77.056zm167.168 0H467.2v57.856h-77.056zm167.168 0h77.056v57.856h-77.056zm167.168 0h77.056v57.856H724.48zM222.976 693.76h77.056v57.856h-77.056zm167.168 0H467.2v57.856h-77.056zm167.168 0h77.056v57.856h-77.056zM147.2 375.296h730.368v270.08H147.2z" fill="#7B78EA"></path><path d="m544.721 506.356 2.535-2.535q23.351-23.351 46.703 0l199.664 199.665q23.351 23.351 0 46.703l-2.534 2.534q-23.352 23.351-46.703 0L544.72 553.059q-23.351-23.352 0-46.703Z" fill="#FFD043"></path><path d="M708.352 418.816h-25.6v-24.32a13.568 13.568 0 0 0-13.568-13.568H665.6a13.312 13.312 0 0 0-13.312 13.568v24.32h-25.6a13.568 13.568 0 0 0-13.568 13.568v5.632a13.568 13.568 0 0 0 13.568 13.568h25.6v24.32a13.312 13.312 0 0 0 13.312 13.568h5.632a13.568 13.568 0 0 0 13.568-13.568v-24.32h25.6a13.312 13.312 0 0 0 13.312-13.568v-5.632a13.312 13.312 0 0 0-15.36-13.568zm-190.464 0h-25.6v-24.32a13.312 13.312 0 0 0-13.312-13.568h-5.632a13.568 13.568 0 0 0-13.568 13.568v24.32H435.2a13.312 13.312 0 0 0-13.312 13.568v5.632a13.312 13.312 0 0 0 13.312 13.568h25.6v24.32a13.568 13.568 0 0 0 13.568 13.568H480a13.312 13.312 0 0 0 13.312-13.568v-24.32h25.6a13.312 13.312 0 0 0 13.312-13.568v-5.632a13.312 13.312 0 0 0-14.336-13.568zm-24.32 153.344h-18.432v-18.432a10.24 10.24 0 0 0-10.24-10.24H460.8a10.24 10.24 0 0 0-10.24 10.24v18.432h-18.432a10.24 10.24 0 0 0-10.24 10.24v4.352a10.24 10.24 0 0 0 10.24 10.24h18.432V614.4a10.24 10.24 0 0 0 10.24 10.24h4.352a10.24 10.24 0 0 0 10.24-10.24v-18.432h18.432a10.24 10.24 0 0 0 10.24-10.24v-4.352a10.24 10.24 0 0 0-10.496-9.216z" fill="#FFD778"></path></symbol><symbol id="header-icon-ent" viewBox="0 0 1024 1024"><path d="m570.647 415.186 30.592 30.592q36.204 36.204 0 72.408l-360.59 360.59q-36.204 36.204-72.408 0l-30.593-30.592q-36.203-36.204 0-72.407l360.59-360.591q36.205-36.204 72.409 0Z" fill="#FF8693"></path><path d="m369.92 543.744 137.472-137.472a38.912 38.912 0 0 1 54.528 0l48.384 48.64a38.4 38.4 0 0 1 0 54.528L472.32 647.424z" fill="#FC6376"></path><path d="m298.989 643.872 72.601 72.576q12.855 12.85.004 25.705l-1.628 1.63q-12.85 12.854-25.705.004l-72.602-72.576q-12.854-12.85-.004-25.705l1.629-1.63q12.85-12.854 25.705-.004Z" fill="#FFA9B1"></path><path d="M737.024 547.584a99.328 99.328 0 0 1 62.72-62.72l51.2-13.568A27.136 27.136 0 0 0 864 421.632L826.624 384a98.816 98.816 0 0 1-22.784-85.76l16.896-63.232c7.168-27.136-8.96-43.52-36.096-36.096l-63.232 16.896a98.816 98.816 0 0 1-85.76-23.04l-37.376-36.864a27.136 27.136 0 0 0-49.408 13.312l-13.824 51.2a97.792 97.792 0 0 1-62.464 62.72l-51.2 13.824a27.136 27.136 0 0 0-13.312 49.408L445.44 384a97.536 97.536 0 0 1 23.04 85.504l-16.896 63.232c-7.424 27.392 8.96 43.52 36.096 36.352l63.232-16.896a97.792 97.792 0 0 1 85.76 22.784l37.376 37.376a26.88 26.88 0 0 0 49.408-13.312z" fill="#FDDE80"></path><path d="m886.272 417.536-74.752-75.008 30.464-114.432a41.216 41.216 0 0 0-8.704-41.472 41.728 41.728 0 0 0-41.472-7.424l-114.432 30.72-74.752-76.032a41.728 41.728 0 0 0-39.424-13.312 41.216 41.216 0 0 0-28.416 31.488l-27.392 102.4L404.48 281.6a42.24 42.24 0 0 0-31.744 28.16 42.24 42.24 0 0 0 13.312 40.448l74.752 75.008-30.72 114.432a41.728 41.728 0 0 0 8.96 41.472 37.888 37.888 0 0 0 27.392 10.752 56.832 56.832 0 0 0 14.08-2.048l114.432-30.72 74.752 75.008a45.824 45.824 0 0 0 31.232 14.336 34.304 34.304 0 0 0 8.96 0 41.216 41.216 0 0 0 28.416-31.488l27.392-102.4 102.4-27.392a41.984 41.984 0 0 0 31.488-28.416 40.96 40.96 0 0 0-13.312-41.216zm-84.736-203.52h5.12a16.896 16.896 0 0 1 0 5.12l-25.6 93.696-72.96-73.728zm-32 139.776-34.56 128-128 34.56-102.4-102.4 34.56-128 128-34.56zm-199.424-192c0-2.56 1.792-4.096 1.792-4.608a9.984 9.984 0 0 1 4.096 3.072l59.648 59.648-87.296 23.296zM412.416 323.84 409.6 320a12.8 12.8 0 0 1 4.864-2.048l81.152-21.76L472.064 384zm58.368 230.4a18.944 18.944 0 0 1-5.12 0 17.92 17.92 0 0 1 0-5.12l25.6-93.696L563.2 528.64zm230.4 51.2c0 2.816-1.536 4.096-1.536 4.864a20.992 20.992 0 0 1-4.352-3.328l-59.392-59.392 87.296-23.552zm156.16-156.16-81.152 21.76L799.488 384l59.392 59.392a40.96 40.96 0 0 1 3.328 3.84 12.8 12.8 0 0 1-4.096 2.56z" fill="#FCC029"></path></symbol><symbol id="header-icon-knowledge" viewBox="0 0 1024 1024"><path d="M492.27 147.73A255.343 255.343 0 0 1 627.2 620.261v51.2a37.547 37.547 0 0 1-25.6 34.134H379.733a44.655 44.655 0 0 1-25.6-34.134v-51.2A256.649 256.649 0 0 1 492.271 147.73z" fill="#FFA200"></path><path d="M550.4 534.93v-76.8h51.2c46.61 0 51.2-26.787 51.2-42.668v-128c0-23.116-17.203-42.666-51.2-42.666H388.267c-42.104 0-59.734 21.111-59.734 42.666v76.8h102.4v-68.266H550.4v119.466h-51.2c-60.501-.563-76.8 24.406-76.8 42.667v76.8h128zm-62.669 24.532a59.733 59.733 0 1 1-59.733 59.734 59.733 59.733 0 0 1 59.733-59.734z" fill="#FFF0D3"></path><path d="M354.133 739.738H627.2v8.533a128 128 0 0 1-128 128h-17.067a128 128 0 0 1-128-128v-8.533z" fill="#5FB5EC"></path><path d="M746.667 210.662h119.466a17.067 17.067 0 0 1 0 34.134H746.667a17.067 17.067 0 0 1 0-34.134zM806.4 150.93a17.067 17.067 0 0 1 17.067 17.067v119.466a17.067 17.067 0 0 1-34.134 0V167.996a17.067 17.067 0 0 1 17.067-17.067zM157.867 662.93h119.466a17.067 17.067 0 0 1 0 34.132H157.867a17.067 17.067 0 0 1 0-34.133zm59.733-59.734a17.067 17.067 0 0 1 17.067 17.066V739.73a17.067 17.067 0 0 1-34.134 0V620.262a17.067 17.067 0 0 1 17.067-17.066z" fill="#FFE074"></path><path d="M200.533 662.938h34.134v34.133h-34.134zM789.333 210.67h34.134v34.134h-34.134z" fill="#FFE074"></path></symbol><symbol id="header-icon-tech" viewBox="0 0 1024 1024"><path d="M510.208 683.264H396.032l-50.688 209.408h329.472l-50.688-209.408h-113.92z" fill="#FFD778"></path><path d="M535.552 150.528v-28.16a25.6 25.6 0 1 0-51.2 0v28.16A271.872 271.872 0 0 0 239.36 420.096v97.28a25.6 25.6 0 0 0 26.88 26.88h487.936a25.6 25.6 0 0 0 25.6-26.88v-97.28a271.616 271.616 0 0 0-244.224-269.568z" fill="#48CFE5"></path><path d="M228.864 464.64h562.432q103.168 0 103.168 103.168v15.36q0 103.168-103.168 103.168H228.864q-103.168 0-103.168-103.168v-15.36q0-103.168 103.168-103.168Z" fill="#2CBAE5"></path><path d="M742.4 537.6a37.632 37.632 0 1 0 37.632 37.632A37.376 37.376 0 0 0 742.4 537.6zm-465.664 0a37.632 37.632 0 1 0 37.632 37.632 37.632 37.632 0 0 0-37.632-37.632z" fill="#FFD778"></path></symbol><symbol id="header-icon-information" viewBox="0 0 1024 1024"><path d="M760.686 768a21.943 21.943 0 0 0 19.836 21.84l2.107.103a21.943 21.943 0 0 0 21.84-19.836l.102-2.107V321.829h29.258a58.514 58.514 0 0 1 58.514 58.514V819.2a58.514 58.514 0 0 1-58.514 58.514H190.17a58.514 58.514 0 0 1-58.514-58.514V204.8a58.514 58.514 0 0 1 58.514-58.514h512a58.514 58.514 0 0 1 58.515 58.514V768z" fill="#7DD3E0"></path><path d="M248.686 234.057h394.971q29.257 0 29.257 29.257V526.63q0 29.257-29.257 29.257H248.686q-29.257 0-29.257-29.257V263.314q0-29.257 29.257-29.257Z" fill="#3DA9D3"></path><path d="m404.773 300.515 129.462 80.925a15.945 15.945 0 0 1 0 27.063l-129.462 80.925a15.945 15.945 0 0 1-24.43-13.531v-161.85a15.945 15.945 0 0 1 24.43-13.532z" fill="#FFD469"></path><path d="M248.686 614.4h394.971q29.257 0 29.257 29.257t-29.257 29.257H248.686q-29.257 0-29.257-29.257t29.257-29.257ZM248.686 731.429h219.428q29.257 0 29.257 29.257t-29.257 29.257H248.686q-29.257 0-29.257-29.257t29.257-29.257Z" fill="#3DA9D3"></path></symbol><symbol id="header-icon-food" viewBox="0 0 1024 1024"><path d="M116.78099999999999 503.883a75.294 75.294 0 1 0 150.588 0 75.294 75.294 0 1 0-150.588 0ZM267.36899999999997 411.211a75.294 75.294 0 1 0 150.589 0 75.294 75.294 0 1 0-150.589 0Z" fill="#FA942D"></path><path d="M209.453 480.723a75.294 75.294 0 1 0 150.588 0 75.294 75.294 0 1 0-150.588 0Z" fill="#FE5D79"></path><path d="M638.042 532.841a127.428 127.428 0 1 0 254.856 0 127.428 127.428 0 1 0-254.856 0Z" fill="#FA942D"></path><path d="M499.05 457.547a133.21 133.21 0 1 0 266.42 0 133.21 133.21 0 1 0-266.42 0Z" fill="#FA942D"></path><path d="M522.21 556.017a150.588 150.588 0 1 0 301.176 0 150.588 150.588 0 1 0-301.176 0Z" fill="#FE5D79"></path><path d="M932.292 474.925a28.762 28.762 0 0 1 28.747 28.763l-.045 1.355-.09 1.355c-14.306 150.92-130.606 272.866-280.742 299.189l20.179 80.745a23.16 23.16 0 0 1-22.468 28.778H343.37a23.16 23.16 0 0 1-22.467-28.778l20.178-80.745C192.813 779.595 77.552 660.329 60.928 512.015l-.557-5.376a28.958 28.958 0 0 1 28.822-31.714h843.084z" fill="#FDDC7A"></path><path d="M442.549 196.924h136.147c21.263 0 39.8 14.457 44.95 35.087l60.732 242.914H336.866l60.732-242.899a46.336 46.336 0 0 1 44.95-35.102z" fill="#F6C338"></path><path d="M688.038 192.904c9.442-30.178 28.386-29.41 34.68-47.586 7.063-20.45 9.367-45.719 6.927-75.822 16.851 17.936 25.977 37.015 30.946 62.284 4.894 24.937-9.126 44.182-29.063 74.48-19.923 30.314-8.81 67.615 0 94.916-16.851-17.92-59.904-55.777-43.475-108.272zm-404.676-38.656c11.324-37.708 34.063-36.774 41.607-59.483C333.463 69.21 336.233 37.632 333.282 0c20.239 22.408 31.202 46.26 37.165 77.854 5.873 31.172-10.948 55.22-34.876 93.109-23.944 37.873-10.602 84.48 0 118.633-20.24-22.422-71.936-69.722-52.21-135.348z" fill="#C6D2E1"></path><path d="M510.63 706.605a92.672 92.672 0 0 1 92.672 92.672V915.11H417.958V799.277a92.672 92.672 0 0 1 92.672-92.672z" fill="#F5BC20"></path></symbol><symbol id="header-icon-life" viewBox="0 0 1024 1024"><path d="M881.408 664.064V504.32a168.192 168.192 0 0 0-128-162.56l-7.936-1.792v144.896a12.288 12.288 0 0 1-14.592 11.776 170.752 170.752 0 0 0-30.464-2.816H561.664v-27.648a37.632 37.632 0 0 1 11.776-27.648 175.872 175.872 0 0 0 57.856-135.68A179.2 179.2 0 0 0 460.8 132.352 175.872 175.872 0 0 0 279.808 308.48V409.6h32.256a225.536 225.536 0 0 0 15.872 19.2 36.608 36.608 0 0 1 9.472 25.6v42.496A193.792 193.792 0 0 0 179.2 712.96a197.12 197.12 0 0 0 197.12 166.656h325.12a148.48 148.48 0 0 0 45.568-6.144 217.088 217.088 0 0 0 64.256-31.744 176.896 176.896 0 0 0 18.176-15.616l4.608-4.352a156.16 156.16 0 0 0 47.36-111.872v-35.84c.512-3.072.256-6.656 0-9.984z" fill="#FFD778"></path><path d="M468.736 238.592a40.192 40.192 0 1 0 40.192 40.192 40.192 40.192 0 0 0-40.192-40.192zm-145.152 124.16H217.6a34.816 34.816 0 1 0 0 69.376h106.24a34.816 34.816 0 1 0 0-69.376z" fill="#FB813A"></path></symbol><symbol id="header-icon-car" viewBox="0 0 1024 1024"><path d="M210.688 588.8h25.6a51.2 51.2 0 0 1 51.2 45.568l14.08 128A51.2 51.2 0 0 1 256 819.2h-30.976a51.2 51.2 0 0 1-51.2-45.568l-14.08-128A51.2 51.2 0 0 1 204.8 588.8zm577.536 0h25.6a51.2 51.2 0 0 1 51.2 51.2 41.984 41.984 0 0 1 0 5.632l-14.08 128a51.2 51.2 0 0 1-51.2 45.568h-25.6a51.2 51.2 0 0 1-51.2-51.2 41.984 41.984 0 0 1 0-5.632l14.08-128a51.2 51.2 0 0 1 51.2-45.568zm118.272-195.84a38.656 38.656 0 0 1-25.6 48.128l-25.6 7.424a38.4 38.4 0 0 1-22.528-73.472l25.6-7.424a38.144 38.144 0 0 1 48.128 25.344zm-691.2 29.952a38.4 38.4 0 0 1-47.872 25.6l-25.6-7.424a38.656 38.656 0 0 1-25.6-48.128 38.144 38.144 0 0 1 47.872-25.6l25.6 7.424a38.4 38.4 0 0 1 25.6 48.128z" fill="#23ADE5"></path><path d="M292.608 201.216A1109.76 1109.76 0 0 1 512 179.2a1165.568 1165.568 0 0 1 224 22.016 51.2 51.2 0 0 1 38.144 32L870.4 486.4v230.4a25.6 25.6 0 0 1-25.6 25.6H179.2a25.6 25.6 0 0 1-25.6-25.6V486.4L256 232.704a51.2 51.2 0 0 1 36.608-31.488z" fill="#48CFE5"></path><path d="M230.4 512h102.4q25.6 0 25.6 25.6v25.6q0 25.6-25.6 25.6H230.4q-25.6 0-25.6-25.6v-25.6q0-25.6 25.6-25.6ZM691.2 512h102.4q25.6 0 25.6 25.6v25.6q0 25.6-25.6 25.6H691.2q-25.6 0-25.6-25.6v-25.6q0-25.6 25.6-25.6Z" fill="#FFF"></path><path d="M327.68 270.848A1000.96 1000.96 0 0 1 499.712 256a1429.248 1429.248 0 0 1 196.864 15.36 25.6 25.6 0 0 1 20.992 18.176l39.68 134.656a25.6 25.6 0 0 1-17.408 31.744 24.064 24.064 0 0 1-9.472 0q-125.184-12.032-230.4-12.032a1894.4 1894.4 0 0 0-204.8 11.264 25.6 25.6 0 0 1-28.16-22.784 25.6 25.6 0 0 1 0-9.984L307.2 288.768a25.6 25.6 0 0 1 20.48-17.92z" fill="#FDDE80"></path><path d="M614.4 358.4a102.4 102.4 0 0 0-100.864 86.784h51.2a51.2 51.2 0 0 1 99.072 5.12l51.2 4.352A102.4 102.4 0 0 0 614.4 358.4z" fill="#23ADE5"></path></symbol><symbol id="header-icon-fashion" viewBox="0 0 1024 1024"><path d="M691.2 204.8a44.032 44.032 0 0 1 29.952 34.048 117.76 117.76 0 0 1-13.056 76.8s-19.2 29.952-24.32 39.936a235.008 235.008 0 0 0-25.6 107.008v40.704H365.312v-39.424a235.008 235.008 0 0 0-25.6-107.008c-5.12-9.984-24.32-39.936-24.32-39.936a117.76 117.76 0 0 1-13.056-76.8 44.544 44.544 0 0 1 34.56-35.328v-57.088a29.952 29.952 0 0 1 27.136-31.744 29.952 29.952 0 0 1 27.648 31.744v73.728A237.056 237.056 0 0 0 512 253.952a241.408 241.408 0 0 0 125.184-35.072v-71.168a27.136 27.136 0 1 1 53.76 0z" fill="#FF6A9B"></path><path d="M658.432 487.936h-293.12L204.8 780.288a36.352 36.352 0 0 0 10.24 46.592 492.288 492.288 0 0 0 595.456 0 36.608 36.608 0 0 0 8.704-47.36z" fill="#FF9DC6"></path><path d="M409.6 537.6a9.984 9.984 0 0 0-13.568 4.608l-124.16 250.624a10.496 10.496 0 0 0 4.608 13.568 14.848 14.848 0 0 0 4.608 0 9.984 9.984 0 0 0 8.96-5.632l124.16-250.88A10.24 10.24 0 0 0 409.6 537.6zm46.336 105.472a9.984 9.984 0 0 0-12.032 7.424l-40.448 170.752a10.24 10.24 0 0 0 7.424 12.288h2.304a9.728 9.728 0 0 0 9.728-7.936l40.448-170.752a9.984 9.984 0 0 0-7.424-11.776zm294.912 148.736-124.16-250.624A9.984 9.984 0 0 0 614.4 537.6a10.24 10.24 0 0 0-4.608 13.312l124.16 250.88a9.984 9.984 0 0 0 8.96 5.632 14.848 14.848 0 0 0 4.608 0 10.496 10.496 0 0 0 3.328-15.616zM579.84 650.496a9.984 9.984 0 0 0-19.456 4.608l40.448 170.752a9.728 9.728 0 0 0 9.728 7.936h2.304a10.24 10.24 0 0 0 7.424-12.288z" fill="#FF6A9B"></path></symbol><symbol id="header-icon-sports" viewBox="0 0 1024 1024"><path d="m497.894 517.862 23.885 29.261a58.573 58.573 0 0 1-5.606 80.051L241.946 880.742a47.718 47.718 0 0 1-65.613-.768 49.818 49.818 0 0 1-4.301-66.816l108.57-136.37 126.105-158.362a58.573 58.573 0 0 1 91.187-.564z" fill="#1BAD8B"></path><path d="M698.931 153.6a117.146 117.146 0 0 1 11.418 233.728l60.416 45.9c4.352 3.329 10.163 3.918 15.104 1.588l73.625-34.637a46.285 46.285 0 0 1 59.11 17.587 44.34 44.34 0 0 1-11.929 59.316l-125.952 90.265a58.573 58.573 0 0 1-65.945 1.562l-66.048-42.752-44.135 47.77 70.605 83.327a58.012 58.012 0 0 1 4.608 6.196l1.946 3.302a58.573 58.573 0 0 1-22.861 79.616L466.79 852.71a49.382 49.382 0 0 1-65.74-16.998 52.096 52.096 0 0 1 11.904-68.582l105.548-83.175-106.29-68.3-1.537-1.025a59.75 59.75 0 0 1-.896-.614l-13.824-7.168a58.573 58.573 0 0 1-23.296-82.278l71.68-118.887-30.72-13.824a14.643 14.643 0 0 0-14.336 1.331l-80.486 55.604a48.87 48.87 0 0 1-62.669-5.965 39.347 39.347 0 0 1 1.792-56.858l128.282-115.149a58.573 58.573 0 0 1 57.446-12.032l143.54 47.258A117.146 117.146 0 0 1 698.93 153.6z" fill="#57D59A"></path></symbol><symbol id="header-icon-animal" viewBox="0 0 1024 1024"><path d="M517.376 465.152a144.924 144.924 0 0 1 137.529 99.214c1.28 3.926 2.275 7.85 2.901 11.805a132.267 132.267 0 0 1-14.279 263.765H380.473a132.267 132.267 0 0 1-14.25-263.794 74.044 74.044 0 0 1 2.872-11.776 144.924 144.924 0 0 1 137.529-99.214h10.752zm-96.683-47.047c50.262-3.783 85.618-59.165 79.047-123.733-6.599-64.57-52.65-113.892-102.912-110.109-50.232 3.755-85.617 59.165-79.018 123.733 6.599 64.57 52.65 113.864 102.912 110.08zm182.614 0c50.233 3.755 96.284-45.511 102.883-110.109 6.6-64.568-28.786-119.978-79.018-123.733-50.262-3.783-96.313 45.511-102.912 110.08-6.6 64.569 28.785 119.979 79.018 123.733zM717.426 551.14c39.082 21.816 96.91-4.267 129.138-58.226 32.256-53.96 26.709-115.37-12.374-137.188-39.11-21.817-96.938 4.267-129.166 58.226-32.256 53.96-26.71 115.37 12.402 137.188zm-410.852 0c39.111-21.817 44.658-83.229 12.402-137.188-32.228-53.96-90.055-80.043-129.138-58.226-39.11 21.817-44.658 83.229-12.43 137.188 32.256 53.959 90.084 80.042 129.166 58.226z" fill="#FB7299"></path><path d="M621.511 113.778c76.231-.939 138.468 74.012 149.504 173.34 37.746-13.312 75.861-12.914 107.293 4.324 70.712 38.77 80.753 147.968 22.442 243.91a272.327 272.327 0 0 1-71.11 78.337c9.158 22.87 14.221 47.843 14.221 73.984v23.438a199.111 199.111 0 0 1-199.11 199.111H379.25a199.111 199.111 0 0 1-199.111-199.11v-23.44c0-26.168 5.063-51.114 14.222-74.012a272.1 272.1 0 0 1-71.111-78.307c-58.311-95.943-48.27-205.141 22.442-243.911 31.432-17.238 69.547-17.636 107.321-4.352 11.008-99.3 73.245-174.25 149.476-173.312 42.41.54 81.152 24.462 109.511 62.777 28.36-38.287 67.1-62.237 109.511-62.777z" fill="#FFD7E7"></path><path d="M512 465.152a141.198 141.198 0 0 1 134.741 98.958l.086.256c1.905 6.087 3.015 12.231 3.356 18.29a132.267 132.267 0 0 1-9.728 264.164h-256.91a132.267 132.267 0 0 1-9.671-264.192l-.2 4.58a76.853 76.853 0 0 1 3.5-22.842l.085-.284A141.198 141.198 0 0 1 512 465.18zm-91.307-47.047c50.262-3.783 85.618-59.165 79.047-123.733-6.599-64.57-52.65-113.892-102.912-110.109-50.232 3.755-85.617 59.165-79.018 123.733 6.599 64.57 52.65 113.864 102.912 110.08zm182.614 0c50.233 3.755 96.284-45.511 102.883-110.109 6.6-64.568-28.786-119.978-79.018-123.733-50.262-3.783-96.313 45.511-102.912 110.08-6.6 64.569 28.785 119.979 79.018 123.733zM717.426 551.14c39.082 21.816 96.91-4.267 129.138-58.226 32.256-53.96 26.709-115.37-12.374-137.188-39.11-21.817-96.938 4.267-129.166 58.226-32.256 53.96-26.71 115.37 12.402 137.188zm-410.852 0c39.111-21.817 44.658-83.229 12.402-137.188-32.228-53.96-90.055-80.043-129.138-58.226-39.11 21.817-44.658 83.229-12.43 137.188 32.256 53.959 90.084 80.042 129.166 58.226z" fill="#FB7299"></path></symbol><symbol id="header-icon-read" viewBox="0 0 1024 1024"><path d="M778.496 142.08h-537.6a56.832 56.832 0 0 0-60.16 54.016v630.528a56.832 56.832 0 0 0 59.136 54.016h537.6a56.832 56.832 0 0 0 59.136-54.016V196.096a56.832 56.832 0 0 0-59.136-54.016z" fill="#54E2E2"></path><path d="M298.496 679.168h421.376a25.6 25.6 0 0 0 0-52.736H298.496a25.6 25.6 0 1 0 0 52.736zm421.376 53.76H298.496a25.6 25.6 0 1 0 0 52.736h421.376a25.6 25.6 0 0 0 0-52.736zM352.256 237.056h314.112q80.128 0 80.128 80.128v154.368q0 80.128-80.128 80.128H352.256q-80.128 0-80.128-80.128V317.184q0-80.128 80.128-80.128Z" fill="#23ADE5"></path><path d="M355.584 361.472a49.408 49.408 0 1 0 98.816 0 49.408 49.408 0 1 0-98.816 0ZM375.552 551.936l120.832-144.384a44.544 44.544 0 0 1 68.352 0l120.832 144.384z" fill="#2EC3E5"></path></symbol><symbol id="header-icon-activit" viewBox="0 0 1024 1024"><path d="M518.656 475.904a223.488 223.488 0 0 1-23.296-75.52 366.08 366.08 0 0 1 81.408 14.592 623.104 623.104 0 0 1-58.112 60.928m-69.888-119.04c-11.52-58.112-8.704-55.296-25.6-156.928a265.984 265.984 0 0 0-78.336 46.592c51.2 104.448 60.928 165.376 92.928 290.304 51.2-5.632 211.968-40.704 226.56-130.56 8.704-64-142.336-64-215.04-49.408m37.12 267.264a263.424 263.424 0 0 0-107.52 69.632l43.52 153.6a47.872 47.872 0 0 1-92.928 23.296L216.576 473.088l-72.704-204.8c2.816-5.632 5.888-8.704 8.704-14.336l-14.592-51.2a46.08 46.08 0 0 1 32-57.856 47.616 47.616 0 0 1 58.112 34.304v2.816a334.848 334.848 0 0 1 98.816-43.52c177.152-46.592 203.264 55.04 429.824 23.296L890.368 588.8c-171.52 90.112-232.448-11.52-403.712 35.072" fill="#F39800"></path></symbol><symbol id="header-icon-musicplus" viewBox="0 0 1024 1024"><path d="M153.6 256h716.8q25.6 0 25.6 25.6v512q0 25.6-25.6 25.6H153.6q-25.6 0-25.6-25.6v-512q0-25.6 25.6-25.6Z" fill="#3DA9D3"></path><path d="M153.6 256h153.6v563.2H153.6a25.6 25.6 0 0 1-25.6-25.6v-512a25.6 25.6 0 0 1 25.6-25.6zm716.8 0H716.8v563.2h153.6a25.6 25.6 0 0 0 25.6-25.6v-512a25.6 25.6 0 0 0-25.6-25.6z" fill="#7DD3E0"></path><path d="M783.36 320h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 320 783.36 320ZM783.36 448h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 448 783.36 448ZM783.36 576h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 576 783.36 576ZM783.36 704h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 704 783.36 704Z" fill="#3DA9D3"></path><path d="M576 180.736c8.78-2.611 15.898-1.92 21.35 2.074 5.479 3.993 11.008 9.83 16.64 17.459 5.607 7.654 12.544 16.256 20.762 25.856 8.243 9.574 19.456 18.509 33.69 26.777 12.236 7.68 22.963 12.954 32.204 15.77l25.959 7.86a146.846 146.846 0 0 1 23.654 9.266s17.741 9.984 25.523 20.48c8.116 10.906 14.874 19.661 16.615 30.976 1.715 11.341 1.613 21.914-.461 31.693a72.73 72.73 0 0 1-9.574 24.576c-4.276 6.58-7.86 9.933-10.752 9.933-2.868.026-5.402-1.613-7.604-5.043-2.227-3.38-3.84-9.984-4.864-19.763-1.69-15.872-6.656-27.034-14.976-33.46-8.32-6.425-21.35-9.984-39.142-10.726a96.051 96.051 0 0 1-48.922-15.616 283.047 283.047 0 0 1-34.97-26.803c-8.882-7.373-15.794-9.549-20.889-6.298-4.992 3.226-7.577 8.115-7.731 14.746l-.563 26.752-6.707 273.792-.794 35.405c.154 9.856-1.664 21.196-5.427 33.996-3.789 12.8-10.675 25.293-20.66 37.453-9.932 12.16-23.09 23.22-39.475 33.229s-36.582 17.357-60.595 22.067c-24.448 4.762-46.413 3.584-65.894-3.507-19.456-7.091-34.381-17.434-44.775-31.027-10.24-12.928-15.436-29.594-14.77-47.514.69-18.048 8.857-36.045 24.473-53.965s32.435-31.283 50.432-40.115a198.81 198.81 0 0 1 51.814-17.715 178.842 178.842 0 0 1 44.314-3.02c13.005 1.049 22.579 2.38 28.749 3.942 0 0 6.45-280.167 8.294-341.607.23-12.109 3.584-22.323 9.933-30.976 6.4-8.55 14.771-14.208 25.139-16.947zm160.922 288.18a12.8 12.8 0 0 1 .358 2.969v40.96l41.728-6.912a12.8 12.8 0 0 1 14.9 12.595v15.002a12.8 12.8 0 0 1-10.702 12.646l-45.952 7.629.026 45.363a12.8 12.8 0 0 1-9.83 12.442l-15.36 3.66a12.8 12.8 0 0 1-15.77-12.441V560.64l-41.114 6.86a12.8 12.8 0 0 1-14.899-12.62v-15.002a12.8 12.8 0 0 1 10.701-12.646l45.312-7.552v-44.134a12.8 12.8 0 0 1 9.83-12.468l15.36-3.635a12.8 12.8 0 0 1 15.412 9.472z" fill="#FFD469"></path><path d="M194.56 320h46.08Q256 320 256 335.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 448h46.08Q256 448 256 463.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 576h46.08Q256 576 256 591.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 704h46.08Q256 704 256 719.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36Z" fill="#3DA9D3"></path></symbol><symbol id="header-icon-gaoxiao" viewBox="0 0 1024 1024"><path d="M512 131.282c-210.288 0-380.718 170.43-380.718 380.718S301.712 892.718 512 892.718 892.718 722.288 892.718 512c0-209.841-170.43-380.718-380.718-380.718zm0 675.998c-132.359 0-239.511-102.715-239.511-229.744 0-110.697 107.126-42.64 239.511-42.64 132.359 0 239.511-65.825 239.511 42.614C751.065 704.118 643.912 807.253 512 807.253z" fill="#FFD46A"></path><path d="M512 807.28c-132.359 0-239.511-102.715-239.511-229.744 0-110.697 107.126-42.64 239.511-42.64 132.359 0 239.511-65.825 239.511 42.614C751.065 704.118 643.912 807.253 512 807.253z" fill="#FFF"></path><path d="M511.79 667.097c-61.571 0-112.955 30.877-126.687 72.651a220.554 220.554 0 0 0 253.794 0C624.3 698 572.915 667.097 511.79 667.097zM280.839 304.102a26.256 26.256 0 0 1 32.111-13.654l2.862 1.13 127.344 60.205a26.256 26.256 0 0 1 3.36 45.608l-2.966 1.706-122.224 60.206a26.256 26.256 0 0 1-25.863-45.607l2.652-1.497 73.44-36.207-78.192-36.943a26.256 26.256 0 0 1-13.653-32.112l1.129-2.835zm463.662 0a26.256 26.256 0 0 0-32.112-13.654l-2.836 1.13-127.37 60.205a26.256 26.256 0 0 0-3.334 45.608l2.94 1.706 122.224 60.206a26.256 26.256 0 0 0 25.889-45.607l-2.678-1.497-73.413-36.207 78.191-36.943a26.256 26.256 0 0 0 13.654-32.112l-1.155-2.835z" fill="#FD621D"></path></symbol><symbol viewBox="0 0 40 40" id="header-icon-mooc"><rect width="14" height="3" rx="1.5" transform="matrix(-.17365 .9848 -.98266 -.18541 17.38 20)" fill="#FFD778"></rect><rect width="14" height="3" rx="1.5" transform="matrix(-.17365 -.9848 .98681 -.16186 26.425 33.752)" fill="#FFD778"></rect><rect x="7" y="6" width="26.654" height="20.042" rx="2" fill="#7B78EA"></rect><rect x="4" y="23.815" width="32" height="3" rx="1.5" fill="#FFD778"></rect><path fill-rule="evenodd" clip-rule="evenodd" d="m24.638 15.197-5.43 3.671a.753.753 0 0 1-.59.113.756.756 0 0 1-.279-.13.8.8 0 0 1-.21-.235.82.82 0 0 1-.129-.442v-7.35a.854.854 0 0 1 .233-.583.767.767 0 0 1 .555-.24.715.715 0 0 1 .42.129l5.43 3.67a.832.832 0 0 1 .344.521.87.87 0 0 1-.105.624.79.79 0 0 1-.239.252Z" fill="#FFD778"></path></symbol>',28)])]))}});var Fu={key:0,class:"bh-panel bh-categories-panel"},Hu={class:"bh-cat-grid"},$u=["href","target"],zu={class:"bh-cat-svg","aria-hidden":"true"},Bu=["href"],Uu={class:"bh-cat-extra"},ju=["href","target"],qu={class:"bh-cat-chip-svg","aria-hidden":"true"},Ku=["href"],Wu={key:1,class:"bh-panel bh-live-panel"},Gu={class:"bh-panel-head"},Zu={class:"bh-panel-body"},Yu={key:0,class:"bh-state-box"},Ju={key:1,class:"bh-state-box"},Xu={key:2,class:"bh-state-box"},Qu={key:3,class:"bh-media-list"},e1=["href","target"],t1={class:"bh-live-avatar-wrap"},n1=["src","alt"],i1={class:"bh-live-info"},r1={class:"bh-live-name"},o1={class:"bh-live-title"},s1={class:"bh-panel-footer"},a1=["target"],l1={key:2,class:"bh-panel bh-messages-panel"},c1=["href","target"],u1={key:0,class:"bh-row-badge"},d1={key:3,class:"bh-panel bh-feed-panel"},f1={class:"bh-panel-head"},h1={class:"bh-panel-tabs"},p1={class:"bh-panel-body"},m1={key:0,class:"bh-state-box"},b1={key:1,class:"bh-state-box"},g1={key:2,class:"bh-state-box"},v1={key:3,class:"bh-media-list"},y1=["href","target"],_1={key:0,class:"bh-thumb-wrap"},w1=["src","alt"],x1={key:0,class:"bh-thumb-badge"},E1={class:"bh-media-info"},N1={class:"bh-media-title"},k1={class:"bh-media-meta"},C1={class:"bh-media-author"},O1=["src"],S1={class:"bh-panel-footer"},D1=["target"],V1={key:4,class:"bh-panel bh-fav-panel"},T1={class:"bh-panel-head"},A1={key:0,class:"bh-state-box"},M1={key:1,class:"bh-fav-layout"},R1={class:"bh-fav-folders"},P1=["onClick"],L1={class:"bh-fav-folder-name"},I1={class:"bh-fav-folder-count"},F1={class:"bh-fav-items"},H1={key:0,class:"bh-state-box"},$1={key:1,class:"bh-state-box"},z1={key:2,class:"bh-media-list"},B1=["href","target"],U1={class:"bh-thumb-wrap"},j1=["src","alt"],q1={key:1,class:"bh-thumb-badge"},K1={class:"bh-media-info"},W1={class:"bh-media-title"},G1={class:"bh-media-meta"},Z1={class:"bh-media-author"},Y1={key:2,class:"bh-panel-footer"},J1=["href","target"],X1=["href","target"],Q1={key:5,class:"bh-panel bh-feed-panel"},ed={class:"bh-panel-head"},td={class:"bh-panel-title"},nd={class:"bh-panel-body"},id={key:0,class:"bh-state-box"},rd={key:1,class:"bh-state-box"},od={key:2,class:"bh-state-box"},sd={key:3,class:"bh-media-list"},ad=["href","target"],ld={class:"bh-thumb-wrap"},cd=["src","alt"],ud={key:1,class:"bh-thumb-badge"},dd={key:2,class:"bh-thumb-progress"},fd={class:"bh-media-info"},hd={class:"bh-media-title"},pd={class:"bh-media-meta"},md={class:"bh-media-author"},bd=["onClick"],gd={key:0,class:"bh-panel-footer"},vd=["target"],yd=["target"],_d={key:6,class:"bh-panel bh-feed-panel"},wd={class:"bh-panel-head"},xd={class:"bh-panel-body"},Ed={key:0,class:"bh-state-box"},Nd={key:1,class:"bh-state-box"},kd={key:2,class:"bh-state-box"},Cd={key:3,class:"bh-media-list"},Od=["href","target"],Sd={class:"bh-thumb-wrap"},Dd=["src","alt"],Vd={key:1,class:"bh-thumb-badge"},Td={key:2,class:"bh-thumb-progress"},Ad={class:"bh-media-info"},Md={class:"bh-media-title"},Rd={class:"bh-media-meta"},Pd={class:"bh-media-author"},Ld={class:"bh-panel-footer"},Id=["target"],Fd={key:7,class:"bh-panel bh-upload-panel"},Hd={class:"bh-upload-row"},$d=["href","target"],zd={class:"bh-upload-icon"},Bd={class:"bh-upload-label"},Dr={__name:"FeedPopovers",props:{panel:{type:String,required:!0},user:{type:Object,required:!0},unread:{type:Object,required:!0},target:{type:String,default:"_self"},loading:{type:Boolean,default:!1},dynamicsTab:{type:String,default:"video"},dynamics:{type:Array,default:()=>[]},favFolders:{type:Array,default:()=>[]},activeFavId:{type:[Number,String,null],default:null},favItems:{type:Array,default:()=>[]},watchlater:{type:Array,default:()=>[]},history:{type:Array,default:()=>[]},liveList:{type:Array,default:()=>[]}},emits:["change-dynamics-tab","select-fav-folder","refresh","remove-watchlater"],setup(e,{emit:t}){let n=e,i=t,r=q(""),o=Oi(),a=be(()=>{let m=r.value.trim().toLowerCase();return m?n.history.filter(f=>(f.title||"").toLowerCase().includes(m)||(f.authorName||"").toLowerCase().includes(m)):n.history}),l=be(()=>n.user?.mid?`https://space.bilibili.com/${n.user.mid}/favlist`:"https://space.bilibili.com/"),u=be(()=>n.activeFavId?`https://www.bilibili.com/list/ml${n.activeFavId}`:l.value);return(m,f)=>e.panel==="categories"?(b(),g("div",Fu,[B(Us),p("div",Hu,[(b(!0),g(K,null,he(oe(Fs),c=>(b(),g("a",{key:c.name,class:"bh-cat-item",href:c.href,target:e.target},[(b(),g("svg",zu,[p("use",{href:"#"+c.icon},null,8,Bu)])),p("span",null,$(c.name),1)],8,$u))),128))]),p("div",Uu,[(b(!0),g(K,null,he(oe(Hs),c=>(b(),g("a",{key:c.name,class:"bh-cat-chip",href:c.href,target:e.target},[(b(),g("svg",qu,[p("use",{href:"#"+c.icon},null,8,Ku)])),p("span",null,$(c.name),1)],8,ju))),128))])])):e.panel==="live"?(b(),g("div",Wu,[p("div",Gu,[f[13]||(f[13]=p("span",{class:"bh-panel-title"},"\u6B63\u5728\u76F4\u64AD",-1)),p("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u76F4\u64AD\u5217\u8868",onClick:f[0]||(f[0]=c=>i("refresh","live"))},[B(ie,{name:"refresh",size:15})])]),p("div",Zu,[e.user.isLogin?e.loading&&!e.liveList.length?(b(),g("div",Ju,"\u6B63\u5728\u52A0\u8F7D\u5F00\u64AD\u5217\u8868...")):e.liveList.length?(b(),g("div",Qu,[(b(!0),g(K,null,he(e.liveList,c=>(b(),g("a",{key:c.roomid,class:"bh-live-item",href:c.url,target:e.target},[p("div",t1,[c.face?(b(),g("img",{key:0,class:"bh-live-avatar",src:c.face,alt:c.uname,referrerpolicy:"no-referrer"},null,8,n1)):W("v-if",!0),f[15]||(f[15]=p("span",{class:"bh-live-tag"},"LIVE",-1))]),p("div",i1,[p("div",r1,$(c.uname),1),p("div",o1,$(c.title||c.area),1)])],8,e1))),128))])):(b(),g("div",Xu,"\u5173\u6CE8\u7684 UP \u4E3B\u6682\u65F6\u90FD\u6CA1\u6709\u5F00\u64AD")):(b(),g("div",Yu,[...f[14]||(f[14]=[p("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u5173\u6CE8\u7684\u5F00\u64AD\u4E3B\u64AD",-1),p("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),p("div",s1,[p("a",{class:"bh-footer-link",href:"https://live.bilibili.com/",target:e.target},"\u524D\u5F80\u76F4\u64AD\u9996\u9875",8,a1)])])):e.panel==="messages"?(b(),g("div",l1,[(b(!0),g(K,null,he(oe($s),c=>(b(),g("a",{key:c.key,class:"bh-menu-row",href:c.href,target:e.target},[p("span",null,$(c.label),1),e.unread[c.key]>0?(b(),g("span",u1,$(e.unread[c.key]>99?"99+":e.unread[c.key]),1)):W("v-if",!0)],8,c1))),128))])):e.panel==="dynamics"?(b(),g("div",d1,[p("div",f1,[p("div",h1,[p("button",{type:"button",class:ue(["bh-panel-tab",{"is-active":e.dynamicsTab==="video"}]),onClick:f[1]||(f[1]=c=>i("change-dynamics-tab","video"))}," \u89C6\u9891\u52A8\u6001 ",2),p("button",{type:"button",class:ue(["bh-panel-tab",{"is-active":e.dynamicsTab==="all"}]),onClick:f[2]||(f[2]=c=>i("change-dynamics-tab","all"))}," \u7EFC\u5408 ",2),p("button",{type:"button",class:ue(["bh-panel-tab",{"is-active":e.dynamicsTab==="article"}]),onClick:f[3]||(f[3]=c=>i("change-dynamics-tab","article"))}," \u4E13\u680F ",2)]),p("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u52A8\u6001",onClick:f[4]||(f[4]=c=>i("refresh","dynamics"))},[B(ie,{name:"refresh",size:15})])]),p("div",p1,[e.user.isLogin?e.loading&&!e.dynamics.length?(b(),g("div",b1,"\u6B63\u5728\u52A0\u8F7D\u52A8\u6001...")):e.dynamics.length?(b(),g("div",v1,[(b(!0),g(K,null,he(e.dynamics,c=>(b(),g("a",{key:c.id,class:"bh-media-card",href:c.url,target:e.target},[c.cover?(b(),g("div",_1,[p("img",{class:"bh-thumb-img",src:c.cover,alt:c.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,w1),c.duration?(b(),g("span",x1,$(c.duration),1)):W("v-if",!0)])):W("v-if",!0),p("div",E1,[p("div",N1,$(c.title),1),p("div",k1,[p("span",C1,[c.authorFace?(b(),g("img",{key:0,class:"bh-mini-avatar",src:c.authorFace,alt:"",referrerpolicy:"no-referrer"},null,8,O1)):W("v-if",!0),p("span",null,$(c.authorName),1)]),p("span",null,$(c.pubTime),1)])])],8,y1))),128))])):(b(),g("div",g1,"\u6682\u65E0\u6700\u65B0\u52A8\u6001")):(b(),g("div",m1,[...f[16]||(f[16]=[p("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u5173\u6CE8 UP \u4E3B\u7684\u6700\u65B0\u52A8\u6001",-1),p("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),p("div",S1,[p("a",{class:"bh-footer-link",href:"https://t.bilibili.com/",target:e.target},"\u67E5\u770B\u5168\u90E8\u52A8\u6001",8,D1)])])):e.panel==="favorites"?(b(),g("div",V1,[p("div",T1,[f[17]||(f[17]=p("span",{class:"bh-panel-title"},"\u6211\u7684\u6536\u85CF",-1)),p("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u6536\u85CF",onClick:f[5]||(f[5]=c=>i("refresh","favorites"))},[B(ie,{name:"refresh",size:15})])]),e.user.isLogin?(b(),g("div",M1,[p("div",R1,[(b(!0),g(K,null,he(e.favFolders,c=>(b(),g("button",{key:c.id,type:"button",class:ue(["bh-fav-folder",{"is-active":c.id===e.activeFavId}]),onClick:y=>i("select-fav-folder",c.id)},[p("span",L1,$(c.title),1),p("span",I1,$(c.count),1)],10,P1))),128))]),p("div",F1,[e.loading&&!e.favItems.length?(b(),g("div",H1,"\u6B63\u5728\u52A0\u8F7D\u6536\u85CF\u5185\u5BB9...")):e.favItems.length?(b(),g("div",z1,[(b(!0),g(K,null,he(e.favItems,c=>(b(),g("a",{key:c.id,class:"bh-media-card",href:c.url,target:e.target},[p("div",U1,[c.cover?(b(),g("img",{key:0,class:"bh-thumb-img",src:c.cover,alt:c.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,j1)):W("v-if",!0),c.duration?(b(),g("span",q1,$(c.duration),1)):W("v-if",!0)]),p("div",K1,[p("div",W1,$(c.title),1),p("div",G1,[p("span",Z1,$(c.authorName),1)])])],8,B1))),128))])):(b(),g("div",$1,"\u8BE5\u6536\u85CF\u5939\u6682\u65E0\u89C6\u9891"))])])):(b(),g("div",A1,[...f[18]||(f[18]=[p("div",null,"\u767B\u5F55\u540E\u7BA1\u7406\u4E0E\u6D4F\u89C8\u6536\u85CF\u5939",-1),p("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])])),e.user.isLogin?(b(),g("div",Y1,[p("a",{class:"bh-footer-link",href:l.value,target:e.target},"\u67E5\u770B\u5168\u90E8",8,J1),p("a",{class:"bh-footer-link is-primary",href:u.value,target:e.target},"\u64AD\u653E\u5168\u90E8",8,X1)])):W("v-if",!0)])):e.panel==="watchlater"?(b(),g("div",Q1,[p("div",ed,[p("span",td,"\u7A0D\u540E\u518D\u770B\uFF08"+$(e.watchlater.length)+"\uFF09",1),p("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u7A0D\u540E\u518D\u770B",onClick:f[6]||(f[6]=c=>i("refresh","watchlater"))},[B(ie,{name:"refresh",size:15})])]),p("div",nd,[e.user.isLogin?e.loading&&!e.watchlater.length?(b(),g("div",rd,"\u6B63\u5728\u52A0\u8F7D\u7A0D\u540E\u518D\u770B...")):e.watchlater.length?(b(),g("div",sd,[(b(!0),g(K,null,he(e.watchlater,c=>(b(),g("a",{key:c.aid,class:"bh-media-card",href:c.url,target:e.target},[p("div",ld,[c.cover?(b(),g("img",{key:0,class:"bh-thumb-img",src:c.cover,alt:c.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,cd)):W("v-if",!0),c.duration?(b(),g("span",ud,$(c.duration),1)):W("v-if",!0),c.progressPercent>0?(b(),g("div",dd,[p("div",{class:"bh-thumb-progress-fill",style:$e({width:c.progressPercent+"%"})},null,4)])):W("v-if",!0)]),p("div",fd,[p("div",hd,$(c.title),1),p("div",pd,[p("span",md,$(c.authorName),1)])]),p("button",{type:"button",class:"bh-card-action",title:"\u4ECE\u7A0D\u540E\u518D\u770B\u79FB\u9664","aria-label":"\u4ECE\u7A0D\u540E\u518D\u770B\u79FB\u9664",onClick:ht(y=>i("remove-watchlater",c.aid),["prevent","stop"])},[B(ie,{name:"close",size:13})],8,bd)],8,ad))),128))])):(b(),g("div",od,"\u7A0D\u540E\u518D\u770B\u5217\u8868\u4E3A\u7A7A")):(b(),g("div",id,[...f[19]||(f[19]=[p("div",null,"\u767B\u5F55\u540E\u540C\u6B65\u7A0D\u540E\u518D\u770B\u5217\u8868",-1),p("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),e.user.isLogin?(b(),g("div",gd,[p("a",{class:"bh-footer-link",href:"https://www.bilibili.com/watchlater/#/list",target:e.target},"\u7BA1\u7406\u5217\u8868",8,vd),p("a",{class:"bh-footer-link is-primary",href:"https://www.bilibili.com/list/watchlater",target:e.target},"\u64AD\u653E\u5168\u90E8",8,yd)])):W("v-if",!0)])):e.panel==="history"?(b(),g("div",_d,[p("div",wd,[_i(p("input",{"onUpdate:modelValue":f[7]||(f[7]=c=>r.value=c),class:"bh-filter-input",type:"text",inputmode:"search",placeholder:"\u7B5B\u9009\u6700\u8FD1\u89C2\u770B\u7684\u89C6\u9891\u6216 UP \u4E3B...","aria-label":"\u7B5B\u9009\u5386\u53F2\u8BB0\u5F55",onKeydown:f[8]||(f[8]=(...c)=>oe(o).onKeydown&&oe(o).onKeydown(...c)),onKeypress:f[9]||(f[9]=(...c)=>oe(o).onKeypress&&oe(o).onKeypress(...c)),onKeyup:f[10]||(f[10]=(...c)=>oe(o).onKeyup&&oe(o).onKeyup(...c)),onBlur:f[11]||(f[11]=(...c)=>oe(o).onBlur&&oe(o).onBlur(...c))},null,544),[[ki,r.value]]),p("button",{type:"button",class:"bh-icon-btn",title:"\u5237\u65B0","aria-label":"\u5237\u65B0\u5386\u53F2\u8BB0\u5F55",onClick:f[12]||(f[12]=c=>i("refresh","history"))},[B(ie,{name:"refresh",size:15})])]),p("div",xd,[e.user.isLogin?e.loading&&!e.history.length?(b(),g("div",Nd,"\u6B63\u5728\u52A0\u8F7D\u5386\u53F2\u8BB0\u5F55...")):a.value.length?(b(),g("div",Cd,[(b(!0),g(K,null,he(a.value,c=>(b(),g("a",{key:c.id,class:"bh-media-card",href:c.url,target:e.target},[p("div",Sd,[c.cover?(b(),g("img",{key:0,class:"bh-thumb-img",src:c.cover,alt:c.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,Dd)):W("v-if",!0),c.badge||c.duration?(b(),g("span",Vd,$(c.badge||c.duration),1)):W("v-if",!0),c.progressPercent>0?(b(),g("div",Td,[p("div",{class:"bh-thumb-progress-fill",style:$e({width:c.progressPercent+"%"})},null,4)])):W("v-if",!0)]),p("div",Ad,[p("div",Md,$(c.title),1),p("div",Rd,[p("span",Pd,$(c.authorName),1),p("span",null,$(c.progressText||c.viewTime),1)])])],8,Od))),128))])):(b(),g("div",kd,$(r.value?"\u6CA1\u6709\u5339\u914D\u7684\u5386\u53F2\u8BB0\u5F55":"\u6682\u65E0\u89C2\u770B\u5386\u53F2"),1)):(b(),g("div",Ed,[...f[20]||(f[20]=[p("div",null,"\u767B\u5F55\u540E\u540C\u6B65\u4E91\u7AEF\u89C2\u770B\u5386\u53F2",-1),p("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),p("div",Ld,[p("a",{class:"bh-footer-link",href:"https://www.bilibili.com/account/history",target:e.target},"\u67E5\u770B\u5168\u90E8\u5386\u53F2",8,Id)])])):e.panel==="upload"?(b(),g("div",Fd,[p("div",Hd,[(b(!0),g(K,null,he(oe(zs),c=>(b(),g("a",{key:c.id,class:"bh-upload-tile",href:c.href,target:e.target},[p("span",zd,[B(ie,{name:c.icon,size:24},null,8,["name"])]),p("span",Bd,$(c.label),1)],8,$d))),128))])])):W("v-if",!0)}};var Ud={class:"bh-bar"},jd={class:"bh-items"},qd=["data-blank"],Kd={key:1,class:"bh-search-slot"},Wd=["onMouseenter","data-bh-trigger","onMouseleave"],Gd=["href","target","onKeydown"],Zd={key:0,class:"bh-logo-icon"},Yd=["onMouseenter","data-bh-trigger","onMouseleave"],Jd=["href","target","aria-label"],Xd=["src","alt"],Qd={key:1,class:"bh-avatar-skeleton","aria-hidden":"true"},ef={key:2,class:"bh-avatar-login"},tf=["href","target"],nf={key:0},rf=["href","target","aria-label","onClick","onKeydown"],of={class:"bh-right-icon"},sf={key:0,class:"bh-right-label"},af={key:1,class:"bh-badge"},lf=200,cf=200,uf=130,js={__name:"NavbarApp",props:{state:{type:Object,required:!0}},setup(e){let t=e,n=new Set(["blank1","blank2","blank3","blank4"]),i=q(null),r=q(null),o=lt({dynamics:!1,favorites:!1,watchlater:!1,history:!1,live:!1}),a={dynamics:0,favorites:0,favItems:0,watchlater:0,history:0,live:0},l=q(!!kt()),u=q("video"),m=q([]),f=q([]),c=q(null),y=q([]),E=q([]),k=q([]),x=q([]),L=new Set,T=lt({isLogin:!1,mid:0,uname:"",face:"",money:0,bcoin:0,level:0,isSenior:!1,currentExp:0,nextExp:0,isVip:!1,vipLabel:""}),R=q(null),I=lt({reply:0,at:0,like:0,sys:0,dm:0,messagesTotal:0,dynamicsTotal:0}),G=null,M=null,Z=null,we=be(()=>new Set(t.state.settings.hiddenItems||[])),me=be(()=>(t.state.settings.itemOrder||[]).filter(s=>!we.value.has(s)).map(s=>n.has(s)?{id:s,kind:"blank"}:s==="search"?{id:s,kind:"search"}:Kn[s]?{id:s,kind:"nav",...Kn[s]}:ln[s]?{id:s,kind:"action",...ln[s]}:null).filter(Boolean)),H=be(()=>t.state.settings.openInNewTab?"_blank":"_self"),se=be(()=>t.state.hasBanner&&t.state.settings.transparentOnBanner),Q=be(()=>t.state.site.allowGlobalFixed&&t.state.settings.globalFixed),A=be(()=>({"is-dark":t.state.isDark,"is-transparent":se.value,"is-fixed":Q.value,"is-static":!Q.value,"is-shadow":t.state.settings.shadow,"is-hidden":t.state.isHiddenFullscreen})),re=be(()=>({"--bh-height":`${t.state.settings.height||54}px`,"--bh-bounds-padding":`${t.state.settings.paddingPercent??4}%`,"--bh-search-width":`${t.state.settings.searchBarWidth??22}vw`}));function de(s){return s==="userInfo"?T.isLogin?`https://space.bilibili.com/${T.mid}`:"https://passport.bilibili.com/login":s==="favorites"&&T.mid?`https://space.bilibili.com/${T.mid}/favlist`:ln[s]?.href||"https://www.bilibili.com/"}function ve(s){return T.isLogin?s==="messages"?I.messagesTotal:s==="dynamics"?I.dynamicsTotal:0:0}function xe(){clearTimeout(G),G=null}function De(){clearTimeout(M),M=null}function Xe(){en(()=>{let s=i.value?.querySelector?.(".bh-item.is-open .bh-panel");if(!s)return;let d=Ci(s),h=s.parentElement;h.style.setProperty("--bh-panel-width",s.offsetWidth+"px"),h.style.setProperty("--bh-panel-shift",(d||0)+"px")})}function Fe(s){r.value!==s&&(s&&!r.value?(document.addEventListener("keydown",D),window.addEventListener("resize",Xe)):!s&&r.value&&(document.removeEventListener("keydown",D),window.removeEventListener("resize",Xe)),r.value=s,s&&Xe())}function zt(s){if(xe(),!r.value||M!==null)return;let d=s.relatedTarget?.closest?.("[data-bh-trigger]");M=setTimeout(()=>{M=null,Fe(null)},d?uf:cf)}function pt(s){xe(),De(),r.value!==s&&(Fe(s),Ue(s,!1))}function Ve(s){if(r.value===s){De(),xe();return}xe(),G=setTimeout(()=>{G=null,pt(s)},lf)}function ke(s,d){(d.key==="ArrowDown"||d.key===" ")&&(d.preventDefault(),r.value===s?(xe(),De(),Fe(null)):pt(s))}function Bt(){I.dynamicsTotal=0,(T.isLogin||kt())&&Or(T.mid||kt())}function Ut(s,d){if(d!=="local")return;let h=T.mid||kt();h&&s[Di(h)]&&(I.dynamicsTotal=0)}async function cn(){try{let s=await vs();s&&(Object.assign(T,s),l.value=!1)}catch{}}async function Qe(){try{let s=await ws();if(Object.assign(T,s),l.value=!1,s.isLogin){t.state.site.isDynamic&&(I.dynamicsTotal=0,await Or(s.mid));let d=await Cr(!1,s.mid);Object.assign(I,d),t.state.site.isDynamic&&(I.dynamicsTotal=0)}}catch{l.value=!1}}async function Ue(s,d=!1){if(!(!s||s==="categories"||s==="upload")){if(s==="messages"){if(!T.isLogin)return;try{let h=await Cr(d,T.mid);Object.assign(I,h)}catch{}return}if(s==="userInfo"){if(!T.isLogin)return;try{R.value=await xs(d)}catch{}return}if(T.isLogin){if(s==="dynamics"){let h=++a.dynamics,v=u.value;I.dynamicsTotal=0,o.dynamics=!0;try{let _=await Ss(v,d);if(a.dynamics===h&&u.value===v){m.value=_.items||[];let w=T.mid||kt();w&&_.baseline&&(Si("unread"),Un(w,_.baseline).catch(()=>{}))}}catch{}finally{a.dynamics===h&&(o.dynamics=!1)}return}if(s==="favorites"){let h=++a.favorites,v=a.favItems;o.favorites=!0;let _=!1;try{let w=await Ds(T.mid,d);if(a.favorites!==h)return;if(f.value=w,w.length){let S=c.value&&w.some(O=>O.id===c.value)?c.value:w[0].id;c.value=S,_=!0,await et(S,d)}else y.value=[]}catch{}finally{!_&&a.favorites===h&&a.favItems===v&&(o.favorites=!1)}return}if(s==="watchlater"){let h=++a.watchlater;o.watchlater=!0;try{let v=await Ts(d);a.watchlater===h&&(E.value=v)}catch{}finally{a.watchlater===h&&(o.watchlater=!1)}return}if(s==="history"){let h=++a.history;o.history=!0;try{let v=await Ms(d);a.history===h&&(k.value=v)}catch{}finally{a.history===h&&(o.history=!1)}return}if(s==="live"){let h=++a.live;o.live=!0;try{let v=await Rs(d);a.live===h&&(x.value=v)}catch{}finally{a.live===h&&(o.live=!1)}}}}}async function et(s,d=!1){let h=++a.favItems;o.favorites=!0;try{let v=await Vs(s,d);a.favItems===h&&c.value===s&&(y.value=v)}catch{a.favItems===h&&c.value===s&&(y.value=[])}finally{a.favItems===h&&(o.favorites=!1)}}async function tt(s){u.value!==s&&(u.value=s,await Ue("dynamics",!1))}async function nt(s){c.value!==s&&(c.value=s,y.value=[],await et(s,!1))}async function P(s){if(!(!s||L.has(s))){L.add(s);try{await As(s)&&(a.watchlater+=1,E.value=E.value.filter(h=>h.aid!==s))}catch{}finally{L.delete(s)}}}function D(s){s.key==="Escape"&&r.value&&Fe(null)}return nn(()=>{cn(),chrome.storage?.onChanged?.addListener?.(Ut),typeof requestIdleCallback=="function"?Z=requestIdleCallback(()=>Qe()):Z=setTimeout(()=>Qe(),80)}),Pn(()=>{xe(),De(),window.removeEventListener("resize",Xe),document.removeEventListener("keydown",D),chrome.runtime?.id&&chrome.storage?.onChanged?.removeListener?.(Ut),typeof cancelIdleCallback=="function"&&Z?cancelIdleCallback(Z):clearTimeout(Z)}),(s,d)=>(b(),g("header",{ref_key:"headerRef",ref:i,class:ue(["bh-root",A.value]),style:$e(re.value),"aria-label":"BewlyHeader \u81EA\u5B9A\u4E49\u5BFC\u822A\u680F"},[p("nav",Ud,[d[4]||(d[4]=p("div",{class:"bh-pad bh-left-pad","aria-hidden":"true"},null,-1)),p("div",jd,[(b(!0),g(K,null,he(me.value,h=>(b(),g(K,{key:h.id},[h.kind==="blank"?(b(),g("div",{key:0,class:"bh-blank","data-blank":h.id,"aria-hidden":"true"},null,8,qd)):h.kind==="search"?(b(),g("div",Kd,[B(Is,{personalized:e.state.settings.personalizedSearch,"open-in-new-tab":e.state.settings.openInNewTab,"is-video-page":e.state.site.isVideo},null,8,["personalized","open-in-new-tab","is-video-page"])])):h.kind==="nav"?(b(),g("div",{key:2,class:ue(["bh-item",{"is-open":r.value===h.id}]),onMouseenter:v=>h.hasPanel&&Ve(h.id),"data-bh-trigger":h.hasPanel?h.id:null,onMouseleave:v=>h.hasPanel&&zt(v)},[p("a",{class:ue(["bh-nav-trigger",{"bh-logo-trigger":h.id==="logo"}]),href:h.href,target:H.value,onKeydown:v=>h.hasPanel&&ke(h.id,v)},[h.id==="logo"?(b(),g("span",Zd,[B(ie,{name:"logo",size:22})])):W("v-if",!0),p("span",null,$(h.label),1),h.hasPanel?(b(),rn(ie,{key:1,name:"chevron",size:13,class:"bh-caret"})):W("v-if",!0)],42,Gd),B(Hn,{css:!1,onLeave:oe(zn)},{default:tn(()=>[h.hasPanel&&r.value===h.id?(b(),rn(Dr,{key:0,panel:h.id,user:T,unread:I,target:H.value,loading:!!o[h.id],"live-list":x.value,onRefresh:d[0]||(d[0]=v=>Ue(v,!0))},null,8,["panel","user","unread","target","loading","live-list"])):W("v-if",!0)]),_:2},1032,["onLeave"])],42,Wd)):(b(),g("div",{key:3,class:ue(["bh-item",{"is-open":r.value===h.id}]),onMouseenter:v=>h.hasPanel&&Ve(h.id),"data-bh-trigger":h.hasPanel?h.id:null,onMouseleave:v=>h.hasPanel&&zt(v)},[h.id==="userInfo"?(b(),g("a",{key:0,class:"bh-avatar-btn",href:de("userInfo"),target:T.isLogin?H.value:"_self","aria-label":T.isLogin?T.uname:l.value?null:"\u767B\u5F55 B \u7AD9",onKeydown:d[1]||(d[1]=v=>ke("userInfo",v))},[T.isLogin&&T.face?(b(),g("img",{key:0,class:"bh-avatar-img",src:T.face,alt:T.uname,referrerpolicy:"no-referrer"},null,8,Xd)):l.value?(b(),g("span",Qd)):(b(),g("span",ef,"\u767B\u5F55"))],40,Jd)):h.id==="upload"?(b(),g("a",{key:1,class:ue(["bh-upload-btn",{"is-icon-only":e.state.settings.hideRightText}]),href:de("upload"),target:H.value,"aria-label":"\u6295\u7A3F",onKeydown:d[2]||(d[2]=v=>ke("upload",v))},[B(ie,{name:"upload",size:16}),e.state.settings.hideRightText?W("v-if",!0):(b(),g("span",nf,"\u6295\u7A3F"))],42,tf)):(b(),g("a",{key:2,class:ue(["bh-right-trigger",{"is-icon-only":e.state.settings.hideRightText}]),href:de(h.id),target:H.value,"aria-label":h.label,onClick:v=>h.id==="dynamics"&&Bt(),onKeydown:v=>h.hasPanel&&ke(h.id,v)},[p("span",of,[B(ie,{name:h.id,size:20},null,8,["name"])]),e.state.settings.hideRightText?W("v-if",!0):(b(),g("span",sf,$(h.label),1)),ve(h.id)>0?(b(),g("span",af,$(ve(h.id)>99?"99+":ve(h.id)),1)):W("v-if",!0)],42,rf)),B(Hn,{css:!1,onLeave:oe(zn)},{default:tn(()=>[h.id==="userInfo"&&r.value==="userInfo"?(b(),rn(Bs,{key:0,user:T,stat:R.value,theme:e.state.settings.theme,dark:e.state.isDark,target:H.value},null,8,["user","stat","theme","dark","target"])):h.hasPanel&&r.value===h.id?(b(),rn(Dr,{key:1,panel:h.id,user:T,unread:I,target:H.value,loading:!!o[h.id],"dynamics-tab":u.value,dynamics:m.value,"fav-folders":f.value,"active-fav-id":c.value,"fav-items":y.value,watchlater:E.value,history:k.value,onChangeDynamicsTab:tt,onSelectFavFolder:nt,onRefresh:d[3]||(d[3]=v=>Ue(v,!0)),onRemoveWatchlater:P},null,8,["panel","user","unread","target","loading","dynamics-tab","dynamics","fav-folders","active-fav-id","fav-items","watchlater","history"])):W("v-if",!0)]),_:2},1032,["onLeave"])],42,Yd))],64))),128))]),d[5]||(d[5]=p("div",{class:"bh-pad bh-right-pad","aria-hidden":"true"},null,-1))])],6))}};var Vi=`:host {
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
`;var ff={"www.bilibili.com":"www","bilibili.com":"www","t.bilibili.com":"t","search.bilibili.com":"search","space.bilibili.com":"space","message.bilibili.com":"message"},hf=["/blackboard/","/festival/","/activity/","/correspond/","/h5/","/player/"],pf=["/read","/opus","/account/history","/history","/v/topic/detail","/watchlater/list"],mf=/^\/(?:(?:zh-CN|zh-TW|zh-HK|zh-SG|en|ja|ko)\/)?(?:index\.html)?$/i;function qs(e=window.location,t=window.self===window.top){if(!t)return{supported:!1,reason:"iframe"};let n=(e.hostname||"").toLowerCase(),i=e.pathname||"/",r=ff[n];if(!r)return{supported:!1,reason:"host-excluded",hostname:n};if(r==="www"&&hf.some(R=>i.startsWith(R)))return{supported:!1,reason:"path-excluded",siteId:r,hostname:n,pathname:i};let o=r==="www"&&mf.test(i),a=r==="www"&&i.startsWith("/v/topic/detail"),l=r==="www"&&i.startsWith("/v/")&&!i.startsWith("/v/popular")&&!a,u=r==="space",m=r==="search",f=r==="message",c=r==="t",y=r==="www"&&(i.startsWith("/account/history")||i==="/history"||i.startsWith("/history/")),E=r==="www"&&(i.startsWith("/video/")||i.startsWith("/bangumi/play/")),k=!u&&!(r==="www"&&pf.some(R=>i.startsWith(R))),x=o||u,L=l;return{supported:!0,siteId:r,hostname:n,pathname:i,isHome:o,isChannel:l,isSpace:u,isSearch:m,isMessage:f,isDynamic:c,isHistoryPage:y,isVideo:E,allowGlobalFixed:k,hasBannerImmediate:x,hasBannerCandidate:L,hasBanner:x||L}}function Ks(e,t){return!e?.supported||!t?.enabled?!1:Array.isArray(t.enabledSites)&&t.enabledSites.includes(e.siteId)}function Ws(e=document){let t=e.querySelectorAll?.(".animated-banner video, .banner-img img, #banner_link, .international-header .bili-banner, .bili-header__banner");if(!t||!t.length)return!1;for(let n of t)if(n.style?.backgroundImage||n.getAttribute?.("src")||n.src||n.querySelector?.(".animated-banner, .banner-img img, video"))return!0;return!1}var bf=[{id:"blank1",label:"\u5F39\u6027\u7A7A\u767D 1",desc:"\u6700\u5DE6\u4FA7\u5F39\u6027\u5360\u4F4D\uFF08\u9ED8\u8BA4\u9690\u85CF\uFF09",kind:"blank"},{id:"logo",label:"\u9996\u9875",desc:"B \u7AD9\u4E3B\u7AD9\u5165\u53E3",kind:"nav"},{id:"categories",label:"\u5206\u533A",desc:"\u5168\u7AD9\u5206\u533A\u5BFC\u822A\u7F51\u683C",kind:"nav"},{id:"bangumi",label:"\u756A\u5267",desc:"\u756A\u5267\u9891\u9053\u5165\u53E3",kind:"nav"},{id:"ranking",label:"\u6392\u884C\u699C",desc:"\u70ED\u95E8\u4E0E\u5168\u7AD9\u6392\u884C\u699C",kind:"nav"},{id:"live",label:"\u76F4\u64AD",desc:"\u76F4\u64AD\u5165\u53E3\u4E0E\u5173\u6CE8\u5F00\u64AD\u5217\u8868",kind:"nav"},{id:"game",label:"\u6E38\u620F\u4E2D\u5FC3",desc:"\u54D4\u54E9\u54D4\u54E9\u6E38\u620F\u4E2D\u5FC3",kind:"nav"},{id:"mall",label:"\u4F1A\u5458\u8D2D",desc:"\u5468\u8FB9\u4E0E\u6F2B\u5C55\u7968\u52A1",kind:"nav"},{id:"manga",label:"\u6F2B\u753B",desc:"\u54D4\u54E9\u54D4\u54E9\u6F2B\u753B",kind:"nav"},{id:"download",label:"\u4E0B\u8F7D\u5BA2\u6237\u7AEF",desc:"\u5BA2\u6237\u7AEF\u4E0B\u8F7D\u5165\u53E3",kind:"nav"},{id:"blank2",label:"\u5F39\u6027\u7A7A\u767D 2",desc:"\u5DE6\u4FA7\u5BFC\u822A\u4E0E\u641C\u7D22\u6846\u4E4B\u95F4\u7684\u5F39\u6027\u5360\u4F4D",kind:"blank"},{id:"search",label:"\u641C\u7D22\u6846",desc:"\u70ED\u641C\u3001\u641C\u7D22\u5386\u53F2\u4E0E\u5B9E\u65F6\u8054\u60F3",kind:"search"},{id:"blank3",label:"\u5F39\u6027\u7A7A\u767D 3",desc:"\u641C\u7D22\u6846\u4E0E\u53F3\u4FA7\u56FE\u6807\u4E4B\u95F4\u7684\u5F39\u6027\u5360\u4F4D",kind:"blank"},{id:"userInfo",label:"\u7528\u6237\u5934\u50CF",desc:"\u4E2A\u4EBA\u8D44\u4EA7\u5361\u7247\u4E0E\u8D26\u53F7\u7BA1\u7406",kind:"action"},{id:"vip",label:"\u5927\u4F1A\u5458",desc:"\u5927\u4F1A\u5458\u4E2D\u5FC3\u5165\u53E3",kind:"action"},{id:"messages",label:"\u6D88\u606F",desc:"\u672A\u8BFB\u6570\u63D0\u9192\u4E0E\u5206\u7C7B\u76F4\u8FBE",kind:"action"},{id:"dynamics",label:"\u52A8\u6001",desc:"\u5173\u6CE8 UP \u52A8\u6001\u56FE\u6587\u6D41",kind:"action"},{id:"favorites",label:"\u6536\u85CF",desc:"\u6536\u85CF\u5939\u5206\u7C7B\u4E0E\u89C6\u9891\u5217\u8868",kind:"action"},{id:"watchlater",label:"\u7A0D\u540E\u518D\u770B",desc:"\u5F85\u770B\u5217\u8868\u4E0E\u5FEB\u6377\u79FB\u9664",kind:"action"},{id:"history",label:"\u5386\u53F2",desc:"\u89C2\u770B\u5386\u53F2\u4E0E\u8FDB\u5EA6\u6761\u7B5B\u9009",kind:"action"},{id:"upload",label:"\u6295\u7A3F",desc:"\u521B\u4F5C\u4E2D\u5FC3\u4E0E\u6295\u7A3F\u5FEB\u6377\u5165\u53E3",kind:"action"},{id:"blank4",label:"\u5F39\u6027\u7A7A\u767D 4",desc:"\u6700\u53F3\u4FA7\u5F39\u6027\u5360\u4F4D\uFF08\u9ED8\u8BA4\u9690\u85CF\uFF09",kind:"blank"}],gf=[{id:"www",label:"\u4E3B\u7AD9",desc:"\u9996\u9875\u3001\u89C6\u9891\u3001\u756A\u5267\u3001\u5206\u533A\u3001\u6392\u884C\u699C\u4E0E\u4E13\u680F"},{id:"t",label:"\u52A8\u6001\u9875",desc:"t.bilibili.com \u5173\u6CE8\u52A8\u6001\u6D41"},{id:"search",label:"\u641C\u7D22\u9875",desc:"search.bilibili.com \u641C\u7D22\u7ED3\u679C\u9875"},{id:"space",label:"\u4E2A\u4EBA\u7A7A\u95F4",desc:"space.bilibili.com UP \u4E3B\u4E0E\u4E2A\u4EBA\u4E3B\u9875"},{id:"message",label:"\u6D88\u606F\u4E2D\u5FC3",desc:"message.bilibili.com \u4E92\u52A8\u6D88\u606F\u4E0E\u79C1\u4FE1"}],Wn=bf.map(e=>e.id),Vr=new Set(Wn),vf=new Set(gf.map(e=>e.id)),Zs=new Set(["blank1","blank2","blank3","blank4"]),pe={enabled:!0,theme:"auto",transparentOnBanner:!0,globalFixed:!0,shadow:!0,height:54,paddingPercent:4,searchBarWidth:22,hideRightText:!1,hideFixedChannel:!0,openInNewTab:!1,personalizedSearch:!0,itemOrder:[...Wn],hiddenItems:["blank1","blank4","game","mall","manga","download","vip"],enabledSites:["www","t","search","space","message"]};function Gs(e,t){let n=new Set,i=new Set(t),r=[];if(Array.isArray(e))for(let o of e)typeof o=="string"&&i.has(o)&&!n.has(o)&&(n.add(o),r.push(o));for(let o of t)n.has(o)||r.push(o);return r}function Ys(e,t,n){if(!Array.isArray(e))return[...n];let i=new Set,r=[];for(let o of e)typeof o=="string"&&t.has(o)&&!i.has(o)&&(i.add(o),r.push(o));return r}function Js(e){return Array.isArray(e.itemOrder)&&e.itemOrder.includes("blank4")}function yf(e){if(Js(e))return Gs(e.itemOrder,Wn);if(Array.isArray(e.itemOrder)||Array.isArray(e.leftOrder)||Array.isArray(e.rightOrder)){let n=(Array.isArray(e.itemOrder)?e.itemOrder:[...e.leftOrder||[],"search",...e.rightOrder||[]]).filter(r=>typeof r=="string"&&Vr.has(r)&&!Zs.has(r)),i=n.indexOf("search");if(i>=0){let r=n.slice(0,i),o=n.slice(i+1);return Gs(["blank1",...r,"blank2","search","blank3",...o,"blank4"],Wn)}}return[...Wn]}function _f(e){if(Js(e))return Ys(e.hiddenItems,Vr,pe.hiddenItems);if(!Array.isArray(e.hiddenItems))return[...pe.hiddenItems];let t=e.hiddenItems.filter(n=>typeof n=="string"&&Vr.has(n)&&!Zs.has(n));return e.showSearch===!1&&!t.includes("search")&&t.push("search"),[...new Set(["blank1","blank4",...t])]}function Ti(e={}){let t=Number(e.height),n=Number(e.paddingPercent),i=Number(e.searchBarWidth),r=e.theme==="light"||e.theme==="dark"?e.theme:"auto";return{enabled:typeof e.enabled=="boolean"?e.enabled:pe.enabled,theme:r,transparentOnBanner:typeof e.transparentOnBanner=="boolean"?e.transparentOnBanner:pe.transparentOnBanner,globalFixed:typeof e.globalFixed=="boolean"?e.globalFixed:pe.globalFixed,shadow:typeof e.shadow=="boolean"?e.shadow:pe.shadow,height:t>=48&&t<=64?t:pe.height,paddingPercent:Number.isFinite(n)&&n>=0&&n<=15?n:pe.paddingPercent,searchBarWidth:Number.isFinite(i)&&i>=10&&i<=45?i:pe.searchBarWidth,hideRightText:typeof e.hideRightText=="boolean"?e.hideRightText:pe.hideRightText,hideFixedChannel:typeof e.hideFixedChannel=="boolean"?e.hideFixedChannel:pe.hideFixedChannel,openInNewTab:typeof e.openInNewTab=="boolean"?e.openInNewTab:pe.openInNewTab,personalizedSearch:typeof e.personalizedSearch=="boolean"?e.personalizedSearch:pe.personalizedSearch,itemOrder:yf(e),hiddenItems:_f(e),enabledSites:Ys(e.enabledSites,vf,pe.enabledSites)}}function Xs(e,t){let n={},i=!1;function r(o,a){if(i||a!=="sync")return;let l={},u=!1;for(let m of Object.keys(pe))o[m]&&(l[m]=o[m].newValue??pe[m],u=!0);u&&(n?Object.assign(n,l):e(l))}return chrome.storage.onChanged.addListener(r),chrome.storage.sync.get(pe,o=>{if(i)return;let a=chrome.runtime.lastError,l=Ti({...pe,...o,...n});n=null,a?t?.():e(l)}),()=>{i=!0,chrome.runtime?.id&&chrome.storage.onChanged.removeListener(r)}}var Tr="bewly-header-v3-host",wf="bewly-header-v3-sentinel",Ar=chrome.runtime.getManifest().version;function Qs(e){if(e==="dark")return!0;if(e==="light")return!1;let t=document.documentElement;return t?.classList?.contains("dark")||t?.classList?.contains("bili_dark")||t?.getAttribute("data-dark")==="true"||t?.getAttribute("data-theme")==="dark"||document.body?.classList?.contains("dark")?!0:!!window.matchMedia?.("(prefers-color-scheme: dark)").matches}function xf(){if(document.fullscreenElement)return!0;let e=document.documentElement,t=document.body;return!!(e?.classList?.contains("player-full-win")||t?.classList?.contains("player-full-win")||t?.classList?.contains("webscreen-fix")||t?.classList?.contains("bpx-state-web-fullscreen"))}function Ef(){let e=qs();if(!e.supported)return{version:Ar,dispose(){}};let t=lt({site:e,settings:Ti(pe),hasBanner:e.hasBannerImmediate,isDark:Qs("auto"),isHiddenFullscreen:!1}),n=!1,i=!1,r=null,o=null,a=null,l=null,u=null,m=null;function f(){clearTimeout(u),u=null}function c(){if(f(),e.hasBannerImmediate){t.hasBanner=!0;return}if(!e.hasBannerCandidate){t.hasBanner=!1;return}let R=0,I=6,G=()=>{if(!(n||!i)){if(Ws(document)){t.hasBanner=!0,u=null;return}R+=1,R<I?u=setTimeout(G,250):(t.hasBanner=!1,u=null)}};G()}function y(){t.isDark=Qs(t.settings.theme)}function E(){t.isHiddenFullscreen=xf()}function k(){if(n||i)return;if(!document.body){document.addEventListener("DOMContentLoaded",k,{once:!0});return}document.getElementById(Tr)?.remove(),o=document.createElement("div"),o.id=Tr;let R=o.attachShadow({mode:"open"});if(typeof CSSStyleSheet=="function"&&Array.isArray(R.adoptedStyleSheets))try{let G=new CSSStyleSheet;G.replaceSync(Vi),R.adoptedStyleSheets=[G]}catch{let G=document.createElement("style");G.textContent=Vi,R.append(G)}else{let G=document.createElement("style");G.textContent=Vi,R.append(G)}let I=document.createElement("div");R.append(I),document.body.insertAdjacentElement("beforeend",o),r=hs(js,{state:t}),r.mount(I),i=!0,e.isVideo&&(m=ps()),y(),E(),c(),a=window.matchMedia?.("(prefers-color-scheme: dark)"),a?.addEventListener?.("change",y),document.addEventListener("fullscreenchange",E),typeof MutationObserver=="function"&&document.documentElement&&(l=new MutationObserver(()=>{y(),E()}),l.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-dark","data-theme"]}),e.isVideo&&document.body&&l.observe(document.body,{attributes:!0,attributeFilter:["class"]}))}function x(){m?.(),m=null,f(),document.removeEventListener("DOMContentLoaded",k),document.removeEventListener("fullscreenchange",E),a?.removeEventListener?.("change",y),a=null,l?.disconnect(),l=null,r&&(r.unmount(),r=null),o?.remove(),o=null,i=!1}function L(R){if(n)return;let I=Ti({...t.settings,...R});Object.assign(t.settings,I),Ks(e,t.settings)?(y(),k()):x()}let T=Xs(L,()=>{console.warn("BewlyHeader \u65E0\u6CD5\u8BFB\u53D6\u8BBE\u7F6E\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u503C\u3002"),L(pe)});return{version:Ar,dispose(){n=!0,T(),x()}}}var ea=window.__BILI_HF_CONTENT__;if(ea?.version!==Ar){ea?.dispose?.(),document.getElementById?.(Tr)?.remove(),document.getElementById?.(wf)?.remove();for(let e of["hide-promo","hide-download","hide-right-text","hide-fixed-channel","motion"])document.documentElement?.removeAttribute("data-bili-hf-"+e);window.__BILI_HF_CONTENT__=Ef()}})();
