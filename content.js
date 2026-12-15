(()=>{function _(i){let e,n,m,d=0;function r(){i("comments",null),document.removeEventListener("visibilitychange",r),cancelAnimationFrame(n),n=void 0}function a(){if(e=void 0,document.visibilityState!=="visible"){document.addEventListener("visibilitychange",s,{once:!0});return}if(window.scrollY!==0||document.fullscreenElement)return;let l=document.querySelector("#commentapp > bili-comments"),g=l?.shadowRoot;if(g?.querySelector("bili-comment-thread-renderer"))return;if(!g?.querySelector("#spinner-container")){!g?.querySelector("#contents")&&d++<4&&(m=setTimeout(s,300));return}let{top:v,width:x}=l.getBoundingClientRect(),p=v-window.innerHeight;if(!x||p<0||p>400)return;let h=Math.ceil(p)+24;i("comments",`#commentapp > bili-comments {
      display: block;
      position: relative;
      top: -${h}px;
      padding-top: ${h}px;
      margin-bottom: -${h}px;
      pointer-events: none;
    }`),document.addEventListener("visibilitychange",r,{once:!0}),n=requestAnimationFrame(()=>{n=requestAnimationFrame(r)})}function s(){e=requestIdleCallback(a)}return document.readyState==="complete"?s():window.addEventListener("load",s,{once:!0}),()=>{window.removeEventListener("load",s),document.removeEventListener("visibilitychange",s),clearTimeout(m),e!==void 0&&cancelIdleCallback(e),n!==void 0&&r()}}var f={enabled:!0,hidePromo:!0,hideRightText:!1,hideFixedChannel:!1,smoothHeader:!1,hideDownload:!1,preloadComments:!0};function C(i,e){let n={},m=!1;function d(r,a){if(m||a!=="sync")return;let s={};for(let l of Object.keys(f))r[l]&&(s[l]=r[l].newValue??f[l]);n?Object.assign(n,s):i(s)}return chrome.storage.onChanged.addListener(d),chrome.storage.sync.get(f,r=>{if(m)return;let a=chrome.runtime.lastError,s={...f,...r,...n};n=null,a?e():i(s)}),()=>{m=!0,chrome.runtime?.id&&chrome.storage.onChanged.removeListener(d)}}var S=`:scope .left-loc-entry,
:scope .loc-entry,
:scope .loc-moveclip,
:scope .loc-mc-box {
  display: none !important;
}

:is(:scope, :scope .left-entry-main) > :is(.left-entry__item, .v-popover-wrap):has(.loc-entry, .loc-moveclip) {
  display: none !important;
}
`;var k=`:scope .download-entry {
  display: none !important;
}

/* \u90E8\u5206\u9876\u680F\u53EA\u6709\u4E0B\u8F7D\u94FE\u63A5\uFF0C\u6CA1\u6709 .download-entry\u3002 */
:is(:scope, :scope .left-entry-main) > :is(.left-entry__item, li, .v-popover-wrap):has(> a[href^="//app.bilibili.com/"], > a[href^="https://app.bilibili.com/"]),
:scope a[href^="//app.bilibili.com/"],
:scope a[href^="https://app.bilibili.com/"] {
  display: none !important;
}
`;var E=`/* \u9876\u680F\u53F3\u4FA7\u83DC\u5355\uFF0C\u4EC5\u5728\u9690\u85CF\u56FE\u6807\u6587\u5B57\u65F6\u542F\u7528\u3002 */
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
`;var H=`/* \u4FDD\u7559\u7AD9\u70B9\u7684\u5438\u9876\u89E6\u53D1\u65F6\u673A\u548C\u6C34\u5E73 transform\uFF0C\u53EA\u6539\u53D8\u5782\u76F4\u4F4D\u79FB\u3002 */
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
`;var L=`/* \u52A8\u6001\u9996\u9875\u7684\u76F4\u64AD\u5FBD\u6807\u7531\u4E00\u5F20 30 \xD7 108px \u5E27\u6761\u548C\u4E00\u5F20\u6587\u5B57\u56FE\u7EC4\u6210\u3002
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
`;var R="@layer bewly-header-runtime;",q=chrome.runtime.getManifest().version,j=["www.bilibili.com","bilibili.com"].includes(location.hostname)&&/^\/(?:(?:zh-CN|zh-TW|zh-HK|zh-SG|en|ja|ko)\/)?(?:index\.html)?$/i.test(location.pathname);function T(i,e){let n=".bili-header ."+i;return"CSSScopeRule"in window?`@scope (${n}) { ${e} }`:e.replaceAll(":scope",n)}function M(){let i=new Map,e={},n=!1,m=!1,d,r;function a(t,c){let o=i.get(t);if(!c){if(!o)return;let b=document.adoptedStyleSheets,w=b.indexOf(o.sheet);w>=0&&b.splice(w,1),i.delete(t);return}if(o?.rules===c)return;let y=o?.sheet??new CSSStyleSheet;y.replaceSync(R+`
`+c),o||document.adoptedStyleSheets.push(y),i.set(t,{sheet:y,rules:c})}async function s(){m=!0;try{let t=await fetch(chrome.runtime.getURL("home.css"));if(!t.ok)throw new Error(String(t.status));let[c,o]=(await t.text()).split("/* bewly:channel */");d={bar:c,channel:o},n||p()}catch(t){n||console.warn("BewlyHeader \u65E0\u6CD5\u52A0\u8F7D\u9996\u9875\u52A8\u753B",t)}finally{m=!1}}let l=t=>!!(e.enabled&&e[t]),g=location.hostname==="www.bilibili.com"&&location.pathname.startsWith("/video/"),v=location.hostname==="search.bilibili.com",x=location.hostname==="t.bilibili.com"&&location.pathname==="/";function p(){let t=l("smoothHeader");t&&!d&&!m&&s(),a("smoothHeader",t&&d?.bar),a("channel",l("hideFixedChannel")?".bili-feed4 > .header-channel { display: none !important; transition: none !important; }":t&&d?.channel)}function h(t){let c=u=>u in t&&t[u]!==e[u],o=c("enabled"),y=o||c("hidePromo")||c("hideDownload"),b=o||c("hideRightText"),w=g&&(o||c("preloadComments")),B=j&&(o||c("smoothHeader")||c("hideFixedChannel"));if(Object.assign(e,t),!(!o&&!e.enabled)){if(y){let u=(l("hidePromo")?S:"")+(l("hideDownload")?k:"");a("left",u&&T("left-entry",u))}b&&a("right",l("hideRightText")&&T("right-entry",E)),o&&v&&a("search",e.enabled&&H),o&&x&&a("dynamic",e.enabled&&L),w&&(l("preloadComments")?r??=_(a):(r?.(),r=void 0)),B&&p()}}let z=C(h,()=>{console.warn("BewlyHeader \u65E0\u6CD5\u8BFB\u53D6\u8BBE\u7F6E\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u503C\u3002"),h(f)});return{version:q,dispose(){n=!0,z(),r?.();for(let t of i.keys())a(t,null)}}}var F=window.__BILI_HF_CONTENT__;if(F?.version!==q){F?.dispose?.();let i=document.adoptedStyleSheets;for(let e=i.length-1;e>=0;e--)i[e].cssRules[0]?.cssText===R&&i.splice(e,1);for(let e of["hide-promo","hide-download","hide-right-text","hide-fixed-channel","motion"])document.documentElement?.removeAttribute("data-bili-hf-"+e);window.__BILI_HF_CONTENT__=M()}})();
