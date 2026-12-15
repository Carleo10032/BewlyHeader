(()=>{var v="data-bili-hf-scrolling";function j(t,e){let i='.bili-video-card__wrap > a:is([href^="//www.bilibili.com/video/"],[href^="https://www.bilibili.com/video/"])',o=`${e} ${i}.bili-video-card__image--link`,s=`${e}[${v}] .bili-video-card`,r=`${i}:not(:focus-within) > .bili-video-card__image`,c=".bili-video-card__image--wrap:not(:hover)",n=`${s} ${r} > ${c}`,a=`${e}:not([${v}]) .bili-video-card ${r}:hover > ${c}`;return(t?`
    ${o} { transition-property: none !important; }
    ${o} .bili-video-card__mask { transition-property: opacity, visibility !important; }
    ${o} .bili-watch-later--pip:is(.watch-later-fade-enter-active, .watch-later-fade-leave-active) {
      transition-property: opacity !important;
    }
  `:"")+`
    ${n} { pointer-events: none !important; }
    ${a} { overflow: clip !important; }
    ${n} + .bili-video-card__mask {
      visibility: visible !important;
      opacity: 1 !important;
      transition: none !important;
    }
    ${s} :is(.bili-video-card__info--tit, .bili-video-card__info--tit a, .bili-video-card__info--owner) {
      transition: none !important;
    }
  `}function E(t,e){if(!window.matchMedia?.("(any-hover: hover) and (any-pointer: fine)").matches)return;let i=e?".bili-feed4 .feed2":".search-layout .search-page";document.querySelectorAll(`${i}[${v}]`).forEach(p=>p.removeAttribute(v)),t("cards",j(e,i));let o,s;function r(p){s=(p?p.target.closest?.(".bili-video-card"):document.querySelector(".bili-video-card:hover"))?.closest(i),s&&(s.setAttribute(v,""),document.removeEventListener("pointerover",r,!0))}function c(){document.removeEventListener("pointerover",r,!0),document.removeEventListener("pointermove",c,!0),s?.removeAttribute(v),s=void 0}function n(){clearTimeout(o),o=void 0,c()}function a(){o===void 0&&(r(),s||document.addEventListener("pointerover",r,{capture:!0,passive:!0}),document.addEventListener("pointermove",c,{capture:!0,passive:!0,once:!0})),clearTimeout(o),o=setTimeout(n,100)}return document.addEventListener("scroll",a,{passive:!0}),document.addEventListener("visibilitychange",n),()=>{document.removeEventListener("scroll",a),document.removeEventListener("visibilitychange",n),n(),t("cards",null)}}var P=".search-layout .search-tabs .vui_tabs--navbar > .vui_tabs--nav-slider.vui_tabs--nav-animation";function k(){let t;function e(i){let o=i.target;if(i.propertyName!=="left"||i.pseudoElement||!o.matches(P))return;let s=o.getAnimations().find(u=>u.transitionProperty==="left");if(!s)return;let r=s.effect,c=r.getKeyframes(),{duration:n,easing:a,delay:p}=r.getTiming();if(c.length!==2||!c.every(u=>u.left?.endsWith("px"))||p||!n)return;let h=(parseFloat(c[0].left)-parseFloat(c[1].left))*(1-(r.getComputedTiming().progress??0));if(t?.el===o&&(h+=t.dx*(1-(t.animation.effect.getComputedTiming().progress??1))),t?.animation.cancel(),s.cancel(),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let f=o.animate([{translate:h+"px"},{translate:"0px"}],{duration:n,easing:a});t={el:o,dx:h,animation:f},f.onfinish=()=>{t?.animation===f&&(t=void 0)}}return document.addEventListener("transitionrun",e,!0),()=>{document.removeEventListener("transitionrun",e,!0),t?.animation.cancel(),t=void 0}}function L(t){let e,i,o,s=0;function r(){t("comments",null),document.removeEventListener("visibilitychange",r),cancelAnimationFrame(i),i=void 0}function c(){if(e=void 0,document.visibilityState!=="visible"){document.addEventListener("visibilitychange",n,{once:!0});return}if(window.scrollY!==0||document.fullscreenElement)return;let a=document.querySelector("#commentapp > bili-comments"),p=a?.shadowRoot;if(p?.querySelector("bili-comment-thread-renderer"))return;if(!p?.querySelector("#spinner-container")){!p?.querySelector("#contents")&&s++<4&&(o=setTimeout(n,300));return}let{top:h,width:f}=a.getBoundingClientRect(),u=h-window.innerHeight;if(!f||u<0||u>400)return;let y=Math.ceil(u)+24;t("comments",`#commentapp > bili-comments {
      display: block;
      position: relative;
      top: -${y}px;
      padding-top: ${y}px;
      margin-bottom: -${y}px;
      pointer-events: none;
    }`),document.addEventListener("visibilitychange",r,{once:!0}),i=requestAnimationFrame(()=>{i=requestAnimationFrame(r)})}function n(){e=requestIdleCallback(c)}return document.readyState==="complete"?n():window.addEventListener("load",n,{once:!0}),()=>{window.removeEventListener("load",n),document.removeEventListener("visibilitychange",n),clearTimeout(o),e!==void 0&&cancelIdleCallback(e),i!==void 0&&r()}}var b={enabled:!0,hidePromo:!0,hideRightText:!1,hideFixedChannel:!1,smoothHeader:!1,hideDownload:!1,preloadComments:!0};function T(t,e){let i={},o=!1;function s(r,c){if(o||c!=="sync")return;let n={};for(let a of Object.keys(b))r[a]&&(n[a]=r[a].newValue??b[a]);i?Object.assign(i,n):t(n)}return chrome.storage.onChanged.addListener(s),chrome.storage.sync.get(b,r=>{if(o)return;let c=chrome.runtime.lastError,n={...b,...r,...i};i=null,c?e():t(n)}),()=>{o=!0,chrome.runtime?.id&&chrome.storage.onChanged.removeListener(s)}}var q=`:scope .left-loc-entry,
:scope .loc-entry,
:scope .loc-moveclip,
:scope .loc-mc-box {
  display: none !important;
}

:is(:scope, :scope .left-entry-main) > :is(.left-entry__item, .v-popover-wrap):has(.loc-entry, .loc-moveclip) {
  display: none !important;
}
`;var F=`:scope .download-entry {
  display: none !important;
}

/* \u90E8\u5206\u9876\u680F\u53EA\u6709\u4E0B\u8F7D\u94FE\u63A5\uFF0C\u6CA1\u6709 .download-entry\u3002 */
:is(:scope, :scope .left-entry-main) > :is(.left-entry__item, li, .v-popover-wrap):has(> a[href^="//app.bilibili.com/"], > a[href^="https://app.bilibili.com/"]),
:scope a[href^="//app.bilibili.com/"],
:scope a[href^="https://app.bilibili.com/"] {
  display: none !important;
}
`;var H=`/* \u9876\u680F\u53F3\u4FA7\u83DC\u5355\uFF0C\u4EC5\u5728\u9690\u85CF\u56FE\u6807\u6587\u5B57\u65F6\u542F\u7528\u3002 */
:scope .right-entry__item:not(.right-upload-entry):not(.header-avatar-wrap) .right-entry__item-trigger .trigger-text,
:scope .right-entry-outside .right-entry-text {
  display: none !important;
}

:scope .right-entry__item:not(.right-upload-entry):not(.header-avatar-wrap) .right-entry__item-trigger .trigger-icon,
:scope .right-entry-outside .right-entry-icon {
  margin-bottom: 0 !important;
}

:scope .right-entry__item:not(.right-upload-entry):not(.header-avatar-wrap),
:scope .right-entry-item:not(.right-entry-item--upload):not(.header-avatar-wrap) {
  min-width: 28px !important;
  margin-right: 8px !important;
}

:scope .right-entry__item:not(.right-upload-entry):not(.header-avatar-wrap):last-child,
:scope .right-entry-item:not(.right-entry-item--upload):not(.header-avatar-wrap):last-child {
  margin-right: 0 !important;
}

:scope .right-entry-outside {
  min-width: 28px !important;
  margin-right: 8px !important;
}

:scope .right-entry-item > .right-entry-outside {
  margin-right: 0 !important;
}

:scope .right-entry__item.right-upload-entry,
:scope .header-upload-entry {
  margin-left: 8px !important;
}
`;var z=`/* \u4FDD\u7559\u7AD9\u70B9\u7684\u5438\u9876\u89E6\u53D1\u65F6\u673A\u548C\u6C34\u5E73 transform\uFF0C\u53EA\u6539\u53D8\u5782\u76F4\u4F4D\u79FB\u3002 */
.search-layout .search-fixed-header {
  top: 0 !important;
  margin-top: 0 !important;
  translate: 0 -100%;
  transition: translate 0.5s ease !important;
}

.search-layout .search-fixed-header.search-sticky-header {
  translate: 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .search-layout .search-fixed-header {
    transition: none !important;
  }
}
`;var A=`/* \u52A8\u6001\u9996\u9875\u7684\u76F4\u64AD\u5FBD\u6807\u7531\u4E00\u5F20 30 \xD7 108px \u5E27\u6761\u548C\u4E00\u5F20\u6587\u5B57\u56FE\u7EC4\u6210\u3002
   \u6CBF\u7528\u7AD9\u70B9\u56FE\u7247\u548C 500ms \u5468\u671F\uFF0C\u5E73\u79FB\u5E27\u6761\uFF0C\u907F\u514D\u9010\u5E27\u91CD\u7ED8 background-position\u3002 */
@supports (mask-image: linear-gradient(black, transparent)) and (overflow: clip) {
  .bili-dyn-live-users .bili-dyn-live-users__item__living:empty {
    overflow: clip;
  }

  .bili-dyn-live-users .bili-dyn-live-users__item__living:empty::before {
    width: 300px !important;
    height: 10px !important;
    left: 5px !important;
    top: 3px !important;
    background-size: 300px 10px !important;
    background-position: 0 0 !important;
    animation: bewly-live-sprite 500ms steps(30) infinite !important;
  }

  /* \u4FDD\u6301\u6587\u5B57\u539F\u6709\u5C3A\u5BF8\uFF0C\u9732\u51FA\u6A2A\u5750\u6807 5\u201315px \u7684\u5355\u5E27\u7A97\u53E3\u3002 */
  .bili-dyn-live-users .bili-dyn-live-users__item__living:empty::after {
    background-color: inherit !important;
    box-sizing: content-box !important;
    left: 0 !important;
    top: 0 !important;
    padding: 3px 7px 4px 15px !important;
    background-origin: content-box !important;
    mask-image: linear-gradient(to right, black 5px, transparent 5px 15px, black 15px);
  }

  @keyframes bewly-live-sprite {
    from { transform: translateX(0); }
    to { transform: translateX(-100%); }
  }
}
`;var B="@layer bewly-header-runtime;",I=chrome.runtime.getManifest().version,C=["www.bilibili.com","bilibili.com"].includes(location.hostname)&&/^\/(?:(?:zh-CN|zh-TW|zh-HK|zh-SG|en|ja|ko)\/)?(?:index\.html)?$/i.test(location.pathname);function M(t,e){let i=".bili-header ."+t;return"CSSScopeRule"in window?`@scope (${i}) { ${e} }`:e.replaceAll(":scope",i)}function U(){let t=new Map,e={},i=!1,o=!1,s,r,c,n;function a(l,m){let d=t.get(l);if(!m){if(!d)return;let _=document.adoptedStyleSheets,x=_.indexOf(d.sheet);x>=0&&_.splice(x,1),t.delete(l);return}if(d?.rules===m)return;let w=d?.sheet??new CSSStyleSheet;w.replaceSync(B+`
`+m),d||document.adoptedStyleSheets.push(w),t.set(l,{sheet:w,rules:m})}async function p(){o=!0;try{let l=await fetch(chrome.runtime.getURL("home.css"));if(!l.ok)throw new Error(String(l.status));let[m,d]=(await l.text()).split("/* bewly:channel */");s={bar:m,channel:d},i||S()}catch(l){i||console.warn("BewlyHeader \u65E0\u6CD5\u52A0\u8F7D\u9996\u9875\u52A8\u753B",l)}finally{o=!1}}let h=l=>!!(e.enabled&&e[l]),f=location.hostname==="www.bilibili.com"&&location.pathname.startsWith("/video/"),u=location.hostname==="search.bilibili.com",y=location.hostname==="t.bilibili.com"&&location.pathname==="/";function S(){let l=h("smoothHeader");l&&!s&&!o&&p(),a("smoothHeader",l&&s?.bar),a("channel",h("hideFixedChannel")?".bili-feed4 > .header-channel { display: none !important; transition: none !important; }":l&&s?.channel)}function $(l){let m=g=>g in l&&l[g]!==e[g],d=m("enabled"),w=d||m("hidePromo")||m("hideDownload"),_=d||m("hideRightText"),x=f&&(d||m("preloadComments")),O=C&&(d||m("smoothHeader")||m("hideFixedChannel"));if(Object.assign(e,l),!(!d&&!e.enabled)){if(w){let g=(h("hidePromo")?q:"")+(h("hideDownload")?F:"");a("left",g&&M("left-entry",g))}_&&a("right",h("hideRightText")&&M("right-entry",H)),d&&(C||u)&&(c?.(),c=e.enabled?E(a,C):void 0),d&&u&&(a("search",e.enabled&&z),r?.(),r=e.enabled?k():void 0),d&&y&&a("dynamic",e.enabled&&A),x&&(h("preloadComments")?n??=L(a):(n?.(),n=void 0)),O&&S()}}let N=T($,()=>{console.warn("BewlyHeader \u65E0\u6CD5\u8BFB\u53D6\u8BBE\u7F6E\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u503C\u3002"),$(b)});return{version:I,dispose(){i=!0,N(),c?.(),r?.(),n?.();for(let l of t.keys())a(l,null)}}}var R=window.__BILI_HF_CONTENT__;if(R?.version!==I){R?.dispose?.();let t=document.adoptedStyleSheets;for(let e=t.length-1;e>=0;e--)t[e].cssRules[0]?.cssText===B&&t.splice(e,1);for(let e of["hide-promo","hide-download","hide-right-text","hide-fixed-channel","motion"])document.documentElement?.removeAttribute("data-bili-hf-"+e);window.__BILI_HF_CONTENT__=U()}})();
