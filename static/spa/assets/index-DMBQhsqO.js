(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function Y0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Qu={exports:{}},Qa={},Ju={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Am;function Uv(){if(Am)return _t;Am=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.iterator;function x(T){return T===null||typeof T!="object"?null:(T=v&&T[v]||T["@@iterator"],typeof T=="function"?T:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,C={};function y(T,G,xe){this.props=T,this.context=G,this.refs=C,this.updater=xe||M}y.prototype.isReactComponent={},y.prototype.setState=function(T,G){if(typeof T!="object"&&typeof T!="function"&&T!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,T,G,"setState")},y.prototype.forceUpdate=function(T){this.updater.enqueueForceUpdate(this,T,"forceUpdate")};function S(){}S.prototype=y.prototype;function N(T,G,xe){this.props=T,this.context=G,this.refs=C,this.updater=xe||M}var L=N.prototype=new S;L.constructor=N,E(L,y.prototype),L.isPureReactComponent=!0;var A=Array.isArray,k=Object.prototype.hasOwnProperty,U={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function w(T,G,xe){var Ee,Se={},J=null,le=null;if(G!=null)for(Ee in G.ref!==void 0&&(le=G.ref),G.key!==void 0&&(J=""+G.key),G)k.call(G,Ee)&&!O.hasOwnProperty(Ee)&&(Se[Ee]=G[Ee]);var q=arguments.length-2;if(q===1)Se.children=xe;else if(1<q){for(var ge=Array(q),be=0;be<q;be++)ge[be]=arguments[be+2];Se.children=ge}if(T&&T.defaultProps)for(Ee in q=T.defaultProps,q)Se[Ee]===void 0&&(Se[Ee]=q[Ee]);return{$$typeof:s,type:T,key:J,ref:le,props:Se,_owner:U.current}}function I(T,G){return{$$typeof:s,type:T.type,key:G,ref:T.ref,props:T.props,_owner:T._owner}}function z(T){return typeof T=="object"&&T!==null&&T.$$typeof===s}function B(T){var G={"=":"=0",":":"=2"};return"$"+T.replace(/[=:]/g,function(xe){return G[xe]})}var j=/\/+/g;function te(T,G){return typeof T=="object"&&T!==null&&T.key!=null?B(""+T.key):G.toString(36)}function de(T,G,xe,Ee,Se){var J=typeof T;(J==="undefined"||J==="boolean")&&(T=null);var le=!1;if(T===null)le=!0;else switch(J){case"string":case"number":le=!0;break;case"object":switch(T.$$typeof){case s:case e:le=!0}}if(le)return le=T,Se=Se(le),T=Ee===""?"."+te(le,0):Ee,A(Se)?(xe="",T!=null&&(xe=T.replace(j,"$&/")+"/"),de(Se,G,xe,"",function(be){return be})):Se!=null&&(z(Se)&&(Se=I(Se,xe+(!Se.key||le&&le.key===Se.key?"":(""+Se.key).replace(j,"$&/")+"/")+T)),G.push(Se)),1;if(le=0,Ee=Ee===""?".":Ee+":",A(T))for(var q=0;q<T.length;q++){J=T[q];var ge=Ee+te(J,q);le+=de(J,G,xe,ge,Se)}else if(ge=x(T),typeof ge=="function")for(T=ge.call(T),q=0;!(J=T.next()).done;)J=J.value,ge=Ee+te(J,q++),le+=de(J,G,xe,ge,Se);else if(J==="object")throw G=String(T),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(T).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.");return le}function $(T,G,xe){if(T==null)return T;var Ee=[],Se=0;return de(T,Ee,"","",function(J){return G.call(xe,J,Se++)}),Ee}function Y(T){if(T._status===-1){var G=T._result;G=G(),G.then(function(xe){(T._status===0||T._status===-1)&&(T._status=1,T._result=xe)},function(xe){(T._status===0||T._status===-1)&&(T._status=2,T._result=xe)}),T._status===-1&&(T._status=0,T._result=G)}if(T._status===1)return T._result.default;throw T._result}var V={current:null},W={transition:null},re={ReactCurrentDispatcher:V,ReactCurrentBatchConfig:W,ReactCurrentOwner:U};function D(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:$,forEach:function(T,G,xe){$(T,function(){G.apply(this,arguments)},xe)},count:function(T){var G=0;return $(T,function(){G++}),G},toArray:function(T){return $(T,function(G){return G})||[]},only:function(T){if(!z(T))throw Error("React.Children.only expected to receive a single React element child.");return T}},_t.Component=y,_t.Fragment=t,_t.Profiler=o,_t.PureComponent=N,_t.StrictMode=r,_t.Suspense=d,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=re,_t.act=D,_t.cloneElement=function(T,G,xe){if(T==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+T+".");var Ee=E({},T.props),Se=T.key,J=T.ref,le=T._owner;if(G!=null){if(G.ref!==void 0&&(J=G.ref,le=U.current),G.key!==void 0&&(Se=""+G.key),T.type&&T.type.defaultProps)var q=T.type.defaultProps;for(ge in G)k.call(G,ge)&&!O.hasOwnProperty(ge)&&(Ee[ge]=G[ge]===void 0&&q!==void 0?q[ge]:G[ge])}var ge=arguments.length-2;if(ge===1)Ee.children=xe;else if(1<ge){q=Array(ge);for(var be=0;be<ge;be++)q[be]=arguments[be+2];Ee.children=q}return{$$typeof:s,type:T.type,key:Se,ref:J,props:Ee,_owner:le}},_t.createContext=function(T){return T={$$typeof:u,_currentValue:T,_currentValue2:T,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},T.Provider={$$typeof:l,_context:T},T.Consumer=T},_t.createElement=w,_t.createFactory=function(T){var G=w.bind(null,T);return G.type=T,G},_t.createRef=function(){return{current:null}},_t.forwardRef=function(T){return{$$typeof:p,render:T}},_t.isValidElement=z,_t.lazy=function(T){return{$$typeof:g,_payload:{_status:-1,_result:T},_init:Y}},_t.memo=function(T,G){return{$$typeof:f,type:T,compare:G===void 0?null:G}},_t.startTransition=function(T){var G=W.transition;W.transition={};try{T()}finally{W.transition=G}},_t.unstable_act=D,_t.useCallback=function(T,G){return V.current.useCallback(T,G)},_t.useContext=function(T){return V.current.useContext(T)},_t.useDebugValue=function(){},_t.useDeferredValue=function(T){return V.current.useDeferredValue(T)},_t.useEffect=function(T,G){return V.current.useEffect(T,G)},_t.useId=function(){return V.current.useId()},_t.useImperativeHandle=function(T,G,xe){return V.current.useImperativeHandle(T,G,xe)},_t.useInsertionEffect=function(T,G){return V.current.useInsertionEffect(T,G)},_t.useLayoutEffect=function(T,G){return V.current.useLayoutEffect(T,G)},_t.useMemo=function(T,G){return V.current.useMemo(T,G)},_t.useReducer=function(T,G,xe){return V.current.useReducer(T,G,xe)},_t.useRef=function(T){return V.current.useRef(T)},_t.useState=function(T){return V.current.useState(T)},_t.useSyncExternalStore=function(T,G,xe){return V.current.useSyncExternalStore(T,G,xe)},_t.useTransition=function(){return V.current.useTransition()},_t.version="18.3.1",_t}var Cm;function Ff(){return Cm||(Cm=1,Ju.exports=Uv()),Ju.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rm;function kv(){if(Rm)return Qa;Rm=1;var s=Ff(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(p,d,f){var g,v={},x=null,M=null;f!==void 0&&(x=""+f),d.key!==void 0&&(x=""+d.key),d.ref!==void 0&&(M=d.ref);for(g in d)r.call(d,g)&&!l.hasOwnProperty(g)&&(v[g]=d[g]);if(p&&p.defaultProps)for(g in d=p.defaultProps,d)v[g]===void 0&&(v[g]=d[g]);return{$$typeof:e,type:p,key:x,ref:M,props:v,_owner:o.current}}return Qa.Fragment=t,Qa.jsx=u,Qa.jsxs=u,Qa}var Nm;function Fv(){return Nm||(Nm=1,Qu.exports=kv()),Qu.exports}var h=Fv(),ve=Ff();const hn=Y0(ve);var Ml={},ed={exports:{}},Yn={},td={exports:{}},nd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pm;function Ov(){return Pm||(Pm=1,(function(s){function e(W,re){var D=W.length;W.push(re);e:for(;0<D;){var T=D-1>>>1,G=W[T];if(0<o(G,re))W[T]=re,W[D]=G,D=T;else break e}}function t(W){return W.length===0?null:W[0]}function r(W){if(W.length===0)return null;var re=W[0],D=W.pop();if(D!==re){W[0]=D;e:for(var T=0,G=W.length,xe=G>>>1;T<xe;){var Ee=2*(T+1)-1,Se=W[Ee],J=Ee+1,le=W[J];if(0>o(Se,D))J<G&&0>o(le,Se)?(W[T]=le,W[J]=D,T=J):(W[T]=Se,W[Ee]=D,T=Ee);else if(J<G&&0>o(le,D))W[T]=le,W[J]=D,T=J;else break e}}return re}function o(W,re){var D=W.sortIndex-re.sortIndex;return D!==0?D:W.id-re.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,p=u.now();s.unstable_now=function(){return u.now()-p}}var d=[],f=[],g=1,v=null,x=3,M=!1,E=!1,C=!1,y=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(W){for(var re=t(f);re!==null;){if(re.callback===null)r(f);else if(re.startTime<=W)r(f),re.sortIndex=re.expirationTime,e(d,re);else break;re=t(f)}}function A(W){if(C=!1,L(W),!E)if(t(d)!==null)E=!0,Y(k);else{var re=t(f);re!==null&&V(A,re.startTime-W)}}function k(W,re){E=!1,C&&(C=!1,S(w),w=-1),M=!0;var D=x;try{for(L(re),v=t(d);v!==null&&(!(v.expirationTime>re)||W&&!B());){var T=v.callback;if(typeof T=="function"){v.callback=null,x=v.priorityLevel;var G=T(v.expirationTime<=re);re=s.unstable_now(),typeof G=="function"?v.callback=G:v===t(d)&&r(d),L(re)}else r(d);v=t(d)}if(v!==null)var xe=!0;else{var Ee=t(f);Ee!==null&&V(A,Ee.startTime-re),xe=!1}return xe}finally{v=null,x=D,M=!1}}var U=!1,O=null,w=-1,I=5,z=-1;function B(){return!(s.unstable_now()-z<I)}function j(){if(O!==null){var W=s.unstable_now();z=W;var re=!0;try{re=O(!0,W)}finally{re?te():(U=!1,O=null)}}else U=!1}var te;if(typeof N=="function")te=function(){N(j)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,$=de.port2;de.port1.onmessage=j,te=function(){$.postMessage(null)}}else te=function(){y(j,0)};function Y(W){O=W,U||(U=!0,te())}function V(W,re){w=y(function(){W(s.unstable_now())},re)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(W){W.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,Y(k))},s.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<W?Math.floor(1e3/W):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(d)},s.unstable_next=function(W){switch(x){case 1:case 2:case 3:var re=3;break;default:re=x}var D=x;x=re;try{return W()}finally{x=D}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(W,re){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var D=x;x=W;try{return re()}finally{x=D}},s.unstable_scheduleCallback=function(W,re,D){var T=s.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?T+D:T):D=T,W){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=D+G,W={id:g++,callback:re,priorityLevel:W,startTime:D,expirationTime:G,sortIndex:-1},D>T?(W.sortIndex=D,e(f,W),t(d)===null&&W===t(f)&&(C?(S(w),w=-1):C=!0,V(A,D-T))):(W.sortIndex=G,e(d,W),E||M||(E=!0,Y(k))),W},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(W){var re=x;return function(){var D=x;x=re;try{return W.apply(this,arguments)}finally{x=D}}}})(nd)),nd}var Lm;function Bv(){return Lm||(Lm=1,td.exports=Ov()),td.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dm;function zv(){if(Dm)return Yn;Dm=1;var s=Ff(),e=Bv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var p=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},v={};function x(n){return d.call(v,n)?!0:d.call(g,n)?!1:f.test(n)?v[n]=!0:(g[n]=!0,!1)}function M(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,c){if(i===null||typeof i>"u"||M(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function C(n,i,a,c,m,_,R){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=m,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=_,this.removeEmptyString=R}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new C(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new C(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new C(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new C(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new C(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new C(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new C(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new C(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new C(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function N(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,N);y[i]=new C(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,N);y[i]=new C(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,N);y[i]=new C(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new C(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new C("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new C(n,1,!1,n.toLowerCase(),null,!0,!0)});function L(n,i,a,c){var m=y.hasOwnProperty(i)?y[i]:null;(m!==null?m.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,m,c)&&(a=null),c||m===null?x(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):m.mustUseProperty?n[m.propertyName]=a===null?m.type===3?!1:"":a:(i=m.attributeName,c=m.attributeNamespace,a===null?n.removeAttribute(i):(m=m.type,a=m===3||m===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var A=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,k=Symbol.for("react.element"),U=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),w=Symbol.for("react.strict_mode"),I=Symbol.for("react.profiler"),z=Symbol.for("react.provider"),B=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),te=Symbol.for("react.suspense"),de=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),Y=Symbol.for("react.lazy"),V=Symbol.for("react.offscreen"),W=Symbol.iterator;function re(n){return n===null||typeof n!="object"?null:(n=W&&n[W]||n["@@iterator"],typeof n=="function"?n:null)}var D=Object.assign,T;function G(n){if(T===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);T=i&&i[1]||""}return`
`+T+n}var xe=!1;function Ee(n,i){if(!n||xe)return"";xe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(he){var c=he}Reflect.construct(n,[],i)}else{try{i.call()}catch(he){c=he}n.call(i.prototype)}else{try{throw Error()}catch(he){c=he}n()}}catch(he){if(he&&c&&typeof he.stack=="string"){for(var m=he.stack.split(`
`),_=c.stack.split(`
`),R=m.length-1,H=_.length-1;1<=R&&0<=H&&m[R]!==_[H];)H--;for(;1<=R&&0<=H;R--,H--)if(m[R]!==_[H]){if(R!==1||H!==1)do if(R--,H--,0>H||m[R]!==_[H]){var X=`
`+m[R].replace(" at new "," at ");return n.displayName&&X.includes("<anonymous>")&&(X=X.replace("<anonymous>",n.displayName)),X}while(1<=R&&0<=H);break}}}finally{xe=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?G(n):""}function Se(n){switch(n.tag){case 5:return G(n.type);case 16:return G("Lazy");case 13:return G("Suspense");case 19:return G("SuspenseList");case 0:case 2:case 15:return n=Ee(n.type,!1),n;case 11:return n=Ee(n.type.render,!1),n;case 1:return n=Ee(n.type,!0),n;default:return""}}function J(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case O:return"Fragment";case U:return"Portal";case I:return"Profiler";case w:return"StrictMode";case te:return"Suspense";case de:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case z:return(n._context.displayName||"Context")+".Provider";case j:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case $:return i=n.displayName||null,i!==null?i:J(n.type)||"Memo";case Y:i=n._payload,n=n._init;try{return J(n(i))}catch{}}return null}function le(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return J(i);case 8:return i===w?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function q(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ge(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function be(n){var i=ge(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var m=a.get,_=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return m.call(this)},set:function(R){c=""+R,_.call(this,R)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(R){c=""+R},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Ae(n){n._valueTracker||(n._valueTracker=be(n))}function it(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=ge(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function et(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function We(n,i){var a=i.checked;return D({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function lt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=q(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ut(n,i){i=i.checked,i!=null&&L(n,"checked",i,!1)}function Et(n,i){ut(n,i);var a=q(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?It(n,i.type,a):i.hasOwnProperty("defaultValue")&&It(n,i.type,q(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Pt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function It(n,i,a){(i!=="number"||et(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Tt=Array.isArray;function Dt(n,i,a,c){if(n=n.options,i){i={};for(var m=0;m<a.length;m++)i["$"+a[m]]=!0;for(a=0;a<n.length;a++)m=i.hasOwnProperty("$"+n[a].value),n[a].selected!==m&&(n[a].selected=m),m&&c&&(n[a].defaultSelected=!0)}else{for(a=""+q(a),i=null,m=0;m<n.length;m++){if(n[m].value===a){n[m].selected=!0,c&&(n[m].defaultSelected=!0);return}i!==null||n[m].disabled||(i=n[m])}i!==null&&(i.selected=!0)}}function Wt(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return D({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Q(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Tt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:q(a)}}function cn(n,i){var a=q(i.value),c=q(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function At(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function F(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function b(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?F(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ie,ce=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,m){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,m)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(ie=ie||document.createElement("div"),ie.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=ie.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function pe(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Re={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},De=["Webkit","ms","Moz","O"];Object.keys(Re).forEach(function(n){De.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Re[i]=Re[n]})});function me(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Re.hasOwnProperty(n)&&Re[n]?(""+i).trim():i+"px"}function ye(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,m=me(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,m):n[a]=m}}var Fe=D({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ze(n,i){if(i){if(Fe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Oe(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ue=null;function nt(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var rt=null,ct=null,K=null;function Ie(n){if(n=Fa(n)){if(typeof rt!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Fo(i),rt(n.stateNode,n.type,i))}}function _e(n){ct?K?K.push(n):K=[n]:ct=n}function ke(){if(ct){var n=ct,i=K;if(K=ct=null,Ie(n),i)for(n=0;n<i.length;n++)Ie(i[n])}}function Be(n,i){return n(i)}function Me(){}var $e=!1;function Xe(n,i,a){if($e)return n(i,a);$e=!0;try{return Be(n,i,a)}finally{$e=!1,(ct!==null||K!==null)&&(Me(),ke())}}function zt(n,i){var a=n.stateNode;if(a===null)return null;var c=Fo(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Ut=!1;if(p)try{var An={};Object.defineProperty(An,"passive",{get:function(){Ut=!0}}),window.addEventListener("test",An,An),window.removeEventListener("test",An,An)}catch{Ut=!1}function ai(n,i,a,c,m,_,R,H,X){var he=Array.prototype.slice.call(arguments,3);try{i.apply(a,he)}catch(Te){this.onError(Te)}}var Br=!1,Ss=null,zr=!1,Vr=null,Sc={onError:function(n){Br=!0,Ss=n}};function _o(n,i,a,c,m,_,R,H,X){Br=!1,Ss=null,ai.apply(Sc,arguments)}function yo(n,i,a,c,m,_,R,H,X){if(_o.apply(this,arguments),Br){if(Br){var he=Ss;Br=!1,Ss=null}else throw Error(t(198));zr||(zr=!0,Vr=he)}}function Fn(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ms(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function xa(n){if(Fn(n)!==n)throw Error(t(188))}function So(n){var i=n.alternate;if(!i){if(i=Fn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var m=a.return;if(m===null)break;var _=m.alternate;if(_===null){if(c=m.return,c!==null){a=c;continue}break}if(m.child===_.child){for(_=m.child;_;){if(_===a)return xa(m),n;if(_===c)return xa(m),i;_=_.sibling}throw Error(t(188))}if(a.return!==c.return)a=m,c=_;else{for(var R=!1,H=m.child;H;){if(H===a){R=!0,a=m,c=_;break}if(H===c){R=!0,c=m,a=_;break}H=H.sibling}if(!R){for(H=_.child;H;){if(H===a){R=!0,a=_,c=m;break}if(H===c){R=!0,c=_,a=m;break}H=H.sibling}if(!R)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function Hr(n){return n=So(n),n!==null?va(n):null}function va(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=va(n);if(i!==null)return i;n=n.sibling}return null}var Gr=e.unstable_scheduleCallback,_a=e.unstable_cancelCallback,Mo=e.unstable_shouldYield,Mc=e.unstable_requestPaint,en=e.unstable_now,Ec=e.unstable_getCurrentPriorityLevel,ya=e.unstable_ImmediatePriority,P=e.unstable_UserBlockingPriority,ee=e.unstable_NormalPriority,fe=e.unstable_LowPriority,oe=e.unstable_IdlePriority,ae=null,Le=null;function Ge(n){if(Le&&typeof Le.onCommitFiberRoot=="function")try{Le.onCommitFiberRoot(ae,n,void 0,(n.current.flags&128)===128)}catch{}}var Pe=Math.clz32?Math.clz32:ht,Ye=Math.log,tt=Math.LN2;function ht(n){return n>>>=0,n===0?32:31-(Ye(n)/tt|0)|0}var pt=64,Qe=4194304;function Ct(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Xt(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,m=n.suspendedLanes,_=n.pingedLanes,R=a&268435455;if(R!==0){var H=R&~m;H!==0?c=Ct(H):(_&=R,_!==0&&(c=Ct(_)))}else R=a&~m,R!==0?c=Ct(R):_!==0&&(c=Ct(_));if(c===0)return 0;if(i!==0&&i!==c&&(i&m)===0&&(m=c&-c,_=i&-i,m>=_||m===16&&(_&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-Pe(i),m=1<<a,c|=n[a],i&=~m;return c}function Zt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ft(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,m=n.expirationTimes,_=n.pendingLanes;0<_;){var R=31-Pe(_),H=1<<R,X=m[R];X===-1?((H&a)===0||(H&c)!==0)&&(m[R]=Zt(H,i)):X<=i&&(n.expiredLanes|=H),_&=~H}}function un(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ve(){var n=pt;return pt<<=1,(pt&4194240)===0&&(pt=64),n}function En(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function xt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Pe(i),n[i]=a}function Hn(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var m=31-Pe(a),_=1<<m;i[m]=0,c[m]=-1,n[m]=-1,a&=~_}}function Gn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-Pe(a),m=1<<c;m&i|n[c]&i&&(n[c]|=i),a&=~m}}var vt=0;function Wi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var kt,$t,gi,Ot,xi,Ri=!1,jr=[],ur=null,dr=null,fr=null,Sa=new Map,Ma=new Map,hr=[],ix="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function uh(n,i){switch(n){case"focusin":case"focusout":ur=null;break;case"dragenter":case"dragleave":dr=null;break;case"mouseover":case"mouseout":fr=null;break;case"pointerover":case"pointerout":Sa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ma.delete(i.pointerId)}}function Ea(n,i,a,c,m,_){return n===null||n.nativeEvent!==_?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:_,targetContainers:[m]},i!==null&&(i=Fa(i),i!==null&&$t(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),n)}function rx(n,i,a,c,m){switch(i){case"focusin":return ur=Ea(ur,n,i,a,c,m),!0;case"dragenter":return dr=Ea(dr,n,i,a,c,m),!0;case"mouseover":return fr=Ea(fr,n,i,a,c,m),!0;case"pointerover":var _=m.pointerId;return Sa.set(_,Ea(Sa.get(_)||null,n,i,a,c,m)),!0;case"gotpointercapture":return _=m.pointerId,Ma.set(_,Ea(Ma.get(_)||null,n,i,a,c,m)),!0}return!1}function dh(n){var i=Wr(n.target);if(i!==null){var a=Fn(i);if(a!==null){if(i=a.tag,i===13){if(i=Ms(a),i!==null){n.blockedOn=i,xi(n.priority,function(){gi(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Eo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=bc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Ue=c,a.target.dispatchEvent(c),Ue=null}else return i=Fa(a),i!==null&&$t(i),n.blockedOn=a,!1;i.shift()}return!0}function fh(n,i,a){Eo(n)&&a.delete(i)}function sx(){Ri=!1,ur!==null&&Eo(ur)&&(ur=null),dr!==null&&Eo(dr)&&(dr=null),fr!==null&&Eo(fr)&&(fr=null),Sa.forEach(fh),Ma.forEach(fh)}function wa(n,i){n.blockedOn===i&&(n.blockedOn=null,Ri||(Ri=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,sx)))}function ba(n){function i(m){return wa(m,n)}if(0<jr.length){wa(jr[0],n);for(var a=1;a<jr.length;a++){var c=jr[a];c.blockedOn===n&&(c.blockedOn=null)}}for(ur!==null&&wa(ur,n),dr!==null&&wa(dr,n),fr!==null&&wa(fr,n),Sa.forEach(i),Ma.forEach(i),a=0;a<hr.length;a++)c=hr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<hr.length&&(a=hr[0],a.blockedOn===null);)dh(a),a.blockedOn===null&&hr.shift()}var Es=A.ReactCurrentBatchConfig,wo=!0;function ax(n,i,a,c){var m=vt,_=Es.transition;Es.transition=null;try{vt=1,wc(n,i,a,c)}finally{vt=m,Es.transition=_}}function ox(n,i,a,c){var m=vt,_=Es.transition;Es.transition=null;try{vt=4,wc(n,i,a,c)}finally{vt=m,Es.transition=_}}function wc(n,i,a,c){if(wo){var m=bc(n,i,a,c);if(m===null)Hc(n,i,c,bo,a),uh(n,c);else if(rx(m,n,i,a,c))c.stopPropagation();else if(uh(n,c),i&4&&-1<ix.indexOf(n)){for(;m!==null;){var _=Fa(m);if(_!==null&&kt(_),_=bc(n,i,a,c),_===null&&Hc(n,i,c,bo,a),_===m)break;m=_}m!==null&&c.stopPropagation()}else Hc(n,i,c,null,a)}}var bo=null;function bc(n,i,a,c){if(bo=null,n=nt(c),n=Wr(n),n!==null)if(i=Fn(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ms(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return bo=n,null}function hh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ec()){case ya:return 1;case P:return 4;case ee:case fe:return 16;case oe:return 536870912;default:return 16}default:return 16}}var pr=null,Tc=null,To=null;function ph(){if(To)return To;var n,i=Tc,a=i.length,c,m="value"in pr?pr.value:pr.textContent,_=m.length;for(n=0;n<a&&i[n]===m[n];n++);var R=a-n;for(c=1;c<=R&&i[a-c]===m[_-c];c++);return To=m.slice(n,1<c?1-c:void 0)}function Ao(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Co(){return!0}function mh(){return!1}function Qn(n){function i(a,c,m,_,R){this._reactName=a,this._targetInst=m,this.type=c,this.nativeEvent=_,this.target=R,this.currentTarget=null;for(var H in n)n.hasOwnProperty(H)&&(a=n[H],this[H]=a?a(_):_[H]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Co:mh,this.isPropagationStopped=mh,this}return D(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Co)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Co)},persist:function(){},isPersistent:Co}),i}var ws={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ac=Qn(ws),Ta=D({},ws,{view:0,detail:0}),lx=Qn(Ta),Cc,Rc,Aa,Ro=D({},Ta,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Aa&&(Aa&&n.type==="mousemove"?(Cc=n.screenX-Aa.screenX,Rc=n.screenY-Aa.screenY):Rc=Cc=0,Aa=n),Cc)},movementY:function(n){return"movementY"in n?n.movementY:Rc}}),gh=Qn(Ro),cx=D({},Ro,{dataTransfer:0}),ux=Qn(cx),dx=D({},Ta,{relatedTarget:0}),Nc=Qn(dx),fx=D({},ws,{animationName:0,elapsedTime:0,pseudoElement:0}),hx=Qn(fx),px=D({},ws,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),mx=Qn(px),gx=D({},ws,{data:0}),xh=Qn(gx),xx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_x={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yx(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=_x[n])?!!i[n]:!1}function Pc(){return yx}var Sx=D({},Ta,{key:function(n){if(n.key){var i=xx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ao(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?vx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pc,charCode:function(n){return n.type==="keypress"?Ao(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ao(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Mx=Qn(Sx),Ex=D({},Ro,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vh=Qn(Ex),wx=D({},Ta,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pc}),bx=Qn(wx),Tx=D({},ws,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ax=Qn(Tx),Cx=D({},Ro,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Rx=Qn(Cx),Nx=[9,13,27,32],Lc=p&&"CompositionEvent"in window,Ca=null;p&&"documentMode"in document&&(Ca=document.documentMode);var Px=p&&"TextEvent"in window&&!Ca,_h=p&&(!Lc||Ca&&8<Ca&&11>=Ca),yh=" ",Sh=!1;function Mh(n,i){switch(n){case"keyup":return Nx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Eh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var bs=!1;function Lx(n,i){switch(n){case"compositionend":return Eh(i);case"keypress":return i.which!==32?null:(Sh=!0,yh);case"textInput":return n=i.data,n===yh&&Sh?null:n;default:return null}}function Dx(n,i){if(bs)return n==="compositionend"||!Lc&&Mh(n,i)?(n=ph(),To=Tc=pr=null,bs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return _h&&i.locale!=="ko"?null:i.data;default:return null}}var Ix={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Ix[n.type]:i==="textarea"}function bh(n,i,a,c){_e(c),i=Io(i,"onChange"),0<i.length&&(a=new Ac("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Ra=null,Na=null;function Ux(n){Gh(n,0)}function No(n){var i=Ns(n);if(it(i))return n}function kx(n,i){if(n==="change")return i}var Th=!1;if(p){var Dc;if(p){var Ic="oninput"in document;if(!Ic){var Ah=document.createElement("div");Ah.setAttribute("oninput","return;"),Ic=typeof Ah.oninput=="function"}Dc=Ic}else Dc=!1;Th=Dc&&(!document.documentMode||9<document.documentMode)}function Ch(){Ra&&(Ra.detachEvent("onpropertychange",Rh),Na=Ra=null)}function Rh(n){if(n.propertyName==="value"&&No(Na)){var i=[];bh(i,Na,n,nt(n)),Xe(Ux,i)}}function Fx(n,i,a){n==="focusin"?(Ch(),Ra=i,Na=a,Ra.attachEvent("onpropertychange",Rh)):n==="focusout"&&Ch()}function Ox(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return No(Na)}function Bx(n,i){if(n==="click")return No(i)}function zx(n,i){if(n==="input"||n==="change")return No(i)}function Vx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var vi=typeof Object.is=="function"?Object.is:Vx;function Pa(n,i){if(vi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var m=a[c];if(!d.call(i,m)||!vi(n[m],i[m]))return!1}return!0}function Nh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Ph(n,i){var a=Nh(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Nh(a)}}function Lh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Lh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Dh(){for(var n=window,i=et();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=et(n.document)}return i}function Uc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Hx(n){var i=Dh(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Lh(a.ownerDocument.documentElement,a)){if(c!==null&&Uc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var m=a.textContent.length,_=Math.min(c.start,m);c=c.end===void 0?_:Math.min(c.end,m),!n.extend&&_>c&&(m=c,c=_,_=m),m=Ph(a,_);var R=Ph(a,c);m&&R&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==R.node||n.focusOffset!==R.offset)&&(i=i.createRange(),i.setStart(m.node,m.offset),n.removeAllRanges(),_>c?(n.addRange(i),n.extend(R.node,R.offset)):(i.setEnd(R.node,R.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Gx=p&&"documentMode"in document&&11>=document.documentMode,Ts=null,kc=null,La=null,Fc=!1;function Ih(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Fc||Ts==null||Ts!==et(c)||(c=Ts,"selectionStart"in c&&Uc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),La&&Pa(La,c)||(La=c,c=Io(kc,"onSelect"),0<c.length&&(i=new Ac("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Ts)))}function Po(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var As={animationend:Po("Animation","AnimationEnd"),animationiteration:Po("Animation","AnimationIteration"),animationstart:Po("Animation","AnimationStart"),transitionend:Po("Transition","TransitionEnd")},Oc={},Uh={};p&&(Uh=document.createElement("div").style,"AnimationEvent"in window||(delete As.animationend.animation,delete As.animationiteration.animation,delete As.animationstart.animation),"TransitionEvent"in window||delete As.transitionend.transition);function Lo(n){if(Oc[n])return Oc[n];if(!As[n])return n;var i=As[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Uh)return Oc[n]=i[a];return n}var kh=Lo("animationend"),Fh=Lo("animationiteration"),Oh=Lo("animationstart"),Bh=Lo("transitionend"),zh=new Map,Vh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mr(n,i){zh.set(n,i),l(i,[n])}for(var Bc=0;Bc<Vh.length;Bc++){var zc=Vh[Bc],jx=zc.toLowerCase(),Wx=zc[0].toUpperCase()+zc.slice(1);mr(jx,"on"+Wx)}mr(kh,"onAnimationEnd"),mr(Fh,"onAnimationIteration"),mr(Oh,"onAnimationStart"),mr("dblclick","onDoubleClick"),mr("focusin","onFocus"),mr("focusout","onBlur"),mr(Bh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Da="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Xx=new Set("cancel close invalid load scroll toggle".split(" ").concat(Da));function Hh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,yo(c,i,void 0,n),n.currentTarget=null}function Gh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],m=c.event;c=c.listeners;e:{var _=void 0;if(i)for(var R=c.length-1;0<=R;R--){var H=c[R],X=H.instance,he=H.currentTarget;if(H=H.listener,X!==_&&m.isPropagationStopped())break e;Hh(m,H,he),_=X}else for(R=0;R<c.length;R++){if(H=c[R],X=H.instance,he=H.currentTarget,H=H.listener,X!==_&&m.isPropagationStopped())break e;Hh(m,H,he),_=X}}}if(zr)throw n=Vr,zr=!1,Vr=null,n}function Yt(n,i){var a=i[$c];a===void 0&&(a=i[$c]=new Set);var c=n+"__bubble";a.has(c)||(jh(i,n,2,!1),a.add(c))}function Vc(n,i,a){var c=0;i&&(c|=4),jh(a,n,c,i)}var Do="_reactListening"+Math.random().toString(36).slice(2);function Ia(n){if(!n[Do]){n[Do]=!0,r.forEach(function(a){a!=="selectionchange"&&(Xx.has(a)||Vc(a,!1,n),Vc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Do]||(i[Do]=!0,Vc("selectionchange",!1,i))}}function jh(n,i,a,c){switch(hh(i)){case 1:var m=ax;break;case 4:m=ox;break;default:m=wc}a=m.bind(null,i,a,n),m=void 0,!Ut||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),c?m!==void 0?n.addEventListener(i,a,{capture:!0,passive:m}):n.addEventListener(i,a,!0):m!==void 0?n.addEventListener(i,a,{passive:m}):n.addEventListener(i,a,!1)}function Hc(n,i,a,c,m){var _=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var R=c.tag;if(R===3||R===4){var H=c.stateNode.containerInfo;if(H===m||H.nodeType===8&&H.parentNode===m)break;if(R===4)for(R=c.return;R!==null;){var X=R.tag;if((X===3||X===4)&&(X=R.stateNode.containerInfo,X===m||X.nodeType===8&&X.parentNode===m))return;R=R.return}for(;H!==null;){if(R=Wr(H),R===null)return;if(X=R.tag,X===5||X===6){c=_=R;continue e}H=H.parentNode}}c=c.return}Xe(function(){var he=_,Te=nt(a),Ce=[];e:{var we=zh.get(n);if(we!==void 0){var He=Ac,qe=n;switch(n){case"keypress":if(Ao(a)===0)break e;case"keydown":case"keyup":He=Mx;break;case"focusin":qe="focus",He=Nc;break;case"focusout":qe="blur",He=Nc;break;case"beforeblur":case"afterblur":He=Nc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=gh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=ux;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=bx;break;case kh:case Fh:case Oh:He=hx;break;case Bh:He=Ax;break;case"scroll":He=lx;break;case"wheel":He=Rx;break;case"copy":case"cut":case"paste":He=mx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=vh}var Ke=(i&4)!==0,ln=!Ke&&n==="scroll",se=Ke?we!==null?we+"Capture":null:we;Ke=[];for(var Z=he,ue;Z!==null;){ue=Z;var Ne=ue.stateNode;if(ue.tag===5&&Ne!==null&&(ue=Ne,se!==null&&(Ne=zt(Z,se),Ne!=null&&Ke.push(Ua(Z,Ne,ue)))),ln)break;Z=Z.return}0<Ke.length&&(we=new He(we,qe,null,a,Te),Ce.push({event:we,listeners:Ke}))}}if((i&7)===0){e:{if(we=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",we&&a!==Ue&&(qe=a.relatedTarget||a.fromElement)&&(Wr(qe)||qe[Xi]))break e;if((He||we)&&(we=Te.window===Te?Te:(we=Te.ownerDocument)?we.defaultView||we.parentWindow:window,He?(qe=a.relatedTarget||a.toElement,He=he,qe=qe?Wr(qe):null,qe!==null&&(ln=Fn(qe),qe!==ln||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(He=null,qe=he),He!==qe)){if(Ke=gh,Ne="onMouseLeave",se="onMouseEnter",Z="mouse",(n==="pointerout"||n==="pointerover")&&(Ke=vh,Ne="onPointerLeave",se="onPointerEnter",Z="pointer"),ln=He==null?we:Ns(He),ue=qe==null?we:Ns(qe),we=new Ke(Ne,Z+"leave",He,a,Te),we.target=ln,we.relatedTarget=ue,Ne=null,Wr(Te)===he&&(Ke=new Ke(se,Z+"enter",qe,a,Te),Ke.target=ue,Ke.relatedTarget=ln,Ne=Ke),ln=Ne,He&&qe)t:{for(Ke=He,se=qe,Z=0,ue=Ke;ue;ue=Cs(ue))Z++;for(ue=0,Ne=se;Ne;Ne=Cs(Ne))ue++;for(;0<Z-ue;)Ke=Cs(Ke),Z--;for(;0<ue-Z;)se=Cs(se),ue--;for(;Z--;){if(Ke===se||se!==null&&Ke===se.alternate)break t;Ke=Cs(Ke),se=Cs(se)}Ke=null}else Ke=null;He!==null&&Wh(Ce,we,He,Ke,!1),qe!==null&&ln!==null&&Wh(Ce,ln,qe,Ke,!0)}}e:{if(we=he?Ns(he):window,He=we.nodeName&&we.nodeName.toLowerCase(),He==="select"||He==="input"&&we.type==="file")var Je=kx;else if(wh(we))if(Th)Je=zx;else{Je=Ox;var st=Fx}else(He=we.nodeName)&&He.toLowerCase()==="input"&&(we.type==="checkbox"||we.type==="radio")&&(Je=Bx);if(Je&&(Je=Je(n,he))){bh(Ce,Je,a,Te);break e}st&&st(n,we,he),n==="focusout"&&(st=we._wrapperState)&&st.controlled&&we.type==="number"&&It(we,"number",we.value)}switch(st=he?Ns(he):window,n){case"focusin":(wh(st)||st.contentEditable==="true")&&(Ts=st,kc=he,La=null);break;case"focusout":La=kc=Ts=null;break;case"mousedown":Fc=!0;break;case"contextmenu":case"mouseup":case"dragend":Fc=!1,Ih(Ce,a,Te);break;case"selectionchange":if(Gx)break;case"keydown":case"keyup":Ih(Ce,a,Te)}var at;if(Lc)e:{switch(n){case"compositionstart":var dt="onCompositionStart";break e;case"compositionend":dt="onCompositionEnd";break e;case"compositionupdate":dt="onCompositionUpdate";break e}dt=void 0}else bs?Mh(n,a)&&(dt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(dt="onCompositionStart");dt&&(_h&&a.locale!=="ko"&&(bs||dt!=="onCompositionStart"?dt==="onCompositionEnd"&&bs&&(at=ph()):(pr=Te,Tc="value"in pr?pr.value:pr.textContent,bs=!0)),st=Io(he,dt),0<st.length&&(dt=new xh(dt,n,null,a,Te),Ce.push({event:dt,listeners:st}),at?dt.data=at:(at=Eh(a),at!==null&&(dt.data=at)))),(at=Px?Lx(n,a):Dx(n,a))&&(he=Io(he,"onBeforeInput"),0<he.length&&(Te=new xh("onBeforeInput","beforeinput",null,a,Te),Ce.push({event:Te,listeners:he}),Te.data=at))}Gh(Ce,i)})}function Ua(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Io(n,i){for(var a=i+"Capture",c=[];n!==null;){var m=n,_=m.stateNode;m.tag===5&&_!==null&&(m=_,_=zt(n,a),_!=null&&c.unshift(Ua(n,_,m)),_=zt(n,i),_!=null&&c.push(Ua(n,_,m))),n=n.return}return c}function Cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Wh(n,i,a,c,m){for(var _=i._reactName,R=[];a!==null&&a!==c;){var H=a,X=H.alternate,he=H.stateNode;if(X!==null&&X===c)break;H.tag===5&&he!==null&&(H=he,m?(X=zt(a,_),X!=null&&R.unshift(Ua(a,X,H))):m||(X=zt(a,_),X!=null&&R.push(Ua(a,X,H)))),a=a.return}R.length!==0&&n.push({event:i,listeners:R})}var qx=/\r\n?/g,$x=/\u0000|\uFFFD/g;function Xh(n){return(typeof n=="string"?n:""+n).replace(qx,`
`).replace($x,"")}function Uo(n,i,a){if(i=Xh(i),Xh(n)!==i&&a)throw Error(t(425))}function ko(){}var Gc=null,jc=null;function Wc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Xc=typeof setTimeout=="function"?setTimeout:void 0,Yx=typeof clearTimeout=="function"?clearTimeout:void 0,qh=typeof Promise=="function"?Promise:void 0,Kx=typeof queueMicrotask=="function"?queueMicrotask:typeof qh<"u"?function(n){return qh.resolve(null).then(n).catch(Zx)}:Xc;function Zx(n){setTimeout(function(){throw n})}function qc(n,i){var a=i,c=0;do{var m=a.nextSibling;if(n.removeChild(a),m&&m.nodeType===8)if(a=m.data,a==="/$"){if(c===0){n.removeChild(m),ba(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=m}while(a);ba(i)}function gr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function $h(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Rs=Math.random().toString(36).slice(2),Ni="__reactFiber$"+Rs,ka="__reactProps$"+Rs,Xi="__reactContainer$"+Rs,$c="__reactEvents$"+Rs,Qx="__reactListeners$"+Rs,Jx="__reactHandles$"+Rs;function Wr(n){var i=n[Ni];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Xi]||a[Ni]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=$h(n);n!==null;){if(a=n[Ni])return a;n=$h(n)}return i}n=a,a=n.parentNode}return null}function Fa(n){return n=n[Ni]||n[Xi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ns(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Fo(n){return n[ka]||null}var Yc=[],Ps=-1;function xr(n){return{current:n}}function Kt(n){0>Ps||(n.current=Yc[Ps],Yc[Ps]=null,Ps--)}function qt(n,i){Ps++,Yc[Ps]=n.current,n.current=i}var vr={},Cn=xr(vr),jn=xr(!1),Xr=vr;function Ls(n,i){var a=n.type.contextTypes;if(!a)return vr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var m={},_;for(_ in a)m[_]=i[_];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=m),m}function Wn(n){return n=n.childContextTypes,n!=null}function Oo(){Kt(jn),Kt(Cn)}function Yh(n,i,a){if(Cn.current!==vr)throw Error(t(168));qt(Cn,i),qt(jn,a)}function Kh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var m in c)if(!(m in i))throw Error(t(108,le(n)||"Unknown",m));return D({},a,c)}function Bo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||vr,Xr=Cn.current,qt(Cn,n),qt(jn,jn.current),!0}function Zh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Kh(n,i,Xr),c.__reactInternalMemoizedMergedChildContext=n,Kt(jn),Kt(Cn),qt(Cn,n)):Kt(jn),qt(jn,a)}var qi=null,zo=!1,Kc=!1;function Qh(n){qi===null?qi=[n]:qi.push(n)}function ev(n){zo=!0,Qh(n)}function _r(){if(!Kc&&qi!==null){Kc=!0;var n=0,i=vt;try{var a=qi;for(vt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}qi=null,zo=!1}catch(m){throw qi!==null&&(qi=qi.slice(n+1)),Gr(ya,_r),m}finally{vt=i,Kc=!1}}return null}var Ds=[],Is=0,Vo=null,Ho=0,oi=[],li=0,qr=null,$i=1,Yi="";function $r(n,i){Ds[Is++]=Ho,Ds[Is++]=Vo,Vo=n,Ho=i}function Jh(n,i,a){oi[li++]=$i,oi[li++]=Yi,oi[li++]=qr,qr=n;var c=$i;n=Yi;var m=32-Pe(c)-1;c&=~(1<<m),a+=1;var _=32-Pe(i)+m;if(30<_){var R=m-m%5;_=(c&(1<<R)-1).toString(32),c>>=R,m-=R,$i=1<<32-Pe(i)+m|a<<m|c,Yi=_+n}else $i=1<<_|a<<m|c,Yi=n}function Zc(n){n.return!==null&&($r(n,1),Jh(n,1,0))}function Qc(n){for(;n===Vo;)Vo=Ds[--Is],Ds[Is]=null,Ho=Ds[--Is],Ds[Is]=null;for(;n===qr;)qr=oi[--li],oi[li]=null,Yi=oi[--li],oi[li]=null,$i=oi[--li],oi[li]=null}var Jn=null,ei=null,Qt=!1,_i=null;function ep(n,i){var a=fi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function tp(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Jn=n,ei=gr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Jn=n,ei=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=qr!==null?{id:$i,overflow:Yi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=fi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Jn=n,ei=null,!0):!1;default:return!1}}function Jc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function eu(n){if(Qt){var i=ei;if(i){var a=i;if(!tp(n,i)){if(Jc(n))throw Error(t(418));i=gr(a.nextSibling);var c=Jn;i&&tp(n,i)?ep(c,a):(n.flags=n.flags&-4097|2,Qt=!1,Jn=n)}}else{if(Jc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Qt=!1,Jn=n}}}function np(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Jn=n}function Go(n){if(n!==Jn)return!1;if(!Qt)return np(n),Qt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Wc(n.type,n.memoizedProps)),i&&(i=ei)){if(Jc(n))throw ip(),Error(t(418));for(;i;)ep(n,i),i=gr(i.nextSibling)}if(np(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){ei=gr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}ei=null}}else ei=Jn?gr(n.stateNode.nextSibling):null;return!0}function ip(){for(var n=ei;n;)n=gr(n.nextSibling)}function Us(){ei=Jn=null,Qt=!1}function tu(n){_i===null?_i=[n]:_i.push(n)}var tv=A.ReactCurrentBatchConfig;function Oa(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var m=c,_=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===_?i.ref:(i=function(R){var H=m.refs;R===null?delete H[_]:H[_]=R},i._stringRef=_,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function jo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function rp(n){var i=n._init;return i(n._payload)}function sp(n){function i(se,Z){if(n){var ue=se.deletions;ue===null?(se.deletions=[Z],se.flags|=16):ue.push(Z)}}function a(se,Z){if(!n)return null;for(;Z!==null;)i(se,Z),Z=Z.sibling;return null}function c(se,Z){for(se=new Map;Z!==null;)Z.key!==null?se.set(Z.key,Z):se.set(Z.index,Z),Z=Z.sibling;return se}function m(se,Z){return se=Ar(se,Z),se.index=0,se.sibling=null,se}function _(se,Z,ue){return se.index=ue,n?(ue=se.alternate,ue!==null?(ue=ue.index,ue<Z?(se.flags|=2,Z):ue):(se.flags|=2,Z)):(se.flags|=1048576,Z)}function R(se){return n&&se.alternate===null&&(se.flags|=2),se}function H(se,Z,ue,Ne){return Z===null||Z.tag!==6?(Z=Xu(ue,se.mode,Ne),Z.return=se,Z):(Z=m(Z,ue),Z.return=se,Z)}function X(se,Z,ue,Ne){var Je=ue.type;return Je===O?Te(se,Z,ue.props.children,Ne,ue.key):Z!==null&&(Z.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===Y&&rp(Je)===Z.type)?(Ne=m(Z,ue.props),Ne.ref=Oa(se,Z,ue),Ne.return=se,Ne):(Ne=pl(ue.type,ue.key,ue.props,null,se.mode,Ne),Ne.ref=Oa(se,Z,ue),Ne.return=se,Ne)}function he(se,Z,ue,Ne){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==ue.containerInfo||Z.stateNode.implementation!==ue.implementation?(Z=qu(ue,se.mode,Ne),Z.return=se,Z):(Z=m(Z,ue.children||[]),Z.return=se,Z)}function Te(se,Z,ue,Ne,Je){return Z===null||Z.tag!==7?(Z=ns(ue,se.mode,Ne,Je),Z.return=se,Z):(Z=m(Z,ue),Z.return=se,Z)}function Ce(se,Z,ue){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return Z=Xu(""+Z,se.mode,ue),Z.return=se,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case k:return ue=pl(Z.type,Z.key,Z.props,null,se.mode,ue),ue.ref=Oa(se,null,Z),ue.return=se,ue;case U:return Z=qu(Z,se.mode,ue),Z.return=se,Z;case Y:var Ne=Z._init;return Ce(se,Ne(Z._payload),ue)}if(Tt(Z)||re(Z))return Z=ns(Z,se.mode,ue,null),Z.return=se,Z;jo(se,Z)}return null}function we(se,Z,ue,Ne){var Je=Z!==null?Z.key:null;if(typeof ue=="string"&&ue!==""||typeof ue=="number")return Je!==null?null:H(se,Z,""+ue,Ne);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case k:return ue.key===Je?X(se,Z,ue,Ne):null;case U:return ue.key===Je?he(se,Z,ue,Ne):null;case Y:return Je=ue._init,we(se,Z,Je(ue._payload),Ne)}if(Tt(ue)||re(ue))return Je!==null?null:Te(se,Z,ue,Ne,null);jo(se,ue)}return null}function He(se,Z,ue,Ne,Je){if(typeof Ne=="string"&&Ne!==""||typeof Ne=="number")return se=se.get(ue)||null,H(Z,se,""+Ne,Je);if(typeof Ne=="object"&&Ne!==null){switch(Ne.$$typeof){case k:return se=se.get(Ne.key===null?ue:Ne.key)||null,X(Z,se,Ne,Je);case U:return se=se.get(Ne.key===null?ue:Ne.key)||null,he(Z,se,Ne,Je);case Y:var st=Ne._init;return He(se,Z,ue,st(Ne._payload),Je)}if(Tt(Ne)||re(Ne))return se=se.get(ue)||null,Te(Z,se,Ne,Je,null);jo(Z,Ne)}return null}function qe(se,Z,ue,Ne){for(var Je=null,st=null,at=Z,dt=Z=0,Sn=null;at!==null&&dt<ue.length;dt++){at.index>dt?(Sn=at,at=null):Sn=at.sibling;var Lt=we(se,at,ue[dt],Ne);if(Lt===null){at===null&&(at=Sn);break}n&&at&&Lt.alternate===null&&i(se,at),Z=_(Lt,Z,dt),st===null?Je=Lt:st.sibling=Lt,st=Lt,at=Sn}if(dt===ue.length)return a(se,at),Qt&&$r(se,dt),Je;if(at===null){for(;dt<ue.length;dt++)at=Ce(se,ue[dt],Ne),at!==null&&(Z=_(at,Z,dt),st===null?Je=at:st.sibling=at,st=at);return Qt&&$r(se,dt),Je}for(at=c(se,at);dt<ue.length;dt++)Sn=He(at,se,dt,ue[dt],Ne),Sn!==null&&(n&&Sn.alternate!==null&&at.delete(Sn.key===null?dt:Sn.key),Z=_(Sn,Z,dt),st===null?Je=Sn:st.sibling=Sn,st=Sn);return n&&at.forEach(function(Cr){return i(se,Cr)}),Qt&&$r(se,dt),Je}function Ke(se,Z,ue,Ne){var Je=re(ue);if(typeof Je!="function")throw Error(t(150));if(ue=Je.call(ue),ue==null)throw Error(t(151));for(var st=Je=null,at=Z,dt=Z=0,Sn=null,Lt=ue.next();at!==null&&!Lt.done;dt++,Lt=ue.next()){at.index>dt?(Sn=at,at=null):Sn=at.sibling;var Cr=we(se,at,Lt.value,Ne);if(Cr===null){at===null&&(at=Sn);break}n&&at&&Cr.alternate===null&&i(se,at),Z=_(Cr,Z,dt),st===null?Je=Cr:st.sibling=Cr,st=Cr,at=Sn}if(Lt.done)return a(se,at),Qt&&$r(se,dt),Je;if(at===null){for(;!Lt.done;dt++,Lt=ue.next())Lt=Ce(se,Lt.value,Ne),Lt!==null&&(Z=_(Lt,Z,dt),st===null?Je=Lt:st.sibling=Lt,st=Lt);return Qt&&$r(se,dt),Je}for(at=c(se,at);!Lt.done;dt++,Lt=ue.next())Lt=He(at,se,dt,Lt.value,Ne),Lt!==null&&(n&&Lt.alternate!==null&&at.delete(Lt.key===null?dt:Lt.key),Z=_(Lt,Z,dt),st===null?Je=Lt:st.sibling=Lt,st=Lt);return n&&at.forEach(function(Iv){return i(se,Iv)}),Qt&&$r(se,dt),Je}function ln(se,Z,ue,Ne){if(typeof ue=="object"&&ue!==null&&ue.type===O&&ue.key===null&&(ue=ue.props.children),typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case k:e:{for(var Je=ue.key,st=Z;st!==null;){if(st.key===Je){if(Je=ue.type,Je===O){if(st.tag===7){a(se,st.sibling),Z=m(st,ue.props.children),Z.return=se,se=Z;break e}}else if(st.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===Y&&rp(Je)===st.type){a(se,st.sibling),Z=m(st,ue.props),Z.ref=Oa(se,st,ue),Z.return=se,se=Z;break e}a(se,st);break}else i(se,st);st=st.sibling}ue.type===O?(Z=ns(ue.props.children,se.mode,Ne,ue.key),Z.return=se,se=Z):(Ne=pl(ue.type,ue.key,ue.props,null,se.mode,Ne),Ne.ref=Oa(se,Z,ue),Ne.return=se,se=Ne)}return R(se);case U:e:{for(st=ue.key;Z!==null;){if(Z.key===st)if(Z.tag===4&&Z.stateNode.containerInfo===ue.containerInfo&&Z.stateNode.implementation===ue.implementation){a(se,Z.sibling),Z=m(Z,ue.children||[]),Z.return=se,se=Z;break e}else{a(se,Z);break}else i(se,Z);Z=Z.sibling}Z=qu(ue,se.mode,Ne),Z.return=se,se=Z}return R(se);case Y:return st=ue._init,ln(se,Z,st(ue._payload),Ne)}if(Tt(ue))return qe(se,Z,ue,Ne);if(re(ue))return Ke(se,Z,ue,Ne);jo(se,ue)}return typeof ue=="string"&&ue!==""||typeof ue=="number"?(ue=""+ue,Z!==null&&Z.tag===6?(a(se,Z.sibling),Z=m(Z,ue),Z.return=se,se=Z):(a(se,Z),Z=Xu(ue,se.mode,Ne),Z.return=se,se=Z),R(se)):a(se,Z)}return ln}var ks=sp(!0),ap=sp(!1),Wo=xr(null),Xo=null,Fs=null,nu=null;function iu(){nu=Fs=Xo=null}function ru(n){var i=Wo.current;Kt(Wo),n._currentValue=i}function su(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Os(n,i){Xo=n,nu=Fs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Xn=!0),n.firstContext=null)}function ci(n){var i=n._currentValue;if(nu!==n)if(n={context:n,memoizedValue:i,next:null},Fs===null){if(Xo===null)throw Error(t(308));Fs=n,Xo.dependencies={lanes:0,firstContext:n}}else Fs=Fs.next=n;return i}var Yr=null;function au(n){Yr===null?Yr=[n]:Yr.push(n)}function op(n,i,a,c){var m=i.interleaved;return m===null?(a.next=a,au(i)):(a.next=m.next,m.next=a),i.interleaved=a,Ki(n,c)}function Ki(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var yr=!1;function ou(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Zi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Sr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Rt&2)!==0){var m=c.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),c.pending=i,Ki(n,a)}return m=c.interleaved,m===null?(i.next=i,au(c)):(i.next=m.next,m.next=i),c.interleaved=i,Ki(n,a)}function qo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Gn(n,a)}}function cp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var m=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var R={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?m=_=R:_=_.next=R,a=a.next}while(a!==null);_===null?m=_=i:_=_.next=i}else m=_=i;a={baseState:c.baseState,firstBaseUpdate:m,lastBaseUpdate:_,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function $o(n,i,a,c){var m=n.updateQueue;yr=!1;var _=m.firstBaseUpdate,R=m.lastBaseUpdate,H=m.shared.pending;if(H!==null){m.shared.pending=null;var X=H,he=X.next;X.next=null,R===null?_=he:R.next=he,R=X;var Te=n.alternate;Te!==null&&(Te=Te.updateQueue,H=Te.lastBaseUpdate,H!==R&&(H===null?Te.firstBaseUpdate=he:H.next=he,Te.lastBaseUpdate=X))}if(_!==null){var Ce=m.baseState;R=0,Te=he=X=null,H=_;do{var we=H.lane,He=H.eventTime;if((c&we)===we){Te!==null&&(Te=Te.next={eventTime:He,lane:0,tag:H.tag,payload:H.payload,callback:H.callback,next:null});e:{var qe=n,Ke=H;switch(we=i,He=a,Ke.tag){case 1:if(qe=Ke.payload,typeof qe=="function"){Ce=qe.call(He,Ce,we);break e}Ce=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ke.payload,we=typeof qe=="function"?qe.call(He,Ce,we):qe,we==null)break e;Ce=D({},Ce,we);break e;case 2:yr=!0}}H.callback!==null&&H.lane!==0&&(n.flags|=64,we=m.effects,we===null?m.effects=[H]:we.push(H))}else He={eventTime:He,lane:we,tag:H.tag,payload:H.payload,callback:H.callback,next:null},Te===null?(he=Te=He,X=Ce):Te=Te.next=He,R|=we;if(H=H.next,H===null){if(H=m.shared.pending,H===null)break;we=H,H=we.next,we.next=null,m.lastBaseUpdate=we,m.shared.pending=null}}while(!0);if(Te===null&&(X=Ce),m.baseState=X,m.firstBaseUpdate=he,m.lastBaseUpdate=Te,i=m.shared.interleaved,i!==null){m=i;do R|=m.lane,m=m.next;while(m!==i)}else _===null&&(m.shared.lanes=0);Qr|=R,n.lanes=R,n.memoizedState=Ce}}function up(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],m=c.callback;if(m!==null){if(c.callback=null,c=a,typeof m!="function")throw Error(t(191,m));m.call(c)}}}var Ba={},Pi=xr(Ba),za=xr(Ba),Va=xr(Ba);function Kr(n){if(n===Ba)throw Error(t(174));return n}function lu(n,i){switch(qt(Va,i),qt(za,n),qt(Pi,Ba),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:b(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=b(i,n)}Kt(Pi),qt(Pi,i)}function Bs(){Kt(Pi),Kt(za),Kt(Va)}function dp(n){Kr(Va.current);var i=Kr(Pi.current),a=b(i,n.type);i!==a&&(qt(za,n),qt(Pi,a))}function cu(n){za.current===n&&(Kt(Pi),Kt(za))}var tn=xr(0);function Yo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var uu=[];function du(){for(var n=0;n<uu.length;n++)uu[n]._workInProgressVersionPrimary=null;uu.length=0}var Ko=A.ReactCurrentDispatcher,fu=A.ReactCurrentBatchConfig,Zr=0,nn=null,mn=null,_n=null,Zo=!1,Ha=!1,Ga=0,nv=0;function Rn(){throw Error(t(321))}function hu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!vi(n[a],i[a]))return!1;return!0}function pu(n,i,a,c,m,_){if(Zr=_,nn=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ko.current=n===null||n.memoizedState===null?av:ov,n=a(c,m),Ha){_=0;do{if(Ha=!1,Ga=0,25<=_)throw Error(t(301));_+=1,_n=mn=null,i.updateQueue=null,Ko.current=lv,n=a(c,m)}while(Ha)}if(Ko.current=el,i=mn!==null&&mn.next!==null,Zr=0,_n=mn=nn=null,Zo=!1,i)throw Error(t(300));return n}function mu(){var n=Ga!==0;return Ga=0,n}function Li(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?nn.memoizedState=_n=n:_n=_n.next=n,_n}function ui(){if(mn===null){var n=nn.alternate;n=n!==null?n.memoizedState:null}else n=mn.next;var i=_n===null?nn.memoizedState:_n.next;if(i!==null)_n=i,mn=n;else{if(n===null)throw Error(t(310));mn=n,n={memoizedState:mn.memoizedState,baseState:mn.baseState,baseQueue:mn.baseQueue,queue:mn.queue,next:null},_n===null?nn.memoizedState=_n=n:_n=_n.next=n}return _n}function ja(n,i){return typeof i=="function"?i(n):i}function gu(n){var i=ui(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=mn,m=c.baseQueue,_=a.pending;if(_!==null){if(m!==null){var R=m.next;m.next=_.next,_.next=R}c.baseQueue=m=_,a.pending=null}if(m!==null){_=m.next,c=c.baseState;var H=R=null,X=null,he=_;do{var Te=he.lane;if((Zr&Te)===Te)X!==null&&(X=X.next={lane:0,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null}),c=he.hasEagerState?he.eagerState:n(c,he.action);else{var Ce={lane:Te,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null};X===null?(H=X=Ce,R=c):X=X.next=Ce,nn.lanes|=Te,Qr|=Te}he=he.next}while(he!==null&&he!==_);X===null?R=c:X.next=H,vi(c,i.memoizedState)||(Xn=!0),i.memoizedState=c,i.baseState=R,i.baseQueue=X,a.lastRenderedState=c}if(n=a.interleaved,n!==null){m=n;do _=m.lane,nn.lanes|=_,Qr|=_,m=m.next;while(m!==n)}else m===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function xu(n){var i=ui(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,m=a.pending,_=i.memoizedState;if(m!==null){a.pending=null;var R=m=m.next;do _=n(_,R.action),R=R.next;while(R!==m);vi(_,i.memoizedState)||(Xn=!0),i.memoizedState=_,i.baseQueue===null&&(i.baseState=_),a.lastRenderedState=_}return[_,c]}function fp(){}function hp(n,i){var a=nn,c=ui(),m=i(),_=!vi(c.memoizedState,m);if(_&&(c.memoizedState=m,Xn=!0),c=c.queue,vu(gp.bind(null,a,c,n),[n]),c.getSnapshot!==i||_||_n!==null&&_n.memoizedState.tag&1){if(a.flags|=2048,Wa(9,mp.bind(null,a,c,m,i),void 0,null),yn===null)throw Error(t(349));(Zr&30)!==0||pp(a,i,m)}return m}function pp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=nn.updateQueue,i===null?(i={lastEffect:null,stores:null},nn.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function mp(n,i,a,c){i.value=a,i.getSnapshot=c,xp(i)&&vp(n)}function gp(n,i,a){return a(function(){xp(i)&&vp(n)})}function xp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!vi(n,a)}catch{return!0}}function vp(n){var i=Ki(n,1);i!==null&&Ei(i,n,1,-1)}function _p(n){var i=Li();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ja,lastRenderedState:n},i.queue=n,n=n.dispatch=sv.bind(null,nn,n),[i.memoizedState,n]}function Wa(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=nn.updateQueue,i===null?(i={lastEffect:null,stores:null},nn.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function yp(){return ui().memoizedState}function Qo(n,i,a,c){var m=Li();nn.flags|=n,m.memoizedState=Wa(1|i,a,void 0,c===void 0?null:c)}function Jo(n,i,a,c){var m=ui();c=c===void 0?null:c;var _=void 0;if(mn!==null){var R=mn.memoizedState;if(_=R.destroy,c!==null&&hu(c,R.deps)){m.memoizedState=Wa(i,a,_,c);return}}nn.flags|=n,m.memoizedState=Wa(1|i,a,_,c)}function Sp(n,i){return Qo(8390656,8,n,i)}function vu(n,i){return Jo(2048,8,n,i)}function Mp(n,i){return Jo(4,2,n,i)}function Ep(n,i){return Jo(4,4,n,i)}function wp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function bp(n,i,a){return a=a!=null?a.concat([n]):null,Jo(4,4,wp.bind(null,i,n),a)}function _u(){}function Tp(n,i){var a=ui();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&hu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Ap(n,i){var a=ui();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&hu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Cp(n,i,a){return(Zr&21)===0?(n.baseState&&(n.baseState=!1,Xn=!0),n.memoizedState=a):(vi(a,i)||(a=Ve(),nn.lanes|=a,Qr|=a,n.baseState=!0),i)}function iv(n,i){var a=vt;vt=a!==0&&4>a?a:4,n(!0);var c=fu.transition;fu.transition={};try{n(!1),i()}finally{vt=a,fu.transition=c}}function Rp(){return ui().memoizedState}function rv(n,i,a){var c=br(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Np(n))Pp(i,a);else if(a=op(n,i,a,c),a!==null){var m=Bn();Ei(a,n,c,m),Lp(a,i,c)}}function sv(n,i,a){var c=br(n),m={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Np(n))Pp(i,m);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=i.lastRenderedReducer,_!==null))try{var R=i.lastRenderedState,H=_(R,a);if(m.hasEagerState=!0,m.eagerState=H,vi(H,R)){var X=i.interleaved;X===null?(m.next=m,au(i)):(m.next=X.next,X.next=m),i.interleaved=m;return}}catch{}finally{}a=op(n,i,m,c),a!==null&&(m=Bn(),Ei(a,n,c,m),Lp(a,i,c))}}function Np(n){var i=n.alternate;return n===nn||i!==null&&i===nn}function Pp(n,i){Ha=Zo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Lp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Gn(n,a)}}var el={readContext:ci,useCallback:Rn,useContext:Rn,useEffect:Rn,useImperativeHandle:Rn,useInsertionEffect:Rn,useLayoutEffect:Rn,useMemo:Rn,useReducer:Rn,useRef:Rn,useState:Rn,useDebugValue:Rn,useDeferredValue:Rn,useTransition:Rn,useMutableSource:Rn,useSyncExternalStore:Rn,useId:Rn,unstable_isNewReconciler:!1},av={readContext:ci,useCallback:function(n,i){return Li().memoizedState=[n,i===void 0?null:i],n},useContext:ci,useEffect:Sp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Qo(4194308,4,wp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Qo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Qo(4,2,n,i)},useMemo:function(n,i){var a=Li();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Li();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=rv.bind(null,nn,n),[c.memoizedState,n]},useRef:function(n){var i=Li();return n={current:n},i.memoizedState=n},useState:_p,useDebugValue:_u,useDeferredValue:function(n){return Li().memoizedState=n},useTransition:function(){var n=_p(!1),i=n[0];return n=iv.bind(null,n[1]),Li().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=nn,m=Li();if(Qt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),yn===null)throw Error(t(349));(Zr&30)!==0||pp(c,i,a)}m.memoizedState=a;var _={value:a,getSnapshot:i};return m.queue=_,Sp(gp.bind(null,c,_,n),[n]),c.flags|=2048,Wa(9,mp.bind(null,c,_,a,i),void 0,null),a},useId:function(){var n=Li(),i=yn.identifierPrefix;if(Qt){var a=Yi,c=$i;a=(c&~(1<<32-Pe(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ga++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=nv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},ov={readContext:ci,useCallback:Tp,useContext:ci,useEffect:vu,useImperativeHandle:bp,useInsertionEffect:Mp,useLayoutEffect:Ep,useMemo:Ap,useReducer:gu,useRef:yp,useState:function(){return gu(ja)},useDebugValue:_u,useDeferredValue:function(n){var i=ui();return Cp(i,mn.memoizedState,n)},useTransition:function(){var n=gu(ja)[0],i=ui().memoizedState;return[n,i]},useMutableSource:fp,useSyncExternalStore:hp,useId:Rp,unstable_isNewReconciler:!1},lv={readContext:ci,useCallback:Tp,useContext:ci,useEffect:vu,useImperativeHandle:bp,useInsertionEffect:Mp,useLayoutEffect:Ep,useMemo:Ap,useReducer:xu,useRef:yp,useState:function(){return xu(ja)},useDebugValue:_u,useDeferredValue:function(n){var i=ui();return mn===null?i.memoizedState=n:Cp(i,mn.memoizedState,n)},useTransition:function(){var n=xu(ja)[0],i=ui().memoizedState;return[n,i]},useMutableSource:fp,useSyncExternalStore:hp,useId:Rp,unstable_isNewReconciler:!1};function yi(n,i){if(n&&n.defaultProps){i=D({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function yu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:D({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var tl={isMounted:function(n){return(n=n._reactInternals)?Fn(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Bn(),m=br(n),_=Zi(c,m);_.payload=i,a!=null&&(_.callback=a),i=Sr(n,_,m),i!==null&&(Ei(i,n,m,c),qo(i,n,m))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Bn(),m=br(n),_=Zi(c,m);_.tag=1,_.payload=i,a!=null&&(_.callback=a),i=Sr(n,_,m),i!==null&&(Ei(i,n,m,c),qo(i,n,m))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Bn(),c=br(n),m=Zi(a,c);m.tag=2,i!=null&&(m.callback=i),i=Sr(n,m,c),i!==null&&(Ei(i,n,c,a),qo(i,n,c))}};function Dp(n,i,a,c,m,_,R){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,_,R):i.prototype&&i.prototype.isPureReactComponent?!Pa(a,c)||!Pa(m,_):!0}function Ip(n,i,a){var c=!1,m=vr,_=i.contextType;return typeof _=="object"&&_!==null?_=ci(_):(m=Wn(i)?Xr:Cn.current,c=i.contextTypes,_=(c=c!=null)?Ls(n,m):vr),i=new i(a,_),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=tl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=_),i}function Up(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&tl.enqueueReplaceState(i,i.state,null)}function Su(n,i,a,c){var m=n.stateNode;m.props=a,m.state=n.memoizedState,m.refs={},ou(n);var _=i.contextType;typeof _=="object"&&_!==null?m.context=ci(_):(_=Wn(i)?Xr:Cn.current,m.context=Ls(n,_)),m.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(yu(n,i,_,a),m.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(i=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),i!==m.state&&tl.enqueueReplaceState(m,m.state,null),$o(n,a,m,c),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function zs(n,i){try{var a="",c=i;do a+=Se(c),c=c.return;while(c);var m=a}catch(_){m=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:i,stack:m,digest:null}}function Mu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Eu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var cv=typeof WeakMap=="function"?WeakMap:Map;function kp(n,i,a){a=Zi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){ll||(ll=!0,Ou=c),Eu(n,i)},a}function Fp(n,i,a){a=Zi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var m=i.value;a.payload=function(){return c(m)},a.callback=function(){Eu(n,i)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){Eu(n,i),typeof c!="function"&&(Er===null?Er=new Set([this]):Er.add(this));var R=i.stack;this.componentDidCatch(i.value,{componentStack:R!==null?R:""})}),a}function Op(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new cv;var m=new Set;c.set(i,m)}else m=c.get(i),m===void 0&&(m=new Set,c.set(i,m));m.has(a)||(m.add(a),n=Ev.bind(null,n,i,a),i.then(n,n))}function Bp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function zp(n,i,a,c,m){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Zi(-1,1),i.tag=2,Sr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var uv=A.ReactCurrentOwner,Xn=!1;function On(n,i,a,c){i.child=n===null?ap(i,null,a,c):ks(i,n.child,a,c)}function Vp(n,i,a,c,m){a=a.render;var _=i.ref;return Os(i,m),c=pu(n,i,a,c,_,m),a=mu(),n!==null&&!Xn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~m,Qi(n,i,m)):(Qt&&a&&Zc(i),i.flags|=1,On(n,i,c,m),i.child)}function Hp(n,i,a,c,m){if(n===null){var _=a.type;return typeof _=="function"&&!Wu(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=_,Gp(n,i,_,c,m)):(n=pl(a.type,null,c,i,i.mode,m),n.ref=i.ref,n.return=i,i.child=n)}if(_=n.child,(n.lanes&m)===0){var R=_.memoizedProps;if(a=a.compare,a=a!==null?a:Pa,a(R,c)&&n.ref===i.ref)return Qi(n,i,m)}return i.flags|=1,n=Ar(_,c),n.ref=i.ref,n.return=i,i.child=n}function Gp(n,i,a,c,m){if(n!==null){var _=n.memoizedProps;if(Pa(_,c)&&n.ref===i.ref)if(Xn=!1,i.pendingProps=c=_,(n.lanes&m)!==0)(n.flags&131072)!==0&&(Xn=!0);else return i.lanes=n.lanes,Qi(n,i,m)}return wu(n,i,a,c,m)}function jp(n,i,a){var c=i.pendingProps,m=c.children,_=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},qt(Hs,ti),ti|=a;else{if((a&1073741824)===0)return n=_!==null?_.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,qt(Hs,ti),ti|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=_!==null?_.baseLanes:a,qt(Hs,ti),ti|=c}else _!==null?(c=_.baseLanes|a,i.memoizedState=null):c=a,qt(Hs,ti),ti|=c;return On(n,i,m,a),i.child}function Wp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function wu(n,i,a,c,m){var _=Wn(a)?Xr:Cn.current;return _=Ls(i,_),Os(i,m),a=pu(n,i,a,c,_,m),c=mu(),n!==null&&!Xn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~m,Qi(n,i,m)):(Qt&&c&&Zc(i),i.flags|=1,On(n,i,a,m),i.child)}function Xp(n,i,a,c,m){if(Wn(a)){var _=!0;Bo(i)}else _=!1;if(Os(i,m),i.stateNode===null)il(n,i),Ip(i,a,c),Su(i,a,c,m),c=!0;else if(n===null){var R=i.stateNode,H=i.memoizedProps;R.props=H;var X=R.context,he=a.contextType;typeof he=="object"&&he!==null?he=ci(he):(he=Wn(a)?Xr:Cn.current,he=Ls(i,he));var Te=a.getDerivedStateFromProps,Ce=typeof Te=="function"||typeof R.getSnapshotBeforeUpdate=="function";Ce||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(H!==c||X!==he)&&Up(i,R,c,he),yr=!1;var we=i.memoizedState;R.state=we,$o(i,c,R,m),X=i.memoizedState,H!==c||we!==X||jn.current||yr?(typeof Te=="function"&&(yu(i,a,Te,c),X=i.memoizedState),(H=yr||Dp(i,a,H,c,we,X,he))?(Ce||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(i.flags|=4194308)):(typeof R.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=X),R.props=c,R.state=X,R.context=he,c=H):(typeof R.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{R=i.stateNode,lp(n,i),H=i.memoizedProps,he=i.type===i.elementType?H:yi(i.type,H),R.props=he,Ce=i.pendingProps,we=R.context,X=a.contextType,typeof X=="object"&&X!==null?X=ci(X):(X=Wn(a)?Xr:Cn.current,X=Ls(i,X));var He=a.getDerivedStateFromProps;(Te=typeof He=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(H!==Ce||we!==X)&&Up(i,R,c,X),yr=!1,we=i.memoizedState,R.state=we,$o(i,c,R,m);var qe=i.memoizedState;H!==Ce||we!==qe||jn.current||yr?(typeof He=="function"&&(yu(i,a,He,c),qe=i.memoizedState),(he=yr||Dp(i,a,he,c,we,qe,X)||!1)?(Te||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(c,qe,X),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(c,qe,X)),typeof R.componentDidUpdate=="function"&&(i.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof R.componentDidUpdate!="function"||H===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||H===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=qe),R.props=c,R.state=qe,R.context=X,c=he):(typeof R.componentDidUpdate!="function"||H===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||H===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),c=!1)}return bu(n,i,a,c,_,m)}function bu(n,i,a,c,m,_){Wp(n,i);var R=(i.flags&128)!==0;if(!c&&!R)return m&&Zh(i,a,!1),Qi(n,i,_);c=i.stateNode,uv.current=i;var H=R&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&R?(i.child=ks(i,n.child,null,_),i.child=ks(i,null,H,_)):On(n,i,H,_),i.memoizedState=c.state,m&&Zh(i,a,!0),i.child}function qp(n){var i=n.stateNode;i.pendingContext?Yh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Yh(n,i.context,!1),lu(n,i.containerInfo)}function $p(n,i,a,c,m){return Us(),tu(m),i.flags|=256,On(n,i,a,c),i.child}var Tu={dehydrated:null,treeContext:null,retryLane:0};function Au(n){return{baseLanes:n,cachePool:null,transitions:null}}function Yp(n,i,a){var c=i.pendingProps,m=tn.current,_=!1,R=(i.flags&128)!==0,H;if((H=R)||(H=n!==null&&n.memoizedState===null?!1:(m&2)!==0),H?(_=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),qt(tn,m&1),n===null)return eu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(R=c.children,n=c.fallback,_?(c=i.mode,_=i.child,R={mode:"hidden",children:R},(c&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=R):_=ml(R,c,0,null),n=ns(n,c,a,null),_.return=i,n.return=i,_.sibling=n,i.child=_,i.child.memoizedState=Au(a),i.memoizedState=Tu,n):Cu(i,R));if(m=n.memoizedState,m!==null&&(H=m.dehydrated,H!==null))return dv(n,i,R,c,H,m,a);if(_){_=c.fallback,R=i.mode,m=n.child,H=m.sibling;var X={mode:"hidden",children:c.children};return(R&1)===0&&i.child!==m?(c=i.child,c.childLanes=0,c.pendingProps=X,i.deletions=null):(c=Ar(m,X),c.subtreeFlags=m.subtreeFlags&14680064),H!==null?_=Ar(H,_):(_=ns(_,R,a,null),_.flags|=2),_.return=i,c.return=i,c.sibling=_,i.child=c,c=_,_=i.child,R=n.child.memoizedState,R=R===null?Au(a):{baseLanes:R.baseLanes|a,cachePool:null,transitions:R.transitions},_.memoizedState=R,_.childLanes=n.childLanes&~a,i.memoizedState=Tu,c}return _=n.child,n=_.sibling,c=Ar(_,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Cu(n,i){return i=ml({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function nl(n,i,a,c){return c!==null&&tu(c),ks(i,n.child,null,a),n=Cu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function dv(n,i,a,c,m,_,R){if(a)return i.flags&256?(i.flags&=-257,c=Mu(Error(t(422))),nl(n,i,R,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(_=c.fallback,m=i.mode,c=ml({mode:"visible",children:c.children},m,0,null),_=ns(_,m,R,null),_.flags|=2,c.return=i,_.return=i,c.sibling=_,i.child=c,(i.mode&1)!==0&&ks(i,n.child,null,R),i.child.memoizedState=Au(R),i.memoizedState=Tu,_);if((i.mode&1)===0)return nl(n,i,R,null);if(m.data==="$!"){if(c=m.nextSibling&&m.nextSibling.dataset,c)var H=c.dgst;return c=H,_=Error(t(419)),c=Mu(_,c,void 0),nl(n,i,R,c)}if(H=(R&n.childLanes)!==0,Xn||H){if(c=yn,c!==null){switch(R&-R){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(c.suspendedLanes|R))!==0?0:m,m!==0&&m!==_.retryLane&&(_.retryLane=m,Ki(n,m),Ei(c,n,m,-1))}return ju(),c=Mu(Error(t(421))),nl(n,i,R,c)}return m.data==="$?"?(i.flags|=128,i.child=n.child,i=wv.bind(null,n),m._reactRetry=i,null):(n=_.treeContext,ei=gr(m.nextSibling),Jn=i,Qt=!0,_i=null,n!==null&&(oi[li++]=$i,oi[li++]=Yi,oi[li++]=qr,$i=n.id,Yi=n.overflow,qr=i),i=Cu(i,c.children),i.flags|=4096,i)}function Kp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),su(n.return,i,a)}function Ru(n,i,a,c,m){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:m}:(_.isBackwards=i,_.rendering=null,_.renderingStartTime=0,_.last=c,_.tail=a,_.tailMode=m)}function Zp(n,i,a){var c=i.pendingProps,m=c.revealOrder,_=c.tail;if(On(n,i,c.children,a),c=tn.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Kp(n,a,i);else if(n.tag===19)Kp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(qt(tn,c),(i.mode&1)===0)i.memoizedState=null;else switch(m){case"forwards":for(a=i.child,m=null;a!==null;)n=a.alternate,n!==null&&Yo(n)===null&&(m=a),a=a.sibling;a=m,a===null?(m=i.child,i.child=null):(m=a.sibling,a.sibling=null),Ru(i,!1,m,a,_);break;case"backwards":for(a=null,m=i.child,i.child=null;m!==null;){if(n=m.alternate,n!==null&&Yo(n)===null){i.child=m;break}n=m.sibling,m.sibling=a,a=m,m=n}Ru(i,!0,a,null,_);break;case"together":Ru(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function il(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Qi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Qr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Ar(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Ar(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function fv(n,i,a){switch(i.tag){case 3:qp(i),Us();break;case 5:dp(i);break;case 1:Wn(i.type)&&Bo(i);break;case 4:lu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,m=i.memoizedProps.value;qt(Wo,c._currentValue),c._currentValue=m;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(qt(tn,tn.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Yp(n,i,a):(qt(tn,tn.current&1),n=Qi(n,i,a),n!==null?n.sibling:null);qt(tn,tn.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Zp(n,i,a);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),qt(tn,tn.current),c)break;return null;case 22:case 23:return i.lanes=0,jp(n,i,a)}return Qi(n,i,a)}var Qp,Nu,Jp,em;Qp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Nu=function(){},Jp=function(n,i,a,c){var m=n.memoizedProps;if(m!==c){n=i.stateNode,Kr(Pi.current);var _=null;switch(a){case"input":m=We(n,m),c=We(n,c),_=[];break;case"select":m=D({},m,{value:void 0}),c=D({},c,{value:void 0}),_=[];break;case"textarea":m=Wt(n,m),c=Wt(n,c),_=[];break;default:typeof m.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=ko)}Ze(a,c);var R;a=null;for(he in m)if(!c.hasOwnProperty(he)&&m.hasOwnProperty(he)&&m[he]!=null)if(he==="style"){var H=m[he];for(R in H)H.hasOwnProperty(R)&&(a||(a={}),a[R]="")}else he!=="dangerouslySetInnerHTML"&&he!=="children"&&he!=="suppressContentEditableWarning"&&he!=="suppressHydrationWarning"&&he!=="autoFocus"&&(o.hasOwnProperty(he)?_||(_=[]):(_=_||[]).push(he,null));for(he in c){var X=c[he];if(H=m!=null?m[he]:void 0,c.hasOwnProperty(he)&&X!==H&&(X!=null||H!=null))if(he==="style")if(H){for(R in H)!H.hasOwnProperty(R)||X&&X.hasOwnProperty(R)||(a||(a={}),a[R]="");for(R in X)X.hasOwnProperty(R)&&H[R]!==X[R]&&(a||(a={}),a[R]=X[R])}else a||(_||(_=[]),_.push(he,a)),a=X;else he==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,H=H?H.__html:void 0,X!=null&&H!==X&&(_=_||[]).push(he,X)):he==="children"?typeof X!="string"&&typeof X!="number"||(_=_||[]).push(he,""+X):he!=="suppressContentEditableWarning"&&he!=="suppressHydrationWarning"&&(o.hasOwnProperty(he)?(X!=null&&he==="onScroll"&&Yt("scroll",n),_||H===X||(_=[])):(_=_||[]).push(he,X))}a&&(_=_||[]).push("style",a);var he=_;(i.updateQueue=he)&&(i.flags|=4)}},em=function(n,i,a,c){a!==c&&(i.flags|=4)};function Xa(n,i){if(!Qt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Nn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var m=n.child;m!==null;)a|=m.lanes|m.childLanes,c|=m.subtreeFlags&14680064,c|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)a|=m.lanes|m.childLanes,c|=m.subtreeFlags,c|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function hv(n,i,a){var c=i.pendingProps;switch(Qc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Nn(i),null;case 1:return Wn(i.type)&&Oo(),Nn(i),null;case 3:return c=i.stateNode,Bs(),Kt(jn),Kt(Cn),du(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Go(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,_i!==null&&(Vu(_i),_i=null))),Nu(n,i),Nn(i),null;case 5:cu(i);var m=Kr(Va.current);if(a=i.type,n!==null&&i.stateNode!=null)Jp(n,i,a,c,m),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Nn(i),null}if(n=Kr(Pi.current),Go(i)){c=i.stateNode,a=i.type;var _=i.memoizedProps;switch(c[Ni]=i,c[ka]=_,n=(i.mode&1)!==0,a){case"dialog":Yt("cancel",c),Yt("close",c);break;case"iframe":case"object":case"embed":Yt("load",c);break;case"video":case"audio":for(m=0;m<Da.length;m++)Yt(Da[m],c);break;case"source":Yt("error",c);break;case"img":case"image":case"link":Yt("error",c),Yt("load",c);break;case"details":Yt("toggle",c);break;case"input":lt(c,_),Yt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!_.multiple},Yt("invalid",c);break;case"textarea":Q(c,_),Yt("invalid",c)}Ze(a,_),m=null;for(var R in _)if(_.hasOwnProperty(R)){var H=_[R];R==="children"?typeof H=="string"?c.textContent!==H&&(_.suppressHydrationWarning!==!0&&Uo(c.textContent,H,n),m=["children",H]):typeof H=="number"&&c.textContent!==""+H&&(_.suppressHydrationWarning!==!0&&Uo(c.textContent,H,n),m=["children",""+H]):o.hasOwnProperty(R)&&H!=null&&R==="onScroll"&&Yt("scroll",c)}switch(a){case"input":Ae(c),Pt(c,_,!0);break;case"textarea":Ae(c),At(c);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(c.onclick=ko)}c=m,i.updateQueue=c,c!==null&&(i.flags|=4)}else{R=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=F(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=R.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=R.createElement(a,{is:c.is}):(n=R.createElement(a),a==="select"&&(R=n,c.multiple?R.multiple=!0:c.size&&(R.size=c.size))):n=R.createElementNS(n,a),n[Ni]=i,n[ka]=c,Qp(n,i,!1,!1),i.stateNode=n;e:{switch(R=Oe(a,c),a){case"dialog":Yt("cancel",n),Yt("close",n),m=c;break;case"iframe":case"object":case"embed":Yt("load",n),m=c;break;case"video":case"audio":for(m=0;m<Da.length;m++)Yt(Da[m],n);m=c;break;case"source":Yt("error",n),m=c;break;case"img":case"image":case"link":Yt("error",n),Yt("load",n),m=c;break;case"details":Yt("toggle",n),m=c;break;case"input":lt(n,c),m=We(n,c),Yt("invalid",n);break;case"option":m=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},m=D({},c,{value:void 0}),Yt("invalid",n);break;case"textarea":Q(n,c),m=Wt(n,c),Yt("invalid",n);break;default:m=c}Ze(a,m),H=m;for(_ in H)if(H.hasOwnProperty(_)){var X=H[_];_==="style"?ye(n,X):_==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,X!=null&&ce(n,X)):_==="children"?typeof X=="string"?(a!=="textarea"||X!=="")&&pe(n,X):typeof X=="number"&&pe(n,""+X):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?X!=null&&_==="onScroll"&&Yt("scroll",n):X!=null&&L(n,_,X,R))}switch(a){case"input":Ae(n),Pt(n,c,!1);break;case"textarea":Ae(n),At(n);break;case"option":c.value!=null&&n.setAttribute("value",""+q(c.value));break;case"select":n.multiple=!!c.multiple,_=c.value,_!=null?Dt(n,!!c.multiple,_,!1):c.defaultValue!=null&&Dt(n,!!c.multiple,c.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=ko)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Nn(i),null;case 6:if(n&&i.stateNode!=null)em(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Kr(Va.current),Kr(Pi.current),Go(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ni]=i,(_=c.nodeValue!==a)&&(n=Jn,n!==null))switch(n.tag){case 3:Uo(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Uo(c.nodeValue,a,(n.mode&1)!==0)}_&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ni]=i,i.stateNode=c}return Nn(i),null;case 13:if(Kt(tn),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Qt&&ei!==null&&(i.mode&1)!==0&&(i.flags&128)===0)ip(),Us(),i.flags|=98560,_=!1;else if(_=Go(i),c!==null&&c.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=i.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Ni]=i}else Us(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Nn(i),_=!1}else _i!==null&&(Vu(_i),_i=null),_=!0;if(!_)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(tn.current&1)!==0?gn===0&&(gn=3):ju())),i.updateQueue!==null&&(i.flags|=4),Nn(i),null);case 4:return Bs(),Nu(n,i),n===null&&Ia(i.stateNode.containerInfo),Nn(i),null;case 10:return ru(i.type._context),Nn(i),null;case 17:return Wn(i.type)&&Oo(),Nn(i),null;case 19:if(Kt(tn),_=i.memoizedState,_===null)return Nn(i),null;if(c=(i.flags&128)!==0,R=_.rendering,R===null)if(c)Xa(_,!1);else{if(gn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(R=Yo(n),R!==null){for(i.flags|=128,Xa(_,!1),c=R.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)_=a,n=c,_.flags&=14680066,R=_.alternate,R===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=R.childLanes,_.lanes=R.lanes,_.child=R.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=R.memoizedProps,_.memoizedState=R.memoizedState,_.updateQueue=R.updateQueue,_.type=R.type,n=R.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return qt(tn,tn.current&1|2),i.child}n=n.sibling}_.tail!==null&&en()>Gs&&(i.flags|=128,c=!0,Xa(_,!1),i.lanes=4194304)}else{if(!c)if(n=Yo(R),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Xa(_,!0),_.tail===null&&_.tailMode==="hidden"&&!R.alternate&&!Qt)return Nn(i),null}else 2*en()-_.renderingStartTime>Gs&&a!==1073741824&&(i.flags|=128,c=!0,Xa(_,!1),i.lanes=4194304);_.isBackwards?(R.sibling=i.child,i.child=R):(a=_.last,a!==null?a.sibling=R:i.child=R,_.last=R)}return _.tail!==null?(i=_.tail,_.rendering=i,_.tail=i.sibling,_.renderingStartTime=en(),i.sibling=null,a=tn.current,qt(tn,c?a&1|2:a&1),i):(Nn(i),null);case 22:case 23:return Gu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(ti&1073741824)!==0&&(Nn(i),i.subtreeFlags&6&&(i.flags|=8192)):Nn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function pv(n,i){switch(Qc(i),i.tag){case 1:return Wn(i.type)&&Oo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Bs(),Kt(jn),Kt(Cn),du(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return cu(i),null;case 13:if(Kt(tn),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Us()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Kt(tn),null;case 4:return Bs(),null;case 10:return ru(i.type._context),null;case 22:case 23:return Gu(),null;case 24:return null;default:return null}}var rl=!1,Pn=!1,mv=typeof WeakSet=="function"?WeakSet:Set,je=null;function Vs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){an(n,i,c)}else a.current=null}function Pu(n,i,a){try{a()}catch(c){an(n,i,c)}}var tm=!1;function gv(n,i){if(Gc=wo,n=Dh(),Uc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var m=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var R=0,H=-1,X=-1,he=0,Te=0,Ce=n,we=null;t:for(;;){for(var He;Ce!==a||m!==0&&Ce.nodeType!==3||(H=R+m),Ce!==_||c!==0&&Ce.nodeType!==3||(X=R+c),Ce.nodeType===3&&(R+=Ce.nodeValue.length),(He=Ce.firstChild)!==null;)we=Ce,Ce=He;for(;;){if(Ce===n)break t;if(we===a&&++he===m&&(H=R),we===_&&++Te===c&&(X=R),(He=Ce.nextSibling)!==null)break;Ce=we,we=Ce.parentNode}Ce=He}a=H===-1||X===-1?null:{start:H,end:X}}else a=null}a=a||{start:0,end:0}}else a=null;for(jc={focusedElem:n,selectionRange:a},wo=!1,je=i;je!==null;)if(i=je,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,je=n;else for(;je!==null;){i=je;try{var qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ke=qe.memoizedProps,ln=qe.memoizedState,se=i.stateNode,Z=se.getSnapshotBeforeUpdate(i.elementType===i.type?Ke:yi(i.type,Ke),ln);se.__reactInternalSnapshotBeforeUpdate=Z}break;case 3:var ue=i.stateNode.containerInfo;ue.nodeType===1?ue.textContent="":ue.nodeType===9&&ue.documentElement&&ue.removeChild(ue.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ne){an(i,i.return,Ne)}if(n=i.sibling,n!==null){n.return=i.return,je=n;break}je=i.return}return qe=tm,tm=!1,qe}function qa(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var m=c=c.next;do{if((m.tag&n)===n){var _=m.destroy;m.destroy=void 0,_!==void 0&&Pu(i,a,_)}m=m.next}while(m!==c)}}function sl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Lu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function nm(n){var i=n.alternate;i!==null&&(n.alternate=null,nm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ni],delete i[ka],delete i[$c],delete i[Qx],delete i[Jx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function im(n){return n.tag===5||n.tag===3||n.tag===4}function rm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||im(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Du(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=ko));else if(c!==4&&(n=n.child,n!==null))for(Du(n,i,a),n=n.sibling;n!==null;)Du(n,i,a),n=n.sibling}function Iu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Iu(n,i,a),n=n.sibling;n!==null;)Iu(n,i,a),n=n.sibling}var wn=null,Si=!1;function Mr(n,i,a){for(a=a.child;a!==null;)sm(n,i,a),a=a.sibling}function sm(n,i,a){if(Le&&typeof Le.onCommitFiberUnmount=="function")try{Le.onCommitFiberUnmount(ae,a)}catch{}switch(a.tag){case 5:Pn||Vs(a,i);case 6:var c=wn,m=Si;wn=null,Mr(n,i,a),wn=c,Si=m,wn!==null&&(Si?(n=wn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):wn.removeChild(a.stateNode));break;case 18:wn!==null&&(Si?(n=wn,a=a.stateNode,n.nodeType===8?qc(n.parentNode,a):n.nodeType===1&&qc(n,a),ba(n)):qc(wn,a.stateNode));break;case 4:c=wn,m=Si,wn=a.stateNode.containerInfo,Si=!0,Mr(n,i,a),wn=c,Si=m;break;case 0:case 11:case 14:case 15:if(!Pn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){m=c=c.next;do{var _=m,R=_.destroy;_=_.tag,R!==void 0&&((_&2)!==0||(_&4)!==0)&&Pu(a,i,R),m=m.next}while(m!==c)}Mr(n,i,a);break;case 1:if(!Pn&&(Vs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(H){an(a,i,H)}Mr(n,i,a);break;case 21:Mr(n,i,a);break;case 22:a.mode&1?(Pn=(c=Pn)||a.memoizedState!==null,Mr(n,i,a),Pn=c):Mr(n,i,a);break;default:Mr(n,i,a)}}function am(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new mv),i.forEach(function(c){var m=bv.bind(null,n,c);a.has(c)||(a.add(c),c.then(m,m))})}}function Mi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var m=a[c];try{var _=n,R=i,H=R;e:for(;H!==null;){switch(H.tag){case 5:wn=H.stateNode,Si=!1;break e;case 3:wn=H.stateNode.containerInfo,Si=!0;break e;case 4:wn=H.stateNode.containerInfo,Si=!0;break e}H=H.return}if(wn===null)throw Error(t(160));sm(_,R,m),wn=null,Si=!1;var X=m.alternate;X!==null&&(X.return=null),m.return=null}catch(he){an(m,i,he)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)om(i,n),i=i.sibling}function om(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Mi(i,n),Di(n),c&4){try{qa(3,n,n.return),sl(3,n)}catch(Ke){an(n,n.return,Ke)}try{qa(5,n,n.return)}catch(Ke){an(n,n.return,Ke)}}break;case 1:Mi(i,n),Di(n),c&512&&a!==null&&Vs(a,a.return);break;case 5:if(Mi(i,n),Di(n),c&512&&a!==null&&Vs(a,a.return),n.flags&32){var m=n.stateNode;try{pe(m,"")}catch(Ke){an(n,n.return,Ke)}}if(c&4&&(m=n.stateNode,m!=null)){var _=n.memoizedProps,R=a!==null?a.memoizedProps:_,H=n.type,X=n.updateQueue;if(n.updateQueue=null,X!==null)try{H==="input"&&_.type==="radio"&&_.name!=null&&ut(m,_),Oe(H,R);var he=Oe(H,_);for(R=0;R<X.length;R+=2){var Te=X[R],Ce=X[R+1];Te==="style"?ye(m,Ce):Te==="dangerouslySetInnerHTML"?ce(m,Ce):Te==="children"?pe(m,Ce):L(m,Te,Ce,he)}switch(H){case"input":Et(m,_);break;case"textarea":cn(m,_);break;case"select":var we=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!_.multiple;var He=_.value;He!=null?Dt(m,!!_.multiple,He,!1):we!==!!_.multiple&&(_.defaultValue!=null?Dt(m,!!_.multiple,_.defaultValue,!0):Dt(m,!!_.multiple,_.multiple?[]:"",!1))}m[ka]=_}catch(Ke){an(n,n.return,Ke)}}break;case 6:if(Mi(i,n),Di(n),c&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,_=n.memoizedProps;try{m.nodeValue=_}catch(Ke){an(n,n.return,Ke)}}break;case 3:if(Mi(i,n),Di(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{ba(i.containerInfo)}catch(Ke){an(n,n.return,Ke)}break;case 4:Mi(i,n),Di(n);break;case 13:Mi(i,n),Di(n),m=n.child,m.flags&8192&&(_=m.memoizedState!==null,m.stateNode.isHidden=_,!_||m.alternate!==null&&m.alternate.memoizedState!==null||(Fu=en())),c&4&&am(n);break;case 22:if(Te=a!==null&&a.memoizedState!==null,n.mode&1?(Pn=(he=Pn)||Te,Mi(i,n),Pn=he):Mi(i,n),Di(n),c&8192){if(he=n.memoizedState!==null,(n.stateNode.isHidden=he)&&!Te&&(n.mode&1)!==0)for(je=n,Te=n.child;Te!==null;){for(Ce=je=Te;je!==null;){switch(we=je,He=we.child,we.tag){case 0:case 11:case 14:case 15:qa(4,we,we.return);break;case 1:Vs(we,we.return);var qe=we.stateNode;if(typeof qe.componentWillUnmount=="function"){c=we,a=we.return;try{i=c,qe.props=i.memoizedProps,qe.state=i.memoizedState,qe.componentWillUnmount()}catch(Ke){an(c,a,Ke)}}break;case 5:Vs(we,we.return);break;case 22:if(we.memoizedState!==null){um(Ce);continue}}He!==null?(He.return=we,je=He):um(Ce)}Te=Te.sibling}e:for(Te=null,Ce=n;;){if(Ce.tag===5){if(Te===null){Te=Ce;try{m=Ce.stateNode,he?(_=m.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(H=Ce.stateNode,X=Ce.memoizedProps.style,R=X!=null&&X.hasOwnProperty("display")?X.display:null,H.style.display=me("display",R))}catch(Ke){an(n,n.return,Ke)}}}else if(Ce.tag===6){if(Te===null)try{Ce.stateNode.nodeValue=he?"":Ce.memoizedProps}catch(Ke){an(n,n.return,Ke)}}else if((Ce.tag!==22&&Ce.tag!==23||Ce.memoizedState===null||Ce===n)&&Ce.child!==null){Ce.child.return=Ce,Ce=Ce.child;continue}if(Ce===n)break e;for(;Ce.sibling===null;){if(Ce.return===null||Ce.return===n)break e;Te===Ce&&(Te=null),Ce=Ce.return}Te===Ce&&(Te=null),Ce.sibling.return=Ce.return,Ce=Ce.sibling}}break;case 19:Mi(i,n),Di(n),c&4&&am(n);break;case 21:break;default:Mi(i,n),Di(n)}}function Di(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(im(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var m=c.stateNode;c.flags&32&&(pe(m,""),c.flags&=-33);var _=rm(n);Iu(n,_,m);break;case 3:case 4:var R=c.stateNode.containerInfo,H=rm(n);Du(n,H,R);break;default:throw Error(t(161))}}catch(X){an(n,n.return,X)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function xv(n,i,a){je=n,lm(n)}function lm(n,i,a){for(var c=(n.mode&1)!==0;je!==null;){var m=je,_=m.child;if(m.tag===22&&c){var R=m.memoizedState!==null||rl;if(!R){var H=m.alternate,X=H!==null&&H.memoizedState!==null||Pn;H=rl;var he=Pn;if(rl=R,(Pn=X)&&!he)for(je=m;je!==null;)R=je,X=R.child,R.tag===22&&R.memoizedState!==null?dm(m):X!==null?(X.return=R,je=X):dm(m);for(;_!==null;)je=_,lm(_),_=_.sibling;je=m,rl=H,Pn=he}cm(n)}else(m.subtreeFlags&8772)!==0&&_!==null?(_.return=m,je=_):cm(n)}}function cm(n){for(;je!==null;){var i=je;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Pn||sl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Pn)if(a===null)c.componentDidMount();else{var m=i.elementType===i.type?a.memoizedProps:yi(i.type,a.memoizedProps);c.componentDidUpdate(m,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var _=i.updateQueue;_!==null&&up(i,_,c);break;case 3:var R=i.updateQueue;if(R!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}up(i,R,a)}break;case 5:var H=i.stateNode;if(a===null&&i.flags&4){a=H;var X=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":X.autoFocus&&a.focus();break;case"img":X.src&&(a.src=X.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var he=i.alternate;if(he!==null){var Te=he.memoizedState;if(Te!==null){var Ce=Te.dehydrated;Ce!==null&&ba(Ce)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Pn||i.flags&512&&Lu(i)}catch(we){an(i,i.return,we)}}if(i===n){je=null;break}if(a=i.sibling,a!==null){a.return=i.return,je=a;break}je=i.return}}function um(n){for(;je!==null;){var i=je;if(i===n){je=null;break}var a=i.sibling;if(a!==null){a.return=i.return,je=a;break}je=i.return}}function dm(n){for(;je!==null;){var i=je;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{sl(4,i)}catch(X){an(i,a,X)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var m=i.return;try{c.componentDidMount()}catch(X){an(i,m,X)}}var _=i.return;try{Lu(i)}catch(X){an(i,_,X)}break;case 5:var R=i.return;try{Lu(i)}catch(X){an(i,R,X)}}}catch(X){an(i,i.return,X)}if(i===n){je=null;break}var H=i.sibling;if(H!==null){H.return=i.return,je=H;break}je=i.return}}var vv=Math.ceil,al=A.ReactCurrentDispatcher,Uu=A.ReactCurrentOwner,di=A.ReactCurrentBatchConfig,Rt=0,yn=null,dn=null,bn=0,ti=0,Hs=xr(0),gn=0,$a=null,Qr=0,ol=0,ku=0,Ya=null,qn=null,Fu=0,Gs=1/0,Ji=null,ll=!1,Ou=null,Er=null,cl=!1,wr=null,ul=0,Ka=0,Bu=null,dl=-1,fl=0;function Bn(){return(Rt&6)!==0?en():dl!==-1?dl:dl=en()}function br(n){return(n.mode&1)===0?1:(Rt&2)!==0&&bn!==0?bn&-bn:tv.transition!==null?(fl===0&&(fl=Ve()),fl):(n=vt,n!==0||(n=window.event,n=n===void 0?16:hh(n.type)),n)}function Ei(n,i,a,c){if(50<Ka)throw Ka=0,Bu=null,Error(t(185));xt(n,a,c),((Rt&2)===0||n!==yn)&&(n===yn&&((Rt&2)===0&&(ol|=a),gn===4&&Tr(n,bn)),$n(n,c),a===1&&Rt===0&&(i.mode&1)===0&&(Gs=en()+500,zo&&_r()))}function $n(n,i){var a=n.callbackNode;Ft(n,i);var c=Xt(n,n===yn?bn:0);if(c===0)a!==null&&_a(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&_a(a),i===1)n.tag===0?ev(hm.bind(null,n)):Qh(hm.bind(null,n)),Kx(function(){(Rt&6)===0&&_r()}),a=null;else{switch(Wi(c)){case 1:a=ya;break;case 4:a=P;break;case 16:a=ee;break;case 536870912:a=oe;break;default:a=ee}a=Sm(a,fm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function fm(n,i){if(dl=-1,fl=0,(Rt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(js()&&n.callbackNode!==a)return null;var c=Xt(n,n===yn?bn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=hl(n,c);else{i=c;var m=Rt;Rt|=2;var _=mm();(yn!==n||bn!==i)&&(Ji=null,Gs=en()+500,es(n,i));do try{Sv();break}catch(H){pm(n,H)}while(!0);iu(),al.current=_,Rt=m,dn!==null?i=0:(yn=null,bn=0,i=gn)}if(i!==0){if(i===2&&(m=un(n),m!==0&&(c=m,i=zu(n,m))),i===1)throw a=$a,es(n,0),Tr(n,c),$n(n,en()),a;if(i===6)Tr(n,c);else{if(m=n.current.alternate,(c&30)===0&&!_v(m)&&(i=hl(n,c),i===2&&(_=un(n),_!==0&&(c=_,i=zu(n,_))),i===1))throw a=$a,es(n,0),Tr(n,c),$n(n,en()),a;switch(n.finishedWork=m,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:ts(n,qn,Ji);break;case 3:if(Tr(n,c),(c&130023424)===c&&(i=Fu+500-en(),10<i)){if(Xt(n,0)!==0)break;if(m=n.suspendedLanes,(m&c)!==c){Bn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=Xc(ts.bind(null,n,qn,Ji),i);break}ts(n,qn,Ji);break;case 4:if(Tr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,m=-1;0<c;){var R=31-Pe(c);_=1<<R,R=i[R],R>m&&(m=R),c&=~_}if(c=m,c=en()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*vv(c/1960))-c,10<c){n.timeoutHandle=Xc(ts.bind(null,n,qn,Ji),c);break}ts(n,qn,Ji);break;case 5:ts(n,qn,Ji);break;default:throw Error(t(329))}}}return $n(n,en()),n.callbackNode===a?fm.bind(null,n):null}function zu(n,i){var a=Ya;return n.current.memoizedState.isDehydrated&&(es(n,i).flags|=256),n=hl(n,i),n!==2&&(i=qn,qn=a,i!==null&&Vu(i)),n}function Vu(n){qn===null?qn=n:qn.push.apply(qn,n)}function _v(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var m=a[c],_=m.getSnapshot;m=m.value;try{if(!vi(_(),m))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Tr(n,i){for(i&=~ku,i&=~ol,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Pe(i),c=1<<a;n[a]=-1,i&=~c}}function hm(n){if((Rt&6)!==0)throw Error(t(327));js();var i=Xt(n,0);if((i&1)===0)return $n(n,en()),null;var a=hl(n,i);if(n.tag!==0&&a===2){var c=un(n);c!==0&&(i=c,a=zu(n,c))}if(a===1)throw a=$a,es(n,0),Tr(n,i),$n(n,en()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,ts(n,qn,Ji),$n(n,en()),null}function Hu(n,i){var a=Rt;Rt|=1;try{return n(i)}finally{Rt=a,Rt===0&&(Gs=en()+500,zo&&_r())}}function Jr(n){wr!==null&&wr.tag===0&&(Rt&6)===0&&js();var i=Rt;Rt|=1;var a=di.transition,c=vt;try{if(di.transition=null,vt=1,n)return n()}finally{vt=c,di.transition=a,Rt=i,(Rt&6)===0&&_r()}}function Gu(){ti=Hs.current,Kt(Hs)}function es(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Yx(a)),dn!==null)for(a=dn.return;a!==null;){var c=a;switch(Qc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Oo();break;case 3:Bs(),Kt(jn),Kt(Cn),du();break;case 5:cu(c);break;case 4:Bs();break;case 13:Kt(tn);break;case 19:Kt(tn);break;case 10:ru(c.type._context);break;case 22:case 23:Gu()}a=a.return}if(yn=n,dn=n=Ar(n.current,null),bn=ti=i,gn=0,$a=null,ku=ol=Qr=0,qn=Ya=null,Yr!==null){for(i=0;i<Yr.length;i++)if(a=Yr[i],c=a.interleaved,c!==null){a.interleaved=null;var m=c.next,_=a.pending;if(_!==null){var R=_.next;_.next=m,c.next=R}a.pending=c}Yr=null}return n}function pm(n,i){do{var a=dn;try{if(iu(),Ko.current=el,Zo){for(var c=nn.memoizedState;c!==null;){var m=c.queue;m!==null&&(m.pending=null),c=c.next}Zo=!1}if(Zr=0,_n=mn=nn=null,Ha=!1,Ga=0,Uu.current=null,a===null||a.return===null){gn=1,$a=i,dn=null;break}e:{var _=n,R=a.return,H=a,X=i;if(i=bn,H.flags|=32768,X!==null&&typeof X=="object"&&typeof X.then=="function"){var he=X,Te=H,Ce=Te.tag;if((Te.mode&1)===0&&(Ce===0||Ce===11||Ce===15)){var we=Te.alternate;we?(Te.updateQueue=we.updateQueue,Te.memoizedState=we.memoizedState,Te.lanes=we.lanes):(Te.updateQueue=null,Te.memoizedState=null)}var He=Bp(R);if(He!==null){He.flags&=-257,zp(He,R,H,_,i),He.mode&1&&Op(_,he,i),i=He,X=he;var qe=i.updateQueue;if(qe===null){var Ke=new Set;Ke.add(X),i.updateQueue=Ke}else qe.add(X);break e}else{if((i&1)===0){Op(_,he,i),ju();break e}X=Error(t(426))}}else if(Qt&&H.mode&1){var ln=Bp(R);if(ln!==null){(ln.flags&65536)===0&&(ln.flags|=256),zp(ln,R,H,_,i),tu(zs(X,H));break e}}_=X=zs(X,H),gn!==4&&(gn=2),Ya===null?Ya=[_]:Ya.push(_),_=R;do{switch(_.tag){case 3:_.flags|=65536,i&=-i,_.lanes|=i;var se=kp(_,X,i);cp(_,se);break e;case 1:H=X;var Z=_.type,ue=_.stateNode;if((_.flags&128)===0&&(typeof Z.getDerivedStateFromError=="function"||ue!==null&&typeof ue.componentDidCatch=="function"&&(Er===null||!Er.has(ue)))){_.flags|=65536,i&=-i,_.lanes|=i;var Ne=Fp(_,H,i);cp(_,Ne);break e}}_=_.return}while(_!==null)}xm(a)}catch(Je){i=Je,dn===a&&a!==null&&(dn=a=a.return);continue}break}while(!0)}function mm(){var n=al.current;return al.current=el,n===null?el:n}function ju(){(gn===0||gn===3||gn===2)&&(gn=4),yn===null||(Qr&268435455)===0&&(ol&268435455)===0||Tr(yn,bn)}function hl(n,i){var a=Rt;Rt|=2;var c=mm();(yn!==n||bn!==i)&&(Ji=null,es(n,i));do try{yv();break}catch(m){pm(n,m)}while(!0);if(iu(),Rt=a,al.current=c,dn!==null)throw Error(t(261));return yn=null,bn=0,gn}function yv(){for(;dn!==null;)gm(dn)}function Sv(){for(;dn!==null&&!Mo();)gm(dn)}function gm(n){var i=ym(n.alternate,n,ti);n.memoizedProps=n.pendingProps,i===null?xm(n):dn=i,Uu.current=null}function xm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=hv(a,i,ti),a!==null){dn=a;return}}else{if(a=pv(a,i),a!==null){a.flags&=32767,dn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{gn=6,dn=null;return}}if(i=i.sibling,i!==null){dn=i;return}dn=i=n}while(i!==null);gn===0&&(gn=5)}function ts(n,i,a){var c=vt,m=di.transition;try{di.transition=null,vt=1,Mv(n,i,a,c)}finally{di.transition=m,vt=c}return null}function Mv(n,i,a,c){do js();while(wr!==null);if((Rt&6)!==0)throw Error(t(327));a=n.finishedWork;var m=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=a.lanes|a.childLanes;if(Hn(n,_),n===yn&&(dn=yn=null,bn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||cl||(cl=!0,Sm(ee,function(){return js(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=di.transition,di.transition=null;var R=vt;vt=1;var H=Rt;Rt|=4,Uu.current=null,gv(n,a),om(a,n),Hx(jc),wo=!!Gc,jc=Gc=null,n.current=a,xv(a),Mc(),Rt=H,vt=R,di.transition=_}else n.current=a;if(cl&&(cl=!1,wr=n,ul=m),_=n.pendingLanes,_===0&&(Er=null),Ge(a.stateNode),$n(n,en()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)m=i[a],c(m.value,{componentStack:m.stack,digest:m.digest});if(ll)throw ll=!1,n=Ou,Ou=null,n;return(ul&1)!==0&&n.tag!==0&&js(),_=n.pendingLanes,(_&1)!==0?n===Bu?Ka++:(Ka=0,Bu=n):Ka=0,_r(),null}function js(){if(wr!==null){var n=Wi(ul),i=di.transition,a=vt;try{if(di.transition=null,vt=16>n?16:n,wr===null)var c=!1;else{if(n=wr,wr=null,ul=0,(Rt&6)!==0)throw Error(t(331));var m=Rt;for(Rt|=4,je=n.current;je!==null;){var _=je,R=_.child;if((je.flags&16)!==0){var H=_.deletions;if(H!==null){for(var X=0;X<H.length;X++){var he=H[X];for(je=he;je!==null;){var Te=je;switch(Te.tag){case 0:case 11:case 15:qa(8,Te,_)}var Ce=Te.child;if(Ce!==null)Ce.return=Te,je=Ce;else for(;je!==null;){Te=je;var we=Te.sibling,He=Te.return;if(nm(Te),Te===he){je=null;break}if(we!==null){we.return=He,je=we;break}je=He}}}var qe=_.alternate;if(qe!==null){var Ke=qe.child;if(Ke!==null){qe.child=null;do{var ln=Ke.sibling;Ke.sibling=null,Ke=ln}while(Ke!==null)}}je=_}}if((_.subtreeFlags&2064)!==0&&R!==null)R.return=_,je=R;else e:for(;je!==null;){if(_=je,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:qa(9,_,_.return)}var se=_.sibling;if(se!==null){se.return=_.return,je=se;break e}je=_.return}}var Z=n.current;for(je=Z;je!==null;){R=je;var ue=R.child;if((R.subtreeFlags&2064)!==0&&ue!==null)ue.return=R,je=ue;else e:for(R=Z;je!==null;){if(H=je,(H.flags&2048)!==0)try{switch(H.tag){case 0:case 11:case 15:sl(9,H)}}catch(Je){an(H,H.return,Je)}if(H===R){je=null;break e}var Ne=H.sibling;if(Ne!==null){Ne.return=H.return,je=Ne;break e}je=H.return}}if(Rt=m,_r(),Le&&typeof Le.onPostCommitFiberRoot=="function")try{Le.onPostCommitFiberRoot(ae,n)}catch{}c=!0}return c}finally{vt=a,di.transition=i}}return!1}function vm(n,i,a){i=zs(a,i),i=kp(n,i,1),n=Sr(n,i,1),i=Bn(),n!==null&&(xt(n,1,i),$n(n,i))}function an(n,i,a){if(n.tag===3)vm(n,n,a);else for(;i!==null;){if(i.tag===3){vm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Er===null||!Er.has(c))){n=zs(a,n),n=Fp(i,n,1),i=Sr(i,n,1),n=Bn(),i!==null&&(xt(i,1,n),$n(i,n));break}}i=i.return}}function Ev(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Bn(),n.pingedLanes|=n.suspendedLanes&a,yn===n&&(bn&a)===a&&(gn===4||gn===3&&(bn&130023424)===bn&&500>en()-Fu?es(n,0):ku|=a),$n(n,i)}function _m(n,i){i===0&&((n.mode&1)===0?i=1:(i=Qe,Qe<<=1,(Qe&130023424)===0&&(Qe=4194304)));var a=Bn();n=Ki(n,i),n!==null&&(xt(n,i,a),$n(n,a))}function wv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),_m(n,a)}function bv(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,m=n.memoizedState;m!==null&&(a=m.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),_m(n,a)}var ym;ym=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||jn.current)Xn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Xn=!1,fv(n,i,a);Xn=(n.flags&131072)!==0}else Xn=!1,Qt&&(i.flags&1048576)!==0&&Jh(i,Ho,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;il(n,i),n=i.pendingProps;var m=Ls(i,Cn.current);Os(i,a),m=pu(null,i,c,n,m,a);var _=mu();return i.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Wn(c)?(_=!0,Bo(i)):_=!1,i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,ou(i),m.updater=tl,i.stateNode=m,m._reactInternals=i,Su(i,c,n,a),i=bu(null,i,c,!0,_,a)):(i.tag=0,Qt&&_&&Zc(i),On(null,i,m,a),i=i.child),i;case 16:c=i.elementType;e:{switch(il(n,i),n=i.pendingProps,m=c._init,c=m(c._payload),i.type=c,m=i.tag=Av(c),n=yi(c,n),m){case 0:i=wu(null,i,c,n,a);break e;case 1:i=Xp(null,i,c,n,a);break e;case 11:i=Vp(null,i,c,n,a);break e;case 14:i=Hp(null,i,c,yi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:yi(c,m),wu(n,i,c,m,a);case 1:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:yi(c,m),Xp(n,i,c,m,a);case 3:e:{if(qp(i),n===null)throw Error(t(387));c=i.pendingProps,_=i.memoizedState,m=_.element,lp(n,i),$o(i,c,null,a);var R=i.memoizedState;if(c=R.element,_.isDehydrated)if(_={element:c,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},i.updateQueue.baseState=_,i.memoizedState=_,i.flags&256){m=zs(Error(t(423)),i),i=$p(n,i,c,a,m);break e}else if(c!==m){m=zs(Error(t(424)),i),i=$p(n,i,c,a,m);break e}else for(ei=gr(i.stateNode.containerInfo.firstChild),Jn=i,Qt=!0,_i=null,a=ap(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Us(),c===m){i=Qi(n,i,a);break e}On(n,i,c,a)}i=i.child}return i;case 5:return dp(i),n===null&&eu(i),c=i.type,m=i.pendingProps,_=n!==null?n.memoizedProps:null,R=m.children,Wc(c,m)?R=null:_!==null&&Wc(c,_)&&(i.flags|=32),Wp(n,i),On(n,i,R,a),i.child;case 6:return n===null&&eu(i),null;case 13:return Yp(n,i,a);case 4:return lu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=ks(i,null,c,a):On(n,i,c,a),i.child;case 11:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:yi(c,m),Vp(n,i,c,m,a);case 7:return On(n,i,i.pendingProps,a),i.child;case 8:return On(n,i,i.pendingProps.children,a),i.child;case 12:return On(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,m=i.pendingProps,_=i.memoizedProps,R=m.value,qt(Wo,c._currentValue),c._currentValue=R,_!==null)if(vi(_.value,R)){if(_.children===m.children&&!jn.current){i=Qi(n,i,a);break e}}else for(_=i.child,_!==null&&(_.return=i);_!==null;){var H=_.dependencies;if(H!==null){R=_.child;for(var X=H.firstContext;X!==null;){if(X.context===c){if(_.tag===1){X=Zi(-1,a&-a),X.tag=2;var he=_.updateQueue;if(he!==null){he=he.shared;var Te=he.pending;Te===null?X.next=X:(X.next=Te.next,Te.next=X),he.pending=X}}_.lanes|=a,X=_.alternate,X!==null&&(X.lanes|=a),su(_.return,a,i),H.lanes|=a;break}X=X.next}}else if(_.tag===10)R=_.type===i.type?null:_.child;else if(_.tag===18){if(R=_.return,R===null)throw Error(t(341));R.lanes|=a,H=R.alternate,H!==null&&(H.lanes|=a),su(R,a,i),R=_.sibling}else R=_.child;if(R!==null)R.return=_;else for(R=_;R!==null;){if(R===i){R=null;break}if(_=R.sibling,_!==null){_.return=R.return,R=_;break}R=R.return}_=R}On(n,i,m.children,a),i=i.child}return i;case 9:return m=i.type,c=i.pendingProps.children,Os(i,a),m=ci(m),c=c(m),i.flags|=1,On(n,i,c,a),i.child;case 14:return c=i.type,m=yi(c,i.pendingProps),m=yi(c.type,m),Hp(n,i,c,m,a);case 15:return Gp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:yi(c,m),il(n,i),i.tag=1,Wn(c)?(n=!0,Bo(i)):n=!1,Os(i,a),Ip(i,c,m),Su(i,c,m,a),bu(null,i,c,!0,n,a);case 19:return Zp(n,i,a);case 22:return jp(n,i,a)}throw Error(t(156,i.tag))};function Sm(n,i){return Gr(n,i)}function Tv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(n,i,a,c){return new Tv(n,i,a,c)}function Wu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Av(n){if(typeof n=="function")return Wu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===j)return 11;if(n===$)return 14}return 2}function Ar(n,i){var a=n.alternate;return a===null?(a=fi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function pl(n,i,a,c,m,_){var R=2;if(c=n,typeof n=="function")Wu(n)&&(R=1);else if(typeof n=="string")R=5;else e:switch(n){case O:return ns(a.children,m,_,i);case w:R=8,m|=8;break;case I:return n=fi(12,a,i,m|2),n.elementType=I,n.lanes=_,n;case te:return n=fi(13,a,i,m),n.elementType=te,n.lanes=_,n;case de:return n=fi(19,a,i,m),n.elementType=de,n.lanes=_,n;case V:return ml(a,m,_,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case z:R=10;break e;case B:R=9;break e;case j:R=11;break e;case $:R=14;break e;case Y:R=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=fi(R,a,i,m),i.elementType=n,i.type=c,i.lanes=_,i}function ns(n,i,a,c){return n=fi(7,n,c,i),n.lanes=a,n}function ml(n,i,a,c){return n=fi(22,n,c,i),n.elementType=V,n.lanes=a,n.stateNode={isHidden:!1},n}function Xu(n,i,a){return n=fi(6,n,null,i),n.lanes=a,n}function qu(n,i,a){return i=fi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Cv(n,i,a,c,m){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=En(0),this.expirationTimes=En(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=En(0),this.identifierPrefix=c,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function $u(n,i,a,c,m,_,R,H,X){return n=new Cv(n,i,a,H,X),i===1?(i=1,_===!0&&(i|=8)):i=0,_=fi(3,null,null,i),n.current=_,_.stateNode=n,_.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ou(_),n}function Rv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Mm(n){if(!n)return vr;n=n._reactInternals;e:{if(Fn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Wn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Wn(a))return Kh(n,a,i)}return i}function Em(n,i,a,c,m,_,R,H,X){return n=$u(a,c,!0,n,m,_,R,H,X),n.context=Mm(null),a=n.current,c=Bn(),m=br(a),_=Zi(c,m),_.callback=i??null,Sr(a,_,m),n.current.lanes=m,xt(n,m,c),$n(n,c),n}function gl(n,i,a,c){var m=i.current,_=Bn(),R=br(m);return a=Mm(a),i.context===null?i.context=a:i.pendingContext=a,i=Zi(_,R),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Sr(m,i,R),n!==null&&(Ei(n,m,R,_),qo(n,m,R)),R}function xl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function wm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Yu(n,i){wm(n,i),(n=n.alternate)&&wm(n,i)}function Nv(){return null}var bm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ku(n){this._internalRoot=n}vl.prototype.render=Ku.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));gl(n,i,null,null)},vl.prototype.unmount=Ku.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Jr(function(){gl(null,n,null,null)}),i[Xi]=null}};function vl(n){this._internalRoot=n}vl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ot();n={blockedOn:null,target:n,priority:i};for(var a=0;a<hr.length&&i!==0&&i<hr[a].priority;a++);hr.splice(a,0,n),a===0&&dh(n)}};function Zu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function _l(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Tm(){}function Pv(n,i,a,c,m){if(m){if(typeof c=="function"){var _=c;c=function(){var he=xl(R);_.call(he)}}var R=Em(i,c,n,0,null,!1,!1,"",Tm);return n._reactRootContainer=R,n[Xi]=R.current,Ia(n.nodeType===8?n.parentNode:n),Jr(),R}for(;m=n.lastChild;)n.removeChild(m);if(typeof c=="function"){var H=c;c=function(){var he=xl(X);H.call(he)}}var X=$u(n,0,!1,null,null,!1,!1,"",Tm);return n._reactRootContainer=X,n[Xi]=X.current,Ia(n.nodeType===8?n.parentNode:n),Jr(function(){gl(i,X,a,c)}),X}function yl(n,i,a,c,m){var _=a._reactRootContainer;if(_){var R=_;if(typeof m=="function"){var H=m;m=function(){var X=xl(R);H.call(X)}}gl(i,R,n,m)}else R=Pv(a,i,n,m,c);return xl(R)}kt=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=Ct(i.pendingLanes);a!==0&&(Gn(i,a|1),$n(i,en()),(Rt&6)===0&&(Gs=en()+500,_r()))}break;case 13:Jr(function(){var c=Ki(n,1);if(c!==null){var m=Bn();Ei(c,n,1,m)}}),Yu(n,1)}},$t=function(n){if(n.tag===13){var i=Ki(n,134217728);if(i!==null){var a=Bn();Ei(i,n,134217728,a)}Yu(n,134217728)}},gi=function(n){if(n.tag===13){var i=br(n),a=Ki(n,i);if(a!==null){var c=Bn();Ei(a,n,i,c)}Yu(n,i)}},Ot=function(){return vt},xi=function(n,i){var a=vt;try{return vt=n,i()}finally{vt=a}},rt=function(n,i,a){switch(i){case"input":if(Et(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var m=Fo(c);if(!m)throw Error(t(90));it(c),Et(c,m)}}}break;case"textarea":cn(n,a);break;case"select":i=a.value,i!=null&&Dt(n,!!a.multiple,i,!1)}},Be=Hu,Me=Jr;var Lv={usingClientEntryPoint:!1,Events:[Fa,Ns,Fo,_e,ke,Hu]},Za={findFiberByHostInstance:Wr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Dv={bundleType:Za.bundleType,version:Za.version,rendererPackageName:Za.rendererPackageName,rendererConfig:Za.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Hr(n),n===null?null:n.stateNode},findFiberByHostInstance:Za.findFiberByHostInstance||Nv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Sl.isDisabled&&Sl.supportsFiber)try{ae=Sl.inject(Dv),Le=Sl}catch{}}return Yn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Lv,Yn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zu(i))throw Error(t(200));return Rv(n,i,null,a)},Yn.createRoot=function(n,i){if(!Zu(n))throw Error(t(299));var a=!1,c="",m=bm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(m=i.onRecoverableError)),i=$u(n,1,!1,null,null,a,!1,c,m),n[Xi]=i.current,Ia(n.nodeType===8?n.parentNode:n),new Ku(i)},Yn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Hr(i),n=n===null?null:n.stateNode,n},Yn.flushSync=function(n){return Jr(n)},Yn.hydrate=function(n,i,a){if(!_l(i))throw Error(t(200));return yl(null,n,i,!0,a)},Yn.hydrateRoot=function(n,i,a){if(!Zu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,m=!1,_="",R=bm;if(a!=null&&(a.unstable_strictMode===!0&&(m=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(R=a.onRecoverableError)),i=Em(i,null,n,1,a??null,m,!1,_,R),n[Xi]=i.current,Ia(n),c)for(n=0;n<c.length;n++)a=c[n],m=a._getVersion,m=m(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,m]:i.mutableSourceEagerHydrationData.push(a,m);return new vl(i)},Yn.render=function(n,i,a){if(!_l(i))throw Error(t(200));return yl(null,n,i,!1,a)},Yn.unmountComponentAtNode=function(n){if(!_l(n))throw Error(t(40));return n._reactRootContainer?(Jr(function(){yl(null,null,n,!1,function(){n._reactRootContainer=null,n[Xi]=null})}),!0):!1},Yn.unstable_batchedUpdates=Hu,Yn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!_l(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return yl(n,i,a,!1,c)},Yn.version="18.3.1-next-f1338f8080-20240426",Yn}var Im;function Vv(){if(Im)return ed.exports;Im=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),ed.exports=zv(),ed.exports}var Um;function Hv(){if(Um)return Ml;Um=1;var s=Vv();return Ml.createRoot=s.createRoot,Ml.hydrateRoot=s.hydrateRoot,Ml}var Gv=Hv();const jv=Y0(Gv),Wv="/api";async function jt(s,e={}){const t=localStorage.getItem("medqueue_token"),r={"Content-Type":"application/json",...t?{Authorization:`Bearer ${t}`}:{},...e.headers},o={...e,headers:r},l=await fetch(`${Wv}${s}`,o),u=await l.json().catch(()=>({}));if(!l.ok)throw new Error(u.message||`Server error (${l.status})`);return u}const Ht={login:s=>jt("/auth/login",{method:"POST",body:JSON.stringify(s)}),getDemoUsers:()=>jt("/auth/users"),getMe:()=>jt("/auth/me"),getClinics:(s={})=>{const e=new URLSearchParams(s).toString();return jt(`/clinics${e?`?${e}`:""}`)},getClinicById:s=>jt(`/clinics/${s}`),getDoctors:(s={})=>{const e=new URLSearchParams(s).toString();return jt(`/doctors${e?`?${e}`:""}`)},createTicket:s=>jt("/queue/tickets",{method:"POST",body:JSON.stringify(s)}),getTicketById:s=>jt(`/queue/tickets/${s}`),getPatientTickets:s=>jt(`/queue/patient/${s}`),getDoctorQueue:s=>jt(`/queue/doctor/${s}`),callPatient:s=>jt(`/queue/tickets/${s}/call`,{method:"POST"}),startConsultation:s=>jt(`/queue/tickets/${s}/start`,{method:"POST"}),completeConsultation:(s,e)=>jt(`/queue/tickets/${s}/complete`,{method:"POST",body:JSON.stringify(e)}),cancelTicket:s=>jt(`/queue/tickets/${s}/cancel`,{method:"POST"}),getPatientPrescriptions:s=>jt(`/prescriptions/patient/${s}`),verifyPrescription:s=>jt(`/prescriptions/${s}/verify`),closePrescription:(s,e={})=>jt(`/prescriptions/${s}/close`,{method:"POST",body:JSON.stringify(e)}),getPatientHistory:s=>jt(`/appointments/patient/${s}`),getAnalyticsSummary:(s={})=>{const e=new URLSearchParams(s).toString();return jt(`/analytics/summary${e?`?${e}`:""}`)},resetDemoData:()=>jt("/analytics/reset",{method:"POST"}),getSettings:(s=!1)=>jt(`/settings${s?"?admin=1":""}`),updateSettings:s=>jt("/settings",{method:"PUT",body:JSON.stringify(s)}),getFamily:s=>jt(`/auth/family/${s}`),addFamilyMember:(s,e)=>jt(`/auth/family/${s}`,{method:"POST",body:JSON.stringify(e)}),deleteFamilyMember:(s,e)=>jt(`/auth/family/${s}/${e}`,{method:"DELETE"}),getMedCoins:s=>jt(`/auth/medcoins/${s}`),awardMedCoins:(s,e)=>jt(`/auth/medcoins/${s}`,{method:"POST",body:JSON.stringify(e)})};class Xv{constructor(){this.listeners=new Map,this.pollInterval=null,this.lastCalledId=null}connect(){this.pollInterval||(this.pollInterval=setInterval(()=>{this.emitLocal("queue:update",{timestamp:new Date().toISOString()})},4e3))}joinClinic(e){}joinDoctor(e){}joinPatient(e){}on(e,t){return this.listeners.has(e)||this.listeners.set(e,new Set),this.listeners.get(e).add(t),()=>this.off(e,t)}off(e,t){this.listeners.has(e)&&this.listeners.get(e).delete(t)}emitLocal(e,t){this.listeners.has(e)&&this.listeners.get(e).forEach(r=>{try{r(t)}catch(o){console.error("Socket listener error:",o)}})}broadcastPatientCalled(e){const t={ticket_number:e.ticket_number,patient_id:e.patient_id,patient_name:e.patient_name,doctor_name:e.doctor_name,room_number:e.room_number,timestamp:new Date().toISOString()};this.emitLocal("patient:called",t),window.dispatchEvent(new CustomEvent("medqueue:patient_called",{detail:t})),window.dispatchEvent(new CustomEvent("medqueue:update",{detail:{type:"CALL",ticket:e}}))}broadcastQueueUpdate(){this.emitLocal("queue:update",{timestamp:new Date().toISOString()}),window.dispatchEvent(new CustomEvent("medqueue:update",{detail:{type:"UPDATE"}}))}}const us=new Xv,K0=ve.createContext(),Z0=[{role:"PATIENT",label:"Bemor (Azizbek)",icon:"👤",user_id:"u-patient-1",name:"Azizbek Karimov",subtext:"+998 90 123-45-67"},{role:"DOCTOR",label:"Shifokor (Dr. Rahimova)",icon:"👨‍⚕️",user_id:"u-doctor-1",doctor_id:"doc-1",name:"Dr. Nigora Rahimova",subtext:"Kardiolog • 204-xona"},{role:"CLINIC_ADMIN",label:"Klinika Admin",icon:"🏥",user_id:"u-admin-1",clinic_id:"c-1",name:"Jasur Aliyev (Admin)",subtext:"Yunusobod 7-Poliklinika"},{role:"PHARMACIST",label:"Dorixona (Grand Pharm)",icon:"💊",user_id:"u-pharmacist-1",name:"Grand Pharm Yunusobod",subtext:"Retsept tekshirish va berish"},{role:"SUPER_ADMIN",label:"Super Admin",icon:"👑",user_id:"u-superadmin-1",name:"Toshkent SSV Inspeksiyasi",subtext:"Shahar bo'yicha monitoring"},{role:"TV_DISPLAY",label:"TV Tablo (Kutish zali)",icon:"📺",user_id:"tv-display",name:"Jonli Ekrani",subtext:"Klinika monitori"}],qv=({children:s})=>{const[e,t]=ve.useState(null),[r,o]=ve.useState("PATIENT"),[l,u]=ve.useState("doc-1"),[p,d]=ve.useState("c-1"),[f,g]=ve.useState(!0);ve.useEffect(()=>{v("PATIENT"),us.connect()},[]);const v=async x=>{const M=Z0.find(E=>E.role===x);if(M){if(o(x),x==="TV_DISPLAY"){t({id:"tv-display",full_name:"Kutish Zali Monitori",role:"TV_DISPLAY"}),g(!1);return}try{g(!0);const E=await Ht.login({user_id:M.user_id,role:M.role});E.success&&(localStorage.setItem("medqueue_token",E.token),t(E.user),M.doctor_id&&(u(M.doctor_id),us.joinDoctor(M.doctor_id)),M.clinic_id&&(d(M.clinic_id),us.joinClinic(M.clinic_id)),E.user.id&&us.joinPatient(E.user.id))}catch(E){console.error("Auth switch error:",E)}finally{g(!1)}}};return h.jsx(K0.Provider,{value:{currentUser:e,activeRole:r,activeDoctorId:l,activeClinicId:p,setActiveDoctorId:u,setActiveClinicId:d,switchDemoRole:v,loading:f},children:s})},ji=()=>ve.useContext(K0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $v=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Q0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Yv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=ve.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...p},d)=>ve.createElement("svg",{ref:d,...Yv,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Q0("lucide",o),...p},[...u.map(([f,g])=>ve.createElement(f,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ft=(s,e)=>{const t=ve.forwardRef(({className:r,...o},l)=>ve.createElement(Kv,{ref:l,iconNode:e,className:Q0(`lucide-${$v(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zv=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],J0=ft("Activity",Zv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qv=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Jv=ft("ArrowRight",Qv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=[["path",{d:"M9 12h.01",key:"157uk2"}],["path",{d:"M15 12h.01",key:"1k8ypt"}],["path",{d:"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5",key:"1u7htd"}],["path",{d:"M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",key:"5yv0yz"}]],t_=ft("Baby",e_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}]],i_=ft("BellRing",n_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],s_=ft("Bell",r_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]],o_=ft("Brain",a_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]],eg=ft("Building2",l_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],u_=ft("Calendar",c_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],f_=ft("ChevronRight",d_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],p_=ft("CircleAlert",h_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],tc=ft("CircleCheck",m_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],x_=ft("CircleX",g_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Of=ft("Clock",v_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]],y_=ft("Coins",__);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],M_=ft("ExternalLink",S_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],w_=ft("Eye",E_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],km=ft("FileText",b_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]],A_=ft("Headphones",T_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}],["path",{d:"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",key:"1uw2ng"}]],R_=ft("HeartPulse",C_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],P_=ft("MapPin",N_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],D_=ft("MessageCircle",L_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=[["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}],["path",{d:"M18.89 13.23A7.12 7.12 0 0 0 19 12v-2",key:"80xlxr"}],["path",{d:"M5 10v2a7 7 0 0 0 12 5",key:"p2k8kg"}],["path",{d:"M15 9.34V5a3 3 0 0 0-5.68-1.33",key:"1gzdoj"}],["path",{d:"M9 9v3a3 3 0 0 0 5.12 2.12",key:"r2i35w"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]],U_=ft("MicOff",I_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=[["path",{d:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",key:"131961"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]],Fm=ft("Mic",k_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],O_=ft("Navigation",F_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]],z_=ft("PackageCheck",B_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}],["path",{d:"M14.05 2a9 9 0 0 1 8 7.94",key:"vmijpz"}],["path",{d:"M14.05 6A5 5 0 0 1 18 10",key:"13nbpp"}]],H_=ft("PhoneCall",V_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=[["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",key:"wa1lgi"}],["path",{d:"m8.5 8.5 7 7",key:"rvfmvr"}]],Bd=ft("Pill",G_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],W_=ft("Plus",j_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],q_=ft("RefreshCw",X_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Y_=ft("Save",$_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],tg=ft("Search",K_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],ng=ft("Send",Z_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],J_=ft("ShieldCheck",Q_);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Bf=ft("Sparkles",ey);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],ny=ft("Star",ty);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["path",{d:"M11 2v2",key:"1539x4"}],["path",{d:"M5 2v2",key:"1yf1q8"}],["path",{d:"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1",key:"rb5t3r"}],["path",{d:"M8 15a6 6 0 0 0 12 0v-3",key:"x18d4x"}],["circle",{cx:"20",cy:"10",r:"2",key:"ts1r5v"}]],ig=ft("Stethoscope",iy);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=[["path",{d:"M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5c-1.4 0-2.5-1.1-2.5-2.5V2",key:"125lnx"}],["path",{d:"M8.5 2h7",key:"csnxdl"}],["path",{d:"M14.5 16h-5",key:"1ox875"}]],rg=ft("TestTube",ry);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],sg=ft("Trash2",sy);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],oy=ft("UserCheck",ay);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],ag=ft("UserPlus",ly);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]],fc=ft("Users",cy);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],og=ft("Volume2",uy);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],fy=ft("VolumeX",dy);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],py=ft("X",hy);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Om=ft("Zap",my),Bm=({onResetData:s})=>{const{activeRole:e,switchDemoRole:t}=ji();return h.jsx("div",{className:"mq-rolebar text-white px-4 py-2 text-sm shadow-sm",children:h.jsxs("div",{className:"max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsxs("span",{className:"flex items-center gap-1.5 bg-cyan-500/20 text-cyan-300 font-semibold px-2.5 py-1 rounded-md text-xs border border-cyan-400/30",children:[h.jsx(Bf,{className:"w-3.5 h-3.5 text-cyan-400"}),"Hackathon Demo · WOW Mode"]}),h.jsx("span",{className:"text-xs text-slate-400 hidden sm:inline",children:"Rolni 1 click bilan almashtiring:"})]}),h.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0",children:Z0.map(r=>{const o=e===r.role;return h.jsxs("button",{onClick:()=>t(r.role),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${o?"bg-sky-500 text-white shadow-md shadow-sky-500/20 ring-2 ring-sky-300/40 font-bold":"bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white"}`,children:[h.jsx("span",{children:r.icon}),h.jsx("span",{children:r.label})]},r.role)})}),h.jsxs("button",{onClick:s,title:"Demo ma'lumotlarni boshlang'ich holatga qaytarish",className:"flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-md transition-colors border border-slate-700 cursor-pointer",children:[h.jsx(q_,{className:"w-3.5 h-3.5"}),h.jsx("span",{className:"hidden md:inline",children:"Qayta tiklash"})]})]})})};class gy{constructor(){this.ctx=null,this.enabled=!0}setEnabled(e){this.enabled=!!e}initCtx(){var e;if(this.enabled){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}((e=this.ctx)==null?void 0:e.state)==="suspended"&&this.ctx.resume()}}_tone(e,t,r,o="sine",l=.22,u=null){if(!this.ctx)return;const p=this.ctx.createOscillator(),d=this.ctx.createGain();p.type=o,p.frequency.setValueAtTime(e,t),d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(l,t+.02),d.gain.exponentialRampToValueAtTime(.001,t+r),p.connect(d),d.connect(u||this.ctx.destination),p.start(t),p.stop(t+r+.05)}playClick(){try{if(this.initCtx(),!this.ctx)return;const e=this.ctx.currentTime;this._tone(920,e,.06,"square",.08),this._tone(1400,e+.03,.05,"sine",.06)}catch(e){console.warn("click sound",e)}}playWhoosh(){try{if(this.initCtx(),!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.sampleRate*.25,r=this.ctx.createBuffer(1,t,this.ctx.sampleRate),o=r.getChannelData(0);for(let d=0;d<t;d++)o[d]=(Math.random()*2-1)*(1-d/t);const l=this.ctx.createBufferSource(),u=this.ctx.createBiquadFilter(),p=this.ctx.createGain();u.type="bandpass",u.frequency.setValueAtTime(400,e),u.frequency.exponentialRampToValueAtTime(2800,e+.22),p.gain.setValueAtTime(.15,e),p.gain.exponentialRampToValueAtTime(.001,e+.25),l.buffer=r,l.connect(u),u.connect(p),p.connect(this.ctx.destination),l.start(e)}catch(e){console.warn("whoosh",e)}}playNeonBlip(){try{if(this.initCtx(),!this.ctx)return;const e=this.ctx.currentTime;this._tone(660,e,.1,"triangle",.12),this._tone(990,e+.08,.12,"sine",.1)}catch(e){console.warn("neon blip",e)}}playScanBeep(){try{if(this.initCtx(),!this.ctx)return;const e=this.ctx.currentTime;for(let t=0;t<5;t++)this._tone(1200+t*80,e+t*.07,.05,"square",.06)}catch(e){console.warn("scan",e)}}playCallChime(){try{if(this.initCtx(),!this.ctx)return;const e=this.ctx.currentTime;this._tone(587.33,e,.45,"sine",.28),this._tone(880,e+.22,.55,"sine",.26),this._tone(1174.66,e+.45,.4,"triangle",.12)}catch(e){console.warn("Sound chime error:",e)}}playSuccessChime(){try{if(this.initCtx(),!this.ctx)return;const e=this.ctx.currentTime;this._tone(523.25,e,.2,"triangle",.18),this._tone(659.25,e+.12,.22,"triangle",.16),this._tone(783.99,e+.24,.35,"sine",.14)}catch(e){console.warn("Success sound error:",e)}}playDissolve(){try{if(this.initCtx(),!this.ctx)return;const e=this.ctx.currentTime;this._tone(440,e,.3,"sawtooth",.08),this._tone(220,e+.1,.4,"sine",.1)}catch(e){console.warn("dissolve",e)}}speak(e){try{if("speechSynthesis"in window){window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.rate=.95,t.pitch=1.05,t.lang="uz-UZ",window.speechSynthesis.speak(t)}}catch(t){console.warn("Speech synthesis error:",t)}}}const Vt=new gy,xy=({notifications:s=[],activeTab:e,setActiveTab:t})=>{const{currentUser:r,activeRole:o}=ji(),[l,u]=ve.useState(!0),[p,d]=ve.useState(!1),f=()=>{const g=!l;u(g),Vt.setEnabled(g),g&&Vt.playClick()};return h.jsx("header",{className:"mq-header sticky top-0 z-40",children:h.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:h.jsxs("div",{className:"flex items-center justify-between h-16",children:[h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/30",children:h.jsx(J0,{className:"w-6 h-6 stroke-[2.5]"})}),h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("span",{className:"brand-display font-extrabold text-lg text-slate-900 tracking-tight",children:"MedQueue"}),h.jsx("span",{className:"bg-cyan-500/15 text-cyan-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-cyan-500/30",children:"Tashkent"})]}),h.jsx("p",{className:"text-xs text-slate-500 hidden sm:block",children:"AI · 3D · Digital Signage"})]})]}),o==="PATIENT"&&h.jsxs("div",{className:"hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl",children:[h.jsx("button",{onClick:()=>t("queue"),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${e==="queue"?"bg-white text-sky-700 shadow-sm":"text-slate-600 hover:text-slate-900"}`,children:"Navbat Olish & Chipta"}),h.jsx("button",{onClick:()=>t("prescriptions"),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${e==="prescriptions"?"bg-white text-sky-700 shadow-sm":"text-slate-600 hover:text-slate-900"}`,children:"Retseptlar (RX)"}),h.jsx("button",{onClick:()=>t("history"),className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${e==="history"?"bg-white text-sky-700 shadow-sm":"text-slate-600 hover:text-slate-900"}`,children:"Tibbiy Tarix"})]}),h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsx("button",{onClick:f,title:l?"Ovozli bildirishnomalar yoqilgan":"Ovoz o'chirilgan",className:"p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer",children:l?h.jsx(og,{className:"w-5 h-5 text-sky-600"}):h.jsx(fy,{className:"w-5 h-5 text-slate-400"})}),h.jsxs("div",{className:"relative",children:[h.jsxs("button",{onClick:()=>d(!p),className:"p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors relative cursor-pointer",children:[h.jsx(s_,{className:"w-5 h-5"}),s.length>0&&h.jsx("span",{className:"absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-white"})]}),p&&h.jsxs("div",{className:"absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50",children:[h.jsxs("div",{className:"px-4 py-2 border-b border-slate-100 flex items-center justify-between",children:[h.jsx("span",{className:"text-xs font-bold text-slate-700",children:"Bildirishnomalar (Push / Telegram)"}),h.jsx("span",{className:"text-[10px] text-sky-600 font-semibold bg-sky-50 px-2 py-0.5 rounded-full",children:"Jonli"})]}),h.jsx("div",{className:"max-h-64 overflow-y-auto divide-y divide-slate-100",children:s.length===0?h.jsx("p",{className:"text-xs text-slate-400 px-4 py-6 text-center",children:"Yangi bildirishnomalar yo'q"}):s.map(g=>h.jsxs("div",{className:"px-4 py-2.5 hover:bg-slate-50 text-xs",children:[h.jsx("p",{className:"font-semibold text-slate-800",children:g.title}),h.jsx("p",{className:"text-slate-600 mt-0.5 text-[11px] leading-relaxed",children:g.message}),h.jsx("span",{className:"text-[10px] text-slate-400 mt-1 block",children:new Date(g.sent_at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})})]},g.id))})]})]}),h.jsxs("div",{className:"flex items-center gap-2.5 pl-3 border-l border-slate-200",children:[h.jsx("div",{className:"w-9 h-9 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-700 font-bold text-sm",children:r!=null&&r.full_name?r.full_name.charAt(0):"U"}),h.jsxs("div",{className:"hidden lg:block text-left",children:[h.jsx("p",{className:"text-xs font-bold text-slate-900 leading-tight",children:(r==null?void 0:r.full_name)||"Foydalanuvchi"}),h.jsxs("div",{className:"flex items-center gap-1 mt-0.5",children:[h.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-500"}),h.jsx("span",{className:"text-[10px] text-slate-500 font-medium",children:o})]})]})]})]})]})})})},vy=({onSelectMember:s})=>{var C;const{currentUser:e}=ji(),[t,r]=ve.useState([]),[o,l]=ve.useState(""),[u,p]=ve.useState("Farzand"),[d,f]=ve.useState(""),[g,v]=ve.useState(null),x=async()=>{if(e!=null&&e.id)try{const y=await Ht.getFamily(e.id);y.success&&r(y.members||[])}catch(y){console.error(y)}};ve.useEffect(()=>{x()},[e==null?void 0:e.id]);const M=async()=>{if(o.trim())try{await Ht.addFamilyMember(e.id,{full_name:o.trim(),relation:u,phone:d}),Vt.playSuccessChime(),l(""),f(""),x()}catch(y){alert(y.message)}},E=async y=>{confirm("Oila a'zosini o'chirasizmi?")&&(await Ht.deleteFamilyMember(e.id,y),x())};return h.jsxs("div",{className:"med-card p-5 space-y-4",children:[h.jsx("div",{className:"flex items-center justify-between",children:h.jsxs("div",{children:[h.jsxs("h3",{className:"text-sm font-bold text-slate-900 flex items-center gap-2",children:[h.jsx(fc,{className:"w-4 h-4 text-teal-600"}),"Smart Family Hub"]}),h.jsx("p",{className:"text-[11px] text-slate-500",children:"Bitta profil orqali oila a'zolariga navbat"})]})}),h.jsxs("div",{className:"flex flex-wrap gap-2",children:[h.jsxs("button",{onClick:()=>{v(null),s==null||s(null),Vt.playClick()},className:`filter-pill ${g?"":"active"}`,children:["Men (",(C=e==null?void 0:e.full_name)==null?void 0:C.split(" ")[0],")"]}),t.map(y=>h.jsxs("button",{onClick:()=>{v(y.id),s==null||s(y),Vt.playClick()},className:`filter-pill ${g===y.id?"active":""}`,children:[y.full_name," · ",y.relation]},y.id))]}),h.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs",children:[h.jsx("input",{value:o,onChange:y=>l(y.target.value),placeholder:"F.I.Sh",className:"border border-slate-200 rounded-xl px-3 py-2 sm:col-span-1"}),h.jsxs("select",{value:u,onChange:y=>p(y.target.value),className:"border border-slate-200 rounded-xl px-3 py-2 bg-white",children:[h.jsx("option",{children:"Farzand"}),h.jsx("option",{children:"Ota"}),h.jsx("option",{children:"Ona"}),h.jsx("option",{children:"Turmush o'rtog'i"}),h.jsx("option",{children:"Boshqa"})]}),h.jsx("input",{value:d,onChange:y=>f(y.target.value),placeholder:"Telefon",className:"border border-slate-200 rounded-xl px-3 py-2"}),h.jsxs("button",{onClick:M,className:"btn-primary text-xs py-2",children:[h.jsx(ag,{className:"w-3.5 h-3.5"})," Qo'shish"]})]}),t.length>0&&h.jsx("div",{className:"space-y-1.5",children:t.map(y=>h.jsxs("div",{className:"flex items-center justify-between text-xs bg-slate-50 rounded-lg px-3 py-2",children:[h.jsxs("span",{children:[h.jsx("strong",{children:y.full_name})," · ",y.relation," ",y.phone&&`· ${y.phone}`]}),h.jsx("button",{onClick:()=>E(y.id),className:"text-rose-500 hover:text-rose-700",children:h.jsx(sg,{className:"w-3.5 h-3.5"})})]},y.id))})]})};var zf={};(function s(e,t,r,o){var l=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),u=typeof Path2D=="function"&&typeof DOMMatrix=="function",p=(function(){if(!e.OffscreenCanvas)return!1;try{var D=new OffscreenCanvas(1,1),T=D.getContext("2d");T.fillRect(0,0,1,1);var G=D.transferToImageBitmap();T.createPattern(G,"no-repeat")}catch{return!1}return!0})();function d(){}function f(D){var T=t.exports.Promise,G=T!==void 0?T:e.Promise;return typeof G=="function"?new G(D):(D(d,d),null)}var g=(function(D,T){return{transform:function(G){if(D)return G;if(T.has(G))return T.get(G);var xe=new OffscreenCanvas(G.width,G.height),Ee=xe.getContext("2d");return Ee.drawImage(G,0,0),T.set(G,xe),xe},clear:function(){T.clear()}}})(p,new Map),v=(function(){var D=Math.floor(16.666666666666668),T,G,xe={},Ee=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(T=function(Se){var J=Math.random();return xe[J]=requestAnimationFrame(function le(q){Ee===q||Ee+D-1<q?(Ee=q,delete xe[J],Se()):xe[J]=requestAnimationFrame(le)}),J},G=function(Se){xe[Se]&&cancelAnimationFrame(xe[Se])}):(T=function(Se){return setTimeout(Se,D)},G=function(Se){return clearTimeout(Se)}),{frame:T,cancel:G}})(),x=(function(){var D,T,G={};function xe(Ee){function Se(J,le){Ee.postMessage({options:J||{},callback:le})}Ee.init=function(le){var q=le.transferControlToOffscreen();Ee.postMessage({canvas:q},[q])},Ee.fire=function(le,q,ge){if(T)return Se(le,null),T;var be=Math.random().toString(36).slice(2);return T=f(function(Ae){function it(et){et.data.callback===be&&(delete G[be],Ee.removeEventListener("message",it),T=null,g.clear(),ge(),Ae())}Ee.addEventListener("message",it),Se(le,be),G[be]=it.bind(null,{data:{callback:be}})}),T},Ee.reset=function(){Ee.postMessage({reset:!0});for(var le in G)G[le](),delete G[le]}}return function(){if(D)return D;if(!r&&l){var Ee=["var CONFETTI, SIZE = {}, module = {};","("+s.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{D=new Worker(URL.createObjectURL(new Blob([Ee])))}catch(Se){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",Se),null}xe(D)}return D}})(),M={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function E(D,T){return T?T(D):D}function C(D){return D!=null}function y(D,T,G){return E(D&&C(D[T])?D[T]:M[T],G)}function S(D){return D<0?0:Math.floor(D)}function N(D,T){return Math.floor(Math.random()*(T-D))+D}function L(D){return parseInt(D,16)}function A(D){return D.map(k)}function k(D){var T=String(D).replace(/[^0-9a-f]/gi,"");return T.length<6&&(T=T[0]+T[0]+T[1]+T[1]+T[2]+T[2]),{r:L(T.substring(0,2)),g:L(T.substring(2,4)),b:L(T.substring(4,6))}}function U(D){var T=y(D,"origin",Object);return T.x=y(T,"x",Number),T.y=y(T,"y",Number),T}function O(D){D.width=document.documentElement.clientWidth,D.height=document.documentElement.clientHeight}function w(D){var T=D.getBoundingClientRect();D.width=T.width,D.height=T.height}function I(D){var T=document.createElement("canvas");return T.style.position="fixed",T.style.top="0px",T.style.left="0px",T.style.pointerEvents="none",T.style.zIndex=D,T}function z(D,T,G,xe,Ee,Se,J,le,q){D.save(),D.translate(T,G),D.rotate(Se),D.scale(xe,Ee),D.arc(0,0,1,J,le,q),D.restore()}function B(D){var T=D.angle*(Math.PI/180),G=D.spread*(Math.PI/180);return{x:D.x,y:D.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:D.startVelocity*.5+Math.random()*D.startVelocity,angle2D:-T+(.5*G-Math.random()*G),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:D.color,shape:D.shape,tick:0,totalTicks:D.ticks,decay:D.decay,drift:D.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:D.gravity*3,ovalScalar:.6,scalar:D.scalar,flat:D.flat}}function j(D,T){T.x+=Math.cos(T.angle2D)*T.velocity+T.drift,T.y+=Math.sin(T.angle2D)*T.velocity+T.gravity,T.velocity*=T.decay,T.flat?(T.wobble=0,T.wobbleX=T.x+10*T.scalar,T.wobbleY=T.y+10*T.scalar,T.tiltSin=0,T.tiltCos=0,T.random=1):(T.wobble+=T.wobbleSpeed,T.wobbleX=T.x+10*T.scalar*Math.cos(T.wobble),T.wobbleY=T.y+10*T.scalar*Math.sin(T.wobble),T.tiltAngle+=.1,T.tiltSin=Math.sin(T.tiltAngle),T.tiltCos=Math.cos(T.tiltAngle),T.random=Math.random()+2);var G=T.tick++/T.totalTicks,xe=T.x+T.random*T.tiltCos,Ee=T.y+T.random*T.tiltSin,Se=T.wobbleX+T.random*T.tiltCos,J=T.wobbleY+T.random*T.tiltSin;if(D.fillStyle="rgba("+T.color.r+", "+T.color.g+", "+T.color.b+", "+(1-G)+")",D.beginPath(),u&&T.shape.type==="path"&&typeof T.shape.path=="string"&&Array.isArray(T.shape.matrix))D.fill(V(T.shape.path,T.shape.matrix,T.x,T.y,Math.abs(Se-xe)*.1,Math.abs(J-Ee)*.1,Math.PI/10*T.wobble));else if(T.shape.type==="bitmap"){var le=Math.PI/10*T.wobble,q=Math.abs(Se-xe)*.1,ge=Math.abs(J-Ee)*.1,be=T.shape.bitmap.width*T.scalar,Ae=T.shape.bitmap.height*T.scalar,it=new DOMMatrix([Math.cos(le)*q,Math.sin(le)*q,-Math.sin(le)*ge,Math.cos(le)*ge,T.x,T.y]);it.multiplySelf(new DOMMatrix(T.shape.matrix));var et=D.createPattern(g.transform(T.shape.bitmap),"no-repeat");et.setTransform(it),D.globalAlpha=1-G,D.fillStyle=et,D.fillRect(T.x-be/2,T.y-Ae/2,be,Ae),D.globalAlpha=1}else if(T.shape==="circle")D.ellipse?D.ellipse(T.x,T.y,Math.abs(Se-xe)*T.ovalScalar,Math.abs(J-Ee)*T.ovalScalar,Math.PI/10*T.wobble,0,2*Math.PI):z(D,T.x,T.y,Math.abs(Se-xe)*T.ovalScalar,Math.abs(J-Ee)*T.ovalScalar,Math.PI/10*T.wobble,0,2*Math.PI);else if(T.shape==="star")for(var We=Math.PI/2*3,lt=4*T.scalar,ut=8*T.scalar,Et=T.x,Pt=T.y,It=5,Tt=Math.PI/It;It--;)Et=T.x+Math.cos(We)*ut,Pt=T.y+Math.sin(We)*ut,D.lineTo(Et,Pt),We+=Tt,Et=T.x+Math.cos(We)*lt,Pt=T.y+Math.sin(We)*lt,D.lineTo(Et,Pt),We+=Tt;else D.moveTo(Math.floor(T.x),Math.floor(T.y)),D.lineTo(Math.floor(T.wobbleX),Math.floor(Ee)),D.lineTo(Math.floor(Se),Math.floor(J)),D.lineTo(Math.floor(xe),Math.floor(T.wobbleY));return D.closePath(),D.fill(),T.tick<T.totalTicks}function te(D,T,G,xe,Ee){var Se=T.slice(),J=D.getContext("2d"),le,q,ge=f(function(be){function Ae(){le=q=null,J.clearRect(0,0,xe.width,xe.height),g.clear(),Ee(),be()}function it(){r&&!(xe.width===o.width&&xe.height===o.height)&&(xe.width=D.width=o.width,xe.height=D.height=o.height),!xe.width&&!xe.height&&(G(D),xe.width=D.width,xe.height=D.height),J.clearRect(0,0,xe.width,xe.height),Se=Se.filter(function(et){return j(J,et)}),Se.length?le=v.frame(it):Ae()}le=v.frame(it),q=Ae});return{addFettis:function(be){return Se=Se.concat(be),ge},canvas:D,promise:ge,reset:function(){le&&v.cancel(le),q&&q()}}}function de(D,T){var G=!D,xe=!!y(T||{},"resize"),Ee=!1,Se=y(T,"disableForReducedMotion",Boolean),J=l&&!!y(T||{},"useWorker"),le=J?x():null,q=G?O:w,ge=D&&le?!!D.__confetti_initialized:!1,be=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,Ae;function it(We,lt,ut){for(var Et=y(We,"particleCount",S),Pt=y(We,"angle",Number),It=y(We,"spread",Number),Tt=y(We,"startVelocity",Number),Dt=y(We,"decay",Number),Wt=y(We,"gravity",Number),Q=y(We,"drift",Number),cn=y(We,"colors",A),At=y(We,"ticks",Number),F=y(We,"shapes"),b=y(We,"scalar"),ie=!!y(We,"flat"),ce=U(We),pe=Et,Re=[],De=D.width*ce.x,me=D.height*ce.y;pe--;)Re.push(B({x:De,y:me,angle:Pt,spread:It,startVelocity:Tt,color:cn[pe%cn.length],shape:F[N(0,F.length)],ticks:At,decay:Dt,gravity:Wt,drift:Q,scalar:b,flat:ie}));return Ae?Ae.addFettis(Re):(Ae=te(D,Re,q,lt,ut),Ae.promise)}function et(We){var lt=Se||y(We,"disableForReducedMotion",Boolean),ut=y(We,"zIndex",Number);if(lt&&be)return f(function(Tt){Tt()});G&&Ae?D=Ae.canvas:G&&!D&&(D=I(ut),document.body.appendChild(D)),xe&&!ge&&q(D);var Et={width:D.width,height:D.height};le&&!ge&&le.init(D),ge=!0,le&&(D.__confetti_initialized=!0);function Pt(){if(le){var Tt={getBoundingClientRect:function(){if(!G)return D.getBoundingClientRect()}};q(Tt),le.postMessage({resize:{width:Tt.width,height:Tt.height}});return}Et.width=Et.height=null}function It(){Ae=null,xe&&(Ee=!1,e.removeEventListener("resize",Pt)),G&&D&&(document.body.contains(D)&&document.body.removeChild(D),D=null,ge=!1)}return xe&&!Ee&&(Ee=!0,e.addEventListener("resize",Pt,!1)),le?le.fire(We,Et,It):it(We,Et,It)}return et.reset=function(){le&&le.reset(),Ae&&Ae.reset()},et}var $;function Y(){return $||($=de(null,{useWorker:!0,resize:!0})),$}function V(D,T,G,xe,Ee,Se,J){var le=new Path2D(D),q=new Path2D;q.addPath(le,new DOMMatrix(T));var ge=new Path2D;return ge.addPath(q,new DOMMatrix([Math.cos(J)*Ee,Math.sin(J)*Ee,-Math.sin(J)*Se,Math.cos(J)*Se,G,xe])),ge}function W(D){if(!u)throw new Error("path confetti are not supported in this browser");var T,G;typeof D=="string"?T=D:(T=D.path,G=D.matrix);var xe=new Path2D(T),Ee=document.createElement("canvas"),Se=Ee.getContext("2d");if(!G){for(var J=1e3,le=J,q=J,ge=0,be=0,Ae,it,et=0;et<J;et+=2)for(var We=0;We<J;We+=2)Se.isPointInPath(xe,et,We,"nonzero")&&(le=Math.min(le,et),q=Math.min(q,We),ge=Math.max(ge,et),be=Math.max(be,We));Ae=ge-le,it=be-q;var lt=10,ut=Math.min(lt/Ae,lt/it);G=[ut,0,0,ut,-Math.round(Ae/2+le)*ut,-Math.round(it/2+q)*ut]}return{type:"path",path:T,matrix:G}}function re(D){var T,G=1,xe="#000000",Ee='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof D=="string"?T=D:(T=D.text,G="scalar"in D?D.scalar:G,Ee="fontFamily"in D?D.fontFamily:Ee,xe="color"in D?D.color:xe);var Se=10*G,J=""+Se+"px "+Ee,le=new OffscreenCanvas(Se,Se),q=le.getContext("2d");q.font=J;var ge=q.measureText(T),be=Math.ceil(ge.actualBoundingBoxRight+ge.actualBoundingBoxLeft),Ae=Math.ceil(ge.actualBoundingBoxAscent+ge.actualBoundingBoxDescent),it=2,et=ge.actualBoundingBoxLeft+it,We=ge.actualBoundingBoxAscent+it;be+=it+it,Ae+=it+it,le=new OffscreenCanvas(be,Ae),q=le.getContext("2d"),q.font=J,q.fillStyle=xe,q.fillText(T,et,We);var lt=1/G;return{type:"bitmap",bitmap:le.transferToImageBitmap(),matrix:[lt,0,0,lt,-be*lt/2,-Ae*lt/2]}}t.exports=function(){return Y().apply(this,arguments)},t.exports.reset=function(){Y().reset()},t.exports.create=de,t.exports.shapeFromPath=W,t.exports.shapeFromText=re})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),zf,!1);const mo=zf.exports;zf.exports.create;const Ja=[{q:"Kuniga kamida necha stakan suv ichish tavsiya etiladi?",options:["2-3","6-8","12-15"],correct:1,tip:"6–8 stakan suv — kunlik norma."},{q:"Qon bosimi 140/90 dan yuqori bo'lsa kimga murojaat qilish kerak?",options:["Stomatolog","Kardiolog","Oftalmolog"],correct:1,tip:"Yuqori qon bosimi — kardiolog."},{q:"MedQueue da elektron retsept kodi qanday boshlanadi?",options:["QR-","RX-","MQ-"],correct:1,tip:"Elektron retsept: RX-...."}],_y=[{id:1,title:"1 daqiqa: Qon bosimini nazorat",dur:"1:00"},{id:2,title:"1 daqiqa: Navbatda stressni kamaytirish",dur:"1:00"},{id:3,title:"1 daqiqa: Antibiotiklarni to'g'ri ichish",dur:"0:58"}],yy=()=>{const{currentUser:s}=ji(),[e,t]=ve.useState(0),[r,o]=ve.useState(0),[l,u]=ve.useState(!1),[p,d]=ve.useState(""),f=async()=>{if(s!=null&&s.id)try{const v=await Ht.getMedCoins(s.id);v.success&&t(v.balance)}catch{t(s.medcoins||0)}};ve.useEffect(()=>{f()},[s==null?void 0:s.id]);const g=async v=>{const x=Ja[r],M=v===x.correct;if(d(M?`✅ +15 MedCoins · ${x.tip}`:`❌ ${x.tip}`),M){Vt.playSuccessChime();try{const E=await Ht.awardMedCoins(s.id,{amount:15,reason:`Health Quiz: ${x.q.slice(0,40)}`});E.success&&t(E.balance),mo({particleCount:40,spread:50,origin:{y:.7}})}catch{t(C=>C+15)}}else Vt.playClick();setTimeout(()=>{d(""),r+1>=Ja.length?u(!0):o(r+1)},1200)};return h.jsxs("div",{className:"med-card p-5 space-y-4",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsxs("div",{children:[h.jsxs("h3",{className:"text-sm font-bold text-slate-900 flex items-center gap-2",children:[h.jsx(y_,{className:"w-4 h-4 text-amber-500"}),"Edutainment · Health Quiz"]}),h.jsx("p",{className:"text-[11px] text-slate-500",children:"O'ynang, MedCoins yiging, 1 daqiqalik podkast tinglang"})]}),h.jsxs("div",{className:"bg-amber-50 border border-amber-200 text-amber-800 px-3 py-1.5 rounded-xl text-xs font-black",children:[e," MC"]})]}),l?h.jsxs("div",{className:"text-center py-4 space-y-2",children:[h.jsx(tc,{className:"w-8 h-8 text-emerald-500 mx-auto"}),h.jsx("p",{className:"text-sm font-bold text-slate-800",children:"Quiz yakunlandi!"}),h.jsx("button",{onClick:()=>{u(!1),o(0)},className:"btn-secondary text-xs",children:"Qayta o'ynash"})]}):h.jsxs("div",{className:"space-y-3",children:[h.jsxs("p",{className:"text-xs font-bold text-slate-800",children:[r+1,"/",Ja.length,". ",Ja[r].q]}),h.jsx("div",{className:"grid gap-2",children:Ja[r].options.map((v,x)=>h.jsx("button",{onClick:()=>g(x),className:"text-left text-xs px-3 py-2.5 rounded-xl border border-slate-200 hover:border-teal-400 hover:bg-teal-50 transition-all",children:v},v))}),p&&h.jsx("p",{className:"text-xs font-semibold text-slate-600",children:p})]}),h.jsxs("div",{className:"border-t border-slate-100 pt-3 space-y-2",children:[h.jsxs("p",{className:"text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1",children:[h.jsx(A_,{className:"w-3.5 h-3.5"})," 1 daqiqalik podkastlar"]}),_y.map(v=>h.jsxs("button",{onClick:()=>{Vt.playNeonBlip(),Vt.speak(v.title)},className:"w-full flex items-center justify-between text-xs bg-slate-50 hover:bg-sky-50 rounded-lg px-3 py-2 border border-slate-100",children:[h.jsx("span",{className:"font-medium text-slate-700",children:v.title}),h.jsx("span",{className:"font-mono text-slate-400",children:v.dur})]},v.id))]})]})};var Sy=Object.defineProperty,nc=Object.getOwnPropertySymbols,lg=Object.prototype.hasOwnProperty,cg=Object.prototype.propertyIsEnumerable,zm=(s,e,t)=>e in s?Sy(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t,zd=(s,e)=>{for(var t in e||(e={}))lg.call(e,t)&&zm(s,t,e[t]);if(nc)for(var t of nc(e))cg.call(e,t)&&zm(s,t,e[t]);return s},Vd=(s,e)=>{var t={};for(var r in s)lg.call(s,r)&&e.indexOf(r)<0&&(t[r]=s[r]);if(s!=null&&nc)for(var r of nc(s))e.indexOf(r)<0&&cg.call(s,r)&&(t[r]=s[r]);return t};/**
 * @license QR Code generator library (TypeScript)
 * Copyright (c) Project Nayuki.
 * SPDX-License-Identifier: MIT
 */var hs;(s=>{const e=class Mt{constructor(d,f,g,v){if(this.version=d,this.errorCorrectionLevel=f,this.modules=[],this.isFunction=[],d<Mt.MIN_VERSION||d>Mt.MAX_VERSION)throw new RangeError("Version value out of range");if(v<-1||v>7)throw new RangeError("Mask value out of range");this.size=d*4+17;let x=[];for(let E=0;E<this.size;E++)x.push(!1);for(let E=0;E<this.size;E++)this.modules.push(x.slice()),this.isFunction.push(x.slice());this.drawFunctionPatterns();const M=this.addEccAndInterleave(g);if(this.drawCodewords(M),v==-1){let E=1e9;for(let C=0;C<8;C++){this.applyMask(C),this.drawFormatBits(C);const y=this.getPenaltyScore();y<E&&(v=C,E=y),this.applyMask(C)}}o(0<=v&&v<=7),this.mask=v,this.applyMask(v),this.drawFormatBits(v),this.isFunction=[]}static encodeText(d,f){const g=s.QrSegment.makeSegments(d);return Mt.encodeSegments(g,f)}static encodeBinary(d,f){const g=s.QrSegment.makeBytes(d);return Mt.encodeSegments([g],f)}static encodeSegments(d,f,g=1,v=40,x=-1,M=!0){if(!(Mt.MIN_VERSION<=g&&g<=v&&v<=Mt.MAX_VERSION)||x<-1||x>7)throw new RangeError("Invalid value");let E,C;for(E=g;;E++){const L=Mt.getNumDataCodewords(E,f)*8,A=u.getTotalBits(d,E);if(A<=L){C=A;break}if(E>=v)throw new RangeError("Data too long")}for(const L of[Mt.Ecc.MEDIUM,Mt.Ecc.QUARTILE,Mt.Ecc.HIGH])M&&C<=Mt.getNumDataCodewords(E,L)*8&&(f=L);let y=[];for(const L of d){t(L.mode.modeBits,4,y),t(L.numChars,L.mode.numCharCountBits(E),y);for(const A of L.getData())y.push(A)}o(y.length==C);const S=Mt.getNumDataCodewords(E,f)*8;o(y.length<=S),t(0,Math.min(4,S-y.length),y),t(0,(8-y.length%8)%8,y),o(y.length%8==0);for(let L=236;y.length<S;L^=253)t(L,8,y);let N=[];for(;N.length*8<y.length;)N.push(0);return y.forEach((L,A)=>N[A>>>3]|=L<<7-(A&7)),new Mt(E,f,N,x)}getModule(d,f){return 0<=d&&d<this.size&&0<=f&&f<this.size&&this.modules[f][d]}getModules(){return this.modules}drawFunctionPatterns(){for(let g=0;g<this.size;g++)this.setFunctionModule(6,g,g%2==0),this.setFunctionModule(g,6,g%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const d=this.getAlignmentPatternPositions(),f=d.length;for(let g=0;g<f;g++)for(let v=0;v<f;v++)g==0&&v==0||g==0&&v==f-1||g==f-1&&v==0||this.drawAlignmentPattern(d[g],d[v]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(d){const f=this.errorCorrectionLevel.formatBits<<3|d;let g=f;for(let x=0;x<10;x++)g=g<<1^(g>>>9)*1335;const v=(f<<10|g)^21522;o(v>>>15==0);for(let x=0;x<=5;x++)this.setFunctionModule(8,x,r(v,x));this.setFunctionModule(8,7,r(v,6)),this.setFunctionModule(8,8,r(v,7)),this.setFunctionModule(7,8,r(v,8));for(let x=9;x<15;x++)this.setFunctionModule(14-x,8,r(v,x));for(let x=0;x<8;x++)this.setFunctionModule(this.size-1-x,8,r(v,x));for(let x=8;x<15;x++)this.setFunctionModule(8,this.size-15+x,r(v,x));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let d=this.version;for(let g=0;g<12;g++)d=d<<1^(d>>>11)*7973;const f=this.version<<12|d;o(f>>>18==0);for(let g=0;g<18;g++){const v=r(f,g),x=this.size-11+g%3,M=Math.floor(g/3);this.setFunctionModule(x,M,v),this.setFunctionModule(M,x,v)}}drawFinderPattern(d,f){for(let g=-4;g<=4;g++)for(let v=-4;v<=4;v++){const x=Math.max(Math.abs(v),Math.abs(g)),M=d+v,E=f+g;0<=M&&M<this.size&&0<=E&&E<this.size&&this.setFunctionModule(M,E,x!=2&&x!=4)}}drawAlignmentPattern(d,f){for(let g=-2;g<=2;g++)for(let v=-2;v<=2;v++)this.setFunctionModule(d+v,f+g,Math.max(Math.abs(v),Math.abs(g))!=1)}setFunctionModule(d,f,g){this.modules[f][d]=g,this.isFunction[f][d]=!0}addEccAndInterleave(d){const f=this.version,g=this.errorCorrectionLevel;if(d.length!=Mt.getNumDataCodewords(f,g))throw new RangeError("Invalid argument");const v=Mt.NUM_ERROR_CORRECTION_BLOCKS[g.ordinal][f],x=Mt.ECC_CODEWORDS_PER_BLOCK[g.ordinal][f],M=Math.floor(Mt.getNumRawDataModules(f)/8),E=v-M%v,C=Math.floor(M/v);let y=[];const S=Mt.reedSolomonComputeDivisor(x);for(let L=0,A=0;L<v;L++){let k=d.slice(A,A+C-x+(L<E?0:1));A+=k.length;const U=Mt.reedSolomonComputeRemainder(k,S);L<E&&k.push(0),y.push(k.concat(U))}let N=[];for(let L=0;L<y[0].length;L++)y.forEach((A,k)=>{(L!=C-x||k>=E)&&N.push(A[L])});return o(N.length==M),N}drawCodewords(d){if(d.length!=Math.floor(Mt.getNumRawDataModules(this.version)/8))throw new RangeError("Invalid argument");let f=0;for(let g=this.size-1;g>=1;g-=2){g==6&&(g=5);for(let v=0;v<this.size;v++)for(let x=0;x<2;x++){const M=g-x,C=(g+1&2)==0?this.size-1-v:v;!this.isFunction[C][M]&&f<d.length*8&&(this.modules[C][M]=r(d[f>>>3],7-(f&7)),f++)}}o(f==d.length*8)}applyMask(d){if(d<0||d>7)throw new RangeError("Mask value out of range");for(let f=0;f<this.size;f++)for(let g=0;g<this.size;g++){let v;switch(d){case 0:v=(g+f)%2==0;break;case 1:v=f%2==0;break;case 2:v=g%3==0;break;case 3:v=(g+f)%3==0;break;case 4:v=(Math.floor(g/3)+Math.floor(f/2))%2==0;break;case 5:v=g*f%2+g*f%3==0;break;case 6:v=(g*f%2+g*f%3)%2==0;break;case 7:v=((g+f)%2+g*f%3)%2==0;break;default:throw new Error("Unreachable")}!this.isFunction[f][g]&&v&&(this.modules[f][g]=!this.modules[f][g])}}getPenaltyScore(){let d=0;for(let x=0;x<this.size;x++){let M=!1,E=0,C=[0,0,0,0,0,0,0];for(let y=0;y<this.size;y++)this.modules[x][y]==M?(E++,E==5?d+=Mt.PENALTY_N1:E>5&&d++):(this.finderPenaltyAddHistory(E,C),M||(d+=this.finderPenaltyCountPatterns(C)*Mt.PENALTY_N3),M=this.modules[x][y],E=1);d+=this.finderPenaltyTerminateAndCount(M,E,C)*Mt.PENALTY_N3}for(let x=0;x<this.size;x++){let M=!1,E=0,C=[0,0,0,0,0,0,0];for(let y=0;y<this.size;y++)this.modules[y][x]==M?(E++,E==5?d+=Mt.PENALTY_N1:E>5&&d++):(this.finderPenaltyAddHistory(E,C),M||(d+=this.finderPenaltyCountPatterns(C)*Mt.PENALTY_N3),M=this.modules[y][x],E=1);d+=this.finderPenaltyTerminateAndCount(M,E,C)*Mt.PENALTY_N3}for(let x=0;x<this.size-1;x++)for(let M=0;M<this.size-1;M++){const E=this.modules[x][M];E==this.modules[x][M+1]&&E==this.modules[x+1][M]&&E==this.modules[x+1][M+1]&&(d+=Mt.PENALTY_N2)}let f=0;for(const x of this.modules)f=x.reduce((M,E)=>M+(E?1:0),f);const g=this.size*this.size,v=Math.ceil(Math.abs(f*20-g*10)/g)-1;return o(0<=v&&v<=9),d+=v*Mt.PENALTY_N4,o(0<=d&&d<=2568888),d}getAlignmentPatternPositions(){if(this.version==1)return[];{const d=Math.floor(this.version/7)+2,f=this.version==32?26:Math.ceil((this.version*4+4)/(d*2-2))*2;let g=[6];for(let v=this.size-7;g.length<d;v-=f)g.splice(1,0,v);return g}}static getNumRawDataModules(d){if(d<Mt.MIN_VERSION||d>Mt.MAX_VERSION)throw new RangeError("Version number out of range");let f=(16*d+128)*d+64;if(d>=2){const g=Math.floor(d/7)+2;f-=(25*g-10)*g-55,d>=7&&(f-=36)}return o(208<=f&&f<=29648),f}static getNumDataCodewords(d,f){return Math.floor(Mt.getNumRawDataModules(d)/8)-Mt.ECC_CODEWORDS_PER_BLOCK[f.ordinal][d]*Mt.NUM_ERROR_CORRECTION_BLOCKS[f.ordinal][d]}static reedSolomonComputeDivisor(d){if(d<1||d>255)throw new RangeError("Degree out of range");let f=[];for(let v=0;v<d-1;v++)f.push(0);f.push(1);let g=1;for(let v=0;v<d;v++){for(let x=0;x<f.length;x++)f[x]=Mt.reedSolomonMultiply(f[x],g),x+1<f.length&&(f[x]^=f[x+1]);g=Mt.reedSolomonMultiply(g,2)}return f}static reedSolomonComputeRemainder(d,f){let g=f.map(v=>0);for(const v of d){const x=v^g.shift();g.push(0),f.forEach((M,E)=>g[E]^=Mt.reedSolomonMultiply(M,x))}return g}static reedSolomonMultiply(d,f){if(d>>>8||f>>>8)throw new RangeError("Byte out of range");let g=0;for(let v=7;v>=0;v--)g=g<<1^(g>>>7)*285,g^=(f>>>v&1)*d;return o(g>>>8==0),g}finderPenaltyCountPatterns(d){const f=d[1];o(f<=this.size*3);const g=f>0&&d[2]==f&&d[3]==f*3&&d[4]==f&&d[5]==f;return(g&&d[0]>=f*4&&d[6]>=f?1:0)+(g&&d[6]>=f*4&&d[0]>=f?1:0)}finderPenaltyTerminateAndCount(d,f,g){return d&&(this.finderPenaltyAddHistory(f,g),f=0),f+=this.size,this.finderPenaltyAddHistory(f,g),this.finderPenaltyCountPatterns(g)}finderPenaltyAddHistory(d,f){f[0]==0&&(d+=this.size),f.pop(),f.unshift(d)}};e.MIN_VERSION=1,e.MAX_VERSION=40,e.PENALTY_N1=3,e.PENALTY_N2=3,e.PENALTY_N3=40,e.PENALTY_N4=10,e.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],e.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],s.QrCode=e;function t(p,d,f){if(d<0||d>31||p>>>d)throw new RangeError("Value out of range");for(let g=d-1;g>=0;g--)f.push(p>>>g&1)}function r(p,d){return(p>>>d&1)!=0}function o(p){if(!p)throw new Error("Assertion error")}const l=class on{constructor(d,f,g){if(this.mode=d,this.numChars=f,this.bitData=g,f<0)throw new RangeError("Invalid argument");this.bitData=g.slice()}static makeBytes(d){let f=[];for(const g of d)t(g,8,f);return new on(on.Mode.BYTE,d.length,f)}static makeNumeric(d){if(!on.isNumeric(d))throw new RangeError("String contains non-numeric characters");let f=[];for(let g=0;g<d.length;){const v=Math.min(d.length-g,3);t(parseInt(d.substring(g,g+v),10),v*3+1,f),g+=v}return new on(on.Mode.NUMERIC,d.length,f)}static makeAlphanumeric(d){if(!on.isAlphanumeric(d))throw new RangeError("String contains unencodable characters in alphanumeric mode");let f=[],g;for(g=0;g+2<=d.length;g+=2){let v=on.ALPHANUMERIC_CHARSET.indexOf(d.charAt(g))*45;v+=on.ALPHANUMERIC_CHARSET.indexOf(d.charAt(g+1)),t(v,11,f)}return g<d.length&&t(on.ALPHANUMERIC_CHARSET.indexOf(d.charAt(g)),6,f),new on(on.Mode.ALPHANUMERIC,d.length,f)}static makeSegments(d){return d==""?[]:on.isNumeric(d)?[on.makeNumeric(d)]:on.isAlphanumeric(d)?[on.makeAlphanumeric(d)]:[on.makeBytes(on.toUtf8ByteArray(d))]}static makeEci(d){let f=[];if(d<0)throw new RangeError("ECI assignment value out of range");if(d<128)t(d,8,f);else if(d<16384)t(2,2,f),t(d,14,f);else if(d<1e6)t(6,3,f),t(d,21,f);else throw new RangeError("ECI assignment value out of range");return new on(on.Mode.ECI,0,f)}static isNumeric(d){return on.NUMERIC_REGEX.test(d)}static isAlphanumeric(d){return on.ALPHANUMERIC_REGEX.test(d)}getData(){return this.bitData.slice()}static getTotalBits(d,f){let g=0;for(const v of d){const x=v.mode.numCharCountBits(f);if(v.numChars>=1<<x)return 1/0;g+=4+x+v.bitData.length}return g}static toUtf8ByteArray(d){d=encodeURI(d);let f=[];for(let g=0;g<d.length;g++)d.charAt(g)!="%"?f.push(d.charCodeAt(g)):(f.push(parseInt(d.substring(g+1,g+3),16)),g+=2);return f}};l.NUMERIC_REGEX=/^[0-9]*$/,l.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,l.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";let u=l;s.QrSegment=l})(hs||(hs={}));(s=>{(e=>{const t=class{constructor(o,l){this.ordinal=o,this.formatBits=l}};t.LOW=new t(0,1),t.MEDIUM=new t(1,0),t.QUARTILE=new t(2,3),t.HIGH=new t(3,2),e.Ecc=t})(s.QrCode||(s.QrCode={}))})(hs||(hs={}));(s=>{(e=>{const t=class{constructor(o,l){this.modeBits=o,this.numBitsCharCount=l}numCharCountBits(o){return this.numBitsCharCount[Math.floor((o+7)/17)]}};t.NUMERIC=new t(1,[10,12,14]),t.ALPHANUMERIC=new t(2,[9,11,13]),t.BYTE=new t(4,[8,16,16]),t.KANJI=new t(8,[8,10,12]),t.ECI=new t(7,[0,0,0]),e.Mode=t})(s.QrSegment||(s.QrSegment={}))})(hs||(hs={}));var sa=hs;/**
 * @license qrcode.react
 * Copyright (c) Paul O'Shannessy
 * SPDX-License-Identifier: ISC
 */var My={L:sa.QrCode.Ecc.LOW,M:sa.QrCode.Ecc.MEDIUM,Q:sa.QrCode.Ecc.QUARTILE,H:sa.QrCode.Ecc.HIGH},ug=128,dg="L",fg="#FFFFFF",hg="#000000",pg=!1,mg=1,Ey=4,wy=0,by=.1;function gg(s,e=0){const t=[];return s.forEach(function(r,o){let l=null;r.forEach(function(u,p){if(!u&&l!==null){t.push(`M${l+e} ${o+e}h${p-l}v1H${l+e}z`),l=null;return}if(p===r.length-1){if(!u)return;l===null?t.push(`M${p+e},${o+e} h1v1H${p+e}z`):t.push(`M${l+e},${o+e} h${p+1-l}v1H${l+e}z`);return}u&&l===null&&(l=p)})}),t.join("")}function xg(s,e){return s.slice().map((t,r)=>r<e.y||r>=e.y+e.h?t:t.map((o,l)=>l<e.x||l>=e.x+e.w?o:!1))}function Ty(s,e,t,r){if(r==null)return null;const o=s.length+t*2,l=Math.floor(e*by),u=o/e,p=(r.width||l)*u,d=(r.height||l)*u,f=r.x==null?s.length/2-p/2:r.x*u,g=r.y==null?s.length/2-d/2:r.y*u,v=r.opacity==null?1:r.opacity;let x=null;if(r.excavate){let E=Math.floor(f),C=Math.floor(g),y=Math.ceil(p+f-E),S=Math.ceil(d+g-C);x={x:E,y:C,w:y,h:S}}const M=r.crossOrigin;return{x:f,y:g,h:d,w:p,excavation:x,opacity:v,crossOrigin:M}}function Ay(s,e){return e!=null?Math.max(Math.floor(e),0):s?Ey:wy}function vg({value:s,level:e,minVersion:t,includeMargin:r,marginSize:o,imageSettings:l,size:u,boostLevel:p}){let d=hn.useMemo(()=>{const E=(Array.isArray(s)?s:[s]).reduce((C,y)=>(C.push(...sa.QrSegment.makeSegments(y)),C),[]);return sa.QrCode.encodeSegments(E,My[e],t,void 0,void 0,p)},[s,e,t,p]);const{cells:f,margin:g,numCells:v,calculatedImageSettings:x}=hn.useMemo(()=>{let M=d.getModules();const E=Ay(r,o),C=M.length+E*2,y=Ty(M,u,E,l);return{cells:M,margin:E,numCells:C,calculatedImageSettings:y}},[d,u,l,r,o]);return{qrcode:d,margin:g,cells:f,numCells:v,calculatedImageSettings:x}}var Cy=(function(){try{new Path2D().addPath(new Path2D)}catch{return!1}return!0})(),Ry=hn.forwardRef(function(e,t){const r=e,{value:o,size:l=ug,level:u=dg,bgColor:p=fg,fgColor:d=hg,includeMargin:f=pg,minVersion:g=mg,boostLevel:v,marginSize:x,imageSettings:M}=r,C=Vd(r,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","marginSize","imageSettings"]),{style:y}=C,S=Vd(C,["style"]),N=M==null?void 0:M.src,L=hn.useRef(null),A=hn.useRef(null),k=hn.useCallback(de=>{L.current=de,typeof t=="function"?t(de):t&&(t.current=de)},[t]),[U,O]=hn.useState(!1),{margin:w,cells:I,numCells:z,calculatedImageSettings:B}=vg({value:o,level:u,minVersion:g,boostLevel:v,includeMargin:f,marginSize:x,imageSettings:M,size:l});hn.useEffect(()=>{if(L.current!=null){const de=L.current,$=de.getContext("2d");if(!$)return;let Y=I;const V=A.current,W=B!=null&&V!==null&&V.complete&&V.naturalHeight!==0&&V.naturalWidth!==0;W&&B.excavation!=null&&(Y=xg(I,B.excavation));const re=window.devicePixelRatio||1;de.height=de.width=l*re;const D=l/z*re;$.scale(D,D),$.fillStyle=p,$.fillRect(0,0,z,z),$.fillStyle=d,Cy?$.fill(new Path2D(gg(Y,w))):I.forEach(function(T,G){T.forEach(function(xe,Ee){xe&&$.fillRect(Ee+w,G+w,1,1)})}),B&&($.globalAlpha=B.opacity),W&&$.drawImage(V,B.x+w,B.y+w,B.w,B.h)}}),hn.useEffect(()=>{O(!1)},[N]);const j=zd({height:l,width:l},y);let te=null;return N!=null&&(te=hn.createElement("img",{src:N,key:N,style:{display:"none"},onLoad:()=>{O(!0)},ref:A,crossOrigin:B==null?void 0:B.crossOrigin})),hn.createElement(hn.Fragment,null,hn.createElement("canvas",zd({style:j,height:l,width:l,ref:k,role:"img"},S)),te)});Ry.displayName="QRCodeCanvas";var hc=hn.forwardRef(function(e,t){const r=e,{value:o,size:l=ug,level:u=dg,bgColor:p=fg,fgColor:d=hg,includeMargin:f=pg,minVersion:g=mg,boostLevel:v,title:x,marginSize:M,imageSettings:E}=r,C=Vd(r,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","title","marginSize","imageSettings"]),{margin:y,cells:S,numCells:N,calculatedImageSettings:L}=vg({value:o,level:u,minVersion:g,boostLevel:v,includeMargin:f,marginSize:M,imageSettings:E,size:l});let A=S,k=null;E!=null&&L!=null&&(L.excavation!=null&&(A=xg(S,L.excavation)),k=hn.createElement("image",{href:E.src,height:L.h,width:L.w,x:L.x+y,y:L.y+y,preserveAspectRatio:"none",opacity:L.opacity,crossOrigin:L.crossOrigin}));const U=gg(A,y);return hn.createElement("svg",zd({height:l,width:l,viewBox:`0 0 ${N} ${N}`,ref:t,role:"img"},C),!!x&&hn.createElement("title",null,x),hn.createElement("path",{fill:p,d:`M0,0 h${N}v${N}H0z`,shapeRendering:"crispEdges"}),hn.createElement("path",{fill:d,d:U,shapeRendering:"crispEdges"}),k)});hc.displayName="QRCodeSVG";const Ny=({ticket:s,onCancel:e,onRefresh:t})=>{if(!s)return null;const r=s.status==="called",o=s.status==="in_progress",l=s.status==="waiting";s.status;const u=async()=>{if(confirm("Haqiqatan ham navbatni bekor qilmoqchimisiz?"))try{await Ht.cancelTicket(s.id),t&&t()}catch(p){alert("Xatolik: "+p.message)}};return h.jsxs("div",{className:`med-card relative overflow-hidden transition-all ${r?"ring-4 ring-emerald-500 bg-gradient-to-br from-emerald-50 via-white to-sky-50 shadow-xl shadow-emerald-500/10":o?"ring-2 ring-sky-500 bg-sky-50/50":"border-slate-200"}`,children:[r&&h.jsxs("div",{className:"bg-emerald-600 text-white px-4 py-2 text-xs font-bold flex items-center justify-between animate-pulse",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(i_,{className:"w-4 h-4"}),h.jsx("span",{children:"SIZNING NAVBATINGIZ KELDI! QABULGA KIRING"})]}),h.jsxs("span",{className:"bg-white text-emerald-700 px-2 py-0.5 rounded text-[11px] font-black",children:[s.room_number,"-XONA"]})]}),h.jsxs("div",{className:"p-6",children:[h.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5",children:[h.jsxs("div",{className:"flex items-start gap-4",children:[h.jsxs("div",{className:"bg-gradient-to-tr from-sky-600 to-teal-600 text-white px-4 py-3 rounded-2xl text-center shadow-md shadow-sky-500/20 min-w-[90px]",children:[h.jsx("span",{className:"text-[10px] font-medium uppercase tracking-wider text-sky-100 block",children:"Chipta"}),h.jsx("span",{className:"text-2xl font-black font-mono tracking-tight",children:s.ticket_number})]}),h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("span",{className:`px-2.5 py-0.5 rounded-full text-xs font-bold ${r?"bg-emerald-100 text-emerald-800":o?"bg-sky-100 text-sky-800":l?"bg-amber-100 text-amber-800":"bg-slate-100 text-slate-700"}`,children:r?"🟢 QABULGA CHAQIRILDI":o?"🔵 QABUL DAVOM ETMOQDA":l?"🟡 NAVBATDA KUTILMOQDA":"⚪ YAKUNLANDI"}),h.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["ID: #",s.id.slice(-5)]})]}),h.jsx("h3",{className:"text-lg font-bold text-slate-900 mt-1",children:s.doctor_name}),h.jsxs("p",{className:"text-xs text-slate-500 font-medium",children:[s.specialty," • ",s.clinic_name]})]})]}),h.jsxs("div",{className:"flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200/80",children:[h.jsxs("div",{className:"text-center px-2",children:[h.jsx("span",{className:"text-[11px] text-slate-500 font-medium block",children:"Xona raqami"}),h.jsx("span",{className:"text-base font-bold text-slate-900",children:s.room_number})]}),h.jsx("div",{className:"h-8 w-px bg-slate-200"}),h.jsxs("div",{className:"text-center px-2",children:[h.jsx("span",{className:"text-[11px] text-slate-500 font-medium block",children:"Sizdan oldin"}),h.jsxs("span",{className:"text-base font-extrabold text-sky-600",children:[s.people_ahead!==void 0?s.people_ahead:Math.max(0,(s.queue_position||1)-1)," kishi"]})]}),h.jsx("div",{className:"h-8 w-px bg-slate-200"}),h.jsxs("div",{className:"text-center px-2",children:[h.jsx("span",{className:"text-[11px] text-slate-500 font-medium block",children:"Taxminiy kutish"}),h.jsxs("span",{className:"text-base font-bold text-slate-900 flex items-center justify-center gap-1",children:[h.jsx(Of,{className:"w-3.5 h-3.5 text-slate-400"}),"~",s.estimated_wait_minutes||5," daqiqa"]})]})]})]}),h.jsxs("div",{className:"pt-4 flex flex-col sm:flex-row items-center justify-between gap-4",children:[h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsx("div",{className:"p-1 bg-white border border-slate-200 rounded-lg shadow-sm",children:h.jsx(hc,{value:`MEDQUEUE:${s.ticket_number}:${s.id}`,size:44})}),h.jsxs("div",{children:[h.jsx("p",{className:"text-xs font-semibold text-slate-700",children:"Raqamli Chipta QR kodi"}),h.jsx("p",{className:"text-[11px] text-slate-400",children:"Klinika terminalida skanerlash uchun"})]})]}),h.jsx("div",{className:"flex items-center gap-2 w-full sm:w-auto justify-end",children:l&&h.jsxs("button",{onClick:u,className:"btn-danger-outline text-xs",children:[h.jsx(x_,{className:"w-4 h-4"}),"Navbatni bekor qilish"]})})]})]})]})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vf="185",Py=0,Vm=1,Ly=2,Yl=1,Dy=2,lo=3,Fr=0,Zn=1,mi=2,ar=0,oa=1,ua=2,Hm=3,Gm=4,Iy=5,ls=100,Uy=101,ky=102,Fy=103,Oy=104,By=200,zy=201,Vy=202,Hy=203,Hd=204,Gd=205,Gy=206,jy=207,Wy=208,Xy=209,qy=210,$y=211,Yy=212,Ky=213,Zy=214,jd=0,Wd=1,Xd=2,da=3,qd=4,$d=5,Yd=6,Kd=7,_g=0,Qy=1,Jy=2,Bi=0,yg=1,Sg=2,Mg=3,Eg=4,wg=5,bg=6,Tg=7,Ag=300,ps=301,fa=302,id=303,rd=304,pc=306,Zd=1e3,sr=1001,Qd=1002,Tn=1003,e1=1004,El=1005,Un=1006,sd=1007,ds=1008,ri=1009,Cg=1010,Rg=1011,fo=1012,Hf=1013,Hi=1014,Fi=1015,lr=1016,Gf=1017,jf=1018,ho=1020,Ng=35902,Pg=35899,Lg=1021,Dg=1022,Ci=1023,cr=1026,fs=1027,Ig=1028,Wf=1029,ms=1030,Xf=1031,qf=1033,Kl=33776,Zl=33777,Ql=33778,Jl=33779,Jd=35840,ef=35841,tf=35842,nf=35843,rf=36196,sf=37492,af=37496,of=37488,lf=37489,ic=37490,cf=37491,uf=37808,df=37809,ff=37810,hf=37811,pf=37812,mf=37813,gf=37814,xf=37815,vf=37816,_f=37817,yf=37818,Sf=37819,Mf=37820,Ef=37821,wf=36492,bf=36494,Tf=36495,Af=36283,Cf=36284,rc=36285,Rf=36286,t1=3200,Nf=0,n1=1,Ur="",pi="srgb",sc="srgb-linear",ac="linear",Bt="srgb",Ws=7680,jm=519,i1=512,r1=513,s1=514,$f=515,a1=516,o1=517,Yf=518,l1=519,Wm=35044,Xm="300 es",Oi=2e3,po=2001;function c1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function oc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function u1(){const s=oc("canvas");return s.style.display="block",s}const qm={};function $m(...s){const e="THREE."+s.shift();console.log(e,...s)}function Ug(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ot(...s){s=Ug(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Nt(...s){s=Ug(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function la(...s){const e=s.join(" ");e in qm||(qm[e]=!0,ot(...s))}function d1(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const f1={[jd]:Wd,[Xd]:Yd,[qd]:Kd,[da]:$d,[Wd]:jd,[Yd]:Xd,[Kd]:qd,[$d]:da};class _s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=Math.PI/180,Pf=180/Math.PI;function go(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[r&255]+Ln[r>>8&255]+Ln[r>>16&255]+Ln[r>>24&255]).toLowerCase()}function bt(s,e,t){return Math.max(e,Math.min(t,s))}function h1(s,e){return(s%e+e)%e}function od(s,e,t){return(1-t)*s+t*e}function eo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const sh=class sh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(bt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sh.prototype.isVector2=!0;let St=sh;class ma{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,p){let d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3],x=l[u+0],M=l[u+1],E=l[u+2],C=l[u+3];if(v!==C||d!==x||f!==M||g!==E){let y=d*x+f*M+g*E+v*C;y<0&&(x=-x,M=-M,E=-E,C=-C,y=-y);let S=1-p;if(y<.9995){const N=Math.acos(y),L=Math.sin(N);S=Math.sin(S*N)/L,p=Math.sin(p*N)/L,d=d*S+x*p,f=f*S+M*p,g=g*S+E*p,v=v*S+C*p}else{d=d*S+x*p,f=f*S+M*p,g=g*S+E*p,v=v*S+C*p;const N=1/Math.sqrt(d*d+f*f+g*g+v*v);d*=N,f*=N,g*=N,v*=N}}e[t]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,l,u){const p=r[o],d=r[o+1],f=r[o+2],g=r[o+3],v=l[u],x=l[u+1],M=l[u+2],E=l[u+3];return e[t]=p*E+g*v+d*M-f*x,e[t+1]=d*E+g*x+f*v-p*M,e[t+2]=f*E+g*M+p*x-d*v,e[t+3]=g*E-p*v-d*x-f*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,p=Math.cos,d=Math.sin,f=p(r/2),g=p(o/2),v=p(l/2),x=d(r/2),M=d(o/2),E=d(l/2);switch(u){case"XYZ":this._x=x*g*v+f*M*E,this._y=f*M*v-x*g*E,this._z=f*g*E+x*M*v,this._w=f*g*v-x*M*E;break;case"YXZ":this._x=x*g*v+f*M*E,this._y=f*M*v-x*g*E,this._z=f*g*E-x*M*v,this._w=f*g*v+x*M*E;break;case"ZXY":this._x=x*g*v-f*M*E,this._y=f*M*v+x*g*E,this._z=f*g*E+x*M*v,this._w=f*g*v-x*M*E;break;case"ZYX":this._x=x*g*v-f*M*E,this._y=f*M*v+x*g*E,this._z=f*g*E-x*M*v,this._w=f*g*v+x*M*E;break;case"YZX":this._x=x*g*v+f*M*E,this._y=f*M*v+x*g*E,this._z=f*g*E-x*M*v,this._w=f*g*v-x*M*E;break;case"XZY":this._x=x*g*v-f*M*E,this._y=f*M*v-x*g*E,this._z=f*g*E+x*M*v,this._w=f*g*v+x*M*E;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],p=t[5],d=t[9],f=t[2],g=t[6],v=t[10],x=r+p+v;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(g-d)*M,this._y=(l-f)*M,this._z=(u-o)*M}else if(r>p&&r>v){const M=2*Math.sqrt(1+r-p-v);this._w=(g-d)/M,this._x=.25*M,this._y=(o+u)/M,this._z=(l+f)/M}else if(p>v){const M=2*Math.sqrt(1+p-r-v);this._w=(l-f)/M,this._x=(o+u)/M,this._y=.25*M,this._z=(d+g)/M}else{const M=2*Math.sqrt(1+v-r-p);this._w=(u-o)/M,this._x=(l+f)/M,this._y=(d+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,p=t._x,d=t._y,f=t._z,g=t._w;return this._x=r*g+u*p+o*f-l*d,this._y=o*g+u*d+l*p-r*f,this._z=l*g+u*f+r*d-o*p,this._w=u*g-r*p-o*d-l*f,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,u=e._w,p=this.dot(e);p<0&&(r=-r,o=-o,l=-l,u=-u,p=-p);let d=1-t;if(p<.9995){const f=Math.acos(p),g=Math.sin(f);d=Math.sin(d*f)/g,t=Math.sin(t*f)/g,this._x=this._x*d+r*t,this._y=this._y*d+o*t,this._z=this._z*d+l*t,this._w=this._w*d+u*t,this._onChangeCallback()}else this._x=this._x*d+r*t,this._y=this._y*d+o*t,this._z=this._z*d+l*t,this._w=this._w*d+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ah=class ah{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ym.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ym.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,p=e.z,d=e.w,f=2*(u*o-p*r),g=2*(p*t-l*o),v=2*(l*r-u*t);return this.x=t+d*f+u*v-p*g,this.y=r+d*g+p*f-l*v,this.z=o+d*v+l*g-u*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,p=t.y,d=t.z;return this.x=o*d-l*p,this.y=l*u-r*d,this.z=r*p-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ld.copy(this).projectOnVector(e),this.sub(ld)}reflect(e){return this.sub(ld.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(bt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ah.prototype.isVector3=!0;let ne=ah;const ld=new ne,Ym=new ma,oh=class oh{constructor(e,t,r,o,l,u,p,d,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,p,d,f)}set(e,t,r,o,l,u,p,d,f){const g=this.elements;return g[0]=e,g[1]=o,g[2]=p,g[3]=t,g[4]=l,g[5]=d,g[6]=r,g[7]=u,g[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],p=r[3],d=r[6],f=r[1],g=r[4],v=r[7],x=r[2],M=r[5],E=r[8],C=o[0],y=o[3],S=o[6],N=o[1],L=o[4],A=o[7],k=o[2],U=o[5],O=o[8];return l[0]=u*C+p*N+d*k,l[3]=u*y+p*L+d*U,l[6]=u*S+p*A+d*O,l[1]=f*C+g*N+v*k,l[4]=f*y+g*L+v*U,l[7]=f*S+g*A+v*O,l[2]=x*C+M*N+E*k,l[5]=x*y+M*L+E*U,l[8]=x*S+M*A+E*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],p=e[5],d=e[6],f=e[7],g=e[8];return t*u*g-t*p*f-r*l*g+r*p*d+o*l*f-o*u*d}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],p=e[5],d=e[6],f=e[7],g=e[8],v=g*u-p*f,x=p*d-g*l,M=f*l-u*d,E=t*v+r*x+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=v*C,e[1]=(o*f-g*r)*C,e[2]=(p*r-o*u)*C,e[3]=x*C,e[4]=(g*t-o*d)*C,e[5]=(o*l-p*t)*C,e[6]=M*C,e[7]=(r*d-f*t)*C,e[8]=(u*t-r*l)*C,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,p){const d=Math.cos(l),f=Math.sin(l);return this.set(r*d,r*f,-r*(d*u+f*p)+u+e,-o*f,o*d,-o*(-f*u+d*p)+p+t,0,0,1),this}scale(e,t){return la("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cd.makeScale(e,t)),this}rotate(e){return la("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cd.makeRotation(-e)),this}translate(e,t){return la("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};oh.prototype.isMatrix3=!0;let mt=oh;const cd=new mt,Km=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zm=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p1(){const s={enabled:!0,workingColorSpace:sc,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Bt&&(o.r=or(o.r),o.g=or(o.g),o.b=or(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Bt&&(o.r=ca(o.r),o.g=ca(o.g),o.b=ca(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ur?ac:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,l){return la("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(o,l)},toWorkingColorSpace:function(o,l){return la("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(o,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[sc]:{primaries:e,whitePoint:r,transfer:ac,toXYZ:Km,fromXYZ:Zm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:e,whitePoint:r,transfer:Bt,toXYZ:Km,fromXYZ:Zm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),s}const wt=p1();function or(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ca(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Xs;class m1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Xs===void 0&&(Xs=oc("canvas")),Xs.width=e.width,Xs.height=e.height;const o=Xs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Xs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=oc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=or(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(or(t[r]/255)*255):t[r]=or(t[r]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let g1=0;class Kf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=go(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,p=o.length;u<p;u++)o[u].isDataTexture?l.push(ud(o[u].image)):l.push(ud(o[u]))}else l=ud(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function ud(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?m1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let x1=0;const dd=new ne;class Vn extends _s{constructor(e=Vn.DEFAULT_IMAGE,t=Vn.DEFAULT_MAPPING,r=sr,o=sr,l=Un,u=ds,p=Ci,d=ri,f=Vn.DEFAULT_ANISOTROPY,g=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=go(),this.name="",this.source=new Kf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=f,this.format=p,this.internalFormat=null,this.type=d,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(dd).x}get height(){return this.source.getSize(dd).y}get depth(){return this.source.getSize(dd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ag)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zd:e.x=e.x-Math.floor(e.x);break;case sr:e.x=e.x<0?0:1;break;case Qd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zd:e.y=e.y-Math.floor(e.y);break;case sr:e.y=e.y<0?0:1;break;case Qd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Ag;Vn.DEFAULT_ANISOTROPY=1;const lh=class lh{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const d=e.elements,f=d[0],g=d[4],v=d[8],x=d[1],M=d[5],E=d[9],C=d[2],y=d[6],S=d[10];if(Math.abs(g-x)<.01&&Math.abs(v-C)<.01&&Math.abs(E-y)<.01){if(Math.abs(g+x)<.1&&Math.abs(v+C)<.1&&Math.abs(E+y)<.1&&Math.abs(f+M+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(f+1)/2,A=(M+1)/2,k=(S+1)/2,U=(g+x)/4,O=(v+C)/4,w=(E+y)/4;return L>A&&L>k?L<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(L),o=U/r,l=O/r):A>k?A<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(A),r=U/o,l=w/o):k<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(k),r=O/l,o=w/l),this.set(r,o,l,t),this}let N=Math.sqrt((y-E)*(y-E)+(v-C)*(v-C)+(x-g)*(x-g));return Math.abs(N)<.001&&(N=1),this.x=(y-E)/N,this.y=(v-C)/N,this.z=(x-g)/N,this.w=Math.acos((f+M+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lh.prototype.isVector4=!0;let sn=lh;class v1 extends _s{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];const o={width:e,height:t,depth:r.depth},l=new Vn(o),u=r.count;for(let p=0;p<u;p++)this.textures[p]=l.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Kf(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends v1{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class kg extends Vn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _1 extends Vn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const dc=class dc{constructor(e,t,r,o,l,u,p,d,f,g,v,x,M,E,C,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,p,d,f,g,v,x,M,E,C,y)}set(e,t,r,o,l,u,p,d,f,g,v,x,M,E,C,y){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=l,S[5]=u,S[9]=p,S[13]=d,S[2]=f,S[6]=g,S[10]=v,S[14]=x,S[3]=M,S[7]=E,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/qs.setFromMatrixColumn(e,0).length(),l=1/qs.setFromMatrixColumn(e,1).length(),u=1/qs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),p=Math.sin(r),d=Math.cos(o),f=Math.sin(o),g=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const x=u*g,M=u*v,E=p*g,C=p*v;t[0]=d*g,t[4]=-d*v,t[8]=f,t[1]=M+E*f,t[5]=x-C*f,t[9]=-p*d,t[2]=C-x*f,t[6]=E+M*f,t[10]=u*d}else if(e.order==="YXZ"){const x=d*g,M=d*v,E=f*g,C=f*v;t[0]=x+C*p,t[4]=E*p-M,t[8]=u*f,t[1]=u*v,t[5]=u*g,t[9]=-p,t[2]=M*p-E,t[6]=C+x*p,t[10]=u*d}else if(e.order==="ZXY"){const x=d*g,M=d*v,E=f*g,C=f*v;t[0]=x-C*p,t[4]=-u*v,t[8]=E+M*p,t[1]=M+E*p,t[5]=u*g,t[9]=C-x*p,t[2]=-u*f,t[6]=p,t[10]=u*d}else if(e.order==="ZYX"){const x=u*g,M=u*v,E=p*g,C=p*v;t[0]=d*g,t[4]=E*f-M,t[8]=x*f+C,t[1]=d*v,t[5]=C*f+x,t[9]=M*f-E,t[2]=-f,t[6]=p*d,t[10]=u*d}else if(e.order==="YZX"){const x=u*d,M=u*f,E=p*d,C=p*f;t[0]=d*g,t[4]=C-x*v,t[8]=E*v+M,t[1]=v,t[5]=u*g,t[9]=-p*g,t[2]=-f*g,t[6]=M*v+E,t[10]=x-C*v}else if(e.order==="XZY"){const x=u*d,M=u*f,E=p*d,C=p*f;t[0]=d*g,t[4]=-v,t[8]=f*g,t[1]=x*v+C,t[5]=u*g,t[9]=M*v-E,t[2]=E*v-M,t[6]=p*g,t[10]=C*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y1,e,S1)}lookAt(e,t,r){const o=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Rr.crossVectors(r,ni),Rr.lengthSq()===0&&(Math.abs(r.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Rr.crossVectors(r,ni)),Rr.normalize(),wl.crossVectors(ni,Rr),o[0]=Rr.x,o[4]=wl.x,o[8]=ni.x,o[1]=Rr.y,o[5]=wl.y,o[9]=ni.y,o[2]=Rr.z,o[6]=wl.z,o[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],p=r[4],d=r[8],f=r[12],g=r[1],v=r[5],x=r[9],M=r[13],E=r[2],C=r[6],y=r[10],S=r[14],N=r[3],L=r[7],A=r[11],k=r[15],U=o[0],O=o[4],w=o[8],I=o[12],z=o[1],B=o[5],j=o[9],te=o[13],de=o[2],$=o[6],Y=o[10],V=o[14],W=o[3],re=o[7],D=o[11],T=o[15];return l[0]=u*U+p*z+d*de+f*W,l[4]=u*O+p*B+d*$+f*re,l[8]=u*w+p*j+d*Y+f*D,l[12]=u*I+p*te+d*V+f*T,l[1]=g*U+v*z+x*de+M*W,l[5]=g*O+v*B+x*$+M*re,l[9]=g*w+v*j+x*Y+M*D,l[13]=g*I+v*te+x*V+M*T,l[2]=E*U+C*z+y*de+S*W,l[6]=E*O+C*B+y*$+S*re,l[10]=E*w+C*j+y*Y+S*D,l[14]=E*I+C*te+y*V+S*T,l[3]=N*U+L*z+A*de+k*W,l[7]=N*O+L*B+A*$+k*re,l[11]=N*w+L*j+A*Y+k*D,l[15]=N*I+L*te+A*V+k*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],p=e[5],d=e[9],f=e[13],g=e[2],v=e[6],x=e[10],M=e[14],E=e[3],C=e[7],y=e[11],S=e[15],N=d*M-f*x,L=p*M-f*v,A=p*x-d*v,k=u*M-f*g,U=u*x-d*g,O=u*v-p*g;return t*(C*N-y*L+S*A)-r*(E*N-y*k+S*U)+o*(E*L-C*k+S*O)-l*(E*A-C*U+y*O)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],u=e[5],p=e[9],d=e[2],f=e[6],g=e[10];return t*(u*g-p*f)-r*(l*g-p*d)+o*(l*f-u*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],p=e[5],d=e[6],f=e[7],g=e[8],v=e[9],x=e[10],M=e[11],E=e[12],C=e[13],y=e[14],S=e[15],N=t*p-r*u,L=t*d-o*u,A=t*f-l*u,k=r*d-o*p,U=r*f-l*p,O=o*f-l*d,w=g*C-v*E,I=g*y-x*E,z=g*S-M*E,B=v*y-x*C,j=v*S-M*C,te=x*S-M*y,de=N*te-L*j+A*B+k*z-U*I+O*w;if(de===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/de;return e[0]=(p*te-d*j+f*B)*$,e[1]=(o*j-r*te-l*B)*$,e[2]=(C*O-y*U+S*k)*$,e[3]=(x*U-v*O-M*k)*$,e[4]=(d*z-u*te-f*I)*$,e[5]=(t*te-o*z+l*I)*$,e[6]=(y*A-E*O-S*L)*$,e[7]=(g*O-x*A+M*L)*$,e[8]=(u*j-p*z+f*w)*$,e[9]=(r*z-t*j-l*w)*$,e[10]=(E*U-C*A+S*N)*$,e[11]=(v*A-g*U-M*N)*$,e[12]=(p*I-u*B-d*w)*$,e[13]=(t*B-r*I+o*w)*$,e[14]=(C*L-E*k-y*N)*$,e[15]=(g*k-v*L+x*N)*$,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,p=e.y,d=e.z,f=l*u,g=l*p;return this.set(f*u+r,f*p-o*d,f*d+o*p,0,f*p+o*d,g*p+r,g*d-o*u,0,f*d-o*p,g*d+o*u,l*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,p=t._z,d=t._w,f=l+l,g=u+u,v=p+p,x=l*f,M=l*g,E=l*v,C=u*g,y=u*v,S=p*v,N=d*f,L=d*g,A=d*v,k=r.x,U=r.y,O=r.z;return o[0]=(1-(C+S))*k,o[1]=(M+A)*k,o[2]=(E-L)*k,o[3]=0,o[4]=(M-A)*U,o[5]=(1-(x+S))*U,o[6]=(y+N)*U,o[7]=0,o[8]=(E+L)*O,o[9]=(y-N)*O,o[10]=(1-(x+C))*O,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=qs.set(o[0],o[1],o[2]).length();const p=qs.set(o[4],o[5],o[6]).length(),d=qs.set(o[8],o[9],o[10]).length();l<0&&(u=-u),wi.copy(this);const f=1/u,g=1/p,v=1/d;return wi.elements[0]*=f,wi.elements[1]*=f,wi.elements[2]*=f,wi.elements[4]*=g,wi.elements[5]*=g,wi.elements[6]*=g,wi.elements[8]*=v,wi.elements[9]*=v,wi.elements[10]*=v,t.setFromRotationMatrix(wi),r.x=u,r.y=p,r.z=d,this}makePerspective(e,t,r,o,l,u,p=Oi,d=!1){const f=this.elements,g=2*l/(t-e),v=2*l/(r-o),x=(t+e)/(t-e),M=(r+o)/(r-o);let E,C;if(d)E=l/(u-l),C=u*l/(u-l);else if(p===Oi)E=-(u+l)/(u-l),C=-2*u*l/(u-l);else if(p===po)E=-u/(u-l),C=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return f[0]=g,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=v,f[9]=M,f[13]=0,f[2]=0,f[6]=0,f[10]=E,f[14]=C,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,o,l,u,p=Oi,d=!1){const f=this.elements,g=2/(t-e),v=2/(r-o),x=-(t+e)/(t-e),M=-(r+o)/(r-o);let E,C;if(d)E=1/(u-l),C=u/(u-l);else if(p===Oi)E=-2/(u-l),C=-(u+l)/(u-l);else if(p===po)E=-1/(u-l),C=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return f[0]=g,f[4]=0,f[8]=0,f[12]=x,f[1]=0,f[5]=v,f[9]=0,f[13]=M,f[2]=0,f[6]=0,f[10]=E,f[14]=C,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};dc.prototype.isMatrix4=!0;let Jt=dc;const qs=new ne,wi=new Jt,y1=new ne(0,0,0),S1=new ne(1,1,1),Rr=new ne,wl=new ne,ni=new ne,Qm=new Jt,Jm=new ma;class Or{constructor(e=0,t=0,r=0,o=Or.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],p=o[8],d=o[1],f=o[5],g=o[9],v=o[2],x=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(bt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,f),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(p,M),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(bt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-u,f)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-bt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-u,f));break;case"YZX":this._z=Math.asin(bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,f),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(p,M));break;case"XZY":this._z=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,f),this._y=Math.atan2(p,l)):(this._x=Math.atan2(-g,M),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Qm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jm.setFromEuler(this),this.setFromQuaternion(Jm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Or.DEFAULT_ORDER="XYZ";class Fg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let M1=0;const e0=new ne,$s=new ma,er=new Jt,bl=new ne,to=new ne,E1=new ne,w1=new ma,t0=new ne(1,0,0),n0=new ne(0,1,0),i0=new ne(0,0,1),r0={type:"added"},b1={type:"removed"},Ys={type:"childadded",child:null},fd={type:"childremoved",child:null};class kn extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const e=new ne,t=new Or,r=new ma,o=new ne(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Jt},normalMatrix:{value:new mt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(t0,e)}rotateY(e){return this.rotateOnAxis(n0,e)}rotateZ(e){return this.rotateOnAxis(i0,e)}translateOnAxis(e,t){return e0.copy(e).applyQuaternion(this.quaternion),this.position.add(e0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(t0,e)}translateY(e){return this.translateOnAxis(n0,e)}translateZ(e){return this.translateOnAxis(i0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?bl.copy(e):bl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(to,bl,this.up):er.lookAt(bl,to,this.up),this.quaternion.setFromRotationMatrix(er),o&&(er.extractRotation(o.matrixWorld),$s.setFromRotationMatrix(er),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(r0),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b1),fd.child=e,this.dispatchEvent(fd),fd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(r0),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,E1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,w1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,p=l.length;u<p;u++)l[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),this.static!==!1&&(o.static=this.static),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(p=>({...p})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(p,d){return p[d.uuid]===void 0&&(p[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const d=p.shapes;if(Array.isArray(d))for(let f=0,g=d.length;f<g;f++){const v=d[f];l(e.shapes,v)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let d=0,f=this.material.length;d<f;d++)p.push(l(e.materials,this.material[d]));o.material=p}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let p=0;p<this.children.length;p++)o.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let p=0;p<this.animations.length;p++){const d=this.animations[p];o.animations.push(l(e.animations,d))}}if(t){const p=u(e.geometries),d=u(e.materials),f=u(e.textures),g=u(e.images),v=u(e.shapes),x=u(e.skeletons),M=u(e.animations),E=u(e.nodes);p.length>0&&(r.geometries=p),d.length>0&&(r.materials=d),f.length>0&&(r.textures=f),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),x.length>0&&(r.skeletons=x),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=o,r;function u(p){const d=[];for(const f in p){const g=p[f];delete g.metadata,d.push(g)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}kn.DEFAULT_UP=new ne(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class co extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T1={type:"move"};class hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new co,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new co,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new co,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const p=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){u=!0;for(const C of e.hand.values()){const y=t.getJointPose(C,r),S=this._getHandJoint(f,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const g=f.joints["index-finger-tip"],v=f.joints["thumb-tip"],x=g.position.distanceTo(v.position),M=.02,E=.005;f.inputState.pinching&&x>M+E?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&x<=M-E&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(p.matrix.fromArray(o.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,o.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(o.linearVelocity)):p.hasLinearVelocity=!1,o.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(o.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(T1)))}return p!==null&&(p.visible=o!==null),d!==null&&(d.visible=l!==null),f!==null&&(f.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new co;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},Tl={h:0,s:0,l:0};function pd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class yt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=wt.workingColorSpace){return this.r=e,this.g=t,this.b=r,wt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=wt.workingColorSpace){if(e=h1(e,1),t=bt(t,0,1),r=bt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=pd(u,l,e+1/3),this.g=pd(u,l,e),this.b=pd(u,l,e-1/3)}return wt.colorSpaceToWorking(this,o),this}setStyle(e,t=pi){function r(l){l!==void 0&&parseFloat(l)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],p=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pi){const r=Og[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pi){return wt.workingToColorSpace(Dn.copy(this),e),Math.round(bt(Dn.r*255,0,255))*65536+Math.round(bt(Dn.g*255,0,255))*256+Math.round(bt(Dn.b*255,0,255))}getHexString(e=pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Dn.copy(this),t);const r=Dn.r,o=Dn.g,l=Dn.b,u=Math.max(r,o,l),p=Math.min(r,o,l);let d,f;const g=(p+u)/2;if(p===u)d=0,f=0;else{const v=u-p;switch(f=g<=.5?v/(u+p):v/(2-u-p),u){case r:d=(o-l)/v+(o<l?6:0);break;case o:d=(l-r)/v+2;break;case l:d=(r-o)/v+4;break}d/=6}return e.h=d,e.s=f,e.l=g,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=pi){wt.workingToColorSpace(Dn.copy(this),e);const t=Dn.r,r=Dn.g,o=Dn.b;return e!==pi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(Tl);const r=od(Nr.h,Tl.h,t),o=od(Nr.s,Tl.s,t),l=od(Nr.l,Tl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new yt;yt.NAMES=Og;class Zf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(e),this.density=t}clone(){return new Zf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class mc extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Or,this.environmentIntensity=1,this.environmentRotation=new Or,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bi=new ne,tr=new ne,md=new ne,nr=new ne,Ks=new ne,Zs=new ne,s0=new ne,gd=new ne,xd=new ne,vd=new ne,_d=new sn,yd=new sn,Sd=new sn;class Ai{constructor(e=new ne,t=new ne,r=new ne){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),bi.subVectors(e,t),o.cross(bi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){bi.subVectors(o,t),tr.subVectors(r,t),md.subVectors(e,t);const u=bi.dot(bi),p=bi.dot(tr),d=bi.dot(md),f=tr.dot(tr),g=tr.dot(md),v=u*f-p*p;if(v===0)return l.set(0,0,0),null;const x=1/v,M=(f*d-p*g)*x,E=(u*g-p*d)*x;return l.set(1-M-E,E,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,r,o,l,u,p,d){return this.getBarycoord(e,t,r,o,nr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,nr.x),d.addScaledVector(u,nr.y),d.addScaledVector(p,nr.z),d)}static getInterpolatedAttribute(e,t,r,o,l,u){return _d.setScalar(0),yd.setScalar(0),Sd.setScalar(0),_d.fromBufferAttribute(e,t),yd.fromBufferAttribute(e,r),Sd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(_d,l.x),u.addScaledVector(yd,l.y),u.addScaledVector(Sd,l.z),u}static isFrontFacing(e,t,r,o){return bi.subVectors(r,t),tr.subVectors(e,t),bi.cross(tr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),bi.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Ai.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,p;Ks.subVectors(o,r),Zs.subVectors(l,r),gd.subVectors(e,r);const d=Ks.dot(gd),f=Zs.dot(gd);if(d<=0&&f<=0)return t.copy(r);xd.subVectors(e,o);const g=Ks.dot(xd),v=Zs.dot(xd);if(g>=0&&v<=g)return t.copy(o);const x=d*v-g*f;if(x<=0&&d>=0&&g<=0)return u=d/(d-g),t.copy(r).addScaledVector(Ks,u);vd.subVectors(e,l);const M=Ks.dot(vd),E=Zs.dot(vd);if(E>=0&&M<=E)return t.copy(l);const C=M*f-d*E;if(C<=0&&f>=0&&E<=0)return p=f/(f-E),t.copy(r).addScaledVector(Zs,p);const y=g*E-M*v;if(y<=0&&v-g>=0&&M-E>=0)return s0.subVectors(l,o),p=(v-g)/(v-g+(M-E)),t.copy(o).addScaledVector(s0,p);const S=1/(y+C+x);return u=C*S,p=x*S,t.copy(r).addScaledVector(Ks,u).addScaledVector(Zs,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class xo{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,p=l.count;u<p;u++)e.isMesh===!0?e.getVertexPosition(u,Ti):Ti.fromBufferAttribute(l,u),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Al.copy(r.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),Cl.subVectors(this.max,no),Qs.subVectors(e.a,no),Js.subVectors(e.b,no),ea.subVectors(e.c,no),Pr.subVectors(Js,Qs),Lr.subVectors(ea,Js),is.subVectors(Qs,ea);let t=[0,-Pr.z,Pr.y,0,-Lr.z,Lr.y,0,-is.z,is.y,Pr.z,0,-Pr.x,Lr.z,0,-Lr.x,is.z,0,-is.x,-Pr.y,Pr.x,0,-Lr.y,Lr.x,0,-is.y,is.x,0];return!Md(t,Qs,Js,ea,Cl)||(t=[1,0,0,0,1,0,0,0,1],!Md(t,Qs,Js,ea,Cl))?!1:(Rl.crossVectors(Pr,Lr),t=[Rl.x,Rl.y,Rl.z],Md(t,Qs,Js,ea,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ir=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Ti=new ne,Al=new xo,Qs=new ne,Js=new ne,ea=new ne,Pr=new ne,Lr=new ne,is=new ne,no=new ne,Cl=new ne,Rl=new ne,rs=new ne;function Md(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){rs.fromArray(s,l);const p=o.x*Math.abs(rs.x)+o.y*Math.abs(rs.y)+o.z*Math.abs(rs.z),d=e.dot(rs),f=t.dot(rs),g=r.dot(rs);if(Math.max(-Math.max(d,f,g),Math.min(d,f,g))>p)return!1}return!0}const fn=new ne,Nl=new St;let A1=0;class si extends _s{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Wm,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Nl.fromBufferAttribute(this,t),Nl.applyMatrix3(e),this.setXY(t,Nl.x,Nl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=eo(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Kn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=eo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=eo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=eo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=eo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),r=Kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),r=Kn(r,this.array),o=Kn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),r=Kn(r,this.array),o=Kn(o,this.array),l=Kn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wm&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Bg extends si{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class zg extends si{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Gt extends si{constructor(e,t,r){super(new Float32Array(e),t,r)}}const C1=new xo,io=new ne,Ed=new ne;class vo{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):C1.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);const t=io.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(io,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(Ed)),this.expandByPoint(io.copy(e.center).sub(Ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let R1=0;const hi=new Jt,wd=new kn,ta=new ne,ii=new xo,ro=new xo,Mn=new ne;class pn extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(c1(e)?zg:Bg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new mt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,r){return hi.makeTranslation(e,t,r),this.applyMatrix4(hi),this}scale(e,t,r){return hi.makeScale(e,t,r),this.applyMatrix4(hi),this}lookAt(e){return wd.lookAt(e),wd.updateMatrix(),this.applyMatrix4(wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Gt(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];ii.setFromBufferAttribute(l),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const r=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const p=t[l];ro.setFromBufferAttribute(p),this.morphTargetsRelative?(Mn.addVectors(ii.min,ro.min),ii.expandByPoint(Mn),Mn.addVectors(ii.max,ro.max),ii.expandByPoint(Mn)):(ii.expandByPoint(ro.min),ii.expandByPoint(ro.max))}ii.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)Mn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Mn));if(t)for(let l=0,u=t.length;l<u;l++){const p=t[l],d=this.morphTargetsRelative;for(let f=0,g=p.count;f<g;f++)Mn.fromBufferAttribute(p,f),d&&(ta.fromBufferAttribute(e,f),Mn.add(ta)),o=Math.max(o,r.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new si(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const p=[],d=[];for(let w=0;w<r.count;w++)p[w]=new ne,d[w]=new ne;const f=new ne,g=new ne,v=new ne,x=new St,M=new St,E=new St,C=new ne,y=new ne;function S(w,I,z){f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,z),x.fromBufferAttribute(l,w),M.fromBufferAttribute(l,I),E.fromBufferAttribute(l,z),g.sub(f),v.sub(f),M.sub(x),E.sub(x);const B=1/(M.x*E.y-E.x*M.y);isFinite(B)&&(C.copy(g).multiplyScalar(E.y).addScaledVector(v,-M.y).multiplyScalar(B),y.copy(v).multiplyScalar(M.x).addScaledVector(g,-E.x).multiplyScalar(B),p[w].add(C),p[I].add(C),p[z].add(C),d[w].add(y),d[I].add(y),d[z].add(y))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let w=0,I=N.length;w<I;++w){const z=N[w],B=z.start,j=z.count;for(let te=B,de=B+j;te<de;te+=3)S(e.getX(te+0),e.getX(te+1),e.getX(te+2))}const L=new ne,A=new ne,k=new ne,U=new ne;function O(w){k.fromBufferAttribute(o,w),U.copy(k);const I=p[w];L.copy(I),L.sub(k.multiplyScalar(k.dot(I))).normalize(),A.crossVectors(U,I);const B=A.dot(d[w])<0?-1:1;u.setXYZW(w,L.x,L.y,L.z,B)}for(let w=0,I=N.length;w<I;++w){const z=N[w],B=z.start,j=z.count;for(let te=B,de=B+j;te<de;te+=3)O(e.getX(te+0)),O(e.getX(te+1)),O(e.getX(te+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new si(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,M=r.count;x<M;x++)r.setXYZ(x,0,0,0);const o=new ne,l=new ne,u=new ne,p=new ne,d=new ne,f=new ne,g=new ne,v=new ne;if(e)for(let x=0,M=e.count;x<M;x+=3){const E=e.getX(x+0),C=e.getX(x+1),y=e.getX(x+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,C),u.fromBufferAttribute(t,y),g.subVectors(u,l),v.subVectors(o,l),g.cross(v),p.fromBufferAttribute(r,E),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,y),p.add(g),d.add(g),f.add(g),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(C,d.x,d.y,d.z),r.setXYZ(y,f.x,f.y,f.z)}else for(let x=0,M=t.count;x<M;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),g.subVectors(u,l),v.subVectors(o,l),g.cross(v),r.setXYZ(x+0,g.x,g.y,g.z),r.setXYZ(x+1,g.x,g.y,g.z),r.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(p,d){const f=p.array,g=p.itemSize,v=p.normalized,x=new f.constructor(d.length*g);let M=0,E=0;for(let C=0,y=d.length;C<y;C++){p.isInterleavedBufferAttribute?M=d[C]*p.data.stride+p.offset:M=d[C]*g;for(let S=0;S<g;S++)x[E++]=f[M++]}return new si(x,g,v)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pn,r=this.index.array,o=this.attributes;for(const p in o){const d=o[p],f=e(d,r);t.setAttribute(p,f)}const l=this.morphAttributes;for(const p in l){const d=[],f=l[p];for(let g=0,v=f.length;g<v;g++){const x=f[g],M=e(x,r);d.push(M)}t.morphAttributes[p]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let p=0,d=u.length;p<d;p++){const f=u[p];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const f=r[d];e.data.attributes[d]=f.toJSON(e.data)}const o={};let l=!1;for(const d in this.morphAttributes){const f=this.morphAttributes[d],g=[];for(let v=0,x=f.length;v<x;v++){const M=f[v];g.push(M.toJSON(e.data))}g.length>0&&(o[d]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const f in o){const g=o[f];this.setAttribute(f,g.clone(t))}const l=e.morphAttributes;for(const f in l){const g=[],v=l[f];for(let x=0,M=v.length;x<M;x++)g.push(v[x].clone(t));this.morphAttributes[f]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let f=0,g=u.length;f<g;f++){const v=u[f];this.addGroup(v.start,v.count,v.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let N1=0;class ys extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=go(),this.name="",this.type="Material",this.blending=oa,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hd,this.blendDst=Gd,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==oa&&(r.blending=this.blending),this.side!==Fr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Hd&&(r.blendSrc=this.blendSrc),this.blendDst!==Gd&&(r.blendDst=this.blendDst),this.blendEquation!==ls&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const p in l){const d=l[p];delete d.metadata,u.push(d)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new St().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const rr=new ne,bd=new ne,Pl=new ne,Dr=new ne,Td=new ne,Ll=new ne,Ad=new ne;class Qf{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){bd.copy(e).add(t).multiplyScalar(.5),Pl.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(bd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Pl),p=Dr.dot(this.direction),d=-Dr.dot(Pl),f=Dr.lengthSq(),g=Math.abs(1-u*u);let v,x,M,E;if(g>0)if(v=u*d-p,x=u*p-d,E=l*g,v>=0)if(x>=-E)if(x<=E){const C=1/g;v*=C,x*=C,M=v*(v+u*x+2*p)+x*(u*v+x+2*d)+f}else x=l,v=Math.max(0,-(u*x+p)),M=-v*v+x*(x+2*d)+f;else x=-l,v=Math.max(0,-(u*x+p)),M=-v*v+x*(x+2*d)+f;else x<=-E?(v=Math.max(0,-(-u*l+p)),x=v>0?-l:Math.min(Math.max(-l,-d),l),M=-v*v+x*(x+2*d)+f):x<=E?(v=0,x=Math.min(Math.max(-l,-d),l),M=x*(x+2*d)+f):(v=Math.max(0,-(u*l+p)),x=v>0?l:Math.min(Math.max(-l,-d),l),M=-v*v+x*(x+2*d)+f);else x=u>0?-l:l,v=Math.max(0,-(u*x+p)),M=-v*v+x*(x+2*d)+f;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(bd).addScaledVector(Pl,x),M}intersectSphere(e,t){rr.subVectors(e.center,this.origin);const r=rr.dot(this.direction),o=rr.dot(rr)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),p=r-u,d=r+u;return d<0?null:p<0?this.at(d,t):this.at(p,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,p,d;const f=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,x=this.origin;return f>=0?(r=(e.min.x-x.x)*f,o=(e.max.x-x.x)*f):(r=(e.max.x-x.x)*f,o=(e.min.x-x.x)*f),g>=0?(l=(e.min.y-x.y)*g,u=(e.max.y-x.y)*g):(l=(e.max.y-x.y)*g,u=(e.min.y-x.y)*g),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),v>=0?(p=(e.min.z-x.z)*v,d=(e.max.z-x.z)*v):(p=(e.max.z-x.z)*v,d=(e.min.z-x.z)*v),r>d||p>o)||((p>r||r!==r)&&(r=p),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,r,o,l){Td.subVectors(t,e),Ll.subVectors(r,e),Ad.crossVectors(Td,Ll);let u=this.direction.dot(Ad),p;if(u>0){if(o)return null;p=1}else if(u<0)p=-1,u=-u;else return null;Dr.subVectors(this.origin,e);const d=p*this.direction.dot(Ll.crossVectors(Dr,Ll));if(d<0)return null;const f=p*this.direction.dot(Td.cross(Dr));if(f<0||d+f>u)return null;const g=-p*Dr.dot(Ad);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vi extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Or,this.combine=_g,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const a0=new Jt,ss=new Qf,Dl=new vo,o0=new ne,Il=new ne,Ul=new ne,kl=new ne,Cd=new ne,Fl=new ne,l0=new ne,Ol=new ne;class rn extends kn{constructor(e=new pn,t=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const p=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const p=this.morphTargetInfluences;if(l&&p){Fl.set(0,0,0);for(let d=0,f=l.length;d<f;d++){const g=p[d],v=l[d];g!==0&&(Cd.fromBufferAttribute(v,e),u?Fl.addScaledVector(Cd,g):Fl.addScaledVector(Cd.sub(t),g))}t.add(Fl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Dl.copy(r.boundingSphere),Dl.applyMatrix4(l),ss.copy(e.ray).recast(e.near),!(Dl.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Dl,o0)===null||ss.origin.distanceToSquared(o0)>(e.far-e.near)**2))&&(a0.copy(l).invert(),ss.copy(e.ray).applyMatrix4(a0),!(r.boundingBox!==null&&ss.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,p=l.index,d=l.attributes.position,f=l.attributes.uv,g=l.attributes.uv1,v=l.attributes.normal,x=l.groups,M=l.drawRange;if(p!==null)if(Array.isArray(u))for(let E=0,C=x.length;E<C;E++){const y=x[E],S=u[y.materialIndex],N=Math.max(y.start,M.start),L=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let A=N,k=L;A<k;A+=3){const U=p.getX(A),O=p.getX(A+1),w=p.getX(A+2);o=Bl(this,S,e,r,f,g,v,U,O,w),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),C=Math.min(p.count,M.start+M.count);for(let y=E,S=C;y<S;y+=3){const N=p.getX(y),L=p.getX(y+1),A=p.getX(y+2);o=Bl(this,u,e,r,f,g,v,N,L,A),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let E=0,C=x.length;E<C;E++){const y=x[E],S=u[y.materialIndex],N=Math.max(y.start,M.start),L=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let A=N,k=L;A<k;A+=3){const U=A,O=A+1,w=A+2;o=Bl(this,S,e,r,f,g,v,U,O,w),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let y=E,S=C;y<S;y+=3){const N=y,L=y+1,A=y+2;o=Bl(this,u,e,r,f,g,v,N,L,A),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function P1(s,e,t,r,o,l,u,p){let d;if(e.side===Zn?d=r.intersectTriangle(u,l,o,!0,p):d=r.intersectTriangle(o,l,u,e.side===Fr,p),d===null)return null;Ol.copy(p),Ol.applyMatrix4(s.matrixWorld);const f=t.ray.origin.distanceTo(Ol);return f<t.near||f>t.far?null:{distance:f,point:Ol.clone(),object:s}}function Bl(s,e,t,r,o,l,u,p,d,f){s.getVertexPosition(p,Il),s.getVertexPosition(d,Ul),s.getVertexPosition(f,kl);const g=P1(s,e,t,r,Il,Ul,kl,l0);if(g){const v=new ne;Ai.getBarycoord(l0,Il,Ul,kl,v),o&&(g.uv=Ai.getInterpolatedAttribute(o,p,d,f,v,new St)),l&&(g.uv1=Ai.getInterpolatedAttribute(l,p,d,f,v,new St)),u&&(g.normal=Ai.getInterpolatedAttribute(u,p,d,f,v,new ne),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:p,b:d,c:f,normal:new ne,materialIndex:0};Ai.getNormal(Il,Ul,kl,x.normal),g.face=x,g.barycoord=v}return g}class L1 extends Vn{constructor(e=null,t=1,r=1,o,l,u,p,d,f=Tn,g=Tn,v,x){super(null,u,p,d,f,g,o,l,v,x),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rd=new ne,D1=new ne,I1=new mt;class os{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Rd.subVectors(r,t).cross(D1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(Rd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||I1.getNormalMatrix(e),o=this.coplanarPoint(Rd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const as=new vo,U1=new St(.5,.5),zl=new ne;class Jf{constructor(e=new os,t=new os,r=new os,o=new os,l=new os,u=new os){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const p=this.planes;return p[0].copy(e),p[1].copy(t),p[2].copy(r),p[3].copy(o),p[4].copy(l),p[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Oi,r=!1){const o=this.planes,l=e.elements,u=l[0],p=l[1],d=l[2],f=l[3],g=l[4],v=l[5],x=l[6],M=l[7],E=l[8],C=l[9],y=l[10],S=l[11],N=l[12],L=l[13],A=l[14],k=l[15];if(o[0].setComponents(f-u,M-g,S-E,k-N).normalize(),o[1].setComponents(f+u,M+g,S+E,k+N).normalize(),o[2].setComponents(f+p,M+v,S+C,k+L).normalize(),o[3].setComponents(f-p,M-v,S-C,k-L).normalize(),r)o[4].setComponents(d,x,y,A).normalize(),o[5].setComponents(f-d,M-x,S-y,k-A).normalize();else if(o[4].setComponents(f-d,M-x,S-y,k-A).normalize(),t===Oi)o[5].setComponents(f+d,M+x,S+y,k+A).normalize();else if(t===po)o[5].setComponents(d,x,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const t=U1.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(zl.x=o.normal.x>0?e.max.x:e.min.x,zl.y=o.normal.y>0?e.max.y:e.min.y,zl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vg extends ys{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const lc=new ne,cc=new ne,c0=new Jt,so=new Qf,Vl=new vo,Nd=new ne,u0=new ne;class k1 extends kn{constructor(e=new pn,t=new Vg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)lc.fromBufferAttribute(t,o-1),cc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=lc.distanceTo(cc);e.setAttribute("lineDistance",new Gt(r,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Vl.copy(r.boundingSphere),Vl.applyMatrix4(o),Vl.radius+=l,e.ray.intersectsSphere(Vl)===!1)return;c0.copy(o).invert(),so.copy(e.ray).applyMatrix4(c0);const p=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=p*p,f=this.isLineSegments?2:1,g=r.index,x=r.attributes.position;if(g!==null){const M=Math.max(0,u.start),E=Math.min(g.count,u.start+u.count);for(let C=M,y=E-1;C<y;C+=f){const S=g.getX(C),N=g.getX(C+1),L=Hl(this,e,so,d,S,N,C);L&&t.push(L)}if(this.isLineLoop){const C=g.getX(E-1),y=g.getX(M),S=Hl(this,e,so,d,C,y,E-1);S&&t.push(S)}}else{const M=Math.max(0,u.start),E=Math.min(x.count,u.start+u.count);for(let C=M,y=E-1;C<y;C+=f){const S=Hl(this,e,so,d,C,C+1,C);S&&t.push(S)}if(this.isLineLoop){const C=Hl(this,e,so,d,E-1,M,E-1);C&&t.push(C)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const p=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=l}}}}}function Hl(s,e,t,r,o,l,u){const p=s.geometry.attributes.position;if(lc.fromBufferAttribute(p,o),cc.fromBufferAttribute(p,l),t.distanceSqToSegment(lc,cc,Nd,u0)>r)return;Nd.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(Nd);if(!(f<e.near||f>e.far))return{distance:f,point:u0.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}const d0=new ne,f0=new ne;class F1 extends k1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)d0.fromBufferAttribute(t,o),f0.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+d0.distanceTo(f0);e.setAttribute("lineDistance",new Gt(r,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gc extends ys{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const h0=new Jt,Lf=new Qf,Gl=new vo,jl=new ne;class eh extends kn{constructor(e=new pn,t=new gc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Gl.copy(r.boundingSphere),Gl.applyMatrix4(o),Gl.radius+=l,e.ray.intersectsSphere(Gl)===!1)return;h0.copy(o).invert(),Lf.copy(e.ray).applyMatrix4(h0);const p=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=p*p,f=r.index,v=r.attributes.position;if(f!==null){const x=Math.max(0,u.start),M=Math.min(f.count,u.start+u.count);for(let E=x,C=M;E<C;E++){const y=f.getX(E);jl.fromBufferAttribute(v,y),p0(jl,y,d,o,e,t,this)}}else{const x=Math.max(0,u.start),M=Math.min(v.count,u.start+u.count);for(let E=x,C=M;E<C;E++)jl.fromBufferAttribute(v,E),p0(jl,E,d,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const p=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=l}}}}}function p0(s,e,t,r,o,l,u){const p=Lf.distanceSqToPoint(s);if(p<t){const d=new ne;Lf.closestPointToPoint(s,d),d.applyMatrix4(r);const f=o.ray.origin.distanceTo(d);if(f<o.near||f>o.far)return;l.push({distance:f,distanceToRay:Math.sqrt(p),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Hg extends Vn{constructor(e=[],t=ps,r,o,l,u,p,d,f,g){super(e,t,r,o,l,u,p,d,f,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ha extends Vn{constructor(e,t,r=Hi,o,l,u,p=Tn,d=Tn,f,g=cr,v=1){if(g!==cr&&g!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:t,depth:v};super(x,o,l,u,p,d,g,r,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class O1 extends ha{constructor(e,t=Hi,r=ps,o,l,u=Tn,p=Tn,d,f=cr){const g={width:e,height:e,depth:1},v=[g,g,g,g,g,g];super(e,e,t,r,o,l,u,p,d,f),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Gg extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gs extends pn{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const p=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const d=[],f=[],g=[],v=[];let x=0,M=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,o,u,2),E("x","z","y",1,-1,e,r,-t,o,u,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(d),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(g,3)),this.setAttribute("uv",new Gt(v,2));function E(C,y,S,N,L,A,k,U,O,w,I){const z=A/O,B=k/w,j=A/2,te=k/2,de=U/2,$=O+1,Y=w+1;let V=0,W=0;const re=new ne;for(let D=0;D<Y;D++){const T=D*B-te;for(let G=0;G<$;G++){const xe=G*z-j;re[C]=xe*N,re[y]=T*L,re[S]=de,f.push(re.x,re.y,re.z),re[C]=0,re[y]=0,re[S]=U>0?1:-1,g.push(re.x,re.y,re.z),v.push(G/O),v.push(1-D/w),V+=1}}for(let D=0;D<w;D++)for(let T=0;T<O;T++){const G=x+T+$*D,xe=x+T+$*(D+1),Ee=x+(T+1)+$*(D+1),Se=x+(T+1)+$*D;d.push(G,xe,Se),d.push(xe,Ee,Se),W+=6}p.addGroup(M,W,I),M+=W,x+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class aa extends pn{constructor(e=1,t=1,r=4,o=8,l=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:r,radialSegments:o,heightSegments:l},t=Math.max(0,t),r=Math.max(1,Math.floor(r)),o=Math.max(3,Math.floor(o)),l=Math.max(1,Math.floor(l));const u=[],p=[],d=[],f=[],g=t/2,v=Math.PI/2*e,x=t,M=2*v+x,E=r*2+l,C=o+1,y=new ne,S=new ne;for(let N=0;N<=E;N++){let L=0,A=0,k=0,U=0;if(N<=r){const I=N/r,z=I*Math.PI/2;A=-g-e*Math.cos(z),k=e*Math.sin(z),U=-e*Math.cos(z),L=I*v}else if(N<=r+l){const I=(N-r)/l;A=-g+I*t,k=e,U=0,L=v+I*x}else{const I=(N-r-l)/r,z=I*Math.PI/2;A=g+e*Math.sin(z),k=e*Math.cos(z),U=e*Math.sin(z),L=v+x+I*v}const O=Math.max(0,Math.min(1,L/M));let w=0;N===0?w=.5/o:N===E&&(w=-.5/o);for(let I=0;I<=o;I++){const z=I/o,B=z*Math.PI*2,j=Math.sin(B),te=Math.cos(B);S.x=-k*te,S.y=A,S.z=k*j,p.push(S.x,S.y,S.z),y.set(-k*te,U,k*j),y.normalize(),d.push(y.x,y.y,y.z),f.push(z+w,O)}if(N>0){const I=(N-1)*C;for(let z=0;z<o;z++){const B=I+z,j=I+z+1,te=N*C+z,de=N*C+z+1;u.push(B,j,te),u.push(j,de,te)}}}this.setIndex(u),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class th extends pn{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const l=[],u=[];p(o),f(r),g(),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(l.slice(),3)),this.setAttribute("uv",new Gt(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function p(N){const L=new ne,A=new ne,k=new ne;for(let U=0;U<t.length;U+=3)M(t[U+0],L),M(t[U+1],A),M(t[U+2],k),d(L,A,k,N)}function d(N,L,A,k){const U=k+1,O=[];for(let w=0;w<=U;w++){O[w]=[];const I=N.clone().lerp(A,w/U),z=L.clone().lerp(A,w/U),B=U-w;for(let j=0;j<=B;j++)j===0&&w===U?O[w][j]=I:O[w][j]=I.clone().lerp(z,j/B)}for(let w=0;w<U;w++)for(let I=0;I<2*(U-w)-1;I++){const z=Math.floor(I/2);I%2===0?(x(O[w][z+1]),x(O[w+1][z]),x(O[w][z])):(x(O[w][z+1]),x(O[w+1][z+1]),x(O[w+1][z]))}}function f(N){const L=new ne;for(let A=0;A<l.length;A+=3)L.x=l[A+0],L.y=l[A+1],L.z=l[A+2],L.normalize().multiplyScalar(N),l[A+0]=L.x,l[A+1]=L.y,l[A+2]=L.z}function g(){const N=new ne;for(let L=0;L<l.length;L+=3){N.x=l[L+0],N.y=l[L+1],N.z=l[L+2];const A=y(N)/2/Math.PI+.5,k=S(N)/Math.PI+.5;u.push(A,1-k)}E(),v()}function v(){for(let N=0;N<u.length;N+=6){const L=u[N+0],A=u[N+2],k=u[N+4],U=Math.max(L,A,k),O=Math.min(L,A,k);U>.9&&O<.1&&(L<.2&&(u[N+0]+=1),A<.2&&(u[N+2]+=1),k<.2&&(u[N+4]+=1))}}function x(N){l.push(N.x,N.y,N.z)}function M(N,L){const A=N*3;L.x=e[A+0],L.y=e[A+1],L.z=e[A+2]}function E(){const N=new ne,L=new ne,A=new ne,k=new ne,U=new St,O=new St,w=new St;for(let I=0,z=0;I<l.length;I+=9,z+=6){N.set(l[I+0],l[I+1],l[I+2]),L.set(l[I+3],l[I+4],l[I+5]),A.set(l[I+6],l[I+7],l[I+8]),U.set(u[z+0],u[z+1]),O.set(u[z+2],u[z+3]),w.set(u[z+4],u[z+5]),k.copy(N).add(L).add(A).divideScalar(3);const B=y(k);C(U,z+0,N,B),C(O,z+2,L,B),C(w,z+4,A,B)}}function C(N,L,A,k){k<0&&N.x===1&&(u[L]=N.x-1),A.x===0&&A.z===0&&(u[L]=k/2/Math.PI+.5)}function y(N){return Math.atan2(N.z,-N.x)}function S(N){return Math.atan2(-N.y,Math.sqrt(N.x*N.x+N.z*N.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new th(e.vertices,e.indices,e.radius,e.detail)}}class nh extends th{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nh(e.radius,e.detail)}}class xs extends pn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,p=Math.floor(r),d=Math.floor(o),f=p+1,g=d+1,v=e/p,x=t/d,M=[],E=[],C=[],y=[];for(let S=0;S<g;S++){const N=S*x-u;for(let L=0;L<f;L++){const A=L*v-l;E.push(A,-N,0),C.push(0,0,1),y.push(L/p),y.push(1-S/d)}}for(let S=0;S<d;S++)for(let N=0;N<p;N++){const L=N+f*S,A=N+f*(S+1),k=N+1+f*(S+1),U=N+1+f*S;M.push(L,A,U),M.push(A,k,U)}this.setIndex(M),this.setAttribute("position",new Gt(E,3)),this.setAttribute("normal",new Gt(C,3)),this.setAttribute("uv",new Gt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.width,e.height,e.widthSegments,e.heightSegments)}}class ih extends pn{constructor(e=.5,t=1,r=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const p=[],d=[],f=[],g=[];let v=e;const x=(t-e)/o,M=new ne,E=new St;for(let C=0;C<=o;C++){for(let y=0;y<=r;y++){const S=l+y/r*u;M.x=v*Math.cos(S),M.y=v*Math.sin(S),d.push(M.x,M.y,M.z),f.push(0,0,1),E.x=(M.x/t+1)/2,E.y=(M.y/t+1)/2,g.push(E.x,E.y)}v+=x}for(let C=0;C<o;C++){const y=C*(r+1);for(let S=0;S<r;S++){const N=S+y,L=N,A=N+r+1,k=N+r+2,U=N+1;p.push(L,A,U),p.push(A,k,U)}}this.setIndex(p),this.setAttribute("position",new Gt(d,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ih(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class uc extends pn{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,p=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:p},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const d=Math.min(u+p,Math.PI);let f=0;const g=[],v=new ne,x=new ne,M=[],E=[],C=[],y=[];for(let S=0;S<=r;S++){const N=[],L=S/r,A=u+L*p,k=e*Math.cos(A),U=Math.sqrt(e*e-k*k);let O=0;S===0&&u===0?O=.5/t:S===r&&d===Math.PI&&(O=-.5/t);for(let w=0;w<=t;w++){const I=w/t,z=o+I*l;v.x=-U*Math.cos(z),v.y=k,v.z=U*Math.sin(z),E.push(v.x,v.y,v.z),x.copy(v).normalize(),C.push(x.x,x.y,x.z),y.push(I+O,1-L),N.push(f++)}g.push(N)}for(let S=0;S<r;S++)for(let N=0;N<t;N++){const L=g[S][N+1],A=g[S][N],k=g[S+1][N],U=g[S+1][N+1];(S!==0||u>0)&&M.push(L,A,U),(S!==r-1||d<Math.PI)&&M.push(A,k,U)}this.setIndex(M),this.setAttribute("position",new Gt(E,3)),this.setAttribute("normal",new Gt(C,3)),this.setAttribute("uv",new Gt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rh extends pn{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2,u=0,p=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l,thetaStart:u,thetaLength:p},r=Math.floor(r),o=Math.floor(o);const d=[],f=[],g=[],v=[],x=new ne,M=new ne,E=new ne;for(let C=0;C<=r;C++){const y=u+C/r*p;for(let S=0;S<=o;S++){const N=S/o*l;M.x=(e+t*Math.cos(y))*Math.cos(N),M.y=(e+t*Math.cos(y))*Math.sin(N),M.z=t*Math.sin(y),f.push(M.x,M.y,M.z),x.x=e*Math.cos(N),x.y=e*Math.sin(N),E.subVectors(M,x).normalize(),g.push(E.x,E.y,E.z),v.push(S/o),v.push(C/r)}}for(let C=1;C<=r;C++)for(let y=1;y<=o;y++){const S=(o+1)*C+y-1,N=(o+1)*(C-1)+y-1,L=(o+1)*(C-1)+y,A=(o+1)*C+y;d.push(S,N,A),d.push(N,L,A)}this.setIndex(d),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(g,3)),this.setAttribute("uv",new Gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function pa(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(m0(o))o.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(m0(o[0])){const l=[];for(let u=0,p=o.length;u<p;u++)l[u]=o[u].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function zn(s){const e={};for(let t=0;t<s.length;t++){const r=pa(s[t]);for(const o in r)e[o]=r[o]}return e}function m0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function B1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function jg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const z1={clone:pa,merge:zn};var V1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V1,this.fragmentShader=H1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pa(e.uniforms),this.uniformsGroups=B1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new yt().setHex(o.value);break;case"v2":this.uniforms[r].value=new St().fromArray(o.value);break;case"v3":this.uniforms[r].value=new ne().fromArray(o.value);break;case"v4":this.uniforms[r].value=new sn().fromArray(o.value);break;case"m3":this.uniforms[r].value=new mt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Jt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class G1 extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class g0 extends ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nf,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Or,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class j1 extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class W1 extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Wg extends kn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Pd=new Jt,x0=new ne,v0=new ne;class X1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jf,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;x0.setFromMatrixPosition(e.matrixWorld),t.position.copy(x0),v0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(v0),t.updateMatrixWorld(),Pd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===po||t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Pd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wl=new ne,Xl=new ma,Ii=new ne;class Xg extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wl,Xl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Wl,Xl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ir=new ne,_0=new St,y0=new St;class In extends Xg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pf*2*Math.atan(Math.tan(ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,_0,y0),t.subVectors(y0,_0)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ad*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,f=u.fullHeight;l+=u.offsetX*o/d,t-=u.offsetY*r/f,o*=u.width/d,r*=u.height/f}const p=this.filmOffset;p!==0&&(l+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class q1 extends X1{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}}class Df extends Wg{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new q1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class qg extends Xg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,p=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,u=l+f*this.view.width,p-=g*this.view.offsetY,d=p-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,p,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $g extends Wg{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const na=-90,ia=1;class $1 extends kn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new In(na,ia,e,t);o.layers=this.layers,this.add(o);const l=new In(na,ia,e,t);l.layers=this.layers,this.add(l);const u=new In(na,ia,e,t);u.layers=this.layers,this.add(u);const p=new In(na,ia,e,t);p.layers=this.layers,this.add(p);const d=new In(na,ia,e,t);d.layers=this.layers,this.add(d);const f=new In(na,ia,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,p,d]=t;for(const f of t)this.remove(f);if(e===Oi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===po)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,p,d,f,g]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(r,3,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,4,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(v,x,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Y1 extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class xc{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ot("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const ch=class ch{constructor(e,t,r,o){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,o){const l=this.elements;return l[0]=e,l[2]=t,l[1]=r,l[3]=o,this}};ch.prototype.isMatrix2=!0;let S0=ch;class If extends F1{constructor(e=10,t=10,r=4473924,o=8947848){r=new yt(r),o=new yt(o);const l=t/2,u=e/t,p=e/2,d=[],f=[];for(let x=0,M=0,E=-p;x<=t;x++,E+=u){d.push(-p,0,E,p,0,E),d.push(E,0,-p,E,0,p);const C=x===l?r:o;C.toArray(f,M),M+=3,C.toArray(f,M),M+=3,C.toArray(f,M),M+=3,C.toArray(f,M),M+=3}const g=new pn;g.setAttribute("position",new Gt(d,3)),g.setAttribute("color",new Gt(f,3));const v=new Vg({vertexColors:!0,toneMapped:!1});super(g,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function M0(s,e,t,r){const o=K1(r);switch(t){case Lg:return s*e;case Ig:return s*e/o.components*o.byteLength;case Wf:return s*e/o.components*o.byteLength;case ms:return s*e*2/o.components*o.byteLength;case Xf:return s*e*2/o.components*o.byteLength;case Dg:return s*e*3/o.components*o.byteLength;case Ci:return s*e*4/o.components*o.byteLength;case qf:return s*e*4/o.components*o.byteLength;case Kl:case Zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ql:case Jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ef:case nf:return Math.max(s,16)*Math.max(e,8)/4;case Jd:case tf:return Math.max(s,8)*Math.max(e,8)/2;case rf:case sf:case of:case lf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case af:case ic:case cf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case df:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ff:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case hf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case pf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case mf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case gf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case vf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case _f:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case yf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Sf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Mf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ef:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case wf:case bf:case Tf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Af:case Cf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case rc:case Rf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K1(s){switch(s){case ri:case Cg:return{byteLength:1,components:1};case fo:case Rg:case lr:return{byteLength:2,components:1};case Gf:case jf:return{byteLength:2,components:4};case Hi:case Hf:case Fi:return{byteLength:4,components:1};case Ng:case Pg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vf}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yg(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Z1(s){const e=new WeakMap;function t(p,d){const f=p.array,g=p.usage,v=f.byteLength,x=s.createBuffer();s.bindBuffer(d,x),s.bufferData(d,f,g),p.onUploadCallback();let M;if(f instanceof Float32Array)M=s.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)M=s.HALF_FLOAT;else if(f instanceof Uint16Array)p.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)M=s.SHORT;else if(f instanceof Uint32Array)M=s.UNSIGNED_INT;else if(f instanceof Int32Array)M=s.INT;else if(f instanceof Int8Array)M=s.BYTE;else if(f instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:M,bytesPerElement:f.BYTES_PER_ELEMENT,version:p.version,size:v}}function r(p,d,f){const g=d.array,v=d.updateRanges;if(s.bindBuffer(f,p),v.length===0)s.bufferSubData(f,0,g);else{v.sort((M,E)=>M.start-E.start);let x=0;for(let M=1;M<v.length;M++){const E=v[x],C=v[M];C.start<=E.start+E.count+1?E.count=Math.max(E.count,C.start+C.count-E.start):(++x,v[x]=C)}v.length=x+1;for(let M=0,E=v.length;M<E;M++){const C=v[M];s.bufferSubData(f,C.start*g.BYTES_PER_ELEMENT,g,C.start,C.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function l(p){p.isInterleavedBufferAttribute&&(p=p.data);const d=e.get(p);d&&(s.deleteBuffer(d.buffer),e.delete(p))}function u(p,d){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const g=e.get(p);(!g||g.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const f=e.get(p);if(f===void 0)e.set(p,t(p,d));else if(f.version<p.version){if(f.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,p,d),f.version=p.version}}return{get:o,remove:l,update:u}}var Q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J1=`#ifdef USE_ALPHAHASH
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
#endif`,eS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rS=`#ifdef USE_AOMAP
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
#endif`,sS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aS=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,oS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dS=`#ifdef USE_IRIDESCENCE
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
#endif`,fS=`#ifdef USE_BUMPMAP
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
#endif`,hS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_S=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,SS=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,MS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ES=`vec3 transformedNormal = objectNormal;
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
#endif`,wS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CS="gl_FragColor = linearToOutputTexel( gl_FragColor );",RS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,NS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,PS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,LS=`#ifdef USE_ENVMAP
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
#endif`,DS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,US=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BS=`#ifdef USE_GRADIENTMAP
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
}`,zS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,VS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,GS=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,jS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,WS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$S=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,KS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ZS=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,QS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,JS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eM=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,tM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lM=`#if defined( USE_POINTS_UV )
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
#endif`,cM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pM=`#ifdef USE_MORPHTARGETS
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
#endif`,mM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,SM=`#ifdef USE_NORMALMAP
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
#endif`,MM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,EM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,CM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,UM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,FM=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,OM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BM=`#ifdef USE_SKINNING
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
#endif`,zM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VM=`#ifdef USE_SKINNING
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
#endif`,HM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,XM=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qM=`#ifdef USE_TRANSMISSION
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
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const QM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JM=`uniform sampler2D t2D;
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
}`,eE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rE=`#include <common>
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
}`,sE=`#if DEPTH_PACKING == 3200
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
}`,aE=`#define DISTANCE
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
}`,oE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,lE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uE=`uniform float scale;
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
}`,dE=`uniform vec3 diffuse;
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
}`,fE=`#include <common>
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
}`,hE=`uniform vec3 diffuse;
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
}`,pE=`#define LAMBERT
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
}`,mE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,gE=`#define MATCAP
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
}`,xE=`#define MATCAP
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
}`,vE=`#define NORMAL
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
}`,_E=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yE=`#define PHONG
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
}`,SE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ME=`#define STANDARD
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
}`,EE=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,wE=`#define TOON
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
}`,bE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,TE=`uniform float size;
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
}`,AE=`uniform vec3 diffuse;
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
}`,CE=`#include <common>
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
}`,RE=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,NE=`uniform float rotation;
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
}`,PE=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Q1,alphahash_pars_fragment:J1,alphamap_fragment:eS,alphamap_pars_fragment:tS,alphatest_fragment:nS,alphatest_pars_fragment:iS,aomap_fragment:rS,aomap_pars_fragment:sS,batching_pars_vertex:aS,batching_vertex:oS,begin_vertex:lS,beginnormal_vertex:cS,bsdfs:uS,iridescence_fragment:dS,bumpmap_pars_fragment:fS,clipping_planes_fragment:hS,clipping_planes_pars_fragment:pS,clipping_planes_pars_vertex:mS,clipping_planes_vertex:gS,color_fragment:xS,color_pars_fragment:vS,color_pars_vertex:_S,color_vertex:yS,common:SS,cube_uv_reflection_fragment:MS,defaultnormal_vertex:ES,displacementmap_pars_vertex:wS,displacementmap_vertex:bS,emissivemap_fragment:TS,emissivemap_pars_fragment:AS,colorspace_fragment:CS,colorspace_pars_fragment:RS,envmap_fragment:NS,envmap_common_pars_fragment:PS,envmap_pars_fragment:LS,envmap_pars_vertex:DS,envmap_physical_pars_fragment:jS,envmap_vertex:IS,fog_vertex:US,fog_pars_vertex:kS,fog_fragment:FS,fog_pars_fragment:OS,gradientmap_pars_fragment:BS,lightmap_pars_fragment:zS,lights_lambert_fragment:VS,lights_lambert_pars_fragment:HS,lights_pars_begin:GS,lights_toon_fragment:WS,lights_toon_pars_fragment:XS,lights_phong_fragment:qS,lights_phong_pars_fragment:$S,lights_physical_fragment:YS,lights_physical_pars_fragment:KS,lights_fragment_begin:ZS,lights_fragment_maps:QS,lights_fragment_end:JS,lightprobes_pars_fragment:eM,logdepthbuf_fragment:tM,logdepthbuf_pars_fragment:nM,logdepthbuf_pars_vertex:iM,logdepthbuf_vertex:rM,map_fragment:sM,map_pars_fragment:aM,map_particle_fragment:oM,map_particle_pars_fragment:lM,metalnessmap_fragment:cM,metalnessmap_pars_fragment:uM,morphinstance_vertex:dM,morphcolor_vertex:fM,morphnormal_vertex:hM,morphtarget_pars_vertex:pM,morphtarget_vertex:mM,normal_fragment_begin:gM,normal_fragment_maps:xM,normal_pars_fragment:vM,normal_pars_vertex:_M,normal_vertex:yM,normalmap_pars_fragment:SM,clearcoat_normal_fragment_begin:MM,clearcoat_normal_fragment_maps:EM,clearcoat_pars_fragment:wM,iridescence_pars_fragment:bM,opaque_fragment:TM,packing:AM,premultiplied_alpha_fragment:CM,project_vertex:RM,dithering_fragment:NM,dithering_pars_fragment:PM,roughnessmap_fragment:LM,roughnessmap_pars_fragment:DM,shadowmap_pars_fragment:IM,shadowmap_pars_vertex:UM,shadowmap_vertex:kM,shadowmask_pars_fragment:FM,skinbase_vertex:OM,skinning_pars_vertex:BM,skinning_vertex:zM,skinnormal_vertex:VM,specularmap_fragment:HM,specularmap_pars_fragment:GM,tonemapping_fragment:jM,tonemapping_pars_fragment:WM,transmission_fragment:XM,transmission_pars_fragment:qM,uv_pars_fragment:$M,uv_pars_vertex:YM,uv_vertex:KM,worldpos_vertex:ZM,background_vert:QM,background_frag:JM,backgroundCube_vert:eE,backgroundCube_frag:tE,cube_vert:nE,cube_frag:iE,depth_vert:rE,depth_frag:sE,distance_vert:aE,distance_frag:oE,equirect_vert:lE,equirect_frag:cE,linedashed_vert:uE,linedashed_frag:dE,meshbasic_vert:fE,meshbasic_frag:hE,meshlambert_vert:pE,meshlambert_frag:mE,meshmatcap_vert:gE,meshmatcap_frag:xE,meshnormal_vert:vE,meshnormal_frag:_E,meshphong_vert:yE,meshphong_frag:SE,meshphysical_vert:ME,meshphysical_frag:EE,meshtoon_vert:wE,meshtoon_frag:bE,points_vert:TE,points_frag:AE,shadow_vert:CE,shadow_frag:RE,sprite_vert:NE,sprite_frag:PE},ze={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ne},probesMax:{value:new ne},probesResolution:{value:new ne}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},ki={basic:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:zn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:zn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new yt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:zn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:zn([ze.points,ze.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:zn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:zn([ze.common,ze.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:zn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:zn([ze.sprite,ze.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:zn([ze.common,ze.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:zn([ze.lights,ze.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};ki.physical={uniforms:zn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const ql={r:0,b:0,g:0},LE=new Jt,Kg=new mt;Kg.set(-1,0,0,0,1,0,0,0,1);function DE(s,e,t,r,o,l){const u=new yt(0);let p=o===!0?0:1,d,f,g=null,v=0,x=null;function M(N){let L=N.isScene===!0?N.background:null;if(L&&L.isTexture){const A=N.backgroundBlurriness>0;L=e.get(L,A)}return L}function E(N){let L=!1;const A=M(N);A===null?y(u,p):A&&A.isColor&&(y(A,1),L=!0);const k=s.xr.getEnvironmentBlendMode();k==="additive"?t.buffers.color.setClear(0,0,0,1,l):k==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function C(N,L){const A=M(L);A&&(A.isCubeTexture||A.mapping===pc)?(f===void 0&&(f=new rn(new gs(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:pa(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(k,U,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=A,f.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(LE.makeRotationFromEuler(L.backgroundRotation)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Kg),f.material.toneMapped=wt.getTransfer(A.colorSpace)!==Bt,(g!==A||v!==A.version||x!==s.toneMapping)&&(f.material.needsUpdate=!0,g=A,v=A.version,x=s.toneMapping),f.layers.enableAll(),N.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(d===void 0&&(d=new rn(new xs(2,2),new Gi({name:"BackgroundMaterial",uniforms:pa(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=A,d.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,d.material.toneMapped=wt.getTransfer(A.colorSpace)!==Bt,A.matrixAutoUpdate===!0&&A.updateMatrix(),d.material.uniforms.uvTransform.value.copy(A.matrix),(g!==A||v!==A.version||x!==s.toneMapping)&&(d.material.needsUpdate=!0,g=A,v=A.version,x=s.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null))}function y(N,L){N.getRGB(ql,jg(s)),t.buffers.color.setClear(ql.r,ql.g,ql.b,L,l)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return u},setClearColor:function(N,L=1){u.set(N),p=L,y(u,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,y(u,p)},render:E,addToRenderList:C,dispose:S}}function IE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=x(null);let l=o,u=!1;function p(B,j,te,de,$){let Y=!1;const V=v(B,de,te,j);l!==V&&(l=V,f(l.object)),Y=M(B,de,te,$),Y&&E(B,de,te,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(Y||u)&&(u=!1,A(B,j,te,de),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function d(){return s.createVertexArray()}function f(B){return s.bindVertexArray(B)}function g(B){return s.deleteVertexArray(B)}function v(B,j,te,de){const $=de.wireframe===!0;let Y=r[j.id];Y===void 0&&(Y={},r[j.id]=Y);const V=B.isInstancedMesh===!0?B.id:0;let W=Y[V];W===void 0&&(W={},Y[V]=W);let re=W[te.id];re===void 0&&(re={},W[te.id]=re);let D=re[$];return D===void 0&&(D=x(d()),re[$]=D),D}function x(B){const j=[],te=[],de=[];for(let $=0;$<t;$++)j[$]=0,te[$]=0,de[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:te,attributeDivisors:de,object:B,attributes:{},index:null}}function M(B,j,te,de){const $=l.attributes,Y=j.attributes;let V=0;const W=te.getAttributes();for(const re in W)if(W[re].location>=0){const T=$[re];let G=Y[re];if(G===void 0&&(re==="instanceMatrix"&&B.instanceMatrix&&(G=B.instanceMatrix),re==="instanceColor"&&B.instanceColor&&(G=B.instanceColor)),T===void 0||T.attribute!==G||G&&T.data!==G.data)return!0;V++}return l.attributesNum!==V||l.index!==de}function E(B,j,te,de){const $={},Y=j.attributes;let V=0;const W=te.getAttributes();for(const re in W)if(W[re].location>=0){let T=Y[re];T===void 0&&(re==="instanceMatrix"&&B.instanceMatrix&&(T=B.instanceMatrix),re==="instanceColor"&&B.instanceColor&&(T=B.instanceColor));const G={};G.attribute=T,T&&T.data&&(G.data=T.data),$[re]=G,V++}l.attributes=$,l.attributesNum=V,l.index=de}function C(){const B=l.newAttributes;for(let j=0,te=B.length;j<te;j++)B[j]=0}function y(B){S(B,0)}function S(B,j){const te=l.newAttributes,de=l.enabledAttributes,$=l.attributeDivisors;te[B]=1,de[B]===0&&(s.enableVertexAttribArray(B),de[B]=1),$[B]!==j&&(s.vertexAttribDivisor(B,j),$[B]=j)}function N(){const B=l.newAttributes,j=l.enabledAttributes;for(let te=0,de=j.length;te<de;te++)j[te]!==B[te]&&(s.disableVertexAttribArray(te),j[te]=0)}function L(B,j,te,de,$,Y,V){V===!0?s.vertexAttribIPointer(B,j,te,$,Y):s.vertexAttribPointer(B,j,te,de,$,Y)}function A(B,j,te,de){C();const $=de.attributes,Y=te.getAttributes(),V=j.defaultAttributeValues;for(const W in Y){const re=Y[W];if(re.location>=0){let D=$[W];if(D===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(D=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(D=B.instanceColor)),D!==void 0){const T=D.normalized,G=D.itemSize,xe=e.get(D);if(xe===void 0)continue;const Ee=xe.buffer,Se=xe.type,J=xe.bytesPerElement,le=Se===s.INT||Se===s.UNSIGNED_INT||D.gpuType===Hf;if(D.isInterleavedBufferAttribute){const q=D.data,ge=q.stride,be=D.offset;if(q.isInstancedInterleavedBuffer){for(let Ae=0;Ae<re.locationSize;Ae++)S(re.location+Ae,q.meshPerAttribute);B.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ae=0;Ae<re.locationSize;Ae++)y(re.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let Ae=0;Ae<re.locationSize;Ae++)L(re.location+Ae,G/re.locationSize,Se,T,ge*J,(be+G/re.locationSize*Ae)*J,le)}else{if(D.isInstancedBufferAttribute){for(let q=0;q<re.locationSize;q++)S(re.location+q,D.meshPerAttribute);B.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let q=0;q<re.locationSize;q++)y(re.location+q);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let q=0;q<re.locationSize;q++)L(re.location+q,G/re.locationSize,Se,T,G*J,G/re.locationSize*q*J,le)}}else if(V!==void 0){const T=V[W];if(T!==void 0)switch(T.length){case 2:s.vertexAttrib2fv(re.location,T);break;case 3:s.vertexAttrib3fv(re.location,T);break;case 4:s.vertexAttrib4fv(re.location,T);break;default:s.vertexAttrib1fv(re.location,T)}}}}N()}function k(){I();for(const B in r){const j=r[B];for(const te in j){const de=j[te];for(const $ in de){const Y=de[$];for(const V in Y)g(Y[V].object),delete Y[V];delete de[$]}}delete r[B]}}function U(B){if(r[B.id]===void 0)return;const j=r[B.id];for(const te in j){const de=j[te];for(const $ in de){const Y=de[$];for(const V in Y)g(Y[V].object),delete Y[V];delete de[$]}}delete r[B.id]}function O(B){for(const j in r){const te=r[j];for(const de in te){const $=te[de];if($[B.id]===void 0)continue;const Y=$[B.id];for(const V in Y)g(Y[V].object),delete Y[V];delete $[B.id]}}}function w(B){for(const j in r){const te=r[j],de=B.isInstancedMesh===!0?B.id:0,$=te[de];if($!==void 0){for(const Y in $){const V=$[Y];for(const W in V)g(V[W].object),delete V[W];delete $[Y]}delete te[de],Object.keys(te).length===0&&delete r[j]}}}function I(){z(),u=!0,l!==o&&(l=o,f(l.object))}function z(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:p,reset:I,resetDefaultState:z,dispose:k,releaseStatesOfGeometry:U,releaseStatesOfObject:w,releaseStatesOfProgram:O,initAttributes:C,enableAttribute:y,disableUnusedAttributes:N}}function UE(s,e,t){let r;function o(d){r=d}function l(d,f){s.drawArrays(r,d,f),t.update(f,r,1)}function u(d,f,g){g!==0&&(s.drawArraysInstanced(r,d,f,g),t.update(f,r,g))}function p(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,f,0,g);let x=0;for(let M=0;M<g;M++)x+=f[M];t.update(x,r,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=p}function kE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(O){return!(O!==Ci&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(O){const w=O===lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ri&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Fi&&!w)}function d(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const g=d(f);g!==f&&(ot("WebGLRenderer:",f,"not supported, using",g,"instead."),f=g);const v=t.logarithmicDepthBuffer===!0,x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&x===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),N=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=s.getParameter(s.MAX_SAMPLES),U=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:p,precision:f,logarithmicDepthBuffer:v,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:N,maxVaryings:L,maxFragmentUniforms:A,maxSamples:k,samples:U}}function FE(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new os,p=new mt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const M=v.length!==0||x||r!==0||o;return o=x,r=v.length,M},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,x){t=g(v,x,0)},this.setState=function(v,x,M){const E=v.clippingPlanes,C=v.clipIntersection,y=v.clipShadows,S=s.get(v);if(!o||E===null||E.length===0||l&&!y)l?g(null):f();else{const N=l?0:r,L=N*4;let A=S.clippingState||null;d.value=A,A=g(E,x,L,M);for(let k=0;k!==L;++k)A[k]=t[k];S.clippingState=A,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=N}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(v,x,M,E){const C=v!==null?v.length:0;let y=null;if(C!==0){if(y=d.value,E!==!0||y===null){const S=M+C*4,N=x.matrixWorldInverse;p.getNormalMatrix(N),(y===null||y.length<S)&&(y=new Float32Array(S));for(let L=0,A=M;L!==C;++L,A+=4)u.copy(v[L]).applyMatrix4(N,p),u.normal.toArray(y,A),y[A+3]=u.constant}d.value=y,d.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}const kr=4,E0=[.125,.215,.35,.446,.526,.582],cs=20,OE=256,ao=new qg,w0=new yt;let Ld=null,Dd=0,Id=0,Ud=!1;const BE=new ne;class b0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:p=BE}=l;Ld=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Id=this._renderer.getActiveMipmapLevel(),Ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,r,o,d,p),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ld,Dd,Id),this._renderer.xr.enabled=Ud,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===fa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ld=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Id=this._renderer.getActiveMipmapLevel(),Ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:lr,format:Ci,colorSpace:sc,depthBuffer:!1},o=T0(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=T0(e,t,r);const{_lodMax:l}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=zE(l)),this._blurMaterial=HE(l,e,t),this._ggxMaterial=VE(l,e,t)}return o}_compileMaterial(e){const t=new rn(new pn,e);this._renderer.compile(t,ao)}_sceneToCubeUV(e,t,r,o,l){const d=new In(90,1,t,r),f=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,x=v.autoClear,M=v.toneMapping;v.getClearColor(w0),v.toneMapping=Bi,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(o),v.clearDepth(),v.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new rn(new gs,new Vi({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,y=C.material;let S=!1;const N=e.background;N?N.isColor&&(y.color.copy(N),e.background=null,S=!0):(y.color.copy(w0),S=!0);for(let L=0;L<6;L++){const A=L%3;A===0?(d.up.set(0,f[L],0),d.position.set(l.x,l.y,l.z),d.lookAt(l.x+g[L],l.y,l.z)):A===1?(d.up.set(0,0,f[L]),d.position.set(l.x,l.y,l.z),d.lookAt(l.x,l.y+g[L],l.z)):(d.up.set(0,f[L],0),d.position.set(l.x,l.y,l.z),d.lookAt(l.x,l.y,l.z+g[L]));const k=this._cubeSize;ra(o,A*k,L>2?k:0,k,k),v.setRenderTarget(o),S&&v.render(C,d),v.render(e,d)}v.toneMapping=M,v.autoClear=x,e.background=N}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===ps||e.mapping===fa;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=C0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=A0());const l=o?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=l;const p=l.uniforms;p.envMap.value=e;const d=this._cubeSize;ra(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(u,ao)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodMeshes.length;for(let l=1;l<o;l++)this._applyGGXFilter(e,l-1,l);t.autoClear=r}_applyGGXFilter(e,t,r){const o=this._renderer,l=this._pingPongRenderTarget,u=this._ggxMaterial,p=this._lodMeshes[r];p.material=u;const d=u.uniforms,f=r/(this._lodMeshes.length-1),g=t/(this._lodMeshes.length-1),v=Math.sqrt(f*f-g*g),x=0+f*1.25,M=v*x,{_lodMax:E}=this,C=this._sizeLods[r],y=3*C*(r>E-kr?r-E+kr:0),S=4*(this._cubeSize-C);d.envMap.value=e.texture,d.roughness.value=M,d.mipInt.value=E-t,ra(l,y,S,3*C,2*C),o.setRenderTarget(l),o.render(p,ao),d.envMap.value=l.texture,d.roughness.value=0,d.mipInt.value=E-r,ra(e,y,S,3*C,2*C),o.setRenderTarget(e),o.render(p,ao)}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,p){const d=this._renderer,f=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Nt("blur direction must be either latitudinal or longitudinal!");const g=3,v=this._lodMeshes[o];v.material=f;const x=f.uniforms,M=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*cs-1),C=l/E,y=isFinite(l)?1+Math.floor(g*C):cs;y>cs&&ot(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${cs}`);const S=[];let N=0;for(let O=0;O<cs;++O){const w=O/C,I=Math.exp(-w*w/2);S.push(I),O===0?N+=I:O<y&&(N+=2*I)}for(let O=0;O<S.length;O++)S[O]=S[O]/N;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=u==="latitudinal",p&&(x.poleAxis.value=p);const{_lodMax:L}=this;x.dTheta.value=E,x.mipInt.value=L-r;const A=this._sizeLods[o],k=3*A*(o>L-kr?o-L+kr:0),U=4*(this._cubeSize-A);ra(t,k,U,3*A,2*A),d.setRenderTarget(t),d.render(v,ao)}}function zE(s){const e=[],t=[],r=[];let o=s;const l=s-kr+1+E0.length;for(let u=0;u<l;u++){const p=Math.pow(2,o);e.push(p);let d=1/p;u>s-kr?d=E0[u-s+kr-1]:u===0&&(d=0),t.push(d);const f=1/(p-2),g=-f,v=1+f,x=[g,g,v,g,v,v,g,g,v,v,g,v],M=6,E=6,C=3,y=2,S=1,N=new Float32Array(C*E*M),L=new Float32Array(y*E*M),A=new Float32Array(S*E*M);for(let U=0;U<M;U++){const O=U%3*2/3-1,w=U>2?0:-1,I=[O,w,0,O+2/3,w,0,O+2/3,w+1,0,O,w,0,O+2/3,w+1,0,O,w+1,0];N.set(I,C*E*U),L.set(x,y*E*U);const z=[U,U,U,U,U,U];A.set(z,S*E*U)}const k=new pn;k.setAttribute("position",new si(N,C)),k.setAttribute("uv",new si(L,y)),k.setAttribute("faceIndex",new si(A,S)),r.push(new rn(k,null)),o>kr&&o--}return{lodMeshes:r,sizeLods:e,sigmas:t}}function T0(s,e,t){const r=new zi(s,e,t);return r.texture.mapping=pc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ra(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function VE(s,e,t){return new Gi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:OE,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function HE(s,e,t){const r=new Float32Array(cs),o=new ne(0,1,0);return new Gi({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:vc(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function A0(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function C0(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}class Zg extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Hg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new gs(5,5,5),l=new Gi({name:"CubemapFromEquirect",uniforms:pa(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Zn,blending:ar});l.uniforms.tEquirect.value=t;const u=new rn(o,l),p=t.minFilter;return t.minFilter===ds&&(t.minFilter=Un),new $1(1,10,this).update(e,u),t.minFilter=p,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}function GE(s){let e=new WeakMap,t=new WeakMap,r=null;function o(x,M=!1){return x==null?null:M?u(x):l(x)}function l(x){if(x&&x.isTexture){const M=x.mapping;if(M===id||M===rd)if(e.has(x)){const E=e.get(x).texture;return p(E,x.mapping)}else{const E=x.image;if(E&&E.height>0){const C=new Zg(E.height);return C.fromEquirectangularTexture(s,x),e.set(x,C),x.addEventListener("dispose",f),p(C.texture,x.mapping)}else return null}}return x}function u(x){if(x&&x.isTexture){const M=x.mapping,E=M===id||M===rd,C=M===ps||M===fa;if(E||C){let y=t.get(x);const S=y!==void 0?y.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==S)return r===null&&(r=new b0(s)),y=E?r.fromEquirectangular(x,y):r.fromCubemap(x,y),y.texture.pmremVersion=x.pmremVersion,t.set(x,y),y.texture;if(y!==void 0)return y.texture;{const N=x.image;return E&&N&&N.height>0||C&&N&&d(N)?(r===null&&(r=new b0(s)),y=E?r.fromEquirectangular(x):r.fromCubemap(x),y.texture.pmremVersion=x.pmremVersion,t.set(x,y),x.addEventListener("dispose",g),y.texture):null}}}return x}function p(x,M){return M===id?x.mapping=ps:M===rd&&(x.mapping=fa),x}function d(x){let M=0;const E=6;for(let C=0;C<E;C++)x[C]!==void 0&&M++;return M===E}function f(x){const M=x.target;M.removeEventListener("dispose",f);const E=e.get(M);E!==void 0&&(e.delete(M),E.dispose())}function g(x){const M=x.target;M.removeEventListener("dispose",g);const E=t.get(M);E!==void 0&&(t.delete(M),E.dispose())}function v(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:v}}function jE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&la("WebGLRenderer: "+r+" extension not supported."),o}}}function WE(s,e,t,r){const o={},l=new WeakMap;function u(v){const x=v.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",u),delete o[x.id];const M=l.get(x);M&&(e.remove(M),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function p(v,x){return o[x.id]===!0||(x.addEventListener("dispose",u),o[x.id]=!0,t.memory.geometries++),x}function d(v){const x=v.attributes;for(const M in x)e.update(x[M],s.ARRAY_BUFFER)}function f(v){const x=[],M=v.index,E=v.attributes.position;let C=0;if(E===void 0)return;if(M!==null){const N=M.array;C=M.version;for(let L=0,A=N.length;L<A;L+=3){const k=N[L+0],U=N[L+1],O=N[L+2];x.push(k,U,U,O,O,k)}}else{const N=E.array;C=E.version;for(let L=0,A=N.length/3-1;L<A;L+=3){const k=L+0,U=L+1,O=L+2;x.push(k,U,U,O,O,k)}}const y=new(E.count>=65535?zg:Bg)(x,1);y.version=C;const S=l.get(v);S&&e.remove(S),l.set(v,y)}function g(v){const x=l.get(v);if(x){const M=v.index;M!==null&&x.version<M.version&&f(v)}else f(v);return l.get(v)}return{get:p,update:d,getWireframeAttribute:g}}function XE(s,e,t){let r;function o(v){r=v}let l,u;function p(v){l=v.type,u=v.bytesPerElement}function d(v,x){s.drawElements(r,x,l,v*u),t.update(x,r,1)}function f(v,x,M){M!==0&&(s.drawElementsInstanced(r,x,l,v*u,M),t.update(x,r,M))}function g(v,x,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,l,v,0,M);let C=0;for(let y=0;y<M;y++)C+=x[y];t.update(C,r,1)}this.setMode=o,this.setIndex=p,this.render=d,this.renderInstances=f,this.renderMultiDraw=g}function qE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,p){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=p*(l/3);break;case s.LINES:t.lines+=p*(l/2);break;case s.LINE_STRIP:t.lines+=p*(l-1);break;case s.LINE_LOOP:t.lines+=p*l;break;case s.POINTS:t.points+=p*l;break;default:Nt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function $E(s,e,t){const r=new WeakMap,o=new sn;function l(u,p,d){const f=u.morphTargetInfluences,g=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,v=g!==void 0?g.length:0;let x=r.get(p);if(x===void 0||x.count!==v){let z=function(){w.dispose(),r.delete(p),p.removeEventListener("dispose",z)};var M=z;x!==void 0&&x.texture.dispose();const E=p.morphAttributes.position!==void 0,C=p.morphAttributes.normal!==void 0,y=p.morphAttributes.color!==void 0,S=p.morphAttributes.position||[],N=p.morphAttributes.normal||[],L=p.morphAttributes.color||[];let A=0;E===!0&&(A=1),C===!0&&(A=2),y===!0&&(A=3);let k=p.attributes.position.count*A,U=1;k>e.maxTextureSize&&(U=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const O=new Float32Array(k*U*4*v),w=new kg(O,k,U,v);w.type=Fi,w.needsUpdate=!0;const I=A*4;for(let B=0;B<v;B++){const j=S[B],te=N[B],de=L[B],$=k*U*4*B;for(let Y=0;Y<j.count;Y++){const V=Y*I;E===!0&&(o.fromBufferAttribute(j,Y),O[$+V+0]=o.x,O[$+V+1]=o.y,O[$+V+2]=o.z,O[$+V+3]=0),C===!0&&(o.fromBufferAttribute(te,Y),O[$+V+4]=o.x,O[$+V+5]=o.y,O[$+V+6]=o.z,O[$+V+7]=0),y===!0&&(o.fromBufferAttribute(de,Y),O[$+V+8]=o.x,O[$+V+9]=o.y,O[$+V+10]=o.z,O[$+V+11]=de.itemSize===4?o.w:1)}}x={count:v,texture:w,size:new St(k,U)},r.set(p,x),p.addEventListener("dispose",z)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let y=0;y<f.length;y++)E+=f[y];const C=p.morphTargetsRelative?1:1-E;d.getUniforms().setValue(s,"morphTargetBaseInfluence",C),d.getUniforms().setValue(s,"morphTargetInfluences",f)}d.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function YE(s,e,t,r,o){let l=new WeakMap;function u(f){const g=o.render.frame,v=f.geometry,x=e.get(f,v);if(l.get(x)!==g&&(e.update(x),l.set(x,g)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),l.get(f)!==g&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),l.set(f,g))),f.isSkinnedMesh){const M=f.skeleton;l.get(M)!==g&&(M.update(),l.set(M,g))}return x}function p(){l=new WeakMap}function d(f){const g=f.target;g.removeEventListener("dispose",d),r.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:u,dispose:p}}const KE={[yg]:"LINEAR_TONE_MAPPING",[Sg]:"REINHARD_TONE_MAPPING",[Mg]:"CINEON_TONE_MAPPING",[Eg]:"ACES_FILMIC_TONE_MAPPING",[bg]:"AGX_TONE_MAPPING",[Tg]:"NEUTRAL_TONE_MAPPING",[wg]:"CUSTOM_TONE_MAPPING"};function ZE(s,e,t,r,o,l){const u=new zi(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,depthTexture:o?new ha(e,t):void 0}),p=new zi(e,t,{type:lr,depthBuffer:!1,stencilBuffer:!1}),d=new pn;d.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Gt([0,2,0,0,2,0],2));const f=new G1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new rn(d,f),v=new qg(-1,1,1,-1,0,1);let x=null,M=null,E=!1,C,y=null,S=[],N=!1;this.setSize=function(L,A){u.setSize(L,A),p.setSize(L,A);for(let k=0;k<S.length;k++){const U=S[k];U.setSize&&U.setSize(L,A)}},this.setEffects=function(L){S=L,N=S.length>0&&S[0].isRenderPass===!0;const A=u.width,k=u.height;for(let U=0;U<S.length;U++){const O=S[U];O.setSize&&O.setSize(A,k)}},this.begin=function(L,A){if(E||L.toneMapping===Bi&&S.length===0)return!1;if(y=A,A!==null){const k=A.width,U=A.height;(u.width!==k||u.height!==U)&&this.setSize(k,U)}return N===!1&&L.setRenderTarget(u),C=L.toneMapping,L.toneMapping=Bi,!0},this.hasRenderPass=function(){return N},this.end=function(L,A){L.toneMapping=C,E=!0;let k=u,U=p;for(let O=0;O<S.length;O++){const w=S[O];if(w.enabled!==!1&&(w.render(L,U,k,A),w.needsSwap!==!1)){const I=k;k=U,U=I}}if(x!==L.outputColorSpace||M!==L.toneMapping){x=L.outputColorSpace,M=L.toneMapping,f.defines={},wt.getTransfer(x)===Bt&&(f.defines.SRGB_TRANSFER="");const O=KE[M];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=k.texture,L.setRenderTarget(y),L.render(g,v),y=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){u.depthTexture&&u.depthTexture.dispose(),u.dispose(),p.dispose(),d.dispose(),f.dispose()}}const Qg=new Vn,Uf=new ha(1,1),Jg=new kg,ex=new _1,tx=new Hg,R0=[],N0=[],P0=new Float32Array(16),L0=new Float32Array(9),D0=new Float32Array(4);function ga(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=R0[o];if(l===void 0&&(l=new Float32Array(o),R0[o]=l),e!==0){r.toArray(l,0);for(let u=1,p=0;u!==e;++u)p+=t,s[u].toArray(l,p)}return l}function xn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function vn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function _c(s,e){let t=N0[e];t===void 0&&(t=new Int32Array(e),N0[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function QE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function JE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2fv(this.addr,e),vn(t,e)}}function ew(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;s.uniform3fv(this.addr,e),vn(t,e)}}function tw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4fv(this.addr,e),vn(t,e)}}function nw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(xn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,r))return;D0.set(r),s.uniformMatrix2fv(this.addr,!1,D0),vn(t,r)}}function iw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(xn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,r))return;L0.set(r),s.uniformMatrix3fv(this.addr,!1,L0),vn(t,r)}}function rw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(xn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,r))return;P0.set(r),s.uniformMatrix4fv(this.addr,!1,P0),vn(t,r)}}function sw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function aw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2iv(this.addr,e),vn(t,e)}}function ow(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;s.uniform3iv(this.addr,e),vn(t,e)}}function lw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4iv(this.addr,e),vn(t,e)}}function cw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function uw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2uiv(this.addr,e),vn(t,e)}}function dw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;s.uniform3uiv(this.addr,e),vn(t,e)}}function fw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4uiv(this.addr,e),vn(t,e)}}function hw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(Uf.compareFunction=t.isReversedDepthBuffer()?Yf:$f,l=Uf):l=Qg,t.setTexture2D(e||l,o)}function pw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||ex,o)}function mw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||tx,o)}function gw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Jg,o)}function xw(s){switch(s){case 5126:return QE;case 35664:return JE;case 35665:return ew;case 35666:return tw;case 35674:return nw;case 35675:return iw;case 35676:return rw;case 5124:case 35670:return sw;case 35667:case 35671:return aw;case 35668:case 35672:return ow;case 35669:case 35673:return lw;case 5125:return cw;case 36294:return uw;case 36295:return dw;case 36296:return fw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return mw;case 36289:case 36303:case 36311:case 36292:return gw}}function vw(s,e){s.uniform1fv(this.addr,e)}function _w(s,e){const t=ga(e,this.size,2);s.uniform2fv(this.addr,t)}function yw(s,e){const t=ga(e,this.size,3);s.uniform3fv(this.addr,t)}function Sw(s,e){const t=ga(e,this.size,4);s.uniform4fv(this.addr,t)}function Mw(s,e){const t=ga(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ew(s,e){const t=ga(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ww(s,e){const t=ga(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function bw(s,e){s.uniform1iv(this.addr,e)}function Tw(s,e){s.uniform2iv(this.addr,e)}function Aw(s,e){s.uniform3iv(this.addr,e)}function Cw(s,e){s.uniform4iv(this.addr,e)}function Rw(s,e){s.uniform1uiv(this.addr,e)}function Nw(s,e){s.uniform2uiv(this.addr,e)}function Pw(s,e){s.uniform3uiv(this.addr,e)}function Lw(s,e){s.uniform4uiv(this.addr,e)}function Dw(s,e,t){const r=this.cache,o=e.length,l=_c(t,o);xn(r,l)||(s.uniform1iv(this.addr,l),vn(r,l));let u;this.type===s.SAMPLER_2D_SHADOW?u=Uf:u=Qg;for(let p=0;p!==o;++p)t.setTexture2D(e[p]||u,l[p])}function Iw(s,e,t){const r=this.cache,o=e.length,l=_c(t,o);xn(r,l)||(s.uniform1iv(this.addr,l),vn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||ex,l[u])}function Uw(s,e,t){const r=this.cache,o=e.length,l=_c(t,o);xn(r,l)||(s.uniform1iv(this.addr,l),vn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||tx,l[u])}function kw(s,e,t){const r=this.cache,o=e.length,l=_c(t,o);xn(r,l)||(s.uniform1iv(this.addr,l),vn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Jg,l[u])}function Fw(s){switch(s){case 5126:return vw;case 35664:return _w;case 35665:return yw;case 35666:return Sw;case 35674:return Mw;case 35675:return Ew;case 35676:return ww;case 5124:case 35670:return bw;case 35667:case 35671:return Tw;case 35668:case 35672:return Aw;case 35669:case 35673:return Cw;case 5125:return Rw;case 36294:return Nw;case 36295:return Pw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Dw;case 35679:case 36299:case 36307:return Iw;case 35680:case 36300:case 36308:case 36293:return Uw;case 36289:case 36303:case 36311:case 36292:return kw}}class Ow{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=xw(t.type)}}class Bw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fw(t.type)}}class zw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const p=o[l];p.setValue(e,t[p.id],r)}}}const kd=/(\w+)(\])?(\[|\.)?/g;function I0(s,e){s.seq.push(e),s.map[e.id]=e}function Vw(s,e,t){const r=s.name,o=r.length;for(kd.lastIndex=0;;){const l=kd.exec(r),u=kd.lastIndex;let p=l[1];const d=l[2]==="]",f=l[3];if(d&&(p=p|0),f===void 0||f==="["&&u+2===o){I0(t,f===void 0?new Ow(p,s,e):new Bw(p,s,e));break}else{let v=t.map[p];v===void 0&&(v=new zw(p),I0(t,v)),t=v}}}class ec{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const p=e.getActiveUniform(t,u),d=e.getUniformLocation(t,p.name);Vw(p,d,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const p=t[l],d=r[p.id];d.needsUpdate!==!1&&p.setValue(e,d.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function U0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const Hw=37297;let Gw=0;function jw(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const p=u+1;r.push(`${p===e?">":" "} ${p}: ${t[u]}`)}return r.join(`
`)}const k0=new mt;function Ww(s){wt._getMatrix(k0,wt.workingColorSpace,s);const e=`mat3( ${k0.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(s)){case ac:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function F0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const p=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+jw(s.getShaderSource(e),p)}else return l}function Xw(s,e){const t=Ww(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const qw={[yg]:"Linear",[Sg]:"Reinhard",[Mg]:"Cineon",[Eg]:"ACESFilmic",[bg]:"AgX",[Tg]:"Neutral",[wg]:"Custom"};function $w(s,e){const t=qw[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $l=new ne;function Yw(){wt.getLuminanceCoefficients($l);const s=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Zw(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function Qw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let p=1;l.type===s.FLOAT_MAT2&&(p=2),l.type===s.FLOAT_MAT3&&(p=3),l.type===s.FLOAT_MAT4&&(p=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:p}}return t}function uo(s){return s!==""}function O0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function B0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jw=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(s){return s.replace(Jw,tb)}const eb=new Map;function tb(s,e){let t=gt[e];if(t===void 0){const r=eb.get(e);if(r!==void 0)t=gt[r],ot('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return kf(t)}const nb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(s){return s.replace(nb,ib)}function ib(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function V0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const rb={[Yl]:"SHADOWMAP_TYPE_PCF",[lo]:"SHADOWMAP_TYPE_VSM"};function sb(s){return rb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ab={[ps]:"ENVMAP_TYPE_CUBE",[fa]:"ENVMAP_TYPE_CUBE",[pc]:"ENVMAP_TYPE_CUBE_UV"};function ob(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":ab[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const lb={[fa]:"ENVMAP_MODE_REFRACTION"};function cb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":lb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ub={[_g]:"ENVMAP_BLENDING_MULTIPLY",[Qy]:"ENVMAP_BLENDING_MIX",[Jy]:"ENVMAP_BLENDING_ADD"};function db(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ub[s.combine]||"ENVMAP_BLENDING_NONE"}function fb(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function hb(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,p=t.fragmentShader;const d=sb(t),f=ob(t),g=cb(t),v=db(t),x=fb(t),M=Kw(t),E=Zw(l),C=o.createProgram();let y,S,N=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(uo).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(uo).join(`
`),S.length>0&&(S+=`
`)):(y=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),S=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?gt.tonemapping_pars_fragment:"",t.toneMapping!==Bi?$w("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Xw("linearToOutputTexel",t.outputColorSpace),Yw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),u=kf(u),u=O0(u,t),u=B0(u,t),p=kf(p),p=O0(p,t),p=B0(p,t),u=z0(u),p=z0(p),t.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",t.glslVersion===Xm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const L=N+y+u,A=N+S+p,k=U0(o,o.VERTEX_SHADER,L),U=U0(o,o.FRAGMENT_SHADER,A);o.attachShader(C,k),o.attachShader(C,U),t.index0AttributeName!==void 0?o.bindAttribLocation(C,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(C,0,"position"),o.linkProgram(C);function O(B){if(s.debug.checkShaderErrors){const j=o.getProgramInfoLog(C)||"",te=o.getShaderInfoLog(k)||"",de=o.getShaderInfoLog(U)||"",$=j.trim(),Y=te.trim(),V=de.trim();let W=!0,re=!0;if(o.getProgramParameter(C,o.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,C,k,U);else{const D=F0(o,k,"vertex"),T=F0(o,U,"fragment");Nt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(C,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+$+`
`+D+`
`+T)}else $!==""?ot("WebGLProgram: Program Info Log:",$):(Y===""||V==="")&&(re=!1);re&&(B.diagnostics={runnable:W,programLog:$,vertexShader:{log:Y,prefix:y},fragmentShader:{log:V,prefix:S}})}o.deleteShader(k),o.deleteShader(U),w=new ec(o,C),I=Qw(o,C)}let w;this.getUniforms=function(){return w===void 0&&O(this),w};let I;this.getAttributes=function(){return I===void 0&&O(this),I};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=o.getProgramParameter(C,Hw)),z},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(C),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gw++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=k,this.fragmentShader=U,this}let pb=0;class mb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new gb(e),t.set(e,r)),r}}class gb{constructor(e){this.id=pb++,this.code=e,this.usedTimes=0}}function xb(s){return s===ms||s===ic||s===rc}function vb(s,e,t,r,o,l){const u=new Fg,p=new mb,d=new Set,f=[],g=new Map,v=r.logarithmicDepthBuffer;let x=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(w){return d.add(w),w===0?"uv":`uv${w}`}function C(w,I,z,B,j,te){const de=B.fog,$=j.geometry,Y=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,V=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,W=e.get(w.envMap||Y,V),re=W&&W.mapping===pc?W.image.height:null,D=M[w.type];w.precision!==null&&(x=r.getMaxPrecision(w.precision),x!==w.precision&&ot("WebGLProgram.getParameters:",w.precision,"not supported, using",x,"instead."));const T=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,G=T!==void 0?T.length:0;let xe=0;$.morphAttributes.position!==void 0&&(xe=1),$.morphAttributes.normal!==void 0&&(xe=2),$.morphAttributes.color!==void 0&&(xe=3);let Ee,Se,J,le;if(D){const Xe=ki[D];Ee=Xe.vertexShader,Se=Xe.fragmentShader}else{Ee=w.vertexShader,Se=w.fragmentShader;const Xe=p.getVertexShaderStage(w),zt=p.getFragmentShaderStage(w);p.update(w,Xe,zt),J=Xe.id,le=zt.id}const q=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),be=j.isInstancedMesh===!0,Ae=j.isBatchedMesh===!0,it=!!w.map,et=!!w.matcap,We=!!W,lt=!!w.aoMap,ut=!!w.lightMap,Et=!!w.bumpMap&&w.wireframe===!1,Pt=!!w.normalMap,It=!!w.displacementMap,Tt=!!w.emissiveMap,Dt=!!w.metalnessMap,Wt=!!w.roughnessMap,Q=w.anisotropy>0,cn=w.clearcoat>0,At=w.dispersion>0,F=w.iridescence>0,b=w.sheen>0,ie=w.transmission>0,ce=Q&&!!w.anisotropyMap,pe=cn&&!!w.clearcoatMap,Re=cn&&!!w.clearcoatNormalMap,De=cn&&!!w.clearcoatRoughnessMap,me=F&&!!w.iridescenceMap,ye=F&&!!w.iridescenceThicknessMap,Fe=b&&!!w.sheenColorMap,Ze=b&&!!w.sheenRoughnessMap,Oe=!!w.specularMap,Ue=!!w.specularColorMap,nt=!!w.specularIntensityMap,rt=ie&&!!w.transmissionMap,ct=ie&&!!w.thicknessMap,K=!!w.gradientMap,Ie=!!w.alphaMap,_e=w.alphaTest>0,ke=!!w.alphaHash,Be=!!w.extensions;let Me=Bi;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Me=s.toneMapping);const $e={shaderID:D,shaderType:w.type,shaderName:w.name,vertexShader:Ee,fragmentShader:Se,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:le,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:x,batching:Ae,batchingColor:Ae&&j._colorsTexture!==null,instancing:be,instancingColor:be&&j.instanceColor!==null,instancingMorph:be&&j.morphTexture!==null,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:it,matcap:et,envMap:We,envMapMode:We&&W.mapping,envMapCubeUVHeight:re,aoMap:lt,lightMap:ut,bumpMap:Et,normalMap:Pt,displacementMap:It,emissiveMap:Tt,normalMapObjectSpace:Pt&&w.normalMapType===n1,normalMapTangentSpace:Pt&&w.normalMapType===Nf,packedNormalMap:Pt&&w.normalMapType===Nf&&xb(w.normalMap.format),metalnessMap:Dt,roughnessMap:Wt,anisotropy:Q,anisotropyMap:ce,clearcoat:cn,clearcoatMap:pe,clearcoatNormalMap:Re,clearcoatRoughnessMap:De,dispersion:At,iridescence:F,iridescenceMap:me,iridescenceThicknessMap:ye,sheen:b,sheenColorMap:Fe,sheenRoughnessMap:Ze,specularMap:Oe,specularColorMap:Ue,specularIntensityMap:nt,transmission:ie,transmissionMap:rt,thicknessMap:ct,gradientMap:K,opaque:w.transparent===!1&&w.blending===oa&&w.alphaToCoverage===!1,alphaMap:Ie,alphaTest:_e,alphaHash:ke,combine:w.combine,mapUv:it&&E(w.map.channel),aoMapUv:lt&&E(w.aoMap.channel),lightMapUv:ut&&E(w.lightMap.channel),bumpMapUv:Et&&E(w.bumpMap.channel),normalMapUv:Pt&&E(w.normalMap.channel),displacementMapUv:It&&E(w.displacementMap.channel),emissiveMapUv:Tt&&E(w.emissiveMap.channel),metalnessMapUv:Dt&&E(w.metalnessMap.channel),roughnessMapUv:Wt&&E(w.roughnessMap.channel),anisotropyMapUv:ce&&E(w.anisotropyMap.channel),clearcoatMapUv:pe&&E(w.clearcoatMap.channel),clearcoatNormalMapUv:Re&&E(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&E(w.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&E(w.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&E(w.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&E(w.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&E(w.sheenRoughnessMap.channel),specularMapUv:Oe&&E(w.specularMap.channel),specularColorMapUv:Ue&&E(w.specularColorMap.channel),specularIntensityMapUv:nt&&E(w.specularIntensityMap.channel),transmissionMapUv:rt&&E(w.transmissionMap.channel),thicknessMapUv:ct&&E(w.thicknessMap.channel),alphaMapUv:Ie&&E(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Pt||Q),vertexNormals:!!$.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!$.attributes.uv&&(it||Ie),fog:!!de,useFog:w.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||$.attributes.normal===void 0&&Pt===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:ge,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:xe,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:te.length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Me,decodeVideoTexture:it&&w.map.isVideoTexture===!0&&wt.getTransfer(w.map.colorSpace)===Bt,decodeVideoTextureEmissive:Tt&&w.emissiveMap.isVideoTexture===!0&&wt.getTransfer(w.emissiveMap.colorSpace)===Bt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===mi,flipSided:w.side===Zn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Be&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&w.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return $e.vertexUv1s=d.has(1),$e.vertexUv2s=d.has(2),$e.vertexUv3s=d.has(3),d.clear(),$e}function y(w){const I=[];if(w.shaderID?I.push(w.shaderID):(I.push(w.customVertexShaderID),I.push(w.customFragmentShaderID)),w.defines!==void 0)for(const z in w.defines)I.push(z),I.push(w.defines[z]);return w.isRawShaderMaterial===!1&&(S(I,w),N(I,w),I.push(s.outputColorSpace)),I.push(w.customProgramCacheKey),I.join()}function S(w,I){w.push(I.precision),w.push(I.outputColorSpace),w.push(I.envMapMode),w.push(I.envMapCubeUVHeight),w.push(I.mapUv),w.push(I.alphaMapUv),w.push(I.lightMapUv),w.push(I.aoMapUv),w.push(I.bumpMapUv),w.push(I.normalMapUv),w.push(I.displacementMapUv),w.push(I.emissiveMapUv),w.push(I.metalnessMapUv),w.push(I.roughnessMapUv),w.push(I.anisotropyMapUv),w.push(I.clearcoatMapUv),w.push(I.clearcoatNormalMapUv),w.push(I.clearcoatRoughnessMapUv),w.push(I.iridescenceMapUv),w.push(I.iridescenceThicknessMapUv),w.push(I.sheenColorMapUv),w.push(I.sheenRoughnessMapUv),w.push(I.specularMapUv),w.push(I.specularColorMapUv),w.push(I.specularIntensityMapUv),w.push(I.transmissionMapUv),w.push(I.thicknessMapUv),w.push(I.combine),w.push(I.fogExp2),w.push(I.sizeAttenuation),w.push(I.morphTargetsCount),w.push(I.morphAttributeCount),w.push(I.numDirLights),w.push(I.numPointLights),w.push(I.numSpotLights),w.push(I.numSpotLightMaps),w.push(I.numHemiLights),w.push(I.numRectAreaLights),w.push(I.numDirLightShadows),w.push(I.numPointLightShadows),w.push(I.numSpotLightShadows),w.push(I.numSpotLightShadowsWithMaps),w.push(I.numLightProbes),w.push(I.shadowMapType),w.push(I.toneMapping),w.push(I.numClippingPlanes),w.push(I.numClipIntersection),w.push(I.depthPacking)}function N(w,I){u.disableAll(),I.instancing&&u.enable(0),I.instancingColor&&u.enable(1),I.instancingMorph&&u.enable(2),I.matcap&&u.enable(3),I.envMap&&u.enable(4),I.normalMapObjectSpace&&u.enable(5),I.normalMapTangentSpace&&u.enable(6),I.clearcoat&&u.enable(7),I.iridescence&&u.enable(8),I.alphaTest&&u.enable(9),I.vertexColors&&u.enable(10),I.vertexAlphas&&u.enable(11),I.vertexUv1s&&u.enable(12),I.vertexUv2s&&u.enable(13),I.vertexUv3s&&u.enable(14),I.vertexTangents&&u.enable(15),I.anisotropy&&u.enable(16),I.alphaHash&&u.enable(17),I.batching&&u.enable(18),I.dispersion&&u.enable(19),I.batchingColor&&u.enable(20),I.gradientMap&&u.enable(21),I.packedNormalMap&&u.enable(22),I.vertexNormals&&u.enable(23),w.push(u.mask),u.disableAll(),I.fog&&u.enable(0),I.useFog&&u.enable(1),I.flatShading&&u.enable(2),I.logarithmicDepthBuffer&&u.enable(3),I.reversedDepthBuffer&&u.enable(4),I.skinning&&u.enable(5),I.morphTargets&&u.enable(6),I.morphNormals&&u.enable(7),I.morphColors&&u.enable(8),I.premultipliedAlpha&&u.enable(9),I.shadowMapEnabled&&u.enable(10),I.doubleSided&&u.enable(11),I.flipSided&&u.enable(12),I.useDepthPacking&&u.enable(13),I.dithering&&u.enable(14),I.transmission&&u.enable(15),I.sheen&&u.enable(16),I.opaque&&u.enable(17),I.pointsUvs&&u.enable(18),I.decodeVideoTexture&&u.enable(19),I.decodeVideoTextureEmissive&&u.enable(20),I.alphaToCoverage&&u.enable(21),I.numLightProbeGrids>0&&u.enable(22),I.hasPositionAttribute&&u.enable(23),w.push(u.mask)}function L(w){const I=M[w.type];let z;if(I){const B=ki[I];z=z1.clone(B.uniforms)}else z=w.uniforms;return z}function A(w,I){let z=g.get(I);return z!==void 0?++z.usedTimes:(z=new hb(s,I,w,o),f.push(z),g.set(I,z)),z}function k(w){if(--w.usedTimes===0){const I=f.indexOf(w);f[I]=f[f.length-1],f.pop(),g.delete(w.cacheKey),w.destroy()}}function U(w){p.remove(w)}function O(){p.dispose()}return{getParameters:C,getProgramCacheKey:y,getUniforms:L,acquireProgram:A,releaseProgram:k,releaseShaderCache:U,programs:f,dispose:O}}function _b(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let p=s.get(u);return p===void 0&&(p={},s.set(u,p)),p}function r(u){s.delete(u)}function o(u,p,d){s.get(u)[p]=d}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function yb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function H0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function G0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(x){let M=0;return x.isInstancedMesh&&(M+=2),x.isSkinnedMesh&&(M+=1),M}function p(x,M,E,C,y,S){let N=s[e];return N===void 0?(N={id:x.id,object:x,geometry:M,material:E,materialVariant:u(x),groupOrder:C,renderOrder:x.renderOrder,z:y,group:S},s[e]=N):(N.id=x.id,N.object=x,N.geometry=M,N.material=E,N.materialVariant=u(x),N.groupOrder=C,N.renderOrder=x.renderOrder,N.z=y,N.group=S),e++,N}function d(x,M,E,C,y,S){const N=p(x,M,E,C,y,S);E.transmission>0?r.push(N):E.transparent===!0?o.push(N):t.push(N)}function f(x,M,E,C,y,S){const N=p(x,M,E,C,y,S);E.transmission>0?r.unshift(N):E.transparent===!0?o.unshift(N):t.unshift(N)}function g(x,M,E){t.length>1&&t.sort(x||yb),r.length>1&&r.sort(M||H0),o.length>1&&o.sort(M||H0),E&&(t.reverse(),r.reverse(),o.reverse())}function v(){for(let x=e,M=s.length;x<M;x++){const E=s[x];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:f,finish:v,sort:g}}function Sb(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new G0,s.set(r,[u])):o>=l.length?(u=new G0,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function Mb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new yt};break;case"SpotLight":t={position:new ne,direction:new ne,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return s[e.id]=t,t}}}function Eb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let wb=0;function bb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Tb(s){const e=new Mb,t=Eb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new ne);const o=new ne,l=new Jt,u=new Jt;function p(f){let g=0,v=0,x=0;for(let I=0;I<9;I++)r.probe[I].set(0,0,0);let M=0,E=0,C=0,y=0,S=0,N=0,L=0,A=0,k=0,U=0,O=0;f.sort(bb);for(let I=0,z=f.length;I<z;I++){const B=f[I],j=B.color,te=B.intensity,de=B.distance;let $=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===ms?$=B.shadow.map.texture:$=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)g+=j.r*te,v+=j.g*te,x+=j.b*te;else if(B.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(B.sh.coefficients[Y],te);O++}else if(B.isDirectionalLight){const Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const V=B.shadow,W=t.get(B);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,r.directionalShadow[M]=W,r.directionalShadowMap[M]=$,r.directionalShadowMatrix[M]=B.shadow.matrix,N++}r.directional[M]=Y,M++}else if(B.isSpotLight){const Y=e.get(B);Y.position.setFromMatrixPosition(B.matrixWorld),Y.color.copy(j).multiplyScalar(te),Y.distance=de,Y.coneCos=Math.cos(B.angle),Y.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Y.decay=B.decay,r.spot[C]=Y;const V=B.shadow;if(B.map&&(r.spotLightMap[k]=B.map,k++,V.updateMatrices(B),B.castShadow&&U++),r.spotLightMatrix[C]=V.matrix,B.castShadow){const W=t.get(B);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,r.spotShadow[C]=W,r.spotShadowMap[C]=$,A++}C++}else if(B.isRectAreaLight){const Y=e.get(B);Y.color.copy(j).multiplyScalar(te),Y.halfWidth.set(B.width*.5,0,0),Y.halfHeight.set(0,B.height*.5,0),r.rectArea[y]=Y,y++}else if(B.isPointLight){const Y=e.get(B);if(Y.color.copy(B.color).multiplyScalar(B.intensity),Y.distance=B.distance,Y.decay=B.decay,B.castShadow){const V=B.shadow,W=t.get(B);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,r.pointShadow[E]=W,r.pointShadowMap[E]=$,r.pointShadowMatrix[E]=B.shadow.matrix,L++}r.point[E]=Y,E++}else if(B.isHemisphereLight){const Y=e.get(B);Y.skyColor.copy(B.color).multiplyScalar(te),Y.groundColor.copy(B.groundColor).multiplyScalar(te),r.hemi[S]=Y,S++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=x;const w=r.hash;(w.directionalLength!==M||w.pointLength!==E||w.spotLength!==C||w.rectAreaLength!==y||w.hemiLength!==S||w.numDirectionalShadows!==N||w.numPointShadows!==L||w.numSpotShadows!==A||w.numSpotMaps!==k||w.numLightProbes!==O)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=y,r.point.length=E,r.hemi.length=S,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=N,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=A+k-U,r.spotLightMap.length=k,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=O,w.directionalLength=M,w.pointLength=E,w.spotLength=C,w.rectAreaLength=y,w.hemiLength=S,w.numDirectionalShadows=N,w.numPointShadows=L,w.numSpotShadows=A,w.numSpotMaps=k,w.numLightProbes=O,r.version=wb++)}function d(f,g){let v=0,x=0,M=0,E=0,C=0;const y=g.matrixWorldInverse;for(let S=0,N=f.length;S<N;S++){const L=f[S];if(L.isDirectionalLight){const A=r.directional[v];A.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(y),v++}else if(L.isSpotLight){const A=r.spot[M];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(y),A.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const A=r.rectArea[E];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(y),u.identity(),l.copy(L.matrixWorld),l.premultiply(y),u.extractRotation(l),A.halfWidth.set(L.width*.5,0,0),A.halfHeight.set(0,L.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),E++}else if(L.isPointLight){const A=r.point[x];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(y),x++}else if(L.isHemisphereLight){const A=r.hemi[C];A.direction.setFromMatrixPosition(L.matrixWorld),A.direction.transformDirection(y),C++}}}return{setup:p,setupView:d,state:r}}function j0(s){const e=new Tb(s),t=[],r=[],o=[];function l(x){v.camera=x,t.length=0,r.length=0,o.length=0}function u(x){t.push(x)}function p(x){r.push(x)}function d(x){o.push(x)}function f(){e.setup(t)}function g(x){e.setupView(t,x)}const v={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:f,setupLightsView:g,pushLight:u,pushShadow:p,pushLightProbeGrid:d}}function Ab(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let p;return u===void 0?(p=new j0(s),e.set(o,[p])):l>=u.length?(p=new j0(s),u.push(p)):p=u[l],p}function r(){e=new WeakMap}return{get:t,dispose:r}}const Cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Nb=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],Pb=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],W0=new Jt,oo=new ne,Fd=new ne;function Lb(s,e,t){let r=new Jf;const o=new St,l=new St,u=new sn,p=new j1,d=new W1,f={},g=t.maxTextureSize,v={[Fr]:Zn,[Zn]:Fr,[mi]:mi},x=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Cb,fragmentShader:Rb}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new pn;E.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new rn(E,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let S=this.type;this.render=function(U,O,w){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;this.type===Dy&&(ot("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Yl);const I=s.getRenderTarget(),z=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),j=s.state;j.setBlending(ar),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const te=S!==this.type;te&&O.traverse(function(de){de.material&&(Array.isArray(de.material)?de.material.forEach($=>$.needsUpdate=!0):de.material.needsUpdate=!0)});for(let de=0,$=U.length;de<$;de++){const Y=U[de],V=Y.shadow;if(V===void 0){ot("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const W=V.getFrameExtents();o.multiply(W),l.copy(V.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/W.x),o.x=l.x*W.x,V.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/W.y),o.y=l.y*W.y,V.mapSize.y=l.y));const re=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=re,V.map===null||te===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===lo){if(Y.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new zi(o.x,o.y,{format:ms,type:lr,minFilter:Un,magFilter:Un,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new ha(o.x,o.y,Fi),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=cr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tn,V.map.depthTexture.magFilter=Tn}else Y.isPointLight?(V.map=new Zg(o.x),V.map.depthTexture=new O1(o.x,Hi)):(V.map=new zi(o.x,o.y),V.map.depthTexture=new ha(o.x,o.y,Hi)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=cr,this.type===Yl?(V.map.depthTexture.compareFunction=re?Yf:$f,V.map.depthTexture.minFilter=Un,V.map.depthTexture.magFilter=Un):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tn,V.map.depthTexture.magFilter=Tn);V.camera.updateProjectionMatrix()}const D=V.map.isWebGLCubeRenderTarget?6:1;for(let T=0;T<D;T++){if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,T),s.clear();else{T===0&&(s.setRenderTarget(V.map),s.clear());const G=V.getViewport(T);u.set(l.x*G.x,l.y*G.y,l.x*G.z,l.y*G.w),j.viewport(u)}if(Y.isPointLight){const G=V.camera,xe=V.matrix,Ee=Y.distance||G.far;Ee!==G.far&&(G.far=Ee,G.updateProjectionMatrix()),oo.setFromMatrixPosition(Y.matrixWorld),G.position.copy(oo),Fd.copy(G.position),Fd.add(Nb[T]),G.up.copy(Pb[T]),G.lookAt(Fd),G.updateMatrixWorld(),xe.makeTranslation(-oo.x,-oo.y,-oo.z),W0.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),V._frustum.setFromProjectionMatrix(W0,G.coordinateSystem,G.reversedDepth)}else V.updateMatrices(Y);r=V.getFrustum(),A(O,w,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===lo&&N(V,w),V.needsUpdate=!1}S=this.type,y.needsUpdate=!1,s.setRenderTarget(I,z,B)};function N(U,O){const w=e.update(C);x.defines.VSM_SAMPLES!==U.blurSamples&&(x.defines.VSM_SAMPLES=U.blurSamples,M.defines.VSM_SAMPLES=U.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new zi(o.x,o.y,{format:ms,type:lr})),x.uniforms.shadow_pass.value=U.map.depthTexture,x.uniforms.resolution.value=U.mapSize,x.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(O,null,w,x,C,null),M.uniforms.shadow_pass.value=U.mapPass.texture,M.uniforms.resolution.value=U.mapSize,M.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(O,null,w,M,C,null)}function L(U,O,w,I){let z=null;const B=w.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(B!==void 0)z=B;else if(z=w.isPointLight===!0?d:p,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const j=z.uuid,te=O.uuid;let de=f[j];de===void 0&&(de={},f[j]=de);let $=de[te];$===void 0&&($=z.clone(),de[te]=$,O.addEventListener("dispose",k)),z=$}if(z.visible=O.visible,z.wireframe=O.wireframe,I===lo?z.side=O.shadowSide!==null?O.shadowSide:O.side:z.side=O.shadowSide!==null?O.shadowSide:v[O.side],z.alphaMap=O.alphaMap,z.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,z.map=O.map,z.clipShadows=O.clipShadows,z.clippingPlanes=O.clippingPlanes,z.clipIntersection=O.clipIntersection,z.displacementMap=O.displacementMap,z.displacementScale=O.displacementScale,z.displacementBias=O.displacementBias,z.wireframeLinewidth=O.wireframeLinewidth,z.linewidth=O.linewidth,w.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const j=s.properties.get(z);j.light=w}return z}function A(U,O,w,I,z){if(U.visible===!1)return;if(U.layers.test(O.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&z===lo)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,U.matrixWorld);const te=e.update(U),de=U.material;if(Array.isArray(de)){const $=te.groups;for(let Y=0,V=$.length;Y<V;Y++){const W=$[Y],re=de[W.materialIndex];if(re&&re.visible){const D=L(U,re,I,z);U.onBeforeShadow(s,U,O,w,te,D,W),s.renderBufferDirect(w,null,te,D,U,W),U.onAfterShadow(s,U,O,w,te,D,W)}}}else if(de.visible){const $=L(U,de,I,z);U.onBeforeShadow(s,U,O,w,te,$,null),s.renderBufferDirect(w,null,te,$,U,null),U.onAfterShadow(s,U,O,w,te,$,null)}}const j=U.children;for(let te=0,de=j.length;te<de;te++)A(j[te],O,w,I,z)}function k(U){U.target.removeEventListener("dispose",k);for(const w in f){const I=f[w],z=U.target.uuid;z in I&&(I[z].dispose(),delete I[z])}}}function Db(s,e){function t(){let K=!1;const Ie=new sn;let _e=null;const ke=new sn(0,0,0,0);return{setMask:function(Be){_e!==Be&&!K&&(s.colorMask(Be,Be,Be,Be),_e=Be)},setLocked:function(Be){K=Be},setClear:function(Be,Me,$e,Xe,zt){zt===!0&&(Be*=Xe,Me*=Xe,$e*=Xe),Ie.set(Be,Me,$e,Xe),ke.equals(Ie)===!1&&(s.clearColor(Be,Me,$e,Xe),ke.copy(Ie))},reset:function(){K=!1,_e=null,ke.set(-1,0,0,0)}}}function r(){let K=!1,Ie=!1,_e=null,ke=null,Be=null;return{setReversed:function(Me){if(Ie!==Me){const $e=e.get("EXT_clip_control");Me?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Ie=Me;const Xe=Be;Be=null,this.setClear(Xe)}},getReversed:function(){return Ie},setTest:function(Me){Me?q(s.DEPTH_TEST):ge(s.DEPTH_TEST)},setMask:function(Me){_e!==Me&&!K&&(s.depthMask(Me),_e=Me)},setFunc:function(Me){if(Ie&&(Me=f1[Me]),ke!==Me){switch(Me){case jd:s.depthFunc(s.NEVER);break;case Wd:s.depthFunc(s.ALWAYS);break;case Xd:s.depthFunc(s.LESS);break;case da:s.depthFunc(s.LEQUAL);break;case qd:s.depthFunc(s.EQUAL);break;case $d:s.depthFunc(s.GEQUAL);break;case Yd:s.depthFunc(s.GREATER);break;case Kd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ke=Me}},setLocked:function(Me){K=Me},setClear:function(Me){Be!==Me&&(Be=Me,Ie&&(Me=1-Me),s.clearDepth(Me))},reset:function(){K=!1,_e=null,ke=null,Be=null,Ie=!1}}}function o(){let K=!1,Ie=null,_e=null,ke=null,Be=null,Me=null,$e=null,Xe=null,zt=null;return{setTest:function(Ut){K||(Ut?q(s.STENCIL_TEST):ge(s.STENCIL_TEST))},setMask:function(Ut){Ie!==Ut&&!K&&(s.stencilMask(Ut),Ie=Ut)},setFunc:function(Ut,An,ai){(_e!==Ut||ke!==An||Be!==ai)&&(s.stencilFunc(Ut,An,ai),_e=Ut,ke=An,Be=ai)},setOp:function(Ut,An,ai){(Me!==Ut||$e!==An||Xe!==ai)&&(s.stencilOp(Ut,An,ai),Me=Ut,$e=An,Xe=ai)},setLocked:function(Ut){K=Ut},setClear:function(Ut){zt!==Ut&&(s.clearStencil(Ut),zt=Ut)},reset:function(){K=!1,Ie=null,_e=null,ke=null,Be=null,Me=null,$e=null,Xe=null,zt=null}}}const l=new t,u=new r,p=new o,d=new WeakMap,f=new WeakMap;let g={},v={},x={},M=new WeakMap,E=[],C=null,y=!1,S=null,N=null,L=null,A=null,k=null,U=null,O=null,w=new yt(0,0,0),I=0,z=!1,B=null,j=null,te=null,de=null,$=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,W=0;const re=s.getParameter(s.VERSION);re.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(re)[1]),V=W>=1):re.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),V=W>=2);let D=null,T={};const G=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),Ee=new sn().fromArray(G),Se=new sn().fromArray(xe);function J(K,Ie,_e,ke){const Be=new Uint8Array(4),Me=s.createTexture();s.bindTexture(K,Me),s.texParameteri(K,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(K,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $e=0;$e<_e;$e++)K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?s.texImage3D(Ie,0,s.RGBA,1,1,ke,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(Ie+$e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return Me}const le={};le[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),le[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),le[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),p.setClear(0),q(s.DEPTH_TEST),u.setFunc(da),Et(!1),Pt(Vm),q(s.CULL_FACE),lt(ar);function q(K){g[K]!==!0&&(s.enable(K),g[K]=!0)}function ge(K){g[K]!==!1&&(s.disable(K),g[K]=!1)}function be(K,Ie){return x[K]!==Ie?(s.bindFramebuffer(K,Ie),x[K]=Ie,K===s.DRAW_FRAMEBUFFER&&(x[s.FRAMEBUFFER]=Ie),K===s.FRAMEBUFFER&&(x[s.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Ae(K,Ie){let _e=E,ke=!1;if(K){_e=M.get(Ie),_e===void 0&&(_e=[],M.set(Ie,_e));const Be=K.textures;if(_e.length!==Be.length||_e[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,$e=Be.length;Me<$e;Me++)_e[Me]=s.COLOR_ATTACHMENT0+Me;_e.length=Be.length,ke=!0}}else _e[0]!==s.BACK&&(_e[0]=s.BACK,ke=!0);ke&&s.drawBuffers(_e)}function it(K){return C!==K?(s.useProgram(K),C=K,!0):!1}const et={[ls]:s.FUNC_ADD,[Uy]:s.FUNC_SUBTRACT,[ky]:s.FUNC_REVERSE_SUBTRACT};et[Fy]=s.MIN,et[Oy]=s.MAX;const We={[By]:s.ZERO,[zy]:s.ONE,[Vy]:s.SRC_COLOR,[Hd]:s.SRC_ALPHA,[qy]:s.SRC_ALPHA_SATURATE,[Wy]:s.DST_COLOR,[Gy]:s.DST_ALPHA,[Hy]:s.ONE_MINUS_SRC_COLOR,[Gd]:s.ONE_MINUS_SRC_ALPHA,[Xy]:s.ONE_MINUS_DST_COLOR,[jy]:s.ONE_MINUS_DST_ALPHA,[$y]:s.CONSTANT_COLOR,[Yy]:s.ONE_MINUS_CONSTANT_COLOR,[Ky]:s.CONSTANT_ALPHA,[Zy]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(K,Ie,_e,ke,Be,Me,$e,Xe,zt,Ut){if(K===ar){y===!0&&(ge(s.BLEND),y=!1);return}if(y===!1&&(q(s.BLEND),y=!0),K!==Iy){if(K!==S||Ut!==z){if((N!==ls||k!==ls)&&(s.blendEquation(s.FUNC_ADD),N=ls,k=ls),Ut)switch(K){case oa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ua:s.blendFunc(s.ONE,s.ONE);break;case Hm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Nt("WebGLState: Invalid blending: ",K);break}else switch(K){case oa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ua:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hm:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gm:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",K);break}L=null,A=null,U=null,O=null,w.set(0,0,0),I=0,S=K,z=Ut}return}Be=Be||Ie,Me=Me||_e,$e=$e||ke,(Ie!==N||Be!==k)&&(s.blendEquationSeparate(et[Ie],et[Be]),N=Ie,k=Be),(_e!==L||ke!==A||Me!==U||$e!==O)&&(s.blendFuncSeparate(We[_e],We[ke],We[Me],We[$e]),L=_e,A=ke,U=Me,O=$e),(Xe.equals(w)===!1||zt!==I)&&(s.blendColor(Xe.r,Xe.g,Xe.b,zt),w.copy(Xe),I=zt),S=K,z=!1}function ut(K,Ie){K.side===mi?ge(s.CULL_FACE):q(s.CULL_FACE);let _e=K.side===Zn;Ie&&(_e=!_e),Et(_e),K.blending===oa&&K.transparent===!1?lt(ar):lt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),u.setFunc(K.depthFunc),u.setTest(K.depthTest),u.setMask(K.depthWrite),l.setMask(K.colorWrite);const ke=K.stencilWrite;p.setTest(ke),ke&&(p.setMask(K.stencilWriteMask),p.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),p.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Tt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(K){B!==K&&(K?s.frontFace(s.CW):s.frontFace(s.CCW),B=K)}function Pt(K){K!==Py?(q(s.CULL_FACE),K!==j&&(K===Vm?s.cullFace(s.BACK):K===Ly?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ge(s.CULL_FACE),j=K}function It(K){K!==te&&(V&&s.lineWidth(K),te=K)}function Tt(K,Ie,_e){K?(q(s.POLYGON_OFFSET_FILL),(de!==Ie||$!==_e)&&(de=Ie,$=_e,u.getReversed()&&(Ie=-Ie),s.polygonOffset(Ie,_e))):ge(s.POLYGON_OFFSET_FILL)}function Dt(K){K?q(s.SCISSOR_TEST):ge(s.SCISSOR_TEST)}function Wt(K){K===void 0&&(K=s.TEXTURE0+Y-1),D!==K&&(s.activeTexture(K),D=K)}function Q(K,Ie,_e){_e===void 0&&(D===null?_e=s.TEXTURE0+Y-1:_e=D);let ke=T[_e];ke===void 0&&(ke={type:void 0,texture:void 0},T[_e]=ke),(ke.type!==K||ke.texture!==Ie)&&(D!==_e&&(s.activeTexture(_e),D=_e),s.bindTexture(K,Ie||le[K]),ke.type=K,ke.texture=Ie)}function cn(){const K=T[D];K!==void 0&&K.type!==void 0&&(s.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function At(){try{s.compressedTexImage2D(...arguments)}catch(K){Nt("WebGLState:",K)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(K){Nt("WebGLState:",K)}}function b(){try{s.texSubImage2D(...arguments)}catch(K){Nt("WebGLState:",K)}}function ie(){try{s.texSubImage3D(...arguments)}catch(K){Nt("WebGLState:",K)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(K){Nt("WebGLState:",K)}}function pe(){try{s.compressedTexSubImage3D(...arguments)}catch(K){Nt("WebGLState:",K)}}function Re(){try{s.texStorage2D(...arguments)}catch(K){Nt("WebGLState:",K)}}function De(){try{s.texStorage3D(...arguments)}catch(K){Nt("WebGLState:",K)}}function me(){try{s.texImage2D(...arguments)}catch(K){Nt("WebGLState:",K)}}function ye(){try{s.texImage3D(...arguments)}catch(K){Nt("WebGLState:",K)}}function Fe(K){return v[K]!==void 0?v[K]:s.getParameter(K)}function Ze(K,Ie){v[K]!==Ie&&(s.pixelStorei(K,Ie),v[K]=Ie)}function Oe(K){Ee.equals(K)===!1&&(s.scissor(K.x,K.y,K.z,K.w),Ee.copy(K))}function Ue(K){Se.equals(K)===!1&&(s.viewport(K.x,K.y,K.z,K.w),Se.copy(K))}function nt(K,Ie){let _e=f.get(Ie);_e===void 0&&(_e=new WeakMap,f.set(Ie,_e));let ke=_e.get(K);ke===void 0&&(ke=s.getUniformBlockIndex(Ie,K.name),_e.set(K,ke))}function rt(K,Ie){const ke=f.get(Ie).get(K);d.get(Ie)!==ke&&(s.uniformBlockBinding(Ie,ke,K.__bindingPointIndex),d.set(Ie,ke))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},v={},D=null,T={},x={},M=new WeakMap,E=[],C=null,y=!1,S=null,N=null,L=null,A=null,k=null,U=null,O=null,w=new yt(0,0,0),I=0,z=!1,B=null,j=null,te=null,de=null,$=null,Ee.set(0,0,s.canvas.width,s.canvas.height),Se.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),p.reset()}return{buffers:{color:l,depth:u,stencil:p},enable:q,disable:ge,bindFramebuffer:be,drawBuffers:Ae,useProgram:it,setBlending:lt,setMaterial:ut,setFlipSided:Et,setCullFace:Pt,setLineWidth:It,setPolygonOffset:Tt,setScissorTest:Dt,activeTexture:Wt,bindTexture:Q,unbindTexture:cn,compressedTexImage2D:At,compressedTexImage3D:F,texImage2D:me,texImage3D:ye,pixelStorei:Ze,getParameter:Fe,updateUBOMapping:nt,uniformBlockBinding:rt,texStorage2D:Re,texStorage3D:De,texSubImage2D:b,texSubImage3D:ie,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Oe,viewport:Ue,reset:ct}}function Ib(s,e,t,r,o,l,u){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new St,g=new WeakMap,v=new Set;let x;const M=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(F,b){return E?new OffscreenCanvas(F,b):oc("canvas")}function y(F,b,ie){let ce=1;const pe=At(F);if((pe.width>ie||pe.height>ie)&&(ce=ie/Math.max(pe.width,pe.height)),ce<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Re=Math.floor(ce*pe.width),De=Math.floor(ce*pe.height);x===void 0&&(x=C(Re,De));const me=b?C(Re,De):x;return me.width=Re,me.height=De,me.getContext("2d").drawImage(F,0,0,Re,De),ot("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Re+"x"+De+")."),me}else return"data"in F&&ot("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),F;return F}function S(F){return F.generateMipmaps}function N(F){s.generateMipmap(F)}function L(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(F,b,ie,ce,pe,Re=!1){if(F!==null){if(s[F]!==void 0)return s[F];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let De;ce&&(De=e.get("EXT_texture_norm16"),De||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=b;if(b===s.RED&&(ie===s.FLOAT&&(me=s.R32F),ie===s.HALF_FLOAT&&(me=s.R16F),ie===s.UNSIGNED_BYTE&&(me=s.R8),ie===s.UNSIGNED_SHORT&&De&&(me=De.R16_EXT),ie===s.SHORT&&De&&(me=De.R16_SNORM_EXT)),b===s.RED_INTEGER&&(ie===s.UNSIGNED_BYTE&&(me=s.R8UI),ie===s.UNSIGNED_SHORT&&(me=s.R16UI),ie===s.UNSIGNED_INT&&(me=s.R32UI),ie===s.BYTE&&(me=s.R8I),ie===s.SHORT&&(me=s.R16I),ie===s.INT&&(me=s.R32I)),b===s.RG&&(ie===s.FLOAT&&(me=s.RG32F),ie===s.HALF_FLOAT&&(me=s.RG16F),ie===s.UNSIGNED_BYTE&&(me=s.RG8),ie===s.UNSIGNED_SHORT&&De&&(me=De.RG16_EXT),ie===s.SHORT&&De&&(me=De.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(ie===s.UNSIGNED_BYTE&&(me=s.RG8UI),ie===s.UNSIGNED_SHORT&&(me=s.RG16UI),ie===s.UNSIGNED_INT&&(me=s.RG32UI),ie===s.BYTE&&(me=s.RG8I),ie===s.SHORT&&(me=s.RG16I),ie===s.INT&&(me=s.RG32I)),b===s.RGB_INTEGER&&(ie===s.UNSIGNED_BYTE&&(me=s.RGB8UI),ie===s.UNSIGNED_SHORT&&(me=s.RGB16UI),ie===s.UNSIGNED_INT&&(me=s.RGB32UI),ie===s.BYTE&&(me=s.RGB8I),ie===s.SHORT&&(me=s.RGB16I),ie===s.INT&&(me=s.RGB32I)),b===s.RGBA_INTEGER&&(ie===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),ie===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),ie===s.UNSIGNED_INT&&(me=s.RGBA32UI),ie===s.BYTE&&(me=s.RGBA8I),ie===s.SHORT&&(me=s.RGBA16I),ie===s.INT&&(me=s.RGBA32I)),b===s.RGB&&(ie===s.UNSIGNED_SHORT&&De&&(me=De.RGB16_EXT),ie===s.SHORT&&De&&(me=De.RGB16_SNORM_EXT),ie===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),ie===s.UNSIGNED_INT_10F_11F_11F_REV&&(me=s.R11F_G11F_B10F)),b===s.RGBA){const ye=Re?ac:wt.getTransfer(pe);ie===s.FLOAT&&(me=s.RGBA32F),ie===s.HALF_FLOAT&&(me=s.RGBA16F),ie===s.UNSIGNED_BYTE&&(me=ye===Bt?s.SRGB8_ALPHA8:s.RGBA8),ie===s.UNSIGNED_SHORT&&De&&(me=De.RGBA16_EXT),ie===s.SHORT&&De&&(me=De.RGBA16_SNORM_EXT),ie===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),ie===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function k(F,b){let ie;return F?b===null||b===Hi||b===ho?ie=s.DEPTH24_STENCIL8:b===Fi?ie=s.DEPTH32F_STENCIL8:b===fo&&(ie=s.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hi||b===ho?ie=s.DEPTH_COMPONENT24:b===Fi?ie=s.DEPTH_COMPONENT32F:b===fo&&(ie=s.DEPTH_COMPONENT16),ie}function U(F,b){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==Tn&&F.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?b.mipmaps.length:1}function O(F){const b=F.target;b.removeEventListener("dispose",O),I(b),b.isVideoTexture&&g.delete(b),b.isHTMLTexture&&v.delete(b)}function w(F){const b=F.target;b.removeEventListener("dispose",w),B(b)}function I(F){const b=r.get(F);if(b.__webglInit===void 0)return;const ie=F.source,ce=M.get(ie);if(ce){const pe=ce[b.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&z(F),Object.keys(ce).length===0&&M.delete(ie)}r.remove(F)}function z(F){const b=r.get(F);s.deleteTexture(b.__webglTexture);const ie=F.source,ce=M.get(ie);delete ce[b.__cacheKey],u.memory.textures--}function B(F){const b=r.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),r.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(b.__webglFramebuffer[ce]))for(let pe=0;pe<b.__webglFramebuffer[ce].length;pe++)s.deleteFramebuffer(b.__webglFramebuffer[ce][pe]);else s.deleteFramebuffer(b.__webglFramebuffer[ce]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ce])}else{if(Array.isArray(b.__webglFramebuffer))for(let ce=0;ce<b.__webglFramebuffer.length;ce++)s.deleteFramebuffer(b.__webglFramebuffer[ce]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ce=0;ce<b.__webglColorRenderbuffer.length;ce++)b.__webglColorRenderbuffer[ce]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ce]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ie=F.textures;for(let ce=0,pe=ie.length;ce<pe;ce++){const Re=r.get(ie[ce]);Re.__webglTexture&&(s.deleteTexture(Re.__webglTexture),u.memory.textures--),r.remove(ie[ce])}r.remove(F)}let j=0;function te(){j=0}function de(){return j}function $(F){j=F}function Y(){const F=j;return F>=o.maxTextures&&ot("WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+o.maxTextures),j+=1,F}function V(F){const b=[];return b.push(F.wrapS),b.push(F.wrapT),b.push(F.wrapR||0),b.push(F.magFilter),b.push(F.minFilter),b.push(F.anisotropy),b.push(F.internalFormat),b.push(F.format),b.push(F.type),b.push(F.generateMipmaps),b.push(F.premultiplyAlpha),b.push(F.flipY),b.push(F.unpackAlignment),b.push(F.colorSpace),b.join()}function W(F,b){const ie=r.get(F);if(F.isVideoTexture&&Q(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ie.__version!==F.version){const ce=F.image;if(ce===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(ie,F,b);return}}else F.isExternalTexture&&(ie.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture,s.TEXTURE0+b)}function re(F,b){const ie=r.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ie.__version!==F.version){ge(ie,F,b);return}else F.isExternalTexture&&(ie.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ie.__webglTexture,s.TEXTURE0+b)}function D(F,b){const ie=r.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ie.__version!==F.version){ge(ie,F,b);return}t.bindTexture(s.TEXTURE_3D,ie.__webglTexture,s.TEXTURE0+b)}function T(F,b){const ie=r.get(F);if(F.isCubeDepthTexture!==!0&&F.version>0&&ie.__version!==F.version){be(ie,F,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture,s.TEXTURE0+b)}const G={[Zd]:s.REPEAT,[sr]:s.CLAMP_TO_EDGE,[Qd]:s.MIRRORED_REPEAT},xe={[Tn]:s.NEAREST,[e1]:s.NEAREST_MIPMAP_NEAREST,[El]:s.NEAREST_MIPMAP_LINEAR,[Un]:s.LINEAR,[sd]:s.LINEAR_MIPMAP_NEAREST,[ds]:s.LINEAR_MIPMAP_LINEAR},Ee={[i1]:s.NEVER,[l1]:s.ALWAYS,[r1]:s.LESS,[$f]:s.LEQUAL,[s1]:s.EQUAL,[Yf]:s.GEQUAL,[a1]:s.GREATER,[o1]:s.NOTEQUAL};function Se(F,b){if(b.type===Fi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===sd||b.magFilter===El||b.magFilter===ds||b.minFilter===Un||b.minFilter===sd||b.minFilter===El||b.minFilter===ds)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,G[b.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,G[b.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,G[b.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,xe[b.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,xe[b.minFilter]),b.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,Ee[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Tn||b.minFilter!==El&&b.minFilter!==ds||b.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function J(F,b){let ie=!1;F.__webglInit===void 0&&(F.__webglInit=!0,b.addEventListener("dispose",O));const ce=b.source;let pe=M.get(ce);pe===void 0&&(pe={},M.set(ce,pe));const Re=V(b);if(Re!==F.__cacheKey){pe[Re]===void 0&&(pe[Re]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ie=!0),pe[Re].usedTimes++;const De=pe[F.__cacheKey];De!==void 0&&(pe[F.__cacheKey].usedTimes--,De.usedTimes===0&&z(b)),F.__cacheKey=Re,F.__webglTexture=pe[Re].texture}return ie}function le(F,b,ie){return Math.floor(Math.floor(F/ie)/b)}function q(F,b,ie,ce){const Re=F.updateRanges;if(Re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,ie,ce,b.data);else{Re.sort((Ze,Oe)=>Ze.start-Oe.start);let De=0;for(let Ze=1;Ze<Re.length;Ze++){const Oe=Re[De],Ue=Re[Ze],nt=Oe.start+Oe.count,rt=le(Ue.start,b.width,4),ct=le(Oe.start,b.width,4);Ue.start<=nt+1&&rt===ct&&le(Ue.start+Ue.count-1,b.width,4)===rt?Oe.count=Math.max(Oe.count,Ue.start+Ue.count-Oe.start):(++De,Re[De]=Ue)}Re.length=De+1;const me=t.getParameter(s.UNPACK_ROW_LENGTH),ye=t.getParameter(s.UNPACK_SKIP_PIXELS),Fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Ze=0,Oe=Re.length;Ze<Oe;Ze++){const Ue=Re[Ze],nt=Math.floor(Ue.start/4),rt=Math.ceil(Ue.count/4),ct=nt%b.width,K=Math.floor(nt/b.width),Ie=rt,_e=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),t.pixelStorei(s.UNPACK_SKIP_ROWS,K),t.texSubImage2D(s.TEXTURE_2D,0,ct,K,Ie,_e,ie,ce,b.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,me),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(s.UNPACK_SKIP_ROWS,Fe)}}function ge(F,b,ie){let ce=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=s.TEXTURE_3D);const pe=J(F,b),Re=b.source;t.bindTexture(ce,F.__webglTexture,s.TEXTURE0+ie);const De=r.get(Re);if(Re.version!==De.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+ie),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const _e=wt.getPrimaries(wt.workingColorSpace),ke=b.colorSpace===Ur?null:wt.getPrimaries(b.colorSpace),Be=b.colorSpace===Ur||_e===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let ye=y(b.image,!1,o.maxTextureSize);ye=cn(b,ye);const Fe=l.convert(b.format,b.colorSpace),Ze=l.convert(b.type);let Oe=A(b.internalFormat,Fe,Ze,b.normalized,b.colorSpace,b.isVideoTexture);Se(ce,b);let Ue;const nt=b.mipmaps,rt=b.isVideoTexture!==!0,ct=De.__version===void 0||pe===!0,K=Re.dataReady,Ie=U(b,ye);if(b.isDepthTexture)Oe=k(b.format===fs,b.type),ct&&(rt?t.texStorage2D(s.TEXTURE_2D,1,Oe,ye.width,ye.height):t.texImage2D(s.TEXTURE_2D,0,Oe,ye.width,ye.height,0,Fe,Ze,null));else if(b.isDataTexture)if(nt.length>0){rt&&ct&&t.texStorage2D(s.TEXTURE_2D,Ie,Oe,nt[0].width,nt[0].height);for(let _e=0,ke=nt.length;_e<ke;_e++)Ue=nt[_e],rt?K&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ue.width,Ue.height,Fe,Ze,Ue.data):t.texImage2D(s.TEXTURE_2D,_e,Oe,Ue.width,Ue.height,0,Fe,Ze,Ue.data);b.generateMipmaps=!1}else rt?(ct&&t.texStorage2D(s.TEXTURE_2D,Ie,Oe,ye.width,ye.height),K&&q(b,ye,Fe,Ze)):t.texImage2D(s.TEXTURE_2D,0,Oe,ye.width,ye.height,0,Fe,Ze,ye.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){rt&&ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,Oe,nt[0].width,nt[0].height,ye.depth);for(let _e=0,ke=nt.length;_e<ke;_e++)if(Ue=nt[_e],b.format!==Ci)if(Fe!==null)if(rt){if(K)if(b.layerUpdates.size>0){const Be=M0(Ue.width,Ue.height,b.format,b.type);for(const Me of b.layerUpdates){const $e=Ue.data.subarray(Me*Be/Ue.data.BYTES_PER_ELEMENT,(Me+1)*Be/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,Me,Ue.width,Ue.height,1,Fe,$e)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Ue.width,Ue.height,ye.depth,Fe,Ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,Oe,Ue.width,Ue.height,ye.depth,0,Ue.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?K&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Ue.width,Ue.height,ye.depth,Fe,Ze,Ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,Oe,Ue.width,Ue.height,ye.depth,0,Fe,Ze,Ue.data)}else{rt&&ct&&t.texStorage2D(s.TEXTURE_2D,Ie,Oe,nt[0].width,nt[0].height);for(let _e=0,ke=nt.length;_e<ke;_e++)Ue=nt[_e],b.format!==Ci?Fe!==null?rt?K&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,Ue.width,Ue.height,Fe,Ue.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,Oe,Ue.width,Ue.height,0,Ue.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?K&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ue.width,Ue.height,Fe,Ze,Ue.data):t.texImage2D(s.TEXTURE_2D,_e,Oe,Ue.width,Ue.height,0,Fe,Ze,Ue.data)}else if(b.isDataArrayTexture)if(rt){if(ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,Oe,ye.width,ye.height,ye.depth),K)if(b.layerUpdates.size>0){const _e=M0(ye.width,ye.height,b.format,b.type);for(const ke of b.layerUpdates){const Be=ye.data.subarray(ke*_e/ye.data.BYTES_PER_ELEMENT,(ke+1)*_e/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ke,ye.width,ye.height,1,Fe,Ze,Be)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Fe,Ze,ye.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,ye.width,ye.height,ye.depth,0,Fe,Ze,ye.data);else if(b.isData3DTexture)rt?(ct&&t.texStorage3D(s.TEXTURE_3D,Ie,Oe,ye.width,ye.height,ye.depth),K&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Fe,Ze,ye.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,ye.width,ye.height,ye.depth,0,Fe,Ze,ye.data);else if(b.isFramebufferTexture){if(ct)if(rt)t.texStorage2D(s.TEXTURE_2D,Ie,Oe,ye.width,ye.height);else{let _e=ye.width,ke=ye.height;for(let Be=0;Be<Ie;Be++)t.texImage2D(s.TEXTURE_2D,Be,Oe,_e,ke,0,Fe,Ze,null),_e>>=1,ke>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const _e=s.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),ye.parentNode!==_e){_e.appendChild(ye),v.add(b),_e.onpaint=ke=>{const Be=ke.changedElements;for(const Me of v)Be.includes(Me.image)&&(Me.needsUpdate=!0)},_e.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ye);else{const Be=s.RGBA,Me=s.RGBA,$e=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Be,Me,$e,ye)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&ct){const _e=At(nt[0]);t.texStorage2D(s.TEXTURE_2D,Ie,Oe,_e.width,_e.height)}for(let _e=0,ke=nt.length;_e<ke;_e++)Ue=nt[_e],rt?K&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Fe,Ze,Ue):t.texImage2D(s.TEXTURE_2D,_e,Oe,Fe,Ze,Ue);b.generateMipmaps=!1}else if(rt){if(ct){const _e=At(ye);t.texStorage2D(s.TEXTURE_2D,Ie,Oe,_e.width,_e.height)}K&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Fe,Ze,ye)}else t.texImage2D(s.TEXTURE_2D,0,Oe,Fe,Ze,ye);S(b)&&N(ce),De.__version=Re.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function be(F,b,ie){if(b.image.length!==6)return;const ce=J(F,b),pe=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+ie);const Re=r.get(pe);if(pe.version!==Re.__version||ce===!0){t.activeTexture(s.TEXTURE0+ie);const De=wt.getPrimaries(wt.workingColorSpace),me=b.colorSpace===Ur?null:wt.getPrimaries(b.colorSpace),ye=b.colorSpace===Ur||De===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const Fe=b.isCompressedTexture||b.image[0].isCompressedTexture,Ze=b.image[0]&&b.image[0].isDataTexture,Oe=[];for(let Me=0;Me<6;Me++)!Fe&&!Ze?Oe[Me]=y(b.image[Me],!0,o.maxCubemapSize):Oe[Me]=Ze?b.image[Me].image:b.image[Me],Oe[Me]=cn(b,Oe[Me]);const Ue=Oe[0],nt=l.convert(b.format,b.colorSpace),rt=l.convert(b.type),ct=A(b.internalFormat,nt,rt,b.normalized,b.colorSpace),K=b.isVideoTexture!==!0,Ie=Re.__version===void 0||ce===!0,_e=pe.dataReady;let ke=U(b,Ue);Se(s.TEXTURE_CUBE_MAP,b);let Be;if(Fe){K&&Ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,ct,Ue.width,Ue.height);for(let Me=0;Me<6;Me++){Be=Oe[Me].mipmaps;for(let $e=0;$e<Be.length;$e++){const Xe=Be[$e];b.format!==Ci?nt!==null?K?_e&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e,0,0,Xe.width,Xe.height,nt,Xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e,ct,Xe.width,Xe.height,0,Xe.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e,0,0,Xe.width,Xe.height,nt,rt,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e,ct,Xe.width,Xe.height,0,nt,rt,Xe.data)}}}else{if(Be=b.mipmaps,K&&Ie){Be.length>0&&ke++;const Me=At(Oe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,ct,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ze){K?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Oe[Me].width,Oe[Me].height,nt,rt,Oe[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ct,Oe[Me].width,Oe[Me].height,0,nt,rt,Oe[Me].data);for(let $e=0;$e<Be.length;$e++){const zt=Be[$e].image[Me].image;K?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e+1,0,0,zt.width,zt.height,nt,rt,zt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e+1,ct,zt.width,zt.height,0,nt,rt,zt.data)}}else{K?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,nt,rt,Oe[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ct,nt,rt,Oe[Me]);for(let $e=0;$e<Be.length;$e++){const Xe=Be[$e];K?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e+1,0,0,nt,rt,Xe.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e+1,ct,nt,rt,Xe.image[Me])}}}S(b)&&N(s.TEXTURE_CUBE_MAP),Re.__version=pe.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function Ae(F,b,ie,ce,pe,Re){const De=l.convert(ie.format,ie.colorSpace),me=l.convert(ie.type),ye=A(ie.internalFormat,De,me,ie.normalized,ie.colorSpace),Fe=r.get(b),Ze=r.get(ie);if(Ze.__renderTarget=b,!Fe.__hasExternalTextures){const Oe=Math.max(1,b.width>>Re),Ue=Math.max(1,b.height>>Re);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,Re,ye,Oe,Ue,b.depth,0,De,me,null):t.texImage2D(pe,Re,ye,Oe,Ue,0,De,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),Wt(b)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,pe,Ze.__webglTexture,0,Dt(b)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,pe,Ze.__webglTexture,Re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function it(F,b,ie){if(s.bindRenderbuffer(s.RENDERBUFFER,F),b.depthBuffer){const ce=b.depthTexture,pe=ce&&ce.isDepthTexture?ce.type:null,Re=k(b.stencilBuffer,pe),De=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Wt(b)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(b),Re,b.width,b.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(b),Re,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Re,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,F)}else{const ce=b.textures;for(let pe=0;pe<ce.length;pe++){const Re=ce[pe],De=l.convert(Re.format,Re.colorSpace),me=l.convert(Re.type),ye=A(Re.internalFormat,De,me,Re.normalized,Re.colorSpace);Wt(b)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(b),ye,b.width,b.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(b),ye,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ye,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function et(F,b,ie){const ce=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=r.get(b.depthTexture);if(pe.__renderTarget=b,(!pe.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ce){if(pe.__webglInit===void 0&&(pe.__webglInit=!0,b.depthTexture.addEventListener("dispose",O)),pe.__webglTexture===void 0){pe.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),Se(s.TEXTURE_CUBE_MAP,b.depthTexture);const Fe=l.convert(b.depthTexture.format),Ze=l.convert(b.depthTexture.type);let Oe;b.depthTexture.format===cr?Oe=s.DEPTH_COMPONENT24:b.depthTexture.format===fs&&(Oe=s.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Oe,b.width,b.height,0,Fe,Ze,null)}}else W(b.depthTexture,0);const Re=pe.__webglTexture,De=Dt(b),me=ce?s.TEXTURE_CUBE_MAP_POSITIVE_X+ie:s.TEXTURE_2D,ye=b.depthTexture.format===fs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===cr)Wt(b)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,me,Re,0,De):s.framebufferTexture2D(s.FRAMEBUFFER,ye,me,Re,0);else if(b.depthTexture.format===fs)Wt(b)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,me,Re,0,De):s.framebufferTexture2D(s.FRAMEBUFFER,ye,me,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(F){const b=r.get(F),ie=F.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==F.depthTexture){const ce=F.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ce){const pe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ce.removeEventListener("dispose",pe)};ce.addEventListener("dispose",pe),b.__depthDisposeCallback=pe}b.__boundDepthTexture=ce}if(F.depthTexture&&!b.__autoAllocateDepthBuffer)if(ie)for(let ce=0;ce<6;ce++)et(b.__webglFramebuffer[ce],F,ce);else{const ce=F.texture.mipmaps;ce&&ce.length>0?et(b.__webglFramebuffer[0],F,0):et(b.__webglFramebuffer,F,0)}else if(ie){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]===void 0)b.__webglDepthbuffer[ce]=s.createRenderbuffer(),it(b.__webglDepthbuffer[ce],F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=b.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Re)}}else{const ce=F.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),it(b.__webglDepthbuffer,F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Re)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(F,b,ie){const ce=r.get(F);b!==void 0&&Ae(ce.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ie!==void 0&&We(F)}function ut(F){const b=F.texture,ie=r.get(F),ce=r.get(b);F.addEventListener("dispose",w);const pe=F.textures,Re=F.isWebGLCubeRenderTarget===!0,De=pe.length>1;if(De||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=b.version,u.memory.textures++),Re){ie.__webglFramebuffer=[];for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0){ie.__webglFramebuffer[me]=[];for(let ye=0;ye<b.mipmaps.length;ye++)ie.__webglFramebuffer[me][ye]=s.createFramebuffer()}else ie.__webglFramebuffer[me]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ie.__webglFramebuffer=[];for(let me=0;me<b.mipmaps.length;me++)ie.__webglFramebuffer[me]=s.createFramebuffer()}else ie.__webglFramebuffer=s.createFramebuffer();if(De)for(let me=0,ye=pe.length;me<ye;me++){const Fe=r.get(pe[me]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),u.memory.textures++)}if(F.samples>0&&Wt(F)===!1){ie.__webglMultisampledFramebuffer=s.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let me=0;me<pe.length;me++){const ye=pe[me];ie.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ie.__webglColorRenderbuffer[me]);const Fe=l.convert(ye.format,ye.colorSpace),Ze=l.convert(ye.type),Oe=A(ye.internalFormat,Fe,Ze,ye.normalized,ye.colorSpace,F.isXRRenderTarget===!0),Ue=Dt(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,Oe,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,ie.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(ie.__webglDepthRenderbuffer=s.createRenderbuffer(),it(ie.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Re){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),Se(s.TEXTURE_CUBE_MAP,b);for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)Ae(ie.__webglFramebuffer[me][ye],F,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ye);else Ae(ie.__webglFramebuffer[me],F,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);S(b)&&N(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let me=0,ye=pe.length;me<ye;me++){const Fe=pe[me],Ze=r.get(Fe);let Oe=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Oe=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Oe,Ze.__webglTexture),Se(Oe,Fe),Ae(ie.__webglFramebuffer,F,Fe,s.COLOR_ATTACHMENT0+me,Oe,0),S(Fe)&&N(Oe)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(me=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,ce.__webglTexture),Se(me,b),b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)Ae(ie.__webglFramebuffer[ye],F,b,s.COLOR_ATTACHMENT0,me,ye);else Ae(ie.__webglFramebuffer,F,b,s.COLOR_ATTACHMENT0,me,0);S(b)&&N(me),t.unbindTexture()}F.depthBuffer&&We(F)}function Et(F){const b=F.textures;for(let ie=0,ce=b.length;ie<ce;ie++){const pe=b[ie];if(S(pe)){const Re=L(F),De=r.get(pe).__webglTexture;t.bindTexture(Re,De),N(Re),t.unbindTexture()}}}const Pt=[],It=[];function Tt(F){if(F.samples>0){if(Wt(F)===!1){const b=F.textures,ie=F.width,ce=F.height;let pe=s.COLOR_BUFFER_BIT;const Re=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=r.get(F),me=b.length>1;if(me)for(let Fe=0;Fe<b.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const ye=F.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Fe=0;Fe<b.length;Fe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Fe]);const Ze=r.get(b[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ze,0)}s.blitFramebuffer(0,0,ie,ce,0,0,ie,ce,pe,s.NEAREST),d===!0&&(Pt.length=0,It.length=0,Pt.push(s.COLOR_ATTACHMENT0+Fe),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Pt.push(Re),It.push(Re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,It)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let Fe=0;Fe<b.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,De.__webglColorRenderbuffer[Fe]);const Ze=r.get(b[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,Ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&d){const b=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Dt(F){return Math.min(o.maxSamples,F.samples)}function Wt(F){const b=r.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Q(F){const b=u.render.frame;g.get(F)!==b&&(g.set(F,b),F.update())}function cn(F,b){const ie=F.colorSpace,ce=F.format,pe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ie!==sc&&ie!==Ur&&(wt.getTransfer(ie)===Bt?(ce!==Ci||pe!==ri)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",ie)),b}function At(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(f.width=F.naturalWidth||F.width,f.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(f.width=F.displayWidth,f.height=F.displayHeight):(f.width=F.width,f.height=F.height),f}this.allocateTextureUnit=Y,this.resetTextureUnits=te,this.getTextureUnits=de,this.setTextureUnits=$,this.setTexture2D=W,this.setTexture2DArray=re,this.setTexture3D=D,this.setTextureCube=T,this.rebindTextures=lt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Wt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ub(s,e){function t(r,o=Ur){let l;const u=wt.getTransfer(o);if(r===ri)return s.UNSIGNED_BYTE;if(r===Gf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===jf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Ng)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Pg)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Cg)return s.BYTE;if(r===Rg)return s.SHORT;if(r===fo)return s.UNSIGNED_SHORT;if(r===Hf)return s.INT;if(r===Hi)return s.UNSIGNED_INT;if(r===Fi)return s.FLOAT;if(r===lr)return s.HALF_FLOAT;if(r===Lg)return s.ALPHA;if(r===Dg)return s.RGB;if(r===Ci)return s.RGBA;if(r===cr)return s.DEPTH_COMPONENT;if(r===fs)return s.DEPTH_STENCIL;if(r===Ig)return s.RED;if(r===Wf)return s.RED_INTEGER;if(r===ms)return s.RG;if(r===Xf)return s.RG_INTEGER;if(r===qf)return s.RGBA_INTEGER;if(r===Kl||r===Zl||r===Ql||r===Jl)if(u===Bt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Kl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Zl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Kl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Zl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Jl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jd||r===ef||r===tf||r===nf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Jd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ef)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===tf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===nf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rf||r===sf||r===af||r===of||r===lf||r===ic||r===cf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===rf||r===sf)return u===Bt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===af)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===of)return l.COMPRESSED_R11_EAC;if(r===lf)return l.COMPRESSED_SIGNED_R11_EAC;if(r===ic)return l.COMPRESSED_RG11_EAC;if(r===cf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===uf||r===df||r===ff||r===hf||r===pf||r===mf||r===gf||r===xf||r===vf||r===_f||r===yf||r===Sf||r===Mf||r===Ef)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===uf)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===df)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ff)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===hf)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===pf)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===mf)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===gf)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xf)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===vf)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===_f)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===yf)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sf)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Mf)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ef)return u===Bt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===wf||r===bf||r===Tf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===wf)return u===Bt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===bf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Tf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Af||r===Cf||r===rc||r===Rf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Af)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Cf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Rf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ho?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fb=`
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

}`;class Ob{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new Gg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Gi({vertexShader:kb,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new xs(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bb extends _s{constructor(e,t){super();const r=this;let o=null,l=1,u=null,p="local-floor",d=1,f=null,g=null,v=null,x=null,M=null,E=null;const C=typeof XRWebGLBinding<"u",y=new Ob,S={},N=t.getContextAttributes();let L=null,A=null;const k=[],U=[],O=new St;let w=null;const I=new In;I.viewport=new sn;const z=new In;z.viewport=new sn;const B=[I,z],j=new Y1;let te=null,de=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let le=k[J];return le===void 0&&(le=new hd,k[J]=le),le.getTargetRaySpace()},this.getControllerGrip=function(J){let le=k[J];return le===void 0&&(le=new hd,k[J]=le),le.getGripSpace()},this.getHand=function(J){let le=k[J];return le===void 0&&(le=new hd,k[J]=le),le.getHandSpace()};function $(J){const le=U.indexOf(J.inputSource);if(le===-1)return;const q=k[le];q!==void 0&&(q.update(J.inputSource,J.frame,f||u),q.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",Y),o.removeEventListener("inputsourceschange",V);for(let J=0;J<k.length;J++){const le=U[J];le!==null&&(U[J]=null,k[J].disconnect(le))}te=null,de=null,y.reset();for(const J in S)delete S[J];e.setRenderTarget(L),M=null,x=null,v=null,o=null,A=null,Se.stop(),r.isPresenting=!1,e.setPixelRatio(w),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){p=J,r.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||u},this.setReferenceSpace=function(J){f=J},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return v===null&&C&&(v=new XRWebGLBinding(o,t)),v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(L=e.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",Y),o.addEventListener("inputsourceschange",V),N.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(O),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ge=null,be=null;N.depth&&(be=N.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=N.stencil?fs:cr,ge=N.stencil?ho:Hi);const Ae={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:l};v=this.getBinding(),x=v.createProjectionLayer(Ae),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),A=new zi(x.textureWidth,x.textureHeight,{format:Ci,type:ri,depthTexture:new ha(x.textureWidth,x.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const q={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,q),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),A=new zi(M.framebufferWidth,M.framebufferHeight,{format:Ci,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(d),f=null,u=await o.requestReferenceSpace(p),Se.setContext(o),Se.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function V(J){for(let le=0;le<J.removed.length;le++){const q=J.removed[le],ge=U.indexOf(q);ge>=0&&(U[ge]=null,k[ge].disconnect(q))}for(let le=0;le<J.added.length;le++){const q=J.added[le];let ge=U.indexOf(q);if(ge===-1){for(let Ae=0;Ae<k.length;Ae++)if(Ae>=U.length){U.push(q),ge=Ae;break}else if(U[Ae]===null){U[Ae]=q,ge=Ae;break}if(ge===-1)break}const be=k[ge];be&&be.connect(q)}}const W=new ne,re=new ne;function D(J,le,q){W.setFromMatrixPosition(le.matrixWorld),re.setFromMatrixPosition(q.matrixWorld);const ge=W.distanceTo(re),be=le.projectionMatrix.elements,Ae=q.projectionMatrix.elements,it=be[14]/(be[10]-1),et=be[14]/(be[10]+1),We=(be[9]+1)/be[5],lt=(be[9]-1)/be[5],ut=(be[8]-1)/be[0],Et=(Ae[8]+1)/Ae[0],Pt=it*ut,It=it*Et,Tt=ge/(-ut+Et),Dt=Tt*-ut;if(le.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Dt),J.translateZ(Tt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),be[10]===-1)J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Wt=it+Tt,Q=et+Tt,cn=Pt-Dt,At=It+(ge-Dt),F=We*et/Q*Wt,b=lt*et/Q*Wt;J.projectionMatrix.makePerspective(cn,At,F,b,Wt,Q),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function T(J,le){le===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(le.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let le=J.near,q=J.far;y.texture!==null&&(y.depthNear>0&&(le=y.depthNear),y.depthFar>0&&(q=y.depthFar)),j.near=z.near=I.near=le,j.far=z.far=I.far=q,(te!==j.near||de!==j.far)&&(o.updateRenderState({depthNear:j.near,depthFar:j.far}),te=j.near,de=j.far),j.layers.mask=J.layers.mask|6,I.layers.mask=j.layers.mask&-5,z.layers.mask=j.layers.mask&-3;const ge=J.parent,be=j.cameras;T(j,ge);for(let Ae=0;Ae<be.length;Ae++)T(be[Ae],ge);be.length===2?D(j,I,z):j.projectionMatrix.copy(I.projectionMatrix),G(J,j,ge)};function G(J,le,q){q===null?J.matrix.copy(le.matrixWorld):(J.matrix.copy(q.matrixWorld),J.matrix.invert(),J.matrix.multiply(le.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Pf*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(x===null&&M===null))return d},this.setFoveation=function(J){d=J,x!==null&&(x.fixedFoveation=J),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(j)},this.getCameraTexture=function(J){return S[J]};let xe=null;function Ee(J,le){if(g=le.getViewerPose(f||u),E=le,g!==null){const q=g.views;M!==null&&(e.setRenderTargetFramebuffer(A,M.framebuffer),e.setRenderTarget(A));let ge=!1;q.length!==j.cameras.length&&(j.cameras.length=0,ge=!0);for(let et=0;et<q.length;et++){const We=q[et];let lt=null;if(M!==null)lt=M.getViewport(We);else{const Et=v.getViewSubImage(x,We);lt=Et.viewport,et===0&&(e.setRenderTargetTextures(A,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(A))}let ut=B[et];ut===void 0&&(ut=new In,ut.layers.enable(et),ut.viewport=new sn,B[et]=ut),ut.matrix.fromArray(We.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(We.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(lt.x,lt.y,lt.width,lt.height),et===0&&(j.matrix.copy(ut.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),ge===!0&&j.cameras.push(ut)}const be=o.enabledFeatures;if(be&&be.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&C){v=r.getBinding();const et=v.getDepthInformation(q[0]);et&&et.isValid&&et.texture&&y.init(et,o.renderState)}if(be&&be.includes("camera-access")&&C){e.state.unbindTexture(),v=r.getBinding();for(let et=0;et<q.length;et++){const We=q[et].camera;if(We){let lt=S[We];lt||(lt=new Gg,S[We]=lt);const ut=v.getCameraImage(We);lt.sourceTexture=ut}}}}for(let q=0;q<k.length;q++){const ge=U[q],be=k[q];ge!==null&&be!==void 0&&be.update(ge,le,f||u)}xe&&xe(J,le),le.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:le}),E=null}const Se=new Yg;Se.setAnimationLoop(Ee),this.setAnimationLoop=function(J){xe=J},this.dispose=function(){}}}const zb=new Jt,nx=new mt;nx.set(-1,0,0,0,1,0,0,0,1);function Vb(s,e){function t(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function r(y,S){S.color.getRGB(y.fogColor.value,jg(s)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function o(y,S,N,L,A){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(y,S):S.isMeshLambertMaterial?(l(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(y,S),v(y,S)):S.isMeshPhongMaterial?(l(y,S),g(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,A)):S.isMeshMatcapMaterial?(l(y,S),E(y,S)):S.isMeshDepthMaterial?l(y,S):S.isMeshDistanceMaterial?(l(y,S),C(y,S)):S.isMeshNormalMaterial?l(y,S):S.isLineBasicMaterial?(u(y,S),S.isLineDashedMaterial&&p(y,S)):S.isPointsMaterial?d(y,S,N,L):S.isSpriteMaterial?f(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,t(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Zn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,t(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Zn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,t(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,t(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const N=e.get(S),L=N.envMap,A=N.envMapRotation;L&&(y.envMap.value=L,y.envMapRotation.value.setFromMatrix4(zb.makeRotationFromEuler(A)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(nx),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,y.aoMapTransform))}function u(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform))}function p(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function d(y,S,N,L){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*N,y.scale.value=L*.5,S.map&&(y.map.value=S.map,t(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function f(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function g(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function v(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,N){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Zn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=N.texture,y.transmissionSamplerSize.value.set(N.width,N.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const N=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(N.matrixWorld),y.nearDistance.value=N.shadow.camera.near,y.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Hb(s,e,t,r){let o={},l={},u=[];const p=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function d(A,k){const U=k.program;r.uniformBlockBinding(A,U)}function f(A,k){let U=o[A.id];U===void 0&&(y(A),U=g(A),o[A.id]=U,A.addEventListener("dispose",N));const O=k.program;r.updateUBOMapping(A,O);const w=e.render.frame;l[A.id]!==w&&(x(A),l[A.id]=w)}function g(A){const k=v();A.__bindingPointIndex=k;const U=s.createBuffer(),O=A.__size,w=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,O,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,k,U),U}function v(){for(let A=0;A<p;A++)if(u.indexOf(A)===-1)return u.push(A),A;return Nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(A){const k=o[A.id],U=A.uniforms,O=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,k);for(let w=0,I=U.length;w<I;w++){const z=U[w];if(Array.isArray(z))for(let B=0,j=z.length;B<j;B++)M(z[B],w,B,O);else M(z,w,0,O)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(A,k,U,O){if(C(A,k,U,O)===!0){const w=A.__offset,I=A.value;if(Array.isArray(I)){let z=0;for(let B=0;B<I.length;B++){const j=I[B],te=S(j);E(j,A.__data,z),typeof j!="number"&&typeof j!="boolean"&&!j.isMatrix3&&!ArrayBuffer.isView(j)&&(z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}}else E(I,A.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,A.__data)}}function E(A,k,U){typeof A=="number"||typeof A=="boolean"?k[0]=A:A.isMatrix3?(k[0]=A.elements[0],k[1]=A.elements[1],k[2]=A.elements[2],k[3]=0,k[4]=A.elements[3],k[5]=A.elements[4],k[6]=A.elements[5],k[7]=0,k[8]=A.elements[6],k[9]=A.elements[7],k[10]=A.elements[8],k[11]=0):ArrayBuffer.isView(A)?k.set(new A.constructor(A.buffer,A.byteOffset,k.length)):A.toArray(k,U)}function C(A,k,U,O){const w=A.value,I=k+"_"+U;if(O[I]===void 0)return typeof w=="number"||typeof w=="boolean"?O[I]=w:ArrayBuffer.isView(w)?O[I]=w.slice():O[I]=w.clone(),!0;{const z=O[I];if(typeof w=="number"||typeof w=="boolean"){if(z!==w)return O[I]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(z.equals(w)===!1)return z.copy(w),!0}}return!1}function y(A){const k=A.uniforms;let U=0;const O=16;for(let I=0,z=k.length;I<z;I++){const B=Array.isArray(k[I])?k[I]:[k[I]];for(let j=0,te=B.length;j<te;j++){const de=B[j],$=Array.isArray(de.value)?de.value:[de.value];for(let Y=0,V=$.length;Y<V;Y++){const W=$[Y],re=S(W),D=U%O,T=D%re.boundary,G=D+T;U+=T,G!==0&&O-G<re.storage&&(U+=O-G),de.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=U,U+=re.storage}}}const w=U%O;return w>0&&(U+=O-w),A.__size=U,A.__cache={},this}function S(A){const k={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(k.boundary=4,k.storage=4):A.isVector2?(k.boundary=8,k.storage=8):A.isVector3||A.isColor?(k.boundary=16,k.storage=12):A.isVector4?(k.boundary=16,k.storage=16):A.isMatrix3?(k.boundary=48,k.storage=48):A.isMatrix4?(k.boundary=64,k.storage=64):A.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(k.boundary=16,k.storage=A.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",A),k}function N(A){const k=A.target;k.removeEventListener("dispose",N);const U=u.indexOf(k.__bindingPointIndex);u.splice(U,1),s.deleteBuffer(o[k.id]),delete o[k.id],delete l[k.id]}function L(){for(const A in o)s.deleteBuffer(o[A]);u=[],o={},l={}}return{bind:d,update:f,dispose:L}}const Gb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function jb(){return Ui===null&&(Ui=new L1(Gb,16,16,ms,lr),Ui.name="DFG_LUT",Ui.minFilter=Un,Ui.magFilter=Un,Ui.wrapS=sr,Ui.wrapT=sr,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class yc{constructor(e={}){const{canvas:t=u1(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:p=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:x=!1,outputBufferType:M=ri}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=u;const C=M,y=new Set([qf,Xf,Wf]),S=new Set([ri,Hi,fo,ho,Gf,jf]),N=new Uint32Array(4),L=new Int32Array(4),A=new ne;let k=null,U=null;const O=[],w=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let B=!1,j=null,te=null,de=null,$=null;this._outputColorSpace=pi;let Y=0,V=0,W=null,re=-1,D=null;const T=new sn,G=new sn;let xe=null;const Ee=new yt(0);let Se=0,J=t.width,le=t.height,q=1,ge=null,be=null;const Ae=new sn(0,0,J,le),it=new sn(0,0,J,le);let et=!1;const We=new Jf;let lt=!1,ut=!1;const Et=new Jt,Pt=new ne,It=new sn,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function Wt(){return W===null?q:1}let Q=r;function cn(P,ee){return t.getContext(P,ee)}try{const P={alpha:!0,depth:o,stencil:l,antialias:p,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vf}`),t.addEventListener("webglcontextlost",zt,!1),t.addEventListener("webglcontextrestored",Ut,!1),t.addEventListener("webglcontextcreationerror",An,!1),Q===null){const ee="webgl2";if(Q=cn(ee,P),Q===null)throw cn(ee)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(P){throw Nt("WebGLRenderer: "+P.message),P}let At,F,b,ie,ce,pe,Re,De,me,ye,Fe,Ze,Oe,Ue,nt,rt,ct,K,Ie,_e,ke,Be,Me;function $e(){At=new jE(Q),At.init(),ke=new Ub(Q,At),F=new kE(Q,At,e,ke),b=new Db(Q,At),F.reversedDepthBuffer&&x&&b.buffers.depth.setReversed(!0),te=Q.createFramebuffer(),de=Q.createFramebuffer(),$=Q.createFramebuffer(),ie=new qE(Q),ce=new _b,pe=new Ib(Q,At,b,ce,F,ke,ie),Re=new GE(z),De=new Z1(Q),Be=new IE(Q,De),me=new WE(Q,De,ie,Be),ye=new YE(Q,me,De,Be,ie),K=new $E(Q,F,pe),nt=new FE(ce),Fe=new vb(z,Re,At,F,Be,nt),Ze=new Vb(z,ce),Oe=new Sb,Ue=new Ab(At),ct=new DE(z,Re,b,ye,E,d),rt=new Lb(z,ye,F),Me=new Hb(Q,ie,F,b),Ie=new UE(Q,At,ie),_e=new XE(Q,At,ie),ie.programs=Fe.programs,z.capabilities=F,z.extensions=At,z.properties=ce,z.renderLists=Oe,z.shadowMap=rt,z.state=b,z.info=ie}$e(),C!==ri&&(I=new ZE(C,t.width,t.height,p,o,l));const Xe=new Bb(z,Q);this.xr=Xe,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const P=At.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=At.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(P){P!==void 0&&(q=P,this.setSize(J,le,!1))},this.getSize=function(P){return P.set(J,le)},this.setSize=function(P,ee,fe=!0){if(Xe.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}J=P,le=ee,t.width=Math.floor(P*q),t.height=Math.floor(ee*q),fe===!0&&(t.style.width=P+"px",t.style.height=ee+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,P,ee)},this.getDrawingBufferSize=function(P){return P.set(J*q,le*q).floor()},this.setDrawingBufferSize=function(P,ee,fe){J=P,le=ee,q=fe,t.width=Math.floor(P*fe),t.height=Math.floor(ee*fe),this.setViewport(0,0,P,ee)},this.setEffects=function(P){if(C===ri){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let ee=0;ee<P.length;ee++)if(P[ee].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(Ae)},this.setViewport=function(P,ee,fe,oe){P.isVector4?Ae.set(P.x,P.y,P.z,P.w):Ae.set(P,ee,fe,oe),b.viewport(T.copy(Ae).multiplyScalar(q).round())},this.getScissor=function(P){return P.copy(it)},this.setScissor=function(P,ee,fe,oe){P.isVector4?it.set(P.x,P.y,P.z,P.w):it.set(P,ee,fe,oe),b.scissor(G.copy(it).multiplyScalar(q).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(P){b.setScissorTest(et=P)},this.setOpaqueSort=function(P){ge=P},this.setTransparentSort=function(P){be=P},this.getClearColor=function(P){return P.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(P=!0,ee=!0,fe=!0){let oe=0;if(P){let ae=!1;if(W!==null){const Le=W.texture.format;ae=y.has(Le)}if(ae){const Le=W.texture.type,Ge=S.has(Le),Pe=ct.getClearColor(),Ye=ct.getClearAlpha(),tt=Pe.r,ht=Pe.g,pt=Pe.b;Ge?(N[0]=tt,N[1]=ht,N[2]=pt,N[3]=Ye,Q.clearBufferuiv(Q.COLOR,0,N)):(L[0]=tt,L[1]=ht,L[2]=pt,L[3]=Ye,Q.clearBufferiv(Q.COLOR,0,L))}else oe|=Q.COLOR_BUFFER_BIT}ee&&(oe|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(oe|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&Q.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),j=P},this.dispose=function(){t.removeEventListener("webglcontextlost",zt,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",An,!1),ct.dispose(),Oe.dispose(),Ue.dispose(),ce.dispose(),Re.dispose(),ye.dispose(),Be.dispose(),Me.dispose(),Fe.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",_o),Xe.removeEventListener("sessionend",yo),Fn.stop()};function zt(P){P.preventDefault(),$m("WebGLRenderer: Context Lost."),B=!0}function Ut(){$m("WebGLRenderer: Context Restored."),B=!1;const P=ie.autoReset,ee=rt.enabled,fe=rt.autoUpdate,oe=rt.needsUpdate,ae=rt.type;$e(),ie.autoReset=P,rt.enabled=ee,rt.autoUpdate=fe,rt.needsUpdate=oe,rt.type=ae}function An(P){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ai(P){const ee=P.target;ee.removeEventListener("dispose",ai),Br(ee)}function Br(P){Ss(P),ce.remove(P)}function Ss(P){const ee=ce.get(P).programs;ee!==void 0&&(ee.forEach(function(fe){Fe.releaseProgram(fe)}),P.isShaderMaterial&&Fe.releaseShaderCache(P))}this.renderBufferDirect=function(P,ee,fe,oe,ae,Le){ee===null&&(ee=Tt);const Ge=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Pe=en(P,ee,fe,oe,ae);b.setMaterial(oe,Ge);let Ye=fe.index,tt=1;if(oe.wireframe===!0){if(Ye=me.getWireframeAttribute(fe),Ye===void 0)return;tt=2}const ht=fe.drawRange,pt=fe.attributes.position;let Qe=ht.start*tt,Ct=(ht.start+ht.count)*tt;Le!==null&&(Qe=Math.max(Qe,Le.start*tt),Ct=Math.min(Ct,(Le.start+Le.count)*tt)),Ye!==null?(Qe=Math.max(Qe,0),Ct=Math.min(Ct,Ye.count)):pt!=null&&(Qe=Math.max(Qe,0),Ct=Math.min(Ct,pt.count));const Xt=Ct-Qe;if(Xt<0||Xt===1/0)return;Be.setup(ae,oe,Pe,fe,Ye);let Zt,Ft=Ie;if(Ye!==null&&(Zt=De.get(Ye),Ft=_e,Ft.setIndex(Zt)),ae.isMesh)oe.wireframe===!0?(b.setLineWidth(oe.wireframeLinewidth*Wt()),Ft.setMode(Q.LINES)):Ft.setMode(Q.TRIANGLES);else if(ae.isLine){let un=oe.linewidth;un===void 0&&(un=1),b.setLineWidth(un*Wt()),ae.isLineSegments?Ft.setMode(Q.LINES):ae.isLineLoop?Ft.setMode(Q.LINE_LOOP):Ft.setMode(Q.LINE_STRIP)}else ae.isPoints?Ft.setMode(Q.POINTS):ae.isSprite&&Ft.setMode(Q.TRIANGLES);if(ae.isBatchedMesh)if(At.get("WEBGL_multi_draw"))Ft.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const un=ae._multiDrawStarts,Ve=ae._multiDrawCounts,En=ae._multiDrawCount,xt=Ye?De.get(Ye).bytesPerElement:1,Hn=ce.get(oe).currentProgram.getUniforms();for(let Gn=0;Gn<En;Gn++)Hn.setValue(Q,"_gl_DrawID",Gn),Ft.render(un[Gn]/xt,Ve[Gn])}else if(ae.isInstancedMesh)Ft.renderInstances(Qe,Xt,ae.count);else if(fe.isInstancedBufferGeometry){const un=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ve=Math.min(fe.instanceCount,un);Ft.renderInstances(Qe,Xt,Ve)}else Ft.render(Qe,Xt)};function zr(P,ee,fe){P.transparent===!0&&P.side===mi&&P.forceSinglePass===!1?(P.side=Zn,P.needsUpdate=!0,Gr(P,ee,fe),P.side=Fr,P.needsUpdate=!0,Gr(P,ee,fe),P.side=mi):Gr(P,ee,fe)}this.compile=function(P,ee,fe=null){fe===null&&(fe=P),U=Ue.get(fe),U.init(ee),w.push(U),fe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(ee.layers)&&(U.pushLight(ae),ae.castShadow&&U.pushShadow(ae))}),P!==fe&&P.traverseVisible(function(ae){ae.isLight&&ae.layers.test(ee.layers)&&(U.pushLight(ae),ae.castShadow&&U.pushShadow(ae))}),U.setupLights();const oe=new Set;return P.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Le=ae.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){const Pe=Le[Ge];zr(Pe,fe,ae),oe.add(Pe)}else zr(Le,fe,ae),oe.add(Le)}),U=w.pop(),oe},this.compileAsync=function(P,ee,fe=null){const oe=this.compile(P,ee,fe);return new Promise(ae=>{function Le(){if(oe.forEach(function(Ge){ce.get(Ge).currentProgram.isReady()&&oe.delete(Ge)}),oe.size===0){ae(P);return}setTimeout(Le,10)}At.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Vr=null;function Sc(P){Vr&&Vr(P)}function _o(){Fn.stop()}function yo(){Fn.start()}const Fn=new Yg;Fn.setAnimationLoop(Sc),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(P){Vr=P,Xe.setAnimationLoop(P),P===null?Fn.stop():Fn.start()},Xe.addEventListener("sessionstart",_o),Xe.addEventListener("sessionend",yo),this.render=function(P,ee){if(ee!==void 0&&ee.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;j!==null&&j.renderStart(P,ee);const fe=Xe.enabled===!0&&Xe.isPresenting===!0,oe=I!==null&&(W===null||fe)&&I.begin(z,W);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(ee),ee=Xe.getCamera()),P.isScene===!0&&P.onBeforeRender(z,P,ee,W),U=Ue.get(P,w.length),U.init(ee),U.state.textureUnits=pe.getTextureUnits(),w.push(U),Et.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),We.setFromProjectionMatrix(Et,Oi,ee.reversedDepth),ut=this.localClippingEnabled,lt=nt.init(this.clippingPlanes,ut),k=Oe.get(P,O.length),k.init(),O.push(k),Xe.enabled===!0&&Xe.isPresenting===!0){const Ge=z.xr.getDepthSensingMesh();Ge!==null&&Ms(Ge,ee,-1/0,z.sortObjects)}Ms(P,ee,0,z.sortObjects),k.finish(),z.sortObjects===!0&&k.sort(ge,be,ee.reversedDepth),Dt=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,Dt&&ct.addToRenderList(k,P),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),lt===!0&&nt.beginShadows();const ae=U.state.shadowsArray;if(rt.render(ae,P,ee),lt===!0&&nt.endShadows(),(oe&&I.hasRenderPass())===!1){const Ge=k.opaque,Pe=k.transmissive;if(U.setupLights(),ee.isArrayCamera){const Ye=ee.cameras;if(Pe.length>0)for(let tt=0,ht=Ye.length;tt<ht;tt++){const pt=Ye[tt];So(Ge,Pe,P,pt)}Dt&&ct.render(P);for(let tt=0,ht=Ye.length;tt<ht;tt++){const pt=Ye[tt];xa(k,P,pt,pt.viewport)}}else Pe.length>0&&So(Ge,Pe,P,ee),Dt&&ct.render(P),xa(k,P,ee)}W!==null&&V===0&&(pe.updateMultisampleRenderTarget(W),pe.updateRenderTargetMipmap(W)),oe&&I.end(z),P.isScene===!0&&P.onAfterRender(z,P,ee),Be.resetDefaultState(),re=-1,D=null,w.pop(),w.length>0?(U=w[w.length-1],pe.setTextureUnits(U.state.textureUnits),lt===!0&&nt.setGlobalState(z.clippingPlanes,U.state.camera)):U=null,O.pop(),O.length>0?k=O[O.length-1]:k=null,j!==null&&j.renderEnd()};function Ms(P,ee,fe,oe){if(P.visible===!1)return;if(P.layers.test(ee.layers)){if(P.isGroup)fe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(ee);else if(P.isLightProbeGrid)U.pushLightProbeGrid(P);else if(P.isLight)U.pushLight(P),P.castShadow&&U.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||We.intersectsSprite(P)){oe&&It.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Et);const Ge=ye.update(P),Pe=P.material;Pe.visible&&k.push(P,Ge,Pe,fe,It.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||We.intersectsObject(P))){const Ge=ye.update(P),Pe=P.material;if(oe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),It.copy(P.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),It.copy(Ge.boundingSphere.center)),It.applyMatrix4(P.matrixWorld).applyMatrix4(Et)),Array.isArray(Pe)){const Ye=Ge.groups;for(let tt=0,ht=Ye.length;tt<ht;tt++){const pt=Ye[tt],Qe=Pe[pt.materialIndex];Qe&&Qe.visible&&k.push(P,Ge,Qe,fe,It.z,pt)}}else Pe.visible&&k.push(P,Ge,Pe,fe,It.z,null)}}const Le=P.children;for(let Ge=0,Pe=Le.length;Ge<Pe;Ge++)Ms(Le[Ge],ee,fe,oe)}function xa(P,ee,fe,oe){const{opaque:ae,transmissive:Le,transparent:Ge}=P;U.setupLightsView(fe),lt===!0&&nt.setGlobalState(z.clippingPlanes,fe),oe&&b.viewport(T.copy(oe)),ae.length>0&&Hr(ae,ee,fe),Le.length>0&&Hr(Le,ee,fe),Ge.length>0&&Hr(Ge,ee,fe),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function So(P,ee,fe,oe){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[oe.id]===void 0){const Qe=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[oe.id]=new zi(1,1,{generateMipmaps:!0,type:Qe?lr:ri,minFilter:ds,samples:Math.max(4,F.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace})}const Le=U.state.transmissionRenderTarget[oe.id],Ge=oe.viewport||T;Le.setSize(Ge.z*z.transmissionResolutionScale,Ge.w*z.transmissionResolutionScale);const Pe=z.getRenderTarget(),Ye=z.getActiveCubeFace(),tt=z.getActiveMipmapLevel();z.setRenderTarget(Le),z.getClearColor(Ee),Se=z.getClearAlpha(),Se<1&&z.setClearColor(16777215,.5),z.clear(),Dt&&ct.render(fe);const ht=z.toneMapping;z.toneMapping=Bi;const pt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),U.setupLightsView(oe),lt===!0&&nt.setGlobalState(z.clippingPlanes,oe),Hr(P,fe,oe),pe.updateMultisampleRenderTarget(Le),pe.updateRenderTargetMipmap(Le),At.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ct=0,Xt=ee.length;Ct<Xt;Ct++){const Zt=ee[Ct],{object:Ft,geometry:un,material:Ve,group:En}=Zt;if(Ve.side===mi&&Ft.layers.test(oe.layers)){const xt=Ve.side;Ve.side=Zn,Ve.needsUpdate=!0,va(Ft,fe,oe,un,Ve,En),Ve.side=xt,Ve.needsUpdate=!0,Qe=!0}}Qe===!0&&(pe.updateMultisampleRenderTarget(Le),pe.updateRenderTargetMipmap(Le))}z.setRenderTarget(Pe,Ye,tt),z.setClearColor(Ee,Se),pt!==void 0&&(oe.viewport=pt),z.toneMapping=ht}function Hr(P,ee,fe){const oe=ee.isScene===!0?ee.overrideMaterial:null;for(let ae=0,Le=P.length;ae<Le;ae++){const Ge=P[ae],{object:Pe,geometry:Ye,group:tt}=Ge;let ht=Ge.material;ht.allowOverride===!0&&oe!==null&&(ht=oe),Pe.layers.test(fe.layers)&&va(Pe,ee,fe,Ye,ht,tt)}}function va(P,ee,fe,oe,ae,Le){P.onBeforeRender(z,ee,fe,oe,ae,Le),P.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ae.onBeforeRender(z,ee,fe,oe,P,Le),ae.transparent===!0&&ae.side===mi&&ae.forceSinglePass===!1?(ae.side=Zn,ae.needsUpdate=!0,z.renderBufferDirect(fe,ee,oe,ae,P,Le),ae.side=Fr,ae.needsUpdate=!0,z.renderBufferDirect(fe,ee,oe,ae,P,Le),ae.side=mi):z.renderBufferDirect(fe,ee,oe,ae,P,Le),P.onAfterRender(z,ee,fe,oe,ae,Le)}function Gr(P,ee,fe){ee.isScene!==!0&&(ee=Tt);const oe=ce.get(P),ae=U.state.lights,Le=U.state.shadowsArray,Ge=ae.state.version,Pe=Fe.getParameters(P,ae.state,Le,ee,fe,U.state.lightProbeGridArray),Ye=Fe.getProgramCacheKey(Pe);let tt=oe.programs;oe.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?ee.environment:null,oe.fog=ee.fog;const ht=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;oe.envMap=Re.get(P.envMap||oe.environment,ht),oe.envMapRotation=oe.environment!==null&&P.envMap===null?ee.environmentRotation:P.envMapRotation,tt===void 0&&(P.addEventListener("dispose",ai),tt=new Map,oe.programs=tt);let pt=tt.get(Ye);if(pt!==void 0){if(oe.currentProgram===pt&&oe.lightsStateVersion===Ge)return Mo(P,Pe),pt}else Pe.uniforms=Fe.getUniforms(P),j!==null&&P.isNodeMaterial&&j.build(P,fe,Pe),P.onBeforeCompile(Pe,z),pt=Fe.acquireProgram(Pe,Ye),tt.set(Ye,pt),oe.uniforms=Pe.uniforms;const Qe=oe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Qe.clippingPlanes=nt.uniform),Mo(P,Pe),oe.needsLights=ya(P),oe.lightsStateVersion=Ge,oe.needsLights&&(Qe.ambientLightColor.value=ae.state.ambient,Qe.lightProbe.value=ae.state.probe,Qe.directionalLights.value=ae.state.directional,Qe.directionalLightShadows.value=ae.state.directionalShadow,Qe.spotLights.value=ae.state.spot,Qe.spotLightShadows.value=ae.state.spotShadow,Qe.rectAreaLights.value=ae.state.rectArea,Qe.ltc_1.value=ae.state.rectAreaLTC1,Qe.ltc_2.value=ae.state.rectAreaLTC2,Qe.pointLights.value=ae.state.point,Qe.pointLightShadows.value=ae.state.pointShadow,Qe.hemisphereLights.value=ae.state.hemi,Qe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Qe.spotLightMatrix.value=ae.state.spotLightMatrix,Qe.spotLightMap.value=ae.state.spotLightMap,Qe.pointShadowMatrix.value=ae.state.pointShadowMatrix),oe.lightProbeGrid=U.state.lightProbeGridArray.length>0,oe.currentProgram=pt,oe.uniformsList=null,pt}function _a(P){if(P.uniformsList===null){const ee=P.currentProgram.getUniforms();P.uniformsList=ec.seqWithValue(ee.seq,P.uniforms)}return P.uniformsList}function Mo(P,ee){const fe=ce.get(P);fe.outputColorSpace=ee.outputColorSpace,fe.batching=ee.batching,fe.batchingColor=ee.batchingColor,fe.instancing=ee.instancing,fe.instancingColor=ee.instancingColor,fe.instancingMorph=ee.instancingMorph,fe.skinning=ee.skinning,fe.morphTargets=ee.morphTargets,fe.morphNormals=ee.morphNormals,fe.morphColors=ee.morphColors,fe.morphTargetsCount=ee.morphTargetsCount,fe.numClippingPlanes=ee.numClippingPlanes,fe.numIntersection=ee.numClipIntersection,fe.vertexAlphas=ee.vertexAlphas,fe.vertexTangents=ee.vertexTangents,fe.toneMapping=ee.toneMapping}function Mc(P,ee){if(P.length===0)return null;if(P.length===1)return P[0].texture!==null?P[0]:null;A.setFromMatrixPosition(ee.matrixWorld);for(let fe=0,oe=P.length;fe<oe;fe++){const ae=P[fe];if(ae.texture!==null&&ae.boundingBox.containsPoint(A))return ae}return null}function en(P,ee,fe,oe,ae){ee.isScene!==!0&&(ee=Tt),pe.resetTextureUnits();const Le=ee.fog,Ge=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?ee.environment:null,Pe=W===null?z.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:wt.workingColorSpace,Ye=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,tt=Re.get(oe.envMap||Ge,Ye),ht=oe.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pt=!!fe.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Qe=!!fe.morphAttributes.position,Ct=!!fe.morphAttributes.normal,Xt=!!fe.morphAttributes.color;let Zt=Bi;oe.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Zt=z.toneMapping);const Ft=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,un=Ft!==void 0?Ft.length:0,Ve=ce.get(oe),En=U.state.lights;if(lt===!0&&(ut===!0||P!==D)){const Ot=P===D&&oe.id===re;nt.setState(oe,P,Ot)}let xt=!1;oe.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==En.state.version||Ve.outputColorSpace!==Pe||ae.isBatchedMesh&&Ve.batching===!1||!ae.isBatchedMesh&&Ve.batching===!0||ae.isBatchedMesh&&Ve.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Ve.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Ve.instancing===!1||!ae.isInstancedMesh&&Ve.instancing===!0||ae.isSkinnedMesh&&Ve.skinning===!1||!ae.isSkinnedMesh&&Ve.skinning===!0||ae.isInstancedMesh&&Ve.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ve.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ve.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ve.instancingMorph===!1&&ae.morphTexture!==null||Ve.envMap!==tt||oe.fog===!0&&Ve.fog!==Le||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==nt.numPlanes||Ve.numIntersection!==nt.numIntersection)||Ve.vertexAlphas!==ht||Ve.vertexTangents!==pt||Ve.morphTargets!==Qe||Ve.morphNormals!==Ct||Ve.morphColors!==Xt||Ve.toneMapping!==Zt||Ve.morphTargetsCount!==un||!!Ve.lightProbeGrid!=U.state.lightProbeGridArray.length>0)&&(xt=!0):(xt=!0,Ve.__version=oe.version);let Hn=Ve.currentProgram;xt===!0&&(Hn=Gr(oe,ee,ae),j&&oe.isNodeMaterial&&j.onUpdateProgram(oe,Hn,Ve));let Gn=!1,vt=!1,Wi=!1;const kt=Hn.getUniforms(),$t=Ve.uniforms;if(b.useProgram(Hn.program)&&(Gn=!0,vt=!0,Wi=!0),oe.id!==re&&(re=oe.id,vt=!0),Ve.needsLights){const Ot=Mc(U.state.lightProbeGridArray,ae);Ve.lightProbeGrid!==Ot&&(Ve.lightProbeGrid=Ot,vt=!0)}if(Gn||D!==P){b.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),kt.setValue(Q,"projectionMatrix",P.projectionMatrix),kt.setValue(Q,"viewMatrix",P.matrixWorldInverse);const xi=kt.map.cameraPosition;xi!==void 0&&xi.setValue(Q,Pt.setFromMatrixPosition(P.matrixWorld)),F.logarithmicDepthBuffer&&kt.setValue(Q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&kt.setValue(Q,"isOrthographic",P.isOrthographicCamera===!0),D!==P&&(D=P,vt=!0,Wi=!0)}if(Ve.needsLights&&(En.state.directionalShadowMap.length>0&&kt.setValue(Q,"directionalShadowMap",En.state.directionalShadowMap,pe),En.state.spotShadowMap.length>0&&kt.setValue(Q,"spotShadowMap",En.state.spotShadowMap,pe),En.state.pointShadowMap.length>0&&kt.setValue(Q,"pointShadowMap",En.state.pointShadowMap,pe)),ae.isSkinnedMesh){kt.setOptional(Q,ae,"bindMatrix"),kt.setOptional(Q,ae,"bindMatrixInverse");const Ot=ae.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),kt.setValue(Q,"boneTexture",Ot.boneTexture,pe))}ae.isBatchedMesh&&(kt.setOptional(Q,ae,"batchingTexture"),kt.setValue(Q,"batchingTexture",ae._matricesTexture,pe),kt.setOptional(Q,ae,"batchingIdTexture"),kt.setValue(Q,"batchingIdTexture",ae._indirectTexture,pe),kt.setOptional(Q,ae,"batchingColorTexture"),ae._colorsTexture!==null&&kt.setValue(Q,"batchingColorTexture",ae._colorsTexture,pe));const gi=fe.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&K.update(ae,fe,Hn),(vt||Ve.receiveShadow!==ae.receiveShadow)&&(Ve.receiveShadow=ae.receiveShadow,kt.setValue(Q,"receiveShadow",ae.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&ee.environment!==null&&($t.envMapIntensity.value=ee.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=jb()),vt){if(kt.setValue(Q,"toneMappingExposure",z.toneMappingExposure),Ve.needsLights&&Ec($t,Wi),Le&&oe.fog===!0&&Ze.refreshFogUniforms($t,Le),Ze.refreshMaterialUniforms($t,oe,q,le,U.state.transmissionRenderTarget[P.id]),Ve.needsLights&&Ve.lightProbeGrid){const Ot=Ve.lightProbeGrid;$t.probesSH.value=Ot.texture,$t.probesMin.value.copy(Ot.boundingBox.min),$t.probesMax.value.copy(Ot.boundingBox.max),$t.probesResolution.value.copy(Ot.resolution)}ec.upload(Q,_a(Ve),$t,pe)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(ec.upload(Q,_a(Ve),$t,pe),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&kt.setValue(Q,"center",ae.center),kt.setValue(Q,"modelViewMatrix",ae.modelViewMatrix),kt.setValue(Q,"normalMatrix",ae.normalMatrix),kt.setValue(Q,"modelMatrix",ae.matrixWorld),oe.uniformsGroups!==void 0){const Ot=oe.uniformsGroups;for(let xi=0,Ri=Ot.length;xi<Ri;xi++){const jr=Ot[xi];Me.update(jr,Hn),Me.bind(jr,Hn)}}return Hn}function Ec(P,ee){P.ambientLightColor.needsUpdate=ee,P.lightProbe.needsUpdate=ee,P.directionalLights.needsUpdate=ee,P.directionalLightShadows.needsUpdate=ee,P.pointLights.needsUpdate=ee,P.pointLightShadows.needsUpdate=ee,P.spotLights.needsUpdate=ee,P.spotLightShadows.needsUpdate=ee,P.rectAreaLights.needsUpdate=ee,P.hemisphereLights.needsUpdate=ee}function ya(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(P,ee,fe){const oe=ce.get(P);oe.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),ce.get(P.texture).__webglTexture=ee,ce.get(P.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:fe,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,ee){const fe=ce.get(P);fe.__webglFramebuffer=ee,fe.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(P,ee=0,fe=0){W=P,Y=ee,V=fe;let oe=null,ae=!1,Le=!1;if(P){const Pe=ce.get(P);if(Pe.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(Q.FRAMEBUFFER,Pe.__webglFramebuffer),T.copy(P.viewport),G.copy(P.scissor),xe=P.scissorTest,b.viewport(T),b.scissor(G),b.setScissorTest(xe),re=-1;return}else if(Pe.__webglFramebuffer===void 0)pe.setupRenderTarget(P);else if(Pe.__hasExternalTextures)pe.rebindTextures(P,ce.get(P.texture).__webglTexture,ce.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ht=P.depthTexture;if(Pe.__boundDepthTexture!==ht){if(ht!==null&&ce.has(ht)&&(P.width!==ht.image.width||P.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(P)}}const Ye=P.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Le=!0);const tt=ce.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(tt[ee])?oe=tt[ee][fe]:oe=tt[ee],ae=!0):P.samples>0&&pe.useMultisampledRTT(P)===!1?oe=ce.get(P).__webglMultisampledFramebuffer:Array.isArray(tt)?oe=tt[fe]:oe=tt,T.copy(P.viewport),G.copy(P.scissor),xe=P.scissorTest}else T.copy(Ae).multiplyScalar(q).floor(),G.copy(it).multiplyScalar(q).floor(),xe=et;if(fe!==0&&(oe=te),b.bindFramebuffer(Q.FRAMEBUFFER,oe)&&b.drawBuffers(P,oe),b.viewport(T),b.scissor(G),b.setScissorTest(xe),ae){const Pe=ce.get(P.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe.__webglTexture,fe)}else if(Le){const Pe=ee;for(let Ye=0;Ye<P.textures.length;Ye++){const tt=ce.get(P.textures[Ye]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Ye,tt.__webglTexture,fe,Pe)}}else if(P!==null&&fe!==0){const Pe=ce.get(P.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Pe.__webglTexture,fe)}re=-1},this.readRenderTargetPixels=function(P,ee,fe,oe,ae,Le,Ge,Pe=0){if(!(P&&P.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye){b.bindFramebuffer(Q.FRAMEBUFFER,Ye);try{const tt=P.textures[Pe],ht=tt.format,pt=tt.type;if(P.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Pe),!F.textureFormatReadable(ht)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(pt)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=P.width-oe&&fe>=0&&fe<=P.height-ae&&Q.readPixels(ee,fe,oe,ae,ke.convert(ht),ke.convert(pt),Le)}finally{const tt=W!==null?ce.get(W).__webglFramebuffer:null;b.bindFramebuffer(Q.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(P,ee,fe,oe,ae,Le,Ge,Pe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye)if(ee>=0&&ee<=P.width-oe&&fe>=0&&fe<=P.height-ae){b.bindFramebuffer(Q.FRAMEBUFFER,Ye);const tt=P.textures[Pe],ht=tt.format,pt=tt.type;if(P.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Pe),!F.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Qe),Q.bufferData(Q.PIXEL_PACK_BUFFER,Le.byteLength,Q.STREAM_READ),Q.readPixels(ee,fe,oe,ae,ke.convert(ht),ke.convert(pt),0);const Ct=W!==null?ce.get(W).__webglFramebuffer:null;b.bindFramebuffer(Q.FRAMEBUFFER,Ct);const Xt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await d1(Q,Xt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Qe),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Le),Q.deleteBuffer(Qe),Q.deleteSync(Xt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,ee=null,fe=0){const oe=Math.pow(2,-fe),ae=Math.floor(P.image.width*oe),Le=Math.floor(P.image.height*oe),Ge=ee!==null?ee.x:0,Pe=ee!==null?ee.y:0;pe.setTexture2D(P,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,fe,0,0,Ge,Pe,ae,Le),b.unbindTexture()},this.copyTextureToTexture=function(P,ee,fe=null,oe=null,ae=0,Le=0){let Ge,Pe,Ye,tt,ht,pt,Qe,Ct,Xt;const Zt=P.isCompressedTexture?P.mipmaps[Le]:P.image;if(fe!==null)Ge=fe.max.x-fe.min.x,Pe=fe.max.y-fe.min.y,Ye=fe.isBox3?fe.max.z-fe.min.z:1,tt=fe.min.x,ht=fe.min.y,pt=fe.isBox3?fe.min.z:0;else{const $t=Math.pow(2,-ae);Ge=Math.floor(Zt.width*$t),Pe=Math.floor(Zt.height*$t),P.isDataArrayTexture?Ye=Zt.depth:P.isData3DTexture?Ye=Math.floor(Zt.depth*$t):Ye=1,tt=0,ht=0,pt=0}oe!==null?(Qe=oe.x,Ct=oe.y,Xt=oe.z):(Qe=0,Ct=0,Xt=0);const Ft=ke.convert(ee.format),un=ke.convert(ee.type);let Ve;ee.isData3DTexture?(pe.setTexture3D(ee,0),Ve=Q.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(pe.setTexture2DArray(ee,0),Ve=Q.TEXTURE_2D_ARRAY):(pe.setTexture2D(ee,0),Ve=Q.TEXTURE_2D),b.activeTexture(Q.TEXTURE0),b.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ee.flipY),b.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),b.pixelStorei(Q.UNPACK_ALIGNMENT,ee.unpackAlignment);const En=b.getParameter(Q.UNPACK_ROW_LENGTH),xt=b.getParameter(Q.UNPACK_IMAGE_HEIGHT),Hn=b.getParameter(Q.UNPACK_SKIP_PIXELS),Gn=b.getParameter(Q.UNPACK_SKIP_ROWS),vt=b.getParameter(Q.UNPACK_SKIP_IMAGES);b.pixelStorei(Q.UNPACK_ROW_LENGTH,Zt.width),b.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Zt.height),b.pixelStorei(Q.UNPACK_SKIP_PIXELS,tt),b.pixelStorei(Q.UNPACK_SKIP_ROWS,ht),b.pixelStorei(Q.UNPACK_SKIP_IMAGES,pt);const Wi=P.isDataArrayTexture||P.isData3DTexture,kt=ee.isDataArrayTexture||ee.isData3DTexture;if(P.isDepthTexture){const $t=ce.get(P),gi=ce.get(ee),Ot=ce.get($t.__renderTarget),xi=ce.get(gi.__renderTarget);b.bindFramebuffer(Q.READ_FRAMEBUFFER,Ot.__webglFramebuffer),b.bindFramebuffer(Q.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let Ri=0;Ri<Ye;Ri++)Wi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ce.get(P).__webglTexture,ae,pt+Ri),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ce.get(ee).__webglTexture,Le,Xt+Ri)),Q.blitFramebuffer(tt,ht,Ge,Pe,Qe,Ct,Ge,Pe,Q.DEPTH_BUFFER_BIT,Q.NEAREST);b.bindFramebuffer(Q.READ_FRAMEBUFFER,null),b.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ae!==0||P.isRenderTargetTexture||ce.has(P)){const $t=ce.get(P),gi=ce.get(ee);b.bindFramebuffer(Q.READ_FRAMEBUFFER,de),b.bindFramebuffer(Q.DRAW_FRAMEBUFFER,$);for(let Ot=0;Ot<Ye;Ot++)Wi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,$t.__webglTexture,ae,pt+Ot):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,$t.__webglTexture,ae),kt?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,gi.__webglTexture,Le,Xt+Ot):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,gi.__webglTexture,Le),ae!==0?Q.blitFramebuffer(tt,ht,Ge,Pe,Qe,Ct,Ge,Pe,Q.COLOR_BUFFER_BIT,Q.NEAREST):kt?Q.copyTexSubImage3D(Ve,Le,Qe,Ct,Xt+Ot,tt,ht,Ge,Pe):Q.copyTexSubImage2D(Ve,Le,Qe,Ct,tt,ht,Ge,Pe);b.bindFramebuffer(Q.READ_FRAMEBUFFER,null),b.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else kt?P.isDataTexture||P.isData3DTexture?Q.texSubImage3D(Ve,Le,Qe,Ct,Xt,Ge,Pe,Ye,Ft,un,Zt.data):ee.isCompressedArrayTexture?Q.compressedTexSubImage3D(Ve,Le,Qe,Ct,Xt,Ge,Pe,Ye,Ft,Zt.data):Q.texSubImage3D(Ve,Le,Qe,Ct,Xt,Ge,Pe,Ye,Ft,un,Zt):P.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Le,Qe,Ct,Ge,Pe,Ft,un,Zt.data):P.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Le,Qe,Ct,Zt.width,Zt.height,Ft,Zt.data):Q.texSubImage2D(Q.TEXTURE_2D,Le,Qe,Ct,Ge,Pe,Ft,un,Zt);b.pixelStorei(Q.UNPACK_ROW_LENGTH,En),b.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,xt),b.pixelStorei(Q.UNPACK_SKIP_PIXELS,Hn),b.pixelStorei(Q.UNPACK_SKIP_ROWS,Gn),b.pixelStorei(Q.UNPACK_SKIP_IMAGES,vt),Le===0&&ee.generateMipmaps&&Q.generateMipmap(Ve),b.unbindTexture()},this.initRenderTarget=function(P){ce.get(P).__webglFramebuffer===void 0&&pe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?pe.setTextureCube(P,0):P.isData3DTexture?pe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?pe.setTexture2DArray(P,0):pe.setTexture2D(P,0),b.unbindTexture()},this.resetState=function(){Y=0,V=0,W=null,b.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}const Od={heart:{pos:[0,.35,.35],color:16007006,label:"Yurak"},lungs:{pos:[0,.55,.2],color:3718648,label:"O'pka"},head:{pos:[0,1.15,.15],color:10980346,label:"Bosh"},eyes:{pos:[0,1.2,.35],color:3003583,label:"Ko'z"},body:{pos:[0,.2,.2],color:16498468,label:"Tana"},lab:{pos:[.4,.1,.4],color:12616956,label:"Lab"}},Wb=({organ:s="heart",active:e=!0})=>{var o;const t=ve.useRef(null),r=ve.useRef(s);return ve.useEffect(()=>{r.current=s},[s]),ve.useEffect(()=>{if(!e)return;const l=t.current;if(!l)return;const u=l.clientWidth||280,p=l.clientHeight||320,d=new mc,f=new In(45,u/p,.1,50);f.position.set(0,.6,4.2);const g=new yc({antialias:!0,alpha:!0});g.setSize(u,p),g.setPixelRatio(Math.min(window.devicePixelRatio,2)),l.appendChild(g.domElement);const v=new Df(6809849,2,20);v.position.set(2,3,4),d.add(v),d.add(new $g(16777215,.35));const x=new co;d.add(x);const M=new g0({color:2282478,emissive:947344,emissiveIntensity:.55,metalness:.4,roughness:.25,transparent:!0,opacity:.55,wireframe:!1}),E=new Vi({color:6809849,wireframe:!0,transparent:!0,opacity:.25}),C=new rn(new aa(.45,.9,6,12),M);C.position.y=.2,x.add(C),x.add(new rn(new aa(.46,.92,4,8),E));const y=new rn(new uc(.28,16,16),M.clone());y.position.y=1.15,x.add(y);const S=new rn(new aa(.1,.55,4,8),M);S.position.set(-.65,.35,0),S.rotation.z=.35,x.add(S);const N=S.clone();N.position.x=.65,N.rotation.z=-.35,x.add(N);const L=new rn(new aa(.12,.7,4,8),M);L.position.set(-.22,-.85,0),x.add(L);const A=L.clone();A.position.x=.22,x.add(A);const k=new uc(.18,16,16),U=new g0({color:16007006,emissive:16007006,emissiveIntensity:1.2,transparent:!0,opacity:.9}),O=new rn(k,U);x.add(O);const w=[];for(let te=0;te<3;te++){const de=new ih(.25+te*.15,.28+te*.15,32),$=new Vi({color:16007006,transparent:!0,opacity:.5,side:mi}),Y=new rn(de,$);Y.userData.phase=te*.4,x.add(Y),w.push(Y)}let I=0;const z=new xc;let B=4.2;const j=()=>{I=requestAnimationFrame(j);const te=z.getElapsedTime();x.rotation.y=te*.55;const de=r.current||"heart",$=Od[de]||Od.heart;O.position.set(...$.pos),U.color.setHex($.color),U.emissive.setHex($.color),O.scale.setScalar(1+Math.sin(te*4)*.15),w.forEach((V,W)=>{const re=1+(te*1.5+V.userData.phase)%2;V.position.copy(O.position),V.scale.setScalar(re),V.material.opacity=Math.max(0,.55-re*.2),V.material.color.setHex($.color),V.lookAt(f.position)}),B+=(3.2-B)*.04,f.position.z=B,f.lookAt(O.position.x*.3,O.position.y*.5,0),g.render(d,f)};return j(),()=>{cancelAnimationFrame(I),g.dispose(),l.contains(g.domElement)&&l.removeChild(g.domElement)}},[e]),h.jsxs("div",{className:"anatomy-holo",ref:t,children:[h.jsx("div",{className:"anatomy-holo-scanline"}),h.jsxs("span",{className:"anatomy-holo-label",children:[((o=Od[s])==null?void 0:o.label)||"Organ"," • HOLOGRAM"]})]})},Xb=s=>({Kardiolog:"heart",Terapevt:"lungs",Pediatr:"body",Nevropatolog:"head",Oftalmolog:"eyes","Laboratoriya & Tahlil":"lab"})[s]||"heart",X0=()=>{const[s,e]=ve.useState([]);return ve.useEffect(()=>{const t=r=>{const{x:o=window.innerWidth/2,y:l=window.innerHeight/2,color:u="#22d3ee"}=r.detail||{},p=Date.now()+Math.random();e(d=>[...d,{id:p,x:o,y:l,color:u}]),setTimeout(()=>{e(d=>d.filter(f=>f.id!==p))},900)};return window.addEventListener("medqueue:shockwave",t),()=>window.removeEventListener("medqueue:shockwave",t)},[]),h.jsx("div",{className:"shockwave-host","aria-hidden":"true",children:s.map(t=>h.jsx("span",{className:"shockwave-ring",style:{left:t.x,top:t.y,borderColor:t.color,boxShadow:`0 0 40px ${t.color}`}},t.id))})},vs=(s,e="#22d3ee")=>{let t=window.innerWidth/2,r=window.innerHeight/2;if(s!=null&&s.currentTarget){const o=s.currentTarget.getBoundingClientRect();t=o.left+o.width/2,r=o.top+o.height/2}else(s==null?void 0:s.clientX)!=null&&(t=s.clientX,r=s.clientY);window.dispatchEvent(new CustomEvent("medqueue:shockwave",{detail:{x:t,y:r,color:e}}))},qb=[{id:"sym-1",title:"Yurak qisishi va qon bosimi ko'tarilishi",description:"Ko'krak sohasida og'irlik, hansirash, qon bosimi 140/90 dan yuqori",recommended_specialty:"Kardiolog",icon:R_,color:"rose"},{id:"sym-2",title:"Umumiy holsizlik, shamollash va yo'tal",description:"Harorat ko'tarilishi, tomoq og'rig'i, burun oqishi yoki bronxial yo'tal",recommended_specialty:"Terapevt",icon:ig,color:"sky"},{id:"sym-3",title:"Bolalar salomatligi va emlash",description:"Kichik yoshdagi bolalarda shamollash, isitma, oshqozon bezovtaligi yoki profilaktik ko'rik",recommended_specialty:"Pediatr",icon:t_,color:"amber"},{id:"sym-4",title:"Bosh og'rig'i, uyqusizlik, asabiylashish",description:"Surunkali bosh og'rig'i, bo'yin-yelka sohasidagi og'riqlar, qo'l-oyoq uvushishi",recommended_specialty:"Nevropatolog",icon:o_,color:"indigo"},{id:"sym-5",title:"Ko'rishning xiralashishi yoki qizarish",description:"Ko'zda quruqlik, qizarish, kompyuterda uzoq ishlash oqibatidagi charchoq",recommended_specialty:"Oftalmolog",icon:w_,color:"teal"},{id:"sym-6",title:"Laboratoriya tahlillari (OAK, Biokimyo, Glyukoza)",description:"Tezkor qon tahlili, gormonlar yoki biokimyoviy tahlillarni navbatsiz topshirish",recommended_specialty:"Laboratoriya & Tahlil",icon:rg,color:"purple"}],$b=({isOpen:s,onClose:e,onSelectSpecialty:t})=>{const[r,o]=ve.useState(null);if(!s)return null;const l=r?Xb(r.recommended_specialty):"heart";return h.jsx("div",{className:"modal-backdrop",children:h.jsxs("div",{className:"modal-content p-6 max-w-3xl",children:[h.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-4",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("div",{className:"p-2 bg-cyan-500/20 text-cyan-300 rounded-xl border border-cyan-400/30",children:h.jsx(Bf,{className:"w-5 h-5"})}),h.jsxs("div",{children:[h.jsx("h2",{className:"text-base font-bold brand-display",children:"AI Simptom Triaji · 3D Anatomy"}),h.jsx("p",{className:"text-xs text-slate-400",children:"Organ tanlang — hologram zoom + shockwave"})]})]}),h.jsx("button",{onClick:e,className:"text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 cursor-pointer",children:h.jsx(py,{className:"w-5 h-5"})})]}),h.jsxs("div",{className:"mt-4 grid grid-cols-1 md:grid-cols-2 gap-4",children:[h.jsx(Wb,{organ:l,active:s}),h.jsx("div",{className:"space-y-2.5 max-h-[280px] overflow-y-auto pr-1",children:qb.map(u=>{const p=u.icon,d=(r==null?void 0:r.id)===u.id;return h.jsxs("div",{onClick:f=>{o(u),Vt.playNeonBlip(),vs(f,"#22d3ee")},className:`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 liquid-morph ${d?"border-cyan-400/60 bg-cyan-500/10 ring-1 ring-cyan-400/40":"border-white/10 hover:border-cyan-500/30 hover:bg-white/5"}`,children:[h.jsx("div",{className:"p-2 rounded-xl bg-white/5 border border-white/10 shrink-0 text-cyan-300",children:h.jsx(p,{className:"w-4 h-4"})}),h.jsxs("div",{className:"flex-1 min-w-0",children:[h.jsxs("div",{className:"flex items-center justify-between gap-2",children:[h.jsx("h4",{className:"text-xs font-bold text-slate-100",children:u.title}),h.jsx("span",{className:"text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 shrink-0",children:u.recommended_specialty})]}),h.jsx("p",{className:"text-[11px] text-slate-400 mt-1 leading-relaxed",children:u.description})]})]},u.id)})})]}),h.jsxs("div",{className:"mt-5 pt-4 border-t border-white/10 flex items-center justify-between",children:[h.jsx("button",{onClick:e,className:"text-xs font-semibold text-slate-400 hover:text-slate-200 px-3 py-2 cursor-pointer",children:"Bekor qilish"}),h.jsxs("button",{disabled:!r,onClick:u=>{r&&(Vt.playWhoosh(),vs(u,"#34d399"),t(r.recommended_specialty),e())},className:`btn-primary text-xs ${r?"":"opacity-50 cursor-not-allowed"}`,children:[h.jsx("span",{children:"Shifokorlarni ko'rish"}),h.jsx(Jv,{className:"w-4 h-4"})]})]})]})})};function Yb(s,e,t,r){const l=f=>f*Math.PI/180,u=l(t-s),p=l(r-e),d=Math.sin(u/2)**2+Math.cos(l(s))*Math.cos(l(t))*Math.sin(p/2)**2;return 6371*2*Math.atan2(Math.sqrt(d),Math.sqrt(1-d))}function Kb(s){return Math.max(3,Math.round(s/4.5*60))}function Zb(s,e,t=""){const r=encodeURIComponent(t||"Klinika");return`https://yandex.uz/maps/?pt=${e},${s}&z=15&l=map&text=${r}`}function Qb(s={lat:41.3111,lon:69.2797}){return new Promise(e=>{if(!navigator.geolocation){e(s);return}navigator.geolocation.getCurrentPosition(t=>e({lat:t.coords.latitude,lon:t.coords.longitude}),()=>e(s),{timeout:4e3,maximumAge:6e4})})}const Jb=["Barchasi","Yunusobod","Olmazor","Shayxontohur","Chilonzor","Mirzo Ulug'bek"],e2=["Barchasi","Kardiolog","Terapevt","Pediatr","Nevropatolog","Oftalmolog","LOR","Laboratoriya & Tahlil"],t2=()=>{const{currentUser:s}=ji(),[e,t]=ve.useState([]),[r,o]=ve.useState([]),[l,u]=ve.useState([]),[p,d]=ve.useState("Barchasi"),[f,g]=ve.useState("Barchasi"),[v,x]=ve.useState(""),[M,E]=ve.useState(!1),[C,y]=ve.useState(null),[S,N]=ve.useState(""),[L,A]=ve.useState(!1),[k,U]=ve.useState(null),[O,w]=ve.useState({lat:41.3111,lon:69.2797}),[I,z]=ve.useState(null);ve.useEffect(()=>{Qb().then(w),Ht.getSettings().then(V=>V.success&&z(V.settings)).catch(()=>{})},[]);const B=async()=>{try{if(s!=null&&s.id){const re=await Ht.getPatientTickets(s.id);re.success&&t(re.tickets||[])}const[V,W]=await Promise.all([Ht.getClinics({district:p,search:v}),Ht.getDoctors({specialty:f})]);V.success&&o(V.clinics||[]),W.success&&u(W.doctors||[])}catch(V){console.error("Data fetch error:",V)}};ve.useEffect(()=>{B()},[s,p,f,v]),ve.useEffect(()=>{const V=()=>B();return window.addEventListener("medqueue:update",V),()=>window.removeEventListener("medqueue:update",V)},[s]);const j=async()=>{if(C)try{A(!0);const V=(k==null?void 0:k.full_name)||s.full_name,W=(k==null?void 0:k.phone)||s.phone;(await Ht.createTicket({patient_id:s.id,patient_name:V,patient_phone:W,doctor_id:C.id,clinic_id:C.clinic_id,notes:S+(k?` [Family Hub: ${k.relation}]`:"")})).success&&(Vt.playSuccessChime(),mo({particleCount:80,spread:60,origin:{y:.6}}),y(null),N(""),B())}catch(V){alert("Xatolik: "+V.message)}finally{A(!1)}},te=V=>{if(!(V!=null&&V.latitude))return null;const W=Yb(O.lat,O.lon,V.latitude,V.longitude);return{km:W.toFixed(1),min:Kb(W)}},de=e.filter(V=>["waiting","called","in_progress"].includes(V.status)),$=(I==null?void 0:I.telegram_bot_url)||"https://t.me/MedQueueTashkentBot",Y=(I==null?void 0:I.telegram_admin_chat_url)||"https://t.me/medqueue_admin";return h.jsxs("div",{className:"space-y-8",children:[de.length>0&&h.jsxs("section",{className:"space-y-3",children:[h.jsxs("h2",{className:"text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2",children:[h.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-500 animate-ping"}),"Faol Navbat (",de.length,")"]}),h.jsx("div",{className:"space-y-4",children:de.map(V=>h.jsx(Ny,{ticket:V,onRefresh:B},V.id))})]}),h.jsxs("div",{className:"mq-hero text-white liquid-morph",children:[h.jsx("div",{className:"mq-hero-glow"}),h.jsxs("div",{className:"max-w-2xl relative z-10",children:[h.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-200 border border-cyan-400/30 mb-3",children:[h.jsx(J_,{className:"w-3.5 h-3.5"}),"MedQueue Tashkent · AI + Telegram + Maps"]}),h.jsx("h1",{className:"text-2xl sm:text-4xl font-extrabold tracking-tight",children:"Klinikada kutmasdan — uydan onlayn navbat."}),h.jsx("p",{className:"text-sm text-sky-100/80 mt-3 leading-relaxed max-w-lg",children:"Family Hub, MedCoins, GPS walk-time va Telegram bot — barchasi bir joyda."}),h.jsxs("div",{className:"mt-6 flex flex-wrap items-center gap-3",children:[h.jsxs("button",{onClick:()=>{Vt.playNeonBlip(),E(!0)},className:"bg-white text-slate-900 font-bold px-5 py-3 rounded-xl text-xs hover:bg-cyan-50 transition-all flex items-center gap-2 shadow-lg cursor-pointer",children:[h.jsx(Bf,{className:"w-4 h-4 text-teal-600"}),"AI Triaj · 3D Anatomy"]}),h.jsxs("a",{href:$,target:"_blank",rel:"noreferrer",className:"bg-[#229ED9] text-white font-bold px-4 py-3 rounded-xl text-xs flex items-center gap-2 shadow-md",children:[h.jsx(ng,{className:"w-4 h-4"})," Telegram"]}),h.jsx("a",{href:Y,target:"_blank",rel:"noreferrer",className:"text-[11px] text-cyan-100/80 underline",children:"Admin lichka"})]})]})]}),h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-5",children:[h.jsx(vy,{onSelectMember:U}),h.jsx(yy,{})]}),k&&h.jsxs("div",{className:"text-xs bg-teal-50 border border-teal-200 text-teal-800 rounded-xl px-4 py-2",children:["Navbat ",h.jsx("strong",{children:k.full_name})," (",k.relation,") nomiga olinadi"]}),h.jsxs("section",{className:"space-y-4",children:[h.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4",children:[h.jsxs("div",{children:[h.jsx("h2",{className:"text-lg font-bold text-slate-900",children:"Shifokorlar va Tahlillar"}),h.jsx("p",{className:"text-xs text-slate-500",children:"Walk-time · Yandex Maps"})]}),h.jsxs("div",{className:"relative w-full md:w-72",children:[h.jsx(tg,{className:"w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"}),h.jsx("input",{type:"text",placeholder:"Qidiruv...",value:v,onChange:V=>x(V.target.value),className:"w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"})]})]}),h.jsx("div",{className:"flex items-center gap-2 overflow-x-auto pb-1",children:Jb.map(V=>h.jsx("button",{onClick:()=>d(V),className:`filter-pill ${p===V?"active":""}`,children:V},V))}),h.jsx("div",{className:"flex items-center gap-2 overflow-x-auto pb-1",children:e2.map(V=>h.jsx("button",{onClick:()=>g(V),className:`filter-pill ${f===V?"active":""}`,children:V},V))})]}),h.jsx("section",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",children:l.map(V=>{const W=r.find(T=>T.id===V.clinic_id),re=V.service_type==="lab",D=te(W);return h.jsxs("div",{className:"med-card p-5 flex flex-col justify-between",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-start justify-between gap-3",children:[h.jsxs("div",{className:"flex items-start gap-3",children:[h.jsx("div",{className:`w-12 h-12 rounded-xl flex items-center justify-center text-base ${re?"bg-teal-100":"bg-sky-100"}`,children:re?"🧪":"👨‍⚕️"}),h.jsxs("div",{children:[h.jsx("h3",{className:"text-sm font-bold text-slate-900",children:V.full_name}),h.jsx("span",{className:"text-xs font-semibold text-sky-700",children:V.specialty})]})]}),h.jsxs("div",{className:"flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md",children:[h.jsx(ny,{className:"w-3.5 h-3.5 fill-amber-400 text-amber-400"}),V.rating]})]}),h.jsxs("div",{className:"mt-4 space-y-1.5 text-xs text-slate-500",children:[h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsx(eg,{className:"w-3.5 h-3.5"}),h.jsx("span",{className:"truncate",children:W==null?void 0:W.name})]}),h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsx(P_,{className:"w-3.5 h-3.5"}),h.jsxs("span",{children:[W==null?void 0:W.district," · ",V.room_number]})]}),D&&h.jsxs("div",{className:"flex items-center justify-between pt-1",children:[h.jsxs("span",{className:"flex items-center gap-1 text-teal-700 font-semibold",children:[h.jsx(O_,{className:"w-3.5 h-3.5"})," ~",D.min," daq (",D.km," km)"]}),W&&h.jsx("a",{href:Zb(W.latitude,W.longitude,W.name),target:"_blank",rel:"noreferrer",className:"text-[10px] text-sky-600 underline",children:"Yandex"})]})]}),h.jsxs("div",{className:"mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200 flex justify-between text-xs",children:[h.jsxs("span",{className:"flex items-center gap-1",children:[h.jsx(fc,{className:"w-4 h-4 text-sky-600"})," ",V.waiting_count||0]}),h.jsxs("span",{className:"flex items-center gap-1",children:[h.jsx(Of,{className:"w-3.5 h-3.5"})," ~",V.est_wait_minutes||5," daq"]})]})]}),h.jsx("div",{className:"mt-5 pt-3 border-t border-slate-100",children:h.jsxs("button",{onClick:()=>y(V),className:"w-full btn-primary text-xs py-2.5",children:["Navbat olish ",h.jsx(f_,{className:"w-4 h-4"})]})})]},V.id)})}),h.jsx($b,{isOpen:M,onClose:()=>E(!1),onSelectSpecialty:g}),C&&h.jsx("div",{className:"modal-backdrop",children:h.jsxs("div",{className:"modal-content p-6",children:[h.jsxs("div",{className:"flex justify-between border-b border-white/10 pb-4",children:[h.jsxs("div",{children:[h.jsx("h3",{className:"text-base font-bold",children:"Navbatni tasdiqlash"}),h.jsxs("p",{className:"text-xs opacity-70",children:["Bemor: ",(k==null?void 0:k.full_name)||(s==null?void 0:s.full_name)]})]}),h.jsx("button",{onClick:()=>y(null),children:"✕"})]}),h.jsxs("div",{className:"mt-4 space-y-3 text-xs text-slate-800",children:[h.jsxs("div",{className:"p-4 bg-sky-50 rounded-xl space-y-1",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{children:"Shifokor"}),h.jsx("strong",{children:C.full_name})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{children:"Xona"}),h.jsx("strong",{children:C.room_number})]})]}),h.jsx("textarea",{rows:2,value:S,onChange:V=>N(V.target.value),placeholder:"Izoh...",className:"w-full border rounded-xl p-2.5"})]}),h.jsxs("div",{className:"mt-5 flex justify-end gap-3",children:[h.jsx("button",{onClick:()=>y(null),className:"btn-secondary text-xs",children:"Bekor"}),h.jsx("button",{disabled:L,onClick:j,className:"btn-primary text-xs",children:L?"...":"Tasdiqlash"})]})]})})]})},n2=()=>{var d;const{currentUser:s}=ji(),[e,t]=ve.useState([]),[r,o]=ve.useState(!0),[l,u]=ve.useState(null),p=async()=>{var f;if(s!=null&&s.id)try{o(!0);const g=await Ht.getPatientPrescriptions(s.id);g.success&&(t(g.prescriptions||[]),((f=g.prescriptions)==null?void 0:f.length)>0&&!l&&u(g.prescriptions[0]))}catch(g){console.error("Prescriptions fetch error:",g)}finally{o(!1)}};return ve.useEffect(()=>{p()},[s]),r?h.jsx("div",{className:"py-16 text-center text-slate-400 text-sm",children:"Elektron retseptlar yuklanmoqda..."}):h.jsxs("div",{className:"space-y-6",children:[h.jsx("div",{className:"bg-gradient-to-r from-sky-900 to-indigo-900 rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg shadow-sky-950/10",children:h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("div",{className:"p-2 bg-white/10 backdrop-blur rounded-xl",children:h.jsx(Bd,{className:"w-5 h-5 text-sky-300"})}),h.jsx("h2",{className:"text-lg font-bold",children:"Raqamli Retseptlar Portali (E-Prescription)"})]}),h.jsx("p",{className:"text-xs text-sky-200/80 mt-1 max-w-xl leading-relaxed",children:"Shifokoringiz yozib bergan retseptlar QR kod va unikal RX-kod orqali saqlanadi. Istalgan Toshkent dorixonasida ushbu kodni ko'rsatib dori vositalarini olishingiz mumkin."})]})}),e.length===0?h.jsxs("div",{className:"med-card p-12 text-center",children:[h.jsx(Bd,{className:"w-12 h-12 text-slate-300 mx-auto mb-3"}),h.jsx("h3",{className:"text-sm font-bold text-slate-700",children:"Sizda hali retseptlar yo'q"}),h.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Shifokor ko'rigidan so'ng retseptlar bu yerda avtomatik paydo bo'ladi"})]}):h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[h.jsxs("div",{className:"space-y-3",children:[h.jsx("h3",{className:"text-xs font-bold text-slate-500 uppercase tracking-wider",children:"Retseptlar ro'yxati"}),e.map(f=>{var x;const g=f.status==="open",v=(l==null?void 0:l.id)===f.id;return h.jsxs("div",{onClick:()=>u(f),className:`med-card p-4 cursor-pointer transition-all ${v?"ring-2 ring-sky-500 border-sky-300 bg-sky-50/40":"hover:border-slate-300"}`,children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsx("span",{className:"font-mono font-bold text-sm text-slate-900",children:f.code}),h.jsx("span",{className:`text-[10px] font-bold px-2 py-0.5 rounded-full ${g?"bg-emerald-100 text-emerald-800":"bg-slate-100 text-slate-600"}`,children:g?"🟢 OCHIQ (BERILMAGAN)":"⚪ BERILGAN"})]}),h.jsx("p",{className:"text-xs font-semibold text-slate-800 mt-2",children:f.diagnosis}),h.jsxs("p",{className:"text-[11px] text-slate-500 mt-0.5",children:[f.doctor_name," • ",f.clinic_name]}),h.jsxs("div",{className:"mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400",children:[h.jsxs("span",{children:[((x=f.items)==null?void 0:x.length)||0," ta dori vositasi"]}),h.jsx("span",{children:new Date(f.issued_at).toLocaleDateString()})]})]},f.id)})]}),l&&h.jsxs("div",{className:"lg:col-span-2 med-card p-6 border-slate-200",children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("span",{className:"font-mono font-black text-xl text-sky-700 bg-sky-50 px-3 py-1 rounded-lg border border-sky-200",children:l.code}),h.jsx("span",{className:`text-xs font-bold px-2.5 py-1 rounded-full ${l.status==="open"?"bg-emerald-100 text-emerald-800":"bg-slate-100 text-slate-600"}`,children:l.status==="open"?"🟢 Dorixonadan olish mumkin":"⚪ Dorixonada berilgan"})]}),h.jsx("h3",{className:"text-base font-bold text-slate-900 mt-2",children:l.diagnosis}),h.jsxs("p",{className:"text-xs text-slate-500",children:[l.doctor_name," • ",l.clinic_name]})]}),h.jsxs("div",{className:"flex flex-col items-center p-3 bg-slate-50 rounded-xl border border-slate-200/80",children:[h.jsx(hc,{value:`RX:${l.code}`,size:70}),h.jsx("span",{className:"text-[10px] font-mono text-slate-500 mt-1 font-semibold",children:"RX QR KOD"})]})]}),h.jsxs("div",{className:"mt-5",children:[h.jsx("h4",{className:"text-xs font-bold text-slate-700 uppercase tracking-wider mb-3",children:"Tayinlangan dori vositalari"}),h.jsx("div",{className:"space-y-2.5",children:(d=l.items)==null?void 0:d.map((f,g)=>h.jsxs("div",{className:"p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-start justify-between",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("span",{className:"w-5 h-5 rounded-full bg-sky-100 text-sky-700 text-xs font-bold flex items-center justify-center",children:g+1}),h.jsx("span",{className:"text-sm font-bold text-slate-900",children:f.name})]}),h.jsxs("p",{className:"text-xs text-slate-600 mt-1 pl-7",children:["Qabul qilish tartibi: ",h.jsx("span",{className:"font-semibold",children:f.dosage})]})]}),h.jsxs("div",{className:"text-right text-xs",children:[h.jsx("span",{className:"bg-white px-2.5 py-1 rounded-md border border-slate-200 font-semibold text-slate-700 block",children:f.count}),h.jsxs("span",{className:"text-[10px] text-slate-400 mt-1 block",children:["Muddati: ",f.duration]})]})]},g))})]}),h.jsxs("div",{className:"mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between",children:[h.jsxs("span",{children:["Berilgan sana: ",new Date(l.issued_at).toLocaleString()]}),l.dispensed_by&&h.jsxs("span",{className:"font-semibold text-emerald-700",children:["Berildi: ",l.dispensed_by," (",new Date(l.dispensed_at).toLocaleDateString(),")"]})]})]})]})]})},i2=()=>{var l;const{currentUser:s}=ji(),[e,t]=ve.useState({records:[],prescriptions:[],pastTickets:[]}),[r,o]=ve.useState(!0);return ve.useEffect(()=>{(async()=>{if(s!=null&&s.id)try{o(!0);const p=await Ht.getPatientHistory(s.id);p.success&&t(p)}catch(p){console.error("History fetch error:",p)}finally{o(!1)}})()},[s]),r?h.jsx("div",{className:"py-16 text-center text-slate-400 text-sm",children:"Tibbiy tarix yuklanmoqda..."}):h.jsxs("div",{className:"space-y-6",children:[h.jsx("div",{className:"bg-gradient-to-r from-teal-900 to-sky-900 rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg shadow-teal-950/10",children:h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("div",{className:"p-2 bg-white/10 backdrop-blur rounded-xl",children:h.jsx(km,{className:"w-5 h-5 text-teal-300"})}),h.jsx("h2",{className:"text-lg font-bold",children:"Raqamli Tibbiy Pasport & Tarix"})]}),h.jsx("p",{className:"text-xs text-teal-200/80 mt-1 max-w-xl leading-relaxed",children:"Sizning barcha poliklinika va xususiy klinikalardagi ko'rik natijalari, shifokor xulosalari va tahlillaringiz yagona xavfsiz reyestrda jamlangan."})]})}),((l=e.records)==null?void 0:l.length)===0?h.jsxs("div",{className:"med-card p-12 text-center",children:[h.jsx(km,{className:"w-12 h-12 text-slate-300 mx-auto mb-3"}),h.jsx("h3",{className:"text-sm font-bold text-slate-700",children:"Tibbiy yozuvlar mavjud emas"}),h.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Shifokor ko'rigidan o'tganingizdan so'ng xulosalar shu yerda saqlanadi"})]}):h.jsx("div",{className:"space-y-4",children:e.records.map(u=>h.jsxs("div",{className:"med-card p-6 border-slate-200",children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4",children:[h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsx("div",{className:"p-2.5 rounded-xl bg-teal-50 text-teal-700 border border-teal-200",children:h.jsx(ig,{className:"w-5 h-5"})}),h.jsxs("div",{children:[h.jsx("h3",{className:"text-sm font-bold text-slate-900",children:u.diagnosis}),h.jsxs("p",{className:"text-xs text-slate-500",children:[u.doctor_name," • ",u.clinic_name," (",u.specialty,")"]})]})]}),h.jsxs("div",{className:"flex items-center gap-2 text-xs text-slate-400",children:[h.jsx(u_,{className:"w-4 h-4"}),h.jsx("span",{children:new Date(u.date).toLocaleDateString("uz-UZ",{year:"numeric",month:"long",day:"numeric"})})]})]}),h.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-xs",children:[h.jsxs("div",{className:"bg-slate-50 p-3.5 rounded-xl border border-slate-200/80",children:[h.jsx("span",{className:"font-bold text-slate-700 block mb-1",children:"Bemor shikoyatlari:"}),h.jsx("p",{className:"text-slate-600 leading-relaxed",children:u.symptoms})]}),h.jsxs("div",{className:"bg-slate-50 p-3.5 rounded-xl border border-slate-200/80",children:[h.jsx("span",{className:"font-bold text-slate-700 block mb-1",children:"Shifokor tavsiyasi & Ko'rsatmalar:"}),h.jsx("p",{className:"text-slate-600 leading-relaxed",children:u.doctor_notes})]})]}),h.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs",children:[u.lab_results&&h.jsxs("div",{className:"flex items-center gap-1.5 text-slate-600",children:[h.jsx(rg,{className:"w-4 h-4 text-purple-600"}),h.jsxs("span",{children:["Tahlil: ",h.jsx("strong",{className:"text-slate-800",children:u.lab_results})]})]}),u.prescription_code&&h.jsxs("div",{className:"flex items-center gap-1.5 text-sky-700 font-semibold bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200",children:[h.jsx("span",{children:"Biriktirilgan retsept:"}),h.jsx("span",{className:"font-mono font-bold",children:u.prescription_code})]})]})]},u.id))})]})},r2=({active:s=!1,level:e=0})=>{const t=ve.useRef(null),r=ve.useRef(e);return ve.useEffect(()=>{r.current=e},[e]),ve.useEffect(()=>{if(!s)return;const o=t.current;if(!o)return;const l=o.clientWidth||220,u=o.clientHeight||220,p=new mc,d=new In(50,l/u,.1,40);d.position.z=4.5;const f=new yc({antialias:!0,alpha:!0});f.setSize(l,u),f.setPixelRatio(Math.min(window.devicePixelRatio,2)),o.appendChild(f.domElement);const g=1200,v=new Float32Array(g*3),x=[];for(let A=0;A<g;A++){const k=Math.random(),U=Math.random(),O=2*Math.PI*k,w=Math.acos(2*U-1),I=new ne(Math.sin(w)*Math.cos(O),Math.sin(w)*Math.sin(O),Math.cos(w));x.push(I),v[A*3]=I.x,v[A*3+1]=I.y,v[A*3+2]=I.z}const M=new pn;M.setAttribute("position",new si(v,3));const E=new gc({color:3462041,size:.045,transparent:!0,opacity:.9,blending:ua,depthWrite:!1}),C=new eh(M,E);p.add(C);const y=new rn(new nh(.55,1),new Vi({color:2282478,wireframe:!0,transparent:!0,opacity:.35}));p.add(y);let S=0;const N=new xc,L=()=>{S=requestAnimationFrame(L);const A=N.getElapsedTime(),k=.9+r.current*1.4,U=M.attributes.position.array;for(let w=0;w<g;w++){const I=x[w],z=1+Math.sin(A*6+w*.05)*.08*(.3+r.current),B=k*z;U[w*3]=I.x*B,U[w*3+1]=I.y*B,U[w*3+2]=I.z*B}M.attributes.position.needsUpdate=!0,C.rotation.y=A*.4,C.rotation.x=Math.sin(A*.3)*.2,y.rotation.y=-A*.6,y.scale.setScalar(.9+r.current*.5);const O=.45+r.current*.15;E.color.setHSL(O,.9,.6),f.render(p,d)};return L(),()=>{cancelAnimationFrame(S),M.dispose(),E.dispose(),f.dispose(),o.contains(f.domElement)&&o.removeChild(f.domElement)}},[s]),s?h.jsx("div",{className:"audio-sphere-wrap",ref:t,children:h.jsx("span",{className:"audio-sphere-caption",children:"VOICE → CLINICAL TEXT"})}):null},s2=()=>{var T,G,xe,Ee,Se,J,le;const{currentUser:s,activeDoctorId:e}=ji(),[t,r]=ve.useState({current_patient:null,waiting_patients:[],completed_patients:[],stats:{waiting_count:0,served_today:0,avg_consult_minutes:12}}),[o,l]=ve.useState(!0),[u,p]=ve.useState(!1),[d,f]=ve.useState(!1),[g,v]=ve.useState(!1),[x,M]=ve.useState(""),[E,C]=ve.useState(""),[y,S]=ve.useState(""),[N,L]=ve.useState([{name:"Kardiomagnil 75mg",dosage:"Kuniga 1 mahal kechqurun",count:"30 dona",duration:"1 oy"}]),[A,k]=ve.useState(!1),[U,O]=ve.useState(0),w=ve.useRef(null),I=ve.useRef(null),z=async()=>{try{l(!0);const q=await Ht.getDoctorQueue(e||"doc-1");q.success&&r(q)}catch(q){console.error("Doctor queue fetch error:",q)}finally{l(!1)}};ve.useEffect(()=>{z()},[e]),ve.useEffect(()=>{const q=()=>{z()};return window.addEventListener("medqueue:update",q),()=>window.removeEventListener("medqueue:update",q)},[e]);const B=async(q,ge)=>{try{p(!0),f(!0),Vt.playCallChime(),Vt.playWhoosh(),vs(ge||null,"#34d399");const be=q||e,Ae=await Ht.callPatient(be);Ae.success&&(Vt.speak(`${Ae.ticket.ticket_number} raqamli bemor ${Ae.ticket.patient_name}, ${Ae.ticket.room_number}-xonaga marhamat`),setTimeout(()=>{f(!1),z()},400))}catch(be){f(!1),alert("Xatolik: "+be.message)}finally{p(!1)}},j=()=>{var q,ge;(ge=(q=w.current)==null?void 0:q.stop)==null||ge.call(q),k(!1),I.current&&(clearInterval(I.current),I.current=null),O(0)},te=()=>{const q=window.SpeechRecognition||window.webkitSpeechRecognition;if(!q){alert("Brauzeringiz Voice-to-Text ni qo'llab-quvvatlamaydi (Chrome tavsiya etiladi).");return}Vt.playNeonBlip();const ge=new q;ge.lang="uz-UZ",ge.continuous=!0,ge.interimResults=!0,ge.onresult=be=>{let Ae="";for(let it=be.resultIndex;it<be.results.length;it++)Ae+=be.results[it][0].transcript;Ae.trim()&&(M(it=>it?`${it} ${Ae}`:Ae),/mg|tablet|kapsula|dori/i.test(Ae)&&L(it=>[...it,{name:Ae.trim().slice(0,80),dosage:"Kuniga 1 mahal",count:"1 quti",duration:"7 kun"}]))},ge.onerror=()=>j(),ge.onend=()=>j(),w.current=ge,ge.start(),k(!0),I.current=setInterval(()=>{O(.25+Math.random()*.75)},80)},de=()=>{A?j():te()};ve.useEffect(()=>()=>j(),[]);const $=async q=>{try{await Ht.startConsultation(q),z()}catch(ge){alert("Xatolik: "+ge.message)}},Y=()=>{L([...N,{name:"",dosage:"Kuniga 1 mahal",count:"1 quti",duration:"7 kun"}])},V=q=>{L(N.filter((ge,be)=>be!==q))},W=(q,ge,be)=>{const Ae=[...N];Ae[q][ge]=be,L(Ae)},re=async()=>{if(t.current_patient)try{const q=N.filter(be=>be.name.trim()!=="");(await Ht.completeConsultation(t.current_patient.id,{diagnosis:x||"Rejali tibbiy ko'rik",notes:E||"Tavsiyalar berildi",prescription_items:q,lab_results:y})).success&&(Vt.playSuccessChime(),mo({particleCount:70,spread:50,origin:{y:.5}}),v(!1),M(""),C(""),S(""),z())}catch(q){alert("Xatolik: "+q.message)}},D=t.current_patient;return h.jsxs("div",{className:"space-y-6",children:[h.jsxs("div",{className:"med-card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4",children:[h.jsxs("div",{className:"flex items-center gap-4",children:[h.jsx("div",{className:"w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white flex items-center justify-center text-2xl shadow-md shadow-cyan-500/30",children:"👨‍⚕️"}),h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("h1",{className:"text-lg font-bold text-slate-900 brand-display",children:(s==null?void 0:s.full_name)||"Dr. Nigora Rahimova"}),h.jsx("span",{className:"bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full",children:"Qabulda"})]}),h.jsxs("p",{className:"text-xs text-slate-500 mt-0.5",children:[(s==null?void 0:s.specialty)||"Kardiologiya"," • Xona: ",h.jsx("strong",{className:"text-slate-800",children:(s==null?void 0:s.room_number)||"204"})]})]})]}),h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsxs("div",{className:"bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-center",children:[h.jsx("span",{className:"text-[11px] text-slate-500 font-medium block",children:"Kutayotganlar"}),h.jsx("span",{className:"text-lg font-extrabold text-sky-600",children:((T=t.waiting_patients)==null?void 0:T.length)||0})]}),h.jsxs("div",{className:"bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-center",children:[h.jsx("span",{className:"text-[11px] text-slate-500 font-medium block",children:"Bugun qabul"}),h.jsx("span",{className:"text-lg font-extrabold text-emerald-600",children:((G=t.completed_patients)==null?void 0:G.length)||0})]})]})]}),h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-4",children:[h.jsxs("div",{className:"lg:col-span-2 med-card p-4",children:[h.jsxs("div",{className:"flex items-center justify-between mb-3",children:[h.jsxs("div",{children:[h.jsxs("h2",{className:"text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5",children:[h.jsx(Fm,{className:"w-3.5 h-3.5 text-teal-600"}),"Voice-to-Text Clinical Assistant"]}),h.jsx("p",{className:"text-[11px] text-slate-400 mt-0.5",children:"Ovozli tashxis / dori → matn + RX"})]}),h.jsxs("button",{onClick:de,className:`btn-primary text-xs py-2 ${A?"bg-rose-600":""}`,children:[A?h.jsx(U_,{className:"w-4 h-4"}):h.jsx(Fm,{className:"w-4 h-4"}),h.jsx("span",{children:A?"To'xtatish":"Mikrofon"})]})]}),h.jsx(r2,{active:A,level:U})]}),h.jsxs("div",{className:"med-card p-4 flex flex-col justify-between",children:[h.jsxs("div",{children:[h.jsxs("h2",{className:"text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5",children:[h.jsx(Om,{className:"w-3.5 h-3.5 text-amber-500"}),"Smart Emergency Bypass"]}),h.jsx("p",{className:"text-[11px] text-slate-400 mt-1",children:"Shoshilinch bemorni navbatdan ustuvor chaqirish"})]}),h.jsxs("button",{disabled:!((xe=t.waiting_patients)!=null&&xe.length)||u,onClick:q=>{const ge=t.waiting_patients[0];ge&&B(ge.id,q)},className:"mt-4 w-full btn-success text-xs py-3",children:[h.jsx(Om,{className:"w-4 h-4"}),"Priority Call (Emergency)"]})]})]}),h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[h.jsxs("div",{className:"lg:col-span-2 space-y-4",children:[h.jsx("h2",{className:"text-xs font-bold text-slate-500 uppercase tracking-wider",children:"Joriy Chaqirilgan Bemor"}),D?h.jsxs("div",{className:`med-card p-6 border-2 border-emerald-500 bg-gradient-to-br from-emerald-50/40 via-white to-sky-50/40 shadow-lg shadow-emerald-500/5 flip-in ${d?"particle-dissolve":""}`,children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5",children:[h.jsxs("div",{className:"flex items-start gap-4",children:[h.jsx("div",{className:"bg-emerald-600 text-white px-4 py-3 rounded-2xl text-center font-mono font-black text-2xl shadow-md",children:D.ticket_number}),h.jsxs("div",{children:[h.jsx("span",{className:"text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800",children:D.status==="called"?"Xonaga chaqirildi":"Qabul qilinmoqda"}),h.jsx("h3",{className:"text-lg font-extrabold text-slate-900 mt-1",children:D.patient_name}),h.jsx("p",{className:"text-xs text-slate-500 font-mono",children:D.patient_phone})]})]}),h.jsxs("button",{onClick:q=>B(D.id,q),className:"p-2 bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer",children:[h.jsx(og,{className:"w-4 h-4 text-emerald-600"}),h.jsx("span",{children:"Qayta chaqirish"})]})]}),h.jsxs("div",{className:"mt-4 bg-white p-4 rounded-xl border border-slate-200/80 text-xs",children:[h.jsx("span",{className:"font-bold text-slate-700 block mb-1",children:"Bemorning shikoyatlari / Izoh:"}),h.jsx("p",{className:"text-slate-600 leading-relaxed",children:D.notes||"Shikoyatlar ko'rsatilmagan (Birlamchi ko'rik)"})]}),h.jsxs("div",{className:"mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3",children:[D.status==="called"?h.jsxs("button",{onClick:()=>$(D.id),className:"btn-primary text-xs",children:[h.jsx(oy,{className:"w-4 h-4"}),h.jsx("span",{children:"Qabulni boshlash"})]}):h.jsxs("span",{className:"text-xs font-bold text-sky-700 flex items-center gap-1.5",children:[h.jsx("span",{className:"w-2 h-2 rounded-full bg-sky-500 animate-ping"}),"Ko'rik davom etmoqda..."]}),h.jsxs("button",{onClick:()=>{Vt.playClick(),v(!0)},className:"btn-success text-xs shadow-md shadow-emerald-600/20",children:[h.jsx(tc,{className:"w-4 h-4"}),h.jsx("span",{children:"Yakunlash & Retsept"})]})]})]}):h.jsxs("div",{className:"med-card p-12 text-center border-dashed border-2 border-slate-200",children:[h.jsx(fc,{className:"w-12 h-12 text-slate-300 mx-auto mb-3"}),h.jsx("h3",{className:"text-sm font-bold text-slate-700",children:"Hozirda chaqirilgan bemor yo'q"}),h.jsx("p",{className:"text-xs text-slate-400 mt-1 max-w-sm mx-auto",children:"Next bosilganda shockwave + particle dissolve"}),h.jsxs("button",{disabled:((Ee=t.waiting_patients)==null?void 0:Ee.length)===0||u,onClick:q=>B(void 0,q),className:`mt-5 btn-primary text-xs px-6 py-3 shadow-lg shadow-sky-600/20 ${((Se=t.waiting_patients)==null?void 0:Se.length)===0?"opacity-50 cursor-not-allowed":""}`,children:[h.jsx(H_,{className:"w-4 h-4"}),h.jsx("span",{children:"Keyingi bemorni chaqirish (Next)"})]})]})]}),h.jsxs("div",{className:"space-y-4",children:[h.jsxs("h2",{className:"text-xs font-bold text-slate-500 uppercase tracking-wider",children:["Navbatdagi Bemorlar (",((J=t.waiting_patients)==null?void 0:J.length)||0,")"]}),((le=t.waiting_patients)==null?void 0:le.length)===0?h.jsx("div",{className:"med-card p-8 text-center text-xs text-slate-400",children:"Kutish zalida bemorlar yo'q"}):h.jsx("div",{className:"space-y-2.5 max-h-[500px] overflow-y-auto pr-1",children:t.waiting_patients.map(q=>h.jsxs("div",{className:"med-card p-3.5 flex items-center justify-between flip-in",children:[h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsx("span",{className:"font-mono font-bold text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg",children:q.ticket_number}),h.jsxs("div",{children:[h.jsx("p",{className:"text-xs font-bold text-slate-900 leading-tight",children:q.patient_name}),h.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:q.patient_phone})]})]}),h.jsx("button",{disabled:u,onClick:ge=>B(q.id,ge),className:"p-1.5 bg-sky-50 text-sky-700 hover:bg-sky-100 rounded-lg text-xs font-bold transition-colors cursor-pointer",children:"Chaqirish"})]},q.id))})]})]}),g&&D&&h.jsx("div",{className:"modal-backdrop",children:h.jsxs("div",{className:"modal-content p-6 max-w-xl",children:[h.jsxs("div",{className:"flex items-center justify-between border-b border-slate-100 pb-4",children:[h.jsxs("div",{children:[h.jsx("h3",{className:"text-base font-bold text-slate-900",children:"Ko'rikni Yakunlash & Tibbiy Xulosa"}),h.jsxs("p",{className:"text-xs text-slate-500",children:["Bemor: ",D.patient_name," (",D.ticket_number,")"]})]}),h.jsx("button",{onClick:()=>v(!1),className:"text-slate-400 hover:text-slate-600 text-sm font-bold",children:"✕"})]}),h.jsxs("div",{className:"mt-4 space-y-4 text-xs",children:[h.jsxs("div",{children:[h.jsx("label",{className:"block font-bold text-slate-700 mb-1",children:"Klinik Tashxis (Diagnosis): *"}),h.jsx("input",{type:"text",placeholder:"Masalan: I-darajali Gipertoniya kasalligi, O'tkir rinit...",value:x,onChange:q=>M(q.target.value),className:"w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none font-medium"})]}),h.jsxs("div",{children:[h.jsx("label",{className:"block font-bold text-slate-700 mb-1",children:"Shifokor ko'rsatmalari va tavsiyalari:"}),h.jsx("textarea",{rows:2,placeholder:"Parhez, jismoniy faollik, takroriy ko'rik muddati...",value:E,onChange:q=>C(q.target.value),className:"w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"})]}),h.jsxs("div",{children:[h.jsx("label",{className:"block font-bold text-slate-700 mb-1",children:"Tahlil xulosasi (ixtiyoriy):"}),h.jsx("input",{type:"text",placeholder:"EKG normada, Gemoglobin 140 g/l...",value:y,onChange:q=>S(q.target.value),className:"w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"})]}),h.jsxs("div",{className:"pt-2 border-t border-slate-100",children:[h.jsxs("div",{className:"flex items-center justify-between mb-2",children:[h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsx(Bd,{className:"w-4 h-4 text-sky-600"}),h.jsx("span",{className:"font-bold text-slate-800",children:"Elektron Retsept (RX) biriktirish:"})]}),h.jsxs("button",{onClick:Y,className:"text-[11px] font-bold text-sky-600 hover:text-sky-800 flex items-center gap-1 cursor-pointer",children:[h.jsx(W_,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:"Dori qo'shish"})]})]}),h.jsx("div",{className:"space-y-2 max-h-48 overflow-y-auto pr-1",children:N.map((q,ge)=>h.jsxs("div",{className:"p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2",children:[h.jsxs("div",{className:"flex-1 space-y-1.5",children:[h.jsx("input",{type:"text",placeholder:"Dori nomi va dozasi (masalan: Amlodipin 5mg)",value:q.name,onChange:be=>W(ge,"name",be.target.value),className:"w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none"}),h.jsxs("div",{className:"grid grid-cols-3 gap-1.5 text-[11px]",children:[h.jsx("input",{type:"text",placeholder:"Qabul qilish",value:q.dosage,onChange:be=>W(ge,"dosage",be.target.value),className:"bg-white border border-slate-200 rounded px-2 py-0.5"}),h.jsx("input",{type:"text",placeholder:"Miqdori (30 dona)",value:q.count,onChange:be=>W(ge,"count",be.target.value),className:"bg-white border border-slate-200 rounded px-2 py-0.5"}),h.jsx("input",{type:"text",placeholder:"Muddati (1 oy)",value:q.duration,onChange:be=>W(ge,"duration",be.target.value),className:"bg-white border border-slate-200 rounded px-2 py-0.5"})]})]}),h.jsx("button",{onClick:()=>V(ge),className:"text-slate-400 hover:text-rose-600 p-1.5",children:h.jsx(sg,{className:"w-4 h-4"})})]},ge))})]})]}),h.jsxs("div",{className:"mt-5 pt-4 border-t border-slate-100 flex items-center justify-end gap-3",children:[h.jsx("button",{onClick:()=>v(!1),className:"btn-secondary text-xs",children:"Bekor qilish"}),h.jsxs("button",{onClick:re,className:"btn-success text-xs",children:[h.jsx(tc,{className:"w-4 h-4"}),h.jsx("span",{children:"Yakunlash va Retseptni berish"})]})]})]})})]})},a2=()=>{const{activeClinicId:s}=ji(),[e,t]=ve.useState(null),[r,o]=ve.useState([]),[l,u]=ve.useState(!1),[p,d]=ve.useState(""),[f,g]=ve.useState(""),[v,x]=ve.useState(""),[M,E]=ve.useState(""),[C,y]=ve.useState(!1),[S,N]=ve.useState(""),[L,A]=ve.useState(""),[k,U]=ve.useState(""),[O,w]=ve.useState(!1),[I,z]=ve.useState(""),B=async()=>{var Y;try{const[V,W]=await Promise.all([Ht.getClinicById(s||"c-1"),Ht.getDoctors({clinic_id:s||"c-1"})]);V.success&&t(V.clinic),W.success&&(o(W.doctors||[]),(Y=W.doctors)!=null&&Y.length&&!v&&x(W.doctors[0].id))}catch(V){console.error(V)}},j=async()=>{try{const Y=await Ht.getSettings(!0);if(Y.success&&Y.settings){const V=Y.settings;N(V.telegram_bot_url||""),A(V.telegram_admin_chat_url||""),U(V.support_phone||"")}}catch(Y){console.error(Y)}};ve.useEffect(()=>{B(),j()},[s]),ve.useEffect(()=>{const Y=()=>B();return window.addEventListener("medqueue:update",Y),()=>window.removeEventListener("medqueue:update",Y)},[s]);const te=async()=>{try{w(!0),z(""),(await Ht.updateSettings({telegram_bot_url:S.trim(),telegram_admin_chat_url:L.trim(),support_phone:k.trim()})).success&&(Vt.playSuccessChime(),z("Saqlandi!"))}catch(Y){z("Xatolik: "+Y.message)}finally{w(!1)}},de=async()=>{if(!p||!v){alert("Bemor ismi va shifokorni tanlang");return}try{y(!0);const Y=await Ht.createTicket({patient_name:p,patient_phone:f||"+998900000000",doctor_id:v,clinic_id:s||"c-1",notes:M||"Offline kelgan bemor (Reception token)",is_offline:!0});Y.success&&(Vt.playSuccessChime(),mo({particleCount:60,spread:50,origin:{y:.6}}),alert(`Offline chipta: ${Y.ticket.ticket_number}`),u(!1),d(""),g(""),E(""),B())}catch(Y){alert("Xatolik: "+Y.message)}finally{y(!1)}},$=r.reduce((Y,V)=>Y+(V.waiting_count||0),0);return h.jsxs("div",{className:"space-y-6",children:[h.jsxs("div",{className:"med-card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4",children:[h.jsxs("div",{className:"flex items-center gap-4",children:[h.jsx("div",{className:"w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white flex items-center justify-center text-2xl",children:"🏥"}),h.jsxs("div",{children:[h.jsx("h1",{className:"text-lg font-bold text-slate-900 brand-display",children:(e==null?void 0:e.name)||"Klinika"}),h.jsxs("p",{className:"text-xs text-slate-500 mt-0.5",children:[e==null?void 0:e.address," · ",e==null?void 0:e.working_hours]})]})]}),h.jsxs("button",{onClick:()=>u(!0),className:"btn-primary text-xs py-2.5 px-4",children:[h.jsx(ag,{className:"w-4 h-4"})," Offline Token (Kiosk)"]})]}),h.jsxs("div",{className:"med-card p-6 space-y-4",children:[h.jsxs("div",{className:"flex items-center justify-between gap-3 flex-wrap",children:[h.jsxs("div",{children:[h.jsxs("h2",{className:"text-sm font-bold text-slate-900 flex items-center gap-2",children:[h.jsx(ng,{className:"w-4 h-4 text-[#229ED9]"}),"Telegram aloqa linklari"]}),h.jsx("p",{className:"text-[11px] text-slate-500",children:"Kanal/guruh yoki admin lichka — bemor sahifasida ko‘rinadi (alohida bot kerak emas)"})]}),h.jsxs("div",{className:"flex gap-2",children:[S&&h.jsxs("a",{href:S,target:"_blank",rel:"noreferrer",className:"btn-secondary text-xs py-1.5",children:[h.jsx(M_,{className:"w-3.5 h-3.5"})," Kanal"]}),L&&h.jsxs("a",{href:L,target:"_blank",rel:"noreferrer",className:"btn-secondary text-xs py-1.5",children:[h.jsx(D_,{className:"w-3.5 h-3.5"})," Admin lichka"]})]})]}),h.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 text-xs",children:[h.jsxs("div",{children:[h.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"Telegram kanal / guruh linki"}),h.jsx("input",{value:S,onChange:Y=>N(Y.target.value),placeholder:"https://t.me/...",className:"w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-sky-500"})]}),h.jsxs("div",{children:[h.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"Admin lichka linki"}),h.jsx("input",{value:L,onChange:Y=>A(Y.target.value),placeholder:"https://t.me/username",className:"w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-sky-500"})]}),h.jsxs("div",{className:"md:col-span-2",children:[h.jsx("label",{className:"font-bold text-slate-700 block mb-1",children:"Support telefon"}),h.jsx("input",{value:k,onChange:Y=>U(Y.target.value),className:"w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none"})]})]}),h.jsxs("div",{className:"flex items-center justify-between gap-3",children:[I&&h.jsx("span",{className:"text-xs font-semibold text-emerald-700",children:I}),h.jsxs("button",{disabled:O,onClick:te,className:"btn-success text-xs ml-auto",children:[h.jsx(Y_,{className:"w-4 h-4"}),O?"...":"Saqlash"]})]})]}),h.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[h.jsxs("div",{className:"med-card p-5",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-xs font-bold text-slate-500 uppercase",children:"Kutayotganlar"}),h.jsx(fc,{className:"w-5 h-5 text-sky-600"})]}),h.jsx("p",{className:"text-2xl font-extrabold text-slate-900 mt-2",children:$})]}),h.jsxs("div",{className:"med-card p-5",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-xs font-bold text-slate-500 uppercase",children:"Shifokorlar"}),h.jsx(eg,{className:"w-5 h-5 text-teal-600"})]}),h.jsx("p",{className:"text-2xl font-extrabold text-slate-900 mt-2",children:r.length})]}),h.jsxs("div",{className:"med-card p-5",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-xs font-bold text-slate-500 uppercase",children:"O'rtacha kutish"}),h.jsx(Of,{className:"w-5 h-5 text-amber-600"})]}),h.jsx("p",{className:"text-2xl font-extrabold text-slate-900 mt-2",children:"11.4 daq"})]})]}),h.jsxs("div",{className:"med-card overflow-hidden",children:[h.jsx("div",{className:"p-5 border-b border-slate-100",children:h.jsx("h2",{className:"text-sm font-bold text-slate-900",children:"Xonalar monitoringi"})}),h.jsx("div",{className:"overflow-x-auto",children:h.jsxs("table",{className:"w-full text-left text-xs",children:[h.jsx("thead",{className:"bg-slate-50 text-slate-500 uppercase font-bold text-[10px]",children:h.jsxs("tr",{children:[h.jsx("th",{className:"px-5 py-3.5",children:"Xona"}),h.jsx("th",{className:"px-5 py-3.5",children:"Shifokor"}),h.jsx("th",{className:"px-5 py-3.5",children:"Joriy"}),h.jsx("th",{className:"px-5 py-3.5 text-center",children:"Navbat"}),h.jsx("th",{className:"px-5 py-3.5 text-right",children:"Kutish"})]})}),h.jsx("tbody",{className:"divide-y divide-slate-100",children:r.map(Y=>h.jsxs("tr",{className:"hover:bg-slate-50/80",children:[h.jsx("td",{className:"px-5 py-4 font-mono font-bold",children:Y.room_number}),h.jsxs("td",{className:"px-5 py-4",children:[h.jsx("p",{className:"font-bold text-slate-900",children:Y.full_name}),h.jsx("span",{className:"text-[11px] text-sky-700",children:Y.specialty})]}),h.jsx("td",{className:"px-5 py-4",children:Y.current_patient?h.jsxs("span",{className:"font-mono text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded",children:[Y.current_patient.ticket_number," · ",Y.current_patient.patient_name]}):h.jsx("span",{className:"text-slate-400 italic",children:"Bo'sh"})}),h.jsx("td",{className:"px-5 py-4 text-center font-bold",children:Y.waiting_count||0}),h.jsxs("td",{className:"px-5 py-4 text-right",children:["~",Y.est_wait_minutes||0," daq"]})]},Y.id))})]})})]}),l&&h.jsx("div",{className:"modal-backdrop",children:h.jsxs("div",{className:"modal-content p-6",children:[h.jsxs("div",{className:"flex justify-between border-b border-white/10 pb-4",children:[h.jsx("div",{children:h.jsx("h3",{className:"text-base font-bold",children:"Offline chipta"})}),h.jsx("button",{onClick:()=>u(!1),children:"✕"})]}),h.jsxs("div",{className:"mt-4 space-y-3 text-xs text-slate-800",children:[h.jsx("input",{value:p,onChange:Y=>d(Y.target.value),placeholder:"F.I.Sh *",className:"w-full border rounded-xl p-2.5"}),h.jsx("input",{value:f,onChange:Y=>g(Y.target.value),placeholder:"Telefon",className:"w-full border rounded-xl p-2.5"}),h.jsx("select",{value:v,onChange:Y=>x(Y.target.value),className:"w-full border rounded-xl p-2.5 bg-white",children:r.map(Y=>h.jsxs("option",{value:Y.id,children:[Y.full_name," — ",Y.specialty]},Y.id))}),h.jsx("input",{value:M,onChange:Y=>E(Y.target.value),placeholder:"Izoh",className:"w-full border rounded-xl p-2.5"})]}),h.jsxs("div",{className:"mt-5 flex justify-end gap-3",children:[h.jsx("button",{onClick:()=>u(!1),className:"btn-secondary text-xs",children:"Bekor"}),h.jsx("button",{disabled:C,onClick:de,className:"btn-primary text-xs",children:C?"...":"Chipta berish"})]})]})})]})},o2=({scanning:s=!1,success:e=!1})=>{const t=ve.useRef(null),r=ve.useRef(s),o=ve.useRef(e);return ve.useEffect(()=>{r.current=s},[s]),ve.useEffect(()=>{o.current=e},[e]),ve.useEffect(()=>{const l=t.current;if(!l)return;const u=l.clientWidth||300,p=l.clientHeight||220,d=new mc,f=new In(45,u/p,.1,40);f.position.set(0,1.2,5);const g=new yc({antialias:!0,alpha:!0});g.setSize(u,p),g.setPixelRatio(Math.min(window.devicePixelRatio,2)),l.appendChild(g.domElement);const v=new rn(new xs(2.2,2.2),new Vi({color:988970,transparent:!0,opacity:.85}));v.position.y=.3,d.add(v);const x=new If(2,12,1357990,1265226);x.rotation.x=Math.PI/2,x.position.y=.31,d.add(x);const M=new Vi({color:3462041,transparent:!0,opacity:.55,side:mi,blending:ua,depthWrite:!1}),E=new rn(new xs(2.4,.04),M);E.position.set(0,1.4,.35),d.add(E);const C=new Vi({color:3003583});[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([z,B])=>{const j=new rn(new gs(.25,.04,.02),C);j.position.set(z*1.05,.3+B*1.05,.32),d.add(j);const te=new rn(new gs(.04,.25,.02),C);te.position.set(z*1.05,.3+B*1.05,.32),d.add(te)});const y=200,S=new Float32Array(y*3),N=[];for(let z=0;z<y;z++)S[z*3]=0,S[z*3+1]=.3,S[z*3+2]=0,N.push(new ne((Math.random()-.5)*.25,Math.random()*.2,(Math.random()-.5)*.25));const L=new pn;L.setAttribute("position",new si(S,3));const A=new gc({color:16498468,size:.06,transparent:!0,opacity:0,blending:ua,depthWrite:!1}),k=new eh(L,A);d.add(k);let U=-1,O=0;const w=new xc,I=()=>{O=requestAnimationFrame(I);const z=w.getElapsedTime();if(r.current){E.visible=!0;const B=1.4-z*1.2%2.2;E.position.y=B,M.opacity=.4+Math.sin(z*20)*.2}else E.visible=!1;if(o.current&&U<0){U=z,A.opacity=1;for(let B=0;B<y;B++)S[B*3]=0,S[B*3+1]=.3,S[B*3+2]=0,N[B].set((Math.random()-.5)*.3,Math.random()*.25,(Math.random()-.5)*.3)}if(U>=0){const B=z-U;for(let j=0;j<y;j++)S[j*3]+=N[j].x,S[j*3+1]+=N[j].y,S[j*3+2]+=N[j].z,N[j].y-=.004;L.attributes.position.needsUpdate=!0,A.opacity=Math.max(0,1-B*.8),B>1.4&&(U=-1,o.current=!1)}v.rotation.y=Math.sin(z*.5)*.08,g.render(d,f)};return I(),()=>{cancelAnimationFrame(O),g.dispose(),l.contains(g.domElement)&&l.removeChild(g.domElement)}},[]),h.jsx("div",{className:"laser-scanner",ref:t,"aria-hidden":"true"})},l2=()=>{var y;const[s,e]=ve.useState("RX-78945"),[t,r]=ve.useState(null),[o,l]=ve.useState(!1),[u,p]=ve.useState(!1),[d,f]=ve.useState(!1),[g,v]=ve.useState(""),[x,M]=ve.useState(""),E=async(S,N)=>{const L=S||s;if(L.trim())try{l(!0),p(!0),f(!1),v(""),M(""),Vt.playScanBeep(),N&&vs(N,"#2dd4bf"),await new Promise(k=>setTimeout(k,900));const A=await Ht.verifyPrescription(L.trim());A.success&&(r(A.prescription),f(!0),Vt.playNeonBlip())}catch(A){r(null),v(A.message||"Retsept topilmadi"),f(!1)}finally{l(!1),p(!1)}},C=async S=>{if(t)try{l(!0);const N=await Ht.closePrescription(t.code,{pharmacy_name:"Grand Pharm Yunusobod"});N.success&&(Vt.playSuccessChime(),f(!0),vs(S,"#fbbf24"),mo({particleCount:120,spread:80,origin:{y:.55},colors:["#34d399","#22d3ee","#fbbf24"]}),M("Retsept muvaffaqiyatli yopildi — 3D Particle Explosion!"),r(N.prescription))}catch(N){alert("Xatolik: "+N.message)}finally{l(!1)}};return h.jsxs("div",{className:"space-y-6",children:[h.jsxs("div",{className:"mq-hero text-white",children:[h.jsx("div",{className:"mq-hero-glow"}),h.jsxs("div",{className:"relative z-10 flex items-center gap-4",children:[h.jsx("div",{className:"w-12 h-12 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center text-2xl border border-white/20",children:"💊"}),h.jsxs("div",{children:[h.jsx("h1",{className:"text-lg font-bold brand-display",children:"Dorixona · Holographic 3D QR Scanner"}),h.jsx("p",{className:"text-xs text-teal-100/80 mt-0.5",children:"Volumetric laser mesh · RX verify · Dispense explosion"})]})]})]}),h.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-5",children:[h.jsxs("div",{className:"med-card p-5",children:[h.jsx(o2,{scanning:u||o,success:d}),h.jsx("p",{className:"text-[10px] text-center text-slate-400 mt-2 font-mono tracking-wider",children:"VOLUMETRIC LASER MESH SCAN"})]}),h.jsxs("div",{className:"med-card p-6",children:[h.jsx("label",{className:"block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3",children:"Retsept kodi (RX)"}),h.jsxs("div",{className:"flex gap-2",children:[h.jsxs("div",{className:"relative flex-1",children:[h.jsx(tg,{className:"w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"}),h.jsx("input",{type:"text",placeholder:"RX-78945",value:s,onChange:S=>e(S.target.value),onKeyDown:S=>S.key==="Enter"&&E(),className:"w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm font-mono font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 uppercase tracking-wider"})]}),h.jsx("button",{disabled:o,onClick:S=>E(void 0,S),className:"btn-primary text-xs px-5 bg-teal-600 hover:bg-teal-700",children:"Skanerlash"})]}),h.jsxs("div",{className:"flex items-center gap-2 text-xs text-slate-500 mt-3",children:[h.jsx("span",{children:"Demo:"}),h.jsx("button",{onClick:S=>{e("RX-78945"),E("RX-78945",S)},className:"underline hover:text-teal-700 font-mono font-bold cursor-pointer",children:"RX-78945"}),h.jsx("span",{children:"•"}),h.jsx("button",{onClick:S=>{e("RX-91240"),E("RX-91240",S)},className:"underline hover:text-teal-700 font-mono font-bold cursor-pointer",children:"RX-91240"})]})]})]}),g&&h.jsxs("div",{className:"p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2 max-w-xl mx-auto",children:[h.jsx(p_,{className:"w-4 h-4 shrink-0"}),h.jsx("span",{children:g})]}),x&&h.jsxs("div",{className:"p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2 max-w-xl mx-auto flip-in",children:[h.jsx(tc,{className:"w-4 h-4 shrink-0 text-emerald-600"}),h.jsx("span",{className:"font-bold",children:x})]}),t&&h.jsxs("div",{className:"med-card p-6 max-w-3xl mx-auto flip-in",children:[h.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[h.jsx("span",{className:"font-mono font-black text-xl text-teal-800 bg-teal-50 px-3 py-1 rounded-lg border border-teal-200",children:t.code}),h.jsx("span",{className:`text-xs font-bold px-2.5 py-1 rounded-full ${t.status==="open"?"bg-emerald-100 text-emerald-800":"bg-slate-100 text-slate-600"}`,children:t.status==="open"?"OCHIQ — BERISH MUMKIN":"YOPILGAN"})]}),h.jsxs("h3",{className:"text-base font-bold text-slate-900 mt-2",children:["Bemor: ",t.patient_name]}),h.jsxs("p",{className:"text-xs text-slate-500",children:["Tashxis: ",t.diagnosis]})]}),h.jsxs("div",{className:"text-right text-xs text-slate-500 space-y-0.5",children:[h.jsx("p",{className:"font-semibold text-slate-700",children:t.doctor_name}),h.jsx("p",{children:t.clinic_name})]})]}),h.jsx("div",{className:"mt-5 space-y-2.5",children:(y=t.items)==null?void 0:y.map((S,N)=>h.jsxs("div",{className:"p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between",children:[h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsx("span",{className:"w-6 h-6 rounded-full bg-teal-100 text-teal-800 text-xs font-bold flex items-center justify-center",children:N+1}),h.jsxs("div",{children:[h.jsx("span",{className:"text-xs font-bold text-slate-900",children:S.name}),h.jsx("p",{className:"text-[11px] text-slate-600 mt-0.5",children:S.dosage})]})]}),h.jsxs("div",{className:"text-right text-xs",children:[h.jsx("span",{className:"bg-white px-2.5 py-1 rounded-md border border-slate-200 font-bold text-slate-800 block",children:S.count}),h.jsx("span",{className:"text-[10px] text-slate-400 mt-0.5 block",children:S.duration})]})]},N))}),h.jsxs("div",{className:"mt-6 pt-5 border-t border-slate-100 flex items-center justify-between",children:[h.jsx("div",{className:"text-xs text-slate-500",children:t.status==="closed"?h.jsxs("span",{className:"text-emerald-700 font-semibold",children:["Berilgan: ",t.dispensed_by||"Grand Pharm"]}):h.jsx("span",{children:"Doza va miqdorni tekshiring"})}),t.status==="open"&&h.jsxs("button",{disabled:o,onClick:C,className:"btn-success text-xs py-2.5 px-5",children:[h.jsx(z_,{className:"w-4 h-4"}),h.jsx("span",{children:"Dispense + Explosion"})]})]})]})]})},c2=()=>{const[s,e]=ve.useState(null),[t,r]=ve.useState(!0),o=async()=>{try{r(!0);const d=await Ht.getAnalyticsSummary();d.success&&e(d)}catch(d){console.error("Analytics fetch error:",d)}finally{r(!1)}};if(ve.useEffect(()=>{o()},[]),t)return h.jsx("div",{className:"py-16 text-center text-slate-400 text-sm",children:"Toshkent shahar statistikasi yuklanmoqda..."});const l=(s==null?void 0:s.summary)||{},u=(s==null?void 0:s.clinics_overview)||[],p=(s==null?void 0:s.hourly_traffic)||[];return h.jsxs("div",{className:"space-y-6",children:[h.jsxs("div",{className:"mq-hero text-white",children:[h.jsx("div",{className:"mq-hero-glow"}),h.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4",children:[h.jsxs("div",{className:"flex items-center gap-4",children:[h.jsx("div",{className:"w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-3xl",children:"👑"}),h.jsxs("div",{children:[h.jsx("h1",{className:"text-lg font-bold brand-display",children:"SSV · AI Predictive Analytics"}),h.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:"Toshkent tumanlari · mavsumiy kasalliklar xaritasi · live KPI"})]})]}),h.jsxs("div",{className:"bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-right backdrop-blur",children:[h.jsx("span",{className:"text-[10px] text-cyan-300 font-bold uppercase block",children:"Qanoatlanish"}),h.jsx("span",{className:"text-xl font-black text-emerald-400",children:l.patient_satisfaction_rate||"96.4%"})]})]})]}),h.jsxs("div",{className:"med-card p-5",children:[h.jsx("h2",{className:"text-sm font-bold text-slate-900 mb-1",children:"Mavsumiy kasalliklar · tuman heat map"}),h.jsx("p",{className:"text-xs text-slate-500 mb-4",children:"AI predictive overlay (demo)"}),h.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:[{d:"Yunusobod",v:78,c:"#f43f5e"},{d:"Chilonzor",v:64,c:"#fbbf24"},{d:"Olmazor",v:52,c:"#38bdf8"},{d:"Shayxontohur",v:41,c:"#2dd4bf"},{d:"Mirzo Ulug'bek",v:58,c:"#a78bfa"}].map(d=>h.jsxs("div",{className:"rounded-xl p-3 border border-white/10 text-center",style:{background:`${d.c}22`,boxShadow:`inset 0 0 30px ${d.c}33`},children:[h.jsx("span",{className:"text-[10px] font-bold text-slate-700 block",children:d.d}),h.jsxs("span",{className:"text-lg font-black mt-1 block",style:{color:d.c},children:[d.v,"%"]}),h.jsx("span",{className:"text-[9px] text-slate-500",children:"risk index"})]},d.d))})]}),h.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[h.jsxs("div",{className:"med-card p-5",children:[h.jsx("span",{className:"text-xs font-bold text-slate-500 uppercase",children:"Bugungi Jami Navbatlar"}),h.jsxs("p",{className:"text-2xl font-black text-slate-900 mt-2",children:[l.total_tickets||24," ta"]}),h.jsx("span",{className:"text-[11px] text-emerald-600 font-semibold mt-1 block",children:"Toshkent shahar bo'yicha"})]}),h.jsxs("div",{className:"med-card p-5",children:[h.jsx("span",{className:"text-xs font-bold text-slate-500 uppercase",children:"O'rtacha Kutish Vaqti"}),h.jsxs("p",{className:"text-2xl font-black text-sky-600 mt-2",children:[l.avg_wait_minutes||11.4," daqiqa"]}),h.jsx("span",{className:"text-[11px] text-slate-500 mt-1 block",children:"-35% o'tgan oydan yaxshiroq"})]}),h.jsxs("div",{className:"med-card p-5",children:[h.jsx("span",{className:"text-xs font-bold text-slate-500 uppercase",children:"Faol Shifokorlar"}),h.jsxs("p",{className:"text-2xl font-black text-teal-600 mt-2",children:[l.active_doctors_count||18," nafar"]}),h.jsx("span",{className:"text-[11px] text-slate-500 mt-1 block",children:"5 ta poliklinikada"})]}),h.jsxs("div",{className:"med-card p-5",children:[h.jsx("span",{className:"text-xs font-bold text-slate-500 uppercase",children:"Elektron Retseptlar"}),h.jsxs("p",{className:"text-2xl font-black text-emerald-600 mt-2",children:[l.prescriptions_count||12," ta"]}),h.jsxs("span",{className:"text-[11px] text-emerald-700 font-semibold mt-1 block",children:["Yopilgan: ",l.prescriptions_closed||4," ta"]})]})]}),h.jsxs("div",{className:"med-card overflow-hidden",children:[h.jsx("div",{className:"p-5 border-b border-slate-100 flex items-center justify-between",children:h.jsxs("div",{children:[h.jsx("h2",{className:"text-sm font-bold text-slate-900",children:"Toshkent Klinikalarining Samaradorligi"}),h.jsx("p",{className:"text-xs text-slate-500",children:"Tumanlar va klinika turlari bo'yicha navbat statistikasi"})]})}),h.jsx("div",{className:"overflow-x-auto",children:h.jsxs("table",{className:"w-full text-left text-xs",children:[h.jsx("thead",{className:"bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200",children:h.jsxs("tr",{children:[h.jsx("th",{className:"px-5 py-3.5",children:"Klinika Nomi"}),h.jsx("th",{className:"px-5 py-3.5",children:"Tuman"}),h.jsx("th",{className:"px-5 py-3.5",children:"Turi"}),h.jsx("th",{className:"px-5 py-3.5 text-center",children:"Bugungi Qabullar"}),h.jsx("th",{className:"px-5 py-3.5 text-center",children:"Kutayotganlar"}),h.jsx("th",{className:"px-5 py-3.5 text-right",children:"O'rtacha Kutish"})]})}),h.jsx("tbody",{className:"divide-y divide-slate-100",children:u.map(d=>h.jsxs("tr",{className:"hover:bg-slate-50 transition-colors",children:[h.jsx("td",{className:"px-5 py-4 font-bold text-slate-900",children:d.name}),h.jsx("td",{className:"px-5 py-4 text-slate-600 font-medium",children:d.district}),h.jsx("td",{className:"px-5 py-4",children:h.jsx("span",{className:`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${d.type==="Davlat"?"bg-sky-100 text-sky-800":"bg-purple-100 text-purple-800"}`,children:d.type})}),h.jsx("td",{className:"px-5 py-4 text-center font-bold text-slate-800",children:d.total_today||0}),h.jsx("td",{className:"px-5 py-4 text-center",children:h.jsx("span",{className:`font-bold px-2 py-0.5 rounded-md text-xs ${d.waiting>0?"bg-amber-100 text-amber-800":"bg-slate-100 text-slate-500"}`,children:d.waiting||0})}),h.jsx("td",{className:"px-5 py-4 text-right font-medium text-slate-700",children:d.avg_wait})]},d.id))})]})})]}),h.jsxs("div",{className:"med-card p-6 border-slate-200",children:[h.jsx("h2",{className:"text-sm font-bold text-slate-900 mb-1",children:"Soatlar Bo'yicha Toshkent Poliklinikalaridagi Bemorlar Oqimi"}),h.jsx("p",{className:"text-xs text-slate-500 mb-6",children:"Yuklama cho'qqisi: 10:00 - 11:00 oraliqda kuzatilmoqda"}),h.jsx("div",{className:"grid grid-cols-5 sm:grid-cols-10 gap-2 items-end h-40 pt-4",children:p.map((d,f)=>{const g=Math.min(100,d.patients/50*100);return h.jsxs("div",{className:"flex flex-col items-center gap-2 h-full justify-end",children:[h.jsx("span",{className:"text-[10px] font-bold text-slate-600",children:d.patients}),h.jsx("div",{style:{height:`${g}%`},className:"w-full rounded-t-lg bg-gradient-to-t from-sky-600 to-teal-400 transition-all shadow-sm"}),h.jsx("span",{className:"text-[10px] font-medium text-slate-400",children:d.hour})]},f)})})]})]})},u2=({active:s,ticketNumber:e})=>s?h.jsxs("div",{className:"tv-radar-burst","aria-hidden":"true",children:[h.jsx("div",{className:"tv-radar-ring r1"}),h.jsx("div",{className:"tv-radar-ring r2"}),h.jsx("div",{className:"tv-radar-ring r3"}),h.jsx("div",{className:"tv-radar-core",children:h.jsx("span",{children:e||"—"})})]}):null,d2=()=>{const[s,e]=ve.useState({fast:42,ok:31,slow:12}),t=s.fast+s.ok+s.slow||1;ve.useEffect(()=>{const o=setInterval(()=>{e(l=>({fast:l.fast+Math.floor(Math.random()*2),ok:l.ok+Math.floor(Math.random()*2),slow:l.slow+(Math.random()>.7?1:0)}))},4e3);return()=>clearInterval(o)},[]);const r=o=>Math.round(o/t*100);return h.jsxs("div",{className:"tv-live-poll glass-card",children:[h.jsxs("div",{className:"tv-live-poll-head",children:[h.jsx("span",{className:"live-dot"}),h.jsx("h3",{children:"QR Live Poll"})]}),h.jsx("p",{className:"tv-live-poll-q",children:"Bugungi kutish vaqti qanday?"}),h.jsx("div",{className:"tv-poll-qr",children:h.jsx(hc,{value:"https://medqueue.tashkent.uz/poll/wait-time",size:88,bgColor:"transparent",fgColor:"#67e8f9",level:"M"})}),h.jsx("div",{className:"tv-poll-bars",children:[{key:"fast",label:"Tez",color:"#34d399",n:s.fast},{key:"ok",label:"Yaxshi",color:"#38bdf8",n:s.ok},{key:"slow",label:"Sekin",color:"#fbbf24",n:s.slow}].map(o=>h.jsxs("div",{className:"tv-poll-row",children:[h.jsx("span",{children:o.label}),h.jsx("div",{className:"tv-poll-track",children:h.jsx("div",{className:"tv-poll-fill",style:{width:`${r(o.n)}%`,background:o.color}})}),h.jsxs("strong",{children:[r(o.n),"%"]})]},o.key))})]})},f2=()=>{const[s,e]=ve.useState(new Date),[t,r]=ve.useState([]),[o,l]=ve.useState({active:!1,ticket:null}),[u,p]=ve.useState(0);ve.useEffect(()=>{const g=setInterval(()=>e(new Date),1e3);return()=>clearInterval(g)},[]);const d=async()=>{try{const g=await Ht.getDoctors({clinic_id:"c-1"});g.success&&r(g.doctors||[])}catch(g){console.error("TV data fetch error:",g)}};ve.useEffect(()=>{d();const g=setInterval(d,5e3);return()=>clearInterval(g)},[]),ve.useEffect(()=>{const g=v=>{const x=v.detail;l({active:!0,ticket:x==null?void 0:x.ticket_number}),p(M=>M+1),Vt.playCallChime(),vs(null,"#34d399"),d(),setTimeout(()=>l({active:!1,ticket:null}),1600)};return window.addEventListener("medqueue:patient_called",g),()=>window.removeEventListener("medqueue:patient_called",g)},[]);const f=t.filter(g=>g.current_patient);return h.jsxs("div",{className:"tv-display-container flex flex-col justify-between",children:[h.jsx(u2,{active:o.active,ticketNumber:o.ticket}),h.jsxs("div",{className:"flex items-center justify-between border-b border-cyan-500/20 pb-6",children:[h.jsxs("div",{className:"flex items-center gap-4",children:[h.jsx("div",{className:"w-16 h-16 rounded-2xl bg-cyan-400 text-slate-950 flex items-center justify-center font-black text-3xl shadow-lg shadow-cyan-500/40",children:h.jsx(J0,{className:"w-10 h-10 stroke-[3]"})}),h.jsxs("div",{children:[h.jsx("h1",{className:"text-3xl font-black text-white tracking-tight brand-display",children:"Yunusobod 7-son Markaziy Poliklinika"}),h.jsx("p",{className:"text-slate-400 font-semibold text-sm mt-1",children:"Digital Signage · 3D Volumetric Radar · Live WebSocket"})]})]}),h.jsxs("div",{className:"bg-slate-900/80 border border-cyan-500/30 px-6 py-3 rounded-2xl text-right backdrop-blur-md",children:[h.jsx("span",{className:"text-xs font-bold text-cyan-400 uppercase tracking-widest block",children:"Toshkent Vaqti"}),h.jsx("span",{className:"text-3xl font-black font-mono text-white tracking-wider",children:s.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"})})]})]}),h.jsxs("div",{className:"my-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8",children:[h.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsxs("h2",{className:"text-base font-extrabold text-cyan-400 uppercase tracking-wider flex items-center gap-2",children:[h.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-400 animate-ping"}),"NOW SERVING"]}),h.jsx("span",{className:"text-xs text-slate-500 font-bold",children:"XONAGA MARHAMAT"})]}),h.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:f.length===0?h.jsx("div",{className:"col-span-2 p-12 glass-card text-center text-slate-500",children:"Hozirda chaqirilgan bemorlar yo'q"}):f.map(g=>{var v,x;return h.jsxs("div",{className:"glass-card p-6 border-emerald-500/60 shadow-2xl shadow-emerald-500/20 flex flex-col justify-between relative overflow-hidden flip-in",children:[h.jsx("div",{className:"absolute top-0 right-0 bg-emerald-500 text-slate-950 text-xs font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider",children:((v=g.current_patient)==null?void 0:v.status)==="called"?"Chaqirildi":"Qabulda"}),h.jsxs("div",{children:[h.jsx("span",{className:"text-xs text-slate-400 font-bold uppercase tracking-wider",children:"Chipta"}),h.jsx("div",{className:"text-5xl font-black font-mono text-emerald-400 tracking-tight mt-1",children:(x=g.current_patient)==null?void 0:x.ticket_number})]}),h.jsxs("div",{className:"mt-6 pt-5 border-t border-white/10 flex items-center justify-between",children:[h.jsxs("div",{children:[h.jsx("p",{className:"text-sm font-bold text-white",children:g.full_name}),h.jsx("span",{className:"text-xs text-slate-400",children:g.specialty})]}),h.jsx("div",{className:"bg-emerald-950/80 border border-emerald-600/40 text-emerald-300 font-mono font-extrabold text-lg px-4 py-2 rounded-xl",children:g.room_number})]})]},g.id)})},u)]}),h.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[h.jsx(d2,{}),h.jsxs("div",{className:"space-y-3",children:[h.jsx("h2",{className:"text-base font-extrabold text-slate-300 uppercase tracking-wider",children:"NAVBATDAGILAR"}),h.jsx("div",{className:"glass-card p-5 space-y-3",children:t.map(g=>h.jsxs("div",{className:"p-3 bg-slate-950/60 rounded-2xl border border-white/10 flex items-center justify-between",children:[h.jsxs("div",{children:[h.jsx("p",{className:"text-xs font-bold text-slate-200",children:g.specialty}),h.jsx("span",{className:"text-[11px] text-slate-400",children:g.room_number})]}),h.jsxs("span",{className:"text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-lg border border-amber-400/20",children:[g.waiting_count||0," kishi"]})]},g.id))})]})]})]}),h.jsxs("div",{className:"glass-card px-6 py-4 flex items-center justify-between text-xs text-slate-400",children:[h.jsxs("div",{className:"flex items-center gap-3",children:[h.jsxs("span",{className:"flex h-2.5 w-2.5 relative",children:[h.jsx("span",{className:"animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"}),h.jsx("span",{className:"relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"})]}),h.jsx("span",{className:"font-semibold text-slate-300",children:"MedQueue Tashkent — 3D Cyber Digital Signage"})]}),h.jsx("span",{className:"font-mono text-cyan-500/80 font-bold",children:"LIVE · RADAR · QR POLL"})]})]})},q0=({intensity:s=1})=>{const e=ve.useRef(null),t=ve.useRef({x:0,y:0,tx:0,ty:0}),r=ve.useRef(0);return ve.useEffect(()=>{const o=e.current;if(!o)return;const l=new mc;l.fog=new Zf(132631,.045);const u=new In(60,window.innerWidth/window.innerHeight,.1,120);u.position.set(0,4.2,10);const p=new yc({antialias:!0,alpha:!0,powerPreference:"high-performance"});p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.setSize(window.innerWidth,window.innerHeight),p.setClearColor(0,0),o.appendChild(p.domElement);const d=new $g(959977,.35*s);l.add(d);const f=new Df(2282478,1.4*s,40);f.position.set(0,8,4),l.add(f);const g=new Df(3462041,2.2*s,18);g.position.set(0,2,6),l.add(g);const v=new If(80,80,959977,988970);v.material.opacity=.35,v.material.transparent=!0,v.position.y=-.01,l.add(v);const x=new If(80,20,1357990,132631);x.material.opacity=.18,x.material.transparent=!0,x.position.y=.02,l.add(x);const M=new xs(80,20),E=new Vi({color:165063,transparent:!0,opacity:.08,side:mi}),C=new rn(M,E);C.rotation.x=-Math.PI/2.4,C.position.set(0,.5,-18),l.add(C);const y=900,S=new Float32Array(y*3),N=new Float32Array(y*3),L=new Float32Array(y*3);for(let j=0;j<y;j++){const te=j*3;L[te]=(Math.random()-.5)*50,L[te+1]=Math.random()*16+.5,L[te+2]=(Math.random()-.5)*40-5,S[te]=L[te],S[te+1]=L[te+1],S[te+2]=L[te+2],N[te]=0,N[te+1]=0,N[te+2]=0}const A=new pn;A.setAttribute("position",new si(S,3));const k=new gc({color:6809849,size:.06,transparent:!0,opacity:.75,depthWrite:!1,blending:ua,sizeAttenuation:!0}),U=new eh(A,k);l.add(U);const O=[];for(let j=0;j<3;j++){const te=new rh(1.6+j*.7,.015,8,64),de=new Vi({color:j===1?3462041:2282478,transparent:!0,opacity:.22-j*.04}),$=new rn(te,de);$.position.set(-6+j*6,3.5,-8),$.rotation.x=Math.PI/2.5,l.add($),O.push($)}const w=j=>{t.current.tx=j.clientX/window.innerWidth*2-1,t.current.ty=-(j.clientY/window.innerHeight)*2+1},I=()=>{u.aspect=window.innerWidth/window.innerHeight,u.updateProjectionMatrix(),p.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("pointermove",w),window.addEventListener("resize",I);const z=new xc,B=()=>{r.current=requestAnimationFrame(B);const j=z.getElapsedTime();t.current.x+=(t.current.tx-t.current.x)*.06,t.current.y+=(t.current.ty-t.current.y)*.06;const te=t.current.x,de=t.current.y;u.position.x=te*1.8,u.position.y=4.2+de*.6,u.lookAt(te*.5,2+de*.3,0),g.position.x=te*8,g.position.y=2+de*4,g.position.z=6,v.position.z=j*.35%1,x.position.z=j*.15%2;const $=A.attributes.position.array,Y=te*12,V=4+de*5,W=2;for(let re=0;re<y;re++){const D=re*3,T=Y-$[D],G=V-$[D+1],xe=W-$[D+2],Ee=Math.sqrt(T*T+G*G+xe*xe)+.001,Se=Math.min(.035/Ee,.08);N[D]+=T*Se*.015,N[D+1]+=G*Se*.015,N[D+2]+=xe*Se*.015,N[D]+=(L[D]-$[D])*.002,N[D+1]+=(L[D+1]-$[D+1])*.002,N[D+2]+=(L[D+2]-$[D+2])*.002,N[D]*=.94,N[D+1]*=.94,N[D+2]*=.94,$[D]+=N[D],$[D+1]+=N[D+1],$[D+2]+=N[D+2]}A.attributes.position.needsUpdate=!0,O.forEach((re,D)=>{re.rotation.z=j*(.2+D*.08),re.position.y=3.5+Math.sin(j*.8+D)*.25}),p.render(l,u)};return B(),()=>{cancelAnimationFrame(r.current),window.removeEventListener("pointermove",w),window.removeEventListener("resize",I),p.dispose(),A.dispose(),k.dispose(),M.dispose(),E.dispose(),o.contains(p.domElement)&&o.removeChild(p.domElement)}},[s]),h.jsx("div",{ref:e,className:"cyber-grid-bg","aria-hidden":"true"})},$0=()=>(ve.useEffect(()=>{const s=e=>{document.documentElement.style.setProperty("--spot-x",`${e.clientX}px`),document.documentElement.style.setProperty("--spot-y",`${e.clientY}px`);const t=e.clientX/window.innerWidth*100,r=e.clientY/window.innerHeight*100;document.documentElement.style.setProperty("--parallax-x",`${(t-50)/50}`),document.documentElement.style.setProperty("--parallax-y",`${(r-50)/50}`)};return window.addEventListener("pointermove",s,{passive:!0}),()=>window.removeEventListener("pointermove",s)},[]),h.jsx("div",{className:"cursor-spotlight-layer","aria-hidden":"true"}));function h2(){const{activeRole:s,currentUser:e}=ji(),[t,r]=ve.useState("queue"),[o,l]=ve.useState([{id:"n-init-1",title:"Xush kelibsiz!",message:"MedQueue Tashkent — 3D cyber navbat ekotizimiga xush kelibsiz.",sent_at:new Date().toISOString()}]);ve.useEffect(()=>{us.connect();const f=us.on("queue:update",v=>{window.dispatchEvent(new CustomEvent("medqueue:update",{detail:v}))}),g=us.on("patient:called",v=>{window.dispatchEvent(new CustomEvent("medqueue:patient_called",{detail:v})),l(x=>[{id:`n-${Date.now()}`,title:"Qabulga chaqirildi!",message:`${v.ticket_number} raqamli bemor ${v.room_number}-xonaga (${v.doctor_name}) chaqirildi.`,sent_at:new Date().toISOString()},...x]),((e==null?void 0:e.id)===v.patient_id||s==="PATIENT")&&(Vt.playCallChime(),Vt.speak(`${v.ticket_number} raqamli bemor, ${v.room_number}-xonaga marhamat!`))});return()=>{f(),g()}},[e,s]);const u=async()=>{if(confirm("Demo ma'lumotlarni dastlabki holatiga qaytarmoqchimisiz?"))try{await Ht.resetDemoData(),Vt.playSuccessChime(),window.dispatchEvent(new CustomEvent("medqueue:update",{detail:{type:"RESET"}})),alert("Demo ma'lumotlar muvaffaqiyatli tiklandi!")}catch(f){alert("Xatolik: "+f.message)}},p=s==="TV_DISPLAY",d=p||s==="SUPER_ADMIN"?"app-shell":"app-shell app-shell--light";return p?h.jsxs(h.Fragment,{children:[h.jsx(q0,{intensity:1.2}),h.jsx($0,{}),h.jsx(X0,{}),h.jsxs("div",{className:"app-shell min-h-screen",children:[h.jsx(Bm,{onResetData:u}),h.jsx(f2,{})]})]}):h.jsxs(h.Fragment,{children:[h.jsx(q0,{intensity:.85}),h.jsx($0,{}),h.jsx(X0,{}),h.jsxs("div",{className:`${d} flex flex-col`,children:[h.jsx(Bm,{onResetData:u}),h.jsx(xy,{notifications:o,activeTab:t,setActiveTab:r}),h.jsxs("main",{className:"flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8",children:[s==="PATIENT"&&h.jsxs("div",{className:"flip-in",children:[t==="queue"&&h.jsx(t2,{}),t==="prescriptions"&&h.jsx(n2,{}),t==="history"&&h.jsx(i2,{})]}),s==="DOCTOR"&&h.jsx("div",{className:"flip-in",children:h.jsx(s2,{})}),s==="CLINIC_ADMIN"&&h.jsx("div",{className:"flip-in",children:h.jsx(a2,{})}),s==="PHARMACIST"&&h.jsx("div",{className:"flip-in",children:h.jsx(l2,{})}),s==="SUPER_ADMIN"&&h.jsx("div",{className:"flip-in",children:h.jsx(c2,{})})]}),h.jsx("footer",{className:"mq-footer py-6 text-center text-xs",children:h.jsxs("div",{className:"max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2",children:[h.jsx("p",{children:"© 2026 MedQueue Tashkent — Abdulhamid · Hackathon"}),h.jsxs("div",{className:"flex items-center gap-4 opacity-70",children:[h.jsx("span",{children:"Three.js WebGL"}),h.jsx("span",{children:"•"}),h.jsx("span",{children:"GSAP Motion"}),h.jsx("span",{children:"•"}),h.jsx("span",{children:"Web Audio FX"})]})]})})]})]})}function p2(){return h.jsx(qv,{children:h.jsx(h2,{})})}jv.createRoot(document.getElementById("root")).render(h.jsx(hn.StrictMode,{children:h.jsx(p2,{})}));
