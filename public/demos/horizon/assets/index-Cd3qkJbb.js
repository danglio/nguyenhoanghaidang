(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();function p_(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var oh={exports:{}},ol={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sx;function Eb(){if(sx)return ol;sx=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var h in c)h!=="key"&&(f[h]=c[h])}else f=c;return c=f.ref,{$$typeof:o,type:r,key:d,ref:c!==void 0?c:null,props:f}}return ol.Fragment=t,ol.jsx=i,ol.jsxs=i,ol}var rx;function Tb(){return rx||(rx=1,oh.exports=Eb()),oh.exports}var v=Tb(),lh={exports:{}},ct={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ox;function Ab(){if(ox)return ct;ox=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),E=Symbol.iterator;function T(R){return R===null||typeof R!="object"?null:(R=E&&R[E]||R["@@iterator"],typeof R=="function"?R:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,b={};function U(R,k,fe){this.props=R,this.context=k,this.refs=b,this.updater=fe||L}U.prototype.isReactComponent={},U.prototype.setState=function(R,k){if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,R,k,"setState")},U.prototype.forceUpdate=function(R){this.updater.enqueueForceUpdate(this,R,"forceUpdate")};function G(){}G.prototype=U.prototype;function I(R,k,fe){this.props=R,this.context=k,this.refs=b,this.updater=fe||L}var F=I.prototype=new G;F.constructor=I,y(F,U.prototype),F.isPureReactComponent=!0;var z=Array.isArray;function M(){}var N={H:null,A:null,T:null,S:null},J=Object.prototype.hasOwnProperty;function j(R,k,fe){var oe=fe.ref;return{$$typeof:o,type:R,key:k,ref:oe!==void 0?oe:null,props:fe}}function Y(R,k){return j(R.type,k,R.props)}function te(R){return typeof R=="object"&&R!==null&&R.$$typeof===o}function he(R){var k={"=":"=0",":":"=2"};return"$"+R.replace(/[=:]/g,function(fe){return k[fe]})}var V=/\/+/g;function ne(R,k){return typeof R=="object"&&R!==null&&R.key!=null?he(""+R.key):k.toString(36)}function Z(R){switch(R.status){case"fulfilled":return R.value;case"rejected":throw R.reason;default:switch(typeof R.status=="string"?R.then(M,M):(R.status="pending",R.then(function(k){R.status==="pending"&&(R.status="fulfilled",R.value=k)},function(k){R.status==="pending"&&(R.status="rejected",R.reason=k)})),R.status){case"fulfilled":return R.value;case"rejected":throw R.reason}}throw R}function W(R,k,fe,oe,pe){var we=typeof R;(we==="undefined"||we==="boolean")&&(R=null);var ke=!1;if(R===null)ke=!0;else switch(we){case"bigint":case"string":case"number":ke=!0;break;case"object":switch(R.$$typeof){case o:case t:ke=!0;break;case _:return ke=R._init,W(ke(R._payload),k,fe,oe,pe)}}if(ke)return pe=pe(R),ke=oe===""?"."+ne(R,0):oe,z(pe)?(fe="",ke!=null&&(fe=ke.replace(V,"$&/")+"/"),W(pe,k,fe,"",function($e){return $e})):pe!=null&&(te(pe)&&(pe=Y(pe,fe+(pe.key==null||R&&R.key===pe.key?"":(""+pe.key).replace(V,"$&/")+"/")+ke)),k.push(pe)),1;ke=0;var ue=oe===""?".":oe+":";if(z(R))for(var Ae=0;Ae<R.length;Ae++)oe=R[Ae],we=ue+ne(oe,Ae),ke+=W(oe,k,fe,we,pe);else if(Ae=T(R),typeof Ae=="function")for(R=Ae.call(R),Ae=0;!(oe=R.next()).done;)oe=oe.value,we=ue+ne(oe,Ae++),ke+=W(oe,k,fe,we,pe);else if(we==="object"){if(typeof R.then=="function")return W(Z(R),k,fe,oe,pe);throw k=String(R),Error("Objects are not valid as a React child (found: "+(k==="[object Object]"?"object with keys {"+Object.keys(R).join(", ")+"}":k)+"). If you meant to render a collection of children, use an array instead.")}return ke}function ge(R,k,fe){if(R==null)return R;var oe=[],pe=0;return W(R,oe,"","",function(we){return k.call(fe,we,pe++)}),oe}function ae(R){if(R._status===-1){var k=R._result,fe=k();fe.then(function(oe){(R._status===0||R._status===-1)&&(R._status=1,R._result=oe,fe.status===void 0&&(fe.status="fulfilled",fe.value=oe))},function(oe){(R._status===0||R._status===-1)&&(R._status=2,R._result=oe,fe.status===void 0&&(fe.status="rejected",fe.reason=oe))}),R._status===-1&&(R._status=0,R._result=fe)}if(R._status===1)return R._result.default;throw R._result}var O=typeof reportError=="function"?reportError:function(R){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var k=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof R=="object"&&R!==null&&typeof R.message=="string"?String(R.message):String(R),error:R});if(!window.dispatchEvent(k))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",R);return}console.error(R)};function D(R){var k=N.T,fe={};fe.types=k!==null?k.types:null,N.T=fe;try{var oe=R(),pe=N.S;pe!==null&&pe(fe,oe),typeof oe=="object"&&oe!==null&&typeof oe.then=="function"&&oe.then(M,O)}catch(we){O(we)}finally{k!==null&&fe.types!==null&&(k.types=fe.types),N.T=k}}function ye(R){var k=N.T;if(k!==null){var fe=k.types;fe===null?k.types=[R]:fe.indexOf(R)===-1&&fe.push(R)}else D(ye.bind(null,R))}var Ce={map:ge,forEach:function(R,k,fe){ge(R,function(){k.apply(this,arguments)},fe)},count:function(R){var k=0;return ge(R,function(){k++}),k},toArray:function(R){return ge(R,function(k){return k})||[]},only:function(R){if(!te(R))throw Error("React.Children.only expected to receive a single React element child.");return R}};return ct.Activity=x,ct.Children=Ce,ct.Component=U,ct.Fragment=i,ct.Profiler=c,ct.PureComponent=I,ct.StrictMode=r,ct.Suspense=m,ct.ViewTransition=S,ct.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,ct.__COMPILER_RUNTIME={__proto__:null,c:function(R){return N.H.useMemoCache(R)}},ct.addTransitionType=ye,ct.cache=function(R){return function(){return R.apply(null,arguments)}},ct.cacheSignal=function(){return null},ct.cloneElement=function(R,k,fe){if(R==null)throw Error("The argument must be a React element, but you passed "+R+".");var oe=y({},R.props),pe=R.key;if(k!=null)for(we in k.key!==void 0&&(pe=""+k.key),k)!J.call(k,we)||we==="key"||we==="__self"||we==="__source"||we==="ref"&&k.ref===void 0||(oe[we]=k[we]);var we=arguments.length-2;if(we===1)oe.children=fe;else if(1<we){for(var ke=Array(we),ue=0;ue<we;ue++)ke[ue]=arguments[ue+2];oe.children=ke}return j(R.type,pe,oe)},ct.createContext=function(R){return R={$$typeof:d,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null},R.Provider=R,R.Consumer={$$typeof:f,_context:R},R},ct.createElement=function(R,k,fe){var oe,pe={},we=null;if(k!=null)for(oe in k.key!==void 0&&(we=""+k.key),k)J.call(k,oe)&&oe!=="key"&&oe!=="__self"&&oe!=="__source"&&(pe[oe]=k[oe]);var ke=arguments.length-2;if(ke===1)pe.children=fe;else if(1<ke){for(var ue=Array(ke),Ae=0;Ae<ke;Ae++)ue[Ae]=arguments[Ae+2];pe.children=ue}if(R&&R.defaultProps)for(oe in ke=R.defaultProps,ke)pe[oe]===void 0&&(pe[oe]=ke[oe]);return j(R,we,pe)},ct.createRef=function(){return{current:null}},ct.forwardRef=function(R){return{$$typeof:h,render:R}},ct.isValidElement=te,ct.lazy=function(R){return{$$typeof:_,_payload:{_status:-1,_result:R},_init:ae}},ct.memo=function(R,k){return{$$typeof:p,type:R,compare:k===void 0?null:k}},ct.startTransition=D,ct.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},ct.use=function(R){return N.H.use(R)},ct.useActionState=function(R,k,fe){return N.H.useActionState(R,k,fe)},ct.useCallback=function(R,k){return N.H.useCallback(R,k)},ct.useContext=function(R){return N.H.useContext(R)},ct.useDebugValue=function(){},ct.useDeferredValue=function(R,k){return N.H.useDeferredValue(R,k)},ct.useEffect=function(R,k){return N.H.useEffect(R,k)},ct.useEffectEvent=function(R){return N.H.useEffectEvent(R)},ct.useId=function(){return N.H.useId()},ct.useImperativeHandle=function(R,k,fe){return N.H.useImperativeHandle(R,k,fe)},ct.useInsertionEffect=function(R,k){return N.H.useInsertionEffect(R,k)},ct.useLayoutEffect=function(R,k){return N.H.useLayoutEffect(R,k)},ct.useMemo=function(R,k){return N.H.useMemo(R,k)},ct.useOptimistic=function(R,k){return N.H.useOptimistic(R,k)},ct.useReducer=function(R,k,fe){return N.H.useReducer(R,k,fe)},ct.useRef=function(R){return N.H.useRef(R)},ct.useState=function(R){return N.H.useState(R)},ct.useSyncExternalStore=function(R,k,fe){return N.H.useSyncExternalStore(R,k,fe)},ct.useTransition=function(){return N.H.useTransition()},ct.version="19.3.1",ct}var lx;function Ip(){return lx||(lx=1,lh.exports=Ab()),lh.exports}var St=Ip();const wb=p_(St);var ch={exports:{}},ll={},uh={exports:{}},fh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cx;function Cb(){return cx||(cx=1,(function(o){function t(Z,W){var ge=Z.length;Z.push(W);e:for(;0<ge;){var ae=ge-1>>>1,O=Z[ae];if(0<c(O,W))Z[ae]=W,Z[ge]=O,ge=ae;else break e}}function i(Z){return Z.length===0?null:Z[0]}function r(Z){if(Z.length===0)return null;var W=Z[0],ge=Z.pop();if(ge!==W){Z[0]=ge;e:for(var ae=0,O=Z.length,D=O>>>1;ae<D;){var ye=2*(ae+1)-1,Ce=Z[ye],R=ye+1,k=Z[R];if(0>c(Ce,ge))R<O&&0>c(k,Ce)?(Z[ae]=k,Z[R]=ge,ae=R):(Z[ae]=Ce,Z[ye]=ge,ae=ye);else if(R<O&&0>c(k,ge))Z[ae]=k,Z[R]=ge,ae=R;else break e}}return W}function c(Z,W){var ge=Z.sortIndex-W.sortIndex;return ge!==0?ge:Z.id-W.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],p=[],_=1,x=null,S=3,E=!1,T=!1,L=!1,y=!1,b=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,G=typeof setImmediate<"u"?setImmediate:null;function I(Z){for(var W=i(p);W!==null;){if(W.callback===null)r(p);else if(W.startTime<=Z)r(p),W.sortIndex=W.expirationTime,t(m,W);else break;W=i(p)}}function F(Z){if(L=!1,I(Z),!T)if(i(m)!==null)T=!0,z||(z=!0,te());else{var W=i(p);W!==null&&ne(F,W.startTime-Z)}}var z=!1,M=-1,N=5,J=-1;function j(){return y?!0:!(o.unstable_now()-J<N)}function Y(){if(y=!1,z){var Z=o.unstable_now();J=Z;var W=!0;try{e:{T=!1,L&&(L=!1,U(M),M=-1),E=!0;var ge=S;try{t:{for(I(Z),x=i(m);x!==null&&!(x.expirationTime>Z&&j());){var ae=x.callback;if(typeof ae=="function"){x.callback=null,S=x.priorityLevel;var O=ae(x.expirationTime<=Z);if(Z=o.unstable_now(),typeof O=="function"){x.callback=O,I(Z),W=!0;break t}x===i(m)&&r(m),I(Z)}else r(m);x=i(m)}if(x!==null)W=!0;else{var D=i(p);D!==null&&ne(F,D.startTime-Z),W=!1}}break e}finally{x=null,S=ge,E=!1}W=void 0}}finally{W?te():z=!1}}}var te;if(typeof G=="function")te=function(){G(Y)};else if(typeof MessageChannel<"u"){var he=new MessageChannel,V=he.port2;he.port1.onmessage=Y,te=function(){V.postMessage(null)}}else te=function(){b(Y,0)};function ne(Z,W){M=b(function(){Z(o.unstable_now())},W)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Z){Z.callback=null},o.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<Z?Math.floor(1e3/Z):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(Z){switch(S){case 1:case 2:case 3:var W=3;break;default:W=S}var ge=S;S=W;try{return Z()}finally{S=ge}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Z,W){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var ge=S;S=Z;try{return W()}finally{S=ge}},o.unstable_scheduleCallback=function(Z,W,ge){var ae=o.unstable_now();switch(typeof ge=="object"&&ge!==null?(ge=ge.delay,ge=typeof ge=="number"&&0<ge?ae+ge:ae):ge=ae,Z){case 1:var O=-1;break;case 2:O=250;break;case 5:O=1073741823;break;case 4:O=1e4;break;default:O=5e3}return O=ge+O,Z={id:_++,callback:W,priorityLevel:Z,startTime:ge,expirationTime:O,sortIndex:-1},ge>ae?(Z.sortIndex=ge,t(p,Z),i(m)===null&&Z===i(p)&&(L?(U(M),M=-1):L=!0,ne(F,ge-ae))):(Z.sortIndex=O,t(m,Z),T||E||(T=!0,z||(z=!0,te()))),Z},o.unstable_shouldYield=j,o.unstable_wrapCallback=function(Z){var W=S;return function(){var ge=S;S=W;try{return Z.apply(this,arguments)}finally{S=ge}}}})(fh)),fh}var ux;function Rb(){return ux||(ux=1,uh.exports=Cb()),uh.exports}var dh={exports:{}},Fn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fx;function Nb(){if(fx)return Fn;fx=1;var o=Ip();function t(_){var x="https://react.dev/errors/"+_;if(1<arguments.length){x+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)x+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+_+"; visit "+x+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,x,S){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:E==null?null:E===d?d:""+E,children:_,containerInfo:x,implementation:S}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,x){if(_==="font")return"";if(typeof x=="string")return x==="use-credentials"?x:""}return Fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Fn.browser=function(_){return{$$typeof:f,_reason:_}},Fn.createPortal=function(_,x){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(t(299));return h(_,x,null,S)},Fn.flushSync=function(_){var x=m.T,S=r.p;try{if(m.T=null,r.p=2,_)return _()}finally{m.T=x,r.p=S,r.d.f()}},Fn.preconnect=function(_,x){typeof _=="string"&&(x?(x=x.crossOrigin,x=typeof x=="string"?x==="use-credentials"?x:"":void 0):x=null,r.d.C(_,x))},Fn.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},Fn.preinit=function(_,x){if(typeof _=="string"&&x&&typeof x.as=="string"){var S=x.as,E=p(S,x.crossOrigin),T=typeof x.integrity=="string"?x.integrity:void 0,L=typeof x.fetchPriority=="string"?x.fetchPriority:void 0;S==="style"?r.d.S(_,typeof x.precedence=="string"?x.precedence:void 0,{crossOrigin:E,integrity:T,fetchPriority:L}):S==="script"&&r.d.X(_,{crossOrigin:E,integrity:T,fetchPriority:L,nonce:typeof x.nonce=="string"?x.nonce:void 0})}},Fn.preinitModule=function(_,x){if(typeof _=="string")if(typeof x=="object"&&x!==null){if(x.as==null||x.as==="script"){var S=p(x.as,x.crossOrigin);r.d.M(_,{crossOrigin:S,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}}else x==null&&r.d.M(_)},Fn.preload=function(_,x){if(typeof _=="string"&&typeof x=="object"&&x!==null&&typeof x.as=="string"){var S=x.as,E=p(S,x.crossOrigin);r.d.L(_,S,{crossOrigin:E,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,type:typeof x.type=="string"?x.type:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy=="string"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet=="string"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes=="string"?x.imageSizes:void 0,media:typeof x.media=="string"?x.media:void 0})}},Fn.preloadModule=function(_,x){if(typeof _=="string")if(x){var S=p(x.as,x.crossOrigin);r.d.m(_,{as:typeof x.as=="string"&&x.as!=="script"?x.as:void 0,crossOrigin:S,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}else r.d.m(_)},Fn.requestFormReset=function(_){r.d.r(_)},Fn.unstable_batchedUpdates=function(_,x){return _(x)},Fn.useFormState=function(_,x,S){return m.H.useFormState(_,x,S)},Fn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Fn.version="19.3.1",Fn}var dx;function Db(){if(dx)return dh.exports;dx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),dh.exports=Nb(),dh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hx;function Lb(){if(hx)return ll;hx=1;var o=Rb(),t=Ip(),i=Db();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(f(e)!==e)throw Error(r(188))}function p(e){var n=e.alternate;if(!n){if(n=f(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,s=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return m(l),e;if(u===s)return m(l),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=u;else{for(var g=!1,w=l.child;w;){if(w===a){g=!0,a=l,s=u;break}if(w===s){g=!0,s=l,a=u;break}w=w.sibling}if(!g){for(w=u.child;w;){if(w===a){g=!0,a=u,s=l;break}if(w===s){g=!0,s=u,a=l;break}w=w.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function x(e,n,a,s,l,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,s,l,u)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&x(e.child,n,a,s,l,u))return!0;e=e.sibling}return!1}function S(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function E(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=S(e);return a===null||L(n,e,a.child,{foundSelf:!1}),n}function L(e,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&L(e,n,a.child,s))return!0;a=a.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(r(559))}}var b=null,U=null;function G(e,n,a){return e===a?!0:e===n?(b=e,!0):!1}function I(e,n,a){return e===a?(U=e,!1):e===n?(U!==null&&(b=e),!0):!1}function F(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function z(e,n,a){for(var s=0,l=e;l;l=a(l))s++;l=0;for(var u=n;u;u=a(u))l++;for(;0<s-l;)e=a(e),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var M=Object.assign,N=Symbol.for("react.element"),J=Symbol.for("react.transitional.element"),j=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),te=Symbol.for("react.strict_mode"),he=Symbol.for("react.profiler"),V=Symbol.for("react.consumer"),ne=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),ge=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),O=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),ye=Symbol.for("react.legacy_hidden"),Ce=Symbol.for("react.memo_cache_sentinel"),R=Symbol.for("react.view_transition"),k=Symbol.for("react.recoverable"),fe=Symbol.iterator;function oe(e){return e===null||typeof e!="object"?null:(e=fe&&e[fe]||e["@@iterator"],typeof e=="function"?e:null)}var pe=Symbol.for("react.client.reference");function we(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===pe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Y:return"Fragment";case he:return"Profiler";case te:return"StrictMode";case W:return"Suspense";case ge:return"SuspenseList";case D:return"Activity";case R:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case j:return"Portal";case ne:return e.displayName||"Context";case V:return(e._context.displayName||"Context")+".Consumer";case Z:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ae:return n=e.displayName||null,n!==null?n:we(e.type)||"Memo";case O:n=e._payload,e=e._init;try{return we(e(n))}catch{}}return null}var ke=Array.isArray,ue=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ae=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$e={pending:!1,data:null,method:null,action:null},je=[],yt=-1;function gt(e){return{current:e}}function dt(e){0>yt||(e.current=je[yt],je[yt]=null,yt--)}function tt(e,n){yt++,je[yt]=e.current,e.current=n}var Xt=gt(null),Lt=gt(null),an=gt(null),Sn=gt(null);function yn(e,n){switch(tt(an,n),tt(Lt,e),tt(Xt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?pv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=pv(n),e=mv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}dt(Xt),tt(Xt,e)}function K(){dt(Xt),dt(Lt),dt(an)}function An(e){var n=e.memoizedState;n!==null&&(Gr._currentValue=n.memoizedState,tt(Sn,e)),n=Xt.current;var a=mv(n,e.type);n!==a&&(tt(Lt,e),tt(Xt,a))}function zt(e){Lt.current===e&&(dt(Xt),dt(Lt)),Sn.current===e&&(dt(Sn),Gr._currentValue=$e)}var kt,Fe;function Ft(e){if(kt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);kt=n&&n[1]||"",Fe=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+kt+e+Fe}var nt=!1;function st(e,n){if(!e||nt)return"";nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var Ee=function(){throw Error()};if(Object.defineProperty(Ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Ee,[])}catch(Ve){var Q=Ve}Reflect.construct(e,[],Ee)}else{try{Ee.call()}catch(Ve){Q=Ve}Ee=!1;try{var ce=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Ee=!0,new e}finally{Ee&&(ce!==void 0?Object.defineProperty(e.prototype,"props",ce):delete e.prototype.props)}}}else{try{throw Error()}catch(Ve){Q=Ve}(Ee=e())&&typeof Ee.catch=="function"&&Ee.catch(function(){})}}catch(Ve){if(Ve&&Q&&typeof Ve.stack=="string")return[Ve.stack,Q.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),g=u[0],w=u[1];if(g&&w){var B=g.split(`
`),ee=w.split(`
`);for(l=s=0;s<B.length&&!B[s].includes("DetermineComponentFrameRoot");)s++;for(;l<ee.length&&!ee[l].includes("DetermineComponentFrameRoot");)l++;if(s===B.length||l===ee.length)for(s=B.length-1,l=ee.length-1;1<=s&&0<=l&&B[s]!==ee[l];)l--;for(;1<=s&&0<=l;s--,l--)if(B[s]!==ee[l]){if(s!==1||l!==1)do if(s--,l--,0>l||B[s]!==ee[l]){var de=`
`+B[s].replace(" at new "," at ");return e.displayName&&de.includes("<anonymous>")&&(de=de.replace("<anonymous>",e.displayName)),de}while(1<=s&&0<=l);break}}}finally{nt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ft(a):""}function P(e,n){switch(e.tag){case 26:case 27:case 5:return Ft(e.type);case 16:return Ft("Lazy");case 13:return e.child!==n&&n!==null?Ft("Suspense Fallback"):Ft("Suspense");case 19:return Ft("SuspenseList");case 0:case 15:return st(e.type,!1);case 11:return st(e.type.render,!1);case 1:return st(e.type,!0);case 31:return Ft("Activity");case 30:return Ft("ViewTransition");default:return""}}function A(e){try{var n="",a=null;do n+=P(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var se=Object.prototype.hasOwnProperty,Ne=o.unstable_scheduleCallback,Te=o.unstable_cancelCallback,Oe=o.unstable_shouldYield,Be=o.unstable_requestPaint,xe=o.unstable_now,Me=o.unstable_getCurrentPriorityLevel,Pe=o.unstable_ImmediatePriority,H=o.unstable_UserBlockingPriority,Se=o.unstable_NormalPriority,_e=o.unstable_LowPriority,Ie=o.unstable_IdlePriority,De=o.log,ze=o.unstable_setDisableYieldValue,et=null,at=null;function Re(e){if(typeof De=="function"&&ze(e),at&&typeof at.setStrictMode=="function")try{at.setStrictMode(et,e)}catch{}}var Ye=Math.clz32?Math.clz32:Bt,ht=Math.log,Xe=Math.LN2;function Bt(e){return e>>>=0,e===0?32:31-(ht(e)/Xe|0)|0}var sn=256,si=262144,Ms=4194304;function Ui(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function er(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var l=0,u=e.suspendedLanes,g=e.pingedLanes;e=e.warmLanes;var w=s&134217727;return w!==0?(s=w&~u,s!==0?l=Ui(s):(g&=w,g!==0?l=Ui(g):a||(a=w&~e,a!==0&&(l=Ui(a))))):(w=s&~u,w!==0?l=Ui(w):g!==0?l=Ui(g):a||(a=s&~e,a!==0&&(l=Ui(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function Pa(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function po(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var s=31-Ye(a),l=1<<s;n|=e[s],a&=~l}return n}function fa(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tr(){var e=Ms;return Ms<<=1,(Ms&62914560)===0&&(Ms=4194304),e}function nr(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Ia(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ir(e,n,a,s,l,u){var g=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var w=e.entanglements,B=e.expirationTimes,ee=e.hiddenUpdates;for(a=g&~a;0<a;){var de=31-Ye(a),Ee=1<<de;w[de]=0,B[de]=-1;var Q=ee[de];if(Q!==null)for(ee[de]=null,de=0;de<Q.length;de++){var ce=Q[de];ce!==null&&(ce.lane&=-536870913)}a&=~Ee}s!==0&&mo(e,s,0),u!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=u&~(g&~n))}function mo(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-Ye(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function go(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-Ye(a),l=1<<s;l&n|e[s]&n&&(e[s]|=n),a&=~l}}function za(e,n){var a=n&-n;return a=(a&42)!==0?1:vo(a),(a&(e.suspendedLanes|n))!==0?0:a}function vo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ar(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function xo(){var e=Ae.p;return e!==0?e:(e=window.event,e===void 0?32:Jv(e.type))}function Cl(e,n){var a=Ae.p;try{return Ae.p=e,n()}finally{Ae.p=a}}var Oi=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Oi,Ln="__reactProps$"+Oi,C="__reactContainer$"+Oi,X="__reactEvents$"+Oi,me="__reactListeners$"+Oi,re="__reactHandles$"+Oi,le="__reactResources$"+Oi,Le="__reactMarker$"+Oi,We="__reactLoad$"+Oi;function Ue(e){delete e[Mn],delete e[Ln],delete e[me],delete e[re]}function Ge(e){var n;if(n=e[Mn])return n;for(var a=e.parentNode;a;){if(n=a[C]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Lv(e);e!==null;){if(a=e[Mn])return a;e=Lv(e)}return n}e=a,a=e.parentNode}return null}function Ke(e){if(e=e[Mn]||e[C]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function rt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function pt(e){var n=e[le];return n||(n=e[le]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function He(e){e[Le]=!0}function Mt(e){e[We]=void 0}var rn=new Set,qt={};function Ut(e,n){on(e,n),on(e+"Capture",n)}function on(e,n){for(qt[e]=n,e=0;e<n.length;e++)rn.add(n[e])}var Qe=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wn={},Pt={};function da(e){return se.call(Pt,e)?!0:se.call(wn,e)?!1:Qe.test(e)?Pt[e]=!0:(wn[e]=!0,!1)}var lt=!1;function bs(){var e=lt;return lt=!1,e}function ri(e,n,a){if(da(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function vi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function mt(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,s)}}function Ht(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Qn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function tn(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function fn(e){if(!e._valueTracker){var n=Qn(e)?"checked":"value";e._valueTracker=tn(e,n,""+e[n])}}function xi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=Qn(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}var Rl=/[\n"\\]/g;function _i(e){return e.replace(Rl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function zu(e,n,a,s,l,u,g,w){e.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?e.type=g:e.removeAttribute("type"),n!=null?g==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Ht(n)):e.value!==""+Ht(n)&&(e.value=""+Ht(n)):g!=="submit"&&g!=="reset"||e.removeAttribute("value"),n!=null?g==="number"&&e.value==n?Fu(e,Ht(e.value)):Fu(e,Ht(n)):a!=null?Fu(e,Ht(a)):s!=null&&e.removeAttribute("value"),l==null&&u!=null&&(e.defaultChecked=!!u),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+Ht(w):e.removeAttribute("name")}function im(e,n,a,s,l,u,g,w){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){fn(e);return}a=a!=null?""+Ht(a):"",n=n!=null?""+Ht(n):a,w||n===e.value||(e.value=n),e.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=w?e.checked:!!s,e.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(e.name=g),fn(e)}function Fu(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function sr(e,n,a,s){if(e=e.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=n.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&s&&(e[a].defaultSelected=!0)}else{for(a=""+Ht(a),n=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,s&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function am(e,n,a){if(n!=null&&(n=""+Ht(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Ht(a):""}function sm(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(ke(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=Ht(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),fn(e)}function rr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var qS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rm(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||qS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function om(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="",lt=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(rm(e,l,s),lt=!0)}else for(var u in n)n.hasOwnProperty(u)&&rm(e,u,n[u])}function Bu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var WS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),YS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nl(e){return YS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function qi(){}var Hu=null;function Gu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var or=null,lr=null;function lm(e){var n=Ke(e);if(n&&(e=n.stateNode)){var a=e[Ln]||null;e:switch(e=n.stateNode,n.type){case"input":if(zu(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_i(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var l=s[Ln]||null;if(!l)throw Error(r(90));zu(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&xi(s)}break e;case"textarea":am(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&sr(e,!!a.multiple,n,!1)}}}var Vu=!1;function cm(e,n,a){if(Vu)return e(n,a);Vu=!0;try{var s=e(n);return s}finally{if(Vu=!1,(or!==null||lr!==null)&&(Nc(),or&&(n=or,e=lr,lr=or=null,lm(n),e)))for(n=0;n<e.length;n++)lm(e[n])}}function _o(e,n){var a=e.stateNode;if(a===null)return null;var s=a[Ln]||null;if(s===null)return null;a=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ku=!1;if(ha)try{var So={};Object.defineProperty(So,"passive",{get:function(){ku=!0}}),window.addEventListener("test",So,So),window.removeEventListener("test",So,So)}catch{ku=!1}var Fa=null,ju=null,Dl=null;function um(){if(Dl)return Dl;var e,n=ju,a=n.length,s,l="value"in Fa?Fa.value:Fa.textContent,u=l.length;for(e=0;e<a&&n[e]===l[e];e++);var g=a-e;for(s=1;s<=g&&n[a-s]===l[u-s];s++);return Dl=l.slice(e,1<s?1-s:void 0)}function Ll(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ul(){return!0}function fm(){return!1}function jn(e){function n(a,s,l,u,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(a=e[w],this[w]=a?a(u):u[w]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ul:fm,this.isPropagationStopped=fm,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ul)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ul)},persist:function(){},isPersistent:Ul}),n}var Ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ol=jn(Ba),yo=M({},Ba,{view:0,detail:0}),ZS=jn(yo),Xu,qu,Mo,Pl=M({},yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Mo&&(Mo&&e.type==="mousemove"?(Xu=e.screenX-Mo.screenX,qu=e.screenY-Mo.screenY):qu=Xu=0,Mo=e),Xu)},movementY:function(e){return"movementY"in e?e.movementY:qu}}),dm=jn(Pl),KS=M({},Pl,{dataTransfer:0}),QS=jn(KS),JS=M({},yo,{relatedTarget:0}),Wu=jn(JS),$S=M({},Ba,{animationName:0,elapsedTime:0,pseudoElement:0}),ey=jn($S),ty=M({},Ba,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ny=jn(ty),iy=M({},Ba,{data:0}),hm=jn(iy),ay={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ry={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function oy(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=ry[e])?!!n[e]:!1}function Yu(){return oy}var ly=M({},yo,{key:function(e){if(e.key){var n=ay[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ll(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?sy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yu,charCode:function(e){return e.type==="keypress"?Ll(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ll(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cy=jn(ly),uy=M({},Pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pm=jn(uy),fy=M({},Ba,{submitter:0}),dy=jn(fy),hy=M({},yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yu}),py=jn(hy),my=M({},Ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),gy=jn(my),vy=M({},Pl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),xy=jn(vy),_y=M({},Ba,{newState:0,oldState:0,source:0}),Sy=jn(_y),yy=[9,13,27,32],Zu=ha&&"CompositionEvent"in window,bo=null;ha&&"documentMode"in document&&(bo=document.documentMode);var My=ha&&"TextEvent"in window&&!bo,mm=ha&&(!Zu||bo&&8<bo&&11>=bo),gm=" ",vm=!1;function xm(e,n){switch(e){case"keyup":return yy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _m(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var cr=!1;function by(e,n){switch(e){case"compositionend":return _m(n);case"keypress":return n.which!==32?null:(vm=!0,gm);case"textInput":return e=n.data,e===gm&&vm?null:e;default:return null}}function Ey(e,n){if(cr)return e==="compositionend"||!Zu&&xm(e,n)?(e=um(),Dl=ju=Fa=null,cr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return mm&&n.locale!=="ko"?null:n.data;default:return null}}var Ty={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Ty[e.type]:n==="textarea"}function ym(e,n,a,s){or?lr?lr.push(s):lr=[s]:or=s,n=Ic(n,"onChange"),0<n.length&&(a=new Ol("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var Eo=null,To=null;function Ay(e){lv(e,0)}function Il(e){var n=rt(e);if(xi(n))return e}function Mm(e,n){if(e==="change")return n}var bm=!1;if(ha){var Ku;if(ha){var Qu="oninput"in document;if(!Qu){var Em=document.createElement("div");Em.setAttribute("oninput","return;"),Qu=typeof Em.oninput=="function"}Ku=Qu}else Ku=!1;bm=Ku&&(!document.documentMode||9<document.documentMode)}function Tm(){Eo&&(Eo.detachEvent("onpropertychange",Am),To=Eo=null)}function Am(e){if(e.propertyName==="value"&&Il(To)){var n=[];ym(n,To,e,Gu(e)),cm(Ay,n)}}function wy(e,n,a){e==="focusin"?(Tm(),Eo=n,To=a,Eo.attachEvent("onpropertychange",Am)):e==="focusout"&&Tm()}function Cy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Il(To)}function Ry(e,n){if(e==="click")return Il(n)}function Ny(e,n){if(e==="input"||e==="change")return Il(n)}function Dy(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var oi=typeof Object.is=="function"?Object.is:Dy;function Ao(e,n){if(oi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!se.call(n,l)||!oi(e[l],n[l]))return!1}return!0}function Ju(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function wm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cm(e,n){var a=wm(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=wm(a)}}function Rm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Rm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Nm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Ju(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Ju(e.document)}return n}function $u(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Ly=ha&&"documentMode"in document&&11>=document.documentMode,ur=null,ef=null,wo=null,tf=!1;function Dm(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;tf||ur==null||ur!==Ju(s)||(s=ur,"selectionStart"in s&&$u(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),wo&&Ao(wo,s)||(wo=s,s=Ic(ef,"onSelect"),0<s.length&&(n=new Ol("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=ur)))}function Es(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var fr={animationend:Es("Animation","AnimationEnd"),animationiteration:Es("Animation","AnimationIteration"),animationstart:Es("Animation","AnimationStart"),transitionrun:Es("Transition","TransitionRun"),transitionstart:Es("Transition","TransitionStart"),transitioncancel:Es("Transition","TransitionCancel"),transitionend:Es("Transition","TransitionEnd")},nf={},Lm={};ha&&(Lm=document.createElement("div").style,"AnimationEvent"in window||(delete fr.animationend.animation,delete fr.animationiteration.animation,delete fr.animationstart.animation),"TransitionEvent"in window||delete fr.transitionend.transition);function Ts(e){if(nf[e])return nf[e];if(!fr[e])return e;var n=fr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Lm)return nf[e]=n[a];return e}var Um=Ts("animationend"),Om=Ts("animationiteration"),Pm=Ts("animationstart"),Uy=Ts("transitionrun"),Oy=Ts("transitionstart"),Py=Ts("transitioncancel"),Im=Ts("transitionend"),zm=new Map,af="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");af.push("scrollEnd");function Pi(e,n){zm.set(e,n),Ut(n,[e])}var Iy=0;function pa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Bi.identifierPrefix;var a=Iy++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function Fm(e){if(e==null||typeof e=="string")return e;var n=null,a=Dr;if(a!==null)for(var s=0;s<a.length;s++){var l=e[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??e.default}function ma(e,n){return e=Fm(e),n=Fm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var zl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Si=[],dr=0,sf=0;function Fl(){for(var e=dr,n=sf=dr=0;n<e;){var a=Si[n];Si[n++]=null;var s=Si[n];Si[n++]=null;var l=Si[n];Si[n++]=null;var u=Si[n];if(Si[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}u!==0&&Bm(a,l,u)}}function Bl(e,n,a,s){Si[dr++]=e,Si[dr++]=n,Si[dr++]=a,Si[dr++]=s,sf|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function rf(e,n,a,s){return Bl(e,n,a,s),Hl(e)}function As(e,n){return Bl(e,null,null,n),Hl(e)}function Bm(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var l=!1,u=e.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(l=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,l&&n!==null&&(l=31-Ye(a),e=u.hiddenUpdates,s=e[l],s===null?e[l]=[n]:s.push(n),n.lane=a|536870912),u):null}function Hl(e){if(50<Zo)throw Zo=0,Rc=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var hr={};function zy(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,n,a,s){return new zy(e,n,a,s)}function of(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ga(e,n){var a=e.alternate;return a===null?(a=Jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Hm(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Gl(e,n,a,s,l,u){var g=0;if(s=e,typeof s=="function")of(s)&&(g=1);else if(typeof s=="string")g=fb(e,a,Xt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(s){case D:return e=Jn(31,a,n,l),e.elementType=D,e.lanes=u,e;case Y:return ws(a.children,l,u,n);case te:g=8,l|=24;break;case he:return e=Jn(12,a,n,l|2),e.elementType=he,e.lanes=u,e;case W:return e=Jn(13,a,n,l),e.elementType=W,e.lanes=u,e;case ge:return e=Jn(19,a,n,l),e.elementType=ge,e.lanes=u,e;case ye:case R:return e=l|32,e=Jn(30,a,n,e),e.elementType=R,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ne:g=10;break e;case V:g=9;break e;case Z:g=11;break e;case ae:g=14;break e;case O:g=16,s=null;break e}g=29,a=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=Jn(g,a,n,l),n.elementType=e,n.type=s,n.lanes=u,n}function ws(e,n,a,s){return e=Jn(7,e,s,n),e.lanes=a,e}function lf(e,n,a){return e=Jn(6,e,null,n),e.lanes=a,e}function Gm(e){var n=Jn(18,null,null,0);return n.stateNode=e,n}function cf(e,n,a){return n=Jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Vm=new WeakMap;function yi(e,n){if(typeof e=="object"&&e!==null){var a=Vm.get(e);return a!==void 0?a:(n={value:e,source:n,stack:A(n)},Vm.set(e,n),n)}return{value:e,source:n,stack:A(n)}}var pr=[],mr=0,Vl=null,Co=0,Mi=[],bi=0,Ha=null,Wi=1,Yi="";function va(e,n){pr[mr++]=Co,pr[mr++]=Vl,Vl=e,Co=n}function km(e,n,a){Mi[bi++]=Wi,Mi[bi++]=Yi,Mi[bi++]=Ha,Ha=e;var s=Wi;e=Yi;var l=32-Ye(s)-1;s&=~(1<<l),a+=1;var u=32-Ye(n)+l;if(30<u){var g=l-l%5;u=(s&(1<<g)-1).toString(32),s>>=g,l-=g,Wi=1<<32-Ye(n)+l|a<<l|s,Yi=u+e}else Wi=1<<u|a<<l|s,Yi=e}function kl(e){e.return!==null&&(va(e,1),km(e,1,0))}function uf(e){for(;e===Vl;)Vl=pr[--mr],pr[mr]=null,Co=pr[--mr],pr[mr]=null;for(;e===Ha;)Ha=Mi[--bi],Mi[bi]=null,Yi=Mi[--bi],Mi[bi]=null,Wi=Mi[--bi],Mi[bi]=null}function jm(e,n){Mi[bi++]=Wi,Mi[bi++]=Yi,Mi[bi++]=Ha,Wi=n.id,Yi=n.overflow,Ha=e}var Cn=null,$t=null,bt=!1,Ga=null,Ei=!1,ff=Error(r(519));function Va(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ro(yi(n,e)),ff}function Xm(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[Mn]=e,n[Ln]=s,a){case"dialog":Tt("cancel",n),Tt("close",n);break;case"iframe":case"object":case"embed":Tt("load",n);break;case"video":case"audio":for(a=0;a<Qo.length;a++)Tt(Qo[a],n);break;case"source":Tt("error",n);break;case"img":case"image":case"link":Tt("error",n),Tt("load",n);break;case"details":Tt("toggle",n);break;case"input":Tt("invalid",n),im(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Tt("invalid",n);break;case"textarea":Tt("invalid",n),sm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||dv(n.textContent,a)?(s.popover!=null&&(Tt("beforetoggle",n),Tt("toggle",n)),s.onScroll!=null&&Tt("scroll",n),s.onScrollEnd!=null&&Tt("scrollend",n),s.onClick!=null&&(n.onclick=qi),n=!0):n=!1,n||Va(e,!0)}function jl(e){for(Cn=e.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:Cn=Cn.return}}function gr(e){if(e!==Cn)return!1;if(!bt)return jl(e),bt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Gd(e.type,e.memoizedProps)),a=!a),a&&$t&&Va(e),jl(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));$t=Dv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));$t=Dv(e)}else n===27?(n=$t,as(e.type)?(e=Kd,Kd=null,$t=e):$t=n):$t=Cn?Ai(e.stateNode.nextSibling):null;return!0}function Cs(){$t=Cn=null,bt=!1}function df(){var e=Ga;return e!==null&&(ti===null?ti=e:ti.push.apply(ti,e),Ga=null),e}function Ro(e){Ga===null?Ga=[e]:Ga.push(e)}var hf=gt(null),Rs=null,xa=null;function ka(e,n,a){tt(hf,n._currentValue),n._currentValue=a}function _a(e){e._currentValue=hf.current,dt(hf)}function Xl(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function pf(e,n,a,s){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var u=l.dependencies;if(u!==null){var g=l.child;u=u.firstContext;e:for(;u!==null;){var w=u;u=l;for(var B=0;B<n.length;B++)if(w.context===n[B]){u.lanes|=a,w=u.alternate,w!==null&&(w.lanes|=a),Xl(u.return,a,e),s||(g=null);break e}u=w.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),Xl(g,a,e),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),Xl(l.return,a,e),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===e){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Ns(e,n,a,s){e=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var w=l.type;oi(l.pendingProps.value,g.value)||(e!==null?e.push(w):e=[w])}}else if(l===Sn.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Gr):e=[Gr])}l=l.return}return e!==null&&pf(n,e,a,s),n.flags|=262144,e!==null}function ql(e){for(e=e.firstContext;e!==null;){if(!oi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ds(e){Rs=e,xa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Un(e){return qm(Rs,e)}function Wl(e,n){return Rs===null&&Ds(e),qm(e,n)}function qm(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},xa===null){if(e===null)throw Error(r(308));xa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else xa=xa.next=n;return a}var Fy=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},By=o.unstable_scheduleCallback,Hy=o.unstable_NormalPriority,mn={$$typeof:ne,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function mf(){return{controller:new Fy,data:new Map,refCount:0}}function No(e){e.refCount--,e.refCount===0&&By(Hy,function(){e.controller.abort()})}function Wm(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var s=n[e];a.indexOf(s)===-1&&a.push(s)}}}var Do=null;function Gy(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Lo=null,gf=0,Ls=0,vr=null;function Vy(e,n){if(Lo===null){var a=Lo=[];gf=0,Ls=Ld(),vr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return gf++,n.then(Ym,Ym),n}function Ym(){if(--gf===0&&(Do=null,Lo!==null)){vr!==null&&(vr.status="fulfilled");var e=Lo;Lo=null,Ls=0,vr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function ky(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var Zm=ue.S;ue.S=function(e,n){if(G0=xe(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Vy(e,n),Do!==null)for(var a=Pr;a!==null;)Wm(a,Do),a=a.next;if(a=e.types,a!==null){for(var s=Pr;s!==null;)Wm(s,a),s=s.next;if(Ls!==0){s=Do,s===null&&(s=Do=[]);for(var l=0;l<a.length;l++){var u=a[l];s.indexOf(u)===-1&&s.push(u)}}}Zm!==null&&Zm(e,n)};var Us=gt(null);function vf(){var e=Us.current;return e!==null?e:Jt.pooledCache}function Yl(e,n){n===null?tt(Us,Us.current):tt(Us,n.pool)}function Km(){var e=vf();return e===null?null:{parent:mn._currentValue,pool:e}}var xr=Error(r(460)),xf=Error(r(474)),Zl=Error(r(542)),Kl={then:function(){}};function Qm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Jm(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(qi,qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,eg(e),e===void 0&&!("reason"in n)?Error(r(600)):e;default:if(typeof n.status=="string")n.then(qi,qi);else{if(e=Jt,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,eg(e),e}throw Ps=n,xr}}function Os(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ps=a,xr):a}}var Ps=null;function $m(){if(Ps===null)throw Error(r(459));var e=Ps;return Ps=null,e}function eg(e){if(e===xr||e===Zl)throw Error(r(483))}var _r=null,Uo=0;function Ql(e){var n=Uo;return Uo+=1,_r===null&&(_r=[]),Jm(_r,e,n)}function ja(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Jl(e,n){throw n.$$typeof===N?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function tg(e){function n($,q){if(e){var ie=$.deletions;ie===null?($.deletions=[q],$.flags|=16):ie.push(q)}}function a($,q){if(!e)return null;for(;q!==null;)n($,q),q=q.sibling;return null}function s($){for(var q=new Map;$!==null;)$.key===null?q.set($.index,$):q.set($.key,$),$=$.sibling;return q}function l($,q){return $=ga($,q),$.index=0,$.sibling=null,$}function u($,q,ie){return $.index=ie,e?(ie=$.alternate,ie!==null?(ie=ie.index,ie<q?($.flags|=2,q):ie):($.flags|=134217730,q)):($.flags|=1048576,q)}function g($){return e&&$.alternate===null&&($.flags|=134217730),$}function w($,q,ie,be){return q===null||q.tag!==6?(q=lf(ie,$.mode,be),q.return=$,q):(q=l(q,ie),q.return=$,q)}function B($,q,ie,be){var Ze=ie.type;return Ze===Y?($=de($,q,ie.props.children,be,ie.key),ja($,ie),$):q!==null&&(q.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===O&&Os(Ze)===q.type)?(q=l(q,ie.props),ja(q,ie),q.return=$,q):(q=Gl(ie.type,ie.key,ie.props,null,$.mode,be),ja(q,ie),q.return=$,q)}function ee($,q,ie,be){return q===null||q.tag!==4||q.stateNode.containerInfo!==ie.containerInfo||q.stateNode.implementation!==ie.implementation?(q=cf(ie,$.mode,be),q.return=$,q):(q=l(q,ie.children||[]),q.return=$,q)}function de($,q,ie,be,Ze){return q===null||q.tag!==7?(q=ws(ie,$.mode,be,Ze),q.return=$,q):(q=l(q,ie),q.return=$,q)}function Ee($,q,ie){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return q=lf(""+q,$.mode,ie),q.return=$,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case J:return ie=Gl(q.type,q.key,q.props,null,$.mode,ie),ja(ie,q),ie.return=$,ie;case j:return q=cf(q,$.mode,ie),q.return=$,q;case O:return q=Os(q),Ee($,q,ie)}if(ke(q)||oe(q))return q=ws(q,$.mode,ie,null),q.return=$,q;if(typeof q.then=="function")return Ee($,Ql(q),ie);if(q.$$typeof===ne)return Ee($,Wl($,q),ie);Jl($,q)}return null}function Q($,q,ie,be){var Ze=q!==null?q.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return Ze!==null?null:w($,q,""+ie,be);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case J:return ie.key===Ze?B($,q,ie,be):null;case j:return ie.key===Ze?ee($,q,ie,be):null;case O:return ie=Os(ie),Q($,q,ie,be)}if(ke(ie)||oe(ie))return Ze!==null?null:de($,q,ie,be,null);if(typeof ie.then=="function")return Q($,q,Ql(ie),be);if(ie.$$typeof===ne)return Q($,q,Wl($,ie),be);Jl($,ie)}return null}function ce($,q,ie,be,Ze){if(typeof be=="string"&&be!==""||typeof be=="number"||typeof be=="bigint")return $=$.get(ie)||null,w(q,$,""+be,Ze);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case J:return $=$.get(be.key===null?ie:be.key)||null,B(q,$,be,Ze);case j:return $=$.get(be.key===null?ie:be.key)||null,ee(q,$,be,Ze);case O:return be=Os(be),ce($,q,ie,be,Ze)}if(ke(be)||oe(be))return $=$.get(ie)||null,de(q,$,be,Ze,null);if(typeof be.then=="function")return ce($,q,ie,Ql(be),Ze);if(be.$$typeof===ne)return ce($,q,ie,Wl(q,be),Ze);Jl(q,be)}return null}function Ve($,q,ie,be){for(var Ze=null,Ct=null,it=q,ot=q=0,xn=null;it!==null&&ot<ie.length;ot++){it.index>ot?(xn=it,it=null):xn=it.sibling;var It=Q($,it,ie[ot],be);if(It===null){it===null&&(it=xn);break}e&&it&&It.alternate===null&&n($,it),q=u(It,q,ot),Ct===null?Ze=It:Ct.sibling=It,Ct=It,it=xn}if(ot===ie.length)return a($,it),bt&&va($,ot),Ze;if(it===null){for(;ot<ie.length;ot++)it=Ee($,ie[ot],be),it!==null&&(q=u(it,q,ot),Ct===null?Ze=it:Ct.sibling=it,Ct=it);return bt&&va($,ot),Ze}for(it=s(it);ot<ie.length;ot++)xn=ce(it,$,ot,ie[ot],be),xn!==null&&(e&&(It=xn.alternate,It!==null&&it.delete(It.key===null?ot:It.key)),q=u(xn,q,ot),Ct===null?Ze=xn:Ct.sibling=xn,Ct=xn);return e&&it.forEach(function(cs){return n($,cs)}),bt&&va($,ot),Ze}function Je($,q,ie,be){if(ie==null)throw Error(r(151));for(var Ze=null,Ct=null,it=q,ot=q=0,xn=null,It=ie.next();it!==null&&!It.done;ot++,It=ie.next()){it.index>ot?(xn=it,it=null):xn=it.sibling;var cs=Q($,it,It.value,be);if(cs===null){it===null&&(it=xn);break}e&&it&&cs.alternate===null&&n($,it),q=u(cs,q,ot),Ct===null?Ze=cs:Ct.sibling=cs,Ct=cs,it=xn}if(It.done)return a($,it),bt&&va($,ot),Ze;if(it===null){for(;!It.done;ot++,It=ie.next())It=Ee($,It.value,be),It!==null&&(q=u(It,q,ot),Ct===null?Ze=It:Ct.sibling=It,Ct=It);return bt&&va($,ot),Ze}for(it=s(it);!It.done;ot++,It=ie.next())It=ce(it,$,ot,It.value,be),It!==null&&(e&&(xn=It.alternate,xn!==null&&it.delete(xn.key===null?ot:xn.key)),q=u(It,q,ot),Ct===null?Ze=It:Ct.sibling=It,Ct=It);return e&&it.forEach(function(bb){return n($,bb)}),bt&&va($,ot),Ze}function xt($,q,ie,be){if(typeof ie=="object"&&ie!==null&&ie.type===Y&&ie.key===null&&ie.props.ref===void 0&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case J:e:{for(var Ze=ie.key;q!==null;){if(q.key===Ze){if(Ze=ie.type,Ze===Y){if(q.tag===7){a($,q.sibling),be=l(q,ie.props.children),ja(be,ie),be.return=$,$=be;break e}}else if(q.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===O&&Os(Ze)===q.type){a($,q.sibling),be=l(q,ie.props),ja(be,ie),be.return=$,$=be;break e}a($,q);break}else n($,q);q=q.sibling}ie.type===Y?(be=ws(ie.props.children,$.mode,be,ie.key),ja(be,ie),be.return=$,$=be):(be=Gl(ie.type,ie.key,ie.props,null,$.mode,be),ja(be,ie),be.return=$,$=be)}return g($);case j:e:{for(Ze=ie.key;q!==null;){if(q.key===Ze)if(q.tag===4&&q.stateNode.containerInfo===ie.containerInfo&&q.stateNode.implementation===ie.implementation){a($,q.sibling),be=l(q,ie.children||[]),be.return=$,$=be;break e}else{a($,q);break}else n($,q);q=q.sibling}be=cf(ie,$.mode,be),be.return=$,$=be}return g($);case O:return ie=Os(ie),xt($,q,ie,be)}if(ke(ie))return Ve($,q,ie,be);if(oe(ie)){if(Ze=oe(ie),typeof Ze!="function")throw Error(r(150));return ie=Ze.call(ie),Je($,q,ie,be)}if(typeof ie.then=="function")return xt($,q,Ql(ie),be);if(ie.$$typeof===ne)return xt($,q,Wl($,ie),be);Jl($,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint"?(ie=""+ie,q!==null&&q.tag===6?(a($,q.sibling),be=l(q,ie),be.return=$,$=be):(a($,q),be=lf(ie,$.mode,be),be.return=$,$=be),g($)):a($,q)}return function($,q,ie,be){try{Uo=0;var Ze=xt($,q,ie,be);return _r=null,Ze}catch(it){if(it===xr||it===Zl)throw it;var Ct=Jn(29,it,null,$.mode);return Ct.lanes=be,Ct.return=$,Ct}finally{}}}var Is=tg(!0),ng=tg(!1),Xa=!1;function _f(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Sf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function qa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Wa(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(Gt&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Hl(e),Bm(e,null,a),n}return Bl(e,s,n,a),Hl(e)}function Oo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,go(e,a)}}function yf(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Mf=!1;function Po(){if(Mf){var e=vr;if(e!==null)throw e}}function Io(e,n,a,s){Mf=!1;var l=e.updateQueue;Xa=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,w=l.shared.pending;if(w!==null){l.shared.pending=null;var B=w,ee=B.next;B.next=null,g===null?u=ee:g.next=ee,g=B;var de=e.alternate;de!==null&&(de=de.updateQueue,w=de.lastBaseUpdate,w!==g&&(w===null?de.firstBaseUpdate=ee:w.next=ee,de.lastBaseUpdate=B))}if(u!==null){var Ee=l.baseState;g=0,de=ee=B=null,w=u;do{var Q=w.lane&-536870913,ce=Q!==w.lane;if(ce?(wt&Q)===Q:(s&Q)===Q){Q!==0&&Q===Ls&&(Mf=!0),de!==null&&(de=de.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});e:{var Ve=e,Je=w;Q=n;var xt=a;switch(Je.tag){case 1:if(Ve=Je.payload,typeof Ve=="function"){Ee=Ve.call(xt,Ee,Q);break e}Ee=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=Je.payload,Q=typeof Ve=="function"?Ve.call(xt,Ee,Q):Ve,Q==null)break e;Ee=M({},Ee,Q);break e;case 2:Xa=!0}}Q=w.callback,Q!==null&&(e.flags|=64,ce&&(e.flags|=8192),ce=l.callbacks,ce===null?l.callbacks=[Q]:ce.push(Q))}else ce={lane:Q,tag:w.tag,payload:w.payload,callback:w.callback,next:null},de===null?(ee=de=ce,B=Ee):de=de.next=ce,g|=Q;if(w=w.next,w===null){if(w=l.shared.pending,w===null)break;ce=w,w=ce.next,ce.next=null,l.lastBaseUpdate=ce,l.shared.pending=null}}while(!0);de===null&&(B=Ee),l.baseState=B,l.firstBaseUpdate=ee,l.lastBaseUpdate=de,u===null&&(l.shared.lanes=0),es|=g,e.lanes=g,e.memoizedState=Ee}}function ig(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function ag(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)ig(a[e],n)}var Ya=gt(null),$l=gt(0);function sg(e,n){e=Ea,tt($l,e),tt(Ya,n),Ea=e|n.baseLanes}function bf(){tt($l,Ea),tt(Ya,Ya.current)}function Ef(){Ea=$l.current,dt(Ya),dt($l)}var On=gt(null),Hn=null;function Za(e){var n=e.alternate;tt(Pn,Pn.current&1),tt(On,e),Hn===null&&(n===null||Ya.current!==null||n.memoizedState!==null)&&(Hn=e)}function Tf(e){tt(Pn,Pn.current),tt(On,e),Hn===null&&(Hn=e)}function rg(e){e.tag===22?(tt(Pn,Pn.current),tt(On,e),Hn===null&&(Hn=e)):Ka()}function Ka(){tt(Pn,Pn.current),tt(On,On.current)}function li(e){dt(On),Hn===e&&(Hn=null),dt(Pn)}var Pn=gt(0);function zo(e,n){tt(On,On.current),tt(Pn,n)}function Af(e){dt(Pn),dt(On),Hn===e&&(Hn=null)}function ec(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Yd(a)||Zd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Sa=0,vt=null,Qt=null,gn=null,tc=!1,Sr=!1,zs=!1,nc=0,Fo=0,yr=null,jy=0;function dn(){throw Error(r(321))}function wf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!oi(e[a],n[a]))return!1;return!0}function Cf(e,n,a,s,l,u){return Sa=u,vt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ue.H=e===null||e.memoizedState===null?kg:jg,zs=!1,u=a(s,l),zs=!1,Sr&&(u=lg(n,a,s,l)),og(e),u}function og(e){ue.H=cc;var n=Qt!==null&&Qt.next!==null;if(Sa=0,gn=Qt=vt=null,tc=!1,Fo=0,yr=null,n)throw Error(r(300));e===null||vn||(e=e.dependencies,e!==null&&ql(e)&&(vn=!0))}function lg(e,n,a,s){vt=e;var l=0;do{if(Sr&&(yr=null),Fo=0,Sr=!1,25<=l)throw Error(r(301));if(l+=1,gn=Qt=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}ue.H=Jy,u=n(a,s)}while(Sr);return u}function Xy(){var e=ue.H,n=e.useState()[0];return n=typeof n.then=="function"?Bo(n):n,e=e.useState()[0],(Qt!==null?Qt.memoizedState:null)!==e&&(vt.flags|=1024),n}function Rf(){var e=nc!==0;return nc=0,e}function Nf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Df(e){if(tc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}tc=!1}Sa=0,gn=Qt=vt=null,Sr=!1,Fo=nc=0,yr=null}function Xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?vt.memoizedState=gn=e:gn=gn.next=e,gn}function pn(){if(Qt===null){var e=vt.alternate;e=e!==null?e.memoizedState:null}else e=Qt.next;var n=gn===null?vt.memoizedState:gn.next;if(n!==null)gn=n,Qt=e;else{if(e===null)throw vt.alternate===null?Error(r(467)):Error(r(310));Qt=e,e={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},gn===null?vt.memoizedState=gn=e:gn=gn.next=e}return gn}function ic(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bo(e){var n=Fo;return Fo+=1,yr===null&&(yr=[]),e=Jm(yr,e,n),n=vt,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,ue.H=n===null||n.memoizedState===null?kg:jg),e}function ac(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Bo(e);if(e.$$typeof===k)return;if(e.$$typeof===ne)return Un(e)}throw Error(r(438,String(e)))}function Lf(e){var n=null,a=vt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=vt.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ic(),vt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=Ce;return n.index++,a}function ya(e,n){return typeof n=="function"?n(e):n}function sc(e){var n=pn();return Uf(n,Qt,e)}function Uf(e,n,a){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=e.baseQueue,u=s.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}n.baseQueue=l=u,s.pending=null}if(u=e.baseState,l===null)e.memoizedState=u;else{n=l.next;var w=g=null,B=null,ee=n,de=!1;do{var Ee=ee.lane&-536870913;if(Ee!==ee.lane?(wt&Ee)===Ee:(Sa&Ee)===Ee){var Q=ee.revertLane;if(Q===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),Ee===Ls&&(de=!0);else if((Sa&Q)===Q){ee=ee.next,Q===Ls&&(de=!0);continue}else Ee={lane:0,revertLane:ee.revertLane,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},B===null?(w=B=Ee,g=u):B=B.next=Ee,vt.lanes|=Q,es|=Q;Ee=ee.action,zs&&a(u,Ee),u=ee.hasEagerState?ee.eagerState:a(u,Ee)}else Q={lane:Ee,revertLane:ee.revertLane,gesture:ee.gesture,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},B===null?(w=B=Q,g=u):B=B.next=Q,vt.lanes|=Ee,es|=Ee;ee=ee.next}while(ee!==null&&ee!==n);if(B===null?g=u:B.next=w,!oi(u,e.memoizedState)&&(vn=!0,de&&(a=vr,a!==null)))throw a;e.memoizedState=u,e.baseState=g,e.baseQueue=B,s.lastRenderedState=u}return l===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function Of(e){var n=pn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var s=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do u=e(u,g.action),g=g.next;while(g!==l);oi(u,n.memoizedState)||(vn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function cg(e,n,a){var s=vt,l=pn(),u=bt;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!oi((Qt||l).memoizedState,a);if(g&&(l.memoizedState=a,vn=!0),l=l.queue,zf(dg.bind(null,s,l,e),[e]),e=l.getSnapshot!==n||g||gn!==null&&(gn.memoizedState.tag&1)!==0,Mr(e?9:8,{destroy:void 0},fg.bind(null,s,l,a,n),null),e){if(s.flags|=2048,Jt===null)throw Error(r(349));u||(Sa&127)!==0||ug(s,n,a)}return a}function ug(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=vt.updateQueue,n===null?(n=ic(),vt.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function fg(e,n,a,s){n.value=a,n.getSnapshot=s,hg(n)&&pg(e)}function dg(e,n,a){return a(function(){hg(n)&&pg(e)})}function hg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!oi(e,a)}catch{return!0}}function pg(e){var n=As(e,2);n!==null&&ni(n,e,2)}function Pf(e){var n=Xn();if(typeof e=="function"){var a=e;if(e=a(),zs){Re(!0);try{a()}finally{Re(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:e},n}function mg(e,n,a,s){return e.baseState=a,Uf(e,Qt,typeof s=="function"?s:ya)}function qy(e,n,a,s,l){if(lc(e))throw Error(r(485));if(e=n.action,e!==null){var u={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};ue.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,gg(n,u)):(u.next=a.next,n.pending=a.next=u)}}function gg(e,n){var a=n.action,s=n.payload,l=e.state;if(n.isTransition){var u=ue.T,g={};g.types=u!==null?u.types:null,ue.T=g;try{var w=a(l,s),B=ue.S;B!==null&&B(g,w),vg(e,n,w)}catch(ee){If(e,n,ee)}finally{u!==null&&g.types!==null&&(u.types=g.types),ue.T=u}}else try{u=a(l,s),vg(e,n,u)}catch(ee){If(e,n,ee)}}function vg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){xg(e,n,s)},function(s){return If(e,n,s)}):xg(e,n,a)}function xg(e,n,a){n.status="fulfilled",n.value=a,_g(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,gg(e,a)))}function If(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,_g(n),n=n.next;while(n!==s)}e.action=null}function _g(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Sg(e,n){return n}function yg(e,n){if(bt){var a=Jt.formState;if(a!==null){e:{var s=vt;if(bt){if($t){t:{for(var l=$t,u=Ei;l.nodeType!==8;){if(!u){l=null;break t}if(l=Ai(l.nextSibling),l===null){l=null;break t}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){$t=Ai(l.nextSibling),s=l.data==="F!";break e}}Va(s)}s=!1}s&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sg,lastRenderedState:n},a.queue=s,a=Hg.bind(null,vt,s),s.dispatch=a,s=Pf(!1),u=Vf.bind(null,vt,!1,s.queue),s=Xn(),l={state:n,dispatch:null,action:e,pending:null},s.queue=l,a=qy.bind(null,vt,l,u,a),l.dispatch=a,s.memoizedState=e,[n,a,!1]}function Mg(e){var n=pn();return bg(n,Qt,e)}function bg(e,n,a){if(n=Uf(e,n,Sg)[0],e=sc(ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Bo(n)}catch(g){throw g===xr?Zl:g}else s=n;n=pn();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(vt.flags|=2048,Mr(9,{destroy:void 0},Wy.bind(null,l,a),null)),[s,u,e]}function Wy(e,n){e.action=n}function Eg(e){var n=pn(),a=Qt;if(a!==null)return bg(n,a,e);pn(),n=n.memoizedState,a=pn();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function Mr(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=vt.updateQueue,n===null&&(n=ic(),vt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function Tg(){return pn().memoizedState}function rc(e,n,a,s){var l=Xn();vt.flags|=e,l.memoizedState=Mr(1|n,{destroy:void 0},a,s===void 0?null:s)}function oc(e,n,a,s){var l=pn();s=s===void 0?null:s;var u=l.memoizedState.inst;Qt!==null&&s!==null&&wf(s,Qt.memoizedState.deps)?l.memoizedState=Mr(n,u,a,s):(vt.flags|=e,l.memoizedState=Mr(1|n,u,a,s))}function Ag(e,n){rc(8390656,8,e,n)}function zf(e,n){oc(2048,8,e,n)}function Yy(e){vt.flags|=4;var n=vt.updateQueue;if(n===null)n=ic(),vt.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function wg(e){var n=pn().memoizedState;return Yy({ref:n,nextImpl:e}),function(){if((Gt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Cg(e,n){return oc(4,2,e,n)}function Rg(e,n){return oc(4,4,e,n)}function Ng(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Dg(e,n,a){a=a!=null?a.concat([e]):null,oc(4,4,Ng.bind(null,n,e),a)}function Ff(){}function Lg(e,n){var a=pn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&wf(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function Ug(e,n){var a=pn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&wf(n,s[1]))return s[0];if(s=e(),zs){Re(!0);try{e()}finally{Re(!1)}}return a.memoizedState=[s,n],s}function Bf(e,n,a){return a===void 0||(Sa&1073741824)!==0&&(wt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=k0(),vt.lanes|=e,es|=e,a)}function Og(e,n,a,s){return oi(a,n)?a:Ya.current!==null?(e=Bf(e,a,s),oi(e,n)||(vn=!0),e):(Sa&106)===0||(Sa&1073741824)!==0&&(wt&261930)===0?(vn=!0,e.memoizedState=a):(e=k0(),vt.lanes|=e,es|=e,n)}function Pg(e,n,a,s,l){var u=Ae.p;Ae.p=u!==0&&8>u?u:8;var g=ue.T,w={};w.types=g!==null?g.types:null,ue.T=w,Vf(e,!1,n,a);try{var B=l(),ee=ue.S;if(ee!==null&&ee(w,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var de=ky(B,s);Ho(e,n,de,di(e))}else Ho(e,n,s,di(e))}catch(Ee){Ho(e,n,{then:function(){},status:"rejected",reason:Ee},di())}finally{Ae.p=u,g!==null&&w.types!==null&&(g.types=w.types),ue.T=g}}function Zy(){}function Hf(e,n,a,s){if(e.tag!==5)throw Error(r(476));var l=Ig(e).queue;Pg(e,l,n,$e,a===null?Zy:function(){return zg(e),a(s)})}function Ig(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:$e,baseState:$e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:$e},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function zg(e){var n=Ig(e);n.next===null&&(n=e.alternate.memoizedState),Ho(e,n.next.queue,{},di())}function Gf(){return Un(Gr)}function Fg(){return pn().memoizedState}function Bg(){return pn().memoizedState}function Ky(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=di();e=qa(a);var s=Wa(n,e,a);s!==null&&(ni(s,n,a),Oo(s,n,a)),n={cache:mf()},e.payload=n;return}n=n.return}}function Qy(e,n,a){var s=di();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},lc(e)?Gg(n,a):(a=rf(e,n,a,s),a!==null&&(ni(a,e,s),Vg(a,n,s)))}function Hg(e,n,a){var s=di();Ho(e,n,a,s)}function Ho(e,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(lc(e))Gg(n,l);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,w=u(g,a);if(l.hasEagerState=!0,l.eagerState=w,oi(w,g))return Bl(e,n,l,0),Jt===null&&Fl(),!1}catch{}finally{}if(a=rf(e,n,l,s),a!==null)return ni(a,e,s),Vg(a,n,s),!0}return!1}function Vf(e,n,a,s){if(s={lane:2,revertLane:Ld(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},lc(e)){if(n)throw Error(r(479))}else n=rf(e,a,s,2),n!==null&&ni(n,e,2)}function lc(e){var n=e.alternate;return e===vt||n!==null&&n===vt}function Gg(e,n){Sr=tc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Vg(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,go(e,a)}}var cc={readContext:Un,use:ac,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useLayoutEffect:dn,useInsertionEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useSyncExternalStore:dn,useId:dn,useHostTransitionStatus:dn,useFormState:dn,useActionState:dn,useOptimistic:dn,useMemoCache:dn,useCacheRefresh:dn,useEffectEvent:dn},kg={readContext:Un,use:ac,useCallback:function(e,n){return Xn().memoizedState=[e,n===void 0?null:n],e},useContext:Un,useEffect:Ag,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,rc(4194308,4,Ng.bind(null,n,e),a)},useLayoutEffect:function(e,n){return rc(4194308,4,e,n)},useInsertionEffect:function(e,n){rc(4,2,e,n)},useMemo:function(e,n){var a=Xn();n=n===void 0?null:n;var s=e();if(zs){Re(!0);try{e()}finally{Re(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=Xn();if(a!==void 0){var l=a(n);if(zs){Re(!0);try{a(n)}finally{Re(!1)}}}else l=n;return s.memoizedState=s.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},s.queue=e,e=e.dispatch=Qy.bind(null,vt,e),[s.memoizedState,e]},useRef:function(e){var n=Xn();return e={current:e},n.memoizedState=e},useState:function(e){e=Pf(e);var n=e.queue,a=Hg.bind(null,vt,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Ff,useDeferredValue:function(e,n){var a=Xn();return Bf(a,e,n)},useTransition:function(){var e=Pf(!1);return e=Pg.bind(null,vt,e.queue,!0,!1),Xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=vt,l=Xn();if(bt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Jt===null)throw Error(r(349));(wt&127)!==0||ug(s,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,Ag(dg.bind(null,s,u,e),[e]),s.flags|=2048,Mr(9,{destroy:void 0},fg.bind(null,s,u,a,n),null),a},useId:function(){var e=Xn(),n=Jt.identifierPrefix;if(bt){var a=Yi,s=Wi;a=(s&~(1<<32-Ye(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=nc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=jy++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Gf,useFormState:yg,useActionState:yg,useOptimistic:function(e){var n=Xn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Vf.bind(null,vt,!0,a),a.dispatch=n,[e,n]},useMemoCache:Lf,useCacheRefresh:function(){return Xn().memoizedState=Ky.bind(null,vt)},useEffectEvent:function(e){var n=Xn(),a={impl:e};return n.memoizedState=a,function(){if((Gt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},jg={readContext:Un,use:ac,useCallback:Lg,useContext:Un,useEffect:zf,useImperativeHandle:Dg,useInsertionEffect:Cg,useLayoutEffect:Rg,useMemo:Ug,useReducer:sc,useRef:Tg,useState:function(){return sc(ya)},useDebugValue:Ff,useDeferredValue:function(e,n){var a=pn();return Og(a,Qt.memoizedState,e,n)},useTransition:function(){var e=sc(ya)[0],n=pn().memoizedState;return[typeof e=="boolean"?e:Bo(e),n]},useSyncExternalStore:cg,useId:Fg,useHostTransitionStatus:Gf,useFormState:Mg,useActionState:Mg,useOptimistic:function(e,n){var a=pn();return mg(a,Qt,e,n)},useMemoCache:Lf,useCacheRefresh:Bg,useEffectEvent:wg},Jy={readContext:Un,use:ac,useCallback:Lg,useContext:Un,useEffect:zf,useImperativeHandle:Dg,useInsertionEffect:Cg,useLayoutEffect:Rg,useMemo:Ug,useReducer:Of,useRef:Tg,useState:function(){return Of(ya)},useDebugValue:Ff,useDeferredValue:function(e,n){var a=pn();return Qt===null?Bf(a,e,n):Og(a,Qt.memoizedState,e,n)},useTransition:function(){var e=Of(ya)[0],n=pn().memoizedState;return[typeof e=="boolean"?e:Bo(e),n]},useSyncExternalStore:cg,useId:Fg,useHostTransitionStatus:Gf,useFormState:Eg,useActionState:Eg,useOptimistic:function(e,n){var a=pn();return Qt!==null?mg(a,Qt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Lf,useCacheRefresh:Bg,useEffectEvent:wg};function kf(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:M({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var jf={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=di(),l=qa(s);l.payload=n,a!=null&&(l.callback=a),n=Wa(e,l,s),n!==null&&(ni(n,e,s),Oo(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=di(),l=qa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Wa(e,l,s),n!==null&&(ni(n,e,s),Oo(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=di(),s=qa(a);s.tag=2,n!=null&&(s.callback=n),n=Wa(e,s,a),n!==null&&(ni(n,e,a),Oo(n,e,a))}};function Xg(e,n,a,s,l,u,g){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,u,g):n.prototype&&n.prototype.isPureReactComponent?!Ao(a,s)||!Ao(l,u):!0}function qg(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&jf.enqueueReplaceState(n,n.state,null)}function Fs(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=M({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}function Wg(e){zl(e)}function Yg(e){console.error(e)}function Zg(e){zl(e)}function uc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Kg(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Xf(e,n,a){return a=qa(a),a.tag=3,a.payload={element:null},a.callback=function(){uc(e,n)},a}function Qg(e){return e=qa(e),e.tag=3,e}function Jg(e,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=s.value;e.payload=function(){return l(u)},e.callback=function(){Kg(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(e.callback=function(){Kg(n,a,s),typeof l!="function"&&(ts===null?ts=new Set([this]):ts.add(this));var w=s.stack;this.componentDidCatch(s.value,{componentStack:w!==null?w:""})})}function $y(e,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ns(n,a,l,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Hn===null?Dc():a.alternate===null&&hn===0&&(hn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Rd(e,s,l)),!1;case 22:return a.flags|=65536,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Rd(e,s,l)),!1}throw Error(r(435,a.tag))}return Rd(e,s,l),Dc(),!1}if(bt)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==ff&&(e=Error(r(422),{cause:s}),Ro(yi(e,a)))):(s!==ff&&(n=Error(r(423),{cause:s}),Ro(yi(n,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,s=yi(s,a),l=Xf(e.stateNode,s,l),yf(e,l),hn!==4&&(hn=2)),!1;var u=Error(r(520),{cause:s});if(u=yi(u,a),Yo===null?Yo=[u]:Yo.push(u),hn!==4&&(hn=2),n===null)return!0;s=yi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=Xf(a.stateNode,s,e),yf(a,e),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ts===null||!ts.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Qg(l),Jg(l,e,a,s),yf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var qf=Error(r(461)),vn=!1;function bn(e,n,a,s){n.child=e===null?ng(n,null,a,s):Is(n,e.child,a,s)}function $g(e,n,a,s,l){a=a.render;var u=n.ref;if("ref"in s){var g={};for(var w in s)w!=="ref"&&(g[w]=s[w])}else g=s;return Ds(n),s=Cf(e,n,a,g,u,l),w=Rf(),e!==null&&!vn?(Nf(e,n,l),Ma(e,n,l)):(bt&&w&&kl(n),n.flags|=1,bn(e,n,s,l),n.child)}function e0(e,n,a,s,l){if(e===null){var u=a.type;return typeof u=="function"&&!of(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,t0(e,n,u,s,l)):(e=Gl(a.type,null,s,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,!ed(e,l)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:Ao,a(g,s)&&e.ref===n.ref)return Ma(e,n,l)}return n.flags|=1,e=ga(u,s),e.ref=n.ref,e.return=n,n.child=e}function t0(e,n,a,s,l){if(e!==null){var u=e.memoizedProps;if(Ao(u,s)&&e.ref===n.ref)if(vn=!1,n.pendingProps=s=u,ed(e,l))(e.flags&131072)!==0&&(vn=!0);else return n.lanes=e.lanes,Ma(e,n,l)}return Wf(e,n,a,s,l)}function n0(e,n,a,s){var l=s.children,u=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,e!==null){for(s=n.child=e.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~u}else s=0,n.child=null;return i0(e,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Yl(n,u!==null?u.cachePool:null),u!==null?sg(n,u):bf(),rg(n);else return s=n.lanes=536870912,i0(e,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(Yl(n,u.cachePool),sg(n,u),Ka(),n.memoizedState=null):(e!==null&&Yl(n,null),bf(),Ka());return bn(e,n,l,a),n.child}function Go(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function i0(e,n,a,s,l){var u=vf();return u=u===null?null:{parent:mn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},e!==null&&Yl(n,null),bf(),rg(n),e!==null&&Ns(e,n,s,!0),n.childLanes=l,null}function fc(e,n){return n=dc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function a0(e,n,a){return Is(n,e.child,null,a),e=fc(n,n.pendingProps),e.flags|=2,li(n),n.memoizedState=null,e}function eM(e,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(bt){if(s.mode==="hidden")return e=fc(n,s),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Go(null,e);if(Tf(n),(e=$t)?(e=Nv(e,Ei),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ha!==null?{id:Wi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=Gm(e),a.return=n,n.child=a,Cn=n,$t=null)):e=null,e===null)throw Va(n);return n.lanes=536870912,null}return fc(n,s)}var u=e.memoizedState;if(u!==null){var g=u.dehydrated;if(Tf(n),l)if(n.flags&256)n.flags&=-257,n=a0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(vn||Ns(e,n,a,!1),l=(a&e.childLanes)!==0,vn||l){if(Ya.current===null){if(s=Jt,s!==null&&(g=za(s,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,As(e,g),ni(s,e,g),qf;Dc()}n=a0(e,n,a)}else e=u.treeContext,$t=Ai(g.nextSibling),Cn=n,bt=!0,Ga=null,Ei=!1,e!==null&&jm(n,e),n=fc(n,s),n.flags|=134221824;return n}return e=ga(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function br(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Wf(e,n,a,s,l){return Ds(n),a=Cf(e,n,a,s,void 0,l),s=Rf(),e!==null&&!vn?(Nf(e,n,l),Ma(e,n,l)):(bt&&s&&kl(n),n.flags|=1,bn(e,n,a,l),n.child)}function s0(e,n,a,s,l,u){return Ds(n),n.updateQueue=null,a=lg(n,s,a,l),og(e),s=Rf(),e!==null&&!vn?(Nf(e,n,u),Ma(e,n,u)):(bt&&s&&kl(n),n.flags|=1,bn(e,n,a,u),n.child)}function r0(e,n,a,s,l){if(Ds(n),n.stateNode===null){var u=hr,g=a.contextType;typeof g=="object"&&g!==null&&(u=Un(g)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=jf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},_f(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?Un(g):hr,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(kf(n,a,g,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&jf.enqueueReplaceState(u,u.state,null),Io(n,s,u,l),Po(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){u=n.stateNode;var w=n.memoizedProps,B=Fs(a,w);u.props=B;var ee=u.context,de=a.contextType;g=hr,typeof de=="object"&&de!==null&&(g=Un(de));var Ee=a.getDerivedStateFromProps;de=typeof Ee=="function"||typeof u.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,de||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(w||ee!==g)&&qg(n,u,s,g),Xa=!1;var Q=n.memoizedState;u.state=Q,Io(n,s,u,l),Po(),ee=n.memoizedState,w||Q!==ee||Xa?(typeof Ee=="function"&&(kf(n,a,Ee,s),ee=n.memoizedState),(B=Xa||Xg(n,a,B,s,Q,ee,g))?(de||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=ee),u.props=s,u.state=ee,u.context=g,s=B):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Sf(e,n),g=n.memoizedProps,de=Fs(a,g),u.props=de,Ee=n.pendingProps,Q=u.context,ee=a.contextType,B=hr,typeof ee=="object"&&ee!==null&&(B=Un(ee)),w=a.getDerivedStateFromProps,(ee=typeof w=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==Ee||Q!==B)&&qg(n,u,s,B),Xa=!1,Q=n.memoizedState,u.state=Q,Io(n,s,u,l),Po();var ce=n.memoizedState;g!==Ee||Q!==ce||Xa||e!==null&&e.dependencies!==null&&ql(e.dependencies)?(typeof w=="function"&&(kf(n,a,w,s),ce=n.memoizedState),(de=Xa||Xg(n,a,de,s,Q,ce,B)||e!==null&&e.dependencies!==null&&ql(e.dependencies))?(ee||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,ce,B),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,ce,B)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=ce),u.props=s,u.state=ce,u.context=B,s=de):(typeof u.componentDidUpdate!="function"||g===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),s=!1)}return u=s,br(e,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,e!==null&&s?(n.child=Is(n,e.child,null,l),n.child=Is(n,null,a,l)):bn(e,n,a,l),n.memoizedState=u.state,e=n.child):e=Ma(e,n,l),e}function o0(e,n,a,s){return Cs(),n.flags|=256,bn(e,n,a,s),n.child}var Yf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zf(e){return{baseLanes:e,cachePool:Km()}}function Kf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=fi),e}function l0(e,n,a){var s=n.pendingProps,l=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=e!==null&&e.memoizedState===null?!1:(Pn.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,e===null){if(bt){if(l?Za(n):Ka(),(e=$t)?(e=Nv(e,Ei),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ha!==null?{id:Wi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=Gm(e),a.return=n,n.child=a,Cn=n,$t=null)):e=null,e===null)throw Va(n);return Zd(e)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,l?(Ka(),l=n.mode,u=dc({mode:"hidden",children:u},l),s=ws(s,l,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=Zf(a),s.childLanes=Kf(e,g,a),n.memoizedState=Yf,Go(null,s)):(Za(n),Qf(n,u))}var w=e.memoizedState;if(w!==null){var B=w.dehydrated;if(B!==null)return tM(e,n,u,g,s,B,w,a)}return l?(Ka(),l=s.fallback,u=n.mode,w=e.child,B=w.sibling,s=ga(w,{mode:"hidden",children:s.children}),s.subtreeFlags=w.subtreeFlags&1206910976,B!==null?l=ga(B,l):(l=ws(l,u,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Go(null,s),s=n.child,l=e.child.memoizedState,l===null?l=Zf(a):(u=l.cachePool,u!==null?(w=mn._currentValue,u=u.parent!==w?{parent:w,pool:w}:u):u=Km(),l={baseLanes:l.baseLanes|a,cachePool:u}),s.memoizedState=l,s.childLanes=Kf(e,g,a),n.memoizedState=Yf,Go(e.child,s)):(Za(n),a=e.child,e=a.sibling,a=ga(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(g=n.deletions,g===null?(n.deletions=[e],n.flags|=16):g.push(e)),n.child=a,n.memoizedState=null,a)}function Qf(e,n){return n=dc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function dc(e,n){return e=Jn(22,e,null,n),e.lanes=0,e}function hc(e,n,a){return Is(n,e.child,null,a),e=Qf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function tM(e,n,a,s,l,u,g,w){if(a)return n.flags&256?(Za(n),n.flags&=-257,hc(e,n,w)):n.memoizedState!==null?(Ka(),n.child=e.child,n.flags|=128,null):(Ka(),u=l.fallback,g=n.mode,l=dc({mode:"visible",children:l.children},g),u=ws(u,g,w,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Is(n,e.child,null,w),l=n.child,l.memoizedState=Zf(w),l.childLanes=Kf(e,s,w),n.memoizedState=Yf,Go(null,l));if(Za(n),Zd(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var B=s.dgst;return s=B,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Ro({value:l,source:null,stack:null})),hc(e,n,w)}if(vn||Ns(e,n,w,!1),s=(w&e.childLanes)!==0,vn||s){if(Ya.current!==null)return hc(e,n,w);if(s=Jt,s!==null&&(l=za(s,w),l!==0&&l!==g.retryLane))throw g.retryLane=l,As(e,l),ni(s,e,l),qf;return Yd(u)||Dc(),hc(e,n,w)}return Yd(u)?(n.flags|=192,n.child=e.child,null):(e=g.treeContext,$t=Ai(u.nextSibling),Cn=n,bt=!0,Ga=null,Ei=!1,e!==null&&jm(n,e),n=Qf(n,l.children),n.flags|=134221824,n)}function c0(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),Xl(e.return,n,a)}function u0(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&ec(a)===null&&(n=e),e=e.sibling}return n}function pc(e,n,a,s,l,u){var g=e.memoizedState;g===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=u)}function Jf(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function $f(e,n,a){var s=n.pendingProps,l=s.revealOrder,u=s.tail;s=s.children;var g=Pn.current;if(n.flags&128)return zo(n,g),null;var w=(g&2)!==0;if(w?(g=g&1|2,n.flags|=128):g&=1,zo(n,g),l==="backwards"&&e!==null?(Jf(e),bn(e,n,s,a),Jf(e)):bn(e,n,s,a),s=bt?Co:0,!w&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&c0(e,a,n);else if(e.tag===19)c0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":a=u0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Jf(n)),pc(n,!0,l,null,u,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&ec(e)===null){n.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}pc(n,!0,a,null,u,s);break;case"together":pc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=u0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),pc(n,!1,l,a,u,s)}return n.child}function f0(e,n,a){var s=n.pendingProps;return ka(n,n.type,s.value),bn(e,n,s.children,a),n.child}function Ma(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),es|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Ns(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=ga(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=ga(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function ed(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ql(e)))}function nM(e,n,a){switch(n.tag){case 3:yn(n,n.stateNode.containerInfo),ka(n,mn,e.memoizedState.cache),Cs();break;case 27:case 5:An(n);break;case 4:yn(n,n.stateNode.containerInfo);break;case 10:ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Tf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Za(n),n.flags|=128,null;s=Ns(e,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?l0(e,n,a):(Za(n),e=Ma(e,n,a),e!==null?e.sibling:null)}Za(n);break;case 19:if(n.flags&128)return $f(e,n,a);if(l=(e.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ns(e,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return $f(e,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),zo(n,Pn.current),s)break;return null;case 22:return n.lanes=0,n0(e,n,a,n.pendingProps);case 24:ka(n,mn,e.memoizedState.cache)}return Ma(e,n,a)}function d0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)vn=!0;else{if(!ed(e,a)&&(n.flags&128)===0)return vn=!1,nM(e,n,a);vn=(e.flags&131072)!==0}else vn=!1,bt&&(n.flags&1048576)!==0&&km(n,Co,n.index);switch(n.lanes=0,n.tag){case 16:e:{var s=n.pendingProps;if(e=Os(n.elementType),n.type=e,typeof e=="function")of(e)?(s=Fs(e,s),n.tag=1,n=r0(null,n,e,s,a)):(n.tag=0,n=Wf(null,n,e,s,a));else{if(e!=null){var l=e.$$typeof;if(l===Z){n.tag=11,n=$g(null,n,e,s,a);break e}else if(l===ae){n.tag=14,n=e0(null,n,e,s,a);break e}else if(l===ne){n.tag=10,n.type=e,n=f0(null,n,a);break e}}throw n=we(e)||e,Error(r(306,n,""))}}return n;case 0:return Wf(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Fs(s,n.pendingProps),r0(e,n,s,l,a);case 3:e:{if(yn(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;l=u.element,Sf(e,n),Io(n,s,null,a);var g=n.memoizedState;if(s=g.cache,ka(n,mn,s),s!==u.cache&&pf(n,[mn],a,!0),Po(),s=g.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=o0(e,n,s,a);break e}else if(s!==l){l=yi(Error(r(424)),n),Ro(l),n=o0(e,n,s,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for($t=Ai(e.firstChild),Cn=n,bt=!0,Ga=null,Ei=!0,a=ng(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Cs(),s===l){n=Ma(e,n,a);break e}bn(e,n,s,a)}n=n.child}return n;case 26:return br(e,n),e===null?(a=zv(n.type,null,n.pendingProps,null))?n.memoizedState=a:bt||(n.stateNode=gv(n.type,n.pendingProps,an.current,n)):n.memoizedState=zv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return An(n),e===null&&bt&&(s=n.stateNode=Uv(n.type,n.pendingProps,an.current),Cn=n,Ei=!0,l=$t,as(n.type)?(Kd=l,$t=Ai(s.firstChild)):$t=l),bn(e,n,n.pendingProps.children,a),br(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&bt&&((l=s=$t)&&(s=KM(s,n.type,n.pendingProps,Ei),s!==null?(n.stateNode=s,Cn=n,$t=Ai(s.firstChild),Ei=!1,l=!0):l=!1),l||Va(n)),An(n),l=n.type,u=n.pendingProps,g=e!==null?e.memoizedProps:null,s=u.children,Gd(l,u)?s=null:g!==null&&Gd(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Cf(e,n,Xy,null,null,a),Gr._currentValue=l),br(e,n),bn(e,n,s,a),n.child;case 6:return e===null&&bt&&((e=a=$t)&&(a=QM(a,n.pendingProps,Ei),a!==null?(n.stateNode=a,Cn=n,$t=null,e=!0):e=!1),e||Va(n)),null;case 13:return l0(e,n,a);case 4:return yn(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=Is(n,null,s,a):bn(e,n,s,a),n.child;case 11:return $g(e,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,br(e,n),bn(e,n,s,a),n.child;case 8:return bn(e,n,n.pendingProps.children,a),n.child;case 12:return bn(e,n,n.pendingProps.children,a),n.child;case 10:return f0(e,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Ds(n),l=Un(l),s=s(l),n.flags|=1,bn(e,n,s,a),n.child;case 14:return e0(e,n,n.type,n.pendingProps,a);case 15:return t0(e,n,n.type,n.pendingProps,a);case 19:return $f(e,n,a);case 31:return eM(e,n,a);case 22:return n0(e,n,a,n.pendingProps);case 24:return Ds(n),s=Un(mn),e===null?(l=vf(),l===null&&(l=Jt,u=mf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:s,cache:l},_f(n),ka(n,mn,l)):((e.lanes&a)!==0&&(Sf(e,n),Io(n,null,null,a),Po()),l=e.memoizedState,u=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),ka(n,mn,s)):(s=u.cache,ka(n,mn,s),s!==l.cache&&pf(n,[mn],a,!0))),bn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=e===null?18882560:18874368:bt&&kl(n),e!==null&&e.memoizedProps.name!==s.name?n.flags|=4194816:br(e,n),bn(e,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ba(e){e.flags|=4}function td(e,n,a,s,l){var u;if((u=(e.mode&32)!==0)&&(u=a===null?Gv(n,s):Gv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(W0())e.flags|=8192;else throw Ps=Kl,xf}else e.flags&=-16777217}function h0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Vv(n))if(W0())e.flags|=8192;else throw Ps=Kl,xf}function mc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?tr():536870912,e.lanes|=n,Cr|=n)}function Vo(e,n){if(!bt)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function en(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function iM(e,n,a){var s=n.pendingProps;switch(uf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),_a(mn),K(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(gr(n)?ba(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,df())),en(n),null;case 26:var l=n.type,u=n.memoizedState;return e===null?(ba(n),u!==null?(en(n),h0(n,u)):(en(n),td(n,l,null,s,a))):u?u!==e.memoizedState?(ba(n),en(n),h0(n,u)):(en(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&ba(n),en(n),td(n,l,e,s,a)),null;case 27:if(zt(n),a=an.current,l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&ba(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return en(n),n.subtreeFlags&=-33554433,null}e=Xt.current,gr(n)?Xm(n):(e=Uv(l,s,a),n.stateNode=e,ba(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(zt(n),l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&ba(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return en(n),n.subtreeFlags&=-33554433,null}if(u=Xt.current,gr(n))Xm(n);else{var g=$o(an.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}u[Mn]=n,u[Ln]=s;e:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break e;for(;g.sibling===null;){if(g.return===null||g.return===n)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;e:switch(zn(u,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&ba(n)}}return en(n),n.subtreeFlags&=-33554433,td(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&ba(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=an.current,gr(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,l=Cn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}e[Mn]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||dv(e.nodeValue,a)),e||Va(n,!0)}else e=$o(e).createTextNode(s),e[Mn]=n,n.stateNode=e}return en(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=gr(n),a!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[Mn]=n}else Cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),e=!1}else a=df(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(li(n),n):(li(n),null);if((n.flags&128)!==0)throw Error(r(558))}return en(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=gr(n),s!==null&&s.dehydrated!==null){if(e===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Mn]=n}else Cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),l=!1}else l=df(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(li(n),n):(li(n),null)}return li(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==l&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),mc(n,n.updateQueue),en(n),null);case 4:return K(),e===null&&Id(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return _a(n.type),en(n),null;case 19:if(Af(n),s=n.memoizedState,s===null)return en(n),null;if(l=(n.flags&128)!==0,u=s.rendering,u===null)if(l)Vo(s,!1);else{if(hn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(u=ec(e),u!==null){for(n.flags|=128,Vo(s,!1),e=u.updateQueue,n.updateQueue=e,mc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Hm(a,e),a=a.sibling;return zo(n,Pn.current&1|2),bt&&va(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&xe()>wc&&(n.flags|=128,l=!0,Vo(s,!1),n.lanes=4194304)}else{if(!l)if(e=ec(u),e!==null){if(n.flags|=128,l=!0,e=e.updateQueue,n.updateQueue=e,mc(n,e),Vo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!bt)return en(n),null}else 2*xe()-s.renderingStartTime>wc&&a!==536870912&&(n.flags|=128,l=!0,Vo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(e=s.last,e!==null?e.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){e=s.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return s.rendering=e,s.tail=e.sibling,s.renderingStartTime=xe(),e.sibling=null,u=Pn.current,u=l?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||bt?zo(n,u):(a=u,tt(On,n),tt(Pn,a),Hn===null&&(Hn=n)),bt&&va(n,s.treeForkCount),e}return en(n),null;case 22:case 23:return li(n),Ef(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),a=n.updateQueue,a!==null&&mc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&dt(Us),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),_a(mn),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(r(156,n.tag))}function aM(e,n){switch(uf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return _a(mn),K(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return zt(n),null;case 31:if(n.memoizedState!==null){if(li(n),n.alternate===null)throw Error(r(340));Cs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(li(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Cs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Af(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return K(),null;case 10:return _a(n.type),null;case 22:case 23:return li(n),Ef(),e!==null&&dt(Us),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return _a(mn),null;case 25:return null;default:return null}}function p0(e,n){switch(uf(n),n.tag){case 3:_a(mn),K();break;case 26:case 27:case 5:zt(n);break;case 4:K();break;case 31:n.memoizedState!==null&&li(n);break;case 13:li(n);break;case 19:Af(n);break;case 10:_a(n.type);break;case 22:case 23:li(n),Ef(),e!==null&&dt(Us);break;case 24:_a(mn)}}function ko(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&e)===e){s=void 0;var u=a.create,g=a.inst;s=u(),g.destroy=s}a=a.next}while(a!==l)}}catch(w){Yt(n,n.return,w)}}function Qa(e,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&e)===e){var g=s.inst,w=g.destroy;if(w!==void 0){g.destroy=void 0,l=n;var B=a,ee=w;try{ee()}catch(de){Yt(l,B,de)}}}s=s.next}while(s!==u)}}catch(de){Yt(n,n.return,de)}}function m0(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{ag(n,a)}catch(s){Yt(e,e.return,s)}}}function g0(e,n,a){a.props=Fs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){Yt(e,n,s)}}function Zi(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:var l=e.stateNode,u=pa(e.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=bv(u)),s=l.ref;break;case 7:if(e.stateNode===null){var g=new hi(e);x(e.child,!1,YM,g,void 0,void 0),e.stateNode=g}s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(w){Yt(e,n,w)}}function In(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Yt(e,n,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Yt(e,n,l)}else a.current=null}function gc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Rv(e.stateNode,n[a])}function v0(e){for(var n=e.return;n!==null&&(id(n)&&Rv(e.stateNode,n.stateNode),!nd(n));)n=n.return}function jo(e){for(var n=e.return;n!==null&&(id(n)&&ZM(e.stateNode,n.stateNode),!nd(n));)n=n.return}function nd(e){return e.tag===5||e.tag===3||e.tag===27}function id(e){return e&&e.tag===7&&e.stateNode!==null}function ad(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break e;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Yt(e,e.return,l)}}function sd(e,n,a){try{var s=e.stateNode;NM(s,e.type,a,n),s[Ln]=n}catch(l){Yt(e,e.return,l)}}function x0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&as(e.type)||e.tag===4}function rd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||x0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&as(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function od(e,n,a,s){var l=e.tag;if(l===5||l===6)l=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=qi)),gc(e,s),lt=!0;else if(l!==4&&(l===27&&(gc(e,s),s=null,as(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(od(e,n,a,s),e=e.sibling;e!==null;)od(e,n,a,s),e=e.sibling}function vc(e,n,a,s){var l=e.tag;if(l===5||l===6)l=e.stateNode,n?a.insertBefore(l,n):a.appendChild(l),gc(e,s),lt=!0;else if(l!==4&&(l===27&&(gc(e,s),s=null,as(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(vc(e,n,a,s),e=e.sibling;e!==null;)vc(e,n,a,s),e=e.sibling}function _0(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);zn(n,s,a),n[Mn]=e,n[Ln]=a}catch(u){Yt(e,e.return,u)}}var xc=!1,ci=null;function S0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(xc=!0)}var Ki=null;function y0(){var e=Ki;return Ki=null,e}var $n=0;function Er(e,n,a,s,l){return $n=0,M0(e.child,n,a,s,l)}function M0(e,n,a,s,l){for(var u=!1;e!==null;){if(e.tag===5){var g=e.stateNode;if(s!==null){var w=jd(g);s.push(w),w.view&&(u=!0)}else u||jd(g).view&&(u=!0);xc=!0,yv(g,$n===0?n:n+"_"+$n,a),$n++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||M0(e.child,n,a,s,l)&&(u=!0));e=e.sibling}return u}function Qi(e,n){for(;e!==null;)e.tag===5?Mv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Qi(e.child,n)),e=e.sibling}function _c(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(_c(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ma(n.default,n.share),n!=="none"&&(Er(e,a,n,null,!1)||Qi(e.child,!1))}e=e.sibling}}function ld(e,n){if(e.tag===30){var a=e.stateNode,s=e.memoizedProps,l=pa(s,a),u=ma(s.default,a.paired?s.share:s.enter);u!=="none"?Er(e,l,u,null,!1)?(_c(e),a.paired||n||Lr(e,s.onEnter)):Qi(e.child,!1):_c(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ld(e,n),e=e.sibling;else _c(e)}function cd(e){if(ci!==null&&ci.size!==0){var n=ci;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var u=ma(a.default,a.share);if(u!=="none"&&(Er(e,s,u,null,!1)?(u=e.stateNode,l.paired=u,u.paired=l,Lr(e,a.onShare)):Qi(e.child,!1)),n.delete(s),n.size===0)break}}}cd(e)}e=e.sibling}}}function ud(e){if(e.tag===30){var n=e.memoizedProps,a=pa(n,e.stateNode),s=ci!==null?ci.get(a):void 0,l=ma(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Er(e,a,l,null,!1)?s!==void 0?(l=e.stateNode,s.paired=l,l.paired=s,ci.delete(a),Lr(e,n.onShare)):Lr(e,n.onExit):Qi(e.child,!1)),ci!==null&&cd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ud(e),e=e.sibling;else ci!==null&&cd(e)}function b0(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=pa(n,e.stateNode);n=ma(n.default,n.update),e.flags&=-5,n!=="none"&&Er(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&b0(e);e=e.sibling}}function fd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Qi(e.child,!1))}fd(e)}e=e.sibling}}function Sc(e){if(e.tag===30)e.stateNode.paired=null,Qi(e.child,!1),fd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Sc(e),e=e.sibling;else fd(e)}function E0(e){for(e=e.child;e!==null;)e.tag===30?Qi(e.child,!1):(e.subtreeFlags&33554432)!==0&&E0(e),e=e.sibling}function dd(e,n,a,s,l,u,g){for(var w=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(u!==null&&$n<u.length){var ee=u[$n],de=jd(B);(ee.view||de.view)&&(w=!0);var Ee;if(Ee=(e.flags&4)===0)if(de.clip)Ee=!0;else{Ee=ee.rect;var Q=de.rect;Ee=Ee.y!==Q.y||Ee.x!==Q.x||Ee.height!==Q.height||Ee.width!==Q.width}Ee&&(e.flags|=4),de.abs?de=!ee.abs:(ee=ee.rect,de=de.rect,de=ee.height!==de.height||ee.width!==de.width),de&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&yv(B,$n===0?a:a+"_"+$n,l),w&&(e.flags&4)!==0||(Ki===null&&(Ki=[]),Ki.push(B,$n===0?s:s+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?e.flags|=n.flags&32:dd(e,n.child,a,s,l,u,g)&&(w=!0));n=n.sibling}return w}function T0(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,s=e.stateNode,l=pa(a,s),u=ma(a.default,a.update),g;g=e.memoizedState,e.memoizedState=null,s=e;var w=e.child;$n=0,l=dd(s,w,l,l,u,g,!1),(e.flags&4)!==0&&l&&Lr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&T0(e);e=e.sibling}}var Rn=!1,jt=!1,Ji=!1,hd=!1,A0=typeof WeakSet=="function"?WeakSet:Set,Nn=null,$i=!1,Xo=!1,yc=!1,pd=!1;function sM(e,n,a){if(e=e.containerInfo,Bd=Vr,e=Nm(e),$u(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else e:{s=(s=e.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break e}var w=0,B=-1,ee=-1,de=0,Ee=0,Q=e,ce=null;t:for(;;){for(var Ve;Q!==s||u!==0&&Q.nodeType!==3||(B=w+u),Q!==g||l!==0&&Q.nodeType!==3||(ee=w+l),Q.nodeType===3&&(w+=Q.nodeValue.length),(Ve=Q.firstChild)!==null;)ce=Q,Q=Ve;for(;;){if(Q===e)break t;if(ce===s&&++de===u&&(B=w),ce===g&&++Ee===l&&(ee=w),(Ve=Q.nextSibling)!==null)break;Q=ce,ce=Q.parentNode}Q=Ve}s=B===-1||ee===-1?null:{start:B,end:ee}}else s=null}s=s||{start:0,end:0}}else s=null;for(Hd={focusedElem:e,selectionRange:s},Vr=!1,a=(a&335544064)===a,Nn=n,n=a?9270:1024;Nn!==null;){if(e=Nn,a&&(s=e.deletions,s!==null))for(u=0;u<s.length;u++)a&&ud(s[u]);if(e.alternate===null&&(e.flags&2)!==0)a&&S0(e),Mc(a);else{if(e.tag===22){if(s=e.alternate,e.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&ud(s),Mc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&S0(e),Mc(a);continue}}s=e.child,(e.subtreeFlags&n)!==0&&s!==null?(s.return=e,Nn=s):(a&&b0(e),Mc(a))}}ci=null}function Mc(e){for(;Nn!==null;){var n=Nn,a=e,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var g=Fs(n.type,l);a=u.getSnapshotBeforeUpdate(g,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(w){Yt(n,n.return,w)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Wd(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Wd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=pa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=ma(l.default,l.update),l!=="none"&&Er(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Nn=s;break}Nn=n.return}}function w0(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:ea(e,a),s&4&&ko(5,a);break;case 1:if(ea(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(g){Yt(a,a.return,g)}else{var l=Fs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(l,n,e.__reactInternalSnapshotBeforeUpdate)}catch(g){Yt(a,a.return,g)}}s&64&&m0(a),s&512&&Zi(a,a.return);break;case 3:if(ea(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{ag(e,n)}catch(g){Yt(a,a.return,g)}}break;case 27:n===null&&s&4&&_0(a);case 26:case 5:ea(e,a),n===null&&s&4&&ad(a),s&512&&Zi(a,a.return);break;case 12:ea(e,a);break;case 31:ea(e,a),s&4&&D0(e,a);break;case 13:ea(e,a),s&4&&L0(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=vM.bind(null,a),JM(e,a))));break;case 22:if(s=a.memoizedState!==null||Rn,!s){var u=n!==null&&n.memoizedState!==null||jt;n=Rn,l=jt,Rn=s,(jt=u)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Fi(e,a,s)):ea(e,a),Rn=n,jt=l}break;case 30:ea(e,a),s&512&&Zi(a,a.return);break;case 7:s&512&&Zi(a,a.return);default:ea(e,a)}}function md(e,n){for(e=e.child;e!==null;)C0(e,n),e=e.sibling}function C0(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=e.stateNode,u=e.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(B){Yt(e,e.return,B)}gd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,lt=!0}catch(B){Yt(e,e.return,B)}break;case 18:try{var w=e.stateNode;n?Sv(w,!0):Sv(e.stateNode,!1)}catch(B){Yt(e,e.return,B)}break;case 22:case 23:e.memoizedState===null&&md(e,n);break;default:md(e,n)}}function gd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,s=n;switch(a.tag){case 4:C0(a,s);break e;case 22:a.memoizedState===null&&gd(a,s);break e;default:gd(a,s)}}e=e.sibling}}function R0(e){var n=e.alternate;n!==null&&(e.alternate=null,R0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Ue(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var nn=null,ei=!1;function Ii(e,n,a){for(a=a.child;a!==null;)N0(e,n,a),a=a.sibling}function N0(e,n,a){if(at&&typeof at.onCommitFiberUnmount=="function")try{at.onCommitFiberUnmount(et,a)}catch{}switch(a.tag){case 26:jt||In(a,n),Ii(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!jt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:jt||In(a,n),jo(a);var s=nn,l=ei;as(a.type)&&(nn=a.stateNode,ei=!1),Ii(e,n,a),Ov(a.stateNode,a.type,a.memoizedProps),nn=s,ei=l;break;case 5:jt||In(a,n),jo(a);case 6:if(a.tag===6&&jo(a),s=nn,l=ei,nn=null,Ii(e,n,a),nn=s,ei=l,nn!==null)if(ei)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),lt=!0}catch(u){Yt(a,n,u)}else try{nn.removeChild(a.stateNode),lt=!0}catch(u){Yt(a,n,u)}break;case 18:nn!==null&&(ei?(e=nn,_v(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),kr(e)):_v(nn,a.stateNode));break;case 4:s=nn,l=ei,nn=a.stateNode.containerInfo,ei=!0,Ii(e,n,a),nn=s,ei=l;break;case 0:case 11:case 14:case 15:Qa(2,a,n),jt||Qa(4,a,n),Ii(e,n,a);break;case 1:jt||(In(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&g0(a,n,s)),Ii(e,n,a);break;case 21:Ii(e,n,a);break;case 22:jt=(s=jt)||a.memoizedState!==null,Ii(e,n,a),jt=s;break;case 30:In(a,n),Ii(e,n,a);break;case 7:jt||In(a,n),Ii(e,n,a);break;default:Ii(e,n,a)}}function D0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{kr(e)}catch(a){Yt(n,n.return,a)}}}function L0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{kr(e)}catch(a){Yt(n,n.return,a)}}function rM(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new A0),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new A0),n;default:throw Error(r(435,e.tag))}}function bc(e,n){var a=rM(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=xM.bind(null,e,s);s.then(l,l)}})}function qn(e,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],g=e,w=n,B=w;e:for(;B!==null;){switch(B.tag){case 27:if(as(B.type)){nn=B.stateNode,ei=!1;break e}break;case 5:nn=B.stateNode,ei=!1;break e;case 3:case 4:nn=B.stateNode.containerInfo,ei=!0;break e}B=B.return}if(nn===null)throw Error(r(160));N0(g,w,u),nn=null,ei=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)U0(n,e,a),n=n.sibling}var zi=null;function U0(e,n,a){var s=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=e.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var g=s[u];g.ref.impl=g.nextImpl}qn(n,e,a),Wn(e),l&4&&(Qa(3,e,e.return),ko(3,e),Qa(5,e,e.return));break;case 1:qn(n,e,a),Wn(e),l&512&&(jt||s===null||In(s,s.return)),l&64&&Rn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=zi,qn(n,e,a),Wn(e),l&512&&(jt||s===null||In(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=e.memoizedState,s===null)if(a===null)if(e.stateNode===null)if(Rn)e.stateNode=gv(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,l=u.ownerDocument||u;t:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Le]||s[Mn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),zn(s,n,a),s[Mn]=e,He(s),n=s;break e;case"link":if(u=Hv("link","href",l).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break t}}s=l.createElement(n),zn(s,n,a),l.head.appendChild(s);break;case"meta":if(u=Hv("meta","content",l).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break t}}s=l.createElement(n),zn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Mn]=e,He(s),n=s}e.stateNode=n}else Rn||eh(u,e.type,e.stateNode);else e.stateNode=Bv(u,a,e.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||jt||n.parentNode.removeChild(n)):l.count--,a===null?Rn||eh(u,e.type,e.stateNode):Bv(u,a,e.memoizedProps)):a===null&&e.stateNode!==null&&sd(e,e.memoizedProps,s.memoizedProps);break;case 27:qn(n,e,a),Wn(e),l&512&&(jt||s===null||In(s,s.return)),s!==null&&l&4&&sd(e,e.memoizedProps,s.memoizedProps);break;case 5:if(u=Ji,Ji=!1,qn(n,e,a),Ji=u,Wn(e),l&512&&(jt||s===null||In(s,s.return)),e.flags&32){n=e.stateNode;try{rr(n,""),lt=!0}catch(de){Yt(e,e.return,de)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,sd(e,n,s!==null?s.memoizedProps:n)),l&1024&&(hd=!0);break;case 6:if(qn(n,e,a),Wn(e),l&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,lt=!0}catch(de){Yt(e,e.return,de)}}break;case 3:if(lt=!1,Fc=null,u=zi,zi=el(n.containerInfo),qn(n,e,a),zi=u,Wn(e),l&4&&s!==null&&s.memoizedState.isDehydrated)try{kr(n.containerInfo)}catch(de){Yt(e,e.return,de)}hd&&(hd=!1,O0(e)),lt=!1;break;case 4:l=Ji,Ji=Rn,s=bs(),u=zi,zi=el(e.stateNode.containerInfo),qn(n,e,a),Wn(e),zi=u,lt&&Xo&&(yc=!0),lt=s,Ji=l;break;case 12:qn(n,e,a),Wn(e);break;case 31:qn(n,e,a),Wn(e),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bc(e,n)));break;case 13:qn(n,e,a),Wn(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Ac=xe()),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bc(e,n)));break;case 22:u=e.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var w=Rn,B=jt,ee=Ji;Rn=w||u,Ji=ee||u,jt=B||g,qn(n,e,a),jt=B,Ji=ee,Rn=w,Wn(e),l&8192&&(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||g||Rn||jt||(n=g||jt,a=Rn,s=jt,Rn=u||Rn,jt=n,Ja(e,2),Rn=a,jt=s),!u&&Ji||md(e,u)),l&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,bc(e,a))));break;case 19:qn(n,e,a),Wn(e),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bc(e,n)));break;case 30:l&512&&(jt||s===null||In(s,s.return)),l=bs(),u=Xo,g=(a&335544064)===a,w=e.memoizedProps,Xo=g&&ma(w.default,w.update)!=="none",qn(n,e,a),Wn(e),g&&s!==null&&lt&&(e.flags|=4),Xo=u,lt=l;break;case 21:break;case 7:l&512&&(jt||s===null||In(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=e);default:qn(n,e,a),Wn(e)}}function Wn(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(x0(s)){a=s;break}s=s.return}s=null;for(var l=e.return;l!==null;){if(id(l)){var u=l.stateNode;s===null?s=[u]:s.push(u)}if(nd(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var w=a.stateNode,B=rd(e);vc(e,B,w,g);break;case 5:var ee=a.stateNode;a.flags&32&&(rr(ee,""),a.flags&=-33);var de=rd(e);vc(e,de,ee,g);break;case 3:case 4:var Ee=a.stateNode.containerInfo,Q=rd(e);od(e,Q,Ee,g);break;default:throw Error(r(161))}}catch(ce){Yt(e,e.return,ce)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function O0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;O0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Vr=!0,n.reset(),Vr=!1),e=e.sibling}}function Tr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)P0(n,e),n=n.sibling;else T0(n)}function P0(e,n){var a=e.alternate;if(a===null)ld(e,!1);else switch(e.tag){case 3:if(pd=$i=!1,y0(),Tr(n,e),!$i&&!yc){if(e=Ki,e!==null)for(var s=0;s<e.length;s+=3){a=e[s];var l=e[s+1];Mv(a,e[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),pd=!0}Ki=null;break;case 5:Tr(n,e);break;case 4:s=$i,$i=!1,Tr(n,e),$i&&(yc=!0),$i=s;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?ld(e,!1):Tr(n,e));break;case 30:s=$i,l=y0(),$i=!1,Tr(n,e),$i&&(e.flags|=4);var u=e.memoizedProps,g=e.stateNode;n=pa(u,g),g=pa(a.memoizedProps,g);var w=ma(u.default,u.update);w==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=e.child,$n=0,n=dd(e,a,n,g,w,u,!0),$n!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Lr(e,e.memoizedProps.onUpdate),Ki=l):l!==null&&(l.push.apply(l,Ki),Ki=l),$i=(e.flags&32)!==0?!0:s;break;default:Tr(n,e)}}function ea(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)w0(e,n.alternate,n),n=n.sibling}function Ja(e,n){for(e=e.child;e!==null;){var a=e,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Qa(4,a,a.return),Ja(a,s);break;case 1:In(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&g0(a,a.return,l),Ja(a,s);break;case 27:(s&2)!==0&&Ov(a.stateNode,a.type,a.memoizedProps);case 5:In(a,a.return),a.tag!==5&&a.tag!==27||jo(a),Ja(a,s);break;case 6:jo(a);break;case 26:In(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||jt||l.parentNode.removeChild(l),Ja(a,s);break;case 22:a.memoizedState===null&&Ja(a,s);break;case 30:In(a,a.return),Ja(a,s);break;case 7:In(a,a.return);default:Ja(a,s)}e=e.sibling}}function Fi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=e,u=n,g=u.flags,w=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Fi(l,u,a),ko(4,u);break;case 1:if(Fi(l,u,a),s=u,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(de){Yt(s,s.return,de)}if(s=u,l=s.updateQueue,l!==null){var B=s.stateNode;try{var ee=l.shared.hiddenCallbacks;if(ee!==null)for(l.shared.hiddenCallbacks=null,l=0;l<ee.length;l++)ig(ee[l],B)}catch(de){Yt(s,s.return,de)}}w&&g&64&&m0(u),Zi(u,u.return);break;case 27:(a&2)!==0&&_0(u);case 5:u.tag!==5&&u.tag!==27||v0(u),Fi(l,u,a),w&&s===null&&g&4&&ad(u),Zi(u,u.return);break;case 6:v0(u);break;case 26:B=u.stateNode,u.memoizedState!==null||B===null||Rn||eh(el(B.ownerDocument),u.type,B),Fi(l,u,a),w&&s===null&&g&4&&ad(u),Zi(u,u.return);break;case 12:Fi(l,u,a);break;case 31:Fi(l,u,a),w&&g&4&&D0(l,u);break;case 13:Fi(l,u,a),w&&g&4&&L0(l,u);break;case 22:u.memoizedState===null&&Fi(l,u,a),Zi(u,u.return);break;case 30:Fi(l,u,a),Zi(u,u.return);break;case 7:Zi(u,u.return);default:Fi(l,u,a)}n=n.sibling}}function vd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&No(a))}function xd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&No(e))}function Ti(e,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)I0(e,n,a,s),n=n.sibling;else l&&E0(n)}function I0(e,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Sc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ti(e,n,a,s),u&2048&&ko(9,n);break;case 1:Ti(e,n,a,s);break;case 3:Ti(e,n,a,s),l&&pd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&No(u)));break;case 12:if(u&2048){Ti(e,n,a,s),u=n.stateNode;try{var g=n.memoizedProps,w=g.id,B=g.onPostCommit;typeof B=="function"&&B(w,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(ee){Yt(n,n.return,ee)}}else Ti(e,n,a,s);break;case 31:Ti(e,n,a,s);break;case 13:Ti(e,n,a,s);break;case 23:break;case 22:g=n.stateNode,w=n.alternate,n.memoizedState!==null?(l&&w!==null&&w.memoizedState===null&&Sc(w),g._visibility&2?Ti(e,n,a,s):qo(e,n)):(l&&w!==null&&w.memoizedState!==null&&Sc(n),g._visibility&2?Ti(e,n,a,s):(g._visibility|=2,Ar(e,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&vd(w,n);break;case 24:Ti(e,n,a,s),u&2048&&xd(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(Qi(u.child,!0),Qi(n.child,!0))),Ti(e,n,a,s);break;default:Ti(e,n,a,s)}}function Ar(e,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=e,g=n,w=a,B=s,ee=g.flags;switch(g.tag){case 0:case 11:case 15:Ar(u,g,w,B,l),ko(8,g);break;case 23:break;case 22:var de=g.stateNode;g.memoizedState!==null?de._visibility&2?Ar(u,g,w,B,l):qo(u,g):(de._visibility|=2,Ar(u,g,w,B,l)),l&&ee&2048&&vd(g.alternate,g);break;case 24:Ar(u,g,w,B,l),l&&ee&2048&&xd(g.alternate,g);break;default:Ar(u,g,w,B,l)}n=n.sibling}}function qo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,l=s.flags;switch(s.tag){case 22:qo(a,s),l&2048&&vd(s.alternate,s);break;case 24:qo(a,s),l&2048&&xd(s.alternate,s);break;default:qo(a,s)}n=n.sibling}}var Bs=8192;function Hs(e,n,a){if(e.subtreeFlags&Bs)for(e=e.child;e!==null;)z0(e,n,a),e=e.sibling}function z0(e,n,a){switch(e.tag){case 26:Hs(e,n,a),e.flags&Bs&&(e.memoizedState!==null?db(a,zi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&jv(a,e)));break;case 5:Hs(e,n,a),e.flags&Bs&&(e=e.stateNode,(n&335544128)===n&&jv(a,e));break;case 3:case 4:var s=zi;zi=el(e.stateNode.containerInfo),Hs(e,n,a),zi=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=Bs,Bs=16777216,Hs(e,n,a),Bs=s):Hs(e,n,a));break;case 30:if((e.flags&Bs)!==0&&(s=e.memoizedProps.name,s!=null&&s!=="auto")){var l=e.stateNode;l.paired=null,ci===null&&(ci=new Map),ci.set(s,l)}Hs(e,n,a);break;default:Hs(e,n,a)}}function F0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Wo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Nn=s,H0(s,e)}F0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)B0(e),e=e.sibling}function B0(e){switch(e.tag){case 0:case 11:case 15:Wo(e),e.flags&2048&&Qa(9,e,e.return);break;case 3:Wo(e);break;case 12:Wo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Ec(e)):Wo(e);break;default:Wo(e)}}function Ec(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Nn=s,H0(s,e)}F0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Qa(8,n,n.return),Ec(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ec(n));break;default:Ec(n)}e=e.sibling}}function H0(e,n){for(;Nn!==null;){var a=Nn;switch(a.tag){case 0:case 11:case 15:Qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:No(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Nn=s;else e:for(a=e;Nn!==null;){s=Nn;var l=s.sibling,u=s.return;if(R0(s),s===a){Nn=null;break e}if(l!==null){l.return=u,Nn=l;break e}Nn=u}}}var oM={getCacheForType:function(e){var n=Un(mn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Un(mn).controller.signal}},lM=typeof WeakMap=="function"?WeakMap:Map,Gt=0,Jt=null,Et=null,wt=0,Wt=0,ui=null,$a=!1,wr=!1,_d=!1,Ea=0,hn=0,es=0,Gs=0,Tc=0,fi=0,Cr=0,Yo=null,ti=null,Sd=!1,Ac=0,G0=0,wc=1/0,Cc=null,ts=null,ln=0,Bi=null,Vs=null,ta=0,yd=0,Md=null,V0=null,Rr=null,Nr=null,Dr=null,Zo=0,Rc=null;function di(){return(Gt&2)!==0&&wt!==0?wt&-wt:ue.T!==null?Ld():xo()}function k0(){if(fi===0)if((wt&536870912)===0||bt){var e=si;si<<=1,(si&3932160)===0&&(si=262144),fi=e}else fi=536870912;return e=On.current,e!==null&&(e.flags|=32),fi}function Lr(e,n){if(n!=null){var a=e.stateNode,s=a.ref;s===null&&(s=a.ref=bv(pa(e.memoizedProps,a))),Nr===null&&(Nr=[]),Nr.push(n.bind(null,s))}}function ni(e,n,a){(e===Jt&&(Wt===2||Wt===9)||e.cancelPendingCommit!==null)&&(Ur(e,0),ns(e,wt,fi,!1)),Ia(e,a),((Gt&2)===0||e!==Jt)&&(e===Jt&&((Gt&2)===0&&(Gs|=a),hn===4&&ns(e,wt,fi,!1)),na(e))}function j0(e,n,a){if((Gt&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Pa(e,n),l=s?fM(e,n):Ed(e,n,!0),u=s;do{if(l===0){wr&&!s&&ns(e,n,0,!1);break}else{if(a=e.current.alternate,u&&!cM(a)){l=Ed(e,n,!1),u=!1;continue}if(l===2){if(u=n,e.errorRecoveryDisabledLanes&u)var g=0;else g=e.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;e:{var w=e;l=Yo;var B=w.current.memoizedState.isDehydrated;if(B&&(Ur(w,g).flags|=256),g=Ed(w,g,!1),g!==2&&g!==6){if(_d&&!B){w.errorRecoveryDisabledLanes|=u,Gs|=u,l=4;break e}u=ti,ti=l,u!==null&&(ti===null?ti=u:ti.push.apply(ti,u))}l=g}if(u=!1,l!==2)continue}}if(l===1){Ur(e,0),ns(e,n,0,!0);break}e:{switch(s=e,u=l,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ns(s,n,fi,!$a);break e;case 2:ti=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Ac+300-xe(),10<l)){if(ns(s,n,fi,!$a),er(s,0,!0)!==0)break e;ta=n,s.timeoutHandle=kd(X0.bind(null,s,a,ti,Cc,Sd,n,fi,Gs,Cr,$a,u,"Throttled",-0,0),l);break e}X0(s,a,ti,Cc,Sd,n,fi,Gs,Cr,$a,u,null,-0,0)}}break}while(!0);na(e)}function X0(e,n,a,s,l,u,g,w,B,ee,de,Ee,Q,ce){e.timeoutHandle=-1;var Ve=n.subtreeFlags,Je=(u&335544064)===u;if(Ee=null,(Je||Ve&8192||(Ve&16785408)===16785408)&&(Ee={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},ci=null,z0(n,u,Ee),Je&&(Ve=Ee,Je=e.containerInfo,Je=(Je.nodeType===9?Je:Je.ownerDocument).__reactViewTransition,Je!=null&&(Ve.count++,Ve.waitingForViewTransition=!0,Ve=il.bind(Ve),Je.finished.then(Ve,Ve))),Ve=(u&62914560)===u?Ac-xe():(u&4194048)===u?G0-xe():0,Ve=hb(Ee,Ve),Ve!==null)){ta=u,e.cancelPendingCommit=Ve($0.bind(null,e,n,u,a,s,l,g,w,B,ee,de,Ee,null,Q,ce)),ns(e,u,g,!ee);return}$0(e,n,u,a,s,l,g,w,B,ee,de,Ee)}function cM(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],u=l.getSnapshot;l=l.value;try{if(!oi(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ns(e,n,a,s){n=po(e,n),n&=~Tc,n&=~Gs,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var l=n;0<l;){var u=31-Ye(l),g=1<<u;s[u]=-1,l&=~g}a!==0&&mo(e,a,n)}function Nc(){return(Gt&6)===0?(Ko(0),!1):!0}function bd(){if(Et!==null){if(Wt===0)var e=Et.return;else e=Et,xa=Rs=null,Df(e),_r=null,Uo=0,e=Et;for(;e!==null;)p0(e.alternate,e),e=e.return;Et=null}}function Ur(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,UM(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ta=0,bd(),Jt=e,Et=a=ga(e.current,null),wt=n,Wt=0,ui=null,$a=!1,wr=Pa(e,n),_d=!1,Cr=fi=Tc=Gs=es=hn=0,ti=Yo=null,Sd=!1,Ea=po(e,n),Fl(),a}function q0(e,n){vt=null,ue.H=cc,n===xr||n===Zl?(n=$m(),Wt=3):n===xf?(n=$m(),Wt=4):Wt=n===qf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ui=n,Et===null&&(hn=1,uc(e,yi(n,e.current)))}function W0(){var e=On.current;return e===null?!0:(wt&4194048)===wt?Hn===null:(wt&62914560)===wt||(wt&536870912)!==0?e===Hn:!1}function Y0(){var e=ue.H;return ue.H=cc,e===null?cc:e}function Z0(){var e=ue.A;return ue.A=oM,e}function Dc(){hn=4,$a||(wt&4194048)!==wt&&On.current!==null||(wr=!0),(es&134217727)===0&&(Gs&134217727)===0||Jt===null||ns(Jt,wt,fi,!1)}function Ed(e,n,a){var s=Gt;Gt|=2;var l=Y0(),u=Z0();(Jt!==e||wt!==n)&&(Cc=null,Ur(e,n)),n=!1;var g=hn;e:do try{if(Wt!==0&&Et!==null){var w=Et,B=ui;switch(Wt){case 8:bd(),g=6;break e;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var ee=Wt;if(Wt=0,ui=null,Or(e,w,B,ee),a&&wr){g=0;break e}break;default:ee=Wt,Wt=0,ui=null,Or(e,w,B,ee)}}uM(),g=hn;break}catch(de){q0(e,de)}while(!0);return n&&e.shellSuspendCounter++,xa=Rs=null,Gt=s,ue.H=l,ue.A=u,Et===null&&(Jt=null,wt=0,Fl()),g}function uM(){for(;Et!==null;)K0(Et)}function fM(e,n){var a=Gt;Gt|=2;var s=Y0(),l=Z0();Jt!==e||wt!==n?(Cc=null,wc=xe()+500,Ur(e,n)):wr=Pa(e,n);e:do try{if(Wt!==0&&Et!==null){n=Et;var u=ui;t:switch(Wt){case 1:Wt=0,ui=null,Or(e,n,u,1);break;case 2:case 9:if(Qm(u)){Wt=0,ui=null,Q0(n);break}n=function(){Wt!==2&&Wt!==9||Jt!==e||(Wt=7),na(e)},u.then(n,n);break e;case 3:Wt=7;break e;case 4:Wt=5;break e;case 7:Qm(u)?(Wt=0,ui=null,Q0(n)):(Wt=0,ui=null,Or(e,n,u,7));break;case 5:var g=null;switch(Et.tag){case 26:g=Et.memoizedState;case 5:case 27:var w=Et;if(g?Vv(g):w.stateNode.complete){Wt=0,ui=null;var B=w.sibling;if(B!==null)Et=B;else{var ee=w.return;ee!==null?(Et=ee,Lc(ee)):Et=null}break t}}Wt=0,ui=null,Or(e,n,u,5);break;case 6:Wt=0,ui=null,Or(e,n,u,6);break;case 8:bd(),hn=6;break e;default:throw Error(r(462))}}dM();break}catch(de){q0(e,de)}while(!0);return xa=Rs=null,ue.H=s,ue.A=l,Gt=a,Et!==null?0:(Jt=null,wt=0,Fl(),hn)}function dM(){for(;Et!==null&&!Oe();)K0(Et)}function K0(e){var n=d0(e.alternate,e,Ea);e.memoizedProps=e.pendingProps,n===null?Lc(e):Et=n}function Q0(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=s0(a,n,n.pendingProps,n.type,void 0,wt);break;case 11:n=s0(a,n,n.pendingProps,n.type.render,n.ref,wt);break;case 5:Df(n);var s=n;s===Cn&&(bt?(jl(s),s.tag===5&&s.stateNode!=null&&($t=s.stateNode)):(jl(s),bt=!0));default:p0(a,n),n=Et=Hm(n,Ea),n=d0(a,n,Ea)}e.memoizedProps=e.pendingProps,n===null?Lc(e):Et=n}function Or(e,n,a,s){xa=Rs=null,Df(n),_r=null,Uo=0;var l=n.return;try{if($y(e,l,n,a,wt)){hn=1,uc(e,yi(a,e.current)),Et=null;return}}catch(u){if(l!==null)throw Et=l,u;hn=1,uc(e,yi(a,e.current)),Et=null;return}n.flags&32768?(bt||s===1?e=!0:wr||(wt&536870912)!==0?e=!1:($a=e=!0,(s===2||s===9||s===3||s===6)&&(s=On.current,s!==null&&s.tag===13&&(s.flags|=16384))),J0(n,e)):Lc(n)}function Lc(e){var n=e;do{if((n.flags&32768)!==0){J0(n,$a);return}e=n.return;var a=iM(n.alternate,n,Ea);if(a!==null){Et=a;return}if(n=n.sibling,n!==null){Et=n;return}Et=n=e}while(n!==null);hn===0&&(hn=5)}function J0(e,n){do{var a=aM(e.alternate,e);if(a!==null){a.flags&=32767,Et=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Et=e;return}Et=e=a}while(e!==null);hn=6,Et=null}function $0(e,n,a,s,l,u,g,w,B,ee,de,Ee){e.cancelPendingCommit=null;do Uc();while(ln!==0);if((Gt&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));e===Jt&&(Et=Jt=null,wt=0),Vs=n,Bi=e,ta=a,Md=l,V0=s,hM(e,n,a,g,w,B,Ee)}}function hM(e,n,a,s,l,u,g){var w=n.lanes|n.childLanes;if(yd=w,w|=sf,ir(e,a,w,s,l,u),Nr=null,(a&335544064)===a?(Dr=Gy(e),s=10262):(Dr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(e.callbackNode=null,e.callbackPriority=0,_M(Se,function(){return Cd(),null})):(e.callbackNode=null,e.callbackPriority=0),xc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=ue.T,ue.T=null,l=Ae.p,Ae.p=2,u=Gt,Gt|=4;try{sM(e,n,a)}finally{Gt=u,Ae.p=l,ue.T=s}}ln=1,xc?Rr=BM(g,e.containerInfo,Dr,Td,Ad,mM,wd,Cd,pM):(Td(),Ad(),wd())}function pM(e){if(ln!==0){var n=Bi.onRecoverableError;n(e,{componentStack:null})}}function mM(){ln===3&&(ln=0,P0(Vs,Bi),ln=4)}function Td(){if(ln===1){ln=0;var e=Bi,n=Vs,a=ta,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=ue.T,ue.T=null;var l=Ae.p;Ae.p=2;var u=Gt;Gt|=4;try{Xo=yc=!1,U0(n,e,a),a=Hd;var g=Nm(e.containerInfo),w=a.focusedElem,B=a.selectionRange;if(g!==w&&w&&w.ownerDocument&&Rm(w.ownerDocument.documentElement,w)){if(B!==null&&$u(w)){var ee=B.start,de=B.end;if(de===void 0&&(de=ee),"selectionStart"in w)w.selectionStart=ee,w.selectionEnd=Math.min(de,w.value.length);else{var Ee=w.ownerDocument||document,Q=Ee&&Ee.defaultView||window;if(Q.getSelection){var ce=Q.getSelection(),Ve=w.textContent.length,Je=Math.min(B.start,Ve),xt=B.end===void 0?Je:Math.min(B.end,Ve);!ce.extend&&Je>xt&&(g=xt,xt=Je,Je=g);var $=Cm(w,Je),q=Cm(w,xt);if($&&q&&(ce.rangeCount!==1||ce.anchorNode!==$.node||ce.anchorOffset!==$.offset||ce.focusNode!==q.node||ce.focusOffset!==q.offset)){var ie=Ee.createRange();ie.setStart($.node,$.offset),ce.removeAllRanges(),Je>xt?(ce.addRange(ie),ce.extend(q.node,q.offset)):(ie.setEnd(q.node,q.offset),ce.addRange(ie))}}}}for(Ee=[],ce=w;ce=ce.parentNode;)ce.nodeType===1&&Ee.push({element:ce,left:ce.scrollLeft,top:ce.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<Ee.length;w++){var be=Ee[w];be.element.scrollLeft=be.left,be.element.scrollTop=be.top}}Vr=!!Bd,Hd=Bd=null}finally{Gt=u,Ae.p=l,ue.T=s}}e.current=n,ln=2}}function Ad(){if(ln===2){ln=0;var e=Bi,n=Vs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=ue.T,ue.T=null;var s=Ae.p;Ae.p=2;var l=Gt;Gt|=4;try{w0(e,n.alternate,n)}finally{Gt=l,Ae.p=s,ue.T=a}}ln=3}}function wd(){if(ln===4||ln===3){ln=0;var e=Rr;Rr=null,Be();var n=Bi,a=Vs,s=ta,l=V0,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?ln=5:(ln=0,Vs=Bi=null,ev(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ts=null),ar(s),a=a.stateNode,at&&typeof at.onCommitFiberRoot=="function")try{at.onCommitFiberRoot(et,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=ue.T,u=Ae.p,Ae.p=2,ue.T=null;try{for(var g=n.onRecoverableError,w=0;w<l.length;w++){var B=l[w];g(B.value,{componentStack:B.stack})}}finally{ue.T=a,Ae.p=u}}if(l=Nr,g=Dr,Dr=null,l!==null&&(Nr=null,g===null&&(g=[]),e!==null))for(B=0;B<l.length;B++)a=(0,l[B])(g),a!==void 0&&e.finished.finally(a);(ta&3)!==0&&Uc(),na(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Rc?Zo++:(Zo=0,Rc=n):(Zo=0,Rc=null),Ko(0)}}function ev(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,No(n)))}function Uc(){return Rr!==null&&(Rr.skipTransition(),Rr=null),Td(),Ad(),wd(),Cd()}function Cd(){if(ln!==5)return!1;var e=Bi,n=yd;yd=0;var a=ar(ta),s=ue.T,l=Ae.p;try{Ae.p=32>a?32:a,ue.T=null,a=Md,Md=null;var u=Bi,g=ta;if(ln=0,Vs=Bi=null,ta=0,(Gt&6)!==0)throw Error(r(331));var w=Gt;if(Gt|=4,B0(u.current),I0(u,u.current,g,a),Gt=w,Ko(0,!1),at&&typeof at.onPostCommitFiberRoot=="function")try{at.onPostCommitFiberRoot(et,u)}catch{}return!0}finally{Ae.p=l,ue.T=s,ev(e,n)}}function tv(e,n,a){n=yi(a,n),n=Xf(e.stateNode,n,2),e=Wa(e,n,2),e!==null&&(Ia(e,2),na(e))}function Yt(e,n,a){if(e.tag===3)tv(e,e,a);else for(;n!==null;){if(n.tag===3){tv(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ts===null||!ts.has(s))){e=yi(a,e),a=Qg(2),s=Wa(n,a,2),s!==null&&(Jg(a,s,n,e),Ia(s,2),na(s));break}}n=n.return}}function Rd(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new lM;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(_d=!0,l.add(a),e=gM.bind(null,e,n,a),n.then(e,e))}function gM(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Jt===e&&(wt&a)===a&&((hn===4||hn===3&&(wt&62914560)===wt&&300>xe()-Ac)&&(Gt&2)===0?Ur(e,0):Tc|=a,Cr===wt&&(Cr=0)),na(e)}function nv(e,n){n===0&&(n=tr()),e=As(e,n),e!==null&&(Ia(e,n),na(e))}function vM(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),nv(e,a)}function xM(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),nv(e,a)}function _M(e,n){return Ne(e,n)}var Pr=null,Ir=null,Nd=!1,Oc=!1,Dd=!1,is=0;function na(e){e!==Ir&&e.next===null&&(Ir===null?Pr=Ir=e:Ir=Ir.next=e),Oc=!0,Nd||(Nd=!0,yM())}function Ko(e,n){if(!Dd&&Oc){Dd=!0;do for(var a=!1,s=Pr;s!==null;){if(e!==0){var l=s.pendingLanes;if(l===0)var u=0;else{var g=s.suspendedLanes,w=s.pingedLanes;u=(1<<31-Ye(42|e)+1)-1,u&=l&~(g&~w),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,rv(s,u))}else u=wt,u=er(s,s===Jt?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Pa(s,u)||(a=!0,rv(s,u));s=s.next}while(a);Dd=!1}}function SM(){iv()}function iv(){Oc=Nd=!1;var e=0;is!==0&&LM()&&(e=is);for(var n=xe(),a=null,s=Pr;s!==null;){var l=s.next,u=av(s,n);u===0?(s.next=null,a===null?Pr=l:a.next=l,l===null&&(Ir=a)):(a=s,(e!==0||(u&3)!==0)&&(Oc=!0)),s=l}ln!==0&&ln!==5||Ko(e),is!==0&&(is=0)}function av(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,l=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var g=31-Ye(u),w=1<<g,B=l[g];B===-1?((w&a)===0||(w&s)!==0)&&(l[g]=fa(w,n)):B<=n&&(e.expiredLanes|=w),u&=~w}if(n=Jt,a=wt,a=er(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(Wt===2||Wt===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&Te(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Pa(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&Te(s),ar(a)){case 2:case 8:a=H;break;case 32:a=Se;break;case 268435456:a=Ie;break;default:a=Se}return s=sv.bind(null,e),a=Ne(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&Te(s),e.callbackPriority=2,e.callbackNode=null,2}function sv(e,n){if(ln!==0&&ln!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Uc()&&e.callbackNode!==a)return null;var s=wt;return s=er(e,e===Jt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(j0(e,s,n),av(e,xe()),e.callbackNode!=null&&e.callbackNode===a?sv.bind(null,e):null)}function rv(e,n){if(Uc())return null;j0(e,n,!0)}function yM(){OM(function(){(Gt&6)!==0?Ne(Pe,SM):iv()})}function Ld(){if(is===0){var e=Ls;e===0&&(e=sn,sn<<=1,(sn&261888)===0&&(sn=256)),is=e}return is}function ov(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Nl(e)}function MM(e,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var u=ov((l[Ln]||null).action),g=s.submitter;g&&(n=(n=g[Ln]||null)?ov(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var w=new Ol("action","action",null,s,l);e.push({event:w,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(is!==0){var B=new FormData(l,g);Hf(a,{pending:!0,data:B,method:l.method,action:u},null,B)}}else typeof u=="function"&&(w.preventDefault(),B=new FormData(l,g),Hf(a,{pending:!0,data:B,method:l.method,action:u},u,B))},currentTarget:l}]})}}for(var Ud=0;Ud<af.length;Ud++){var Od=af[Ud],bM=Od.toLowerCase(),EM=Od[0].toUpperCase()+Od.slice(1);Pi(bM,"on"+EM)}Pi(Um,"onAnimationEnd"),Pi(Om,"onAnimationIteration"),Pi(Pm,"onAnimationStart"),Pi("dblclick","onDoubleClick"),Pi("focusin","onFocus"),Pi("focusout","onBlur"),Pi(Uy,"onTransitionRun"),Pi(Oy,"onTransitionStart"),Pi(Py,"onTransitionCancel"),Pi(Im,"onTransitionEnd"),on("onMouseEnter",["mouseout","mouseover"]),on("onMouseLeave",["mouseout","mouseover"]),on("onPointerEnter",["pointerout","pointerover"]),on("onPointerLeave",["pointerout","pointerover"]),Ut("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ut("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ut("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ut("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ut("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ut("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),TM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qo));function lv(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],l=s.event;s=s.listeners;e:{var u=void 0;if(n)for(var g=s.length-1;0<=g;g--){var w=s[g],B=w.instance,ee=w.currentTarget;if(w=w.listener,B!==u&&l.isPropagationStopped())break e;u=w,l.currentTarget=ee;try{u(l)}catch(de){zl(de)}l.currentTarget=null,u=B}else for(g=0;g<s.length;g++){if(w=s[g],B=w.instance,ee=w.currentTarget,w=w.listener,B!==u&&l.isPropagationStopped())break e;u=w,l.currentTarget=ee;try{u(l)}catch(de){zl(de)}l.currentTarget=null,u=B}}}}function Tt(e,n){var a=n[X];a===void 0&&(a=n[X]=new Set);var s=e+"__bubble";a.has(s)||(cv(n,e,2,!1),a.add(s))}function Pd(e,n,a){var s=0;n&&(s|=4),cv(a,e,s,n)}var Pc="_reactListening"+Math.random().toString(36).slice(2);function Id(e){if(!e[Pc]){e[Pc]=!0,rn.forEach(function(a){a!=="selectionchange"&&(TM.has(a)||Pd(a,!1,e),Pd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Pc]||(n[Pc]=!0,Pd("selectionchange",!1,n))}}function cv(e,n,a,s){switch(Jv(n)){case 2:var l=vb;break;case 8:l=xb;break;default:l=nh}a=l.bind(null,n,a,e),l=void 0,!ku||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?e.addEventListener(n,a,{capture:!0,passive:l}):e.addEventListener(n,a,!0):l!==void 0?e.addEventListener(n,a,{passive:l}):e.addEventListener(n,a,!1)}function zd(e,n,a,s,l){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var w=s.stateNode.containerInfo;if(w===l)break;if(g===4)for(g=s.return;g!==null;){var B=g.tag;if((B===3||B===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;w!==null;){if(g=Ge(w),g===null)return;if(B=g.tag,B===5||B===6||B===26||B===27){s=u=g;continue e}w=w.parentNode}}s=s.return}cm(function(){var ee=u,de=Gu(a),Ee=[];e:{var Q=zm.get(e);if(Q!==void 0){var ce=Ol,Ve=e;switch(e){case"keypress":if(Ll(a)===0)break e;case"keydown":case"keyup":ce=cy;break;case"focusin":Ve="focus",ce=Wu;break;case"focusout":Ve="blur",ce=Wu;break;case"beforeblur":case"afterblur":ce=Wu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ce=dm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ce=QS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ce=py;break;case Um:case Om:case Pm:ce=ey;break;case Im:ce=gy;break;case"scroll":case"scrollend":ce=ZS;break;case"wheel":ce=xy;break;case"copy":case"cut":case"paste":ce=ny;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ce=pm;break;case"submit":ce=dy;break;case"toggle":case"beforetoggle":ce=Sy}var Je=(n&4)!==0,xt=!Je&&(e==="scroll"||e==="scrollend"),$=Je?Q!==null?Q+"Capture":null:Q;Je=[];for(var q=ee,ie;q!==null;){var be=q;if(ie=be.stateNode,be=be.tag,be!==5&&be!==26&&be!==27||ie===null||$===null||(be=_o(q,$),be!=null&&Je.push(Jo(q,be,ie))),xt)break;q=q.return}0<Je.length&&(Q=new ce(Q,Ve,null,a,de),Ee.push({event:Q,listeners:Je}))}}if((n&7)===0){e:{if(ce=e==="mouseover"||e==="pointerover",Q=e==="mouseout"||e==="pointerout",ce&&a!==Hu&&(Ve=a.relatedTarget||a.fromElement)&&(Ge(Ve)||Ve[C]))break e;(Q||ce)&&(Ve=de.window===de?de:(ce=de.ownerDocument)?ce.defaultView||ce.parentWindow:window,Q?(ce=a.relatedTarget||a.toElement,Q=ee,ce=ce?Ge(ce):null,ce!==null&&(xt=f(ce),Je=ce.tag,ce!==xt||Je!==5&&Je!==27&&Je!==6)&&(ce=null)):(Q=null,ce=ee),Q!==ce&&(Je=dm,be="onMouseLeave",$="onMouseEnter",q="mouse",(e==="pointerout"||e==="pointerover")&&(Je=pm,be="onPointerLeave",$="onPointerEnter",q="pointer"),xt=Q==null?Ve:rt(Q),ie=ce==null?Ve:rt(ce),Ve=new Je(be,q+"leave",Q,a,de),Ve.target=xt,Ve.relatedTarget=ie,be=null,Ge(de)===ee&&(Je=new Je($,q+"enter",ce,a,de),Je.target=ie,Je.relatedTarget=xt,be=Je),xt=be,Je=Q&&ce?z(Q,ce,AM):null,Q!==null&&uv(Ee,Ve,Q,Je,!1),ce!==null&&xt!==null&&uv(Ee,xt,ce,Je,!0)))}e:{if(Q=ee?rt(ee):window,ce=Q.nodeName&&Q.nodeName.toLowerCase(),ce==="select"||ce==="input"&&Q.type==="file")var Ze=Mm;else if(Sm(Q))if(bm)Ze=Ny;else{Ze=Cy;var Ct=wy}else ce=Q.nodeName,!ce||ce.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?ee&&Bu(ee.elementType)&&(Ze=Mm):Ze=Ry;if(Ze&&(Ze=Ze(e,ee))){ym(Ee,Ze,a,de);break e}Ct&&Ct(e,Q,ee)}switch(Ct=ee?rt(ee):window,e){case"focusin":(Sm(Ct)||Ct.contentEditable==="true")&&(ur=Ct,ef=ee,wo=null);break;case"focusout":wo=ef=ur=null;break;case"mousedown":tf=!0;break;case"contextmenu":case"mouseup":case"dragend":tf=!1,Dm(Ee,a,de);break;case"selectionchange":if(Ly)break;case"keydown":case"keyup":Dm(Ee,a,de)}var it;if(Zu)e:{switch(e){case"compositionstart":var ot="onCompositionStart";break e;case"compositionend":ot="onCompositionEnd";break e;case"compositionupdate":ot="onCompositionUpdate";break e}ot=void 0}else cr?xm(e,a)&&(ot="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ot="onCompositionStart");ot&&(mm&&a.locale!=="ko"&&(cr||ot!=="onCompositionStart"?ot==="onCompositionEnd"&&cr&&(it=um()):(Fa=de,ju="value"in Fa?Fa.value:Fa.textContent,cr=!0)),Ct=Ic(ee,ot),0<Ct.length&&(ot=new hm(ot,e,null,a,de),Ee.push({event:ot,listeners:Ct}),it?ot.data=it:(it=_m(a),it!==null&&(ot.data=it)))),(it=My?by(e,a):Ey(e,a))&&(ot=Ic(ee,"onBeforeInput"),0<ot.length&&(Ct=new hm("onBeforeInput","beforeinput",null,a,de),Ee.push({event:Ct,listeners:ot}),Ct.data=it)),MM(Ee,e,ee,a,de)}lv(Ee,n)})}function Jo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Ic(e,n){for(var a=n+"Capture",s=[];e!==null;){var l=e,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=_o(e,a),l!=null&&s.unshift(Jo(e,l,u)),l=_o(e,n),l!=null&&s.push(Jo(e,l,u))),e.tag===3)return s;e=e.return}return[]}function AM(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function uv(e,n,a,s,l){for(var u=n._reactName,g=[];a!==null&&a!==s;){var w=a,B=w.alternate,ee=w.stateNode;if(w=w.tag,B!==null&&B===s)break;w!==5&&w!==26&&w!==27||ee===null||(B=ee,l?(ee=_o(a,u),ee!=null&&g.unshift(Jo(a,ee,B))):l||(ee=_o(a,u),ee!=null&&g.push(Jo(a,ee,B)))),a=a.return}g.length!==0&&e.push({event:n,listeners:g})}var wM=/\r\n?/g,CM=/\u0000|\uFFFD/g;function fv(e){return(typeof e=="string"?e:""+e).replace(wM,`
`).replace(CM,"")}function dv(e,n){return n=fv(n),fv(e)===n}function Zt(e,n,a,s,l,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||rr(e,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&rr(e,""+s);else return;break;case"className":vi(e,"class",s);break;case"tabIndex":vi(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":vi(e,a,s);break;case"style":om(e,s,u);return;case"data":if(n!=="object"){vi(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Nl(s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Zt(e,n,"name",l.name,l,null),Zt(e,n,"formEncType",l.formEncType,l,null),Zt(e,n,"formMethod",l.formMethod,l,null),Zt(e,n,"formTarget",l.formTarget,l,null)):(Zt(e,n,"encType",l.encType,l,null),Zt(e,n,"method",l.method,l,null),Zt(e,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Nl(s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=qi);return;case"onScroll":s!=null&&Tt("scroll",e);return;case"onScrollEnd":s!=null&&Tt("scrollend",e);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=Nl(s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":Tt("beforetoggle",e),Tt("toggle",e),ri(e,"popover",s);break;case"xlinkActuate":mt(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":mt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":mt(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":mt(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":mt(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":mt(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":mt(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":mt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":mt(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ri(e,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=WS.get(a)||a,ri(e,a,s);else return}lt=!0}function Fd(e,n,a,s,l,u){switch(a){case"style":om(e,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof s=="string")rr(e,s);else if(typeof s=="number"||typeof s=="bigint")rr(e,""+s);else return;break;case"onScroll":s!=null&&Tt("scroll",e);return;case"onScrollEnd":s!=null&&Tt("scrollend",e);return;case"onClick":s!=null&&(e.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!qt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=e[Ln]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(u,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(u,s,l);break e}lt=!0,a in e?e[a]=s:s===!0?e.setAttribute(a,""):ri(e,a,s)}return}lt=!0}function zn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Tt("error",e),Tt("load",e);var s=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Zt(e,n,u,g,a,null)}}l&&Zt(e,n,"srcSet",a.srcSet,a,null),s&&Zt(e,n,"src",a.src,a,null);return;case"input":Tt("invalid",e);var w=u=g=l=null,B=null,ee=null;for(s in a)if(a.hasOwnProperty(s)){var de=a[s];if(de!=null)switch(s){case"name":l=de;break;case"type":g=de;break;case"checked":B=de;break;case"defaultChecked":ee=de;break;case"value":u=de;break;case"defaultValue":w=de;break;case"children":case"dangerouslySetInnerHTML":if(de!=null)throw Error(r(137,n));break;default:Zt(e,n,s,de,a,null)}}im(e,u,w,B,ee,g,l,!1);return;case"select":Tt("invalid",e),s=g=u=null;for(l in a)if(a.hasOwnProperty(l)&&(w=a[l],w!=null))switch(l){case"value":u=w;break;case"defaultValue":g=w;break;case"multiple":s=w;default:Zt(e,n,l,w,a,null)}n=u,a=g,e.multiple=!!s,n!=null?sr(e,!!s,n,!1):a!=null&&sr(e,!!s,a,!0);return;case"textarea":Tt("invalid",e),u=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(w=a[g],w!=null))switch(g){case"value":s=w;break;case"defaultValue":l=w;break;case"children":u=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(r(91));break;default:Zt(e,n,g,w,a,null)}sm(e,s,l,u);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(s=a[B],s!=null))switch(B){case"selected":e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Zt(e,n,B,s,a,null)}return;case"dialog":Tt("beforetoggle",e),Tt("toggle",e),Tt("cancel",e),Tt("close",e);break;case"iframe":case"object":Tt("load",e);break;case"video":case"audio":for(s=0;s<Qo.length;s++)Tt(Qo[s],e);break;case"image":Tt("error",e),Tt("load",e);break;case"details":Tt("toggle",e);break;case"embed":case"source":case"link":Tt("error",e),Tt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ee in a)if(a.hasOwnProperty(ee)&&(s=a[ee],s!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Zt(e,n,ee,s,a,null)}return;default:if(Bu(n)){for(de in a)a.hasOwnProperty(de)&&(s=a[de],s!==void 0&&Fd(e,n,de,s,a,void 0));return}}for(w in a)a.hasOwnProperty(w)&&(s=a[w],s!=null&&Zt(e,n,w,s,a,null))}var RM={};function NM(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,g=null,w=null,B=null,ee=null,de=null;for(ce in a){var Ee=a[ce];if(a.hasOwnProperty(ce)&&Ee!=null)switch(ce){case"checked":break;case"value":break;case"defaultValue":B=Ee;default:s.hasOwnProperty(ce)||Zt(e,n,ce,null,s,Ee)}}for(var Q in s){var ce=s[Q];if(Ee=a[Q],s.hasOwnProperty(Q)&&(ce!=null||Ee!=null))switch(Q){case"type":ce!==Ee&&(lt=!0),u=ce;break;case"name":ce!==Ee&&(lt=!0),l=ce;break;case"checked":ce!==Ee&&(lt=!0),ee=ce;break;case"defaultChecked":ce!==Ee&&(lt=!0),de=ce;break;case"value":ce!==Ee&&(lt=!0),g=ce;break;case"defaultValue":ce!==Ee&&(lt=!0),w=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(r(137,n));break;default:ce!==Ee&&Zt(e,n,Q,ce,s,Ee)}}zu(e,g,w,B,ee,de,u,l);return;case"select":ce=g=w=Q=null;for(u in a)if(B=a[u],a.hasOwnProperty(u)&&B!=null)switch(u){case"value":break;case"multiple":ce=B;default:s.hasOwnProperty(u)||Zt(e,n,u,null,s,B)}for(l in s)if(u=s[l],B=a[l],s.hasOwnProperty(l)&&(u!=null||B!=null))switch(l){case"value":u!==B&&(lt=!0),Q=u;break;case"defaultValue":u!==B&&(lt=!0),w=u;break;case"multiple":u!==B&&(lt=!0),g=u;default:u!==B&&Zt(e,n,l,u,s,B)}n=w,a=g,s=ce,Q!=null?sr(e,!!a,Q,!1):!!s!=!!a&&(n!=null?sr(e,!!a,n,!0):sr(e,!!a,a?[]:"",!1));return;case"textarea":ce=Q=null;for(w in a)if(l=a[w],a.hasOwnProperty(w)&&l!=null&&!s.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Zt(e,n,w,null,s,l)}for(g in s)if(l=s[g],u=a[g],s.hasOwnProperty(g)&&(l!=null||u!=null))switch(g){case"value":l!==u&&(lt=!0),Q=l;break;case"defaultValue":l!==u&&(lt=!0),ce=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==u&&Zt(e,n,g,l,s,u)}am(e,Q,ce);return;case"option":for(var Ve in a)if(Q=a[Ve],a.hasOwnProperty(Ve)&&Q!=null&&!s.hasOwnProperty(Ve))switch(Ve){case"selected":e.selected=!1;break;default:Zt(e,n,Ve,null,s,Q)}for(B in s)if(Q=s[B],ce=a[B],s.hasOwnProperty(B)&&Q!==ce&&(Q!=null||ce!=null))switch(B){case"selected":Q!==ce&&(lt=!0),e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol";break;default:Zt(e,n,B,Q,s,ce)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Je in a)Q=a[Je],a.hasOwnProperty(Je)&&Q!=null&&!s.hasOwnProperty(Je)&&Zt(e,n,Je,null,s,Q);for(ee in s)if(Q=s[ee],ce=a[ee],s.hasOwnProperty(ee)&&Q!==ce&&(Q!=null||ce!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(r(137,n));break;default:Zt(e,n,ee,Q,s,ce)}return;default:if(Bu(n)){for(var xt in a)Q=a[xt],a.hasOwnProperty(xt)&&Q!==void 0&&!s.hasOwnProperty(xt)&&Fd(e,n,xt,void 0,s,Q);for(de in s)Q=s[de],ce=a[de],!s.hasOwnProperty(de)||Q===ce||Q===void 0&&ce===void 0||Fd(e,n,de,Q,s,ce);return}}for(var $ in a)Q=a[$],a.hasOwnProperty($)&&Q!=null&&!s.hasOwnProperty($)&&Zt(e,n,$,null,s,Q);for(Ee in s)Q=s[Ee],ce=a[Ee],!s.hasOwnProperty(Ee)||Q===ce||Q==null&&ce==null||Zt(e,n,Ee,Q,s,ce)}function hv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function DM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],u=l.transferSize,g=l.initiatorType,w=l.duration;if(u&&w&&hv(g)){for(g=0,w=l.responseEnd,s+=1;s<a.length;s++){var B=a[s],ee=B.startTime;if(ee>w)break;var de=B.transferSize,Ee=B.initiatorType;de&&hv(Ee)&&(B=B.responseEnd,g+=de*(B<w?1:(w-ee)/(B-ee)))}if(--s,n+=8*(u+g)/(l.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Bd=null,Hd=null;function $o(e){return e.nodeType===9?e:e.ownerDocument}function pv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function mv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function gv(e,n,a,s){return a=$o(a).createElement(e),a[Mn]=s,a[Ln]=n,zn(a,e,n),He(a),a}function Gd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Vd=null;function LM(){var e=window.event;return e&&e.type==="popstate"?e===Vd?!1:(Vd=e,!0):(Vd=null,!1)}var kd=typeof setTimeout=="function"?setTimeout:void 0,UM=typeof clearTimeout=="function"?clearTimeout:void 0,vv=typeof Promise=="function"?Promise:void 0,xv=typeof requestAnimationFrame=="function"?requestAnimationFrame:kd,OM=typeof queueMicrotask=="function"?queueMicrotask:typeof vv<"u"?function(e){return vv.resolve(null).then(e).catch(PM)}:kd;function PM(e){setTimeout(function(){throw e})}function as(e){return e==="head"}function _v(e,n){var a=n,s=0;do{var l=a.nextSibling;if(e.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(l),kr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Qd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Qd(a);for(var u=a.firstChild;u;){var g=u.nextSibling,w=u.nodeName;u[Le]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&Qd(e.ownerDocument.body);a=l}while(a);kr(n)}function Sv(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function yv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&s++}s===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Mv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function IM(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function jd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return IM(n,a,e)}function zM(e){return e.documentElement.clientHeight}function FM(e){this.addEventListener("load",e),this.addEventListener("error",e)}function BM(e,n,a,s,l,u,g,w,B){var ee=n.nodeType===9?n:n.ownerDocument;try{var de=ee.startViewTransition({update:function(){var Q=ee.defaultView,ce=Q.navigation&&Q.navigation.transition,Ve=ee.fonts.status;s();var Je=[];if(Ve==="loaded"&&(zM(ee),ee.fonts.status==="loading"&&Je.push(ee.fonts.ready)),Ve=Je.length,e!==null)for(var xt=e.suspenseyImages,$=0,q=0;q<xt.length;q++){var ie=xt[q];if(!ie.complete){var be=ie.getBoundingClientRect();if(0<be.bottom&&0<be.right&&be.top<Q.innerHeight&&be.left<Q.innerWidth){if($+=kv(ie),$>Bc){Je.length=Ve;break}ie=new Promise(FM.bind(ie)),Je.push(ie)}}}if(0<Je.length)return Q=Promise.race([Promise.all(Je),new Promise(function(Ze){return setTimeout(Ze,500)})]).then(l,l),(ce?Promise.allSettled([ce.finished,Q]):Q).then(u,u);if(l(),ce)return ce.finished.then(u,u);u()},types:a});ee.__reactViewTransition=de;var Ee=[];return de.ready.then(function(){for(var Q=ee.documentElement.getAnimations({subtree:!0}),ce=0;ce<Q.length;ce++){var Ve=Q[ce],Je=Ve.effect,xt=Je.pseudoElement;if(xt!=null&&xt.startsWith("::view-transition")){Ee.push(Ve),Ve=Je.getKeyframes();for(var $=xt=void 0,q=!0,ie=0;ie<Ve.length;ie++){var be=Ve[ie],Ze=be.width;if(xt===void 0)xt=Ze;else if(xt!==Ze){q=!1;break}if(Ze=be.height,$===void 0)$=Ze;else if($!==Ze){q=!1;break}delete be.width,delete be.height,be.transform==="none"&&delete be.transform}q&&xt!==void 0&&$!==void 0&&(Je.setKeyframes(Ve),q=getComputedStyle(Je.target,Je.pseudoElement),q.width!==xt||q.height!==$)&&(q=Ve[0],q.width=xt,q.height=$,q=Ve[Ve.length-1],q.width=xt,q.height=$,Je.setKeyframes(Ve))}}g()},function(Q){ee.__reactViewTransition===de&&(ee.__reactViewTransition=null);try{if(typeof Q=="object"&&Q!==null)switch(Q.name){case"InvalidStateError":(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null)}Q!==null&&B(Q)}finally{s(),l(),g()}}),de.finished.finally(function(){for(var Q=0;Q<Ee.length;Q++)Ee[Q].cancel();ee.__reactViewTransition===de&&(ee.__reactViewTransition=null),w()}),de}catch{return s(),l(),g(),null}}function ks(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}ks.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:M({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},ks.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===e&&u.pseudoElement===n&&s.push(a[l])}return s},ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function bv(e){return{name:e,group:new ks("group",e),imagePair:new ks("image-pair",e),old:new ks("old",e),new:new ks("new",e)}}function hi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}hi.prototype.addEventListener=function(e,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Tv(u,e,n,a)===-1){var g=this,w=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(w=function(B){g.removeEventListener(e,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),s!==null&&(l=g.removeEventListener.bind(g,e,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=zr(a),u.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:w,cleanup:l}),x(this._fragmentFiber.child,!1,HM,e,w,s)}this._eventListeners=u}};function HM(e,n,a,s){return y(e).addEventListener(n,a,s),!1}hi.prototype.removeEventListener=function(e,n,a){var s=this._eventListeners;if(s!==null&&(n=Tv(s,e,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var u=l.cleanup;l=zr(l.optionsOrUseCapture),x(this._fragmentFiber.child,!1,GM,e,a,l),s.splice(n,1),u!==null&&u()}};function GM(e,n,a,s){return y(e).removeEventListener(n,a,s),!1}function zr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Ev(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Tv(e,n,a,s){if(e.length===0)return-1;s=Ev(s);for(var l=0;l<e.length;l++){var u=e[l];if(u.type===n&&u.listener===a&&Ev(u.optionsOrUseCapture)===s)return l}return-1}hi.prototype.dispatchEvent=function(e){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];s.addEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}if(n.appendChild(s),e=s.dispatchEvent(e),a)for(l=0;l<a.length;l++)u=a[l],s.removeEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture));return n.removeChild(s),e}return n.dispatchEvent(e)},hi.prototype.focus=function(e){x(this._fragmentFiber.child,!0,Av,e,void 0,void 0)};function Av(e,n){return e.tag===6?!1:(e=y(e),$M(e,n))}hi.prototype.focusLast=function(e){var n=[];x(this._fragmentFiber.child,!0,Xd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Av(n[a],e);a--);};function Xd(e,n){return n.push(e),!1}hi.prototype.blur=function(){var e=S(this._fragmentFiber);e!==null&&(e=y(e),e=$o(e).activeElement,e!==null&&x(this._fragmentFiber.child,!1,VM,e,void 0,void 0))};function VM(e,n){return e.tag===6?!1:(e=y(e),e===n||e.contains(n)?(n.blur(),!0):!1)}hi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),x(this._fragmentFiber.child,!1,kM,e,void 0,void 0)};function kM(e,n){return e.tag===6||(e=y(e),n.observe(e)),!1}hi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),x(this._fragmentFiber.child,!1,jM,e,void 0,void 0);for(var a=n=0;a<Hi.length;a++){var s=Hi[a];s.fragmentInstance===this&&s.observer===e?e.unobserve(s.instance):Hi[n++]=s}Hi.length=n}};function jM(e,n){return e.tag===6||(e=y(e),n.unobserve(e)),!1}var Hi=[],qd=!1;function XM(e,n,a){Hi.push({fragmentInstance:e,observer:n,instance:a}),qd||(qd=!0,eb(function(){qd=!1;var s=Hi;Hi=[];for(var l=0;l<s.length;l++){var u=s[l];u.observer.unobserve(u.instance)}}))}hi.prototype.getClientRects=function(){var e=[];return x(this._fragmentFiber.child,!1,qM,e,void 0,void 0),e};function qM(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=y(e),n.push.apply(n,e.getClientRects());return!1}hi.prototype.getRootNode=function(e){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(e)},hi.prototype.compareDocumentPosition=function(e){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];x(this._fragmentFiber.child,!1,Xd,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,E(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(e);return a===e?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=y(a).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var u=E(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(e),w=l.compareDocumentPosition(e),B=g&Node.DOCUMENT_POSITION_CONTAINED_BY||w&Node.DOCUMENT_POSITION_CONTAINED_BY;return w=s&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&w&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===e||u&&l===e||B||w?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===e||!u&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||WM(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function WM(e,n,a,s,l){var u=Ge(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break e}u=u.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;e:{for(u=n,n=S(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=z(a,u,F),n===null?n=!1:(x(n,!0,G,u,a),u=b,b=null,n=u!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=z(s,u,F),n===null?n=!1:(x(n,!0,I,u,s),u=b,U=b=null,n=u!==null)),n):!1}function wv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}hi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(r(566));var n=[];x(this._fragmentFiber.child,!1,Xd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){e=y(s),wv(e,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(e);return}s.scrollIntoView(e)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=y(l),wv(l,a)):y(l).scrollIntoView(e),s+=a?-1:1}};function YM(e,n){return e=y(e),Cv(e,n),!1}function Cv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Rv(e,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];e.addEventListener(l.type,l.attachedListener,zr(l.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,w=0;w<Hi.length;w++){var B=Hi[w];(B.fragmentInstance!==n||B.observer!==u||B.instance!==e)&&(Hi[g++]=B)}Hi.length=g,u.observe(e)}),Cv(e,n))}function ZM(e,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];e.removeEventListener(l.type,l.attachedListener,zr(l.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?XM(n,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Wd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Wd(a),Ue(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function KM(e,n,a,s){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[Le])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=Ai(e.nextSibling),e===null)break}return null}function QM(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ai(e.nextSibling),e===null))return null;return e}function Nv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ai(e.nextSibling),e===null))return null;return e}function Yd(e){return e.data==="$?"||e.data==="$~"}function Zd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function JM(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function Ai(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Kd=null;function Dv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ai(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Lv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function $M(e,n){function a(){s=!0}if(e.ownerDocument.activeElement===e)return!0;var s=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return s}function eb(e){xv(function(){xv(function(n){return e(n)})})}function Uv(e,n,a){switch(n=$o(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function Ov(e,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Zt(e,n,s,null,RM,l)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===qi&&(e.onclick=null),Ue(e)}function Qd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ue(e)}var wi=new Map,Pv=new Set;function el(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ta=Ae.d;Ae.d={f:tb,r:nb,D:ib,C:ab,L:sb,m:rb,X:lb,S:ob,M:cb};function tb(){var e=Ta.f(),n=Nc();return e||n}function nb(e){var n=Ke(e);n!==null&&n.tag===5&&n.type==="form"?zg(n):Ta.r(e)}var Fr=typeof document>"u"?null:document;function Iv(e,n,a){var s=Fr;if(s&&typeof n=="string"&&n){var l=_i(n);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Pv.has(l)||(Pv.add(l),e={rel:e,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),zn(n,"link",e),He(n),s.head.appendChild(n)))}}function ib(e){Ta.D(e),Iv("dns-prefetch",e,null)}function ab(e,n){Ta.C(e,n),Iv("preconnect",e,n)}function sb(e,n,a){Ta.L(e,n,a);var s=Fr;if(s&&e&&n){var l='link[rel="preload"][as="'+_i(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+_i(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+_i(a.imageSizes)+'"]')):l+='[href="'+_i(e)+'"]';var u=l;switch(n){case"style":u=Br(e);break;case"script":u=Hr(e)}if(!(wi.has(u)||(e=M({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),wi.set(u,e),s.querySelector(l)!==null||n==="style"&&s.querySelector(tl(u))||n==="script"&&s.querySelector(nl(u))))){var g=s.createElement("link");zn(g,"link",e),n==="style"&&(g[We]=!0,g.onload=g.onerror=function(){Mt(g)}),He(g),s.head.appendChild(g)}}}function rb(e,n){Ta.m(e,n);var a=Fr;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+_i(s)+'"][href="'+_i(e)+'"]',u=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Hr(e)}if(!wi.has(u)&&(e=M({rel:"modulepreload",href:e},n),wi.set(u,e),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(nl(u)))return}s=a.createElement("link"),zn(s,"link",e),He(s),a.head.appendChild(s)}}}function ob(e,n,a){Ta.S(e,n,a);var s=Fr;if(s&&e){var l=pt(s).hoistableStyles,u=Br(e);n=n||"default";var g=l.get(u);if(!g){var w={loading:0,preload:null};if(g=s.querySelector(tl(u)))w.loading=5;else{e=M({rel:"stylesheet",href:e,"data-precedence":n},a),(a=wi.get(u))&&Jd(e,a);var B=g=s.createElement("link");He(B),zn(B,"link",e),B._p=new Promise(function(ee,de){B.onload=ee,B.onerror=de}),B.addEventListener("load",function(){w.loading|=1}),B.addEventListener("error",function(){w.loading|=2}),w.loading|=4,zc(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:w},l.set(u,g)}}}function lb(e,n){Ta.X(e,n);var a=Fr;if(a&&e){var s=pt(a).hoistableScripts,l=Hr(e),u=s.get(l);u||(u=a.querySelector(nl(l)),u||(e=M({src:e,async:!0},n),(n=wi.get(l))&&$d(e,n),u=a.createElement("script"),He(u),zn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function cb(e,n){Ta.M(e,n);var a=Fr;if(a&&e){var s=pt(a).hoistableScripts,l=Hr(e),u=s.get(l);u||(u=a.querySelector(nl(l)),u||(e=M({src:e,async:!0,type:"module"},n),(n=wi.get(l))&&$d(e,n),u=a.createElement("script"),He(u),zn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function zv(e,n,a,s){var l=(l=an.current)?el(l):null;if(!l)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=pt(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Br(a.href);var u=pt(l).hoistableStyles,g=u.get(e);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,g),(u=l.querySelector(tl(e)))?u._p||(g.instance=u,g.state.loading=5):(u=wi.get(e),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},wi.set(e,u)),ub(l,e,u,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Hr(a),n=pt(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Br(e){return'href="'+_i(e)+'"'}function tl(e){return'link[rel="stylesheet"]['+e+"]"}function Fv(e){return M({},e,{"data-precedence":e.precedence,precedence:null})}function ub(e,n,a,s){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[We]!==!0){s.loading=1;return}}else n=e.createElement("link"),n[We]=!0,n.onload=n.onerror=Mt.bind(null,n),zn(n,"link",a),He(n),e.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Hr(e){return'[src="'+_i(e)+'"]'}function nl(e){return"script[async]"+e}function Bv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+_i(a.href)+'"]');if(s)return n.instance=s,He(s),s;var l=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),He(s),zn(s,"style",l),zc(s,a.precedence,e),n.instance=s;case"stylesheet":l=Br(a.href);var u=e.querySelector(tl(l));if(u)return n.state.loading|=4,n.instance=u,He(u),u;s=Fv(a),(l=wi.get(l))&&Jd(s,l),u=(e.ownerDocument||e).createElement("link"),He(u);var g=u;return g._p=new Promise(function(w,B){g.onload=w,g.onerror=B}),zn(u,"link",s),n.state.loading|=4,zc(u,a.precedence,e),n.instance=u;case"script":return u=Hr(a.src),(l=e.querySelector(nl(u)))?(n.instance=l,He(l),l):(s=a,(l=wi.get(u))&&(s=M({},a),$d(s,l)),e=e.ownerDocument||e,l=e.createElement("script"),He(l),zn(l,"link",s),e.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,zc(s,a.precedence,e));return n.instance}function zc(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,u=l,g=0;g<s.length;g++){var w=s[g];if(w.dataset.precedence===n)u=w;else if(u!==l)break}u?u.parentNode.insertBefore(e,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Jd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function $d(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Fc=null;function Hv(e,n,a){if(Fc===null){var s=new Map,l=Fc=new Map;l.set(a,s)}else l=Fc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var u=a[l];if(!(u[Le]||u[Mn]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=e+g;var w=s.get(g);w?w.push(u):s.set(g,[u])}}return s}function eh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function fb(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Gv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Vv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function kv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function jv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=kv(n),e.suspenseyImages.push(n)),e=pb.bind(e),n.decode().then(e,e))}function db(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Br(s.href),u=n.querySelector(tl(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=il.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=u,He(u);return}u=n.ownerDocument||n,s=Fv(s),(l=wi.get(l))&&Jd(s,l),u=u.createElement("link"),He(u);var g=u;g._p=new Promise(function(w,B){g.onload=w,g.onerror=B}),zn(u,"link",s),a.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=il.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Bc=0;function hb(e,n){return e.stylesheets&&e.count===0&&Gc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&Gc(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+n);0<e.imgBytes&&Bc===0&&(Bc=62500*DM());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Gc(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>Bc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function Xv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Gc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function il(){this.count--,Xv(this)}function pb(){this.imgCount--,Xv(this)}var Hc=null;function Gc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hc=new Map,n.forEach(mb,e),Hc=null,il.call(e))}function mb(e,n){if(!(n.state.loading&4)){var a=Hc.get(e);if(a)var s=a.get(null);else{a=new Map,Hc.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var g=l[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),u=a.get(g)||s,u===s&&a.set(null,l),a.set(g,l),this.count++,s=il.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),u?u.parentNode.insertBefore(l,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),n.state.loading|=4}}var Gr={$$typeof:ne,Provider:null,Consumer:null,_currentValue:$e,_currentValue2:$e,_threadCount:0};function gb(e,n,a,s,l,u,g,w,B){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=nr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nr(0),this.hiddenUpdates=nr(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function qv(e,n,a,s,l,u,g,w,B,ee,de,Ee){return e=new gb(e,n,a,g,B,ee,de,Ee,w),n=1,u===!0&&(n|=24),u=Jn(3,null,null,n),e.current=u,u.stateNode=e,n=mf(),n.refCount++,e.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},_f(u),e}function Wv(e){return e?(e=hr,e):hr}function Yv(e,n,a,s,l,u){l=Wv(l),s.context===null?s.context=l:s.pendingContext=l,s=qa(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=Wa(e,s,n),a!==null&&(ni(a,e,n),Oo(a,e,n))}function Zv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function th(e,n){Zv(e,n),(e=e.alternate)&&Zv(e,n)}function Kv(e){if(e.tag===13||e.tag===31){var n=As(e,67108864);n!==null&&ni(n,e,67108864),th(e,67108864)}}function Qv(e){if(e.tag===13||e.tag===31){var n=di();n=vo(n);var a=As(e,n);a!==null&&ni(a,e,n),th(e,n)}}var Vr=!0;function vb(e,n,a,s){var l=ue.T;ue.T=null;var u=Ae.p;try{Ae.p=2,nh(e,n,a,s)}finally{Ae.p=u,ue.T=l}}function xb(e,n,a,s){var l=ue.T;ue.T=null;var u=Ae.p;try{Ae.p=8,nh(e,n,a,s)}finally{Ae.p=u,ue.T=l}}function nh(e,n,a,s){if(Vr){var l=ih(s);if(l===null)zd(e,n,s,Vc,a),$v(e,s);else if(Sb(l,e,n,a,s))s.stopPropagation();else if($v(e,s),n&4&&-1<_b.indexOf(e)){for(;l!==null;){var u=Ke(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=Ui(u.pendingLanes);if(g!==0){var w=u;for(w.pendingLanes|=2,w.entangledLanes|=2;g;){var B=1<<31-Ye(g);w.entanglements[1]|=B,g&=~B}na(u),(Gt&6)===0&&(wc=xe()+500,Ko(0))}}break;case 31:case 13:w=As(u,2),w!==null&&ni(w,u,2),Nc(),th(u,2)}if(u=ih(s),u===null&&zd(e,n,s,Vc,a),u===l)break;l=u}l!==null&&s.stopPropagation()}else zd(e,n,s,null,a)}}function ih(e){return e=Gu(e),ah(e)}var Vc=null;function ah(e){if(Vc=null,e=Ge(e),e!==null){var n=f(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Vc=e,null}function Jv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Me()){case Pe:return 2;case H:return 8;case Se:case _e:return 32;case Ie:return 268435456;default:return 32}default:return 32}}var sh=!1,ss=null,rs=null,os=null,al=new Map,sl=new Map,ls=[],_b="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $v(e,n){switch(e){case"focusin":case"focusout":ss=null;break;case"dragenter":case"dragleave":rs=null;break;case"mouseover":case"mouseout":os=null;break;case"pointerover":case"pointerout":al.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":sl.delete(n.pointerId)}}function rl(e,n,a,s,l,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[l]},n!==null&&(n=Ke(n),n!==null&&Kv(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function Sb(e,n,a,s,l){switch(n){case"focusin":return ss=rl(ss,e,n,a,s,l),!0;case"dragenter":return rs=rl(rs,e,n,a,s,l),!0;case"mouseover":return os=rl(os,e,n,a,s,l),!0;case"pointerover":var u=l.pointerId;return al.set(u,rl(al.get(u)||null,e,n,a,s,l)),!0;case"gotpointercapture":return u=l.pointerId,sl.set(u,rl(sl.get(u)||null,e,n,a,s,l)),!0}return!1}function ex(e){var n=Ge(e.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Cl(e.priority,function(){Qv(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Cl(e.priority,function(){Qv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function kc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=ih(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);Hu=s,a.target.dispatchEvent(s),Hu=null}else return n=Ke(a),n!==null&&Kv(n),e.blockedOn=a,!1;n.shift()}return!0}function tx(e,n,a){kc(e)&&a.delete(n)}function yb(){sh=!1,ss!==null&&kc(ss)&&(ss=null),rs!==null&&kc(rs)&&(rs=null),os!==null&&kc(os)&&(os=null),al.forEach(tx),sl.forEach(tx)}function jc(e,n){e.blockedOn===n&&(e.blockedOn=null,sh||(sh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,yb)))}var Xc=null;function nx(e){Xc!==e&&(Xc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Xc===e&&(Xc=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],l=e[n+2];if(typeof s!="function"){if(ah(s||a)===null)continue;break}var u=Ke(a);u!==null&&(e.splice(n,3),n-=3,Hf(u,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function kr(e){function n(B){return jc(B,e)}ss!==null&&jc(ss,e),rs!==null&&jc(rs,e),os!==null&&jc(os,e),al.forEach(n),sl.forEach(n);for(var a=0;a<ls.length;a++){var s=ls[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<ls.length&&(a=ls[0],a.blockedOn===null);)ex(a),a.blockedOn===null&&ls.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],u=a[s+1],g=l[Ln]||null;if(typeof u=="function")g||nx(a);else if(g){var w=null;if(u&&u.hasAttribute("formAction")){if(l=u,g=u[Ln]||null)w=g.formAction;else if(ah(l)!==null)continue}else w=g.action;typeof w=="function"?a[s+1]=w:(a.splice(s,3),s-=3),nx(a)}}}function ix(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function rh(e){this._internalRoot=e}qc.prototype.render=rh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=di();Yv(a,s,e,n,null,null)},qc.prototype.unmount=rh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Yv(e.current,2,null,e,null,null),Nc(),n[C]=null}};function qc(e){this._internalRoot=e}qc.prototype.unstable_scheduleHydration=function(e){if(e){var n=xo();e={blockedOn:null,target:e,priority:n};for(var a=0;a<ls.length&&n!==0&&n<ls[a].priority;a++);ls.splice(a,0,e),a===0&&ex(e)}};var ax=t.version;if(ax!=="19.3.1")throw Error(r(527,ax,"19.3.1"));Ae.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=p(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var Mb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ue,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wc.isDisabled&&Wc.supportsFiber)try{et=Wc.inject(Mb),at=Wc}catch{}}return ll.createRoot=function(e,n){if(!c(e))throw Error(r(299));var a=!1,s="",l=Wg,u=Yg,g=Zg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=qv(e,1,!1,null,null,a,s,null,l,u,g,ix),e[C]=n.current,Id(e),new rh(n)},ll.hydrateRoot=function(e,n,a){if(!c(e))throw Error(r(299));var s=!1,l="",u=Wg,g=Yg,w=Zg,B=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=qv(e,1,!0,n,a??null,s,l,B,u,g,w,ix),n.context=Wv(null),a=n.current,s=di(),s=vo(s),l=qa(s),l.callback=null,Wa(a,l,s),a=s,n.current.lanes=a,Ia(n,a),na(n),e[C]=n.current,Id(e),new qc(n)},ll.version="19.3.1",ll}var px;function Ub(){if(px)return ch.exports;px=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),ch.exports=Lb(),ch.exports}var Ob=Ub();const Pb=p_(Ob),Ib={title:"THE PERFECT HOME® | The Grand Horizon Residence 2026",description:"Dự án phức hợp căn hộ hạng sang, Sky Penthouse và Shophouse thương mại ven sông sở hữu lâu dài. Thiết kế kiến trúc chuẩn quốc tế, tiện ích 5 sao đặc quyền.",ogImage:"/nguyenhoanghaidang/demos/horizon/assets/hero-building.jpg"},zb={name:"HORIZON",subName:"HOMES",slogan:"We craft custom homes & luxury living",hotline:"0988234567",hotlineFormatted:"0988 234 567",zalo:"https://zalo.me/0988234567",email:"contact@grandhorizon.vn",address:"Đại Lộ Sông Xanh, Bán Đảo Trung Tâm, TP. Thủ Đức, TP. Hồ Chí Minh",salesGallery:"Nhà Mẫu Horizon Living, Tầng 38 Horizon Tower, TP. Hồ Chí Minh",investor:"Tập Đoàn Horizon Capital & Bất Động Sản Quốc Tế",generalContractor:"Coteccons Construction",operator:"Savills Premium Property Management",guaranteeBank:"Vietcombank & Techcombank (Hỗ trợ 0% lãi suất 24 tháng)"},Fb=[{label:"Services",href:"#services"},{label:"Homes",href:"#floorplans"},{label:"About us",href:"#overview"},{label:"Cases",href:"#showcase"}],Bb=JSON.parse(`[{"id":"hero","type":"hero-editorial-ranty","data":{"displayTitleLines":["THE","PERFECT","HOME®"],"subTagline":"/ We craft custom luxury homes /","startCta":"START","startLink":"#floorplans","showcaseCard":{"tags":["Interior","Design","3D"],"heading":"Unique design & ergonomics","subheading":"From blueprints to renders.","houseImage":"/nguyenhoanghaidang/demos/horizon/assets/modern-house-3d.jpg","hotspots":[{"id":"wood-facade","top":"34%","left":"36%","title":"Lam Gỗ Sinh Thái Tự Nhiên","desc":"Gỗ sồi Bắc Âu sấy nhiệt cao cấp, chống ẩm mốc và điều hòa nhiệt độ mặt ngoài."},{"id":"terrace-window","top":"46%","left":"68%","title":"Kính Low-E 3 Lớp Chống Tia UV","desc":"Cản 98% tiếng ồn và cản nhiệt hoàn hảo, mở trọn tầm nhìn ra thảo nguyên và sông."},{"id":"living-curved","top":"68%","left":"44%","title":"Không Gian Khách & Bếp Thông Suốt","desc":"Thiết kế góc bo cong hữu cơ (ergonomics) tạo dòng chảy năng lượng tuần hoàn."}],"roomTour":{"badge":"ROOMTOUR","title":"Khám Phá Phòng Ngủ Master","image":"/nguyenhoanghaidang/demos/horizon/assets/roomtour-thumb.jpg","videoUrl":"https://www.youtube.com/embed/dQw4w9WgXcQ"}},"materialsCard":{"title":"We use best materials!","subtitle":"Working with verified suppliers.","image":"/nguyenhoanghaidang/demos/horizon/assets/materials-real.jpg","link":"#overview"},"socialProof":{"count":"1.280+","label":"Customers","sub":"Gia đình tinh hoa đã chọn an cư"},"statement":{"headline":"WE CAN COMBINE NATURE & HOME COMFORT","linkText":"LEARN MORE","linkHref":"#overview"}}},{"id":"overview","type":"overview","data":{"badge":"TRIẾT LÝ PHÁT TRIỂN","heading":"Kiến Tạo Không Gian Sống Di Sản Vượt Thời Gian","description":"Lấy cảm hứng từ sự giao hòa giữa thiên nhiên nguyên sơ và kiến trúc công thái học (ergonomics), mỗi căn nhà đều được tính toán tỉ mỉ từ hướng nắng, luồng gió đến vật liệu cách nhiệt đa lớp tiêu chuẩn thế giới.","highlights":[{"icon":"shield-check","title":"Vật Liệu Thượng Hạng Được Kiểm Định","desc":"100% gỗ tự nhiên, kính Low-E cản nhiệt và bê tông nguyên khối đạt chuẩn chứng nhận Xanh EDGE."},{"icon":"sparkles","title":"Bàn Giao Chuẩn Khách Sạn 5 Sao","desc":"Trang thiết bị nội thất nhập khẩu trực tiếp từ Châu Âu: Hansgrohe, Duravit, điều hòa âm trần Daikin."},{"icon":"leaf","title":"Hài Hòa Thiên Nhiên & Tiện Nghi","desc":"Mật độ cây xanh và mặt nước chiếm 76%, mang lại không gian tĩnh dưỡng hoàn hảo sau ngày dài."}]}},{"id":"showcase","type":"showcase","data":{"badge":"THƯ VIỆN THỊ GIÁC ĐẶC QUYỀN","heading":"Tuyệt Tác Kiến Trúc Trong Từng Khung Hình","subheadline":"Chiêm ngưỡng không gian sống thượng lưu qua những góc máy thực tế từ sảnh đón lộng lẫy đến ban công chân mây.","categories":[{"id":"all","label":"Tất Cả Không Gian"},{"id":"exterior","label":"Kiến Trúc Ngoại Thất"},{"id":"interior","label":"Nội Thất Căn Hộ"},{"id":"amenities","label":"Tiện Ích 5 Sao"},{"id":"views","label":"Tầm View Bến Sông"}],"items":[{"id":1,"category":"exterior","title":"Kiến Trúc Cong Hữu Cơ Biểu Tượng","tag":"Kiến Trúc Ngoại Thất","image":"/nguyenhoanghaidang/demos/horizon/assets/gallery-exterior.jpg","caption":"Mặt ngoài ốp lam gỗ sồi tự nhiên kết hợp kính Low-E cản nhiệt phản chiếu thiên nhiên."},{"id":2,"category":"interior","title":"Phòng Khách Sky Penthouse Sang Trọng","tag":"Nội Thất Căn Hộ","image":"/nguyenhoanghaidang/demos/horizon/assets/gallery-penthouse.jpg","caption":"Trần cao thông tầng 6.8m ngắm trọn hoàng hôn rực rỡ bên dòng sông."},{"id":3,"category":"amenities","title":"Hồ Bơi Vô Cực Điện Giải Muối Chân Mây","tag":"Tiện Ích 5 Sao","image":"/nguyenhoanghaidang/demos/horizon/assets/gallery-pool.jpg","caption":"Hồ bơi tràn bờ với hệ thống gia nhiệt bốn mùa ôm trọn cảnh quan núi đồi."},{"id":4,"category":"interior","title":"Phòng Ngủ Master View Panorama","tag":"Nội Thất Căn Hộ","image":"/nguyenhoanghaidang/demos/horizon/assets/gallery-bedroom.jpg","caption":"Sàn gỗ óc chó tự nhiên, phòng thay đồ walk-in closet tiêu chuẩn tổng thống."},{"id":5,"category":"views","title":"Bến Du Thuyền Tư Gia Marina Club","tag":"Tầm View Bến Sông","image":"/nguyenhoanghaidang/demos/horizon/assets/gallery-marina.jpg","caption":"Cầu cảng neo đậu du thuyền riêng với dịch vụ đón trả cư dân VIP."},{"id":6,"category":"amenities","title":"Vườn Thiền Nhật Bản Sky Zen Garden","tag":"Tiện Ích 5 Sao","image":"/nguyenhoanghaidang/demos/horizon/assets/gallery-lounge.jpg","caption":"Không gian tĩnh tại giữa những tán bonsai cổ thụ và hồ cá Koi thanh tịnh."}]}},{"id":"floorplans","type":"floorplans","data":{"badge":"MẶT BẰNG THIẾT KẾ ĐỘC BẢN","heading":"Cá Tính Hóa Từng Không Gian Sống","subheadline":"Mỗi căn hộ tại The Grand Horizon đều là một tác phẩm nghệ thuật với tỉ lệ vàng trong thiết kế, tối ưu đón ánh sáng và gió tự nhiên.","units":[{"id":"studio","name":"Suite Studio Cảnh Quan","typeLabel":"Studio Căn Hộ Sang Trọng","grossArea":"48.5 m²","netArea":"43.2 m²","bedrooms":"1 Giường King","bathrooms":"1 WC Khách Sạn","balcony":"Hướng Đông Nam đón nắng mai","floors":"Tầng 05 - Tầng 20","priceFrom":"3.8 Tỷ VNĐ","image":"/nguyenhoanghaidang/demos/horizon/assets/suite-studio-real.jpg","cadImage":"/nguyenhoanghaidang/demos/horizon/assets/floorplan-studio.svg","description":"Lựa chọn hoàn hảo cho chuyên gia độc lập hoặc tài sản cho thuê sinh lời cao. Thiết kế không gian mở liền mạch, ban công kính trọn tầm mắt.","features":["Hệ cửa kính kịch sàn 3.2m tối ưu ánh sáng","Bếp đảo thông minh kết hợp bàn ăn đa năng","Trang bị Smart Home nhận diện giọng nói","Khóa cửa vân tay thông minh Hafele 5 tính năng"]},{"id":"1br-plus","name":"Căn Hộ 1PN + 1 Đa Năng","typeLabel":"1 Phòng Ngủ + Không Gian Biến Hóa","grossArea":"62.0 m²","netArea":"56.4 m²","bedrooms":"1 PN Master + 1 Phòng Sáng Tạo","bathrooms":"1 WC Lớn","balcony":"Hướng Nam nhìn công viên sinh thái","floors":"Tầng 06 - Tầng 28","priceFrom":"4.9 Tỷ VNĐ","image":"/nguyenhoanghaidang/demos/horizon/assets/suite-1br-real.jpg","cadImage":"/nguyenhoanghaidang/demos/horizon/assets/floorplan-1br.svg","description":"Không gian '+1' linh hoạt có thể dễ dàng chuyển đổi thành phòng làm việc sang trọng, phòng đọc sách hoặc phòng ngủ phụ ấm áp cho con trẻ.","features":["Phòng khách rộng 24m² nối liền logia thoáng mát","Không gian làm việc riêng biệt chuẩn Studio","Hệ tủ âm tường gỗ sồi tự nhiên thanh lịch","Thiết bị vệ sinh Kohler thông minh cảm ứng"]},{"id":"2br-deluxe","name":"Căn Hộ 2PN Deluxe Premier","typeLabel":"2 Phòng Ngủ Góc 2 Mặt Thoáng","grossArea":"86.5 m²","netArea":"79.8 m²","bedrooms":"2 Phòng Ngủ Riêng Biệt","bathrooms":"2 WC Cao Cấp","balcony":"Góc 2 mặt thoáng view sông trực diện","floors":"Tầng 08 - Tầng 32","priceFrom":"6.8 Tỷ VNĐ","image":"/nguyenhoanghaidang/demos/horizon/assets/floorplan-3d-real.jpg","cadImage":"/nguyenhoanghaidang/demos/horizon/assets/floorplan-2br.svg","description":"Căn hộ góc tiêu chuẩn với 2 mặt thoáng hiếm có, đón luồng gió tươi liên tục từ thiên nhiên. Bố cục hoàn mỹ cho các gia đình hiện đại thành đạt.","features":["Phòng ngủ Master có ban công riêng biệt ngắm sông","Bếp kín kết hợp quầy bar phong cách Châu Âu","Bồn tắm nằm ngâm khoáng view thành phố","Chỗ đậu xe hơi định danh riêng tại tầng hầm B1"]},{"id":"3br-royal","name":"Căn Hộ 3PN Royal Suite","typeLabel":"3 Phòng Ngủ Hoàng Gia View 270°","grossArea":"128.0 m²","netArea":"118.5 m²","bedrooms":"3 Phòng Ngủ Lớn","bathrooms":"3 WC Chuẩn Spa","balcony":"Ban công dài 12m view Panorama 270°","floors":"Tầng 25 - Tầng 36","priceFrom":"11.2 Tỷ VNĐ","image":"/nguyenhoanghaidang/demos/horizon/assets/suite-3br-real.jpg","cadImage":"/nguyenhoanghaidang/demos/horizon/assets/floorplan-3br.svg","description":"Đẳng cấp không gian sống tối thượng dành riêng cho chủ nhân tinh hoa. Thang máy riêng mở thẳng vào sảnh đệm căn hộ, đảm bảo sự riêng tư tuyệt đối.","features":["Sảnh đón riêng biệt thang máy khóa thẻ từ","Phòng khách đại sảnh 48m² xa hoa","Phòng ngủ Master rộng 32m² với phòng thay đồ","Khu vực giặt phơi và phòng người giúp việc riêng"]},{"id":"penthouse","name":"Sky Duplex Penthouse Villa","typeLabel":"Biệt Thự Chân Mây Thông Tầng","grossArea":"265.0 m²","netArea":"246.0 m²","bedrooms":"4 Phòng Ngủ Master","bathrooms":"5 WC Siêu Sang","balcony":"Sân vườn chân mây & Bể sục Jacuzzi riêng","floors":"Tầng 37 & 38 (Tầng Đỉnh)","priceFrom":"28.5 Tỷ VNĐ","image":"/nguyenhoanghaidang/demos/horizon/assets/suite-penthouse-real.jpg","cadImage":"/nguyenhoanghaidang/demos/horizon/assets/floorplan-penthouse.svg","description":"Số lượng giới hạn chỉ 06 căn trên đỉnh tòa tháp. Sở hữu sân vườn trên mây, hồ bơi riêng biệt và dịch vụ quản gia cá nhân chuẩn 5 sao.","features":["Thiết kế thông tầng cao 6.8m view 360 độ vô cực","Hồ bơi sục nước nóng Jacuzzi trên ban công riêng","Hầm rượu vang và phòng thử xì gà chuyên dụng","Đặc quyền 02 suất đỗ xe định danh vĩnh viễn"]}]}},{"id":"amenities","type":"amenities","data":{"badge":"HỆ THỐNG TIỆN ÍCH ĐẶC QUYỀN","heading":"Đặc Quyền Nghỉ Dưỡng 365 Ngày Tại Gia","subheadline":"36+ tiện ích đặc quyền tiêu chuẩn resort quốc tế nâng niu từng giác quan, mang lại sự cân bằng hoàn hảo giữa thể chất và tinh thần.","items":[{"icon":"waves","title":"Hồ Bơi Vô Cực Nước Nóng Chân Mây","tag":"Wellness & Health","desc":"Công nghệ điện phân muối khoáng tự nhiên không hóa chất, nhiệt độ nước duy trì 30°C bốn mùa ôm trọn cảnh hoàng hôn."},{"icon":"anchor","title":"Bến Du Thuyền Tư Gia The Horizon Marina","tag":"Exclusive Luxury","desc":"Cầu cảng riêng dài 150m phục vụ neo đậu du thuyền của cư dân cùng dịch vụ ẩm thực fine dining thượng hạng."},{"icon":"sparkles","title":"Tổ Hợp Onsen & Spa Thảo Dược Nhật Bản","tag":"Relaxation","desc":"Khoáng nóng dẫn nguồn tự nhiên, phòng xông hơi đá muối Himalaya và phòng trị liệu riêng biệt hồi phục năng lượng chuyên sâu."},{"icon":"coffee","title":"Sky Executive Lounge & Cigar Room","tag":"Business & Networking","desc":"Không gian tiếp khách sang trọng dành riêng cho cộng đồng cư dân tinh hoa với quầy rượu vang bảo quản chuẩn quốc tế."},{"icon":"dumbbell","title":"Phòng Tập Thể Thao Technogym 360°","tag":"Fitness","desc":"Hệ thống máy tập thể chất chuyên sâu từ thương hiệu Technogym (Ý), phòng tập Yoga thiền định view trọn vòm trời xanh."},{"icon":"shield","title":"An Ninh Đa Lớp & Dịch Vụ Quản Gia 24/7","tag":"Security & Care","desc":"Kiểm soát an ninh sinh trắc học Face ID, quản gia Savills hỗ trợ đặt vé máy bay, xe sang đưa đón và chăm sóc nhà khi vắng mặt."}]}},{"id":"location","type":"location","data":{"badge":"VỊ TRÍ KIM CƯƠNG","heading":"Tọa Độ Hoàng Kim - Tâm Điểm Kết Nối Ven Sông","subheadline":"Tọa lạc ngay mặt tiền đại lộ ven sông trung tâm bán đảo mới, The Grand Horizon thừa hưởng trọn vẹn hạ tầng giao thông đồng bộ nhất khu vực.","address":"Đại Lộ Sông Xanh, Khu Đô Thị Bán Đảo Trung Tâm, TP. Hồ Chí Minh","connectivity":[{"time":"03 Phút","destination":"Cầu Đi Bộ Thủ Thiêm & Bến Bạch Đằng","desc":"Kết nối tức thì qua cầu đi bộ hoặc cano đường thủy"},{"time":"05 Phút","destination":"Trung Tâm Tài Chính Quận 1 (Phố Đi Bộ)","desc":"Qua hầm sông Sài Gòn hoặc Cầu Thủ Thiêm 2 (Ba Son)"},{"time":"10 Phút","destination":"Hệ Thống Trường Quốc Tế BIS / AIS","desc":"Đón con đi học chỉ với vài phút di chuyển thuận tiện"},{"time":"12 Phút","destination":"Bệnh Viện Đa Khoa Quốc Tế Vinmec & FV","desc":"Hệ thống chăm sóc sức khỏe chuẩn mực cao cấp"},{"time":"20 Phút","destination":"Sân Bay Quốc Tế Tân Sơn Nhất & Long Thành","desc":"Trục cao tốc đại lộ kết nối thông suốt không kẹt xe"}],"mapImage":"/nguyenhoanghaidang/demos/horizon/assets/location-map.svg"}},{"id":"timeline","type":"timeline","data":{"badge":"TIẾN ĐỘ THI CÔNG MINH BẠCH","heading":"Bảo Chứng Vững Vàng Từ Tổng Thầu Uy Tín","subheadline":"Được thi công bởi Tổng thầu Coteccons với công nghệ xây dựng BIM 3D tiên tiến nhất, đảm bảo chất lượng công trình và tiến độ bàn giao chính xác.","milestones":[{"phase":"Giai Đoạn 1","status":"ĐÃ HOÀN THÀNH","isCompleted":true,"title":"Thi Công Móng Cọc & Hầm B1-B3","time":"Quý IV / 2024","desc":"Nghiệm thu khối bê tông móng đài dày 3.5m, kiểm định chịu tải động đất cấp 7."},{"phase":"Giai Đoạn 2","status":"ĐÃ HOÀN THÀNH","isCompleted":true,"title":"Thi Công Thân Tòa Tháp Đến Tầng 28","time":"Quý III / 2025","desc":"Tốc độ thi công đạt 5 ngày/sàn với công nghệ cốp pha trượt tiêu chuẩn quốc tế."},{"phase":"Giai Đoạn 3","status":"ĐANG TRIỂN KHAI","isCompleted":false,"isCurrent":true,"title":"Cất Nóc & Lắp Đặt Kính Low-E Tầng 38","time":"Quý II / 2026","desc":"Lắp ráp toàn bộ hệ kính hộp Unitized cản nhiệt và kiểm thử áp lực gió bão."},{"phase":"Giai Đoạn 4","status":"DỰ KIẾN","isCompleted":false,"title":"Bàn Giao Nhà & Trao Chìa Khóa Trao Tay","time":"Quý IV / 2026","desc":"Nghiệm thu PCCC quốc gia và trao sổ hồng sở hữu lâu dài cho quý cư dân."}]}},{"id":"partners","type":"partners","data":{"badge":"ĐỐI TÁC DANH TIẾNG","heading":"Cộng Hưởng Giá Trị Từ Các Thương Hiệu Đầu Ngành","items":[{"name":"Coteccons","role":"Tổng Thầu Xây Dựng","badge":"TOP 1 VIỆT NAM"},{"name":"Savills","role":"Quản Lý & Vận Hành","badge":"TIÊU CHUẨN ANH QUỐC"},{"name":"Foster & Partners Inspired","role":"Tư Vấn Kiến Trúc","badge":"ĐẲNG CẤP THẾ GIỚI"},{"name":"Vietcombank","role":"Ngân Hàng Bảo Lãnh","badge":"LÃI SUẤT 0% 24 THÁNG"},{"name":"Hafele & Duravit","role":"Thiết Bị Nội Thất","badge":"100% CHÂU ÂU"}]}},{"id":"lead-form","type":"lead-form","data":{"badge":"ĐĂNG KÝ TRẢI NGHIỆM ĐẶC QUYỀN","heading":"Nhận Trọn Bộ Bảng Giá & Mặt Bằng 1/500 Mới Nhất","subheadline":"Đăng ký hôm nay để nhận quyền ưu tiên chọn căn hộ góc view sông đẹp nhất cùng gói quà tặng nội thất Châu Âu trị giá 250 triệu đồng.","benefits":["Chiết khấu đặc quyền lên đến 9% giá trị căn hộ khi thanh toán sớm","Hỗ trợ vay ngân hàng 70% với lãi suất 0% và ân hạn nợ gốc suốt 24 tháng","Miễn phí 3 năm phí quản lý dịch vụ 5 sao do Savills vận hành","Tặng chuyến du thuyền hoàng hôn thưởng ngoạn rượu vang cho gia đình"],"form":{"namePlaceholder":"Họ và tên của anh/chị *","phonePlaceholder":"Số điện thoại di động (nhận bảng giá qua Zalo) *","emailPlaceholder":"Địa chỉ Email nhận file Brochure PDF","interestLabel":"Loại hình căn hộ anh/chị quan tâm:","interestOptions":["Suite Studio Cảnh Quan (48.5 m²)","Căn Hộ 1PN + 1 Đa Năng (62.0 m²)","Căn Hộ 2PN Deluxe Premier (86.5 m²)","Căn Hộ 3PN Royal Suite (128.0 m²)","Sky Duplex Penthouse Villa (265.0 m²)"],"submitText":"TẢI BẢNG GIÁ & CHÍNH SÁCH ƯU ĐÃI","privacyNotice":"🔒 Thông tin của quý khách được bảo mật tuyệt đối 100% theo tiêu chuẩn bảo mật dữ liệu khách hàng cao cấp."}}}]`),Hb={brandName:"THE PERFECT HOME® • THE GRAND HORIZON",disclaimer:"Thông tin, hình ảnh và thông số kỹ thuật mang tính chất giới thiệu kiến trúc nghệ thuật và định hướng phong cách sống. Thông tin pháp lý chính thức căn cứ theo hợp đồng mua bán đã được cơ quan nhà nước phê duyệt.",hotline:"0988 234 567",email:"contact@grandhorizon.vn",salesOffice:"Sales Gallery: Tầng 38 Horizon Tower, Đại Lộ Sông Xanh, TP. Hồ Chí Minh",workingHours:"08:30 - 20:00 (Tất cả các ngày trong tuần)",copyright:"© 2026 The Perfect Home® / The Grand Horizon. All rights reserved. Designed with Warm Editorial Architecture Precision."},Gb={meta:Ib,brand:zb,navigation:Fb,sections:Bb,footer:Hb};/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=o=>o==null?void 0:o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function kb(o,t,i=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Vb(o),size:24,node:t,...i.length>0?{aliases:i}:{}}}/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=o=>{let t="",i=!1;for(const r of o){if(r==="-"||r==="_"||r<=" "){i=t.length>0;continue}t.length===0?t+=r.toLowerCase():t+=i?r.toUpperCase():r,i=!1}return t};/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=o=>{const t=jb(o);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=(...o)=>o.filter((t,i,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const js={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function hh(o){return o!=null}function qb(o,t={}){var S,E;const i=t.attributeNames??{},r=T=>i[T]??T,c=o.size??o.width??js.width,f=o.size??o.height??js.height,d=((S=o.aliases)==null?void 0:S.filter(T=>typeof T=="string"&&T.trim()!=="").map(T=>`lucide-${T}`))??[],h=[...o.name?[`lucide-${o.name}`]:[],...d],m=((E=t.className)==null?void 0:E.split(" ").filter(Boolean))??[],p=t.includeDefaultClasses===!1?kh(...m):kh("lucide",...h,...m),_=t.absoluteStrokeWidth?Number(t.strokeWidth??js["stroke-width"])*Number(o.size??o.width??js.width)/Number(t.size??t.width??js.width):t.strokeWidth??js["stroke-width"];return["svg",{...Object.entries(js).reduce((T,[L,y])=>(T[r(L)]=y,T),{}),..."color"in t&&t.color&&{[r("stroke")]:t.color},..."size"in t&&hh(t.size)&&{[r("width")]:t.size,[r("height")]:t.size},..."width"in t&&hh(t.width)&&{[r("width")]:t.width},..."height"in t&&hh(t.height)&&{[r("height")]:t.height},[r("stroke-width")]:_,...p&&{[r("class")]:p},[r("viewBox")]:`0 0 ${c} ${f}`,...t.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},o.node.map(T=>{const[L,y,b]=T,U=t.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...y}:y;return b?[L,U,b]:[L,U]})]}/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Wb(o,t={}){return qb(o,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},Zb=St.createContext({}),Kb=()=>St.useContext(Zb),Qb=St.forwardRef(({color:o,size:t,width:i,height:r,strokeWidth:c,absoluteStrokeWidth:f,nonScalingStroke:d,className:h="",children:m,iconNode:p=[],icon:_={node:p,aliases:[],size:24},...x},S)=>{const{size:E=24,strokeWidth:T=2,absoluteStrokeWidth:L=!1,nonScalingStroke:y=!1,color:b="currentColor",className:U=""}=Kb()??{},G=!!m||Yb(x),[I,F,z=[]]=Wb(_,{color:o??b,width:i??t??E,height:r??t??E,strokeWidth:c??T,absoluteStrokeWidth:f??L,nonScalingStroke:d??y,className:kh(U,h),hasA11yProp:G,attributes:x});return St.createElement(I,{ref:S,...F},[...z.map(([M,N])=>St.createElement(M,N)),...Array.isArray(m)?m:[m]])});/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Dt(o,t=[],i=[]){const r=typeof o=="string"?kb(o,t,i):o,c=St.forwardRef(({className:f,...d},h)=>St.createElement(Qb,{ref:h,icon:r,className:f,...d}));return r.name&&(c.displayName=Xb(r.name)),c}/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_={name:"anchor",size:24,node:[["path",{d:"M12 6v16",key:"nqf5sj"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1",key:"y7qv08"}],["path",{d:"M9 11h6",key:"1fldmi"}],["circle",{cx:"12",cy:"4",r:"2",key:"muu5ef"}]]};m_.node;const Jb=Dt(m_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};g_.node;const $b=Dt(g_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};v_.node;const ro=Dt(v_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};x_.node;const e1=Dt(x_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __={name:"award",size:24,node:[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]};__.node;const t1=Dt(__);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_={name:"box",size:24,node:[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]};S_.node;const n1=Dt(S_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_={name:"building",size:24,node:[["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M12 6h.01",key:"1vi96p"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M16 6h.01",key:"1x0f13"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M8 6h.01",key:"1dz90k"}],["path",{d:"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3",key:"cabbwy"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2",key:"1uxh74"}]]};y_.node;const i1=Dt(y_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_={name:"calculator",size:24,node:[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]};M_.node;const a1=Dt(M_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_={name:"calendar",size:24,node:[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}]]};b_.node;const s1=Dt(b_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};E_.node;const jh=Dt(E_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};T_.node;const Eu=Dt(T_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};A_.node;const zp=Dt(A_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_={name:"coffee",size:24,node:[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]};w_.node;const r1=Dt(w_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_={name:"compass",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]]};C_.node;const R_=Dt(C_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};N_.node;const D_=Dt(N_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_={name:"dumbbell",size:24,node:[["path",{d:"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z",key:"9m4mmf"}],["path",{d:"m2.5 21.5 1.4-1.4",key:"17g3f0"}],["path",{d:"m20.1 3.9 1.4-1.4",key:"1qn309"}],["path",{d:"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z",key:"1t2c92"}],["path",{d:"m9.6 14.4 4.8-4.8",key:"6umqxw"}]]};L_.node;const o1=Dt(L_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};U_.node;const Tu=Dt(U_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_={name:"flame",size:24,node:[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]]};O_.node;const l1=Dt(O_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};P_.node;const Xh=Dt(P_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_={name:"leaf",size:24,node:[["path",{d:"M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20",key:"1wjnjv"}],["path",{d:"M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13",key:"c1ejpn"}]]};I_.node;const c1=Dt(I_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};z_.node;const u1=Dt(z_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};F_.node;const B_=Dt(F_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};H_.node;const f1=Dt(H_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_={name:"message-square",size:24,node:[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]]};G_.node;const d1=Dt(G_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};V_.node;const h1=Dt(V_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_={name:"navigation",size:24,node:[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]]};k_.node;const p1=Dt(k_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_={name:"palette",size:24,node:[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]]};j_.node;const mx=Dt(j_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_={name:"phone",size:24,node:[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]]};X_.node;const Au=Dt(X_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};q_.node;const gx=Dt(q_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_={name:"rotate-cw",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]};W_.node;const m1=Dt(W_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]};Y_.node;const g1=Dt(Y_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};Z_.node;const vx=Dt(Z_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_={name:"shield",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]};K_.node;const qh=Dt(K_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};Q_.node;const v1=Dt(Q_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_={name:"waves-horizontal",size:24,node:[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0",key:"8ddzzs"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0",key:"1wj4st"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0",key:"69x50u"}]],aliases:["waves"]};J_.node;const x1=Dt(J_);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};$_.node;const xl=Dt($_),_1=({data:o,isDark:t,onOpenLeadModal:i})=>{const[r,c]=St.useState(!1),[f,d]=St.useState(!1),[h,m]=St.useState("VIE");return St.useEffect(()=>{const p=()=>{c(window.scrollY>20)};return window.addEventListener("scroll",p),()=>window.removeEventListener("scroll",p)},[]),v.jsxs("header",{className:`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${r?"bg-[#E5DFD6]/90 backdrop-blur-xl border-b border-stone-300/60 shadow-sm py-3":"bg-transparent py-5"}`,children:[v.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:v.jsxs("div",{className:"flex items-center justify-between",children:[v.jsxs("a",{href:"#",className:"flex items-center gap-2.5 group",children:[v.jsxs("div",{className:"flex items-center gap-1.5",children:[v.jsx("span",{className:"w-2.5 h-6 rounded-full bg-[#281912]"}),v.jsx("span",{className:"w-1.5 h-4 rounded-full bg-[#8A6352]"})]}),v.jsx("span",{className:"font-sans font-black tracking-widest text-lg sm:text-xl text-[#281912] uppercase",children:o.brand.name})]}),v.jsx("nav",{className:"hidden md:flex items-center gap-8 lg:gap-10",children:o.navigation.map((p,_)=>v.jsx("a",{href:p.href,className:"text-xs sm:text-sm font-sans font-medium text-[#38261C] hover:text-[#8A6352] transition-colors",children:p.label},_))}),v.jsxs("div",{className:"hidden sm:flex items-center gap-6",children:[v.jsx("button",{onClick:()=>m(h==="VIE"?"ENG":"VIE"),className:"text-xs font-mono font-bold tracking-wider text-stone-700 hover:text-black uppercase cursor-pointer",children:h}),v.jsx("a",{href:"#lead-form",onClick:i,className:"text-xs font-bold tracking-widest uppercase text-[#281912] underline underline-offset-8 hover:text-[#8A6352] transition-colors",children:"CONTACT US"}),v.jsxs("a",{href:`tel:${o.brand.hotline}`,className:"flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#281912] text-white text-xs font-bold tracking-wider hover:bg-[#452D21] transition-all shadow-md active:scale-95",children:[v.jsx(Au,{className:"w-3.5 h-3.5"}),v.jsx("span",{children:o.brand.hotlineFormatted})]})]}),v.jsx("button",{onClick:()=>d(!f),className:"md:hidden p-2 rounded-xl text-[#281912] hover:bg-black/5","aria-label":"Toggle navigation menu",children:f?v.jsx(xl,{className:"w-6 h-6"}):v.jsx(f1,{className:"w-6 h-6"})})]})}),f&&v.jsx("div",{className:"md:hidden bg-[#EAE4DC] border-b border-stone-300 px-6 py-6 shadow-xl animate-fadeIn",children:v.jsxs("div",{className:"flex flex-col gap-4",children:[o.navigation.map((p,_)=>v.jsx("a",{href:p.href,onClick:()=>d(!1),className:"text-base font-semibold text-[#281912] py-2 border-b border-stone-300/40",children:p.label},_)),v.jsxs("div",{className:"pt-4 flex flex-col gap-3",children:[v.jsxs("a",{href:`tel:${o.brand.hotline}`,className:"flex items-center justify-center gap-2 py-3 rounded-full bg-[#281912] text-white text-xs font-bold tracking-wider",children:[v.jsx(Au,{className:"w-4 h-4"}),v.jsxs("span",{children:["HOTLINE: ",o.brand.hotlineFormatted]})]}),v.jsx("a",{href:"#lead-form",onClick:()=>d(!1),className:"flex items-center justify-center gap-2 py-3 rounded-full border border-[#281912] text-[#281912] text-xs font-bold tracking-wider",children:v.jsx("span",{children:"LIÊN HỆ TƯ VẤN (CONTACT US)"})})]})]})})]})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fp="187",S1=0,xx=1,y1=2,vu=1,eS=2,pl=3,Ks=0,ai=1,Da=2,io=0,vl=1,_x=2,Sx=3,yx=4,M1=5,no=100,b1=101,E1=102,T1=103,A1=104,w1=200,C1=201,R1=202,N1=203,tS=204,nS=205,D1=206,L1=207,U1=208,O1=209,P1=210,I1=211,z1=212,F1=213,B1=214,Wh=0,Yh=1,Zh=2,_l=3,Kh=4,Qh=5,Jh=6,$h=7,iS=0,H1=1,G1=2,Ua=0,aS=1,sS=2,rS=3,oS=4,lS=5,cS=6,uS=7,fS=300,oo=301,Sl=302,ph=303,mh=304,ep=1e3,La=1001,tp=1002,Bn=1003,V1=1004,Yc=1005,ii=1006,gh=1007,vs=1008,gi=1009,dS=1010,hS=1011,yl=1012,Bp=1013,ca=1014,ra=1015,ua=1016,Hp=1017,Gp=1018,lo=1020,pS=35902,mS=35899,gS=1021,vS=1022,oa=1023,_s=1026,xs=1027,xS=1028,Vp=1029,Qs=1030,kp=1031,jp=1033,xu=33776,_u=33777,Su=33778,yu=33779,np=35840,ip=35841,ap=35842,sp=35843,rp=36196,op=37492,lp=37496,cp=37488,up=37489,wu=37490,fp=37491,dp=37808,hp=37809,pp=37810,mp=37811,gp=37812,vp=37813,xp=37814,_p=37815,Sp=37816,yp=37817,Mp=37818,bp=37819,Ep=37820,Tp=37821,Ap=36492,wp=36494,Cp=36495,Rp=36283,Np=36284,Cu=36285,Dp=36286,k1=3200,Lp=0,j1=1,gs="",Ri="srgb",Ru="srgb-linear",Nu="linear",Kt="srgb",vh=7680,X1=519,q1=512,W1=513,Y1=514,_S=515,Z1=516,K1=517,SS=518,yS=519,Q1=35044,Mx="300 es",Xi=2e3,Ml=2001;function J1(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Du(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function $1(){const o=Du("canvas");return o.style.display="block",o}const bx={};function Ex(...o){const t="THREE."+o.shift();console.log(t,...o)}function MS(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ut(...o){o=MS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Vt(...o){o=MS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function ao(...o){const t=o.join(" ");t in bx||(bx[t]=!0,ut(...o))}function eE(o,t,i){return new Promise(function(r,c){function f(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const tE={[Wh]:Wh,[Zh]:Jh,[Kh]:Kh,[_l]:Qh,[Yh]:Yh,[Jh]:Zh,[$h]:$h,[Qh]:_l};class $s{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){const r=this._listeners;if(r===void 0)return;const c=r[t];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const r=i[t.type];if(r!==void 0){t.target=this;const c=r.slice(0);for(let f=0,d=c.length;f<d;f++)c[f].call(this,t);t.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=Math.PI/180,Up=180/Math.PI;function El(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Gn[o&255]+Gn[o>>8&255]+Gn[o>>16&255]+Gn[o>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[i&63|128]+Gn[i>>8&255]+"-"+Gn[i>>16&255]+Gn[i>>24&255]+Gn[r&255]+Gn[r>>8&255]+Gn[r>>16&255]+Gn[r>>24&255]).toLowerCase()}function Rt(o,t,i){return Math.max(t,Math.min(i,o))}function nE(o,t){return(o%t+t)%t}function _h(o,t,i){return(1-i)*o+i*t}function iE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Xp(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function aE(o,t){if(t.constructor===Float32Array)return o;const i=Xp(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function sE(o,t){if(t.constructor===Float32Array)return o;const i=Xp(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const $p=class $p{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6],this.y=c[1]*i+c[4]*r+c[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Rt(this.x,t.x,i.x),this.y=Rt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Rt(this.x,t,i),this.y=Rt(this.y,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Rt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),c=Math.sin(i),f=this.x-t.x,d=this.y-t.y;return this.x=f*r-d*c+t.x,this.y=f*c+d*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$p.prototype.isVector2=!0;let Nt=$p;class fo{constructor(t=0,i=0,r=0,c=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=c}static slerpFlat(t,i,r,c,f,d,h){let m=r[c+0],p=r[c+1],_=r[c+2],x=r[c+3],S=f[d+0],E=f[d+1],T=f[d+2],L=f[d+3];if(x!==L||m!==S||p!==E||_!==T){let y=m*S+p*E+_*T+x*L;y<0&&(S=-S,E=-E,T=-T,L=-L,y=-y);let b=1-h;if(y<.9995){const U=Math.acos(y),G=Math.sin(U);b=Math.sin(b*U)/G,h=Math.sin(h*U)/G,m=m*b+S*h,p=p*b+E*h,_=_*b+T*h,x=x*b+L*h}else{m=m*b+S*h,p=p*b+E*h,_=_*b+T*h,x=x*b+L*h;const U=1/Math.sqrt(m*m+p*p+_*_+x*x);m*=U,p*=U,_*=U,x*=U}}t[i]=m,t[i+1]=p,t[i+2]=_,t[i+3]=x}static multiplyQuaternionsFlat(t,i,r,c,f,d){const h=r[c],m=r[c+1],p=r[c+2],_=r[c+3],x=f[d],S=f[d+1],E=f[d+2],T=f[d+3];return t[i]=h*T+_*x+m*E-p*S,t[i+1]=m*T+_*S+p*x-h*E,t[i+2]=p*T+_*E+h*S-m*x,t[i+3]=_*T-h*x-m*S-p*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,c){return this._x=t,this._y=i,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,c=t._y,f=t._z,d=t._order,h=Math.cos,m=Math.sin,p=h(r/2),_=h(c/2),x=h(f/2),S=m(r/2),E=m(c/2),T=m(f/2);switch(d){case"XYZ":this._x=S*_*x+p*E*T,this._y=p*E*x-S*_*T,this._z=p*_*T+S*E*x,this._w=p*_*x-S*E*T;break;case"YXZ":this._x=S*_*x+p*E*T,this._y=p*E*x-S*_*T,this._z=p*_*T-S*E*x,this._w=p*_*x+S*E*T;break;case"ZXY":this._x=S*_*x-p*E*T,this._y=p*E*x+S*_*T,this._z=p*_*T+S*E*x,this._w=p*_*x-S*E*T;break;case"ZYX":this._x=S*_*x-p*E*T,this._y=p*E*x+S*_*T,this._z=p*_*T-S*E*x,this._w=p*_*x+S*E*T;break;case"YZX":this._x=S*_*x+p*E*T,this._y=p*E*x+S*_*T,this._z=p*_*T-S*E*x,this._w=p*_*x-S*E*T;break;case"XZY":this._x=S*_*x-p*E*T,this._y=p*E*x-S*_*T,this._z=p*_*T+S*E*x,this._w=p*_*x+S*E*T;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,c=Math.sin(r);return this._x=t.x*c,this._y=t.y*c,this._z=t.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],c=i[4],f=i[8],d=i[1],h=i[5],m=i[9],p=i[2],_=i[6],x=i[10],S=r+h+x;if(S>0){const E=.5/Math.sqrt(S+1);this._w=.25/E,this._x=(_-m)*E,this._y=(f-p)*E,this._z=(d-c)*E}else if(r>h&&r>x){const E=2*Math.sqrt(1+r-h-x);this._w=(_-m)/E,this._x=.25*E,this._y=(c+d)/E,this._z=(f+p)/E}else if(h>x){const E=2*Math.sqrt(1+h-r-x);this._w=(f-p)/E,this._x=(c+d)/E,this._y=.25*E,this._z=(m+_)/E}else{const E=2*Math.sqrt(1+x-r-h);this._w=(d-c)/E,this._x=(f+p)/E,this._y=(m+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Rt(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const c=Math.min(1,i/r);return this.slerp(t,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,c=t._y,f=t._z,d=t._w,h=i._x,m=i._y,p=i._z,_=i._w;return this._x=r*_+d*h+c*p-f*m,this._y=c*_+d*m+f*h-r*p,this._z=f*_+d*p+r*m-c*h,this._w=d*_-r*h-c*m-f*p,this._onChangeCallback(),this}slerp(t,i){let r=t._x,c=t._y,f=t._z,d=t._w,h=this.dot(t);h<0&&(r=-r,c=-c,f=-f,d=-d,h=-h);let m=1-i;if(h<.9995){const p=Math.acos(h),_=Math.sin(p);m=Math.sin(m*p)/_,i=Math.sin(i*p)/_,this._x=this._x*m+r*i,this._y=this._y*m+c*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+c*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(t),c*Math.cos(t),f*Math.sin(i),f*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const em=class em{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Tx.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Tx.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,c=this.z,f=t.elements;return this.x=f[0]*i+f[3]*r+f[6]*c,this.y=f[1]*i+f[4]*r+f[7]*c,this.z=f[2]*i+f[5]*r+f[8]*c,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,c=this.z,f=t.elements,d=1/(f[3]*i+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*c+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*c+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*c+f[14])*d,this}applyQuaternion(t){const i=this.x,r=this.y,c=this.z,f=t.x,d=t.y,h=t.z,m=t.w,p=2*(d*c-h*r),_=2*(h*i-f*c),x=2*(f*r-d*i);return this.x=i+m*p+d*x-h*_,this.y=r+m*_+h*p-f*x,this.z=c+m*x+f*_-d*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,c=this.z,f=t.elements;return this.x=f[0]*i+f[4]*r+f[8]*c,this.y=f[1]*i+f[5]*r+f[9]*c,this.z=f[2]*i+f[6]*r+f[10]*c,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Rt(this.x,t.x,i.x),this.y=Rt(this.y,t.y,i.y),this.z=Rt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Rt(this.x,t,i),this.y=Rt(this.y,t,i),this.z=Rt(this.z,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,c=t.y,f=t.z,d=i.x,h=i.y,m=i.z;return this.x=c*m-f*h,this.y=f*d-r*m,this.z=r*h-c*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Rt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,c=this.z-t.z;return i*i+r*r+c*c}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const c=Math.sin(i)*t;return this.x=c*Math.sin(r),this.y=Math.cos(i)*t,this.z=c*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),c=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=c,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};em.prototype.isVector3=!0;let ve=em;const Sh=new ve,Tx=new fo,tm=class tm{constructor(t,i,r,c,f,d,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,c,f,d,h,m,p)}set(t,i,r,c,f,d,h,m,p){const _=this.elements;return _[0]=t,_[1]=c,_[2]=h,_[3]=i,_[4]=f,_[5]=m,_[6]=r,_[7]=d,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,c=i.elements,f=this.elements,d=r[0],h=r[3],m=r[6],p=r[1],_=r[4],x=r[7],S=r[2],E=r[5],T=r[8],L=c[0],y=c[3],b=c[6],U=c[1],G=c[4],I=c[7],F=c[2],z=c[5],M=c[8];return f[0]=d*L+h*U+m*F,f[3]=d*y+h*G+m*z,f[6]=d*b+h*I+m*M,f[1]=p*L+_*U+x*F,f[4]=p*y+_*G+x*z,f[7]=p*b+_*I+x*M,f[2]=S*L+E*U+T*F,f[5]=S*y+E*G+T*z,f[8]=S*b+E*I+T*M,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],c=t[2],f=t[3],d=t[4],h=t[5],m=t[6],p=t[7],_=t[8];return i*d*_-i*h*p-r*f*_+r*h*m+c*f*p-c*d*m}invert(){const t=this.elements,i=t[0],r=t[1],c=t[2],f=t[3],d=t[4],h=t[5],m=t[6],p=t[7],_=t[8],x=_*d-h*p,S=h*m-_*f,E=p*f-d*m,T=i*x+r*S+c*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const L=1/T;return t[0]=x*L,t[1]=(c*p-_*r)*L,t[2]=(h*r-c*d)*L,t[3]=S*L,t[4]=(_*i-c*m)*L,t[5]=(c*f-h*i)*L,t[6]=E*L,t[7]=(r*m-p*i)*L,t[8]=(d*i-r*f)*L,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,c,f,d,h){const m=Math.cos(f),p=Math.sin(f);return this.set(r*m,r*p,-r*(m*d+p*h)+d+t,-c*p,c*m,-c*(-p*d+m*h)+h+i,0,0,1),this}scale(t,i){return ao("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(t,i)),this}rotate(t){return ao("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-t)),this}translate(t,i){return ao("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let c=0;c<9;c++)if(i[c]!==r[c])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tm.prototype.isMatrix3=!0;let ft=tm;const yh=new ft,Ax=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wx=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rE(){const o={enabled:!0,workingColorSpace:Ru,spaces:{},convert:function(c,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Kt&&(c.r=Oa(c.r),c.g=Oa(c.g),c.b=Oa(c.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Kt&&(c.r=so(c.r),c.g=so(c.g),c.b=so(c.b))),c},workingToColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},colorSpaceToWorking:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===gs?Nu:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,d){return c.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Ru]:{primaries:t,whitePoint:r,transfer:Nu,toXYZ:Ax,fromXYZ:wx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:t,whitePoint:r,transfer:Kt,toXYZ:Ax,fromXYZ:wx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),o}const Ot=rE();function Oa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function so(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let jr;class oE{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{jr===void 0&&(jr=Du("canvas")),jr.width=t.width,jr.height=t.height;const c=jr.getContext("2d");t instanceof ImageData?c.putImageData(t,0,0):c.drawImage(t,0,0,t.width,t.height),r=jr}return r.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Du("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const c=r.getImageData(0,0,t.width,t.height),f=c.data;for(let d=0;d<f.length;d++)f[d]=Oa(f[d]/255)*255;return r.putImageData(c,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Oa(i[r]/255)*255):i[r]=Oa(i[r]);return{data:i,width:t.width,height:t.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lE=0;class qp{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lE++}),this.uuid=El(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let d=0,h=c.length;d<h;d++)c[d].isDataTexture?f.push(Mh(c[d].image)):f.push(Mh(c[d]))}else f=Mh(c);r.url=f}return i||(t.images[this.uuid]=r),r}}function Mh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?oE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}let cE=0;const bh=new ve;class Kn extends $s{constructor(t=Kn.DEFAULT_IMAGE,i=Kn.DEFAULT_MAPPING,r=La,c=La,f=ii,d=vs,h=oa,m=gi,p=Kn.DEFAULT_ANISOTROPY,_=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=El(),this.name="",this.source=new qp(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const r=t[i];if(r===void 0){ut(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){ut(`Texture.setValues(): property '${i}' does not exist.`);continue}c&&r&&c.isVector2&&r.isVector2||c&&r&&c.isVector3&&r.isVector3||c&&r&&c.isMatrix3&&r.isMatrix3?c.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ep:t.x=t.x-Math.floor(t.x);break;case La:t.x=t.x<0?0:1;break;case tp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ep:t.y=t.y-Math.floor(t.y);break;case La:t.y=t.y<0?0:1;break;case tp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=fS;Kn.DEFAULT_ANISOTROPY=1;const nm=class nm{constructor(t=0,i=0,r=0,c=1){this.x=t,this.y=i,this.z=r,this.w=c}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,c){return this.x=t,this.y=i,this.z=r,this.w=c,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,c=this.z,f=this.w,d=t.elements;return this.x=d[0]*i+d[4]*r+d[8]*c+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*c+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*c+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*c+d[15]*f,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,c,f;const m=t.elements,p=m[0],_=m[4],x=m[8],S=m[1],E=m[5],T=m[9],L=m[2],y=m[6],b=m[10];if(Math.abs(_-S)<.01&&Math.abs(x-L)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+S)<.1&&Math.abs(x+L)<.1&&Math.abs(T+y)<.1&&Math.abs(p+E+b-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const G=(p+1)/2,I=(E+1)/2,F=(b+1)/2,z=(_+S)/4,M=(x+L)/4,N=(T+y)/4;return G>I&&G>F?G<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(G),c=z/r,f=M/r):I>F?I<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(I),r=z/c,f=N/c):F<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(F),r=M/f,c=N/f),this.set(r,c,f,i),this}let U=Math.sqrt((y-T)*(y-T)+(x-L)*(x-L)+(S-_)*(S-_));return Math.abs(U)<.001&&(U=1),this.x=(y-T)/U,this.y=(x-L)/U,this.z=(S-_)/U,this.w=Math.acos((p+E+b-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Rt(this.x,t.x,i.x),this.y=Rt(this.y,t.y,i.y),this.z=Rt(this.z,t.z,i.z),this.w=Rt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Rt(this.x,t,i),this.y=Rt(this.y,t,i),this.z=Rt(this.z,t,i),this.w=Rt(this.w,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Rt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nm.prototype.isVector4=!0;let cn=nm;class uE extends $s{constructor(t=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=r.depth,this.scissor=new cn(0,0,t,i),this.scissorTest=!1,this.viewport=new cn(0,0,t,i),this.textures=[];const c=r.count;for(let f=0;f<c;f++)this.textures[f]=new Kn({width:t,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=t,this.textures[c].image.height=i,this.textures[c].image.depth=r,this.textures[c].isData3DTexture!==!0&&(this.textures[c].isArrayTexture=this.textures[c].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},t.textures[i].image);this.textures[i].source=new qp(c)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class la extends uE{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class bS extends Kn{constructor(t=null,i=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:c},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fE extends Kn{constructor(t=null,i=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:c},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Uu=class Uu{constructor(t,i,r,c,f,d,h,m,p,_,x,S,E,T,L,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,c,f,d,h,m,p,_,x,S,E,T,L,y)}set(t,i,r,c,f,d,h,m,p,_,x,S,E,T,L,y){const b=this.elements;return b[0]=t,b[4]=i,b[8]=r,b[12]=c,b[1]=f,b[5]=d,b[9]=h,b[13]=m,b[2]=p,b[6]=_,b[10]=x,b[14]=S,b[3]=E,b[7]=T,b[11]=L,b[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uu().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,r=t.elements,c=1/Xr.setFromMatrixColumn(t,0).length(),f=1/Xr.setFromMatrixColumn(t,1).length(),d=1/Xr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*c,i[1]=r[1]*c,i[2]=r[2]*c,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,c=t.y,f=t.z,d=Math.cos(r),h=Math.sin(r),m=Math.cos(c),p=Math.sin(c),_=Math.cos(f),x=Math.sin(f);if(t.order==="XYZ"){const S=d*_,E=d*x,T=h*_,L=h*x;i[0]=m*_,i[4]=-m*x,i[8]=p,i[1]=E+T*p,i[5]=S-L*p,i[9]=-h*m,i[2]=L-S*p,i[6]=T+E*p,i[10]=d*m}else if(t.order==="YXZ"){const S=m*_,E=m*x,T=p*_,L=p*x;i[0]=S+L*h,i[4]=T*h-E,i[8]=d*p,i[1]=d*x,i[5]=d*_,i[9]=-h,i[2]=E*h-T,i[6]=L+S*h,i[10]=d*m}else if(t.order==="ZXY"){const S=m*_,E=m*x,T=p*_,L=p*x;i[0]=S-L*h,i[4]=-d*x,i[8]=T+E*h,i[1]=E+T*h,i[5]=d*_,i[9]=L-S*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(t.order==="ZYX"){const S=d*_,E=d*x,T=h*_,L=h*x;i[0]=m*_,i[4]=T*p-E,i[8]=S*p+L,i[1]=m*x,i[5]=L*p+S,i[9]=E*p-T,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(t.order==="YZX"){const S=d*m,E=d*p,T=h*m,L=h*p;i[0]=m*_,i[4]=L-S*x,i[8]=T*x+E,i[1]=x,i[5]=d*_,i[9]=-h*_,i[2]=-p*_,i[6]=E*x+T,i[10]=S-L*x}else if(t.order==="XZY"){const S=d*m,E=d*p,T=h*m,L=h*p;i[0]=m*_,i[4]=-x,i[8]=p*_,i[1]=S*x+L,i[5]=d*_,i[9]=E*x-T,i[2]=T*x-E,i[6]=h*_,i[10]=L*x+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dE,t,hE)}lookAt(t,i,r){const c=this.elements;return pi.subVectors(t,i),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),us.crossVectors(r,pi),us.lengthSq()===0&&(Math.abs(r.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),us.crossVectors(r,pi)),us.normalize(),Zc.crossVectors(pi,us),c[0]=us.x,c[4]=Zc.x,c[8]=pi.x,c[1]=us.y,c[5]=Zc.y,c[9]=pi.y,c[2]=us.z,c[6]=Zc.z,c[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,c=i.elements,f=this.elements,d=r[0],h=r[4],m=r[8],p=r[12],_=r[1],x=r[5],S=r[9],E=r[13],T=r[2],L=r[6],y=r[10],b=r[14],U=r[3],G=r[7],I=r[11],F=r[15],z=c[0],M=c[4],N=c[8],J=c[12],j=c[1],Y=c[5],te=c[9],he=c[13],V=c[2],ne=c[6],Z=c[10],W=c[14],ge=c[3],ae=c[7],O=c[11],D=c[15];return f[0]=d*z+h*j+m*V+p*ge,f[4]=d*M+h*Y+m*ne+p*ae,f[8]=d*N+h*te+m*Z+p*O,f[12]=d*J+h*he+m*W+p*D,f[1]=_*z+x*j+S*V+E*ge,f[5]=_*M+x*Y+S*ne+E*ae,f[9]=_*N+x*te+S*Z+E*O,f[13]=_*J+x*he+S*W+E*D,f[2]=T*z+L*j+y*V+b*ge,f[6]=T*M+L*Y+y*ne+b*ae,f[10]=T*N+L*te+y*Z+b*O,f[14]=T*J+L*he+y*W+b*D,f[3]=U*z+G*j+I*V+F*ge,f[7]=U*M+G*Y+I*ne+F*ae,f[11]=U*N+G*te+I*Z+F*O,f[15]=U*J+G*he+I*W+F*D,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],c=t[8],f=t[12],d=t[1],h=t[5],m=t[9],p=t[13],_=t[2],x=t[6],S=t[10],E=t[14],T=t[3],L=t[7],y=t[11],b=t[15],U=m*E-p*S,G=h*E-p*x,I=h*S-m*x,F=d*E-p*_,z=d*S-m*_,M=d*x-h*_;return i*(L*U-y*G+b*I)-r*(T*U-y*F+b*z)+c*(T*G-L*F+b*M)-f*(T*I-L*z+y*M)}determinantAffine(){const t=this.elements,i=t[0],r=t[4],c=t[8],f=t[1],d=t[5],h=t[9],m=t[2],p=t[6],_=t[10];return i*(d*_-h*p)-r*(f*_-h*m)+c*(f*p-d*m)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const c=this.elements;return t.isVector3?(c[12]=t.x,c[13]=t.y,c[14]=t.z):(c[12]=t,c[13]=i,c[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],c=t[2],f=t[3],d=t[4],h=t[5],m=t[6],p=t[7],_=t[8],x=t[9],S=t[10],E=t[11],T=t[12],L=t[13],y=t[14],b=t[15],U=i*h-r*d,G=i*m-c*d,I=i*p-f*d,F=r*m-c*h,z=r*p-f*h,M=c*p-f*m,N=_*L-x*T,J=_*y-S*T,j=_*b-E*T,Y=x*y-S*L,te=x*b-E*L,he=S*b-E*y,V=U*he-G*te+I*Y+F*j-z*J+M*N;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ne=1/V;return t[0]=(h*he-m*te+p*Y)*ne,t[1]=(c*te-r*he-f*Y)*ne,t[2]=(L*M-y*z+b*F)*ne,t[3]=(S*z-x*M-E*F)*ne,t[4]=(m*j-d*he-p*J)*ne,t[5]=(i*he-c*j+f*J)*ne,t[6]=(y*I-T*M-b*G)*ne,t[7]=(_*M-S*I+E*G)*ne,t[8]=(d*te-h*j+p*N)*ne,t[9]=(r*j-i*te-f*N)*ne,t[10]=(T*z-L*I+b*U)*ne,t[11]=(x*I-_*z-E*U)*ne,t[12]=(h*J-d*Y-m*N)*ne,t[13]=(i*Y-r*J+c*N)*ne,t[14]=(L*G-T*F-y*U)*ne,t[15]=(_*F-x*G+S*U)*ne,this}scale(t){const i=this.elements,r=t.x,c=t.y,f=t.z;return i[0]*=r,i[4]*=c,i[8]*=f,i[1]*=r,i[5]*=c,i[9]*=f,i[2]*=r,i[6]*=c,i[10]*=f,i[3]*=r,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],c=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,c))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),c=Math.sin(i),f=1-r,d=t.x,h=t.y,m=t.z,p=f*d,_=f*h;return this.set(p*d+r,p*h-c*m,p*m+c*h,0,p*h+c*m,_*h+r,_*m-c*d,0,p*m-c*h,_*m+c*d,f*m*m+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,c,f,d){return this.set(1,r,f,0,t,1,d,0,i,c,1,0,0,0,0,1),this}compose(t,i,r){const c=this.elements,f=i._x,d=i._y,h=i._z,m=i._w,p=f+f,_=d+d,x=h+h,S=f*p,E=f*_,T=f*x,L=d*_,y=d*x,b=h*x,U=m*p,G=m*_,I=m*x,F=r.x,z=r.y,M=r.z;return c[0]=(1-(L+b))*F,c[1]=(E+I)*F,c[2]=(T-G)*F,c[3]=0,c[4]=(E-I)*z,c[5]=(1-(S+b))*z,c[6]=(y+U)*z,c[7]=0,c[8]=(T+G)*M,c[9]=(y-U)*M,c[10]=(1-(S+L))*M,c[11]=0,c[12]=t.x,c[13]=t.y,c[14]=t.z,c[15]=1,this}decompose(t,i,r){const c=this.elements;t.x=c[12],t.y=c[13],t.z=c[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let d=Xr.set(c[0],c[1],c[2]).length();const h=Xr.set(c[4],c[5],c[6]).length(),m=Xr.set(c[8],c[9],c[10]).length();f<0&&(d=-d),Gi.copy(this);const p=1/d,_=1/h,x=1/m;return Gi.elements[0]*=p,Gi.elements[1]*=p,Gi.elements[2]*=p,Gi.elements[4]*=_,Gi.elements[5]*=_,Gi.elements[6]*=_,Gi.elements[8]*=x,Gi.elements[9]*=x,Gi.elements[10]*=x,i.setFromRotationMatrix(Gi),r.x=d,r.y=h,r.z=m,this}makePerspective(t,i,r,c,f,d,h=Xi,m=!1){const p=this.elements,_=2*f/(i-t),x=2*f/(r-c),S=(i+t)/(i-t),E=(r+c)/(r-c);let T,L;if(m)T=f/(d-f),L=d*f/(d-f);else if(h===Xi)T=-(d+f)/(d-f),L=-2*d*f/(d-f);else if(h===Ml)T=-d/(d-f),L=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=x,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=L,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,r,c,f,d,h=Xi,m=!1){const p=this.elements,_=2/(i-t),x=2/(r-c),S=-(i+t)/(i-t),E=-(r+c)/(r-c);let T,L;if(m)T=1/(d-f),L=d/(d-f);else if(h===Xi)T=-2/(d-f),L=-(d+f)/(d-f);else if(h===Ml)T=-1/(d-f),L=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=x,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=T,p[14]=L,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let c=0;c<16;c++)if(i[c]!==r[c])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};Uu.prototype.isMatrix4=!0;let un=Uu;const Xr=new ve,Gi=new un,dE=new ve(0,0,0),hE=new ve(1,1,1),us=new ve,Zc=new ve,pi=new ve,Cx=new un,Rx=new fo;class Ss{constructor(t=0,i=0,r=0,c=Ss.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=c}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,c=this._order){return this._x=t,this._y=i,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const c=t.elements,f=c[0],d=c[4],h=c[8],m=c[1],p=c[5],_=c[9],x=c[2],S=c[6],E=c[10];switch(i){case"XYZ":this._y=Math.asin(Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-x,f),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-x,E),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-Rt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(S,E),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Rt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-x,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,E),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Cx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cx,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Rx.setFromEuler(this),this.setFromQuaternion(Rx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ss.DEFAULT_ORDER="XYZ";class ES{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pE=0;const Nx=new ve,qr=new fo,Aa=new un,Kc=new ve,cl=new ve,mE=new ve,gE=new fo,Dx=new ve(1,0,0),Lx=new ve(0,1,0),Ux=new ve(0,0,1),Ox={type:"added"},vE={type:"removed"},Wr={type:"childadded",child:null},Eh={type:"childremoved",child:null};class kn extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pE++}),this.uuid=El(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const t=new ve,i=new Ss,r=new fo,c=new ve(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new un},normalMatrix:{value:new ft}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ES,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return qr.setFromAxisAngle(t,i),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,i){return qr.setFromAxisAngle(t,i),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(Dx,t)}rotateY(t){return this.rotateOnAxis(Lx,t)}rotateZ(t){return this.rotateOnAxis(Ux,t)}translateOnAxis(t,i){return Nx.copy(t).applyQuaternion(this.quaternion),this.position.add(Nx.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Dx,t)}translateY(t){return this.translateOnAxis(Lx,t)}translateZ(t){return this.translateOnAxis(Ux,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Aa.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Kc.copy(t):Kc.set(t,i,r);const c=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Aa.lookAt(cl,Kc,this.up):Aa.lookAt(Kc,cl,this.up),this.quaternion.setFromRotationMatrix(Aa),c&&(Aa.extractRotation(c.matrixWorld),qr.setFromRotationMatrix(Aa),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ox),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(vE),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Aa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Aa.multiply(t.parent.matrixWorld)),t.applyMatrix4(Aa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ox),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,c=this.children.length;r<c;r++){const d=this.children[r].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,t,mE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,gE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,r=t.y,c=t.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*c,f[13]+=r-f[1]*i-f[5]*r-f[9]*c,f[14]+=c-f[2]*i-f[6]*r-f[10]*c}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){const c=this.parent;if(t===!0&&c!==null&&c.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,r)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,c.name=this.name,c.castShadow=this.castShadow,c.receiveShadow=this.receiveShadow,c.visible=this.visible,c.frustumCulled=this.frustumCulled,c.renderOrder=this.renderOrder,c.static=this.static,c.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.pivot!==null&&(c.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(c.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(c.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(h=>({...h})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(t),c.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function f(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const x=m[p];f(t.shapes,x)}else f(t.shapes,m)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(t.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(f(t.materials,this.material[m]));c.material=h}else c.material=f(t.materials,this.material);if(this.children.length>0){c.children=[];for(let h=0;h<this.children.length;h++)c.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){c.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];c.animations.push(f(t.animations,m))}}if(i){const h=d(t.geometries),m=d(t.materials),p=d(t.textures),_=d(t.images),x=d(t.shapes),S=d(t.skeletons),E=d(t.animations),T=d(t.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),x.length>0&&(r.shapes=x),S.length>0&&(r.skeletons=S),E.length>0&&(r.animations=E),T.length>0&&(r.nodes=T)}return r.object=c,r;function d(h){const m=[];for(const p in h){const _=h[p];delete _.metadata,m.push(_)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const c=t.children[r];this.add(c.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kn.DEFAULT_UP=new ve(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ml extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xE={type:"move"};class Th{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ml,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ml,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ve,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ve),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ml,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ve,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ve,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let c=null,f=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){d=!0;for(const L of t.hand.values()){const y=i.getJointPose(L,r),b=this._getHandJoint(p,L);y!==null&&(b.matrix.fromArray(y.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=y.radius),b.visible=y!==null}const _=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],S=_.position.distanceTo(x.position),E=.02,T=.005;p.inputState.pinching&&S>E+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&S<=E-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(f=i.getPose(t.gripSpace,r),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(c=i.getPose(t.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(xE)))}return h!==null&&(h.visible=c!==null),m!==null&&(m.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new ml;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const TS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Qc={h:0,s:0,l:0};function Ah(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class At{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const c=t;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ot.colorSpaceToWorking(this,i),this}setRGB(t,i,r,c=Ot.workingColorSpace){return this.r=t,this.g=i,this.b=r,Ot.colorSpaceToWorking(this,c),this}setHSL(t,i,r,c=Ot.workingColorSpace){if(t=nE(t,1),i=Rt(i,0,1),r=Rt(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=Ah(d,f,t+1/3),this.g=Ah(d,f,t),this.b=Ah(d,f,t-1/3)}return Ot.colorSpaceToWorking(this,c),this}setStyle(t,i=Ri){function r(f){f!==void 0&&parseFloat(f)<1&&ut("Color: Alpha component of "+t+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(t)){let f;const d=c[1],h=c[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:ut("Color: Unknown color model "+t)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(t)){const f=c[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ri){const r=TS[t.toLowerCase()];return r!==void 0?this.setHex(r,i):ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oa(t.r),this.g=Oa(t.g),this.b=Oa(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ri){return Ot.workingToColorSpace(Vn.copy(this),t),Math.round(Rt(Vn.r*255,0,255))*65536+Math.round(Rt(Vn.g*255,0,255))*256+Math.round(Rt(Vn.b*255,0,255))}getHexString(t=Ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ot.workingColorSpace){Ot.workingToColorSpace(Vn.copy(this),i);const r=Vn.r,c=Vn.g,f=Vn.b,d=Math.max(r,c,f),h=Math.min(r,c,f);let m,p;const _=(h+d)/2;if(h===d)m=0,p=0;else{const x=d-h;switch(p=_<=.5?x/(d+h):x/(2-d-h),d){case r:m=(c-f)/x+(c<f?6:0);break;case c:m=(f-r)/x+2;break;case f:m=(r-c)/x+4;break}m/=6}return t.h=m,t.s=p,t.l=_,t}getRGB(t,i=Ot.workingColorSpace){return Ot.workingToColorSpace(Vn.copy(this),i),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Ri){Ot.workingToColorSpace(Vn.copy(this),t);const i=Vn.r,r=Vn.g,c=Vn.b;return t!==Ri?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(t,i,r){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+i,fs.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(fs),t.getHSL(Qc);const r=_h(fs.h,Qc.h,i),c=_h(fs.s,Qc.s,i),f=_h(fs.l,Qc.l,i);return this.setHSL(r,c,f),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,c=this.b,f=t.elements;return this.r=f[0]*i+f[3]*r+f[6]*c,this.g=f[1]*i+f[4]*r+f[7]*c,this.b=f[2]*i+f[5]*r+f[8]*c,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new At;At.NAMES=TS;class _E extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ss,this.environmentIntensity=1,this.environmentRotation=new Ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Vi=new ve,wa=new ve,wh=new ve,Ca=new ve,Yr=new ve,Zr=new ve,Px=new ve,Ch=new ve,Rh=new ve,Nh=new ve,Dh=new cn,Lh=new cn,Uh=new cn;class ji{constructor(t=new ve,i=new ve,r=new ve){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,c){c.subVectors(r,i),Vi.subVectors(t,i),c.cross(Vi);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(t,i,r,c,f){Vi.subVectors(c,i),wa.subVectors(r,i),wh.subVectors(t,i);const d=Vi.dot(Vi),h=Vi.dot(wa),m=Vi.dot(wh),p=wa.dot(wa),_=wa.dot(wh),x=d*p-h*h;if(x===0)return f.set(0,0,0),null;const S=1/x,E=(p*m-h*_)*S,T=(d*_-h*m)*S;return f.set(1-E-T,T,E)}static containsPoint(t,i,r,c){return this.getBarycoord(t,i,r,c,Ca)===null?!1:Ca.x>=0&&Ca.y>=0&&Ca.x+Ca.y<=1}static getInterpolation(t,i,r,c,f,d,h,m){return this.getBarycoord(t,i,r,c,Ca)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,Ca.x),m.addScaledVector(d,Ca.y),m.addScaledVector(h,Ca.z),m)}static getInterpolatedAttribute(t,i,r,c,f,d){return Dh.setScalar(0),Lh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(t,i),Lh.fromBufferAttribute(t,r),Uh.fromBufferAttribute(t,c),d.setScalar(0),d.addScaledVector(Dh,f.x),d.addScaledVector(Lh,f.y),d.addScaledVector(Uh,f.z),d}static isFrontFacing(t,i,r,c){return Vi.subVectors(r,i),wa.subVectors(t,i),Vi.cross(wa).dot(c)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,c){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[c]),this}setFromAttributeAndIndices(t,i,r,c){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,c),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),Vi.cross(wa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ji.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ji.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,c,f){return ji.getInterpolation(t,this.a,this.b,this.c,i,r,c,f)}containsPoint(t){return ji.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ji.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,c=this.b,f=this.c;let d,h;Yr.subVectors(c,r),Zr.subVectors(f,r),Ch.subVectors(t,r);const m=Yr.dot(Ch),p=Zr.dot(Ch);if(m<=0&&p<=0)return i.copy(r);Rh.subVectors(t,c);const _=Yr.dot(Rh),x=Zr.dot(Rh);if(_>=0&&x<=_)return i.copy(c);const S=m*x-_*p;if(S<=0&&m>=0&&_<=0&&m-_>0)return d=m/(m-_),i.copy(r).addScaledVector(Yr,d);Nh.subVectors(t,f);const E=Yr.dot(Nh),T=Zr.dot(Nh);if(T>=0&&E<=T)return i.copy(f);const L=E*p-m*T;if(L<=0&&p>=0&&T<=0)return h=p/(p-T),i.copy(r).addScaledVector(Zr,h);const y=_*T-E*x;if(y<=0&&x-_>=0&&E-T>=0)return Px.subVectors(f,c),h=(x-_)/(x-_+(E-T)),i.copy(c).addScaledVector(Px,h);const b=1/(y+L+S);return d=L*b,h=S*b,i.copy(r).addScaledVector(Yr,d).addScaledVector(Zr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Tl{constructor(t=new ve(1/0,1/0,1/0),i=new ve(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(ki.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(ki.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=ki.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,ki):ki.fromBufferAttribute(f,d),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jc.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Jc.copy(r.boundingBox)),Jc.applyMatrix4(t.matrixWorld),this.union(Jc)}const c=t.children;for(let f=0,d=c.length;f<d;f++)this.expandByObject(c[f],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ul),$c.subVectors(this.max,ul),Kr.subVectors(t.a,ul),Qr.subVectors(t.b,ul),Jr.subVectors(t.c,ul),ds.subVectors(Qr,Kr),hs.subVectors(Jr,Qr),Xs.subVectors(Kr,Jr);let i=[0,-ds.z,ds.y,0,-hs.z,hs.y,0,-Xs.z,Xs.y,ds.z,0,-ds.x,hs.z,0,-hs.x,Xs.z,0,-Xs.x,-ds.y,ds.x,0,-hs.y,hs.x,0,-Xs.y,Xs.x,0];return!Oh(i,Kr,Qr,Jr,$c)||(i=[1,0,0,0,1,0,0,0,1],!Oh(i,Kr,Qr,Jr,$c))?!1:(eu.crossVectors(ds,hs),i=[eu.x,eu.y,eu.z],Oh(i,Kr,Qr,Jr,$c))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ra[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ra[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ra[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ra[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ra[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ra[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ra[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ra[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ra),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ra=[new ve,new ve,new ve,new ve,new ve,new ve,new ve,new ve],ki=new ve,Jc=new Tl,Kr=new ve,Qr=new ve,Jr=new ve,ds=new ve,hs=new ve,Xs=new ve,ul=new ve,$c=new ve,eu=new ve,qs=new ve;function Oh(o,t,i,r,c){for(let f=0,d=o.length-3;f<=d;f+=3){qs.fromArray(o,f);const h=c.x*Math.abs(qs.x)+c.y*Math.abs(qs.y)+c.z*Math.abs(qs.z),m=t.dot(qs),p=i.dot(qs),_=r.dot(qs);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>h)return!1}return!0}const _n=new ve,tu=new Nt;let SE=0;class Zs extends $s{constructor(t,i,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SE++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=Q1,this.updateRanges=[],this.gpuType=ra,this.version=0,this._normalizationScale=t!==void 0?Xp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[t+c]=i.array[r+c];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)tu.fromBufferAttribute(this,i),tu.applyMatrix3(t),this.setXY(i,tu.x,tu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix3(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix4(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyNormalMatrix(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.transformDirection(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,c){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),c=this._normalize(c)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=c,this}setXYZW(t,i,r,c,f){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),c=this._normalize(c),f=this._normalize(f)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=c,this.array[t+3]=f,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):aE(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):sE(t,this.array)}}class AS extends Zs{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class wS extends Zs{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class Li extends Zs{constructor(t,i,r){super(new Float32Array(t),i,r)}}const yE=new Tl,fl=new ve,Ph=new ve;class Wp{constructor(t=new ve,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):yE.setFromPoints(t).getCenter(r);let c=0;for(let f=0,d=t.length;f<d;f++)c=Math.max(c,r.distanceToSquared(t[f]));return this.radius=Math.sqrt(c),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fl.subVectors(t,this.center);const i=fl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),c=(r-this.radius)*.5;this.center.addScaledVector(fl,c/r),this.radius+=c}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fl.copy(t.center).add(Ph)),this.expandByPoint(fl.copy(t.center).sub(Ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ME=0;const Ci=new un,Ih=new kn,$r=new ve,mi=new Tl,dl=new Tl,Dn=new ve;class ys extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ME++}),this.uuid=El(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(J1(t)?wS:AS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new ft().getNormalMatrix(t);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(t),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,i,r){return Ci.makeTranslation(t,i,r),this.applyMatrix4(Ci),this}scale(t,i,r){return Ci.makeScale(t,i,r),this.applyMatrix4(Ci),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let c=0,f=t.length;c<f;c++){const d=t[c];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Li(r,3))}else{const r=Math.min(t.length,i.count);for(let c=0;c<r;c++){const f=t[c];i.setXYZ(c,f.x,f.y,f.z||0)}t.length>i.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ve(-1/0,-1/0,-1/0),new ve(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,c=i.length;r<c;r++){const f=i[r];mi.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wp);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ve,1/0);return}if(t){const r=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];dl.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(mi.min,dl.min),mi.expandByPoint(Dn),Dn.addVectors(mi.max,dl.max),mi.expandByPoint(Dn)):(mi.expandByPoint(dl.min),mi.expandByPoint(dl.max))}mi.getCenter(r);let c=0;for(let f=0,d=t.count;f<d;f++)Dn.fromBufferAttribute(t,f),c=Math.max(c,r.distanceToSquared(Dn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],m=this.morphTargetsRelative;for(let p=0,_=h.count;p<_;p++)Dn.fromBufferAttribute(h,p),m&&($r.fromBufferAttribute(t,p),Dn.add($r)),c=Math.max(c,r.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,c=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new Zs(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const h=[],m=[],p=new Uint8Array(r.count);for(let J=0;J<r.count;J++)h[J]=new ve,m[J]=new ve;const _=new ve,x=new ve,S=new ve,E=new Nt,T=new Nt,L=new Nt,y=new ve,b=new ve;function U(J,j,Y){p[J]=p[j]=p[Y]=1,_.fromBufferAttribute(r,J),x.fromBufferAttribute(r,j),S.fromBufferAttribute(r,Y),E.fromBufferAttribute(f,J),T.fromBufferAttribute(f,j),L.fromBufferAttribute(f,Y),x.sub(_),S.sub(_),T.sub(E),L.sub(E);const te=1/(T.x*L.y-L.x*T.y);isFinite(te)&&(y.copy(x).multiplyScalar(L.y).addScaledVector(S,-T.y).multiplyScalar(te),b.copy(S).multiplyScalar(T.x).addScaledVector(x,-L.x).multiplyScalar(te),h[J].add(y),h[j].add(y),h[Y].add(y),m[J].add(b),m[j].add(b),m[Y].add(b))}let G=this.groups;G.length===0&&(G=[{start:0,count:t.count}]);for(let J=0,j=G.length;J<j;++J){const Y=G[J],te=Y.start,he=Y.count;for(let V=te,ne=te+he;V<ne;V+=3)U(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const I=new ve,F=new ve,z=new ve,M=new ve;function N(J){z.fromBufferAttribute(c,J),M.copy(z);const j=h[J];I.copy(j),I.sub(z.multiplyScalar(z.dot(j))).normalize(),F.crossVectors(M,j);const te=F.dot(m[J])<0?-1:1;d.setXYZW(J,I.x,I.y,I.z,te)}for(let J=0,j=r.count;J<j;++J)p[J]&&N(J);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Zs(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,E=r.count;S<E;S++)r.setXYZ(S,0,0,0);const c=new ve,f=new ve,d=new ve,h=new ve,m=new ve,p=new ve,_=new ve,x=new ve;if(t)for(let S=0,E=t.count;S<E;S+=3){const T=t.getX(S+0),L=t.getX(S+1),y=t.getX(S+2);c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,L),d.fromBufferAttribute(i,y),_.subVectors(d,f),x.subVectors(c,f),_.cross(x),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,L),p.fromBufferAttribute(r,y),h.add(_),m.add(_),p.add(_),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(L,m.x,m.y,m.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let S=0,E=i.count;S<E;S+=3)c.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),d.fromBufferAttribute(i,S+2),_.subVectors(d,f),x.subVectors(c,f),_.cross(x),r.setXYZ(S+0,_.x,_.y,_.z),r.setXYZ(S+1,_.x,_.y,_.z),r.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Dn.fromBufferAttribute(t,i),Dn.normalize(),t.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(h,m){const p=h.array,_=h.itemSize,x=h.normalized,S=new p.constructor(m.length*_);let E=0,T=0;for(let L=0,y=m.length;L<y;L++){h.isInterleavedBufferAttribute?E=m[L]*h.data.stride+h.offset:E=m[L]*_;for(let b=0;b<_;b++)S[T++]=p[E++]}return new Zs(S,_,x)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ys,r=this.index.array,c=this.attributes;for(const h in c){const m=c[h],p=t(m,r);i.setAttribute(h,p)}const f=this.morphAttributes;for(const h in f){const m=[],p=f[h];for(let _=0,x=p.length;_<x;_++){const S=p[_],E=t(S,r);m.push(E)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];t.data.attributes[m]=p.toJSON(t.data)}const c={};let f=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let x=0,S=p.length;x<S;x++){const E=p[x];_.push(E.toJSON(t.data))}_.length>0&&(c[m]=_,f=!0)}f&&(t.data.morphAttributes=c,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const c=t.attributes;for(const p in c){const _=c[p];this.setAttribute(p,_.clone(i))}const f=t.morphAttributes;for(const p in f){const _=[],x=f[p];for(let S=0,E=x.length;S<E;S++)_.push(x[S].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let p=0,_=d.length;p<_;p++){const x=d[p];this.addGroup(x.start,x.count,x.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zh=new ve,bE=new ve,EE=new ft;class ms{constructor(t=new ve(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,c){return this.normal.set(t,i,r),this.constant=c,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const c=zh.subVectors(r,i).cross(bE.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,r=!0){const c=t.delta(zh),f=this.normal.dot(c);if(f===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/f;return r===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(c,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||EE.getNormalMatrix(t),c=this.coplanarPoint(zh).applyMatrix4(t),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let TE=0;class Al extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:TE++}),this.uuid=El(),this.name="",this.type="Material",this.blending=vl,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tS,this.blendDst=nS,this.blendEquation=no,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=_l,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=X1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vh,this.stencilZFail=vh,this.stencilZPass=vh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){ut(`Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){ut(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector2&&r&&r.isVector2||c&&c.isEuler&&r&&r.isEuler||c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}if(i){const f=c(t.textures),d=c(t.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(r=>new ms().fromJSON(r))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Nt().fromArray(r)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const c=i.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Na=new ve,Fh=new ve,nu=new ve,iu=new ve;class AE{constructor(t=new ve,i=new ve(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Na)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Na.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(t))}distanceSqToSegment(t,i,r,c){Fh.copy(t).add(i).multiplyScalar(.5),nu.copy(i).sub(t).normalize(),iu.copy(this.origin).sub(Fh);const f=t.distanceTo(i)*.5,d=-this.direction.dot(nu),h=iu.dot(this.direction),m=-iu.dot(nu),p=iu.lengthSq(),_=Math.abs(1-d*d);let x,S,E,T;if(_>0)if(x=d*m-h,S=d*h-m,T=f*_,x>=0)if(S>=-T)if(S<=T){const L=1/_;x*=L,S*=L,E=x*(x+d*S+2*h)+S*(d*x+S+2*m)+p}else S=f,x=Math.max(0,-(d*S+h)),E=-x*x+S*(S+2*m)+p;else S=-f,x=Math.max(0,-(d*S+h)),E=-x*x+S*(S+2*m)+p;else S<=-T?(x=Math.max(0,-(-d*f+h)),S=x>0?-f:Math.min(Math.max(-f,-m),f),E=-x*x+S*(S+2*m)+p):S<=T?(x=0,S=Math.min(Math.max(-f,-m),f),E=S*(S+2*m)+p):(x=Math.max(0,-(d*f+h)),S=x>0?f:Math.min(Math.max(-f,-m),f),E=-x*x+S*(S+2*m)+p);else S=d>0?-f:f,x=Math.max(0,-(d*S+h)),E=-x*x+S*(S+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,x),c&&c.copy(Fh).addScaledVector(nu,S),E}intersectSphere(t,i){if(t.radius<0)return null;Na.subVectors(t.center,this.origin);const r=Na.dot(this.direction),c=Na.dot(Na)-r*r,f=t.radius*t.radius;if(c>f)return null;const d=Math.sqrt(f-c),h=r-d,m=r+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,c,f,d,h,m;const p=1/this.direction.x,_=1/this.direction.y,x=1/this.direction.z,S=this.origin;return p>=0?(r=(t.min.x-S.x)*p,c=(t.max.x-S.x)*p):(r=(t.max.x-S.x)*p,c=(t.min.x-S.x)*p),_>=0?(f=(t.min.y-S.y)*_,d=(t.max.y-S.y)*_):(f=(t.max.y-S.y)*_,d=(t.min.y-S.y)*_),r>d||f>c||((f>r||isNaN(r))&&(r=f),(d<c||isNaN(c))&&(c=d),x>=0?(h=(t.min.z-S.z)*x,m=(t.max.z-S.z)*x):(h=(t.max.z-S.z)*x,m=(t.min.z-S.z)*x),r>m||h>c)||((h>r||r!==r)&&(r=h),(m<c||c!==c)&&(c=m),c<0)?null:this.at(r>=0?r:c,i)}intersectsBox(t){return this.intersectBox(t,Na)!==null}intersectTriangle(t,i,r,c,f){const d=this.origin,h=this.direction,m=h.x,p=h.y,_=h.z,x=t.x-d.x,S=t.y-d.y,E=t.z-d.z,T=i.x-d.x,L=i.y-d.y,y=i.z-d.z,b=r.x-d.x,U=r.y-d.y,G=r.z-d.z,I=Math.abs(m),F=Math.abs(p),z=Math.abs(_);let M,N,J,j,Y,te,he,V,ne,Z,W,ge;if(I>=F&&I>=z?(J=m,te=x,ne=T,ge=b,m>=0?(M=p,N=_,j=S,Y=E,he=L,V=y,Z=U,W=G):(M=_,N=p,j=E,Y=S,he=y,V=L,Z=G,W=U)):F>=z?(J=p,te=S,ne=L,ge=U,p>=0?(M=_,N=m,j=E,Y=x,he=y,V=T,Z=G,W=b):(M=m,N=_,j=x,Y=E,he=T,V=y,Z=b,W=G)):(J=_,te=E,ne=y,ge=G,_>=0?(M=m,N=p,j=x,Y=S,he=T,V=L,Z=b,W=U):(M=p,N=m,j=S,Y=x,he=L,V=T,Z=U,W=b)),J===0)return null;const ae=M/J,O=N/J,D=1/J,ye=j-ae*te,Ce=Y-O*te,R=he-ae*ne,k=V-O*ne,fe=Z-ae*ge,oe=W-O*ge,pe=fe*k-oe*R,we=ye*oe-Ce*fe,ke=R*Ce-k*ye;if(c){if(pe<0||we<0||ke<0)return null}else if((pe<0||we<0||ke<0)&&(pe>0||we>0||ke>0))return null;const ue=pe+we+ke;if(ue===0)return null;const Ae=D*(pe*te+we*ne+ke*ge);return(ue>0?Ae<0:Ae>0)?null:this.at(Ae/ue,f)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wE extends Al{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.combine=iS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ix=new un,Ws=new AE,au=new Wp,zx=new ve,su=new ve,ru=new ve,ou=new ve,Bh=new ve,lu=new ve,Fx=new ve,cu=new ve;class Zn extends kn{constructor(t=new ys,i=new wE){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(t,i){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(c,t);const h=this.morphTargetInfluences;if(f&&h){lu.set(0,0,0);for(let m=0,p=f.length;m<p;m++){const _=h[m],x=f[m];_!==0&&(Bh.fromBufferAttribute(x,t),d?lu.addScaledVector(Bh,_):lu.addScaledVector(Bh.sub(i),_))}i.add(lu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),au.copy(r.boundingSphere),au.applyMatrix4(f),Ws.copy(t.ray).recast(t.near),!(au.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(au,zx)===null||Ws.origin.distanceToSquared(zx)>(t.far-t.near)**2))&&(Ix.copy(f).invert(),Ws.copy(t.ray).applyMatrix4(Ix),!(r.boundingBox!==null&&Ws.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,Ws)))}_computeIntersections(t,i,r){let c;const f=this.geometry,d=this.material,h=f.index,m=f.attributes.position,p=f.attributes.uv,_=f.attributes.uv1,x=f.attributes.normal,S=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,L=S.length;T<L;T++){const y=S[T],b=d[y.materialIndex],U=Math.max(y.start,E.start),G=Math.min(h.count,Math.min(y.start+y.count,E.start+E.count));for(let I=U,F=G;I<F;I+=3){const z=h.getX(I),M=h.getX(I+1),N=h.getX(I+2);c=uu(this,b,t,r,p,_,x,z,M,N),c&&(c.faceIndex=Math.floor(I/3),c.face.materialIndex=y.materialIndex,i.push(c))}}else{const T=Math.max(0,E.start),L=Math.min(h.count,E.start+E.count);for(let y=T,b=L;y<b;y+=3){const U=h.getX(y),G=h.getX(y+1),I=h.getX(y+2);c=uu(this,d,t,r,p,_,x,U,G,I),c&&(c.faceIndex=Math.floor(y/3),i.push(c))}}else if(m!==void 0)if(Array.isArray(d))for(let T=0,L=S.length;T<L;T++){const y=S[T],b=d[y.materialIndex],U=Math.max(y.start,E.start),G=Math.min(m.count,Math.min(y.start+y.count,E.start+E.count));for(let I=U,F=G;I<F;I+=3){const z=I,M=I+1,N=I+2;c=uu(this,b,t,r,p,_,x,z,M,N),c&&(c.faceIndex=Math.floor(I/3),c.face.materialIndex=y.materialIndex,i.push(c))}}else{const T=Math.max(0,E.start),L=Math.min(m.count,E.start+E.count);for(let y=T,b=L;y<b;y+=3){const U=y,G=y+1,I=y+2;c=uu(this,d,t,r,p,_,x,U,G,I),c&&(c.faceIndex=Math.floor(y/3),i.push(c))}}}}function CE(o,t,i,r,c,f,d,h){let m;if(t.side===ai?m=r.intersectTriangle(d,f,c,!0,h):m=r.intersectTriangle(c,f,d,t.side===Ks,h),m===null)return null;cu.copy(h),cu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(cu);return p<i.near||p>i.far?null:{distance:p,point:cu.clone(),object:o}}function uu(o,t,i,r,c,f,d,h,m,p){o.getVertexPosition(h,su),o.getVertexPosition(m,ru),o.getVertexPosition(p,ou);const _=CE(o,t,i,r,su,ru,ou,Fx);if(_){const x=new ve;ji.getBarycoord(Fx,su,ru,ou,x),c&&(_.uv=ji.getInterpolatedAttribute(c,h,m,p,x,new Nt)),f&&(_.uv1=ji.getInterpolatedAttribute(f,h,m,p,x,new Nt)),d&&(_.normal=ji.getInterpolatedAttribute(d,h,m,p,x,new ve),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const S={a:h,b:m,c:p,normal:new ve,materialIndex:0};ji.getNormal(su,ru,ou,S.normal),_.face=S,_.barycoord=x}return _}class RE extends Kn{constructor(t=null,i=1,r=1,c,f,d,h,m,p=Bn,_=Bn,x,S){super(null,d,h,m,p,_,c,f,x,S),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ys=new Wp,NE=new Nt(.5,.5),fu=new ve;class bl{constructor(t=new ms,i=new ms,r=new ms,c=new ms,f=new ms,d=new ms){this.planes=[t,i,r,c,f,d]}set(t,i,r,c,f,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(r),h[3].copy(c),h[4].copy(f),h[5].copy(d),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=Xi,r=!1){const c=this.planes,f=t.elements,d=f[0],h=f[1],m=f[2],p=f[3],_=f[4],x=f[5],S=f[6],E=f[7],T=f[8],L=f[9],y=f[10],b=f[11],U=f[12],G=f[13],I=f[14],F=f[15];if(c[0].setComponents(p-d,E-_,b-T,F-U).normalize(),c[1].setComponents(p+d,E+_,b+T,F+U).normalize(),c[2].setComponents(p+h,E+x,b+L,F+G).normalize(),c[3].setComponents(p-h,E-x,b-L,F-G).normalize(),r)c[4].setComponents(m,S,y,I).normalize(),c[5].setComponents(p-m,E-S,b-y,F-I).normalize();else if(c[4].setComponents(p-m,E-S,b-y,F-I).normalize(),i===Xi)c[5].setComponents(p+m,E+S,b+y,F+I).normalize();else if(i===Ml)c[5].setComponents(m,S,y,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);const i=NE.distanceTo(t.center);return Ys.radius=.7071067811865476+i,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){const i=this.planes,r=t.center,c=-t.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const c=i[r];if(fu.x=c.normal.x>0?t.max.x:t.min.x,fu.y=c.normal.y>0?t.max.y:t.min.y,fu.z=c.normal.z>0?t.max.z:t.min.z,c.distanceToPoint(fu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bx=new un;class Yp{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,r=this._frustums;for(let c=0;c<i.length;c++){const f=i[c];Bx.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[c]===void 0&&(r[c]=new bl),r[c].setFromProjectionMatrix(Bx,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,r=t._frustums;for(let c=0;c<t._count;c++)i[c]===void 0&&(i[c]=new bl),i[c].copy(r[c]);return this._count=t._count,this}clone(){return new Yp().copy(this)}}class CS extends Kn{constructor(t=[],i=oo,r,c,f,d,h,m,p,_){super(t,i,r,c,f,d,h,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class co extends Kn{constructor(t,i,r=ca,c,f,d,h=Bn,m=Bn,p,_=_s,x=1){if(_!==_s&&_!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:t,height:i,depth:x};super(S,c,f,d,h,m,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class RS extends co{constructor(t,i=ca,r=oo,c,f,d=Bn,h=Bn,m,p=_s){const _={width:t,height:t,depth:1},x=[_,_,_,_,_,_];super(t,t,i,r,c,f,d,h,m,p),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class NS extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ni extends ys{constructor(t=1,i=1,r=1,c=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:c,heightSegments:f,depthSegments:d};const h=this;c=Math.floor(c),f=Math.floor(f),d=Math.floor(d);const m=[],p=[],_=[],x=[];let S=0,E=0;T("z","y","x",-1,-1,r,i,t,d,f,0),T("z","y","x",1,-1,r,i,-t,d,f,1),T("x","z","y",1,1,t,r,i,c,d,2),T("x","z","y",1,-1,t,r,-i,c,d,3),T("x","y","z",1,-1,t,i,r,c,f,4),T("x","y","z",-1,-1,t,i,-r,c,f,5),this.setIndex(m),this.setAttribute("position",new Li(p,3)),this.setAttribute("normal",new Li(_,3)),this.setAttribute("uv",new Li(x,2));function T(L,y,b,U,G,I,F,z,M,N,J){const j=I/M,Y=F/N,te=I/2,he=F/2,V=z/2,ne=M+1,Z=N+1;let W=0,ge=0;const ae=new ve;for(let O=0;O<Z;O++){const D=O*Y-he;for(let ye=0;ye<ne;ye++){const Ce=ye*j-te;ae[L]=Ce*U,ae[y]=D*G,ae[b]=V,p.push(ae.x,ae.y,ae.z),ae[L]=0,ae[y]=0,ae[b]=z>0?1:-1,_.push(ae.x,ae.y,ae.z),x.push(ye/M),x.push(1-O/N),W+=1}}for(let O=0;O<N;O++)for(let D=0;D<M;D++){const ye=S+D+ne*O,Ce=S+D+ne*(O+1),R=S+(D+1)+ne*(O+1),k=S+(D+1)+ne*O;m.push(ye,Ce,k),m.push(Ce,R,k),ge+=6}h.addGroup(E,ge,J),E+=ge,S+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Zp extends ys{constructor(t=1,i=1,r=1,c=32,f=1,d=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:c,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:m};const p=this;c=Math.floor(c),f=Math.floor(f);const _=[],x=[],S=[],E=[];let T=0;const L=[],y=r/2;let b=0;U(),d===!1&&(t>0&&G(!0),i>0&&G(!1)),this.setIndex(_),this.setAttribute("position",new Li(x,3)),this.setAttribute("normal",new Li(S,3)),this.setAttribute("uv",new Li(E,2));function U(){const I=new ve,F=new ve;let z=0;const M=(i-t)/r;for(let N=0;N<=f;N++){const J=[],j=N/f,Y=j*(i-t)+t;for(let te=0;te<=c;te++){const he=te/c,V=he*m+h,ne=Math.sin(V),Z=Math.cos(V);F.x=Y*ne,F.y=-j*r+y,F.z=Y*Z,x.push(F.x,F.y,F.z),I.set(ne,M,Z).normalize(),S.push(I.x,I.y,I.z),E.push(he,1-j),J.push(T++)}L.push(J)}for(let N=0;N<c;N++)for(let J=0;J<f;J++){const j=L[J][N],Y=L[J+1][N],te=L[J+1][N+1],he=L[J][N+1];(t>0||J!==0)&&(_.push(j,Y,he),z+=3),(i>0||J!==f-1)&&(_.push(Y,te,he),z+=3)}p.addGroup(b,z,0),b+=z}function G(I){const F=T,z=new Nt,M=new ve;let N=0;const J=I===!0?t:i,j=I===!0?1:-1;for(let te=1;te<=c;te++)x.push(0,y*j,0),S.push(0,j,0),E.push(.5,.5),T++;const Y=T;for(let te=0;te<=c;te++){const V=te/c*m+h,ne=Math.cos(V),Z=Math.sin(V);M.x=J*Z,M.y=y*j,M.z=J*ne,x.push(M.x,M.y,M.z),S.push(0,j,0),z.x=ne*.5+.5,z.y=Z*.5*j+.5,E.push(z.x,z.y),T++}for(let te=0;te<c;te++){const he=F+te,V=Y+te;I===!0?_.push(V,V+1,he):_.push(V+1,V,he),N+=3}p.addGroup(b,N,I===!0?1:2),b+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zp(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ou extends ys{constructor(t=1,i=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:c};const f=t/2,d=i/2,h=Math.floor(r),m=Math.floor(c),p=h+1,_=m+1,x=t/h,S=i/m,E=[],T=[],L=[],y=[];for(let b=0;b<_;b++){const U=b*S-d;for(let G=0;G<p;G++){const I=G*x-f;T.push(I,-U,0),L.push(0,0,1),y.push(G/h),y.push(1-b/m)}}for(let b=0;b<m;b++)for(let U=0;U<h;U++){const G=U+p*b,I=U+p*(b+1),F=U+1+p*(b+1),z=U+1+p*b;E.push(G,I,z),E.push(I,F,z)}this.setIndex(E),this.setAttribute("position",new Li(T,3)),this.setAttribute("normal",new Li(L,3)),this.setAttribute("uv",new Li(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.width,t.height,t.widthSegments,t.heightSegments)}}function uo(o){const t={};for(const i in o){t[i]={};for(const r in o[i]){const c=o[i][r];if(Hx(c))c.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=c.clone();else if(Array.isArray(c))if(Hx(c[0])){const f=[];for(let d=0,h=c.length;d<h;d++)f[d]=c[d].clone();t[i][r]=f}else t[i][r]=c.slice();else t[i][r]=c}}return t}function Yn(o){const t={};for(let i=0;i<o.length;i++){const r=uo(o[i]);for(const c in r)t[c]=r[c]}return t}function Hx(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function DE(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function DS(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ot.workingColorSpace}const LE={clone:uo,merge:Yn};var UE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,OE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Js extends Al{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=UE,this.fragmentShader=OE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=uo(t.uniforms),this.uniformsGroups=DE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const d=this.uniforms[c].value;d&&d.isTexture?i.uniforms[c]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[c]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[c]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[c]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[c]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[c]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[c]={type:"m4",value:d.toArray()}:i.uniforms[c]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const r in t.uniforms){const c=t.uniforms[r];switch(this.uniforms[r]={},c.type){case"t":this.uniforms[r].value=i[c.value]||null;break;case"c":this.uniforms[r].value=new At().setHex(c.value);break;case"v2":this.uniforms[r].value=new Nt().fromArray(c.value);break;case"v3":this.uniforms[r].value=new ve().fromArray(c.value);break;case"v4":this.uniforms[r].value=new cn().fromArray(c.value);break;case"m3":this.uniforms[r].value=new ft().fromArray(c.value);break;case"m4":this.uniforms[r].value=new un().fromArray(c.value);break;default:this.uniforms[r].value=c.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const r in t.extensions)this.extensions[r]=t.extensions[r];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class PE extends Js{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mu extends Al{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lp,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class IE extends Mu{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ao('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ao('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class zE extends Al{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class FE extends Al{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Kp extends kn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const Hh=new un,Gx=new ve,Vx=new ve;class LS{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;Gx.setFromMatrixPosition(t.matrixWorld),i.position.copy(Gx),Vx.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(Vx),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,r,c){Hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.setFromProjectionMatrix(Hh,t.coordinateSystem,t.reversedDepth);const f=this._frameExtents,d=c?c.z/f.x:1,h=c?c.w/f.y:1,m=c?c.x/f.x:0,p=c?c.y/f.y:0;t.coordinateSystem===Ml||t.reversedDepth?i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+p,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+p,0,0,.5,.5,0,0,0,1),i.multiply(Hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const du=new ve,hu=new fo,ia=new ve;class US extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(du,hu,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(du,hu,ia.set(1,1,1)).invert()}updateWorldMatrix(t,i,r=!1){super.updateWorldMatrix(t,i,r),this.matrixWorld.decompose(du,hu,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(du,hu,ia.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ps=new ve,kx=new Nt,jx=new Nt;class Di extends US{constructor(t=50,i=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Up*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Up*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,i){return this.getViewBounds(t,kx,jx),i.subVectors(jx,kx)}setViewOffset(t,i,r,c,f,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(xh*.5*this.fov)/this.zoom,r=2*i,c=this.aspect*r,f=-.5*c;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;f+=d.offsetX*c/m,i-=d.offsetY*r/p,c*=d.width/m,r*=d.height/p}const h=this.filmOffset;h!==0&&(f+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class BE extends LS{constructor(){super(new Di(90,1,.5,500)),this.isPointLightShadow=!0}}class Xx extends Kp{constructor(t,i,r=0,c=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=c,this.shadow=new BE}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class OS extends US{constructor(t=-1,i=1,r=1,c=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=c,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,c,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-t,d=r+t,h=c+i,m=c-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,h-=_*this.view.offsetY,m=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class HE extends LS{constructor(){super(new OS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class GE extends Kp{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new HE}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class VE extends Kp{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const eo=-90,to=1;class Op extends kn{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Di(eo,to,t,i);c.layers=this.layers,this.add(c);const f=new Di(eo,to,t,i);f.layers=this.layers,this.add(f);const d=new Di(eo,to,t,i);d.layers=this.layers,this.add(d);const h=new Di(eo,to,t,i);h.layers=this.layers,this.add(h);const m=new Di(eo,to,t,i);m.layers=this.layers,this.add(m);const p=new Di(eo,to,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,c,f,d,h,m]=i;for(const p of i)this.remove(p);if(t===Xi)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Ml)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,m,p,_]=this.children,x=t.getRenderTarget(),S=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const L=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(r,0,c),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,f),t.setRenderTarget(r,1,c),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(r,2,c),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(r,3,c),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(r,4,c),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),r.texture.mipmapsAutoUpdate=L,t.setRenderTarget(r,5,c),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,_),t.setRenderTarget(x,S,E),t.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class kE extends Di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function qx(o,t,i,r){const c=jE(r);switch(i){case gS:return o*t;case xS:return o*t/c.components*c.byteLength;case Vp:return o*t/c.components*c.byteLength;case Qs:return o*t*2/c.components*c.byteLength;case kp:return o*t*2/c.components*c.byteLength;case vS:return o*t*3/c.components*c.byteLength;case oa:return o*t*4/c.components*c.byteLength;case jp:return o*t*4/c.components*c.byteLength;case xu:case _u:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Su:case yu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case ip:case sp:return Math.max(o,16)*Math.max(t,8)/4;case np:case ap:return Math.max(o,8)*Math.max(t,8)/2;case rp:case op:case cp:case up:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case lp:case wu:case fp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case dp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case hp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case pp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case mp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case gp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case vp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case xp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case _p:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Sp:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case yp:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case bp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ep:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Tp:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Ap:case wp:case Cp:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Rp:case Np:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Cu:case Dp:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function jE(o){switch(o){case gi:case dS:return{byteLength:1,components:1};case yl:case hS:case ua:return{byteLength:2,components:1};case Hp:case Gp:return{byteLength:2,components:4};case ca:case Bp:case ra:return{byteLength:4,components:1};case pS:case mS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fp}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function PS(){let o=null,t=!1,i=null,r=null;function c(f,d){r=o.requestAnimationFrame(c),i(f,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(c),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function XE(o){const t=new WeakMap;function i(h,m){const p=h.array,_=h.usage,x=p.byteLength,S=o.createBuffer();o.bindBuffer(m,S),o.bufferData(m,p,_),h.onUploadCallback();let E;if(p instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=o.SHORT;else if(p instanceof Uint32Array)E=o.UNSIGNED_INT;else if(p instanceof Int32Array)E=o.INT;else if(p instanceof Int8Array)E=o.BYTE;else if(p instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:x}}function r(h,m,p){const _=m.array,x=m.updateRanges;if(o.bindBuffer(p,h),x.length===0)o.bufferSubData(p,0,_);else{x.sort((E,T)=>E.start-T.start);let S=0;for(let E=1;E<x.length;E++){const T=x[S],L=x[E];L.start<=T.start+T.count+1?T.count=Math.max(T.count,L.start+L.count-T.start):(++S,x[S]=L)}x.length=S+1;for(let E=0,T=x.length;E<T;E++){const L=x[E];o.bufferSubData(p,L.start*_.BYTES_PER_ELEMENT,_,L.start,L.count)}m.clearUpdateRanges()}m.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(o.deleteBuffer(m.buffer),t.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=t.get(h);(!_||_.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=t.get(h);if(p===void 0)t.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,m),p.version=h.version}}return{get:c,remove:f,update:d}}var qE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WE=`#ifdef USE_ALPHAHASH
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
#endif`,YE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,QE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JE=`#ifdef USE_AOMAP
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
#endif`,$E=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eT=`#ifdef USE_BATCHING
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
#endif`,tT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,aT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sT=`#ifdef USE_IRIDESCENCE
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
#endif`,rT=`#ifdef USE_BUMPMAP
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
#endif`,oT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mT=`#define PI 3.141592653589793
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
} // validated`,gT=`vec3 transformedNormal = objectNormal;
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
#endif`,vT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_T=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ST=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yT="gl_FragColor = linearToOutputTexel( gl_FragColor );",MT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bT=`#ifdef USE_ENVMAP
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
#endif`,ET=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,TT=`#ifdef USE_ENVMAP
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
#endif`,AT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wT=`#ifdef USE_ENVMAP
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
#endif`,CT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,RT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LT=`#ifdef USE_GRADIENTMAP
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
}`,UT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IT=`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,zT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,FT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,kT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,jT=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,XT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,YT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$T=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tA=`#if defined( USE_POINTS_UV )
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
#endif`,nA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sA=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oA=`#ifdef USE_MORPHTARGETS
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
#endif`,lA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pA=`#ifdef USE_NORMALMAP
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
#endif`,mA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_A=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,CA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,RA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,NA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,DA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LA=`#ifdef USE_SKINNING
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
#endif`,UA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OA=`#ifdef USE_SKINNING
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
#endif`,PA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,BA=`#ifdef USE_TRANSMISSION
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
#endif`,HA=`#ifdef USE_TRANSMISSION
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
#endif`,GA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,kA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,jA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const XA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qA=`uniform sampler2D t2D;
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
}`,WA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QA=`#include <common>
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
}`,JA=`#if DEPTH_PACKING == 3200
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
}`,$A=`#define DISTANCE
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
}`,e2=`#define DISTANCE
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
}`,t2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`uniform float scale;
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
}`,a2=`uniform vec3 diffuse;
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
}`,s2=`#include <common>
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
}`,r2=`uniform vec3 diffuse;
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
}`,o2=`#define LAMBERT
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
}`,l2=`#define LAMBERT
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
}`,c2=`#define MATCAP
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
}`,u2=`#define MATCAP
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
}`,f2=`#define NORMAL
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
}`,d2=`#define NORMAL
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
}`,h2=`#define PHONG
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
}`,p2=`#define PHONG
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
}`,m2=`#define STANDARD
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
}`,g2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,v2=`#define TOON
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
}`,x2=`#define TOON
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
}`,_2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,y2=`#include <common>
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
}`,M2=`uniform vec3 color;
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
}`,b2=`uniform float rotation;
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
}`,E2=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:qE,alphahash_pars_fragment:WE,alphamap_fragment:YE,alphamap_pars_fragment:ZE,alphatest_fragment:KE,alphatest_pars_fragment:QE,aomap_fragment:JE,aomap_pars_fragment:$E,batching_pars_vertex:eT,batching_vertex:tT,begin_vertex:nT,beginnormal_vertex:iT,bsdfs:aT,iridescence_fragment:sT,bumpmap_pars_fragment:rT,clipping_planes_fragment:oT,clipping_planes_pars_fragment:lT,clipping_planes_pars_vertex:cT,clipping_planes_vertex:uT,color_fragment:fT,color_pars_fragment:dT,color_pars_vertex:hT,color_vertex:pT,common:mT,defaultnormal_vertex:gT,displacementmap_pars_vertex:vT,displacementmap_vertex:xT,emissivemap_fragment:_T,emissivemap_pars_fragment:ST,colorspace_fragment:yT,colorspace_pars_fragment:MT,envmap_fragment:bT,envmap_common_pars_fragment:ET,envmap_pars_fragment:TT,envmap_pars_vertex:AT,envmap_physical_pars_fragment:zT,envmap_vertex:wT,fog_vertex:CT,fog_pars_vertex:RT,fog_fragment:NT,fog_pars_fragment:DT,gradientmap_pars_fragment:LT,lightmap_pars_fragment:UT,lights_lambert_fragment:OT,lights_lambert_pars_fragment:PT,lights_pars_begin:IT,lights_toon_fragment:FT,lights_toon_pars_fragment:BT,lights_phong_fragment:HT,lights_phong_pars_fragment:GT,lights_physical_fragment:VT,lights_physical_pars_fragment:kT,lights_fragment_begin:jT,lights_fragment_maps:XT,lights_fragment_end:qT,lightprobes_pars_fragment:WT,logdepthbuf_fragment:YT,logdepthbuf_pars_fragment:ZT,logdepthbuf_pars_vertex:KT,logdepthbuf_vertex:QT,map_fragment:JT,map_pars_fragment:$T,map_particle_fragment:eA,map_particle_pars_fragment:tA,metalnessmap_fragment:nA,metalnessmap_pars_fragment:iA,morphinstance_vertex:aA,morphcolor_vertex:sA,morphnormal_vertex:rA,morphtarget_pars_vertex:oA,morphtarget_vertex:lA,normal_fragment_begin:cA,normal_fragment_maps:uA,normal_pars_fragment:fA,normal_pars_vertex:dA,normal_vertex:hA,normalmap_pars_fragment:pA,clearcoat_normal_fragment_begin:mA,clearcoat_normal_fragment_maps:gA,clearcoat_pars_fragment:vA,iridescence_pars_fragment:xA,opaque_fragment:_A,packing:SA,premultiplied_alpha_fragment:yA,project_vertex:MA,dithering_fragment:bA,dithering_pars_fragment:EA,roughnessmap_fragment:TA,roughnessmap_pars_fragment:AA,shadowmap_pars_fragment:wA,shadowmap_pars_vertex:CA,shadowmap_vertex:RA,shadowmask_pars_fragment:NA,skinbase_vertex:DA,skinning_pars_vertex:LA,skinning_vertex:UA,skinnormal_vertex:OA,specularmap_fragment:PA,specularmap_pars_fragment:IA,tonemapping_fragment:zA,tonemapping_pars_fragment:FA,transmission_fragment:BA,transmission_pars_fragment:HA,uv_pars_fragment:GA,uv_pars_vertex:VA,uv_vertex:kA,worldpos_vertex:jA,background_vert:XA,background_frag:qA,backgroundCube_vert:WA,backgroundCube_frag:YA,cube_vert:ZA,cube_frag:KA,depth_vert:QA,depth_frag:JA,distance_vert:$A,distance_frag:e2,equirect_vert:t2,equirect_frag:n2,linedashed_vert:i2,linedashed_frag:a2,meshbasic_vert:s2,meshbasic_frag:r2,meshlambert_vert:o2,meshlambert_frag:l2,meshmatcap_vert:c2,meshmatcap_frag:u2,meshnormal_vert:f2,meshnormal_frag:d2,meshphong_vert:h2,meshphong_frag:p2,meshphysical_vert:m2,meshphysical_frag:g2,meshtoon_vert:v2,meshtoon_frag:x2,points_vert:_2,points_frag:S2,shadow_vert:y2,shadow_frag:M2,sprite_vert:b2,sprite_frag:E2},qe={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},sa={basic:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Yn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Yn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new At(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Yn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Yn([qe.points,qe.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Yn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Yn([qe.common,qe.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Yn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Yn([qe.sprite,qe.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:Yn([qe.common,qe.displacementmap,{referencePosition:{value:new ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:Yn([qe.lights,qe.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};sa.physical={uniforms:Yn([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const pu={r:0,b:0,g:0},T2=new un,IS=new ft;IS.set(-1,0,0,0,1,0,0,0,1);function A2(o,t,i,r,c,f){const d=new At(0);let h=c===!0?0:1,m,p,_=null,x=0,S=null;function E(U){let G=U.isScene===!0?U.background:null;if(G&&G.isTexture){const I=U.backgroundBlurriness>0;G=t.get(G,I)}return G}function T(U){let G=!1;const I=E(U);I===null?y(d,h):I&&I.isColor&&(y(I,1),G=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,f):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||G)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function L(U,G){const I=E(G);I&&I.isCubeTexture?(p===void 0&&(p=new Zn(new Ni(1,1,1),new Js({name:"BackgroundCubeMaterial",uniforms:uo(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(F,z,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=I,p.material.uniforms.backgroundBlurriness.value=G.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(T2.makeRotationFromEuler(G.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(IS),p.material.toneMapped=Ot.getTransfer(I.colorSpace)!==Kt,(_!==I||x!==I.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,_=I,x=I.version,S=o.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null)):I&&I.isTexture&&(m===void 0&&(m=new Zn(new Ou(2,2),new Js({name:"BackgroundMaterial",uniforms:uo(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=I,m.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,m.material.toneMapped=Ot.getTransfer(I.colorSpace)!==Kt,I.matrixAutoUpdate===!0&&I.updateMatrix(),m.material.uniforms.uvTransform.value.copy(I.matrix),(_!==I||x!==I.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,_=I,x=I.version,S=o.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function y(U,G){U.getRGB(pu,DS(o)),i.buffers.color.setClear(pu.r,pu.g,pu.b,G,f)}function b(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(U,G=1){d.set(U),h=G,y(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(U){h=U,y(d,h)},render:T,addToRenderList:L,dispose:b}}function w2(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},c=S(null);let f=c,d=!1;function h(Y,te,he,V,ne){let Z=!1;const W=x(Y,V,he,te);f!==W&&(f=W,p(f.object)),Z=E(Y,V,he,ne),Z&&T(Y,V,he,ne),ne!==null&&t.update(ne,o.ELEMENT_ARRAY_BUFFER),(Z||d)&&(d=!1,I(Y,te,he,V),ne!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(ne).buffer))}function m(){return o.createVertexArray()}function p(Y){return o.bindVertexArray(Y)}function _(Y){return o.deleteVertexArray(Y)}function x(Y,te,he,V){const ne=V.wireframe===!0;let Z=r[te.id];Z===void 0&&(Z={},r[te.id]=Z);const W=Y.isInstancedMesh===!0?Y.id:0;let ge=Z[W];ge===void 0&&(ge={},Z[W]=ge);let ae=ge[he.id];ae===void 0&&(ae={},ge[he.id]=ae);let O=ae[ne];return O===void 0&&(O=S(m()),ae[ne]=O),O}function S(Y){const te=[],he=[],V=[];for(let ne=0;ne<i;ne++)te[ne]=0,he[ne]=0,V[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:he,attributeDivisors:V,object:Y,attributes:{},index:null}}function E(Y,te,he,V){const ne=f.attributes,Z=te.attributes;let W=0;const ge=he.getAttributes();for(const ae in ge)if(ge[ae].location>=0){const D=ne[ae];let ye=Z[ae];if(ye===void 0&&(ae==="instanceMatrix"&&Y.instanceMatrix&&(ye=Y.instanceMatrix),ae==="instanceColor"&&Y.instanceColor&&(ye=Y.instanceColor)),D===void 0||D.attribute!==ye||ye&&D.data!==ye.data)return!0;W++}return f.attributesNum!==W||f.index!==V}function T(Y,te,he,V){const ne={},Z=te.attributes;let W=0;const ge=he.getAttributes();for(const ae in ge)if(ge[ae].location>=0){let D=Z[ae];D===void 0&&(ae==="instanceMatrix"&&Y.instanceMatrix&&(D=Y.instanceMatrix),ae==="instanceColor"&&Y.instanceColor&&(D=Y.instanceColor));const ye={};ye.attribute=D,D&&D.data&&(ye.data=D.data),ne[ae]=ye,W++}f.attributes=ne,f.attributesNum=W,f.index=V}function L(){const Y=f.newAttributes;for(let te=0,he=Y.length;te<he;te++)Y[te]=0}function y(Y){b(Y,0)}function b(Y,te){const he=f.newAttributes,V=f.enabledAttributes,ne=f.attributeDivisors;he[Y]=1,V[Y]===0&&(o.enableVertexAttribArray(Y),V[Y]=1),ne[Y]!==te&&(o.vertexAttribDivisor(Y,te),ne[Y]=te)}function U(){const Y=f.newAttributes,te=f.enabledAttributes;for(let he=0,V=te.length;he<V;he++)te[he]!==Y[he]&&(o.disableVertexAttribArray(he),te[he]=0)}function G(Y,te,he,V,ne,Z,W){W===!0?o.vertexAttribIPointer(Y,te,he,ne,Z):o.vertexAttribPointer(Y,te,he,V,ne,Z)}function I(Y,te,he,V){L();const ne=V.attributes,Z=he.getAttributes(),W=te.defaultAttributeValues;for(const ge in Z){const ae=Z[ge];if(ae.location>=0){let O=ne[ge];if(O===void 0&&(ge==="instanceMatrix"&&Y.instanceMatrix&&(O=Y.instanceMatrix),ge==="instanceColor"&&Y.instanceColor&&(O=Y.instanceColor)),O!==void 0){const D=O.normalized,ye=O.itemSize,Ce=t.get(O);if(Ce===void 0)continue;const R=Ce.buffer,k=Ce.type,fe=Ce.bytesPerElement,oe=k===o.INT||k===o.UNSIGNED_INT||O.gpuType===Bp;if(O.isInterleavedBufferAttribute){const pe=O.data,we=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,ke=O.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let ue=0;ue<ae.locationSize;ue++)b(ae.location+ue,pe.meshPerAttribute);Y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ue=0;ue<ae.locationSize;ue++)y(ae.location+ue);o.bindBuffer(o.ARRAY_BUFFER,R);for(let ue=0;ue<ae.locationSize;ue++)G(ae.location+ue,ye/ae.locationSize,k,D,we*fe,(ke+ye/ae.locationSize*ue)*fe,oe)}else{if(O.isInstancedBufferAttribute){for(let pe=0;pe<ae.locationSize;pe++)b(ae.location+pe,O.meshPerAttribute);Y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let pe=0;pe<ae.locationSize;pe++)y(ae.location+pe);o.bindBuffer(o.ARRAY_BUFFER,R);for(let pe=0;pe<ae.locationSize;pe++)G(ae.location+pe,ye/ae.locationSize,k,D,ye*fe,ye/ae.locationSize*pe*fe,oe)}}else if(W!==void 0){const D=W[ge];if(D!==void 0)switch(D.length){case 2:o.vertexAttrib2fv(ae.location,D);break;case 3:o.vertexAttrib3fv(ae.location,D);break;case 4:o.vertexAttrib4fv(ae.location,D);break;default:o.vertexAttrib1fv(ae.location,D)}}}}U()}function F(){J();for(const Y in r){const te=r[Y];for(const he in te){const V=te[he];for(const ne in V){const Z=V[ne];for(const W in Z)_(Z[W].object),delete Z[W];delete V[ne]}}delete r[Y]}}function z(Y){if(r[Y.id]===void 0)return;const te=r[Y.id];for(const he in te){const V=te[he];for(const ne in V){const Z=V[ne];for(const W in Z)_(Z[W].object),delete Z[W];delete V[ne]}}delete r[Y.id]}function M(Y){for(const te in r){const he=r[te];for(const V in he){const ne=he[V];if(ne[Y.id]===void 0)continue;const Z=ne[Y.id];for(const W in Z)_(Z[W].object),delete Z[W];delete ne[Y.id]}}}function N(Y){for(const te in r){const he=r[te],V=Y.isInstancedMesh===!0?Y.id:0,ne=he[V];if(ne!==void 0){for(const Z in ne){const W=ne[Z];for(const ge in W)_(W[ge].object),delete W[ge];delete ne[Z]}delete he[V],Object.keys(he).length===0&&delete r[te]}}}function J(){j(),d=!0,f!==c&&(f=c,p(f.object))}function j(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:J,resetDefaultState:j,dispose:F,releaseStatesOfGeometry:z,releaseStatesOfObject:N,releaseStatesOfProgram:M,initAttributes:L,enableAttribute:y,disableUnusedAttributes:U}}function C2(o,t,i){let r;function c(m){r=m}function f(m,p){o.drawArrays(r,m,p),i.update(p,r,1)}function d(m,p,_){_!==0&&(o.drawArraysInstanced(r,m,p,_),i.update(p,r,_))}function h(m,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,_);let S=0;for(let E=0;E<_;E++)S+=p[E];i.update(S,r,1)}this.setMode=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function R2(o,t,i,r){let c;function f(){if(c!==void 0)return c;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");c=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(M){return!(M!==oa&&r.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){const N=M===ua&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==gi&&M!==ra&&!N&&r.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=m(p);_!==p&&(ut("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const x=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=i.logarithmicDepthBuffer===!0&&x===!1;i.reversedDepthBuffer===!0&&x===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&x===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),b=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),G=o.getParameter(o.MAX_VARYING_VECTORS),I=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=o.getParameter(o.MAX_SAMPLES),z=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:S,reversedDepthBuffer:x,maxTextures:E,maxVertexTextures:T,maxTextureSize:L,maxCubemapSize:y,maxAttributes:b,maxVertexUniforms:U,maxVaryings:G,maxFragmentUniforms:I,maxSamples:F,samples:z}}function N2(o){const t=this;let i=null,r=0,c=!1,f=!1;const d=new ms,h=new ft,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(x,S){const E=x.length!==0||S||r!==0||c;return c=S,r=x.length,E},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(x,S){i=_(x,S,0)},this.setState=function(x,S,E){const T=x.clippingPlanes,L=x.clipIntersection,y=x.clipShadows,b=o.get(x);if(!c||T===null||T.length===0||f&&!y)f?_(null):p();else{const U=f?0:r,G=U*4;let I=b.clippingState||null;m.value=I,I=_(T,S,G,E);for(let F=0;F!==G;++F)I[F]=i[F];b.clippingState=I,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=U}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function _(x,S,E,T){const L=x!==null?x.length:0;let y=null;if(L!==0){if(y=m.value,T!==!0||y===null){const b=E+L*4,U=S.matrixWorldInverse;h.getNormalMatrix(U),(y===null||y.length<b)&&(y=new Float32Array(b));for(let G=0,I=E;G!==L;++G,I+=4)d.copy(x[G]).applyMatrix4(U,h),d.normal.toArray(y,I),y[I+3]=d.constant}m.value=y,m.needsUpdate=!0}return t.numPlanes=L,t.numIntersection=0,y}}class Qp extends la{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},c=[r,r,r,r,r,r];this.texture=new CS(c),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new Ni(5,5,5),f=new Js({name:"CubemapFromEquirect",uniforms:uo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ai,blending:io});f.uniforms.tEquirect.value=i;const d=new Zn(c,f),h=i.minFilter;return i.minFilter===vs&&(i.minFilter=ii),new Op(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,r=!0,c=!0){const f=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,r,c);t.setRenderTarget(f)}}const Wx=256,D2=3,L2=20,zS=256,FS=16,U2=3,O2=new ve,P2=new At;class Lu{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Op(1,10,null),this._boxMesh=new Zn(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,c=100,f={}){const{size:d=256,position:h=O2}=f,m=this._renderer;this._setSize(d);const p=this._allocateTarget(),_=this._getSourceTarget(!0);i>0&&(_.texture.mipmapsAutoUpdate=!1);const x=m.autoClear,S=m.autoClearColor,E=m.autoClearDepth,T=m.autoClearStencil,L=t.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,L===null&&(t.background=m.getClearColor(P2));const y=new Op(r,c,_);return y.position.copy(h),y.update(m,t),m.autoClear=x,m.autoClearColor=S,m.autoClearDepth=E,m.autoClearStencil=T,t.background=L,i>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Wx,iE(t))}_fromTexture(t,i){t.mapping===oo||t.mapping===Sl?this._setSize(t.image.length===0?Wx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){const t=this._cubeSize,i=Yx(t,!1,!1),r=Math.log2(t)-D2;for(let c=0;c<=r;c++)i.texture.mipmaps.push({width:t>>c,height:t>>c});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Yx(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){const c=this._boxMesh,f=this._cubeCamera;c.material=r,f.renderTarget=t,f.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),f.update(this._renderer,c),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===oo||t.mapping===Sl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zx()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I2(),this._integrationMaterial=z2());const i=this._cubeSize,r=t.texture.mipmaps.length-1,c=this._ggxMaterial.uniforms;c.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/FS);for(let d=0;d<=r;d++){const h=Lu.lodToRoughness(d,r);if(d>r-U2)f.roughness.value=h,this._renderCube(t,d,this._integrationMaterial);else{const m=h>0?Math.log2(i)+.5*Math.log2(6/(zS*Math.pow(h,4)))+.5:0;c.roughness.value=h,c.lodBias.value=m,this._renderCube(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=F2());const r=this._blurMaterial,c=r.uniforms,f=this._sourceTarget;c.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,c.envMap.value=f.texture,this._renderCube(t,0,r),c.envMap.value=t.texture,this._renderCube(f,0,r)}}function Yx(o,t,i){return new Qp(o,{minFilter:vs,generateMipmaps:t,type:ua,colorSpace:Ru,depthBuffer:i})}function wl(o,t,i){return new Js({name:o,uniforms:t,vertexShader:_t.cube_vert,fragmentShader:i,side:ai,blending:io,depthTest:!1,depthWrite:!1})}function I2(){return wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zS}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function z2(){return wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:FS}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function F2(){return wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Zx(){return wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kx(){return wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function B2(o){let t=new WeakMap,i=new WeakMap,r=null;function c(S,E=!1){return S==null?null:E?d(S):f(S)}function f(S){if(S&&S.isTexture){const E=S.mapping;if(E===ph||E===mh)if(t.has(S)){const T=t.get(S).texture;return h(T,S.mapping)}else{const T=S.image;if(T&&T.height>0){const L=new Qp(T.height);return L.fromEquirectangularTexture(o,S),t.set(S,L),S.addEventListener("dispose",p),h(L.texture,S.mapping)}else return null}}return S}function d(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const E=S.mapping,T=E===ph||E===mh,L=E===oo||E===Sl;if(T||L){let y=i.get(S);const b=y!==void 0?y.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==b)return r===null&&(r=new Lu(o)),y=T?r.fromEquirectangular(S,y):r.fromCubemap(S,y),y.texture.pmremVersion=S.pmremVersion,i.set(S,y),y.texture;if(y!==void 0)return y.texture;{const U=S.image;return T&&U&&U.height>0||L&&U&&m(U)?(r===null&&(r=new Lu(o)),y=T?r.fromEquirectangular(S):r.fromCubemap(S),y.texture.pmremVersion=S.pmremVersion,i.set(S,y),S.addEventListener("dispose",_),y.texture):null}}}return S}function h(S,E){return E===ph?S.mapping=oo:E===mh&&(S.mapping=Sl),S}function m(S){let E=0;const T=6;for(let L=0;L<T;L++)S[L]!==void 0&&E++;return E===T}function p(S){const E=S.target;E.removeEventListener("dispose",p);const T=t.get(E);T!==void 0&&(t.delete(E),T.dispose())}function _(S){const E=S.target;E.removeEventListener("dispose",_);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function x(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:c,dispose:x}}function H2(o){const t={};function i(r){if(t[r]!==void 0)return t[r];const c=o.getExtension(r);return t[r]=c,c}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const c=i(r);return c===null&&ao("WebGLRenderer: "+r+" extension not supported."),c}}}function G2(o,t,i,r){const c={},f=new WeakMap,d=new FinalizationRegistry(T=>delete c[T]);function h(T){m(T.target)}function m(T){T.index!==null&&t.remove(T.index);for(const y in T.attributes)t.remove(T.attributes[y]);T.removeEventListener("dispose",h),delete c[T.id],d.unregister(T);const L=f.get(T);L&&(t.remove(L),f.delete(T)),r.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function p(T,L){return c[L.id]!==void 0||(L.addEventListener("dispose",h),c[L.id]=new WeakRef(L),d.register(L,L.id,L),i.memory.geometries++),L}function _(T){const L=T.attributes;for(const y in L)t.update(L[y],o.ARRAY_BUFFER)}function x(T){const L=T.index,y=T.attributes.position;let b=0;if(y===void 0)return;const U=L!==null?L.array.length:y.array.length/3-1,G=y.count>=65535?wS:AS,I=new G(Math.ceil(U/3)*6,1),F=I.array;if(L!==null){const M=L.array;b=L.version;for(let N=0,J=0;N<U;N+=3){const j=M[N+0],Y=M[N+1],te=M[N+2];F[J++]=j,F[J++]=Y,F[J++]=Y,F[J++]=te,F[J++]=te,F[J++]=j}}else{b=y.version;for(let M=0,N=0;M<U;M+=3){const J=M+0,j=M+1,Y=M+2;F[N++]=J,F[N++]=j,F[N++]=j,F[N++]=Y,F[N++]=Y,F[N++]=J}}I.version=b;const z=f.get(T);z&&t.remove(z),f.set(T,I)}function S(T){const L=f.get(T);if(L){const y=T.index;y!==null&&L.version<y.version&&x(T)}else x(T);return f.get(T)}function E(){for(const T in c){const L=c[T].deref();L!==void 0&&m(L)}}return{get:p,update:_,getWireframeAttribute:S,dispose:E}}function V2(o,t,i){let r;function c(x){r=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function m(x,S){o.drawElements(r,S,f,x*d),i.update(S,r,1)}function p(x,S,E){E!==0&&(o.drawElementsInstanced(r,S,f,x*d,E),i.update(S,r,E))}function _(x,S,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,f,x,0,E);let L=0;for(let y=0;y<E;y++)L+=S[y];i.update(L,r,1)}this.setMode=c,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=_}function k2(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Vt("WebGLInfo: Unknown draw mode:",d);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:c,update:r}}function j2(o,t,i){const r=new WeakMap,c=new cn;function f(d,h,m){const p=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=_!==void 0?_.length:0;let S=r.get(h);if(S===void 0||S.count!==x){let j=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",j)};var E=j;S!==void 0&&S.texture.dispose();const T=h.morphAttributes.position!==void 0,L=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],G=h.morphAttributes.color||[];let I=0;T===!0&&(I=1),L===!0&&(I=2),y===!0&&(I=3);let F=h.attributes.position.count*I,z=1;F>t.maxTextureSize&&(z=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const M=new Float32Array(F*z*4*x),N=new bS(M,F,z,x);N.type=ra,N.needsUpdate=!0;const J=I*4;for(let Y=0;Y<x;Y++){const te=b[Y],he=U[Y],V=G[Y],ne=F*z*4*Y;for(let Z=0;Z<te.count;Z++){const W=Z*J;T===!0&&(c.fromBufferAttribute(te,Z),M[ne+W+0]=c.x,M[ne+W+1]=c.y,M[ne+W+2]=c.z,M[ne+W+3]=0),L===!0&&(c.fromBufferAttribute(he,Z),M[ne+W+4]=c.x,M[ne+W+5]=c.y,M[ne+W+6]=c.z,M[ne+W+7]=0),y===!0&&(c.fromBufferAttribute(V,Z),M[ne+W+8]=c.x,M[ne+W+9]=c.y,M[ne+W+10]=c.z,M[ne+W+11]=V.itemSize===4?c.w:1)}}S={count:x,texture:N,size:new Nt(F,z)},r.set(h,S),h.addEventListener("dispose",j)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const L=h.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",L),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function X2(o,t,i,r,c){let f=new WeakMap;function d(p){const _=c.render.frame,x=p.geometry,S=t.get(p,x);if(f.get(S)!==_&&(t.update(S),f.set(S,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),f.get(p)!==_&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,_))),p.isSkinnedMesh){const E=p.skeleton;f.get(E)!==_&&(E.update(),f.set(E,_))}return S}function h(){f=new WeakMap}function m(p){const _=p.target;_.removeEventListener("dispose",m),r.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:d,dispose:h}}const q2={[aS]:"LINEAR_TONE_MAPPING",[sS]:"REINHARD_TONE_MAPPING",[rS]:"CINEON_TONE_MAPPING",[oS]:"ACES_FILMIC_TONE_MAPPING",[cS]:"AGX_TONE_MAPPING",[uS]:"NEUTRAL_TONE_MAPPING",[lS]:"CUSTOM_TONE_MAPPING"};function W2(o,t,i,r,c,f){const d=new la(t,i,{type:o,depthBuffer:c,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,m=null,p=null;const _=new ys;_.setAttribute("position",new Li([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new Li([0,2,0,0,2,0],2));const x=new PE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new Zn(_,x),E=new OS(-1,1,1,-1,0,1);let T=null,L=null,y=!1,b,U=null,G=[],I=!1;this.setSize=function(F,z){d.setSize(F,z),h!==null&&h.setSize(F,z),m!==null&&m.setSize(F,z);for(let M=0;M<G.length;M++){const N=G[M];N.setSize&&N.setSize(F,z)}},this.setEffects=function(F){G=F,I=G.length>0&&G[0].isRenderPass===!0;const z=d.width,M=d.height;G.length>0&&h===null&&(h=new la(z,M,{type:ua,depthBuffer:!1,stencilBuffer:!1}),m=new la(z,M,{type:ua,depthBuffer:!1,stencilBuffer:!1}));const N=c===!0&&G.some(J=>J.needsDepthTexture===!0);N!==(d.depthTexture!==null)&&(N===!0&&p===null&&(p=new co(z,M),f===!0&&(p.format=xs,p.type=lo)),d.dispose(),d.depthTexture=N?p:null,d.resolveDepthBuffer=N,d.storeMultisampledDepthBuffer=N);for(let J=0;J<G.length;J++){const j=G[J];j.setSize&&j.setSize(z,M),N&&j.needsDepthTexture===!0&&j.setDepthTexture&&j.setDepthTexture(p)}},this.begin=function(F,z){if(y||F.toneMapping===Ua&&G.length===0)return!1;if(U=z,z!==null){const M=z.width,N=z.height;(d.width!==M||d.height!==N)&&this.setSize(M,N)}return I===!1&&F.setRenderTarget(d),b=F.toneMapping,F.toneMapping=Ua,!0},this.hasRenderPass=function(){return I},this.end=function(F,z){F.toneMapping=b,y=!0;let M=d,N=h;for(let J=0;J<G.length;J++){const j=G[J];j.enabled!==!1&&(j.render(F,N,M,z),j.needsSwap!==!1&&(M=N,N=N===h?m:h))}if(T!==F.outputColorSpace||L!==F.toneMapping){T=F.outputColorSpace,L=F.toneMapping,x.defines={},Ot.getTransfer(T)===Kt&&(x.defines.SRGB_TRANSFER="");const J=q2[L];J&&(x.defines[J]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=M.texture,F.setRenderTarget(U),F.render(S,E),U=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),_.dispose(),x.dispose()}}const BS=new Kn,HS=new co(1,1),GS=new RS(1),VS=new bS,kS=new fE,jS=new CS,Qx=[],Jx=[],$x=new Float32Array(16),e_=new Float32Array(9),t_=new Float32Array(4);function ho(o,t,i){const r=o[0];if(r<=0||r>0)return o;const c=t*i;let f=Qx[c];if(f===void 0&&(f=new Float32Array(c),Qx[c]=f),t!==0){r.toArray(f,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(f,h)}return f}function En(o,t){if(o.length!==t.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==t[i])return!1;return!0}function Tn(o,t){for(let i=0,r=t.length;i<r;i++)o[i]=t[i]}function Pu(o,t){let i=Jx[t];i===void 0&&(i=new Int32Array(t),Jx[t]=i);for(let r=0;r!==t;++r)i[r]=o.allocateTextureUnit();return i}function Y2(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function Z2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2fv(this.addr,t),Tn(i,t)}}function K2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(En(i,t))return;o.uniform3fv(this.addr,t),Tn(i,t)}}function Q2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4fv(this.addr,t),Tn(i,t)}}function J2(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(En(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,r))return;t_.set(r),o.uniformMatrix2fv(this.addr,!1,t_),Tn(i,r)}}function $2(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(En(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,r))return;e_.set(r),o.uniformMatrix3fv(this.addr,!1,e_),Tn(i,r)}}function ew(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(En(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,r))return;$x.set(r),o.uniformMatrix4fv(this.addr,!1,$x),Tn(i,r)}}function tw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function nw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2iv(this.addr,t),Tn(i,t)}}function iw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(En(i,t))return;o.uniform3iv(this.addr,t),Tn(i,t)}}function aw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4iv(this.addr,t),Tn(i,t)}}function sw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function rw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2uiv(this.addr,t),Tn(i,t)}}function ow(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(En(i,t))return;o.uniform3uiv(this.addr,t),Tn(i,t)}}function lw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4uiv(this.addr,t),Tn(i,t)}}function Iu(o){return o.version===0&&(o.compareFunction=yS,o.needsUpdate=!0),o}function cw(o,t,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?f=Iu(HS):f=BS,i.setTexture2D(t||f,c)}function uw(o,t,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture3D(t||kS,c)}function fw(o,t,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Iu(GS):f=jS,i.setTextureCube(t||f,c)}function dw(o,t,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture2DArray(t||VS,c)}function hw(o){switch(o){case 5126:return Y2;case 35664:return Z2;case 35665:return K2;case 35666:return Q2;case 35674:return J2;case 35675:return $2;case 35676:return ew;case 5124:case 35670:return tw;case 35667:case 35671:return nw;case 35668:case 35672:return iw;case 35669:case 35673:return aw;case 5125:return sw;case 36294:return rw;case 36295:return ow;case 36296:return lw;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return dw}}function pw(o,t){o.uniform1fv(this.addr,t)}function mw(o,t){const i=ho(t,this.size,2);o.uniform2fv(this.addr,i)}function gw(o,t){const i=ho(t,this.size,3);o.uniform3fv(this.addr,i)}function vw(o,t){const i=ho(t,this.size,4);o.uniform4fv(this.addr,i)}function xw(o,t){const i=ho(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function _w(o,t){const i=ho(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Sw(o,t){const i=ho(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function yw(o,t){o.uniform1iv(this.addr,t)}function Mw(o,t){o.uniform2iv(this.addr,t)}function bw(o,t){o.uniform3iv(this.addr,t)}function Ew(o,t){o.uniform4iv(this.addr,t)}function Tw(o,t){o.uniform1uiv(this.addr,t)}function Aw(o,t){o.uniform2uiv(this.addr,t)}function ww(o,t){o.uniform3uiv(this.addr,t)}function Cw(o,t){o.uniform4uiv(this.addr,t)}function Rw(o,t,i){const r=this.cache,c=t.length,f=Pu(i,c);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Iu(HS):d=BS;for(let h=0;h!==c;++h)i.setTexture2D(t[h]||d,f[h])}function Nw(o,t,i){const r=this.cache,c=t.length,f=Pu(i,c);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));for(let d=0;d!==c;++d)i.setTexture3D(t[d]||kS,f[d])}function Dw(o,t,i){const r=this.cache,c=t.length,f=Pu(i,c);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Iu(GS):d=jS;for(let h=0;h!==c;++h)i.setTextureCube(t[h]||d,f[h])}function Lw(o,t,i){const r=this.cache,c=t.length,f=Pu(i,c);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));for(let d=0;d!==c;++d)i.setTexture2DArray(t[d]||VS,f[d])}function Uw(o){switch(o){case 5126:return pw;case 35664:return mw;case 35665:return gw;case 35666:return vw;case 35674:return xw;case 35675:return _w;case 35676:return Sw;case 5124:case 35670:return yw;case 35667:case 35671:return Mw;case 35668:case 35672:return bw;case 35669:case 35673:return Ew;case 5125:return Tw;case 36294:return Aw;case 36295:return ww;case 36296:return Cw;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return Dw;case 36289:case 36303:case 36311:case 36292:return Lw}}class Ow{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=hw(i.type)}}class Pw{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Uw(i.type)}}class Iw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const c=this.seq;for(let f=0,d=c.length;f!==d;++f){const h=c[f];h.setValue(t,i[h.id],r)}}}const Gh=/(\w+)(\])?(\[|\.)?/g;function n_(o,t){o.seq.push(t),o.map[t.id]=t}function zw(o,t,i){const r=o.name,c=r.length;for(Gh.lastIndex=0;;){const f=Gh.exec(r),d=Gh.lastIndex;let h=f[1];const m=f[2]==="]",p=f[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===c){n_(i,p===void 0?new Ow(h,o,t):new Pw(h,o,t));break}else{let x=i.map[h];x===void 0&&(x=new Iw(h),n_(i,x)),i=x}}}class bu{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=t.getActiveUniform(i,d),m=t.getUniformLocation(i,h.name);zw(h,m,this)}const c=[],f=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?c.push(d):f.push(d);c.length>0&&(this.seq=c.concat(f))}setValue(t,i,r,c){const f=this.map[i];f!==void 0&&f.setValue(t,r,c)}setOptional(t,i,r){const c=i[r];c!==void 0&&this.setValue(t,r,c)}static upload(t,i,r,c){for(let f=0,d=i.length;f!==d;++f){const h=i[f],m=r[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,c)}}static seqWithValue(t,i){const r=[];for(let c=0,f=t.length;c!==f;++c){const d=t[c];d.id in i&&r.push(d)}return r}}function i_(o,t,i){const r=o.createShader(t);return o.shaderSource(r,i),o.compileShader(r),r}const Fw=37297;let Bw=0;function Hw(o,t){const i=o.split(`
`),r=[],c=Math.max(t-6,0),f=Math.min(t+6,i.length);for(let d=c;d<f;d++){const h=d+1;r.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const a_=new ft;function Gw(o){Ot._getMatrix(a_,Ot.workingColorSpace,o);const t=`mat3( ${a_.elements.map(i=>i.toFixed(4))} )`;switch(Ot.getTransfer(o)){case Nu:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function s_(o,t,i){const r=o.getShaderParameter(t,o.COMPILE_STATUS),f=(o.getShaderInfoLog(t)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+Hw(o.getShaderSource(t),h)}else return f}function Vw(o,t){const i=Gw(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const kw={[aS]:"Linear",[sS]:"Reinhard",[rS]:"Cineon",[oS]:"ACESFilmic",[cS]:"AgX",[uS]:"Neutral",[lS]:"Custom"};function jw(o,t){const i=kw[t];return i===void 0?(ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const mu=new ve;function Xw(){Ot.getLuminanceCoefficients(mu);const o=mu.x.toFixed(4),t=mu.y.toFixed(4),i=mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function Ww(o){const t=[];for(const i in o){const r=o[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Yw(o,t){const i={},r=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=o.getActiveAttrib(t,c),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function gl(o){return o!==""}function r_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function o_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(o){return o.replace(Zw,Kw)}function Kw(o,t){const i=_t[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Pp(i)}const Qw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l_(o){return o.replace(Qw,Jw)}function Jw(o,t,i,r){let c="";for(let f=parseInt(t);f<parseInt(i);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function c_(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const $w={[vu]:"SHADOWMAP_TYPE_PCF",[pl]:"SHADOWMAP_TYPE_VSM"};function e3(o){return $w[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const t3={[Sl]:"ENVMAP_MODE_REFRACTION"};function n3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":t3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const i3={[iS]:"ENVMAP_BLENDING_MULTIPLY",[H1]:"ENVMAP_BLENDING_MIX",[G1]:"ENVMAP_BLENDING_ADD"};function a3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":i3[o.combine]||"ENVMAP_BLENDING_NONE"}function s3(o,t,i,r){const c=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=e3(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=n3(i),x=a3(i),S=qw(i),E=Ww(f),T=c.createProgram();let L,y,b=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(L=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(gl).join(`
`),L.length>0&&(L+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(gl).join(`
`),y.length>0&&(y+=`
`)):(L=[c_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),y=[c_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+x:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ua?"#define TONE_MAPPING":"",i.toneMapping!==Ua?_t.tonemapping_pars_fragment:"",i.toneMapping!==Ua?jw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Vw("linearToOutputTexel",i.outputColorSpace),Xw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(gl).join(`
`)),d=Pp(d),d=r_(d,i),d=o_(d,i),h=Pp(h),h=r_(h,i),h=o_(h,i),d=l_(d),h=l_(h),i.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,L=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,y=["#define varying in",i.glslVersion===Mx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Mx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const U=b+L+d,G=b+y+h,I=i_(c,c.VERTEX_SHADER,U),F=i_(c,c.FRAGMENT_SHADER,G);c.attachShader(T,I),c.attachShader(T,F),i.index0AttributeName!==void 0?c.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&c.bindAttribLocation(T,0,"position"),c.linkProgram(T);function z(j){if(o.debug.checkShaderErrors){const Y=c.getProgramInfoLog(T)||"",te=c.getShaderInfoLog(I)||"",he=c.getShaderInfoLog(F)||"",V=Y.trim(),ne=te.trim(),Z=he.trim();let W=!0,ge=!0;if(c.getProgramParameter(T,c.LINK_STATUS)===!1)if(W=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,T,I,F);else{const ae=s_(c,I,"vertex"),O=s_(c,F,"fragment");Vt("WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(T,c.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+V+`
`+ae+`
`+O)}else V!==""?ut("WebGLProgram: Program Info Log:",V):(ne===""||Z==="")&&(ge=!1);ge&&(j.diagnostics={runnable:W,programLog:V,vertexShader:{log:ne,prefix:L},fragmentShader:{log:Z,prefix:y}})}c.deleteShader(I),c.deleteShader(F),M=new bu(c,T),N=Yw(c,T)}let M;this.getUniforms=function(){return M===void 0&&z(this),M};let N;this.getAttributes=function(){return N===void 0&&z(this),N};let J=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=c.getProgramParameter(T,Fw)),J},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Bw++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=I,this.fragmentShader=F,this}let r3=0;class o3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,r){const c=this._getShaderCacheForMaterial(t);return c.has(i)===!1&&(c.add(i),i.usedTimes++),c.has(r)===!1&&(c.add(r),r.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new l3(t),i.set(t,r)),r}}class l3{constructor(t){this.id=r3++,this.code=t,this.usedTimes=0}}function c3(o){return o===Qs||o===wu||o===Cu}function u3(o,t,i,r,c,f){const d=new ES,h=new o3,m=new Set,p=[],_=new Map,x=r.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(M){return m.add(M),M===0?"uv":`uv${M}`}function T(M,N,J,j,Y,te){const he=j.fog,V=Y.geometry,ne=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?j.environment:null,Z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=t.get(M.envMap||ne,Z),ge=S[M.type];let ae=r.precision;M.precision!==null&&(ae=r.getMaxPrecision(M.precision),ae!==M.precision&&ut("WebGLProgram.getParameters:",M.precision,"not supported, using",ae,"instead."));const O=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,D=O!==void 0?O.length:0;let ye=0;V.morphAttributes.position!==void 0&&(ye=1),V.morphAttributes.normal!==void 0&&(ye=2),V.morphAttributes.color!==void 0&&(ye=3);let Ce,R,k,fe;if(ge){const Xe=sa[ge];Ce=Xe.vertexShader,R=Xe.fragmentShader}else{Ce=M.vertexShader,R=M.fragmentShader;const Xe=h.getVertexShaderStage(M),Bt=h.getFragmentShaderStage(M);h.update(M,Xe,Bt),k=Xe.id,fe=Bt.id}const oe=o.getRenderTarget(),pe=o.state.buffers.depth.getReversed(),we=Y.isInstancedMesh===!0,ke=Y.isBatchedMesh===!0,ue=!!M.map,Ae=!!M.matcap,$e=!!W,je=$e&&W.isPMREMTexture===!0,yt=!!M.aoMap,gt=!!M.lightMap,dt=!!M.bumpMap&&M.wireframe===!1,tt=!!M.normalMap,Xt=!!M.displacementMap,Lt=!!M.emissiveMap,an=!!M.metalnessMap,Sn=!!M.roughnessMap,yn=M.anisotropy>0,K=M.clearcoat>0,An=M.diffuseRoughness>0,zt=M.dispersion>0,kt=M.retroreflectivity>0,Fe=M.iridescence>0,Ft=M.sheen>0,nt=M.transmission>0,st=yn&&!!M.anisotropyMap,P=K&&!!M.clearcoatMap,A=K&&!!M.clearcoatNormalMap,se=K&&!!M.clearcoatRoughnessMap,Ne=An&&!!M.diffuseRoughnessMap,Te=Fe&&!!M.iridescenceMap,Oe=Fe&&!!M.iridescenceThicknessMap,Be=Ft&&!!M.sheenColorMap,xe=Ft&&!!M.sheenRoughnessMap,Me=!!M.specularMap,Pe=!!M.specularColorMap,H=!!M.specularIntensityMap,Se=nt&&!!M.transmissionMap,_e=nt&&!!M.thicknessMap,Ie=!!M.gradientMap,De=!!M.alphaMap,ze=M.alphaTest>0,et=!!M.alphaHash,at=!!M.extensions;let Re=Ua;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Re=o.toneMapping);const Ye=je?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ht={shaderID:ge,shaderType:M.type,shaderName:M.name,vertexShader:Ce,fragmentShader:R,defines:M.defines,customVertexShaderID:k,customFragmentShaderID:fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:ae,batching:ke,batchingColor:ke&&Y._colorsTexture!==null,instancing:we,instancingColor:we&&Y.instanceColor!==null,instancingMorph:we&&Y.morphTexture!==null,outputColorSpace:oe===null?o.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ue,matcap:Ae,envMap:$e,envMapMode:$e&&W.mapping,envMapPMREM:je,envMapMaxLod:je?Ye.length-1:null,envMapSize:je?Ye[0].width:null,aoMap:yt,lightMap:gt,bumpMap:dt,normalMap:tt,displacementMap:Xt,emissiveMap:Lt,normalMapObjectSpace:tt&&M.normalMapType===j1,normalMapTangentSpace:tt&&M.normalMapType===Lp,packedNormalMap:tt&&M.normalMapType===Lp&&c3(M.normalMap.format),metalnessMap:an,roughnessMap:Sn,anisotropy:yn,anisotropyMap:st,clearcoat:K,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:se,diffuseRoughness:An,diffuseRoughnessMap:Ne,dispersion:zt,retroreflection:kt,iridescence:Fe,iridescenceMap:Te,iridescenceThicknessMap:Oe,sheen:Ft,sheenColorMap:Be,sheenRoughnessMap:xe,specularMap:Me,specularColorMap:Pe,specularIntensityMap:H,transmission:nt,transmissionMap:Se,thicknessMap:_e,gradientMap:Ie,opaque:M.transparent===!1&&M.blending===vl&&M.alphaToCoverage===!1,alphaMap:De,alphaTest:ze,alphaHash:et,combine:M.combine,mapUv:ue&&E(M.map.channel),aoMapUv:yt&&E(M.aoMap.channel),lightMapUv:gt&&E(M.lightMap.channel),bumpMapUv:dt&&E(M.bumpMap.channel),normalMapUv:tt&&E(M.normalMap.channel),displacementMapUv:Xt&&E(M.displacementMap.channel),emissiveMapUv:Lt&&E(M.emissiveMap.channel),metalnessMapUv:an&&E(M.metalnessMap.channel),roughnessMapUv:Sn&&E(M.roughnessMap.channel),anisotropyMapUv:st&&E(M.anisotropyMap.channel),clearcoatMapUv:P&&E(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&E(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&E(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ne&&E(M.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&E(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&E(M.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&E(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&E(M.sheenRoughnessMap.channel),specularMapUv:Me&&E(M.specularMap.channel),specularColorMapUv:Pe&&E(M.specularColorMap.channel),specularIntensityMapUv:H&&E(M.specularIntensityMap.channel),transmissionMapUv:Se&&E(M.transmissionMap.channel),thicknessMapUv:_e&&E(M.thicknessMap.channel),alphaMapUv:De&&E(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(tt||yn),vertexNormals:!!V.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!V.attributes.uv&&(ue||De),fog:!!he,useFog:M.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||V.attributes.normal===void 0&&tt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:pe,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:ye,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:te.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&J.length>0,shadowMapType:o.shadowMap.type,toneMapping:Re,decodeVideoTexture:ue&&M.map.isVideoTexture===!0&&Ot.getTransfer(M.map.colorSpace)===Kt,decodeVideoTextureEmissive:Lt&&M.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(M.emissiveMap.colorSpace)===Kt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Da,flipSided:M.side===ai,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:at&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&M.extensions.multiDraw===!0||ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=m.has(1),ht.vertexUv2s=m.has(2),ht.vertexUv3s=m.has(3),m.clear(),ht}function L(M){const N=[];if(M.shaderID?N.push(M.shaderID):(N.push(M.customVertexShaderID),N.push(M.customFragmentShaderID)),M.defines!==void 0)for(const J in M.defines)N.push(J),N.push(M.defines[J]);return M.isRawShaderMaterial===!1&&(y(N,M),b(N,M),N.push(o.outputColorSpace)),N.push(M.customProgramCacheKey),N.join()}function y(M,N){M.push(N.precision),M.push(N.outputColorSpace),M.push(N.envMapMode),M.push(N.envMapPMREM),M.push(N.envMapMaxLod),M.push(N.envMapSize),M.push(N.mapUv),M.push(N.alphaMapUv),M.push(N.lightMapUv),M.push(N.aoMapUv),M.push(N.bumpMapUv),M.push(N.normalMapUv),M.push(N.displacementMapUv),M.push(N.emissiveMapUv),M.push(N.metalnessMapUv),M.push(N.roughnessMapUv),M.push(N.anisotropyMapUv),M.push(N.clearcoatMapUv),M.push(N.clearcoatNormalMapUv),M.push(N.clearcoatRoughnessMapUv),M.push(N.diffuseRoughnessMapUv),M.push(N.iridescenceMapUv),M.push(N.iridescenceThicknessMapUv),M.push(N.sheenColorMapUv),M.push(N.sheenRoughnessMapUv),M.push(N.specularMapUv),M.push(N.specularColorMapUv),M.push(N.specularIntensityMapUv),M.push(N.transmissionMapUv),M.push(N.thicknessMapUv),M.push(N.combine),M.push(N.fogExp2),M.push(N.sizeAttenuation),M.push(N.morphTargetsCount),M.push(N.numSunLights),M.push(N.numDirLights),M.push(N.numPointLights),M.push(N.numSpotLights),M.push(N.numSpotLightMaps),M.push(N.numHemiLights),M.push(N.numRectAreaLights),M.push(N.numSunLightShadows),M.push(N.numDirLightShadows),M.push(N.numPointLightShadows),M.push(N.numSpotLightShadows),M.push(N.numSpotLightShadowsWithMaps),M.push(N.numLightProbes),M.push(N.numLightProbeGrids),M.push(N.shadowMapType),M.push(N.toneMapping),M.push(N.numClippingPlanes),M.push(N.numClipIntersection),M.push(N.depthPacking)}function b(M,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.retroreflection&&d.enable(24),N.diffuseRoughness&&d.enable(25),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),M.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),M.push(d.mask)}function U(M){const N=S[M.type];let J;if(N){const j=sa[N];J=LE.clone(j.uniforms)}else J=M.uniforms;return J}function G(M,N){let J=_.get(N);return J!==void 0?++J.usedTimes:(J=new s3(o,N,M,c),p.push(J),_.set(N,J)),J}function I(M){if(--M.usedTimes===0){const N=p.indexOf(M);p[N]=p[p.length-1],p.pop(),_.delete(M.cacheKey),M.destroy()}}function F(M){h.remove(M)}function z(){h.dispose()}return{getParameters:T,getProgramCacheKey:L,getUniforms:U,acquireProgram:G,releaseProgram:I,releaseShaderCache:F,programs:p,dispose:z}}function f3(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function c(d,h,m){o.get(d)[h]=m}function f(){o=new WeakMap}return{has:t,get:i,remove:r,update:c,dispose:f}}function d3(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function u_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function f_(){const o=[];let t=0;const i=[],r=[],c=[];function f(){t=0,i.length=0,r.length=0,c.length=0}function d(S){let E=0;return S.isInstancedMesh&&(E+=2),S.isSkinnedMesh&&(E+=1),E}function h(S,E,T,L,y,b){let U=o[t];return U===void 0?(U={id:S.id,object:S,geometry:E,material:T,materialVariant:d(S),groupOrder:L,renderOrder:S.renderOrder,z:y,group:b},o[t]=U):(U.id=S.id,U.object=S,U.geometry=E,U.material=T,U.materialVariant=d(S),U.groupOrder=L,U.renderOrder=S.renderOrder,U.z=y,U.group=b),t++,U}function m(S,E,T,L,y,b,U){U.reversedDepth===!0&&(y=-y);const G=h(S,E,T,L,y,b);T.transmission>0?r.push(G):T.transparent===!0?c.push(G):i.push(G)}function p(S,E,T,L,y,b){const U=h(S,E,T,L,y,b);T.transmission>0?r.unshift(U):T.transparent===!0?c.unshift(U):i.unshift(U)}function _(S,E){i.length>1&&i.sort(S||d3),r.length>1&&r.sort(E||u_),c.length>1&&c.sort(E||u_)}function x(){for(let S=t,E=o.length;S<E;S++){const T=o[S];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:r,transparent:c,init:f,push:m,unshift:p,finish:x,sort:_}}function h3(){let o=new WeakMap;function t(r,c){const f=o.get(r);let d;return f===void 0?(d=new f_,o.set(r,[d])):c>=f.length?(d=new f_,f.push(d)):d=f[c],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function p3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new ve,color:new At};break;case"SpotLight":i={position:new ve,direction:new ve,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ve,color:new At,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ve,skyColor:new At,groundColor:new At};break;case"RectAreaLight":i={color:new At,position:new ve,halfWidth:new ve,halfHeight:new ve};break}return o[t.id]=i,i}}}function m3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let g3=0;function v3(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function x3(o){const t=new p3,i=m3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new ve);const c=new ve,f=new un,d=new un;function h(p){let _=0,x=0,S=0;for(let te=0;te<9;te++)r.probe[te].set(0,0,0);let E=0,T=0,L=0,y=0,b=0,U=0,G=0,I=0,F=0,z=0,M=0,N=0,J=0,j=0;p.sort(v3);for(let te=0,he=p.length;te<he;te++){const V=p[te],ne=V.color,Z=V.intensity,W=V.distance;let ge=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Qs?ge=V.shadow.map.texture:ge=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)_+=ne.r*Z,x+=ne.g*Z,S+=ne.b*Z;else if(V.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(V.sh.coefficients[ae],Z);j++}else if(V.isSunLight){const ae=t.get(V);if(ae.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const O=V.shadow,D=i.get(V);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),r.sunShadow[T]=D,r.sunShadowMap[T]=ge;const ye=O.getViewportCount();for(let Ce=0;Ce<ye;Ce++)r.sunShadowMatrix[L+Ce]=O.getMatrix(Ce),r.sunShadowCascade[L+Ce]=O._cascadeData[Ce];L+=ye,T++}r.sun[E]=ae,E++}else if(V.isDirectionalLight){const ae=t.get(V);if(ae.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const O=V.shadow,D=i.get(V);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,r.directionalShadow[y]=D,r.directionalShadowMap[y]=ge,r.directionalShadowMatrix[y]=V.shadow.matrix,F++}r.directional[y]=ae,y++}else if(V.isSpotLight){const ae=t.get(V);ae.position.setFromMatrixPosition(V.matrixWorld),ae.color.copy(ne).multiplyScalar(Z),ae.distance=W,ae.coneCos=Math.cos(V.angle),ae.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ae.decay=V.decay,r.spot[U]=ae;const O=V.shadow;if(V.map&&(r.spotLightMap[N]=V.map,N++,O.updateMatrices(V),V.castShadow&&J++),r.spotLightMatrix[U]=O.matrix,V.castShadow){const D=i.get(V);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,r.spotShadow[U]=D,r.spotShadowMap[U]=ge,M++}U++}else if(V.isRectAreaLight){const ae=t.get(V);ae.color.copy(ne).multiplyScalar(Z),ae.halfWidth.set(V.width*.5,0,0),ae.halfHeight.set(0,V.height*.5,0),r.rectArea[G]=ae,G++}else if(V.isPointLight){const ae=t.get(V);if(ae.color.copy(V.color).multiplyScalar(V.intensity),ae.distance=V.distance,ae.decay=V.decay,V.castShadow){const O=V.shadow,D=i.get(V);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,D.shadowCameraNear=O.camera.near,D.shadowCameraFar=O.camera.far,r.pointShadow[b]=D,r.pointShadowMap[b]=ge,r.pointShadowMatrix[b]=V.shadow.matrix,z++}r.point[b]=ae,b++}else if(V.isHemisphereLight){const ae=t.get(V);ae.skyColor.copy(V.color).multiplyScalar(Z),ae.groundColor.copy(V.groundColor).multiplyScalar(Z),r.hemi[I]=ae,I++}}G>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=qe.LTC_FLOAT_1,r.rectAreaLTC2=qe.LTC_FLOAT_2):(r.rectAreaLTC1=qe.LTC_HALF_1,r.rectAreaLTC2=qe.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=x,r.ambient[2]=S;const Y=r.hash;(Y.sunLength!==E||Y.directionalLength!==y||Y.pointLength!==b||Y.spotLength!==U||Y.rectAreaLength!==G||Y.hemiLength!==I||Y.numSunShadows!==T||Y.numDirectionalShadows!==F||Y.numPointShadows!==z||Y.numSpotShadows!==M||Y.numSpotMaps!==N||Y.numLightProbes!==j)&&(r.sun.length=E,r.directional.length=y,r.spot.length=U,r.rectArea.length=G,r.point.length=b,r.hemi.length=I,r.sunShadow.length=T,r.sunShadowMap.length=T,r.sunShadowMatrix.length=L,r.sunShadowCascade.length=L,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.directionalShadowMatrix.length=F,r.pointShadow.length=z,r.pointShadowMap.length=z,r.pointShadowMatrix.length=z,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+N-J,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=J,r.numLightProbes=j,Y.sunLength=E,Y.directionalLength=y,Y.pointLength=b,Y.spotLength=U,Y.rectAreaLength=G,Y.hemiLength=I,Y.numSunShadows=T,Y.numDirectionalShadows=F,Y.numPointShadows=z,Y.numSpotShadows=M,Y.numSpotMaps=N,Y.numLightProbes=j,r.version=g3++)}function m(p,_){let x=0,S=0,E=0,T=0,L=0,y=0;const b=_.matrixWorldInverse;for(let U=0,G=p.length;U<G;U++){const I=p[U];if(I.isSunLight){const F=r.sun[x];F.direction.setFromMatrixPosition(I.matrixWorld),F.direction.transformDirection(b),x++}else if(I.isDirectionalLight){const F=r.directional[S];F.direction.setFromMatrixPosition(I.matrixWorld),c.setFromMatrixPosition(I.target.matrixWorld),F.direction.sub(c),F.direction.transformDirection(b),S++}else if(I.isSpotLight){const F=r.spot[T];F.position.setFromMatrixPosition(I.matrixWorld),F.position.applyMatrix4(b),F.direction.setFromMatrixPosition(I.matrixWorld),c.setFromMatrixPosition(I.target.matrixWorld),F.direction.sub(c),F.direction.transformDirection(b),T++}else if(I.isRectAreaLight){const F=r.rectArea[L];F.position.setFromMatrixPosition(I.matrixWorld),F.position.applyMatrix4(b),d.identity(),f.copy(I.matrixWorld),f.premultiply(b),d.extractRotation(f),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),F.halfWidth.applyMatrix4(d),F.halfHeight.applyMatrix4(d),L++}else if(I.isPointLight){const F=r.point[E];F.position.setFromMatrixPosition(I.matrixWorld),F.position.applyMatrix4(b),E++}else if(I.isHemisphereLight){const F=r.hemi[y];F.direction.setFromMatrixPosition(I.matrixWorld),F.direction.transformDirection(b),y++}}}return{setup:h,setupView:m,state:r}}function d_(o){const t=new x3(o),i=[],r=[],c=[];function f(x){_.camera=x,i.length=0,r.length=0,c.length=0}function d(x){x.isLightProbeGrid?c.push(x):i.push(x)}function h(x){r.push(x)}function m(){t.setup(i),c.sort((x,S)=>x.priority-S.priority||x.id-S.id)}function p(x){t.setupView(i,x)}const _={lightsArray:i,shadowsArray:r,lightProbeGridArray:c,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:_,setupLights:m,setupLightsView:p,pushLight:d,pushShadow:h}}function _3(o){let t=new WeakMap;function i(c,f=0){const d=t.get(c);let h;return d===void 0?(h=new d_(o),t.set(c,[h])):f>=d.length?(h=new d_(o),d.push(h)):h=d[f],h}function r(){t=new WeakMap}return{get:i,dispose:r}}const S3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y3=`uniform sampler2D shadow_pass;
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
}`,M3=[new ve(1,0,0),new ve(-1,0,0),new ve(0,1,0),new ve(0,-1,0),new ve(0,0,1),new ve(0,0,-1)],b3=[new ve(0,-1,0),new ve(0,-1,0),new ve(0,0,1),new ve(0,0,-1),new ve(0,-1,0),new ve(0,-1,0)],h_=new un,hl=new ve,Vh=new ve;function E3(o,t,i){let r=new bl;const c=new Nt,f=new Nt,d=new cn,h=new zE,m=new FE,p={},_=i.maxTextureSize,x={[Ks]:ai,[ai]:Ks,[Da]:Da},S=new Js({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:S3,fragmentShader:y3}),E=S.clone();E.defines.HORIZONTAL_PASS=1;const T=new ys;T.setAttribute("position",new Zs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new Zn(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vu;let b=this.type;this.render=function(z,M,N){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||z.length===0)return;this.type===eS&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vu);const J=o.getRenderTarget(),j=o.getActiveCubeFace(),Y=o.getActiveMipmapLevel(),te=o.state;te.setBlending(io),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const he=b!==this.type;he&&M.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(ne=>ne.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,ne=z.length;V<ne;V++){const Z=z[V],W=Z.shadow;if(W===void 0){ut("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;c.copy(W.mapSize);const ge=W.getFrameExtents();c.multiply(ge),f.copy(W.mapSize),(c.x>_||c.y>_)&&(c.x>_&&(f.x=Math.floor(_/ge.x),c.x=f.x*ge.x,W.mapSize.x=f.x),c.y>_&&(f.y=Math.floor(_/ge.y),c.y=f.y*ge.y,W.mapSize.y=f.y));const ae=o.state.buffers.depth.getReversed();if(W.camera._reversedDepth=ae,W.map===null||he===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===pl){if(Z.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new la(c.x,c.y,{format:Qs,type:ua,minFilter:ii,magFilter:ii,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new co(c.x,c.y,ra),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=_s,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Bn,W.map.depthTexture.magFilter=Bn}else Z.isPointLight?(W.map=new Qp(c.x),W.map.depthTexture=new RS(c.x,ca)):(W.map=new la(c.x,c.y),W.map.depthTexture=new co(c.x,c.y,ca)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=_s,this.type===vu?(W.map.depthTexture.compareFunction=ae?SS:_S,W.map.depthTexture.minFilter=ii,W.map.depthTexture.magFilter=ii):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Bn,W.map.depthTexture.magFilter=Bn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==c.x||W.map.height!==c.y)&&W.map.setSize(c.x,c.y);const O=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,N);const D=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:N.layers;for(let ye=0;ye<O;ye++){const Ce=W.getCamera(ye);if(Z.isPointLight){const R=W.camera,k=W.matrix,fe=Z.distance||R.far;fe!==R.far&&(R.far=fe,R.updateProjectionMatrix()),hl.setFromMatrixPosition(Z.matrixWorld),R.position.copy(hl),Vh.copy(R.position),Vh.add(M3[ye]),R.up.copy(b3[ye]),R.lookAt(Vh),R.updateMatrixWorld(),k.makeTranslation(-hl.x,-hl.y,-hl.z),h_.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),W._frustum.setFromProjectionMatrix(h_,R.coordinateSystem,R.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)o.setRenderTarget(W.map,ye),o.clear();else{ye===0&&(o.setRenderTarget(W.map),o.clear());const R=W.getViewport(ye);d.set(f.x*R.x,f.y*R.y,f.x*R.z,f.y*R.w),te.viewport(d)}r=W.getFrustum(ye),I(M,N,Ce,Z,D,this.type)}W.isPointLightShadow!==!0&&this.type===pl&&U(W,N),W.needsUpdate=!1}b=this.type,y.needsUpdate=!1,o.setRenderTarget(J,j,Y)};function U(z,M){const N=t.update(L);S.defines.VSM_SAMPLES!==z.blurSamples&&(S.defines.VSM_SAMPLES=z.blurSamples,E.defines.VSM_SAMPLES=z.blurSamples,S.needsUpdate=!0,E.needsUpdate=!0),z.mapPass===null?z.mapPass=new la(c.x,c.y,{format:Qs,type:ua}):(z.mapPass.width!==z.map.width||z.mapPass.height!==z.map.height)&&z.mapPass.setSize(z.map.width,z.map.height),S.uniforms.shadow_pass.value=z.map.depthTexture,S.uniforms.resolution.value.set(z.map.width,z.map.height),S.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(M,null,N,S,L,null),E.uniforms.shadow_pass.value=z.mapPass.texture,E.uniforms.resolution.value.set(z.map.width,z.map.height),E.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(M,null,N,E,L,null)}function G(z,M,N,J){let j=null;const Y=N.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(Y!==void 0)j=Y;else if(j=N.isPointLight===!0?m:h,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const te=j.uuid,he=M.uuid;let V=p[te];V===void 0&&(V={},p[te]=V);let ne=V[he];ne===void 0&&(ne=j.clone(),V[he]=ne,M.addEventListener("dispose",F)),j=ne}if(j.visible=M.visible,j.wireframe=M.wireframe,J===pl?j.side=M.shadowSide!==null?M.shadowSide:M.side:j.side=M.shadowSide!==null?M.shadowSide:x[M.side],j.alphaMap=M.alphaMap,j.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,j.map=M.map,j.clipShadows=M.clipShadows,j.clippingPlanes=M.clippingPlanes,j.clipIntersection=M.clipIntersection,j.displacementMap=M.displacementMap,j.displacementScale=M.displacementScale,j.displacementBias=M.displacementBias,j.wireframeLinewidth=M.wireframeLinewidth,j.linewidth=M.linewidth,N.isPointLight===!0&&j.isMeshDistanceMaterial===!0){const te=o.properties.get(j);te.light=N}return j}function I(z,M,N,J,j,Y){if(z.visible===!1)return;if(z.layers.test(j)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&Y===pl)&&(!z.frustumCulled||z.intersectsFrustum(r))){z.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,z.matrixWorld);const V=t.update(z),ne=z.material;if(Array.isArray(ne)){const Z=V.groups;for(let W=0,ge=Z.length;W<ge;W++){const ae=Z[W],O=ne[ae.materialIndex];if(O&&O.visible){const D=G(z,O,J,Y);z.onBeforeShadow(o,z,M,N,V,D,ae),o.renderBufferDirect(N,null,V,D,z,ae),z.onAfterShadow(o,z,M,N,V,D,ae)}}}else if(ne.visible){const Z=G(z,ne,J,Y);z.onBeforeShadow(o,z,M,N,V,Z,null),o.renderBufferDirect(N,null,V,Z,z,null),z.onAfterShadow(o,z,M,N,V,Z,null)}}const he=z.children;for(let V=0,ne=he.length;V<ne;V++)I(he[V],M,N,J,j,Y)}function F(z){z.target.removeEventListener("dispose",F);for(const N in p){const J=p[N],j=z.target.uuid;j in J&&(J[j].dispose(),delete J[j])}}}function T3(o,t){function i(){let H=!1;const Se=new cn;let _e=null;const Ie=new cn(0,0,0,0);return{setMask:function(De){_e!==De&&!H&&(o.colorMask(De,De,De,De),_e=De)},setLocked:function(De){H=De},setClear:function(De,ze,et,at,Re){Re===!0&&(De*=at,ze*=at,et*=at),Se.set(De,ze,et,at),Ie.equals(Se)===!1&&(o.clearColor(De,ze,et,at),Ie.copy(Se))},reset:function(){H=!1,_e=null,Ie.set(-1,0,0,0)}}}function r(){let H=!1,Se=!1,_e=null,Ie=null,De=null;return{setReversed:function(ze){if(Se!==ze){const et=t.get("EXT_clip_control");ze?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Se=ze;const at=De;De=null,this.setClear(at)}},getReversed:function(){return Se},setTest:function(ze){ze?pe(o.DEPTH_TEST):we(o.DEPTH_TEST)},setMask:function(ze){_e!==ze&&!H&&(o.depthMask(ze),_e=ze)},setFunc:function(ze){if(Se&&(ze=tE[ze]),Ie!==ze){switch(ze){case Wh:o.depthFunc(o.NEVER);break;case Yh:o.depthFunc(o.ALWAYS);break;case Zh:o.depthFunc(o.LESS);break;case _l:o.depthFunc(o.LEQUAL);break;case Kh:o.depthFunc(o.EQUAL);break;case Qh:o.depthFunc(o.GEQUAL);break;case Jh:o.depthFunc(o.GREATER);break;case $h:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ie=ze}},setLocked:function(ze){H=ze},setClear:function(ze){De!==ze&&(De=ze,Se&&(ze=1-ze),o.clearDepth(ze))},reset:function(){H=!1,_e=null,Ie=null,De=null,Se=!1}}}function c(){let H=!1,Se=null,_e=null,Ie=null,De=null,ze=null,et=null,at=null,Re=null;return{setTest:function(Ye){H||(Ye?pe(o.STENCIL_TEST):we(o.STENCIL_TEST))},setMask:function(Ye){Se!==Ye&&!H&&(o.stencilMask(Ye),Se=Ye)},setFunc:function(Ye,ht,Xe){(_e!==Ye||Ie!==ht||De!==Xe)&&(o.stencilFunc(Ye,ht,Xe),_e=Ye,Ie=ht,De=Xe)},setOp:function(Ye,ht,Xe){(ze!==Ye||et!==ht||at!==Xe)&&(o.stencilOp(Ye,ht,Xe),ze=Ye,et=ht,at=Xe)},setLocked:function(Ye){H=Ye},setClear:function(Ye){Re!==Ye&&(o.clearStencil(Ye),Re=Ye)},reset:function(){H=!1,Se=null,_e=null,Ie=null,De=null,ze=null,et=null,at=null,Re=null}}}const f=new i,d=new r,h=new c;let m={};const p=new WeakMap;let _={},x={},S={},E=new WeakMap,T=[],L=null,y=!1,b=null,U=null,G=null,I=null,F=null,z=null,M=null,N=new At(0,0,0),J=0,j=!1,Y=null,te=null,he=null,V=null,ne=null;const Z=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ge=0;const ae=o.getParameter(o.VERSION);ae.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(ae)[1]),W=ge>=1):ae.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),W=ge>=2);let O=null,D={};const ye=o.getParameter(o.SCISSOR_BOX),Ce=o.getParameter(o.VIEWPORT),R=new cn().fromArray(ye),k=new cn().fromArray(Ce);function fe(H,Se,_e,Ie){const De=new Uint8Array(4),ze=o.createTexture();o.bindTexture(H,ze),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let et=0;et<_e;et++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Se,0,o.RGBA,1,1,Ie,0,o.RGBA,o.UNSIGNED_BYTE,De):o.texImage2D(Se+et,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,De);return ze}const oe={};oe[o.TEXTURE_2D]=fe(o.TEXTURE_2D,o.TEXTURE_2D,1),oe[o.TEXTURE_CUBE_MAP]=fe(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[o.TEXTURE_2D_ARRAY]=fe(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),oe[o.TEXTURE_3D]=fe(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),pe(o.DEPTH_TEST),d.setFunc(_l),dt(!1),tt(xx),pe(o.CULL_FACE),yt(io);function pe(H){_[H]!==!0&&(o.enable(H),_[H]=!0)}function we(H){_[H]!==!1&&(o.disable(H),_[H]=!1)}function ke(H,Se){return S[H]!==Se?(o.bindFramebuffer(H,Se),S[H]=Se,H===o.DRAW_FRAMEBUFFER&&(S[o.FRAMEBUFFER]=Se),H===o.FRAMEBUFFER&&(S[o.DRAW_FRAMEBUFFER]=Se),!0):!1}function ue(H,Se){let _e=T,Ie=!1;if(H){_e=E.get(Se),_e===void 0&&(_e=[],E.set(Se,_e));const De=H.textures;if(_e.length!==De.length||_e[0]!==o.COLOR_ATTACHMENT0){for(let ze=0,et=De.length;ze<et;ze++)_e[ze]=o.COLOR_ATTACHMENT0+ze;_e.length=De.length,Ie=!0}}else _e[0]!==o.BACK&&(_e[0]=o.BACK,Ie=!0);Ie&&o.drawBuffers(_e)}function Ae(H){return L!==H?(o.useProgram(H),L=H,!0):!1}const $e={[no]:o.FUNC_ADD,[b1]:o.FUNC_SUBTRACT,[E1]:o.FUNC_REVERSE_SUBTRACT};$e[T1]=o.MIN,$e[A1]=o.MAX;const je={[w1]:o.ZERO,[C1]:o.ONE,[R1]:o.SRC_COLOR,[tS]:o.SRC_ALPHA,[P1]:o.SRC_ALPHA_SATURATE,[U1]:o.DST_COLOR,[D1]:o.DST_ALPHA,[N1]:o.ONE_MINUS_SRC_COLOR,[nS]:o.ONE_MINUS_SRC_ALPHA,[O1]:o.ONE_MINUS_DST_COLOR,[L1]:o.ONE_MINUS_DST_ALPHA,[I1]:o.CONSTANT_COLOR,[z1]:o.ONE_MINUS_CONSTANT_COLOR,[F1]:o.CONSTANT_ALPHA,[B1]:o.ONE_MINUS_CONSTANT_ALPHA};function yt(H,Se,_e,Ie,De,ze,et,at,Re,Ye){if(H===io){y===!0&&(we(o.BLEND),y=!1);return}if(y===!1&&(pe(o.BLEND),y=!0),H!==M1){if(H!==b||Ye!==j){if((U!==no||F!==no)&&(o.blendEquation(o.FUNC_ADD),U=no,F=no),Ye)switch(H){case vl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case _x:o.blendFunc(o.ONE,o.ONE);break;case Sx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case yx:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Vt("WebGLState: Invalid blending: ",H);break}else switch(H){case vl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case _x:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Sx:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yx:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",H);break}G=null,I=null,z=null,M=null,N.set(0,0,0),J=0,b=H,j=Ye}return}De=De||Se,ze=ze||_e,et=et||Ie,(Se!==U||De!==F)&&(o.blendEquationSeparate($e[Se],$e[De]),U=Se,F=De),(_e!==G||Ie!==I||ze!==z||et!==M)&&(o.blendFuncSeparate(je[_e],je[Ie],je[ze],je[et]),G=_e,I=Ie,z=ze,M=et),(at.equals(N)===!1||Re!==J)&&(o.blendColor(at.r,at.g,at.b,Re),N.copy(at),J=Re),b=H,j=!1}function gt(H,Se){H.side===Da?we(o.CULL_FACE):pe(o.CULL_FACE);let _e=H.side===ai;Se&&(_e=!_e),dt(_e),H.blending===vl&&H.transparent===!1?yt(io):yt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),f.setMask(H.colorWrite);const Ie=H.stencilWrite;h.setTest(Ie),Ie&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Lt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?pe(o.SAMPLE_ALPHA_TO_COVERAGE):we(o.SAMPLE_ALPHA_TO_COVERAGE)}function dt(H){Y!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),Y=H)}function tt(H){H!==S1?(pe(o.CULL_FACE),H!==te&&(H===xx?o.cullFace(o.BACK):H===y1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):we(o.CULL_FACE),te=H}function Xt(H){H!==he&&(W&&o.lineWidth(H),he=H)}function Lt(H,Se,_e){H?(pe(o.POLYGON_OFFSET_FILL),(V!==Se||ne!==_e)&&(V=Se,ne=_e,d.getReversed()&&(Se=-Se,_e=-_e),o.polygonOffset(Se,_e))):we(o.POLYGON_OFFSET_FILL)}function an(H){H?pe(o.SCISSOR_TEST):we(o.SCISSOR_TEST)}function Sn(H){H===void 0&&(H=o.TEXTURE0+Z-1),O!==H&&(o.activeTexture(H),O=H)}function yn(H,Se,_e){_e===void 0&&(O===null?_e=o.TEXTURE0+Z-1:_e=O);let Ie=D[_e];Ie===void 0&&(Ie={type:void 0,texture:void 0},D[_e]=Ie),(Ie.type!==H||Ie.texture!==Se)&&(O!==_e&&(o.activeTexture(_e),O=_e),o.bindTexture(H,Se||oe[H]),Ie.type=H,Ie.texture=Se)}function K(){const H=D[O];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function An(){try{o.compressedTexImage2D(...arguments)}catch(H){Vt("WebGLState:",H)}}function zt(){try{o.compressedTexImage3D(...arguments)}catch(H){Vt("WebGLState:",H)}}function kt(){try{o.texSubImage2D(...arguments)}catch(H){Vt("WebGLState:",H)}}function Fe(){try{o.texSubImage3D(...arguments)}catch(H){Vt("WebGLState:",H)}}function Ft(){try{o.compressedTexSubImage2D(...arguments)}catch(H){Vt("WebGLState:",H)}}function nt(){try{o.compressedTexSubImage3D(...arguments)}catch(H){Vt("WebGLState:",H)}}function st(){try{o.texStorage2D(...arguments)}catch(H){Vt("WebGLState:",H)}}function P(){try{o.texStorage3D(...arguments)}catch(H){Vt("WebGLState:",H)}}function A(){try{o.texImage2D(...arguments)}catch(H){Vt("WebGLState:",H)}}function se(){try{o.texImage3D(...arguments)}catch(H){Vt("WebGLState:",H)}}function Ne(H){return x[H]!==void 0?x[H]:o.getParameter(H)}function Te(H,Se){x[H]!==Se&&(o.pixelStorei(H,Se),x[H]=Se)}function Oe(H){R.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),R.copy(H))}function Be(H){k.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),k.copy(H))}function xe(H,Se){let _e=p.get(Se);_e===void 0&&(_e=new WeakMap,p.set(Se,_e));let Ie=_e.get(H);Ie===void 0&&(Ie=o.getUniformBlockIndex(Se,H.name),o.uniformBlockBinding(Se,Ie,Ie),_e.set(H,Ie))}function Me(H,Se,_e){const De=p.get(Se).get(H);m[De]!==_e&&(o.bindBufferBase(o.UNIFORM_BUFFER,De,_e),m[De]=_e)}function Pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},x={},O=null,D={},S={},m={},E=new WeakMap,T=[],L=null,y=!1,b=null,U=null,G=null,I=null,F=null,z=null,M=null,N=new At(0,0,0),J=0,j=!1,Y=null,te=null,he=null,V=null,ne=null,R.set(0,0,o.canvas.width,o.canvas.height),k.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:pe,disable:we,bindFramebuffer:ke,drawBuffers:ue,useProgram:Ae,setBlending:yt,setMaterial:gt,setFlipSided:dt,setCullFace:tt,setLineWidth:Xt,setPolygonOffset:Lt,setScissorTest:an,activeTexture:Sn,bindTexture:yn,unbindTexture:K,compressedTexImage2D:An,compressedTexImage3D:zt,texImage2D:A,texImage3D:se,pixelStorei:Te,getParameter:Ne,updateUBOMapping:xe,uniformBlockBinding:Me,texStorage2D:st,texStorage3D:P,texSubImage2D:kt,texSubImage3D:Fe,compressedTexSubImage2D:Ft,compressedTexSubImage3D:nt,scissor:Oe,viewport:Be,reset:Pe}}function A3(o,t,i,r,c,f,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Nt,_=new WeakMap,x=new Set;let S;const E=new WeakMap,T=new Set,L=new FinalizationRegistry(P=>T.delete(P));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,A){return y?new OffscreenCanvas(P,A):Du("canvas")}function U(P,A,se){let Ne=1;const Te=st(P);if((Te.width>se||Te.height>se)&&(Ne=se/Math.max(Te.width,Te.height)),Ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Oe=Math.floor(Ne*Te.width),Be=Math.floor(Ne*Te.height);S===void 0&&(S=b(Oe,Be));const xe=A?b(Oe,Be):S;return xe.width=Oe,xe.height=Be,xe.getContext("2d").drawImage(P,0,0,Oe,Be),ut("WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+Oe+"x"+Be+")."),xe}else return"data"in P&&ut("WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),P;return P}function G(P){return P.generateMipmaps}function I(P){o.generateMipmap(P)}function F(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function z(P,A,se,Ne,Te,Oe=!1){if(P!==null){if(o[P]!==void 0)return o[P];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Be;Ne&&(Be=t.get("EXT_texture_norm16"),Be||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=A;if(A===o.RED&&(se===o.FLOAT&&(xe=o.R32F),se===o.HALF_FLOAT&&(xe=o.R16F),se===o.UNSIGNED_BYTE&&(xe=o.R8),se===o.UNSIGNED_SHORT&&Be&&(xe=Be.R16_EXT),se===o.SHORT&&Be&&(xe=Be.R16_SNORM_EXT)),A===o.RED_INTEGER&&(se===o.UNSIGNED_BYTE&&(xe=o.R8UI),se===o.UNSIGNED_SHORT&&(xe=o.R16UI),se===o.UNSIGNED_INT&&(xe=o.R32UI),se===o.BYTE&&(xe=o.R8I),se===o.SHORT&&(xe=o.R16I),se===o.INT&&(xe=o.R32I)),A===o.RG&&(se===o.FLOAT&&(xe=o.RG32F),se===o.HALF_FLOAT&&(xe=o.RG16F),se===o.UNSIGNED_BYTE&&(xe=o.RG8),se===o.UNSIGNED_SHORT&&Be&&(xe=Be.RG16_EXT),se===o.SHORT&&Be&&(xe=Be.RG16_SNORM_EXT)),A===o.RG_INTEGER&&(se===o.UNSIGNED_BYTE&&(xe=o.RG8UI),se===o.UNSIGNED_SHORT&&(xe=o.RG16UI),se===o.UNSIGNED_INT&&(xe=o.RG32UI),se===o.BYTE&&(xe=o.RG8I),se===o.SHORT&&(xe=o.RG16I),se===o.INT&&(xe=o.RG32I)),A===o.RGB_INTEGER&&(se===o.UNSIGNED_BYTE&&(xe=o.RGB8UI),se===o.UNSIGNED_SHORT&&(xe=o.RGB16UI),se===o.UNSIGNED_INT&&(xe=o.RGB32UI),se===o.BYTE&&(xe=o.RGB8I),se===o.SHORT&&(xe=o.RGB16I),se===o.INT&&(xe=o.RGB32I)),A===o.RGBA_INTEGER&&(se===o.UNSIGNED_BYTE&&(xe=o.RGBA8UI),se===o.UNSIGNED_SHORT&&(xe=o.RGBA16UI),se===o.UNSIGNED_INT&&(xe=o.RGBA32UI),se===o.BYTE&&(xe=o.RGBA8I),se===o.SHORT&&(xe=o.RGBA16I),se===o.INT&&(xe=o.RGBA32I)),A===o.RGB&&(se===o.UNSIGNED_SHORT&&Be&&(xe=Be.RGB16_EXT),se===o.SHORT&&Be&&(xe=Be.RGB16_SNORM_EXT),se===o.UNSIGNED_INT_5_9_9_9_REV&&(xe=o.RGB9_E5),se===o.UNSIGNED_INT_10F_11F_11F_REV&&(xe=o.R11F_G11F_B10F)),A===o.RGBA){const Me=Oe?Nu:Ot.getTransfer(Te);se===o.FLOAT&&(xe=o.RGBA32F),se===o.HALF_FLOAT&&(xe=o.RGBA16F),se===o.UNSIGNED_BYTE&&(xe=Me===Kt?o.SRGB8_ALPHA8:o.RGBA8),se===o.UNSIGNED_SHORT&&Be&&(xe=Be.RGBA16_EXT),se===o.SHORT&&Be&&(xe=Be.RGBA16_SNORM_EXT),se===o.UNSIGNED_SHORT_4_4_4_4&&(xe=o.RGBA4),se===o.UNSIGNED_SHORT_5_5_5_1&&(xe=o.RGB5_A1)}return(xe===o.R16F||xe===o.R32F||xe===o.RG16F||xe===o.RG32F||xe===o.RGBA16F||xe===o.RGBA32F)&&t.get("EXT_color_buffer_float"),xe}function M(P,A){let se;return P?A===null||A===ca||A===lo?se=o.DEPTH24_STENCIL8:A===ra?se=o.DEPTH32F_STENCIL8:A===yl&&(se=o.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ca||A===lo?se=o.DEPTH_COMPONENT24:A===ra?se=o.DEPTH_COMPONENT32F:A===yl&&(se=o.DEPTH_COMPONENT16),se}function N(P,A){return G(P)===!0||P.isFramebufferTexture&&P.minFilter!==Bn&&P.minFilter!==ii?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function J(P){const A=new WeakRef(P);r.get(P).__ref=A,T.add(A),L.register(P,A,A)}function j(P){const A=r.get(P).__ref;A!==void 0&&(T.delete(A),L.unregister(A))}function Y(P){he(P.target)}function te(P){V(P.target)}function he(P){P.removeEventListener("dispose",Y),j(P),Z(P),P.isVideoTexture&&_.delete(P),P.isHTMLTexture&&x.delete(P)}function V(P){P.removeEventListener("dispose",te),j(P),ge(P)}function ne(){for(const P of T){const A=P.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):he(A))}T.clear(),x.clear()}function Z(P){const A=r.get(P);if(A.__webglInit===void 0)return;const se=P.source,Ne=E.get(se);if(Ne){const Te=Ne[A.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&W(P),Object.keys(Ne).length===0&&E.delete(se)}r.remove(P)}function W(P){const A=r.get(P);o.deleteTexture(A.__webglTexture);const se=P.source,Ne=E.get(se);delete Ne[A.__cacheKey],d.memory.textures--}function ge(P){const A=r.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();const se=P.depthTexture;if(se&&se.renderTarget===P&&he(se),P.isWebGLCubeRenderTarget)for(let Te=0;Te<6;Te++){if(Array.isArray(A.__webglFramebuffer[Te]))for(let Oe=0;Oe<A.__webglFramebuffer[Te].length;Oe++)o.deleteFramebuffer(A.__webglFramebuffer[Te][Oe]);else o.deleteFramebuffer(A.__webglFramebuffer[Te]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[Te])}else{if(Array.isArray(A.__webglFramebuffer))for(let Te=0;Te<A.__webglFramebuffer.length;Te++)o.deleteFramebuffer(A.__webglFramebuffer[Te]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Te=0;Te<A.__webglColorRenderbuffer.length;Te++)A.__webglColorRenderbuffer[Te]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[Te]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Ne=P.textures;for(let Te=0,Oe=Ne.length;Te<Oe;Te++){const Be=r.get(Ne[Te]);Be.__webglTexture&&(o.deleteTexture(Be.__webglTexture),d.memory.textures--),r.remove(Ne[Te])}r.remove(P)}let ae=0;function O(){ae=0}function D(){return ae}function ye(P){ae=P}function Ce(){const P=ae;return P>=c.maxTextures&&ut("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+c.maxTextures),ae+=1,P}function R(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function k(P,A){const se=r.get(P);if(P.isVideoTexture&&Ft(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&se.__version!==P.version){const Ne=P.image;if(Ne===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Ne.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(se,P,A);return}}else P.isExternalTexture&&(se.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,se.__webglTexture,o.TEXTURE0+A)}function fe(P,A){const se=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&se.__version!==P.version){gt(se,P,A);return}else P.isExternalTexture&&(se.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,se.__webglTexture,o.TEXTURE0+A)}function oe(P,A){const se=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&se.__version!==P.version){gt(se,P,A);return}i.bindTexture(o.TEXTURE_3D,se.__webglTexture,o.TEXTURE0+A)}function pe(P,A){const se=r.get(P);if(P.version>0&&se.__version!==P.version){dt(se,P,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,se.__webglTexture,o.TEXTURE0+A)}const we={[ep]:o.REPEAT,[La]:o.CLAMP_TO_EDGE,[tp]:o.MIRRORED_REPEAT},ke={[Bn]:o.NEAREST,[V1]:o.NEAREST_MIPMAP_NEAREST,[Yc]:o.NEAREST_MIPMAP_LINEAR,[ii]:o.LINEAR,[gh]:o.LINEAR_MIPMAP_NEAREST,[vs]:o.LINEAR_MIPMAP_LINEAR},ue={[q1]:o.NEVER,[yS]:o.ALWAYS,[W1]:o.LESS,[_S]:o.LEQUAL,[Y1]:o.EQUAL,[SS]:o.GEQUAL,[Z1]:o.GREATER,[K1]:o.NOTEQUAL};function Ae(P,A){if(A.type===ra&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ii||A.magFilter===gh||A.magFilter===Yc||A.magFilter===vs||A.minFilter===ii||A.minFilter===gh||A.minFilter===Yc||A.minFilter===vs)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,we[A.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,we[A.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,we[A.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,ke[A.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,ke[A.minFilter]),A.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,ue[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bn||A.minFilter!==Yc&&A.minFilter!==vs||A.type===ra&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const se=t.get("EXT_texture_filter_anisotropic");o.texParameterf(P,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,c.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function $e(P,A){let se=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",Y),J(A));const Ne=A.source;let Te=E.get(Ne);Te===void 0&&(Te={},E.set(Ne,Te));const Oe=R(A);if(Oe!==P.__cacheKey){Te[Oe]===void 0&&(Te[Oe]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,se=!0),Te[Oe].usedTimes++;const Be=Te[P.__cacheKey];Be!==void 0&&(Te[P.__cacheKey].usedTimes--,Be.usedTimes===0&&W(A)),P.__cacheKey=Oe,P.__webglTexture=Te[Oe].texture}return se}function je(P,A,se){return Math.floor(Math.floor(P/se)/A)}function yt(P,A,se,Ne){const Oe=P.updateRanges;if(Oe.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,se,Ne,A.data);else{Oe.sort((H,Se)=>H.start-Se.start);let Be=0;for(let H=1;H<Oe.length;H++){const Se=Oe[Be],_e=Oe[H],Ie=Se.start+Se.count,De=je(_e.start,A.width,4),ze=je(Se.start,A.width,4);_e.start<=Ie+1&&De===ze&&je(_e.start+_e.count-1,A.width,4)===De?Se.count=Math.max(Se.count,_e.start+_e.count-Se.start):(++Be,Oe[Be]=_e)}Oe.length=Be+1;const xe=i.getParameter(o.UNPACK_ROW_LENGTH),Me=i.getParameter(o.UNPACK_SKIP_PIXELS),Pe=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let H=0,Se=Oe.length;H<Se;H++){const _e=Oe[H],Ie=Math.floor(_e.start/4),De=Math.ceil(_e.count/4),ze=Ie%A.width,et=Math.floor(Ie/A.width),at=De,Re=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(o.UNPACK_SKIP_ROWS,et),i.texSubImage2D(o.TEXTURE_2D,0,ze,et,at,Re,se,Ne,A.data)}P.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,xe),i.pixelStorei(o.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(o.UNPACK_SKIP_ROWS,Pe)}}function gt(P,A,se){let Ne=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ne=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ne=o.TEXTURE_3D);const Te=$e(P,A),Oe=A.source;i.bindTexture(Ne,P.__webglTexture,o.TEXTURE0+se);const Be=r.get(Oe);if(Oe.version!==Be.__version||Te===!0){if(i.activeTexture(o.TEXTURE0+se),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Re=Ot.getPrimaries(Ot.workingColorSpace),Ye=A.colorSpace===gs?null:Ot.getPrimaries(A.colorSpace),ht=A.colorSpace===gs||Re===Ye?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment);let Me=U(A.image,!1,c.maxTextureSize);Me=nt(A,Me);const Pe=f.convert(A.format,A.colorSpace),H=f.convert(A.type);let Se=z(A.internalFormat,Pe,H,A.normalized,A.colorSpace,A.isVideoTexture);Ae(Ne,A);let _e;const Ie=A.mipmaps,De=A.isVideoTexture!==!0,ze=Be.__version===void 0||Te===!0,et=Oe.dataReady,at=N(A,Me);if(A.isDepthTexture)Se=M(A.format===xs,A.type),ze&&(De?i.texStorage2D(o.TEXTURE_2D,1,Se,Me.width,Me.height):i.texImage2D(o.TEXTURE_2D,0,Se,Me.width,Me.height,0,Pe,H,null));else if(A.isDataTexture)if(Ie.length>0){De&&ze&&i.texStorage2D(o.TEXTURE_2D,at,Se,Ie[0].width,Ie[0].height);for(let Re=0,Ye=Ie.length;Re<Ye;Re++)_e=Ie[Re],De?et&&i.texSubImage2D(o.TEXTURE_2D,Re,0,0,_e.width,_e.height,Pe,H,_e.data):i.texImage2D(o.TEXTURE_2D,Re,Se,_e.width,_e.height,0,Pe,H,_e.data);A.generateMipmaps=!1}else De?(ze&&i.texStorage2D(o.TEXTURE_2D,at,Se,Me.width,Me.height),et&&yt(A,Me,Pe,H)):i.texImage2D(o.TEXTURE_2D,0,Se,Me.width,Me.height,0,Pe,H,Me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){De&&ze&&i.texStorage3D(o.TEXTURE_2D_ARRAY,at,Se,Ie[0].width,Ie[0].height,Me.depth);for(let Re=0,Ye=Ie.length;Re<Ye;Re++)if(_e=Ie[Re],A.format!==oa)if(Pe!==null)if(De){if(et)if(A.layerUpdates.size>0){const ht=qx(_e.width,_e.height,A.format,A.type);for(const Xe of A.layerUpdates){const Bt=_e.data.subarray(Xe*ht/_e.data.BYTES_PER_ELEMENT,(Xe+1)*ht/_e.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Re,0,0,Xe,_e.width,_e.height,1,Pe,Bt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Re,0,0,0,_e.width,_e.height,Me.depth,Pe,_e.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Re,Se,_e.width,_e.height,Me.depth,0,_e.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?et&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Re,0,0,0,_e.width,_e.height,Me.depth,Pe,H,_e.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Re,Se,_e.width,_e.height,Me.depth,0,Pe,H,_e.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{De&&ze&&i.texStorage2D(o.TEXTURE_2D,at,Se,Ie[0].width,Ie[0].height);for(let Re=0,Ye=Ie.length;Re<Ye;Re++)_e=Ie[Re],A.format!==oa?Pe!==null?De?et&&i.compressedTexSubImage2D(o.TEXTURE_2D,Re,0,0,_e.width,_e.height,Pe,_e.data):i.compressedTexImage2D(o.TEXTURE_2D,Re,Se,_e.width,_e.height,0,_e.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?et&&i.texSubImage2D(o.TEXTURE_2D,Re,0,0,_e.width,_e.height,Pe,H,_e.data):i.texImage2D(o.TEXTURE_2D,Re,Se,_e.width,_e.height,0,Pe,H,_e.data)}else if(A.isDataArrayTexture)if(De){if(ze&&i.texStorage3D(o.TEXTURE_2D_ARRAY,at,Se,Me.width,Me.height,Me.depth),et)if(A.layerUpdates.size>0){const Re=qx(Me.width,Me.height,A.format,A.type);for(const Ye of A.layerUpdates){const ht=Me.data.subarray(Ye*Re/Me.data.BYTES_PER_ELEMENT,(Ye+1)*Re/Me.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ye,Me.width,Me.height,1,Pe,H,ht)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Pe,H,Me.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Se,Me.width,Me.height,Me.depth,0,Pe,H,Me.data);else if(A.isData3DTexture)De?(ze&&i.texStorage3D(o.TEXTURE_3D,at,Se,Me.width,Me.height,Me.depth),et&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Pe,H,Me.data)):i.texImage3D(o.TEXTURE_3D,0,Se,Me.width,Me.height,Me.depth,0,Pe,H,Me.data);else if(A.isFramebufferTexture){if(ze)if(De)i.texStorage2D(o.TEXTURE_2D,at,Se,Me.width,Me.height);else{let Re=Me.width,Ye=Me.height;for(let ht=0;ht<at;ht++)i.texImage2D(o.TEXTURE_2D,ht,Se,Re,Ye,0,Pe,H,null),Re>>=1,Ye>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in o){const Re=o.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),Me.parentNode!==Re){Re.appendChild(Me),x.add(A),Re.onpaint=Ye=>{const ht=Ye.changedElements;for(const Xe of x)ht.includes(Xe.image)&&(Xe.needsUpdate=!0)},Re.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,Me);else{const ht=o.RGBA,Xe=o.RGBA,Bt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ht,Xe,Bt,Me)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(De&&ze){const Re=st(Ie[0]);i.texStorage2D(o.TEXTURE_2D,at,Se,Re.width,Re.height)}for(let Re=0,Ye=Ie.length;Re<Ye;Re++)_e=Ie[Re],De?et&&i.texSubImage2D(o.TEXTURE_2D,Re,0,0,Pe,H,_e):i.texImage2D(o.TEXTURE_2D,Re,Se,Pe,H,_e);A.generateMipmaps=!1}else if(De){if(ze){const Re=st(Me);i.texStorage2D(o.TEXTURE_2D,at,Se,Re.width,Re.height)}et&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pe,H,Me)}else i.texImage2D(o.TEXTURE_2D,0,Se,Pe,H,Me);G(A)&&A.mipmapsAutoUpdate===!0&&I(Ne),Be.__version=Oe.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function dt(P,A,se){if(A.image.length!==6)return;const Ne=$e(P,A),Te=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+se);const Oe=r.get(Te);if(Te.version!==Oe.__version||Ne===!0){i.activeTexture(o.TEXTURE0+se);const Be=Ot.getPrimaries(Ot.workingColorSpace),xe=A.colorSpace===gs?null:Ot.getPrimaries(A.colorSpace),Me=A.colorSpace===gs||Be===xe?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Pe=A.isCompressedTexture||A.image[0].isCompressedTexture,H=A.image[0]&&A.image[0].isDataTexture,Se=[];for(let Xe=0;Xe<6;Xe++)!Pe&&!H?Se[Xe]=U(A.image[Xe],!0,c.maxCubemapSize):Se[Xe]=H?A.image[Xe].image:A.image[Xe],Se[Xe]=nt(A,Se[Xe]);const _e=Se[0],Ie=f.convert(A.format,A.colorSpace),De=f.convert(A.type);let ze=z(A.internalFormat,Ie,De,A.normalized,A.colorSpace);const et=A.isVideoTexture!==!0,at=Oe.__version===void 0||Ne===!0,Re=Te.dataReady;let Ye=N(A,_e);Ae(o.TEXTURE_CUBE_MAP,A);let ht;if(A.isDepthTexture){if(ze=M(A.format===xs,A.type),at)if(et)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,ze,_e.width,_e.height);else for(let Xe=0;Xe<6;Xe++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,ze,_e.width,_e.height,0,Ie,De,null)}else if(Pe){et&&at&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ye,ze,_e.width,_e.height);for(let Xe=0;Xe<6;Xe++){ht=Se[Xe].mipmaps;for(let Bt=0;Bt<ht.length;Bt++){const sn=ht[Bt];A.format!==oa?Ie!==null?et?Re&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Bt,0,0,sn.width,sn.height,Ie,sn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Bt,ze,sn.width,sn.height,0,sn.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Re&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Bt,0,0,sn.width,sn.height,Ie,De,sn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Bt,ze,sn.width,sn.height,0,Ie,De,sn.data)}}}else{if(ht=A.mipmaps,et&&at){ht.length>0&&Ye++;const Xe=st(Se[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ye,ze,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(H){et?Re&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Se[Xe].width,Se[Xe].height,Ie,De,Se[Xe].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,ze,Se[Xe].width,Se[Xe].height,0,Ie,De,Se[Xe].data);for(let Bt=0;Bt<ht.length;Bt++){const si=ht[Bt].image[Xe].image;et?Re&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Bt+1,0,0,si.width,si.height,Ie,De,si.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Bt+1,ze,si.width,si.height,0,Ie,De,si.data)}}else{et?Re&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Ie,De,Se[Xe]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,ze,Ie,De,Se[Xe]);for(let Bt=0;Bt<ht.length;Bt++){const sn=ht[Bt];et?Re&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Bt+1,0,0,Ie,De,sn.image[Xe]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Bt+1,ze,Ie,De,sn.image[Xe])}}}G(A)&&A.mipmapsAutoUpdate===!0&&I(o.TEXTURE_CUBE_MAP),Oe.__version=Te.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function tt(P,A,se,Ne,Te,Oe){const Be=f.convert(se.format,se.colorSpace),xe=f.convert(se.type),Me=z(se.internalFormat,Be,xe,se.normalized,se.colorSpace),Pe=r.get(A),H=r.get(se);if(H.__renderTarget=A,!Pe.__hasExternalTextures){const Se=Math.max(1,A.width>>Oe),_e=Math.max(1,A.height>>Oe);Te===o.TEXTURE_3D||Te===o.TEXTURE_2D_ARRAY?i.texImage3D(Te,Oe,Me,Se,_e,A.depth,0,Be,xe,null):i.texImage2D(Te,Oe,Me,Se,_e,0,Be,xe,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Fe(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ne,Te,H.__webglTexture,0,kt(A)):(Te===o.TEXTURE_2D||Te>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Ne,Te,H.__webglTexture,Oe),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Xt(P,A,se){if(o.bindRenderbuffer(o.RENDERBUFFER,P),A.depthBuffer){const Ne=A.depthTexture,Te=Ne&&Ne.isDepthTexture?Ne.type:null,Oe=M(A.stencilBuffer,Te),Be=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Fe(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,kt(A),Oe,A.width,A.height):se?o.renderbufferStorageMultisample(o.RENDERBUFFER,kt(A),Oe,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Oe,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Be,o.RENDERBUFFER,P)}else{const Ne=A.textures;for(let Te=0;Te<Ne.length;Te++){const Oe=Ne[Te],Be=f.convert(Oe.format,Oe.colorSpace),xe=f.convert(Oe.type),Me=z(Oe.internalFormat,Be,xe,Oe.normalized,Oe.colorSpace);Fe(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,kt(A),Me,A.width,A.height):se?o.renderbufferStorageMultisample(o.RENDERBUFFER,kt(A),Me,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Me,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Lt(P,A,se){const Ne=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Te=r.get(A.depthTexture);Te.__renderTarget=A;const Oe=Ne?A.depthTexture.image[0]:A.depthTexture.image;(!Te.__webglTexture||Oe.width!==A.width||Oe.height!==A.height)&&(Oe.width=A.width,Oe.height=A.height,A.depthTexture.needsUpdate=!0),Ne?pe(A.depthTexture,0):k(A.depthTexture,0);const Be=Te.__webglTexture,xe=kt(A),Me=Ne?o.TEXTURE_CUBE_MAP_POSITIVE_X+se:o.TEXTURE_2D,Pe=A.depthTexture.format===xs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(A.depthTexture.format===_s)Fe(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Pe,Me,Be,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,Pe,Me,Be,0);else if(A.depthTexture.format===xs)Fe(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Pe,Me,Be,0,xe):o.framebufferTexture2D(o.FRAMEBUFFER,Pe,Me,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(P){const A=r.get(P),se=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const Ne=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ne){const Te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ne.removeEventListener("dispose",Te)};Ne.addEventListener("dispose",Te),A.__depthDisposeCallback=Te}A.__boundDepthTexture=Ne}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(se)for(let Ne=0;Ne<6;Ne++)Lt(A.__webglFramebuffer[Ne],P,Ne);else P.texture.mipmaps.length>0?Lt(A.__webglFramebuffer[0],P,0):Lt(A.__webglFramebuffer,P,0);else if(se){A.__webglDepthbuffer=[];for(let Ne=0;Ne<6;Ne++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[Ne]),A.__webglDepthbuffer[Ne]===void 0)A.__webglDepthbuffer[Ne]=o.createRenderbuffer(),Xt(A.__webglDepthbuffer[Ne],P,!1);else{const Te=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Oe=A.__webglDepthbuffer[Ne];o.bindRenderbuffer(o.RENDERBUFFER,Oe),o.framebufferRenderbuffer(o.FRAMEBUFFER,Te,o.RENDERBUFFER,Oe)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),Xt(A.__webglDepthbuffer,P,!1);else{const Te=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Oe=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Oe),o.framebufferRenderbuffer(o.FRAMEBUFFER,Te,o.RENDERBUFFER,Oe)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Sn(P,A,se){const Ne=r.get(P);A!==void 0&&tt(Ne.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),se!==void 0&&an(P)}function yn(P){const A=P.texture,se=r.get(P),Ne=r.get(A);P.addEventListener("dispose",te),J(P);const Te=P.textures,Oe=P.isWebGLCubeRenderTarget===!0,Be=Te.length>1;if(Be||(Ne.__webglTexture===void 0&&(Ne.__webglTexture=o.createTexture()),Ne.__version=A.version,d.memory.textures++),Oe){se.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(A.mipmaps.length>0){se.__webglFramebuffer[xe]=[];for(let Me=0;Me<A.mipmaps.length;Me++)se.__webglFramebuffer[xe][Me]=o.createFramebuffer()}else se.__webglFramebuffer[xe]=o.createFramebuffer()}else{if(A.mipmaps.length>0){se.__webglFramebuffer=[];for(let xe=0;xe<A.mipmaps.length;xe++)se.__webglFramebuffer[xe]=o.createFramebuffer()}else se.__webglFramebuffer=o.createFramebuffer();if(Be)for(let xe=0,Me=Te.length;xe<Me;xe++){const Pe=r.get(Te[xe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=o.createTexture(),d.memory.textures++)}if(P.samples>0&&Fe(P)===!1){se.__webglMultisampledFramebuffer=o.createFramebuffer(),se.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let xe=0;xe<Te.length;xe++){const Me=Te[xe];se.__webglColorRenderbuffer[xe]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,se.__webglColorRenderbuffer[xe]);const Pe=f.convert(Me.format,Me.colorSpace),H=f.convert(Me.type),Se=z(Me.internalFormat,Pe,H,Me.normalized,Me.colorSpace,P.isXRRenderTarget===!0),_e=kt(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,Se,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+xe,o.RENDERBUFFER,se.__webglColorRenderbuffer[xe])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(se.__webglDepthRenderbuffer=o.createRenderbuffer(),Xt(se.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Oe){i.bindTexture(o.TEXTURE_CUBE_MAP,Ne.__webglTexture),Ae(o.TEXTURE_CUBE_MAP,A);for(let xe=0;xe<6;xe++)if(A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)tt(se.__webglFramebuffer[xe][Me],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Me);else tt(se.__webglFramebuffer[xe],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);G(A)?I(o.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(Be){for(let xe=0,Me=Te.length;xe<Me;xe++){const Pe=Te[xe],H=r.get(Pe);let Se=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Se,H.__webglTexture),Ae(Se,Pe),tt(se.__webglFramebuffer,P,Pe,o.COLOR_ATTACHMENT0+xe,Se,0),G(Pe)&&I(Se)}i.unbindTexture()}else{let xe=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xe=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(xe,Ne.__webglTexture),Ae(xe,A),A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)tt(se.__webglFramebuffer[Me],P,A,o.COLOR_ATTACHMENT0,xe,Me);else tt(se.__webglFramebuffer,P,A,o.COLOR_ATTACHMENT0,xe,0);G(A)?I(xe):A.mipmaps.length>0&&o.texParameteri(xe,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&an(P)}function K(P){const A=P.textures;for(let se=0,Ne=A.length;se<Ne;se++){const Te=A[se];if(G(Te)&&Te.mipmapsAutoUpdate===!0){const Oe=F(P),Be=r.get(Te).__webglTexture;i.bindTexture(Oe,Be),I(Oe),i.unbindTexture()}}}const An=[];function zt(P){if(P.samples>0){if(Fe(P)===!1){const A=P.textures,se=P.width,Ne=P.height;let Te=o.COLOR_BUFFER_BIT;const Oe=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Be=r.get(P),xe=A.length>1;if(xe)for(let Pe=0;Pe<A.length;Pe++)i.bindFramebuffer(o.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Be.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Pe=0;Pe<A.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Te|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Te|=o.STENCIL_BUFFER_BIT)),xe){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Be.__webglColorRenderbuffer[Pe]);const H=r.get(A[Pe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,H,0)}o.blitFramebuffer(0,0,se,Ne,0,0,se,Ne,Te,o.NEAREST),m===!0&&(An.length=0,An.push(o.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&An.push(Oe),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,An))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),xe)for(let Pe=0;Pe<A.length;Pe++){i.bindFramebuffer(o.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.RENDERBUFFER,Be.__webglColorRenderbuffer[Pe]);const H=r.get(A[Pe]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Be.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.TEXTURE_2D,H,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&m){const A=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function kt(P){return Math.min(c.maxSamples,P.samples)}function Fe(P){const A=r.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ft(P){const A=d.render.frame;_.get(P)!==A&&(_.set(P,A),P.update())}function nt(P,A){const se=P.colorSpace,Ne=P.format,Te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||se!==Ru&&se!==gs&&(Ot.getTransfer(se)===Kt?(Ne!==oa||Te!==gi)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",se)),A}function st(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=Ce,this.resetTextureUnits=O,this.getTextureUnits=D,this.setTextureUnits=ye,this.setTexture2D=k,this.setTexture2DArray=fe,this.setTexture3D=oe,this.setTextureCube=pe,this.rebindTextures=Sn,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Fe,this.dispose=ne}function w3(o,t){function i(r,c=gs){let f;const d=Ot.getTransfer(c);if(r===gi)return o.UNSIGNED_BYTE;if(r===Hp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Gp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===pS)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===mS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===dS)return o.BYTE;if(r===hS)return o.SHORT;if(r===yl)return o.UNSIGNED_SHORT;if(r===Bp)return o.INT;if(r===ca)return o.UNSIGNED_INT;if(r===ra)return o.FLOAT;if(r===ua)return o.HALF_FLOAT;if(r===gS)return o.ALPHA;if(r===vS)return o.RGB;if(r===oa)return o.RGBA;if(r===_s)return o.DEPTH_COMPONENT;if(r===xs)return o.DEPTH_STENCIL;if(r===xS)return o.RED;if(r===Vp)return o.RED_INTEGER;if(r===Qs)return o.RG;if(r===kp)return o.RG_INTEGER;if(r===jp)return o.RGBA_INTEGER;if(r===xu||r===_u||r===Su||r===yu)if(d===Kt)if(f=t.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===xu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_u)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Su)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===yu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=t.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===xu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_u)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Su)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===yu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===np||r===ip||r===ap||r===sp)if(f=t.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===np)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ip)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ap)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rp||r===op||r===lp||r===cp||r===up||r===wu||r===fp)if(f=t.get("WEBGL_compressed_texture_etc"),f!==null){if(r===rp||r===op)return d===Kt?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===lp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===cp)return f.COMPRESSED_R11_EAC;if(r===up)return f.COMPRESSED_SIGNED_R11_EAC;if(r===wu)return f.COMPRESSED_RG11_EAC;if(r===fp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===dp||r===hp||r===pp||r===mp||r===gp||r===vp||r===xp||r===_p||r===Sp||r===yp||r===Mp||r===bp||r===Ep||r===Tp)if(f=t.get("WEBGL_compressed_texture_astc"),f!==null){if(r===dp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===pp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===mp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===vp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===xp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===_p)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Sp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Mp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===bp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ep)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Tp)return d===Kt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ap||r===wp||r===Cp)if(f=t.get("EXT_texture_compression_bptc"),f!==null){if(r===Ap)return d===Kt?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Cp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Rp||r===Np||r===Cu||r===Dp)if(f=t.get("EXT_texture_compression_rgtc"),f!==null){if(r===Rp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Np)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Cu)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Dp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===lo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const C3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R3=`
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

}`;class N3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const r=new NS(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new Js({vertexShader:C3,fragmentShader:R3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Zn(new Ou(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D3 extends $s{constructor(t,i){super();const r=this;let c=null,f=1,d=null,h="local-floor",m=1,p=null,_=null,x=null,S=null,E=null,T=null;const L=typeof XRWebGLBinding<"u",y=new N3,b={},U=i.getContextAttributes();let G=null,I=null;const F=[],z=[],M=new Nt;let N=null,J=null;const j=new Di;j.viewport=new cn;const Y=new Di;Y.viewport=new cn;const te=[j,Y],he=new kE;let V=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let k=F[R];return k===void 0&&(k=new Th,F[R]=k),k.getTargetRaySpace()},this.getControllerGrip=function(R){let k=F[R];return k===void 0&&(k=new Th,F[R]=k),k.getGripSpace()},this.getHand=function(R){let k=F[R];return k===void 0&&(k=new Th,F[R]=k),k.getHandSpace()};function Z(R){const k=z.indexOf(R.inputSource);if(k===-1)return;const fe=F[k];fe!==void 0&&(fe.update(R.inputSource,R.frame,p||d),fe.dispatchEvent({type:R.type,data:R.inputSource}))}function W(){c.removeEventListener("select",Z),c.removeEventListener("selectstart",Z),c.removeEventListener("selectend",Z),c.removeEventListener("squeeze",Z),c.removeEventListener("squeezestart",Z),c.removeEventListener("squeezeend",Z),c.removeEventListener("end",W),c.removeEventListener("inputsourceschange",ge);for(let R=0;R<F.length;R++){const k=z[R];k!==null&&(z[R]=null,F[R].disconnect(k))}V=null,ne=null,y.reset();for(const R in b)delete b[R];if(t.setRenderTarget(G),E=null,S=null,x=null,c=null,I=null,Ce.stop(),r.isPresenting=!1,t.setPixelRatio(N),t.setSize(M.width,M.height,!1),J!==null){const R=J.camera;R.fov=J.fov,R.zoom=J.zoom,R.updateProjectionMatrix(),J=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){f=R,r.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){h=R,r.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(R){p=R},this.getBaseLayer=function(){return S!==null?S:E},this.getBinding=function(){return x===null&&L&&(x=new XRWebGLBinding(c,i)),x},this.getFrame=function(){return T},this.getSession=function(){return c},this.setSession=async function(R){if(c=R,c!==null){if(G=t.getRenderTarget(),c.addEventListener("select",Z),c.addEventListener("selectstart",Z),c.addEventListener("selectend",Z),c.addEventListener("squeeze",Z),c.addEventListener("squeezestart",Z),c.addEventListener("squeezeend",Z),c.addEventListener("end",W),c.addEventListener("inputsourceschange",ge),U.xrCompatible!==!0&&await i.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(M),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,oe=null,pe=null;U.depth&&(pe=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,fe=U.stencil?xs:_s,oe=U.stencil?lo:ca);const we={colorFormat:i.RGBA8,depthFormat:pe,scaleFactor:f};x=this.getBinding(),S=x.createProjectionLayer(we),c.updateRenderState({layers:[S]}),t.setPixelRatio(1),t.setSize(S.textureWidth,S.textureHeight,!1),I=new la(S.textureWidth,S.textureHeight,{format:oa,type:gi,depthTexture:new co(S.textureWidth,S.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:U.stencil,colorSpace:t.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const fe={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(c,i,fe),c.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),I=new la(E.framebufferWidth,E.framebufferHeight,{format:oa,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await c.requestReferenceSpace(h),Ce.setContext(c),Ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ge(R){for(let k=0;k<R.removed.length;k++){const fe=R.removed[k],oe=z.indexOf(fe);oe>=0&&(z[oe]=null,F[oe].disconnect(fe))}for(let k=0;k<R.added.length;k++){const fe=R.added[k];let oe=z.indexOf(fe);if(oe===-1){for(let we=0;we<F.length;we++)if(we>=z.length){z.push(fe),oe=we;break}else if(z[we]===null){z[we]=fe,oe=we;break}if(oe===-1)break}const pe=F[oe];pe&&pe.connect(fe)}}function ae(R,k){k===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(k.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(c===null)return;let k=R.near,fe=R.far;y.texture!==null&&(y.depthNear>0&&(k=y.depthNear),y.depthFar>0&&(fe=y.depthFar)),he.near=Y.near=j.near=k,he.far=Y.far=j.far=fe,(V!==he.near||ne!==he.far)&&(c.updateRenderState({depthNear:he.near,depthFar:he.far}),V=he.near,ne=he.far),he.layers.mask=R.layers.mask|6,j.layers.mask=he.layers.mask&-5,Y.layers.mask=he.layers.mask&-3;const oe=R.parent,pe=he.cameras;ae(he,oe);for(let we=0;we<pe.length;we++)ae(pe[we],oe);he.projectionMatrix.copy(j.projectionMatrix),he.projectionMatrixInverse.copy(j.projectionMatrixInverse),J===null&&R.isPerspectiveCamera&&(J={camera:R,fov:R.fov,zoom:R.zoom}),O(R,he,oe)};function O(R,k,fe){fe===null?R.matrix.copy(k.matrixWorld):(R.matrix.copy(fe.matrixWorld),R.matrix.invert(),R.matrix.multiply(k.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(k.projectionMatrix),R.projectionMatrixInverse.copy(k.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=Up*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return he},this.getFoveation=function(){if(!(S===null&&E===null))return m},this.setFoveation=function(R){m=R,S!==null&&(S.fixedFoveation=R),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=R)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(he)},this.getCameraTexture=function(R){return b[R]};let D=null;function ye(R,k){if(_=k.getViewerPose(p||d),T=k,_!==null){const fe=_.views;E!==null&&(t.setRenderTargetFramebuffer(I,E.framebuffer),t.setRenderTarget(I));let oe=!1;fe.length!==he.cameras.length&&(he.cameras.length=0,oe=!0);for(let ue=0;ue<fe.length;ue++){const Ae=fe[ue];let $e=null;if(E!==null)$e=E.getViewport(Ae);else{const yt=x.getViewSubImage(S,Ae);$e=yt.viewport,ue===0&&(t.setRenderTargetTextures(I,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(I))}let je=te[ue];je===void 0&&(je=new Di,je.layers.enable(ue),je.viewport=new cn,te[ue]=je),je.matrix.fromArray(Ae.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Ae.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set($e.x,$e.y,$e.width,$e.height),ue===0&&(he.matrix.copy(je.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale)),oe===!0&&he.cameras.push(je)}const pe=c.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&L){x=r.getBinding();const ue=x.getDepthInformation(fe[0]);ue&&ue.isValid&&ue.texture&&y.init(ue,c.renderState)}if(pe&&pe.includes("camera-access")&&L){t.state.unbindTexture(),x=r.getBinding();for(let ue=0;ue<fe.length;ue++){const Ae=fe[ue].camera;if(Ae){let $e=b[Ae];$e||($e=new NS,b[Ae]=$e);const je=x.getCameraImage(Ae);$e.sourceTexture=je}}}}for(let fe=0;fe<F.length;fe++){const oe=z[fe],pe=F[fe];oe!==null&&pe!==void 0&&pe.update(oe,k,p||d)}D&&D(R,k),k.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:k}),T=null}const Ce=new PS;Ce.setAnimationLoop(ye),this.setAnimationLoop=function(R){D=R},this.dispose=function(){}}}const L3=new un,XS=new ft;XS.set(-1,0,0,0,1,0,0,0,1);function U3(o,t){function i(y,b){y.matrixAutoUpdate===!0&&y.updateMatrix(),b.value.copy(y.matrix)}function r(y,b){b.color.getRGB(y.fogColor.value,DS(o)),b.isFog?(y.fogNear.value=b.near,y.fogFar.value=b.far):b.isFogExp2&&(y.fogDensity.value=b.density)}function c(y,b,U,G,I){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?f(y,b):b.isMeshLambertMaterial?(f(y,b),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(f(y,b),x(y,b)):b.isMeshPhongMaterial?(f(y,b),_(y,b),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(f(y,b),S(y,b),b.isMeshPhysicalMaterial&&E(y,b,I)):b.isMeshMatcapMaterial?(f(y,b),T(y,b)):b.isMeshDepthMaterial?f(y,b):b.isMeshDistanceMaterial?(f(y,b),L(y,b)):b.isMeshNormalMaterial?f(y,b):b.isLineBasicMaterial?(d(y,b),b.isLineDashedMaterial&&h(y,b)):b.isPointsMaterial?m(y,b,U,G):b.isSpriteMaterial?p(y,b):b.isShadowMaterial?(y.color.value.copy(b.color),y.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function f(y,b){y.opacity.value=b.opacity,b.color&&y.diffuse.value.copy(b.color),b.emissive&&y.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(y.map.value=b.map,i(b.map,y.mapTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,i(b.alphaMap,y.alphaMapTransform)),b.bumpMap&&(y.bumpMap.value=b.bumpMap,i(b.bumpMap,y.bumpMapTransform),y.bumpScale.value=b.bumpScale,b.side===ai&&(y.bumpScale.value*=-1)),b.normalMap&&(y.normalMap.value=b.normalMap,i(b.normalMap,y.normalMapTransform),y.normalScale.value.copy(b.normalScale),b.side===ai&&y.normalScale.value.negate()),b.displacementMap&&(y.displacementMap.value=b.displacementMap,i(b.displacementMap,y.displacementMapTransform),y.displacementScale.value=b.displacementScale,y.displacementBias.value=b.displacementBias),b.emissiveMap&&(y.emissiveMap.value=b.emissiveMap,i(b.emissiveMap,y.emissiveMapTransform)),b.specularMap&&(y.specularMap.value=b.specularMap,i(b.specularMap,y.specularMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest);const U=t.get(b),G=U.envMap,I=U.envMapRotation;G&&(y.envMap.value=G,y.envMapRotation.value.setFromMatrix4(L3.makeRotationFromEuler(I)).transpose(),G.isCubeTexture&&G.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(XS),y.reflectivity.value=b.reflectivity,y.ior.value=b.ior,y.refractionRatio.value=b.refractionRatio),b.lightMap&&(y.lightMap.value=b.lightMap,y.lightMapIntensity.value=b.lightMapIntensity,i(b.lightMap,y.lightMapTransform)),b.aoMap&&(y.aoMap.value=b.aoMap,y.aoMapIntensity.value=b.aoMapIntensity,i(b.aoMap,y.aoMapTransform))}function d(y,b){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,b.map&&(y.map.value=b.map,i(b.map,y.mapTransform))}function h(y,b){y.dashSize.value=b.dashSize,y.totalSize.value=b.dashSize+b.gapSize,y.scale.value=b.scale}function m(y,b,U,G){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,y.size.value=b.size*U,y.scale.value=G*.5,b.map&&(y.map.value=b.map,i(b.map,y.uvTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,i(b.alphaMap,y.alphaMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest)}function p(y,b){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,y.rotation.value=b.rotation,b.map&&(y.map.value=b.map,i(b.map,y.mapTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,i(b.alphaMap,y.alphaMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest)}function _(y,b){y.specular.value.copy(b.specular),y.shininess.value=Math.max(b.shininess,1e-4)}function x(y,b){b.gradientMap&&(y.gradientMap.value=b.gradientMap)}function S(y,b){y.metalness.value=b.metalness,b.metalnessMap&&(y.metalnessMap.value=b.metalnessMap,i(b.metalnessMap,y.metalnessMapTransform)),y.roughness.value=b.roughness,b.roughnessMap&&(y.roughnessMap.value=b.roughnessMap,i(b.roughnessMap,y.roughnessMapTransform)),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)}function E(y,b,U){y.ior.value=b.ior,b.diffuseRoughness>0&&(y.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=b.diffuseRoughnessMap,i(b.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),b.sheen>0&&(y.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),y.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(y.sheenColorMap.value=b.sheenColorMap,i(b.sheenColorMap,y.sheenColorMapTransform)),b.sheenRoughnessMap&&(y.sheenRoughnessMap.value=b.sheenRoughnessMap,i(b.sheenRoughnessMap,y.sheenRoughnessMapTransform))),b.clearcoat>0&&(y.clearcoat.value=b.clearcoat,y.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(y.clearcoatMap.value=b.clearcoatMap,i(b.clearcoatMap,y.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,i(b.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(y.clearcoatNormalMap.value=b.clearcoatNormalMap,i(b.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===ai&&y.clearcoatNormalScale.value.negate())),b.dispersion>0&&(y.dispersion.value=b.dispersion),b.retroreflectivity>0&&(y.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(y.iridescence.value=b.iridescence,y.iridescenceIOR.value=b.iridescenceIOR,y.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(y.iridescenceMap.value=b.iridescenceMap,i(b.iridescenceMap,y.iridescenceMapTransform)),b.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=b.iridescenceThicknessMap,i(b.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),b.transmission>0&&(y.transmission.value=b.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),b.transmissionMap&&(y.transmissionMap.value=b.transmissionMap,i(b.transmissionMap,y.transmissionMapTransform)),y.thickness.value=b.thickness,b.thicknessMap&&(y.thicknessMap.value=b.thicknessMap,i(b.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=b.attenuationDistance,y.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(y.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(y.anisotropyMap.value=b.anisotropyMap,i(b.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=b.specularIntensity,y.specularColor.value.copy(b.specularColor),b.specularColorMap&&(y.specularColorMap.value=b.specularColorMap,i(b.specularColorMap,y.specularColorMapTransform)),b.specularIntensityMap&&(y.specularIntensityMap.value=b.specularIntensityMap,i(b.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,b){b.matcap&&(y.matcap.value=b.matcap)}function L(y,b){const U=t.get(b).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function O3(o,t,i,r){let c={},f={};function d(U,G){const I=G.program;r.uniformBlockBinding(U,I,c[U.id])}function h(U,G){let I=c[U.id];I===void 0&&(T(U),I=m(U),c[U.id]=I,U.addEventListener("dispose",y));const F=G.program;r.updateUBOMapping(U,F);const z=t.render.frame;f[U.id]!==z&&(p(U),f[U.id]=z)}function m(U){const G=o.createBuffer(),I=U.__size,F=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,G),o.bufferData(o.UNIFORM_BUFFER,I,F),o.bindBuffer(o.UNIFORM_BUFFER,null),G}function p(U){const G=c[U.id],I=U.uniforms,F=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,G);for(let z=0,M=I.length;z<M;z++){const N=I[z];if(Array.isArray(N))for(let J=0,j=N.length;J<j;J++)_(N[J],z,J,F);else _(N,z,0,F)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(U,G,I,F){if(S(U,G,I,F)===!0){const z=U.__offset,M=U.value;if(Array.isArray(M)){let N=0;for(let J=0;J<M.length;J++){const j=M[J],Y=L(j,!0);x(j,U.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else x(M,U.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,z,U.__data)}}function x(U,G,I){typeof U=="number"||typeof U=="boolean"?G[I]=U:U.isMatrix3?(G[I]=U.elements[0],G[I+1]=U.elements[1],G[I+2]=U.elements[2],G[I+3]=0,G[I+4]=U.elements[3],G[I+5]=U.elements[4],G[I+6]=U.elements[5],G[I+7]=0,G[I+8]=U.elements[6],G[I+9]=U.elements[7],G[I+10]=U.elements[8],G[I+11]=0):ArrayBuffer.isView(U)?G.set(U.subarray(0,G.length-I),I):U.toArray(G,I)}function S(U,G,I,F){const z=U.value,M=G+"_"+I;if(Array.isArray(z)){F[M]===void 0&&(F[M]=[]);const N=F[M];let J=!1;for(let j=0;j<z.length;j++)E(z[j],N,j)===!0&&(J=!0);return J}return E(z,F,M)}function E(U,G,I){if(G[I]===void 0)return typeof U=="number"||typeof U=="boolean"?G[I]=U:ArrayBuffer.isView(U)?G[I]=U.slice():G[I]=U.clone(),!0;{const F=G[I];if(typeof U=="number"||typeof U=="boolean"){if(F!==U)return G[I]=U,!0}else{if(ArrayBuffer.isView(U))return!0;if(F.equals(U)===!1)return F.copy(U),!0}}return!1}function T(U){const G=U.uniforms;let I=0;const F=16;for(let M=0,N=G.length;M<N;M++){const J=Array.isArray(G[M])?G[M]:[G[M]];for(let j=0,Y=J.length;j<Y;j++){const te=J[j],he=Array.isArray(te.value)?te.value:[te.value],V=Array.isArray(G[M])||Array.isArray(te.value);let ne=I;for(let W=0,ge=he.length;W<ge;W++){const ae=he[W],O=L(ae,V),D=I%F,ye=D%O.boundary,Ce=D+ye;I+=ye,Ce!==0&&F-Ce<O.storage&&(I+=F-Ce),W===0&&(ne=I),I+=O.storage}const Z=te.type==="int"?Int32Array:te.type==="uint"?Uint32Array:Float32Array;te.__data=new Z((I-ne)/Float32Array.BYTES_PER_ELEMENT),te.__offset=ne}}const z=I%F;return z>0&&(I+=F-z),U.__size=I,U.__cache={},this}function L(U,G){const I={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(I.boundary=4,I.storage=4):U.isVector2?(I.boundary=8,I.storage=8):U.isVector3||U.isColor?(I.boundary=16,I.storage=12):U.isVector4?(I.boundary=16,I.storage=16):U.isMatrix3?(I.boundary=16,I.storage=48):U.isMatrix4?(I.boundary=16,I.storage=64):U.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(U)?(I.boundary=16,I.storage=U.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",U),G===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function y(U){const G=U.target;G.removeEventListener("dispose",y),o.deleteBuffer(c[G.id]),delete c[G.id],delete f[G.id]}function b(){for(const U in c)o.deleteBuffer(c[U]);c={},f={}}return{bind:d,update:h,dispose:b}}const P3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let aa=null;function I3(){return aa===null&&(aa=new RE(P3,16,16,Qs,ua),aa.name="DFG_LUT",aa.minFilter=ii,aa.magFilter=ii,aa.wrapS=La,aa.wrapT=La,aa.generateMipmaps=!1,aa.needsUpdate=!0),aa}class z3{constructor(t={}){const{canvas:i=$1(),context:r=null,depth:c=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:S=!1,outputBufferType:E=gi}=t;this.isWebGLRenderer=!0;let T;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=r.getContextAttributes().alpha}else T=d;const L=E,y=new Set([jp,kp,Vp]),b=new Set([gi,ca,yl,lo,Hp,Gp]),U=new Uint32Array(4),G=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]};let F=null,z=null;const M=[],N=[];let J=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ua,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const j=this;let Y=!1,te=null,he=null,V=null,ne=null;this._outputColorSpace=Ri;let Z=0,W=0,ge=null,ae=-1,O=null;const D=new cn,ye=new cn;let Ce=null;const R=new At(0);let k=0,fe=i.width,oe=i.height,pe=1,we=null,ke=null;const ue=new cn(0,0,fe,oe),Ae=new cn(0,0,fe,oe);let $e=!1;const je=new bl,yt=new Yp;let gt=!1,dt=!1;const tt=new un,Xt=new ve,Lt=new cn,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Sn=!1;function yn(){return ge===null?pe:1}let K=r;function An(C,X){return i.getContext(C,X)}let zt,kt,Fe,Ft,nt,st,P,A,se,Ne,Te,Oe,Be,xe,Me,Pe,H,Se,_e,Ie,De,ze,et;try{const C={alpha:!0,depth:c,stencil:f,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Fp}`),i.addEventListener("webglcontextlost",Ye,!1),i.addEventListener("webglcontextrestored",ht,!1),i.addEventListener("webglcontextcreationerror",Xe,!1),K===null){const X="webgl2";if(K=An(X,C),K===null)throw An(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(C){throw i.removeEventListener("webglcontextlost",Ye,!1),i.removeEventListener("webglcontextrestored",ht,!1),i.removeEventListener("webglcontextcreationerror",Xe,!1),Vt("WebGLRenderer: "+C.message),C}function at(){zt=new H2(K),zt.init(),De=new w3(K,zt),kt=new R2(K,zt,t,De),Fe=new T3(K,zt),kt.reversedDepthBuffer&&S&&Fe.buffers.depth.setReversed(!0),he=K.createFramebuffer(),V=K.createFramebuffer(),ne=K.createFramebuffer(),Ft=new k2(K),nt=new f3,st=new A3(K,zt,Fe,nt,kt,De,Ft),P=new B2(j),A=new XE(K),ze=new w2(K,A),se=new G2(K,A,Ft,ze),Ne=new X2(K,se,A,ze,Ft),Se=new j2(K,kt,st),Me=new N2(nt),Te=new u3(j,P,zt,kt,ze,Me),Oe=new U3(j,nt),Be=new h3,xe=new _3(zt),H=new A2(j,P,Fe,Ne,T,m),Pe=new E3(j,Ne,kt),et=new O3(K,Ft,kt,Fe),_e=new C2(K,zt,Ft),Ie=new V2(K,zt,Ft),Ft.programs=Te.programs,j.capabilities=kt,j.extensions=zt,j.properties=nt,j.renderLists=Be,j.shadowMap=Pe,j.state=Fe,j.info=Ft}L!==gi&&(J=new W2(L,i.width,i.height,h,c,f));const Re=new D3(j,K);this.xr=Re,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const C=zt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=zt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(C){C!==void 0&&(pe=C,this.setSize(fe,oe,!1))},this.getSize=function(C){return C.set(fe,oe)},this.setSize=function(C,X,me=!0){if(Re.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=C,oe=X,i.width=Math.floor(C*pe),i.height=Math.floor(X*pe),me===!0&&(i.style.width=C+"px",i.style.height=X+"px"),J!==null&&J.setSize(i.width,i.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(fe*pe,oe*pe).floor()},this.setDrawingBufferSize=function(C,X,me){fe=C,oe=X,pe=me,i.width=Math.floor(C*me),i.height=Math.floor(X*me),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(L===gi){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}J.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,X,me,re){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,X,me,re),Fe.viewport(D.copy(ue).multiplyScalar(yn()).round())},this.getScissor=function(C){return C.copy(Ae)},this.setScissor=function(C,X,me,re){C.isVector4?Ae.set(C.x,C.y,C.z,C.w):Ae.set(C,X,me,re),Fe.scissor(ye.copy(Ae).multiplyScalar(yn()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(C){Fe.setScissorTest($e=C)},this.setOpaqueSort=function(C){we=C},this.setTransparentSort=function(C){ke=C},this.getClearColor=function(C){return C.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,me=!0){let re=0;if(C){let le=!1;if(ge!==null){const Le=ge.texture.format;le=y.has(Le)}if(le){const Le=ge.texture.type,We=b.has(Le),Ue=H.getClearColor(),Ge=H.getClearAlpha(),Ke=Ue.r,rt=Ue.g,pt=Ue.b;We?(U[0]=Ke,U[1]=rt,U[2]=pt,U[3]=Ge,K.clearBufferuiv(K.COLOR,0,U)):(G[0]=Ke,G[1]=rt,G[2]=pt,G[3]=Ge,K.clearBufferiv(K.COLOR,0,G))}else re|=K.COLOR_BUFFER_BIT}X&&(re|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(re|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&K.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),te=C},this.dispose=function(){i.removeEventListener("webglcontextlost",Ye,!1),i.removeEventListener("webglcontextrestored",ht,!1),i.removeEventListener("webglcontextcreationerror",Xe,!1),H.dispose(),Be.dispose(),xe.dispose(),st.dispose(),nt.dispose(),P.dispose(),Ne.dispose(),se.dispose(),ze.dispose(),et.dispose(),Te.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Pa),Re.removeEventListener("sessionend",po),fa.stop()};function Ye(C){C.preventDefault(),Ex("WebGLRenderer: Context Lost."),Y=!0}function ht(){Ex("WebGLRenderer: Context Restored."),Y=!1;const C=Ft.autoReset,X=Pe.enabled,me=Pe.autoUpdate,re=Pe.needsUpdate,le=Pe.type;at(),Ft.autoReset=C,Pe.enabled=X,Pe.autoUpdate=me,Pe.needsUpdate=re,Pe.type=le}function Xe(C){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Bt(C){const X=C.target;X.removeEventListener("dispose",Bt),sn(X)}function sn(C){si(C),nt.remove(C)}function si(C){const X=nt.get(C).programs;X!==void 0&&(X.forEach(function(me){Te.releaseProgram(me)}),C.isShaderMaterial&&Te.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,me,re,le,Le){X===null&&(X=an);const We=le.isMesh&&le.matrixWorld.determinantAffine()<0,Ue=Cl(C,X,me,re,le);Fe.setMaterial(re,We);let Ge=me.index,Ke=1;if(re.wireframe===!0){if(Ge=se.getWireframeAttribute(me),Ge===void 0)return;Ke=2}const rt=me.drawRange,pt=me.attributes.position;let He=rt.start*Ke,Mt=(rt.start+rt.count)*Ke;Le!==null&&(He=Math.max(He,Le.start*Ke),Mt=Math.min(Mt,(Le.start+Le.count)*Ke)),Ge!==null?(He=Math.max(He,0),Mt=Math.min(Mt,Ge.count)):pt!=null&&(He=Math.max(He,0),Mt=Math.min(Mt,pt.count));const rn=Mt-He;if(rn<0||rn===1/0)return;ze.setup(le,re,Ue,me,Ge);let qt,Ut=_e;if(Ge!==null&&(qt=A.get(Ge),Ut=Ie,Ut.setIndex(qt)),le.isMesh)re.wireframe===!0?(Fe.setLineWidth(re.wireframeLinewidth*yn()),Ut.setMode(K.LINES)):Ut.setMode(K.TRIANGLES);else if(le.isLine){let on=re.linewidth;on===void 0&&(on=1),Fe.setLineWidth(on*yn()),le.isLineSegments?Ut.setMode(K.LINES):le.isLineLoop?Ut.setMode(K.LINE_LOOP):Ut.setMode(K.LINE_STRIP)}else le.isPoints?Ut.setMode(K.POINTS):le.isSprite&&Ut.setMode(K.TRIANGLES);if(le.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const on=le._multiDrawStarts,Qe=le._multiDrawCounts,wn=le._multiDrawCount,Pt=Ge?A.get(Ge).bytesPerElement:1,da=nt.get(re).currentProgram.getUniforms();for(let lt=0;lt<wn;lt++)da.setValue(K,"_gl_DrawID",lt),Ut.render(on[lt]/Pt,Qe[lt])}else if(le.isInstancedMesh)Ut.renderInstances(He,rn,le.count);else if(me.isInstancedBufferGeometry){const on=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Qe=Math.min(me.instanceCount,on);Ut.renderInstances(He,rn,Qe)}else Ut.render(He,rn)};function Ms(C,X,me,re){te!==null&&C.isNodeMaterial&&te.setObject(re,C),gt===!0&&Me.setState(C,me,!1),C.transparent===!0&&C.side===Da&&C.forceSinglePass===!1?(C.side=ai,C.needsUpdate=!0,za(C,X,re),C.side=Ks,C.needsUpdate=!0,za(C,X,re),C.side=Da):za(C,X,re)}this.compile=function(C,X,me=null){me===null&&(me=C),te!==null&&te.renderStart(C,X,me),z=xe.get(me),z.init(X),N.push(z),me.traverseVisible(function(le){le.isLight&&le.layers.test(X.layers)&&(z.pushLight(le),le.castShadow&&z.pushShadow(le))}),C!==me&&C.traverseVisible(function(le){le.isLight&&le.layers.test(X.layers)&&(z.pushLight(le),le.castShadow&&z.pushShadow(le))}),z.setupLights(),te!==null&&te.updateLights(z.state.lightsArray),dt=this.localClippingEnabled,gt=Me.init(this.clippingPlanes,dt),gt===!0&&Me.setGlobalState(this.clippingPlanes,X),te!==null&&Pe.render(z.state.shadowsArray,me,X);const re=new Set;return C.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const Le=le.material;if(Le)if(Array.isArray(Le))for(let We=0;We<Le.length;We++){const Ue=Le[We];Ms(Ue,me,X,le),re.add(Ue)}else Ms(Le,me,X,le),re.add(Le)}),z=N.pop(),te!==null&&te.renderEnd(),re},this.compileAsync=function(C,X,me=null){const re=this.compile(C,X,me);return new Promise(le=>{function Le(){if(re.forEach(function(We){const Ge=nt.get(We).currentProgram;(Ge===void 0||Ge.isReady())&&re.delete(We)}),re.size===0){le(C);return}setTimeout(Le,10)}zt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Ui=null;function er(C){Ui&&Ui(C)}function Pa(){fa.stop()}function po(){fa.start()}const fa=new PS;fa.setAnimationLoop(er),typeof self<"u"&&fa.setContext(self),this.setAnimationLoop=function(C){Ui=C,Re.setAnimationLoop(C),C===null?fa.stop():fa.start()},Re.addEventListener("sessionstart",Pa),Re.addEventListener("sessionend",po),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;te!==null&&te.renderStart(C,X);const me=Re.enabled===!0&&Re.isPresenting===!0,re=J!==null&&(ge===null||me)&&J.begin(j,ge);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(J===null||J.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(X),X=Re.getCamera()),C.isScene===!0&&C.onBeforeRender(j,C,X,ge),z=xe.get(C,N.length),z.init(X),z.state.textureUnits=st.getTextureUnits(),N.push(z),tt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?yt.setFromArrayCamera(X):je.setFromProjectionMatrix(tt,Xi,X.reversedDepth),dt=this.localClippingEnabled,gt=Me.init(this.clippingPlanes,dt),F=Be.get(C,M.length),F.init(),M.push(F),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){const We=j.xr.getDepthSensingMesh();We!==null&&tr(We,X,-1/0,j.sortObjects)}tr(C,X,0,j.sortObjects),F.finish(),te!==null&&te.updateLights(z.state.lightsArray),j.sortObjects===!0&&F.sort(we,ke),Sn=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Sn&&H.addToRenderList(F,C),this.info.autoReset===!0&&this.info.reset(),gt===!0&&Me.beginShadows();const le=z.state.shadowsArray;if(Pe.render(le,C,X),gt===!0&&Me.endShadows(),(re&&J.hasRenderPass())===!1){const We=F.opaque,Ue=F.transmissive;if(z.setupLights(),X.isArrayCamera){const Ge=X.cameras;if(Ue.length>0)for(let Ke=0,rt=Ge.length;Ke<rt;Ke++){const pt=Ge[Ke];Ia(We,Ue,C,pt)}Sn&&H.render(C);for(let Ke=0,rt=Ge.length;Ke<rt;Ke++){const pt=Ge[Ke];nr(F,C,pt,pt.viewport)}}else Ue.length>0&&Ia(We,Ue,C,X),Sn&&H.render(C),nr(F,C,X)}ge!==null&&W===0&&(st.updateMultisampleRenderTarget(ge),st.updateRenderTargetMipmap(ge)),re&&J.end(j),C.isScene===!0&&C.onAfterRender(j,C,X),ze.resetDefaultState(),ae=-1,O=null,N.pop(),N.length>0?(z=N[N.length-1],st.setTextureUnits(z.state.textureUnits),gt===!0&&Me.setGlobalState(j.clippingPlanes,z.state.camera)):z=null,M.pop(),M.length>0?F=M[M.length-1]:F=null,te!==null&&te.renderEnd()};function tr(C,X,me,re){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)me=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)z.pushLight(C),C.castShadow&&z.pushShadow(C);else if(C.isSprite){const We=X.isArrayCamera?yt:je;if(!C.frustumCulled||C.intersectsFrustum(We)){re&&Lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(tt);const Ue=Ne.update(C),Ge=C.material;Ge.visible&&F.push(C,Ue,Ge,me,Lt.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){const We=X.isArrayCamera?yt:je;if(!C.frustumCulled||C.intersectsFrustum(We)){const Ue=Ne.update(C),Ge=C.material;if(re&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Lt.copy(C.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Lt.copy(Ue.boundingSphere.center)),Lt.applyMatrix4(C.matrixWorld).applyMatrix4(tt)),Array.isArray(Ge)){const Ke=Ue.groups;for(let rt=0,pt=Ke.length;rt<pt;rt++){const He=Ke[rt],Mt=Ge[He.materialIndex];Mt&&Mt.visible&&F.push(C,Ue,Mt,me,Lt.z,He,X)}}else Ge.visible&&F.push(C,Ue,Ge,me,Lt.z,null,X)}}}const Le=C.children;for(let We=0,Ue=Le.length;We<Ue;We++)tr(Le[We],X,me,re)}function nr(C,X,me,re){const{opaque:le,transmissive:Le,transparent:We}=C;z.setupLightsView(me),gt===!0&&Me.setGlobalState(j.clippingPlanes,me),re&&Fe.viewport(D.copy(re)),le.length>0&&ir(le,X,me),Le.length>0&&ir(Le,X,me),We.length>0&&ir(We,X,me),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Ia(C,X,me,re){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(z.state.transmissionRenderTarget[re.id]===void 0){const He=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");z.state.transmissionRenderTarget[re.id]=new la(1,1,{generateMipmaps:!0,type:He?ua:gi,minFilter:vs,samples:Math.max(4,kt.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}const Le=z.state.transmissionRenderTarget[re.id],We=re.viewport||D;Le.setSize(We.z*j.transmissionResolutionScale,We.w*j.transmissionResolutionScale);const Ue=j.getRenderTarget(),Ge=j.getActiveCubeFace(),Ke=j.getActiveMipmapLevel();j.setRenderTarget(Le),j.getClearColor(R),k=j.getClearAlpha(),k<1&&j.setClearColor(16777215,.5),j.clear(),Sn&&H.render(me);const rt=j.toneMapping;j.toneMapping=Ua;const pt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),z.setupLightsView(re),gt===!0&&Me.setGlobalState(j.clippingPlanes,re),ir(C,me,re),st.updateMultisampleRenderTarget(Le),st.updateRenderTargetMipmap(Le),zt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Mt=0,rn=X.length;Mt<rn;Mt++){const qt=X[Mt],{object:Ut,geometry:on,material:Qe,group:wn}=qt;if(Qe.side===Da&&Ut.layers.test(re.layers)){const Pt=Qe.side;Qe.side=ai,Qe.needsUpdate=!0,mo(Ut,me,re,on,Qe,wn),Qe.side=Pt,Qe.needsUpdate=!0,He=!0}}He===!0&&(st.updateMultisampleRenderTarget(Le),st.updateRenderTargetMipmap(Le))}j.setRenderTarget(Ue,Ge,Ke),j.setClearColor(R,k),pt!==void 0&&(re.viewport=pt),j.toneMapping=rt}function ir(C,X,me){const re=X.isScene===!0?X.overrideMaterial:null;for(let le=0,Le=C.length;le<Le;le++){const We=C[le],{object:Ue,geometry:Ge,group:Ke}=We;let rt=We.material;rt.allowOverride===!0&&re!==null&&(rt=re),Ue.layers.test(me.layers)&&mo(Ue,X,me,Ge,rt,Ke)}}function mo(C,X,me,re,le,Le){te!==null&&le.isNodeMaterial&&te.setObject(C,le),C.onBeforeRender(j,X,me,re,le,Le),C.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),le.onBeforeRender(j,X,me,re,C,Le),le.transparent===!0&&le.side===Da&&le.forceSinglePass===!1?(le.side=ai,le.needsUpdate=!0,j.renderBufferDirect(me,X,re,le,C,Le),le.side=Ks,le.needsUpdate=!0,j.renderBufferDirect(me,X,re,le,C,Le),le.side=Da):j.renderBufferDirect(me,X,re,le,C,Le),C.onAfterRender(j,X,me,re,le,Le)}function go(C){let X=0;for(const me of C)me.texture!==null&&X++;return X}function za(C,X,me){X.isScene!==!0&&(X=an);const re=nt.get(C),le=z.state.lights,Le=z.state.shadowsArray,We=le.state.version,Ue=Te.getParameters(C,le.state,Le,X,me,z.state.lightProbeGridArray),Ge=Te.getProgramCacheKey(Ue);let Ke=re.programs;re.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,re.fog=X.fog;const rt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;re.envMap=P.get(C.envMap||re.environment,rt),re.envMapRotation=re.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",Bt),Ke=new Map,re.programs=Ke,re.programVariants=new Map);let pt=Ke.get(Ge);if(pt!==void 0){if(re.currentProgram===pt&&re.lightsStateVersion===We)return xo(C,Ue),pt}else Ue.uniforms=Te.getUniforms(C),te!==null&&C.isNodeMaterial&&te.build(C,me,Ue),C.onBeforeCompile(Ue,j),pt=Te.acquireProgram(Ue,Ge),Ke.set(Ge,pt),re.uniforms=Ue.uniforms;const He=re.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(He.clippingPlanes=Me.uniform),xo(C,Ue),re.needsLights=Mn(C),re.lightsStateVersion=We,re.needsLights&&(He.ambientLightColor.value=le.state.ambient,He.lightProbe.value=le.state.probe,He.sunLights.value=le.state.sun,He.sunLightShadows.value=le.state.sunShadow,He.directionalLights.value=le.state.directional,He.directionalLightShadows.value=le.state.directionalShadow,He.spotLights.value=le.state.spot,He.spotLightShadows.value=le.state.spotShadow,He.rectAreaLights.value=le.state.rectArea,He.ltc_1.value=le.state.rectAreaLTC1,He.ltc_2.value=le.state.rectAreaLTC2,He.pointLights.value=le.state.point,He.pointLightShadows.value=le.state.pointShadow,He.hemisphereLights.value=le.state.hemi,He.sunShadowMatrix.value=le.state.sunShadowMatrix,He.sunShadowCascade.value=le.state.sunShadowCascade,He.directionalShadowMatrix.value=le.state.directionalShadowMatrix,He.spotLightMatrix.value=le.state.spotLightMatrix,He.spotLightMap.value=le.state.spotLightMap,He.pointShadowMatrix.value=le.state.pointShadowMatrix),re.numLightProbeGrids=go(z.state.lightProbeGridArray),re.currentProgram=pt,re.uniformsList=null,pt}function vo(C,X,me,re,le){const Le=nt.get(C),We=Le.currentProgram.id+","+re+","+le;let Ue=Le.programVariants.get(We);return Ue===void 0?(Ue=za(C,X,me),Le.programVariants.set(We,Ue)):(Le.currentProgram=Ue,Le.uniformsList=null,Le.outputColorSpace=re,Le.toneMapping=le),Ue}function ar(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=bu.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function xo(C,X){const me=nt.get(C);me.outputColorSpace=X.outputColorSpace,me.batching=X.batching,me.batchingColor=X.batchingColor,me.instancing=X.instancing,me.instancingColor=X.instancingColor,me.instancingMorph=X.instancingMorph,me.skinning=X.skinning,me.morphTargets=X.morphTargets,me.morphNormals=X.morphNormals,me.morphColors=X.morphColors,me.morphTargetsCount=X.morphTargetsCount,me.numClippingPlanes=X.numClippingPlanes,me.numIntersection=X.numClipIntersection,me.vertexAlphas=X.vertexAlphas,me.vertexTangents=X.vertexTangents,me.toneMapping=X.toneMapping}function Cl(C,X,me,re,le){X.isScene!==!0&&(X=an),st.resetTextureUnits();const Le=X.fog,We=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?X.environment:null,Ue=ge===null?j.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Ot.workingColorSpace,Ge=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Ke=P.get(re.envMap||We,Ge),rt=re.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pt=!!me.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),He=!!me.morphAttributes.position,Mt=!!me.morphAttributes.normal,rn=!!me.morphAttributes.color;let qt=Ua;re.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(qt=j.toneMapping);const Ut=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,on=Ut!==void 0?Ut.length:0,Qe=nt.get(re),wn=z.state.lights;if(gt===!0&&(dt===!0||C!==O)){const tn=C===O&&re.id===ae;Me.setState(re,C,tn)}let Pt=!1,da=!1;re.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==wn.state.version||le.isBatchedMesh&&Qe.batching===!1||!le.isBatchedMesh&&Qe.batching===!0||le.isBatchedMesh&&Qe.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Qe.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Qe.instancing===!1||!le.isInstancedMesh&&Qe.instancing===!0||le.isSkinnedMesh&&Qe.skinning===!1||!le.isSkinnedMesh&&Qe.skinning===!0||le.isInstancedMesh&&Qe.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Qe.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Qe.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Qe.instancingMorph===!1&&le.morphTexture!==null||Qe.envMap!==Ke||re.fog===!0&&Qe.fog!==Le||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Me.numPlanes||Qe.numIntersection!==Me.numIntersection)||Qe.vertexAlphas!==rt||Qe.vertexTangents!==pt||Qe.morphTargets!==He||Qe.morphNormals!==Mt||Qe.morphColors!==rn||Qe.morphTargetsCount!==on||Qe.numLightProbeGrids!==go(z.state.lightProbeGridArray)?Pt=!0:(Qe.outputColorSpace!==Ue||Qe.toneMapping!==qt)&&(da=!0):(Pt=!0,Qe.__version=re.version);let lt=Qe.currentProgram;(Pt===!0||da===!0)&&(lt=da===!0?vo(re,X,le,Ue,qt):za(re,X,le),te&&re.isNodeMaterial&&te.onUpdateProgram(re,lt,Qe));let bs=!1,ri=!1,vi=!1;const mt=lt.getUniforms(),Ht=Qe.uniforms;if(Fe.useProgram(lt.program)&&(bs=!0,ri=!0,vi=!0),re.id!==ae&&(ae=re.id,ri=!0),bs||O!==C){Fe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),mt.setValue(K,"projectionMatrix",C.projectionMatrix),mt.setValue(K,"viewMatrix",C.matrixWorldInverse);const fn=mt.map.cameraPosition;fn!==void 0&&fn.setValue(K,Xt.setFromMatrixPosition(C.matrixWorld)),kt.logarithmicDepthBuffer&&mt.setValue(K,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&mt.setValue(K,"isOrthographic",C.isOrthographicCamera===!0),O!==C&&(O=C,ri=!0,vi=!0)}if(Qe.needsLights&&(wn.state.sunShadowMap.length>0&&mt.setValue(K,"sunShadowMap",wn.state.sunShadowMap,st),wn.state.directionalShadowMap.length>0&&mt.setValue(K,"directionalShadowMap",wn.state.directionalShadowMap,st),wn.state.spotShadowMap.length>0&&mt.setValue(K,"spotShadowMap",wn.state.spotShadowMap,st),wn.state.pointShadowMap.length>0&&mt.setValue(K,"pointShadowMap",wn.state.pointShadowMap,st)),le.isSkinnedMesh){mt.setOptional(K,le,"bindMatrix"),mt.setOptional(K,le,"bindMatrixInverse");const tn=le.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),mt.setValue(K,"boneTexture",tn.boneTexture,st))}le.isBatchedMesh&&(mt.setOptional(K,le,"batchingTexture"),mt.setValue(K,"batchingTexture",le._matricesTexture,st),mt.setOptional(K,le,"batchingIdTexture"),mt.setValue(K,"batchingIdTexture",le._indirectTexture,st),mt.setOptional(K,le,"batchingColorTexture"),le._colorsTexture!==null&&mt.setValue(K,"batchingColorTexture",le._colorsTexture,st));const Qn=me.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&Se.update(le,me,lt),(ri||Qe.receiveShadow!==le.receiveShadow)&&(Qe.receiveShadow=le.receiveShadow,mt.setValue(K,"receiveShadow",le.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&X.environment!==null&&(Ht.envMapIntensity.value=X.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=I3()),ri){if(mt.setValue(K,"toneMappingExposure",j.toneMappingExposure),Qe.needsLights&&Oi(Ht,vi),Le&&re.fog===!0&&Oe.refreshFogUniforms(Ht,Le),Oe.refreshMaterialUniforms(Ht,re,pe,oe,z.state.transmissionRenderTarget[C.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){const tn=I;let fn=0;for(const xi of z.state.lightProbeGridArray)xi.texture!==null&&(tn.textures[fn]=xi.texture,tn.min[fn]=xi.boundingBox.min,tn.max[fn]=xi.boundingBox.max,tn.resolution[fn]=xi.resolution,fn++);for(const xi in tn)tn[xi].length=fn;Ht.probesSH.value=tn.textures,Ht.probesMin.value=tn.min,Ht.probesMax.value=tn.max,Ht.probesResolution.value=tn.resolution}bu.upload(K,ar(Qe),Ht,st)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(bu.upload(K,ar(Qe),Ht,st),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&mt.setValue(K,"center",le.center),mt.setValue(K,"modelViewMatrix",le.modelViewMatrix),mt.setValue(K,"normalMatrix",le.normalMatrix),mt.setValue(K,"modelMatrix",le.matrixWorld),re.uniformsGroups!==void 0){const tn=re.uniformsGroups;for(let fn=0,xi=tn.length;fn<xi;fn++){const Rl=tn[fn];et.update(Rl,lt),et.bind(Rl,lt)}}return lt}function Oi(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Mn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(C,X,me){const re=nt.get(C);re.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),nt.get(C.texture).__webglTexture=X,nt.get(C.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:me,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const me=nt.get(C);me.__webglFramebuffer=X,me.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,me=0){ge=C,Z=X,W=me;let re=null,le=!1,Le=!1;if(C){const Ue=nt.get(C);if(Ue.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer(K.FRAMEBUFFER,Ue.__webglFramebuffer),D.copy(C.viewport),ye.copy(C.scissor),Ce=C.scissorTest,Fe.viewport(D),Fe.scissor(ye),Fe.setScissorTest(Ce),ae=-1;return}else if(Ue.__webglFramebuffer===void 0)st.setupRenderTarget(C);else if(Ue.__hasExternalTextures)st.rebindTextures(C,nt.get(C.texture).__webglTexture,nt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const rt=C.depthTexture;if(Ue.__boundDepthTexture!==rt){if(rt!==null&&nt.has(rt)&&(C.width!==rt.image.width||C.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(C)}}const Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Le=!0);const Ke=nt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[X])?re=Ke[X][me]:re=Ke[X],le=!0):C.samples>0&&st.useMultisampledRTT(C)===!1?re=nt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?re=Ke[me]:re=Ke,D.copy(C.viewport),ye.copy(C.scissor),Ce=C.scissorTest}else D.copy(ue).multiplyScalar(pe).floor(),ye.copy(Ae).multiplyScalar(pe).floor(),Ce=$e;if(me!==0&&(re=he),Fe.bindFramebuffer(K.FRAMEBUFFER,re)&&Fe.drawBuffers(C,re),Fe.viewport(D),Fe.scissor(ye),Fe.setScissorTest(Ce),le){const Ue=nt.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ue.__webglTexture,me)}else if(Le){const Ue=X;for(let Ge=0;Ge<C.textures.length;Ge++){const Ke=nt.get(C.textures[Ge]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ge,Ke.__webglTexture,me,Ue)}}else if(C!==null&&me!==0){const Ue=nt.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ue.__webglTexture,me)}ae=-1};function Ln(C){const X=nt.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=kt.textureFormatReadable(C.format),X.__typeReadable=kt.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,me,re,le,Le,We,Ue=0){if(!(C&&C.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(Ge=Ge[We],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Fe.bindFramebuffer(K.FRAMEBUFFER,Ge);try{const Ke=C.textures[Ue],rt=Ke.format,pt=Ke.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ue);const He=Ln(Ke);if(He.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-re&&me>=0&&me<=C.height-le&&K.readPixels(X,me,re,le,De.convert(rt),De.convert(pt),Le)}finally{const Ke=ge!==null?nt.get(ge).__webglFramebuffer:null;Fe.bindFramebuffer(K.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,X,me,re,le,Le,We,Ue=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(Ge=Ge[We],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(X>=0&&X<=C.width-re&&me>=0&&me<=C.height-le){Fe.bindFramebuffer(K.FRAMEBUFFER,Ge);const Ke=C.textures[Ue],rt=Ke.format,pt=Ke.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ue);const He=Ln(Ke);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Mt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Mt),K.bufferData(K.PIXEL_PACK_BUFFER,Le.byteLength,K.STREAM_READ),K.readPixels(X,me,re,le,De.convert(rt),De.convert(pt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);const rn=ge!==null?nt.get(ge).__webglFramebuffer:null;Fe.bindFramebuffer(K.FRAMEBUFFER,rn);const qt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await eE(K,qt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Mt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Le),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Mt),K.deleteSync(qt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,me=0){const re=Math.pow(2,-me),le=Math.floor(C.image.width*re),Le=Math.floor(C.image.height*re),We=X!==null?X.x:0,Ue=X!==null?X.y:0;st.setTexture2D(C,0),K.copyTexSubImage2D(K.TEXTURE_2D,me,0,0,We,Ue,le,Le),Fe.unbindTexture()},this.copyTextureToTexture=function(C,X,me=null,re=null,le=0,Le=0){let We,Ue,Ge,Ke,rt,pt,He,Mt,rn;const qt=C.isCompressedTexture?C.mipmaps[Le]:C.image;if(me!==null)We=me.max.x-me.min.x,Ue=me.max.y-me.min.y,Ge=me.isBox3?me.max.z-me.min.z:1,Ke=me.min.x,rt=me.min.y,pt=me.isBox3?me.min.z:0;else{const mt=Math.pow(2,-le);We=Math.floor(qt.width*mt),Ue=Math.floor(qt.height*mt),C.isDataArrayTexture?Ge=qt.depth:C.isData3DTexture?Ge=Math.floor(qt.depth*mt):Ge=1,Ke=0,rt=0,pt=0}re!==null?(He=re.x,Mt=re.y,rn=re.z):(He=0,Mt=0,rn=0);const Ut=De.convert(X.format),on=De.convert(X.type);let Qe;X.isData3DTexture?(st.setTexture3D(X,0),Qe=K.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(st.setTexture2DArray(X,0),Qe=K.TEXTURE_2D_ARRAY):(st.setTexture2D(X,0),Qe=K.TEXTURE_2D),Fe.activeTexture(K.TEXTURE0),Fe.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,X.flipY),Fe.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Fe.pixelStorei(K.UNPACK_ALIGNMENT,X.unpackAlignment);const wn=Fe.getParameter(K.UNPACK_ROW_LENGTH),Pt=Fe.getParameter(K.UNPACK_IMAGE_HEIGHT),da=Fe.getParameter(K.UNPACK_SKIP_PIXELS),lt=Fe.getParameter(K.UNPACK_SKIP_ROWS),bs=Fe.getParameter(K.UNPACK_SKIP_IMAGES);Fe.pixelStorei(K.UNPACK_ROW_LENGTH,qt.width),Fe.pixelStorei(K.UNPACK_IMAGE_HEIGHT,qt.height),Fe.pixelStorei(K.UNPACK_SKIP_PIXELS,Ke),Fe.pixelStorei(K.UNPACK_SKIP_ROWS,rt),Fe.pixelStorei(K.UNPACK_SKIP_IMAGES,pt);const ri=C.isDataArrayTexture||C.isData3DTexture,vi=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const mt=nt.get(C),Ht=nt.get(X),Qn=nt.get(mt.__renderTarget),tn=nt.get(Ht.__renderTarget);Fe.bindFramebuffer(K.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Fe.bindFramebuffer(K.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let fn=0;fn<Ge;fn++)ri&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,nt.get(C).__webglTexture,le,pt+fn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,nt.get(X).__webglTexture,Le,rn+fn)),K.blitFramebuffer(Ke,rt,Ke+We,rt+Ue,He,Mt,He+We,Mt+Ue,K.DEPTH_BUFFER_BIT,K.NEAREST);Fe.bindFramebuffer(K.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(le!==0||C.isRenderTargetTexture||nt.has(C)){const mt=nt.get(C),Ht=nt.get(X);Fe.bindFramebuffer(K.READ_FRAMEBUFFER,V),Fe.bindFramebuffer(K.DRAW_FRAMEBUFFER,ne);for(let Qn=0;Qn<Ge;Qn++)ri?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,mt.__webglTexture,le,pt+Qn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,mt.__webglTexture,le),vi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ht.__webglTexture,Le,rn+Qn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ht.__webglTexture,Le),le!==0?K.blitFramebuffer(Ke,rt,Ke+We,rt+Ue,He,Mt,He+We,Mt+Ue,K.COLOR_BUFFER_BIT,K.NEAREST):vi?K.copyTexSubImage3D(Qe,Le,He,Mt,rn+Qn,Ke,rt,We,Ue):K.copyTexSubImage2D(Qe,Le,He,Mt,Ke,rt,We,Ue);Fe.bindFramebuffer(K.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else vi?C.isDataTexture||C.isData3DTexture?K.texSubImage3D(Qe,Le,He,Mt,rn,We,Ue,Ge,Ut,on,qt.data):X.isCompressedArrayTexture?K.compressedTexSubImage3D(Qe,Le,He,Mt,rn,We,Ue,Ge,Ut,qt.data):K.texSubImage3D(Qe,Le,He,Mt,rn,We,Ue,Ge,Ut,on,qt):C.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Le,He,Mt,We,Ue,Ut,on,qt.data):C.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Le,He,Mt,qt.width,qt.height,Ut,qt.data):K.texSubImage2D(K.TEXTURE_2D,Le,He,Mt,We,Ue,Ut,on,qt);Fe.pixelStorei(K.UNPACK_ROW_LENGTH,wn),Fe.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Pt),Fe.pixelStorei(K.UNPACK_SKIP_PIXELS,da),Fe.pixelStorei(K.UNPACK_SKIP_ROWS,lt),Fe.pixelStorei(K.UNPACK_SKIP_IMAGES,bs),Le===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&K.generateMipmap(Qe),Fe.unbindTexture()},this.initRenderTarget=function(C){nt.get(C).__webglFramebuffer===void 0&&st.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?st.setTextureCube(C,0):C.isData3DTexture?st.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?st.setTexture2DArray(C,0):st.setTexture2D(C,0),Fe.unbindTexture()},this.resetState=function(){Z=0,W=0,ge=null,Fe.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ot._getUnpackColorSpace()}}const F3=()=>{const o=St.useRef(null),[t,i]=St.useState(!1),[r,c]=St.useState(!0),[f,d]=St.useState("sunset");return St.useEffect(()=>{const h=o.current;if(!h)return;const m=h.clientWidth||640,p=h.clientHeight||420,_=new _E;_.background=new At(16513525);const x=new Di(40,m/p,.1,1e3);x.position.set(14,8,16),x.lookAt(0,1.5,0);const S=new z3({antialias:!0,alpha:!0});S.setSize(m,p),S.setPixelRatio(Math.min(window.devicePixelRatio,2)),S.shadowMap.enabled=!0,S.shadowMap.type=eS,h.appendChild(S.domElement);const E=new VE(16772306,1.2);_.add(E);const T=new GE(16768954,2.5);T.position.set(15,20,10),T.castShadow=!0,T.shadow.mapSize.width=1024,T.shadow.mapSize.height=1024,_.add(T);const L=new Xx(16754518,3,10);L.position.set(1,2,1),_.add(L);const y=new Xx(16760438,2.5,8);y.position.set(-2,1.2,0),_.add(y);const b=new Mu({color:15591649,roughness:.6,metalness:.1,wireframe:t}),U=new Mu({color:13015408,roughness:.5,metalness:.05,wireframe:t}),G=new Mu({color:2761761,roughness:.4,metalness:.2,wireframe:t}),I=new IE({color:16769732,transparent:!0,opacity:.45,roughness:.1,transmission:.7,thickness:.5,wireframe:t}),F=new ml,z=new Ni(12,.4,9),M=new Zn(z,G);M.position.y=-.2,M.receiveShadow=!0,F.add(M);const N=new Ni(8,2.4,5.5),J=new Zn(N,b);J.position.set(.5,1.2,0),J.castShadow=!0,J.receiveShadow=!0,F.add(J);const j=new Ni(4.2,2.2,.1),Y=new Zn(j,I);Y.position.set(.5,1.2,2.76),F.add(Y);const te=new Zp(2.8,2.8,2.6,32,1,!1,Math.PI*.4,Math.PI*1.1),he=new Zn(te,U);he.position.set(-2,3.6,.5),he.castShadow=!0,F.add(he);const V=new Ni(9.2,2.8,6.2),ne=new Zn(V,G);ne.position.set(.8,3.7,.2),ne.castShadow=!0,F.add(ne);const Z=new Ni(5.2,2.4,3.5),W=new Zn(Z,b);W.position.set(2.2,3.7,1.2),F.add(W);const ge=new Ni(4.8,.9,.05),ae=new Zn(ge,I);ae.position.set(2.4,3.2,3.2),F.add(ae);for(let ue=0;ue<18;ue++){const Ae=new Ni(.08,2.5,.08),$e=new Zn(Ae,U),je=Math.PI*.4+ue/18*Math.PI*1;$e.position.set(-2+Math.cos(je)*2.85,3.6,.5+Math.sin(je)*2.85),$e.rotation.y=-je,F.add($e)}_.add(F);let O=!1,D={x:0,y:0};const ye=ue=>{O=!0,D={x:ue.clientX,y:ue.clientY}},Ce=ue=>{if(!O)return;const Ae=ue.clientX-D.x,$e=ue.clientY-D.y;F.rotation.y+=Ae*.008,x.position.y=Math.max(2,Math.min(18,x.position.y-$e*.05)),x.lookAt(0,1.5,0),D={x:ue.clientX,y:ue.clientY}},R=()=>{O=!1},k=ue=>{ue.touches.length===1&&(O=!0,D={x:ue.touches[0].clientX,y:ue.touches[0].clientY})},fe=ue=>{if(!O||ue.touches.length!==1)return;const Ae=ue.touches[0].clientX-D.x,$e=ue.touches[0].clientY-D.y;F.rotation.y+=Ae*.008,x.position.y=Math.max(2,Math.min(18,x.position.y-$e*.05)),x.lookAt(0,1.5,0),D={x:ue.touches[0].clientX,y:ue.touches[0].clientY}},oe=S.domElement;oe.addEventListener("mousedown",ye),window.addEventListener("mousemove",Ce),window.addEventListener("mouseup",R),oe.addEventListener("touchstart",k),window.addEventListener("touchmove",fe),window.addEventListener("touchend",R);let pe;const we=()=>{pe=requestAnimationFrame(we),r&&!O&&(F.rotation.y+=.004),S.render(_,x)};we();const ke=()=>{if(!h)return;const ue=h.clientWidth,Ae=h.clientHeight;x.aspect=ue/Ae,x.updateProjectionMatrix(),S.setSize(ue,Ae)};return window.addEventListener("resize",ke),()=>{cancelAnimationFrame(pe),oe.removeEventListener("mousedown",ye),window.removeEventListener("mousemove",Ce),window.removeEventListener("mouseup",R),oe.removeEventListener("touchstart",k),window.removeEventListener("touchmove",fe),window.removeEventListener("touchend",R),window.removeEventListener("resize",ke),h.contains(oe)&&h.removeChild(oe),S.dispose()}},[t,r,f]),v.jsxs("div",{className:"relative w-full h-full min-h-[360px] sm:min-h-[440px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#F5F1EB] to-[#EBE4DC] flex items-center justify-center",children:[v.jsx("div",{ref:o,className:"w-full h-full cursor-grab active:cursor-grabbing"}),v.jsxs("div",{className:"absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none",children:[v.jsxs("div",{className:"px-3 py-1.5 rounded-full bg-black/60 text-white text-[11px] font-mono tracking-wider backdrop-blur-md border border-white/20 flex items-center gap-1.5 pointer-events-auto shadow-lg",children:[v.jsx(m1,{className:"w-3.5 h-3.5 text-[#C69970] animate-spin",style:{animationDuration:"8s"}}),v.jsx("span",{children:"KÉO CHUỘT / CHẠM ĐỂ XOAY 360°"})]}),v.jsxs("div",{className:"flex items-center gap-1.5 pointer-events-auto",children:[v.jsx("button",{onClick:()=>c(!r),className:`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${r?"bg-[#281912] text-white shadow-md":"bg-white/80 text-stone-700"}`,children:r?"Tự Xoay: BẬT":"Tự Xoay: TẮT"}),v.jsx("button",{onClick:()=>i(!t),className:`p-2 rounded-full transition-all ${t?"bg-[#C69970] text-white shadow-md":"bg-white/80 text-stone-700"}`,title:"Chuyển chế độ khung dây kiến trúc",children:v.jsx(Xh,{className:"w-3.5 h-3.5"})})]})]})]})},B3=({section:o})=>{const{data:t}=o,[i,r]=St.useState("render3d"),[c,f]=St.useState(null),[d,h]=St.useState(!1);return v.jsxs("section",{className:"relative min-h-screen pt-24 pb-16 flex flex-col justify-between overflow-hidden bg-[#D8D0C5]",children:[v.jsxs("div",{className:"absolute inset-0 z-0 pointer-events-none",children:[v.jsx("img",{src:"/nguyenhoanghaidang/demos/horizon/assets/landscape-bg.svg",alt:"Natural Landscape Background",className:"w-full h-full object-cover object-bottom"}),v.jsx("div",{className:"absolute inset-0 bg-gradient-to-b from-[#E2DDD5]/70 via-transparent to-[#281D14]/70"})]}),v.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-8 sm:pt-12",children:[v.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16",children:[v.jsxs("div",{className:"lg:col-span-5 flex flex-col items-start justify-center pr-0 lg:pr-4",children:[v.jsxs("h1",{className:"font-serif font-black text-[#281912] leading-[0.92] tracking-tighter text-6xl sm:text-7xl md:text-8xl lg:text-[92px] mb-6 drop-shadow-sm",children:["THE",v.jsx("br",{}),"PERFECT",v.jsx("br",{}),"HOME",v.jsx("span",{className:"text-2xl sm:text-4xl align-top font-sans font-bold ml-1",children:"®"})]}),v.jsx("p",{className:"text-sm sm:text-base font-serif italic text-[#3F2B20] tracking-wide mb-8",children:t.subTagline}),v.jsxs("a",{href:t.startLink,className:"px-9 py-3.5 rounded-full bg-[#241710] text-white text-xs sm:text-sm font-bold tracking-widest uppercase hover:bg-[#3E291C] hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center gap-2 group",children:[v.jsx("span",{children:t.startCta}),v.jsx(ro,{className:"w-4 h-4 transition-transform group-hover:translate-x-1"})]})]}),v.jsx("div",{className:"lg:col-span-7 relative",children:v.jsxs("div",{className:"bg-white rounded-[36px] sm:rounded-[44px] p-6 sm:p-10 shadow-[0_30px_70px_rgba(36,23,16,0.18)] border border-white/80 relative overflow-hidden backdrop-blur-sm",children:[v.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4 relative z-10",children:[v.jsxs("div",{children:[v.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-3",children:[v.jsxs("button",{onClick:()=>r("render3d"),className:`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${i==="render3d"?"bg-[#241710] text-white shadow-md":"border border-stone-300 text-stone-600 hover:border-stone-400 bg-stone-50/60"}`,children:[v.jsx(Tu,{className:"w-3.5 h-3.5"}),v.jsx("span",{children:"Ảnh Render 3D"})]}),v.jsxs("button",{onClick:()=>r("interactive3d"),className:`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${i==="interactive3d"?"bg-[#8A6352] text-white shadow-md ring-2 ring-[#8A6352]/30":"border border-stone-300 text-stone-600 hover:border-stone-400 bg-stone-50/60"}`,children:[v.jsx(n1,{className:"w-3.5 h-3.5 text-[#DEB896]"}),v.jsx("span",{children:"Mô Hình 3D Xoay 360°"})]})]}),v.jsx("h3",{className:"text-xl sm:text-2xl font-serif font-bold text-[#281912] tracking-tight",children:t.showcaseCard.heading}),v.jsx("p",{className:"text-xs sm:text-sm text-stone-500 font-sans mt-0.5",children:i==="interactive3d"?"Kéo chuột hoặc vuốt ngón tay để xoay quanh mô hình 3D đa chiều.":t.showcaseCard.subheading})]}),v.jsxs("div",{onClick:()=>h(!0),className:"bg-[#EFEAE4]/90 p-3 rounded-2xl border border-stone-200/80 shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all w-48 shrink-0 group",children:[v.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[v.jsx("span",{className:"text-[10px] font-mono font-bold tracking-wider uppercase text-stone-600",children:t.showcaseCard.roomTour.badge}),v.jsx("div",{className:"w-6 h-6 rounded-full bg-[#8A6352] text-white flex items-center justify-center shadow group-hover:scale-110 transition-transform",children:v.jsx(gx,{className:"w-3 h-3 fill-white ml-0.5"})})]}),v.jsx("div",{className:"rounded-xl overflow-hidden aspect-[16/10] bg-stone-800",children:v.jsx("img",{src:t.showcaseCard.roomTour.image,alt:"Roomtour Master Suite",className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"})})]})]}),v.jsx("div",{className:"relative aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden rounded-2xl flex items-center justify-center mt-2 bg-stone-100",children:i==="interactive3d"?v.jsx(F3,{}):v.jsxs("div",{className:"relative w-full h-full flex items-center justify-center",children:[v.jsx("img",{src:"/nguyenhoanghaidang/demos/horizon/assets/modern-house-3d.jpg",onError:m=>{m.target.src="/nguyenhoanghaidang/demos/horizon/assets/modern-curved-home.svg"},alt:"Modern Curved Architecture House 3D Render",className:"w-full h-full object-cover rounded-2xl shadow-inner transition-transform duration-700 hover:scale-[1.02]"}),t.showcaseCard.hotspots.map(m=>{const p=c===m.id;return v.jsxs("div",{style:{top:m.top,left:m.left},className:"absolute -translate-x-1/2 -translate-y-1/2 z-20",children:[v.jsxs("button",{onClick:()=>f(p?null:m.id),className:"relative w-8 h-8 rounded-full flex items-center justify-center focus:outline-none group/pin cursor-pointer","aria-label":m.title,children:[v.jsx("span",{className:"absolute inset-0 rounded-full bg-white/60 animate-ping"}),v.jsx("span",{className:"w-5 h-5 rounded-full bg-white/95 border-2 border-[#241710] shadow-xl flex items-center justify-center transition-transform group-hover/pin:scale-125",children:v.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#8A6352]"})})]}),p&&v.jsxs("div",{className:"absolute bottom-10 left-1/2 -translate-x-1/2 w-64 p-4 rounded-2xl bg-[#241710]/95 text-white shadow-2xl border border-white/20 backdrop-blur-md animate-fadeIn z-30",children:[v.jsxs("div",{className:"flex items-start justify-between gap-2 mb-1.5",children:[v.jsx("span",{className:"text-xs font-serif font-bold text-[#DEB896]",children:m.title}),v.jsx("button",{onClick:_=>{_.stopPropagation(),f(null)},className:"text-stone-400 hover:text-white p-0.5",children:v.jsx(xl,{className:"w-3.5 h-3.5"})})]}),v.jsx("p",{className:"text-[11px] text-stone-300 leading-relaxed font-sans",children:m.desc})]})]},m.id)})]})})]})})]}),v.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-4",children:[v.jsxs("div",{className:"md:col-span-5 bg-[#8A6352] rounded-[30px] p-6 sm:p-7 text-white shadow-xl flex items-center justify-between gap-4 group",children:[v.jsxs("div",{className:"space-y-1.5",children:[v.jsx("h4",{className:"text-lg sm:text-xl font-serif font-bold tracking-tight",children:t.materialsCard.title}),v.jsx("p",{className:"text-xs sm:text-sm text-stone-200 font-sans",children:t.materialsCard.subtitle}),v.jsxs("a",{href:t.materialsCard.link,className:"inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFDEC2] pt-2 hover:underline",children:[v.jsx("span",{children:"Xem thông số chi tiết"}),v.jsx(ro,{className:"w-3.5 h-3.5"})]})]}),v.jsx("div",{className:"w-28 sm:w-32 aspect-square shrink-0 transition-transform duration-500 group-hover:scale-110",children:v.jsx("img",{src:t.materialsCard.image,alt:"High-tech wall materials cutaway",className:"w-full h-full object-contain"})})]}),v.jsxs("div",{className:"md:col-span-3 flex flex-col items-center justify-center text-center py-4",children:[v.jsxs("div",{className:"flex -space-x-3 mb-2",children:[v.jsx("div",{className:"w-11 h-11 rounded-full border-2 border-white bg-stone-300 overflow-hidden shadow",children:v.jsx("img",{src:"/nguyenhoanghaidang/demos/horizon/assets/gallery-bedroom.svg",alt:"Customer Avatar",className:"w-full h-full object-cover"})}),v.jsx("div",{className:"w-11 h-11 rounded-full border-2 border-white bg-stone-400 overflow-hidden shadow",children:v.jsx("img",{src:"/nguyenhoanghaidang/demos/horizon/assets/gallery-penthouse.svg",alt:"Customer Avatar",className:"w-full h-full object-cover"})})]}),v.jsx("div",{className:"text-3xl sm:text-4xl font-serif italic font-bold text-white tracking-tight drop-shadow-sm",children:t.socialProof.count}),v.jsx("div",{className:"text-xs font-sans text-stone-200 uppercase tracking-widest mt-0.5",children:t.socialProof.label})]}),v.jsxs("div",{className:"md:col-span-4 text-left md:text-right space-y-2",children:[v.jsx("h3",{className:"text-lg sm:text-xl font-sans font-extrabold uppercase text-white tracking-tight leading-snug drop-shadow-md",children:t.statement.headline}),v.jsx("div",{children:v.jsx("a",{href:t.statement.linkHref,className:"inline-block text-xs font-bold uppercase tracking-widest text-[#FFDEC2] underline underline-offset-4 hover:text-white transition-colors",children:t.statement.linkText})})]})]})]}),d&&v.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn",onClick:()=>h(!1),children:v.jsxs("div",{className:"relative max-w-4xl w-full bg-[#1C1511] rounded-3xl overflow-hidden border border-[#8A6352]/40 shadow-2xl p-6 sm:p-8",onClick:m=>m.stopPropagation(),children:[v.jsxs("div",{className:"flex items-center justify-between pb-4 mb-4 border-b border-white/10",children:[v.jsxs("div",{className:"flex items-center gap-2",children:[v.jsx(Tu,{className:"w-4 h-4 text-[#DEB896]"}),v.jsx("h3",{className:"text-lg font-serif font-bold text-white",children:"3D ROOMTOUR: MASTER PENTHOUSE SUITE"})]}),v.jsx("button",{onClick:()=>h(!1),className:"w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center",children:v.jsx(xl,{className:"w-4 h-4"})})]}),v.jsxs("div",{className:"aspect-[16/9] w-full rounded-2xl overflow-hidden bg-black relative flex items-center justify-center",children:[v.jsx("img",{src:"/nguyenhoanghaidang/demos/horizon/assets/gallery-penthouse.svg",alt:"Roomtour View",className:"w-full h-full object-cover"}),v.jsxs("div",{className:"absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-6",children:[v.jsx("div",{className:"w-16 h-16 rounded-full bg-[#8A6352] text-white flex items-center justify-center shadow-2xl mb-4 animate-bounce",children:v.jsx(gx,{className:"w-7 h-7 fill-white ml-1"})}),v.jsx("h4",{className:"text-xl font-serif font-bold text-white mb-2",children:"Trải Nghiệm Không Gian 360° Trực Tuyến"}),v.jsx("p",{className:"text-xs text-stone-200 max-w-md",children:"Đăng ký tham quan thực tế tại Sales Gallery tầng 38 để chiêm ngưỡng trọn vẹn vẻ đẹp ánh sáng và nội thất Châu Âu."}),v.jsx("a",{href:"#lead-form",onClick:()=>h(!1),className:"mt-6 px-6 py-3 rounded-full bg-[#DEB896] text-[#241710] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-lg",children:"Đăng Ký Tham Quan Nhà Mẫu"})]})]})]})})]})},H3=[{number:"01",category:"KIẾN TRÚC ĐÓN TIẾP",title:"Sảnh Đón Atrium Hoàng Gia",subtitle:"Đại sảnh thông tầng 12m ốp đá Travertine tự nhiên nhập khẩu trực tiếp từ Ý, thác nước tràn nghệ thuật và ánh sáng chào đón.",image:"/nguyenhoanghaidang/demos/horizon/assets/gallery-penthouse.jpg",highlights:["Trần thông tầng cao 12 mét","Đá Travertine nguyên khối từ Ý","Hệ thống an ninh FaceID đa lớp"]},{number:"02",category:"KHÔNG GIAN NGHỈ DƯỠNG",title:"Căn Hộ Sanctuary Kính Tràn Viền",subtitle:"Thiết kế công thái học (ergonomics) với hệ kính Low-E 3 lớp chạm sàn, ban công đón trọn luồng gió mát từ dòng sông di sản.",image:"/nguyenhoanghaidang/demos/horizon/assets/suite-penthouse-real.jpg",highlights:["Kính Low-E cản 99% tia UV","Ban công rộng 2.4m view panorama","Nội thất nhập khẩu Châu Âu"]},{number:"03",category:"SỨC KHỎE & THỂ CHẤT",title:"Hồ Bơi Vô Cực Nước Nóng Chân Mây",subtitle:"Nằm tại tầng cao nhất của tòa tháp, ứng dụng công nghệ điện phân muối khoáng tự nhiên, nhiệt độ nước duy trì 30°C bốn mùa.",image:"/nguyenhoanghaidang/demos/horizon/assets/gallery-pool.jpg",highlights:["Điện phân muối khoáng không clo","Nhiệt độ bốn mùa 30°C","Quầy bar chìm ngắm hoàng hôn"]},{number:"04",category:"ĐẶC QUYỀN THƯỢNG LƯU",title:"Bến Du Thuyền Tư Gia The Horizon",subtitle:"Cầu cảng tư gia dài 150m ven sông phục vụ neo đậu du thuyền của cư dân, tích hợp dịch vụ cano đường thủy đưa đón VIP.",image:"/nguyenhoanghaidang/demos/horizon/assets/gallery-marina.jpg",highlights:["Cầu cảng riêng dài 150m","Dịch vụ cano đưa đón Quận 1","Ẩm thực fine-dining trên sông"]},{number:"05",category:"DỊCH VỤ ĐẶC QUYỀN 5 SAO",title:"Quản Gia Riêng & Vận Hành Savills 24/7",subtitle:"Chuẩn mực phục vụ tận tâm từ thương hiệu quản lý bất động sản cao cấp Savills (Anh Quốc), chăm sóc từng nhu cầu sinh hoạt nhỏ nhất.",image:"/nguyenhoanghaidang/demos/horizon/assets/gallery-lounge.jpg",highlights:["Đội ngũ quản gia đạt chuẩn Anh Quốc","Hỗ trợ đặt xe sang & vé sự kiện VIP","Chăm sóc căn hộ khi chủ nhân vắng nhà"]}],G3=()=>{const o=St.useRef(null),[t,i]=St.useState(0),[r,c]=St.useState(!1),[f,d]=St.useState(!0),h=()=>{const p=o.current;if(!p)return;const _=p.scrollWidth-p.clientWidth,x=p.scrollLeft;c(x>10),d(x<_-10),_>0&&i(Math.min(100,Math.max(0,x/_*100)))};St.useEffect(()=>{const p=o.current;if(p)return p.addEventListener("scroll",h),h(),()=>p.removeEventListener("scroll",h)},[]);const m=p=>{o.current&&o.current.scrollBy({left:p,behavior:"smooth"})};return v.jsxs("section",{id:"services",className:"py-24 bg-[#F2EDE4] relative overflow-hidden",children:[v.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10",children:v.jsxs("div",{className:"flex flex-col md:flex-row md:items-end justify-between gap-6",children:[v.jsxs("div",{children:[v.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 border text-[#8A6352] border-[#8A6352]/30 bg-[#8A6352]/10",children:[v.jsx(R_,{className:"w-3.5 h-3.5"}),v.jsx("span",{children:"HÀNH TRÌNH TRẢI NGHIỆM ĐỘC BẢN"})]}),v.jsx("h2",{className:"text-3xl sm:text-5xl font-serif font-bold text-[#281912] tracking-tight",children:"Tuyệt Tác Kiến Trúc & Dịch Vụ"}),v.jsx("p",{className:"text-sm sm:text-base text-stone-600 font-sans mt-2 max-w-xl",children:"Cuộn ngang để khám phá chuỗi giá trị và tiện ích tiêu chuẩn 5 sao được kiến tạo riêng cho quý chủ nhân."})]}),v.jsxs("div",{className:"flex items-center gap-4 shrink-0",children:[v.jsx("div",{className:"w-32 sm:w-44 h-2 bg-stone-300 rounded-full overflow-hidden",children:v.jsx("div",{className:"h-full bg-[#281912] rounded-full transition-all duration-150",style:{width:`${Math.max(15,t)}%`}})}),v.jsx("button",{onClick:()=>m(-460),disabled:!r,className:`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${r?"border-[#281912] text-[#281912] hover:bg-[#281912] hover:text-white active:scale-95 shadow-md":"border-stone-300 text-stone-400 cursor-not-allowed opacity-50"}`,"aria-label":"Cuộn sang trái",children:v.jsx($b,{className:"w-5 h-5"})}),v.jsx("button",{onClick:()=>m(460),disabled:!f,className:`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${f?"border-[#281912] text-[#281912] hover:bg-[#281912] hover:text-white active:scale-95 shadow-md":"border-stone-300 text-stone-400 cursor-not-allowed opacity-50"}`,"aria-label":"Cuộn sang phải",children:v.jsx(ro,{className:"w-5 h-5"})})]})]})}),v.jsxs("div",{ref:o,className:"flex gap-6 overflow-x-auto pb-8 pt-2 px-4 sm:px-8 max-w-full no-scrollbar scroll-smooth snap-x snap-mandatory",style:{scrollbarWidth:"none",msOverflowStyle:"none"},children:[v.jsx("div",{className:"w-2 sm:w-8 shrink-0"}),H3.map((p,_)=>v.jsxs("div",{className:"w-[320px] sm:w-[420px] md:w-[460px] shrink-0 snap-center rounded-[32px] overflow-hidden bg-white border border-stone-300/80 shadow-[0_15px_40px_rgba(40,25,18,0.08)] flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300",children:[v.jsxs("div",{className:"relative aspect-[16/11] w-full overflow-hidden bg-stone-900",children:[v.jsx("img",{src:p.image,alt:p.title,className:"w-full h-full object-cover transition-transform duration-700 group-hover:scale-108",loading:"lazy"}),v.jsx("div",{className:"absolute top-4 left-4 z-10",children:v.jsx("span",{className:"px-3.5 py-1.5 rounded-full bg-black/70 text-white font-serif font-bold text-xs tracking-wider backdrop-blur-md border border-white/20",children:p.number})}),v.jsx("div",{className:"absolute top-4 right-4 z-10",children:v.jsx("span",{className:"px-3 py-1 rounded-full bg-[#8A6352] text-white font-sans font-bold text-[10px] tracking-wider uppercase shadow-md",children:p.category})})]}),v.jsxs("div",{className:"p-6 sm:p-8 flex flex-col justify-between flex-grow",children:[v.jsxs("div",{children:[v.jsx("h3",{className:"text-xl sm:text-2xl font-serif font-bold text-[#281912] mb-2.5 group-hover:text-[#8A6352] transition-colors",children:p.title}),v.jsx("p",{className:"text-xs sm:text-sm text-stone-600 leading-relaxed font-sans mb-6",children:p.subtitle}),v.jsx("ul",{className:"space-y-2 pt-2 border-t border-stone-100",children:p.highlights.map((x,S)=>v.jsxs("li",{className:"flex items-center gap-2 text-xs text-stone-700 font-medium",children:[v.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#8A6352]"}),v.jsx("span",{children:x})]},S))})]}),v.jsxs("div",{className:"pt-6 mt-6 border-t border-stone-100 flex items-center justify-between",children:[v.jsxs("a",{href:"#lead-form",className:"inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#281912] group/link hover:text-[#8A6352] transition-colors",children:[v.jsx("span",{children:"Khám Phá Chi Tiết"}),v.jsx(ro,{className:"w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1"})]}),v.jsxs("span",{className:"text-xs font-mono text-stone-400",children:["STEP ",p.number,"/05"]})]})]})]},_)),v.jsx("div",{className:"w-4 sm:w-12 shrink-0"})]})]})},V3=({section:o})=>{const{data:t}=o,i=r=>{switch(r){case"shield-check":return v.jsx(vx,{className:"w-6 h-6 text-[#8A6352]"});case"sparkles":case"award":return v.jsx(t1,{className:"w-6 h-6 text-[#8A6352]"});case"leaf":return v.jsx(c1,{className:"w-6 h-6 text-emerald-600"});default:return v.jsx(vx,{className:"w-6 h-6 text-[#8A6352]"})}};return v.jsx("section",{id:"overview",className:"py-24 relative overflow-hidden bg-[#FAF7F2]",children:v.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[v.jsxs("div",{className:"text-center max-w-3xl mx-auto mb-16",children:[v.jsx("div",{className:"inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 border text-[#8A6352] border-[#8A6352]/30 bg-[#8A6352]/10",children:t.badge}),v.jsx("h2",{className:"text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-6 text-[#281912]",children:t.heading}),v.jsx("p",{className:"text-base sm:text-lg leading-relaxed text-[#5E4D43]",children:t.description})]}),v.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-8",children:t.highlights.map((r,c)=>v.jsxs("div",{className:"p-8 rounded-3xl border border-stone-200/80 bg-white transition-all duration-300 hover:-translate-y-2 group shadow-sm hover:shadow-xl",children:[v.jsx("div",{className:"w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-[#8A6352]/10 border border-[#8A6352]/20 transition-transform duration-300 group-hover:scale-110",children:i(r.icon)}),v.jsx("h3",{className:"text-xl font-serif font-bold mb-3 text-[#281912]",children:r.title}),v.jsx("p",{className:"text-sm leading-relaxed text-[#6E5A4F]",children:r.desc})]},c))})]})})},k3=({section:o,isDark:t})=>{const{data:i}=o,[r,c]=St.useState("all"),[f,d]=St.useState(null),h=r==="all"?i.items:i.items.filter(m=>m.category===r);return v.jsxs("section",{id:"showcase",className:"py-24 relative overflow-hidden",children:[v.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[v.jsxs("div",{className:"text-center max-w-3xl mx-auto mb-12",children:[v.jsx("div",{className:"inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 border text-[#C5A059] border-[#C5A059]/30 bg-[#C5A059]/10",children:i.badge}),v.jsx("h2",{className:`text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4 ${t?"text-white":"text-[#221815]"}`,children:i.heading}),v.jsx("p",{className:`text-base sm:text-lg leading-relaxed ${t?"text-gray-300":"text-[#5E4D43]"}`,children:i.subheadline})]}),v.jsx("div",{className:"flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12",children:i.categories.map(m=>{const p=r===m.id;return v.jsx("button",{onClick:()=>c(m.id),className:`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 ${p?"bg-[#C5A059] text-[#120E0A] shadow-md shadow-[#C5A059]/30 font-bold":t?"bg-[#121824] text-gray-300 border border-white/10 hover:border-[#C5A059]/40 hover:text-white":"bg-[#F4F0E6] text-[#4A3B32] border border-[#C5A059]/20 hover:border-[#C5A059]/50 hover:bg-[#EAE4D7]"}`,children:m.label},m.id)})}),v.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8",children:h.map(m=>v.jsxs("div",{onClick:()=>d(m),className:`group relative rounded-3xl overflow-hidden cursor-pointer border transition-all duration-500 hover:-translate-y-1.5 shadow-lg ${t?"bg-[#121824] border-white/10 hover:border-[#C5A059]/60":"bg-[#F4F0E6] border-[#C5A059]/20 hover:border-[#C5A059]/60"}`,children:[v.jsxs("div",{className:"aspect-[4/3] w-full overflow-hidden bg-stone-900 relative",children:[v.jsx("img",{src:m.image,alt:m.title,className:"w-full h-full object-cover transition-transform duration-700 group-hover:scale-108",loading:"lazy"}),v.jsx("div",{className:"absolute top-4 left-4 z-10",children:v.jsx("span",{className:"px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-black/60 text-[#E5C77A] backdrop-blur-md border border-[#C5A059]/40",children:m.tag})}),v.jsx("div",{className:"absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]",children:v.jsx("div",{className:"w-12 h-12 rounded-full bg-[#C5A059] text-[#120E0A] flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-xl",children:v.jsx(Tu,{className:"w-6 h-6"})})})]}),v.jsxs("div",{className:"p-6",children:[v.jsx("h3",{className:`text-lg font-serif font-bold mb-2 group-hover:text-[#C5A059] transition-colors ${t?"text-white":"text-[#221815]"}`,children:m.title}),v.jsx("p",{className:`text-xs sm:text-sm line-clamp-2 leading-relaxed ${t?"text-gray-400":"text-[#6E5A4F]"}`,children:m.caption})]})]},m.id))})]}),f&&v.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn",onClick:()=>d(null),children:v.jsxs("div",{className:"relative max-w-5xl w-full bg-[#121824] rounded-3xl overflow-hidden border border-[#C5A059]/40 shadow-2xl",onClick:m=>m.stopPropagation(),children:[v.jsx("button",{onClick:()=>d(null),className:"absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 text-white hover:text-[#C5A059] flex items-center justify-center border border-white/20 transition-transform hover:scale-110 active:scale-95","aria-label":"Đóng ảnh",children:v.jsx(xl,{className:"w-5 h-5"})}),v.jsx("div",{className:"aspect-[16/10] w-full bg-black",children:v.jsx("img",{src:f.image,alt:f.title,className:"w-full h-full object-contain"})}),v.jsxs("div",{className:"p-6 sm:p-8 bg-[#0E141E] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",children:[v.jsxs("div",{children:[v.jsx("span",{className:"text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-1 block",children:f.tag}),v.jsx("h3",{className:"text-xl sm:text-2xl font-serif font-bold text-white mb-1",children:f.title}),v.jsx("p",{className:"text-sm text-gray-300 max-w-2xl",children:f.caption})]}),v.jsx("a",{href:"#lead-form",onClick:()=>d(null),className:"px-6 py-3 rounded-full bg-gradient-to-r from-[#E5C77A] to-[#C5A059] text-[#120E0A] font-bold text-xs tracking-wider uppercase shrink-0 shadow-lg hover:scale-105 active:scale-95 transition-all",children:"Đăng Ký Tham Quan"})]})]})})]})},j3=({section:o,isDark:t,onSelectUnit:i})=>{const{data:r}=o,[c,f]=St.useState(2),[d,h]=St.useState("real3d"),[m,p]=St.useState(!1),_=r.units[c],x=d==="real3d"?_.image:_.cadImage||_.image,S=()=>{const T=document.createElement("a");T.href=x,T.download=`Mat-Bang-${_.name.replace(/\s+/g,"-")}-Grand-Horizon.jpg`,document.body.appendChild(T),T.click(),document.body.removeChild(T),p(!0),setTimeout(()=>p(!1),3e3)},E=()=>{i&&i(_.name);const T=document.getElementById("lead-form");T&&T.scrollIntoView({behavior:"smooth"})};return v.jsx("section",{id:"floorplans",className:"py-24 relative overflow-hidden bg-[#FAF7F2]",children:v.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[v.jsxs("div",{className:"text-center max-w-3xl mx-auto mb-14",children:[v.jsx("div",{className:"inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 border text-[#8A6352] border-[#8A6352]/30 bg-[#8A6352]/10",children:r.badge}),v.jsx("h2",{className:"text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4 text-[#281912]",children:r.heading}),v.jsx("p",{className:"text-base sm:text-lg leading-relaxed text-[#5E4D43]",children:r.subheadline})]}),v.jsx("div",{className:"flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12",children:r.units.map((T,L)=>{const y=c===L;return v.jsxs("button",{onClick:()=>f(L),className:`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 active:scale-95 flex items-center gap-2.5 ${y?"bg-[#281912] text-white shadow-xl shadow-black/15 scale-105":"bg-[#F2ECE4] text-[#4A3B32] border border-stone-300 hover:border-stone-400 hover:bg-[#EAE2D8]"}`,children:[v.jsx(Xh,{className:"w-4 h-4 opacity-75"}),v.jsx("span",{children:T.name}),v.jsx("span",{className:`text-[10px] font-mono px-2 py-0.5 rounded-full ${y?"bg-white/20 text-white":"bg-black/10 text-stone-600"}`,children:T.grossArea})]},T.id)})}),v.jsx("div",{className:"rounded-3xl border border-stone-300/80 overflow-hidden shadow-2xl bg-white transition-all duration-300",children:v.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-stone-200",children:[v.jsxs("div",{className:"lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-[#1A1614] text-white",children:[v.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-6",children:[v.jsxs("div",{className:"flex items-center gap-2 bg-black/40 p-1 rounded-xl border border-white/10",children:[v.jsxs("button",{onClick:()=>h("real3d"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${d==="real3d"?"bg-[#8A6352] text-white shadow-md":"text-stone-400 hover:text-white"}`,children:[v.jsx(Tu,{className:"w-3.5 h-3.5"}),v.jsx("span",{children:"Mặt Bằng 3D Thực Tế"})]}),v.jsxs("button",{onClick:()=>h("cad"),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${d==="cad"?"bg-[#8A6352] text-white shadow-md":"text-stone-400 hover:text-white"}`,children:[v.jsx(Xh,{className:"w-3.5 h-3.5"}),v.jsx("span",{children:"Bản Vẽ Kỹ Thuật CAD"})]})]}),v.jsx("span",{className:"text-xs font-mono text-stone-400",children:_.floors})]}),v.jsxs("div",{className:"relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center group",children:[v.jsx("img",{src:x,alt:`Mặt bằng 3D ${_.name}`,className:"w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"}),v.jsxs("div",{className:"absolute bottom-4 right-4 bg-black/75 px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-2 backdrop-blur-md",children:[v.jsx(R_,{className:"w-3.5 h-3.5 text-[#DEB896]"}),v.jsx("span",{className:"text-[10px] font-mono text-white",children:"ĐÔNG NAM (Gió Tự Nhiên)"})]})]}),v.jsxs("div",{className:"mt-6 flex flex-wrap items-center justify-between gap-3",children:[v.jsxs("button",{onClick:S,className:`px-4 py-2.5 rounded-xl border text-xs font-bold tracking-wider flex items-center gap-2 transition-all active:scale-95 ${m?"border-emerald-500 bg-emerald-500/20 text-emerald-400":"border-white/20 text-[#DEB896] hover:bg-white/10"}`,children:[m?v.jsx(jh,{className:"w-3.5 h-3.5 text-emerald-400"}):v.jsx(D_,{className:"w-3.5 h-3.5"}),v.jsx("span",{children:m?"ĐÃ TẢI XUỐNG HÌNH ẢNH":"TẢI MẶT BẰNG 3D (ĐỘ NÉT CAO)"})]}),v.jsx("div",{className:"text-xs text-stone-400 font-mono",children:"Độ chính xác hoàn thiện: Sai số < 0.02%"})]})]}),v.jsxs("div",{className:"lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-[#F8F5EE]",children:[v.jsxs("div",{children:[v.jsx("span",{className:"text-xs font-bold tracking-widest text-[#8A6352] uppercase block mb-2",children:_.typeLabel}),v.jsx("h3",{className:"text-2xl sm:text-3xl font-serif font-bold mb-3 text-[#281912]",children:_.name}),v.jsx("p",{className:"text-xs sm:text-sm leading-relaxed mb-6 text-[#5E4D43]",children:_.description}),v.jsxs("div",{className:"grid grid-cols-2 gap-4 p-4 rounded-2xl mb-6 bg-white border border-stone-200 shadow-sm",children:[v.jsxs("div",{children:[v.jsx("div",{className:"text-[11px] text-stone-500 uppercase tracking-wider font-semibold",children:"Diện Tích Tim Tường"}),v.jsx("div",{className:"text-lg font-serif font-bold text-[#281912]",children:_.grossArea})]}),v.jsxs("div",{children:[v.jsx("div",{className:"text-[11px] text-stone-500 uppercase tracking-wider font-semibold",children:"Diện Tích Thông Thủy"}),v.jsx("div",{className:"text-lg font-serif font-bold text-[#8A6352]",children:_.netArea})]}),v.jsxs("div",{children:[v.jsx("div",{className:"text-[11px] text-stone-500 uppercase tracking-wider font-semibold",children:"Phòng Ngủ"}),v.jsx("div",{className:"text-sm font-semibold text-[#281912]",children:_.bedrooms})]}),v.jsxs("div",{children:[v.jsx("div",{className:"text-[11px] text-stone-500 uppercase tracking-wider font-semibold",children:"Phòng Tắm / WC"}),v.jsx("div",{className:"text-sm font-semibold text-[#281912]",children:_.bathrooms})]})]}),v.jsxs("div",{className:"mb-6",children:[v.jsx("div",{className:"text-xs font-bold uppercase tracking-wider mb-3 text-[#281912]",children:"Tiêu Chuẩn Bàn Giao Hoàn Thiện:"}),v.jsx("ul",{className:"space-y-2.5",children:_.features.map((T,L)=>v.jsxs("li",{className:"flex items-start gap-2.5 text-xs sm:text-sm",children:[v.jsx(jh,{className:"w-4 h-4 text-[#8A6352] shrink-0 mt-0.5"}),v.jsx("span",{className:"text-[#5E4D43]",children:T})]},L))})]})]}),v.jsxs("div",{className:"pt-6 border-t border-stone-200",children:[v.jsxs("div",{className:"flex items-baseline justify-between mb-4",children:[v.jsx("span",{className:"text-xs text-stone-500 uppercase font-semibold",children:"Mức Giá Mở Bán:"}),v.jsx("span",{className:"text-xl sm:text-2xl font-serif font-bold text-[#8A6352]",children:_.priceFrom})]}),v.jsxs("button",{onClick:E,className:"w-full py-4 rounded-2xl bg-[#281912] text-white font-bold text-sm tracking-wider uppercase shadow-xl hover:bg-[#3E291C] hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2",children:[v.jsx(ro,{className:"w-4 h-4 text-[#DEB896]"}),v.jsx("span",{children:"Ưu Tiên Chọn Căn & Nhận Chiết Khấu"})]})]})]})]})})]})})},X3=({section:o})=>{const{data:t}=o,i=r=>{switch(r){case"waves":return v.jsx(x1,{className:"w-6 h-6 text-[#0284C7]"});case"anchor":return v.jsx(Jb,{className:"w-6 h-6 text-[#8A6352]"});case"sparkles":case"flame":return v.jsx(l1,{className:"w-6 h-6 text-[#D97706]"});case"coffee":return v.jsx(r1,{className:"w-6 h-6 text-[#92400E]"});case"dumbbell":return v.jsx(o1,{className:"w-6 h-6 text-[#475569]"});case"shield":return v.jsx(qh,{className:"w-6 h-6 text-[#059669]"});default:return v.jsx(qh,{className:"w-6 h-6 text-[#8A6352]"})}};return v.jsx("section",{id:"amenities",className:"py-24 relative overflow-hidden bg-[#FAF7F2]",children:v.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[v.jsxs("div",{className:"text-center max-w-3xl mx-auto mb-16",children:[v.jsx("div",{className:"inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 border text-[#8A6352] border-[#8A6352]/30 bg-[#8A6352]/10",children:t.badge}),v.jsx("h2",{className:"text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4 text-[#281912]",children:t.heading}),v.jsx("p",{className:"text-base sm:text-lg leading-relaxed text-[#5E4D43]",children:t.subheadline})]}),v.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8",children:t.items.map((r,c)=>v.jsxs("div",{className:"p-8 rounded-3xl border border-stone-200/80 bg-white transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden shadow-sm hover:shadow-xl",children:[v.jsxs("div",{className:"flex items-center justify-between mb-6",children:[v.jsx("div",{className:"w-14 h-14 rounded-2xl flex items-center justify-center bg-stone-100 border border-stone-200 transition-transform duration-300 group-hover:scale-110",children:i(r.icon)}),v.jsx("span",{className:"text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[#8A6352]/10 text-[#8A6352] border border-[#8A6352]/20",children:r.tag})]}),v.jsx("h3",{className:"text-xl font-serif font-bold mb-3 text-[#281912] group-hover:text-[#8A6352] transition-colors",children:r.title}),v.jsx("p",{className:"text-sm leading-relaxed text-[#6E5A4F]",children:r.desc})]},c))})]})})},q3=({section:o,isDark:t})=>{const{data:i}=o;return v.jsx("section",{id:"location",className:"py-24 relative overflow-hidden",children:v.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[v.jsxs("div",{className:"text-center max-w-3xl mx-auto mb-16",children:[v.jsx("div",{className:"inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 border text-[#C5A059] border-[#C5A059]/30 bg-[#C5A059]/10",children:i.badge}),v.jsx("h2",{className:`text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4 ${t?"text-white":"text-[#221815]"}`,children:i.heading}),v.jsx("p",{className:`text-base sm:text-lg leading-relaxed ${t?"text-gray-300":"text-[#5E4D43]"}`,children:i.subheadline})]}),v.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",children:[v.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[v.jsx("div",{className:`p-6 rounded-3xl border mb-6 ${t?"bg-[#121824] border-white/10":"bg-[#F4F0E6] border-[#C5A059]/30"}`,children:v.jsxs("div",{className:"flex items-start gap-3",children:[v.jsx(B_,{className:"w-5 h-5 text-[#C5A059] shrink-0 mt-0.5"}),v.jsxs("div",{children:[v.jsx("div",{className:"text-xs uppercase tracking-wider text-gray-500 font-bold mb-1",children:"ĐỊA CHỈ DỰ ÁN"}),v.jsx("div",{className:`text-sm sm:text-base font-semibold ${t?"text-white":"text-[#221815]"}`,children:i.address})]})]})}),v.jsx("div",{className:"space-y-3",children:i.connectivity.map((r,c)=>v.jsxs("div",{className:`p-4 rounded-2xl border transition-all duration-200 hover:translate-x-2 flex items-center justify-between ${t?"bg-[#101622] border-white/10 hover:border-[#C5A059]/50":"bg-[#FBF9F5] border-[#C5A059]/20 hover:border-[#C5A059]/60 shadow-sm"}`,children:[v.jsxs("div",{className:"flex items-center gap-3",children:[v.jsx("div",{className:"w-9 h-9 rounded-xl bg-[#C5A059]/15 flex items-center justify-center text-[#C5A059] shrink-0",children:v.jsx(zp,{className:"w-4 h-4"})}),v.jsxs("div",{children:[v.jsx("div",{className:`text-sm font-bold ${t?"text-white":"text-[#221815]"}`,children:r.destination}),v.jsx("div",{className:`text-xs ${t?"text-gray-400":"text-[#7D6B60]"}`,children:r.desc})]})]}),v.jsx("span",{className:"text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#C5A059] text-[#120E0A] shrink-0",children:r.time})]},c))})]}),v.jsx("div",{className:"lg:col-span-7",children:v.jsxs("div",{className:"relative rounded-3xl overflow-hidden border border-[#C5A059]/40 shadow-2xl bg-[#0F1622] group",children:[v.jsx("img",{src:i.mapImage,alt:"Sơ đồ vị trí dự án The Grand Horizon Residence",className:"w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105",loading:"lazy"}),v.jsxs("div",{className:"absolute top-4 left-4 bg-black/80 px-4 py-2 rounded-xl border border-[#C5A059]/40 backdrop-blur-md flex items-center gap-2",children:[v.jsx(p1,{className:"w-4 h-4 text-[#C5A059]"}),v.jsx("span",{className:"text-xs font-mono font-bold text-white tracking-widest",children:"GOLDEN CONNECTIVITY MATRIX 2026"})]})]})})]})]})})},W3=({section:o,isDark:t})=>{const{data:i}=o;return v.jsx("section",{id:"timeline",className:"py-24 relative overflow-hidden",children:v.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[v.jsxs("div",{className:"text-center max-w-3xl mx-auto mb-16",children:[v.jsx("div",{className:"inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 border text-[#C5A059] border-[#C5A059]/30 bg-[#C5A059]/10",children:i.badge}),v.jsx("h2",{className:`text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4 ${t?"text-white":"text-[#221815]"}`,children:i.heading}),v.jsx("p",{className:`text-base sm:text-lg leading-relaxed ${t?"text-gray-300":"text-[#5E4D43]"}`,children:i.subheadline})]}),v.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",children:i.milestones.map((r,c)=>v.jsxs("div",{className:`p-6 rounded-3xl border transition-all duration-300 relative flex flex-col justify-between ${r.isCurrent?"border-[#C5A059] ring-2 ring-[#C5A059]/30 shadow-xl bg-[#C5A059]/10":t?"bg-[#121824] border-white/10":"bg-[#F4F0E6] border-[#C5A059]/20 shadow-md"}`,children:[v.jsxs("div",{children:[v.jsxs("div",{className:"flex items-center justify-between mb-4",children:[v.jsx("span",{className:"text-xs font-mono font-bold tracking-wider text-gray-400 uppercase",children:r.phase}),v.jsxs("span",{className:`text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase flex items-center gap-1.5 ${r.isCompleted?"bg-emerald-500/20 text-emerald-400 border border-emerald-500/30":r.isCurrent?"bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse":"bg-stone-500/20 text-gray-400 border border-stone-500/30"}`,children:[r.isCompleted&&v.jsx(Eu,{className:"w-3 h-3"}),r.isCurrent&&v.jsx(zp,{className:"w-3 h-3"}),r.status]})]}),v.jsx("h3",{className:`text-lg font-serif font-bold mb-2 ${t?"text-white":"text-[#221815]"}`,children:r.title}),v.jsx("p",{className:`text-xs sm:text-sm leading-relaxed mb-6 ${t?"text-gray-300":"text-[#6E5A4F]"}`,children:r.desc})]}),v.jsxs("div",{className:"pt-4 border-t border-stone-200/40 flex items-center gap-2 text-xs font-mono font-semibold text-[#C5A059]",children:[v.jsx(s1,{className:"w-3.5 h-3.5"}),v.jsx("span",{children:r.time})]})]},c))})]})})},Y3=({section:o,isDark:t})=>{const{data:i}=o;return v.jsx("section",{className:`py-16 border-y ${t?"bg-[#0E141E] border-white/10":"bg-[#F4F0E6]/60 border-[#C5A059]/20"}`,children:v.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[v.jsxs("div",{className:"text-center mb-8",children:[v.jsx("span",{className:"text-xs font-bold tracking-widest text-[#C5A059] uppercase",children:i.badge}),v.jsx("h3",{className:`text-xl sm:text-2xl font-serif font-bold mt-1 ${t?"text-white":"text-[#221815]"}`,children:i.heading})]}),v.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6",children:i.items.map((r,c)=>v.jsxs("div",{className:`p-5 rounded-2xl border text-center transition-all duration-300 hover:scale-105 flex flex-col justify-between ${t?"bg-[#121824] border-white/10 hover:border-[#C5A059]/40":"bg-[#FBF9F5] border-[#C5A059]/20 hover:border-[#C5A059]/50 shadow-sm"}`,children:[v.jsxs("div",{children:[v.jsx("span",{className:"text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#C5A059]/15 text-[#C5A059] mb-2 inline-block",children:r.badge}),v.jsx("div",{className:`text-base font-serif font-bold ${t?"text-white":"text-[#221815]"}`,children:r.name})]}),v.jsx("div",{className:"text-xs text-gray-400 mt-2",children:r.role})]},c))})]})})},Z3=()=>{const[o,t]=St.useState(6.8),[i,r]=St.useState(70),[c,f]=St.useState(25),[d,h]=St.useState(8.5),m=o*(i/100),p=o-m,_=c*12,x=d/100/12,S=m*1e9*x/(1-Math.pow(1+x,-_)),E=m*1e9/_;return v.jsx("section",{className:"py-24 relative overflow-hidden bg-[#FAF7F2]",children:v.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:[v.jsxs("div",{className:"text-center max-w-3xl mx-auto mb-16",children:[v.jsx("div",{className:"inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 border text-[#8A6352] border-[#8A6352]/30 bg-[#8A6352]/10",children:"DỰ TOÁN TÀI CHÍNH THÔNG MINH"}),v.jsx("h2",{className:"text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4 text-[#281912]",children:"Bảng Tính Trả Góp & Đòn Bẩy Ngân Hàng"}),v.jsx("p",{className:"text-base sm:text-lg leading-relaxed text-[#5E4D43]",children:"Chính sách đặc quyền từ Vietcombank: Hỗ trợ vay 70% giá trị căn hộ, ân hạn nợ gốc và miễn 100% lãi suất suốt 24 tháng đầu tiên."})]}),v.jsx("div",{className:"rounded-3xl border border-stone-300/80 p-6 sm:p-10 shadow-xl bg-white",children:v.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center",children:[v.jsxs("div",{className:"lg:col-span-7 space-y-6",children:[v.jsxs("div",{children:[v.jsxs("div",{className:"flex justify-between items-center mb-2",children:[v.jsx("label",{className:"text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-600",children:"Giá Trị Căn Hộ Lựa Chọn:"}),v.jsxs("span",{className:"text-lg sm:text-xl font-serif font-bold text-[#8A6352]",children:[o.toFixed(1)," Tỷ VNĐ"]})]}),v.jsx("input",{type:"range",min:"3.5",max:"28.5",step:"0.1",value:o,onChange:T=>t(parseFloat(T.target.value)),className:"w-full h-2 rounded-lg appearance-none cursor-pointer accent-[#281912] bg-stone-200"}),v.jsxs("div",{className:"flex justify-between text-[11px] text-stone-500 mt-1 font-mono",children:[v.jsx("span",{children:"3.5 Tỷ (Studio)"}),v.jsx("span",{children:"11.2 Tỷ (3PN Royal)"}),v.jsx("span",{children:"28.5 Tỷ (Sky Penthouse)"})]})]}),v.jsxs("div",{children:[v.jsxs("div",{className:"flex justify-between items-center mb-2",children:[v.jsx("label",{className:"text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-600",children:"Tỷ Lệ Vay Ngân Hàng:"}),v.jsxs("span",{className:"text-lg sm:text-xl font-serif font-bold text-[#8A6352]",children:[i,"% (Vốn tự có: ",100-i,"%)"]})]}),v.jsx("input",{type:"range",min:"30",max:"70",step:"5",value:i,onChange:T=>r(parseInt(T.target.value)),className:"w-full h-2 rounded-lg appearance-none cursor-pointer accent-[#281912] bg-stone-200"}),v.jsxs("div",{className:"flex justify-between text-[11px] text-stone-500 mt-1 font-mono",children:[v.jsx("span",{children:"30% Tối Thiểu"}),v.jsx("span",{children:"50% Cân Bằng"}),v.jsx("span",{children:"70% Tối Đa (Ưu Đãi Lãi 0%)"})]})]}),v.jsxs("div",{children:[v.jsxs("div",{className:"flex justify-between items-center mb-2",children:[v.jsx("label",{className:"text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-600",children:"Thời Hạn Vay Trả Góp:"}),v.jsxs("span",{className:"text-lg sm:text-xl font-serif font-bold text-[#8A6352]",children:[c," Năm (",_," tháng)"]})]}),v.jsx("input",{type:"range",min:"5",max:"35",step:"1",value:c,onChange:T=>f(parseInt(T.target.value)),className:"w-full h-2 rounded-lg appearance-none cursor-pointer accent-[#281912] bg-stone-200"}),v.jsxs("div",{className:"flex justify-between text-[11px] text-stone-500 mt-1 font-mono",children:[v.jsx("span",{children:"5 Năm"}),v.jsx("span",{children:"20 Năm"}),v.jsx("span",{children:"35 Năm"})]})]}),v.jsxs("div",{className:"p-4 rounded-2xl bg-[#8A6352]/10 border border-[#8A6352]/20 flex items-start gap-3",children:[v.jsx(Eu,{className:"w-5 h-5 text-[#8A6352] shrink-0 mt-0.5"}),v.jsxs("div",{className:"text-xs text-[#281912] leading-relaxed",children:[v.jsx("strong",{children:"Chính sách mở bán:"})," Trong 24 tháng đầu tiên, số tiền thanh toán hàng tháng là ",v.jsx("strong",{children:"0 VNĐ"})," (Ngân hàng hỗ trợ 100% lãi suất và ân hạn nợ gốc)."]})]})]}),v.jsxs("div",{className:"lg:col-span-5 p-6 sm:p-8 rounded-3xl border border-stone-200 bg-[#F8F5EE]",children:[v.jsxs("div",{className:"text-xs font-bold tracking-widest text-stone-500 uppercase mb-4 flex items-center gap-2",children:[v.jsx(a1,{className:"w-4 h-4 text-[#8A6352]"}),v.jsx("span",{children:"KẾT QUẢ DỰ TOÁN DÒNG TIỀN"})]}),v.jsxs("div",{className:"space-y-4 mb-6",children:[v.jsxs("div",{className:"flex justify-between items-baseline pb-3 border-b border-stone-200",children:[v.jsx("span",{className:"text-xs sm:text-sm text-stone-600",children:"Vốn Ban Đầu Cần Có (30%):"}),v.jsxs("span",{className:"text-lg font-serif font-bold text-[#281912]",children:[p.toFixed(2)," Tỷ VNĐ"]})]}),v.jsxs("div",{className:"flex justify-between items-baseline pb-3 border-b border-stone-200",children:[v.jsx("span",{className:"text-xs sm:text-sm text-stone-600",children:"Số Tiền Ngân Hàng Giải Ngân:"}),v.jsxs("span",{className:"text-lg font-serif font-bold text-[#8A6352]",children:[m.toFixed(2)," Tỷ VNĐ"]})]}),v.jsxs("div",{className:"flex justify-between items-baseline pb-3 border-b border-stone-200",children:[v.jsx("span",{className:"text-xs sm:text-sm text-stone-600",children:"24 Tháng Đầu Tiên:"}),v.jsx("span",{className:"text-lg font-serif font-bold text-emerald-600",children:"0 VNĐ / Tháng"})]}),v.jsxs("div",{className:"pt-2",children:[v.jsx("div",{className:"text-xs text-stone-500 uppercase tracking-wider mb-1",children:"Số Tiền Trả Hàng Tháng Sau 24 Tháng (Ước tính):"}),v.jsxs("div",{className:"text-2xl sm:text-3xl font-serif font-bold text-[#8A6352]",children:["~",(S/1e6).toFixed(1)," Triệu / Tháng"]}),v.jsxs("div",{className:"text-[11px] text-stone-500 mt-1",children:["(Gồm tiền gốc: ~",(E/1e6).toFixed(1)," tr + lãi giảm dần)"]})]})]}),v.jsxs("a",{href:"#lead-form",className:"w-full py-3.5 rounded-2xl bg-[#281912] text-white font-bold text-xs tracking-wider uppercase shadow-lg hover:bg-[#3E291C] active:scale-95 transition-all flex items-center justify-center gap-2",children:[v.jsx("span",{children:"Nhận Bảng Tính Dòng Tiền File Excel"}),v.jsx(ro,{className:"w-4 h-4"})]})]})]})})]})})};var Jp={};(function o(t,i,r,c){var f=!!(t.Worker&&t.Blob&&t.Promise&&t.OffscreenCanvas&&t.OffscreenCanvasRenderingContext2D&&t.HTMLCanvasElement&&t.HTMLCanvasElement.prototype.transferControlToOffscreen&&t.URL&&t.URL.createObjectURL),d=typeof Path2D=="function"&&typeof DOMMatrix=="function",h=(function(){if(!t.OffscreenCanvas)return!1;try{var O=new OffscreenCanvas(1,1),D=O.getContext("2d");D.fillRect(0,0,1,1);var ye=O.transferToImageBitmap();D.createPattern(ye,"no-repeat")}catch{return!1}return!0})();function m(){}function p(O){var D=i.exports.Promise,ye=D!==void 0?D:t.Promise;return typeof ye=="function"?new ye(O):(O(m,m),null)}var _=(function(O,D){return{transform:function(ye){if(O)return ye;if(D.has(ye))return D.get(ye);var Ce=new OffscreenCanvas(ye.width,ye.height),R=Ce.getContext("2d");return R.drawImage(ye,0,0),D.set(ye,Ce),Ce},clear:function(){D.clear()}}})(h,new Map),x=(function(){var O=Math.floor(16.666666666666668),D,ye,Ce={},R=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(D=function(k){var fe=Math.random();return Ce[fe]=requestAnimationFrame(function oe(pe){R===pe||R+O-1<pe?(R=pe,delete Ce[fe],k()):Ce[fe]=requestAnimationFrame(oe)}),fe},ye=function(k){Ce[k]&&cancelAnimationFrame(Ce[k])}):(D=function(k){return setTimeout(k,O)},ye=function(k){return clearTimeout(k)}),{frame:D,cancel:ye}})(),S=(function(){var O,D,ye={};function Ce(R){function k(fe,oe){R.postMessage({options:fe||{},callback:oe})}R.init=function(oe){var pe=oe.transferControlToOffscreen();R.postMessage({canvas:pe},[pe])},R.fire=function(oe,pe,we){if(D)return k(oe,null),D;var ke=Math.random().toString(36).slice(2);return D=p(function(ue){function Ae($e){$e.data.callback===ke&&(delete ye[ke],R.removeEventListener("message",Ae),D=null,_.clear(),we(),ue())}R.addEventListener("message",Ae),k(oe,ke),ye[ke]=Ae.bind(null,{data:{callback:ke}})}),D},R.reset=function(){R.postMessage({reset:!0});for(var oe in ye)ye[oe](),delete ye[oe]}}return function(){if(O)return O;if(!r&&f){var R=["var CONFETTI, SIZE = {}, module = {};","("+o.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{O=new Worker(URL.createObjectURL(new Blob([R])))}catch(k){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",k),null}Ce(O)}return O}})(),E={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function T(O,D){return D?D(O):O}function L(O){return O!=null}function y(O,D,ye){return T(O&&L(O[D])?O[D]:E[D],ye)}function b(O){return O<0?0:Math.floor(O)}function U(O,D){return Math.floor(Math.random()*(D-O))+O}function G(O){return parseInt(O,16)}function I(O){return O.map(F)}function F(O){var D=String(O).replace(/[^0-9a-f]/gi,"");return D.length<6&&(D=D[0]+D[0]+D[1]+D[1]+D[2]+D[2]),{r:G(D.substring(0,2)),g:G(D.substring(2,4)),b:G(D.substring(4,6))}}function z(O){var D=y(O,"origin",Object);return D.x=y(D,"x",Number),D.y=y(D,"y",Number),D}function M(O){O.width=document.documentElement.clientWidth,O.height=document.documentElement.clientHeight}function N(O){var D=O.getBoundingClientRect();O.width=D.width,O.height=D.height}function J(O){var D=document.createElement("canvas");return D.style.position="fixed",D.style.top="0px",D.style.left="0px",D.style.pointerEvents="none",D.style.zIndex=O,D}function j(O,D,ye,Ce,R,k,fe,oe,pe){O.save(),O.translate(D,ye),O.rotate(k),O.scale(Ce,R),O.arc(0,0,1,fe,oe,pe),O.restore()}function Y(O){var D=O.angle*(Math.PI/180),ye=O.spread*(Math.PI/180);return{x:O.x,y:O.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:O.startVelocity*.5+Math.random()*O.startVelocity,angle2D:-D+(.5*ye-Math.random()*ye),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:O.color,shape:O.shape,tick:0,totalTicks:O.ticks,decay:O.decay,drift:O.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:O.gravity*3,ovalScalar:.6,scalar:O.scalar,flat:O.flat}}function te(O,D){D.x+=Math.cos(D.angle2D)*D.velocity+D.drift,D.y+=Math.sin(D.angle2D)*D.velocity+D.gravity,D.velocity*=D.decay,D.flat?(D.wobble=0,D.wobbleX=D.x+10*D.scalar,D.wobbleY=D.y+10*D.scalar,D.tiltSin=0,D.tiltCos=0,D.random=1):(D.wobble+=D.wobbleSpeed,D.wobbleX=D.x+10*D.scalar*Math.cos(D.wobble),D.wobbleY=D.y+10*D.scalar*Math.sin(D.wobble),D.tiltAngle+=.1,D.tiltSin=Math.sin(D.tiltAngle),D.tiltCos=Math.cos(D.tiltAngle),D.random=Math.random()+2);var ye=D.tick++/D.totalTicks,Ce=D.x+D.random*D.tiltCos,R=D.y+D.random*D.tiltSin,k=D.wobbleX+D.random*D.tiltCos,fe=D.wobbleY+D.random*D.tiltSin;if(O.fillStyle="rgba("+D.color.r+", "+D.color.g+", "+D.color.b+", "+(1-ye)+")",O.beginPath(),d&&D.shape.type==="path"&&typeof D.shape.path=="string"&&Array.isArray(D.shape.matrix))O.fill(W(D.shape.path,D.shape.matrix,D.x,D.y,Math.abs(k-Ce)*.1,Math.abs(fe-R)*.1,Math.PI/10*D.wobble));else if(D.shape.type==="bitmap"){var oe=Math.PI/10*D.wobble,pe=Math.abs(k-Ce)*.1,we=Math.abs(fe-R)*.1,ke=D.shape.bitmap.width*D.scalar,ue=D.shape.bitmap.height*D.scalar,Ae=new DOMMatrix([Math.cos(oe)*pe,Math.sin(oe)*pe,-Math.sin(oe)*we,Math.cos(oe)*we,D.x,D.y]);Ae.multiplySelf(new DOMMatrix(D.shape.matrix));var $e=O.createPattern(_.transform(D.shape.bitmap),"no-repeat");$e.setTransform(Ae),O.globalAlpha=1-ye,O.fillStyle=$e,O.fillRect(D.x-ke/2,D.y-ue/2,ke,ue),O.globalAlpha=1}else if(D.shape==="circle")O.ellipse?O.ellipse(D.x,D.y,Math.abs(k-Ce)*D.ovalScalar,Math.abs(fe-R)*D.ovalScalar,Math.PI/10*D.wobble,0,2*Math.PI):j(O,D.x,D.y,Math.abs(k-Ce)*D.ovalScalar,Math.abs(fe-R)*D.ovalScalar,Math.PI/10*D.wobble,0,2*Math.PI);else if(D.shape==="star")for(var je=Math.PI/2*3,yt=4*D.scalar,gt=8*D.scalar,dt=D.x,tt=D.y,Xt=5,Lt=Math.PI/Xt;Xt--;)dt=D.x+Math.cos(je)*gt,tt=D.y+Math.sin(je)*gt,O.lineTo(dt,tt),je+=Lt,dt=D.x+Math.cos(je)*yt,tt=D.y+Math.sin(je)*yt,O.lineTo(dt,tt),je+=Lt;else O.moveTo(Math.floor(D.x),Math.floor(D.y)),O.lineTo(Math.floor(D.wobbleX),Math.floor(R)),O.lineTo(Math.floor(k),Math.floor(fe)),O.lineTo(Math.floor(Ce),Math.floor(D.wobbleY));return O.closePath(),O.fill(),D.tick<D.totalTicks}function he(O,D,ye,Ce,R){var k=D.slice(),fe=O.getContext("2d"),oe,pe,we=p(function(ke){function ue(){oe=pe=null,fe.clearRect(0,0,Ce.width,Ce.height),_.clear(),R(),ke()}function Ae(){r&&!(Ce.width===c.width&&Ce.height===c.height)&&(Ce.width=O.width=c.width,Ce.height=O.height=c.height),!Ce.width&&!Ce.height&&(ye(O),Ce.width=O.width,Ce.height=O.height),fe.clearRect(0,0,Ce.width,Ce.height),k=k.filter(function($e){return te(fe,$e)}),k.length?oe=x.frame(Ae):ue()}oe=x.frame(Ae),pe=ue});return{addFettis:function(ke){return k=k.concat(ke),we},canvas:O,promise:we,reset:function(){oe&&x.cancel(oe),pe&&pe()}}}function V(O,D){var ye=!O,Ce=!!y(D||{},"resize"),R=!1,k=y(D,"disableForReducedMotion",Boolean),fe=f&&!!y(D||{},"useWorker"),oe=fe?S():null,pe=ye?M:N,we=O&&oe?!!O.__confetti_initialized:!1,ke=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,ue;function Ae(je,yt,gt){for(var dt=y(je,"particleCount",b),tt=y(je,"angle",Number),Xt=y(je,"spread",Number),Lt=y(je,"startVelocity",Number),an=y(je,"decay",Number),Sn=y(je,"gravity",Number),yn=y(je,"drift",Number),K=y(je,"colors",I),An=y(je,"ticks",Number),zt=y(je,"shapes"),kt=y(je,"scalar"),Fe=!!y(je,"flat"),Ft=z(je),nt=dt,st=[],P=O.width*Ft.x,A=O.height*Ft.y;nt--;)st.push(Y({x:P,y:A,angle:tt,spread:Xt,startVelocity:Lt,color:K[nt%K.length],shape:zt[U(0,zt.length)],ticks:An,decay:an,gravity:Sn,drift:yn,scalar:kt,flat:Fe}));return ue?ue.addFettis(st):(ue=he(O,st,pe,yt,gt),ue.promise)}function $e(je){var yt=k||y(je,"disableForReducedMotion",Boolean),gt=y(je,"zIndex",Number);if(yt&&ke)return p(function(Lt){Lt()});ye&&ue?O=ue.canvas:ye&&!O&&(O=J(gt),document.body.appendChild(O)),Ce&&!we&&pe(O);var dt={width:O.width,height:O.height};oe&&!we&&oe.init(O),we=!0,oe&&(O.__confetti_initialized=!0);function tt(){if(oe){var Lt={getBoundingClientRect:function(){if(!ye)return O.getBoundingClientRect()}};pe(Lt),oe.postMessage({resize:{width:Lt.width,height:Lt.height}});return}dt.width=dt.height=null}function Xt(){ue=null,Ce&&(R=!1,t.removeEventListener("resize",tt)),ye&&O&&(document.body.contains(O)&&document.body.removeChild(O),O=null,we=!1)}return Ce&&!R&&(R=!0,t.addEventListener("resize",tt,!1)),oe?oe.fire(je,dt,Xt):Ae(je,dt,Xt)}return $e.reset=function(){oe&&oe.reset(),ue&&ue.reset()},$e}var ne;function Z(){return ne||(ne=V(null,{useWorker:!0,resize:!0})),ne}function W(O,D,ye,Ce,R,k,fe){var oe=new Path2D(O),pe=new Path2D;pe.addPath(oe,new DOMMatrix(D));var we=new Path2D;return we.addPath(pe,new DOMMatrix([Math.cos(fe)*R,Math.sin(fe)*R,-Math.sin(fe)*k,Math.cos(fe)*k,ye,Ce])),we}function ge(O){if(!d)throw new Error("path confetti are not supported in this browser");var D,ye;typeof O=="string"?D=O:(D=O.path,ye=O.matrix);var Ce=new Path2D(D),R=document.createElement("canvas"),k=R.getContext("2d");if(!ye){for(var fe=1e3,oe=fe,pe=fe,we=0,ke=0,ue,Ae,$e=0;$e<fe;$e+=2)for(var je=0;je<fe;je+=2)k.isPointInPath(Ce,$e,je,"nonzero")&&(oe=Math.min(oe,$e),pe=Math.min(pe,je),we=Math.max(we,$e),ke=Math.max(ke,je));ue=we-oe,Ae=ke-pe;var yt=10,gt=Math.min(yt/ue,yt/Ae);ye=[gt,0,0,gt,-Math.round(ue/2+oe)*gt,-Math.round(Ae/2+pe)*gt]}return{type:"path",path:D,matrix:ye}}function ae(O){var D,ye=1,Ce="#000000",R='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof O=="string"?D=O:(D=O.text,ye="scalar"in O?O.scalar:ye,R="fontFamily"in O?O.fontFamily:R,Ce="color"in O?O.color:Ce);var k=10*ye,fe=""+k+"px "+R,oe=new OffscreenCanvas(k,k),pe=oe.getContext("2d");pe.font=fe;var we=pe.measureText(D),ke=Math.ceil(we.actualBoundingBoxRight+we.actualBoundingBoxLeft),ue=Math.ceil(we.actualBoundingBoxAscent+we.actualBoundingBoxDescent),Ae=2,$e=we.actualBoundingBoxLeft+Ae,je=we.actualBoundingBoxAscent+Ae;ke+=Ae+Ae,ue+=Ae+Ae,oe=new OffscreenCanvas(ke,ue),pe=oe.getContext("2d"),pe.font=fe,pe.fillStyle=Ce,pe.fillText(D,$e,je);var yt=1/ye;return{type:"bitmap",bitmap:oe.transferToImageBitmap(),matrix:[yt,0,0,yt,-ke*yt/2,-ue*yt/2]}}i.exports=function(){return Z().apply(this,arguments)},i.exports.reset=function(){Z().reset()},i.exports.create=V,i.exports.shapeFromPath=ge,i.exports.shapeFromText=ae})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),Jp,!1);const K3=Jp.exports;Jp.exports.create;const Q3=({section:o,isDark:t,preselectedUnit:i})=>{const{data:r}=o,[c,f]=St.useState({name:"",phone:"",email:"",interest:i||r.form.interestOptions[2]}),[d,h]=St.useState(!1),[m,p]=St.useState(""),_=x=>{if(x.preventDefault(),!c.name.trim()){p("Vui lòng nhập họ và tên của anh/chị.");return}if(!c.phone.trim()||c.phone.length<9){p("Vui lòng nhập số điện thoại hợp lệ để nhận bảng giá qua Zalo.");return}p("");try{const S=JSON.parse(localStorage.getItem("grand_horizon_leads")||"[]"),E={...c,id:"LEAD-"+Date.now(),timestamp:new Date().toISOString()};localStorage.setItem("grand_horizon_leads",JSON.stringify([E,...S]))}catch(S){console.warn("Storage error:",S)}try{K3({particleCount:80,spread:70,origin:{y:.6},colors:["#8A6352","#DEB896","#281912","#10B981"]})}catch{}h(!0)};return v.jsx("section",{id:"lead-form",className:"py-24 relative overflow-hidden bg-[#FAF7F2]",children:v.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",children:v.jsx("div",{className:"rounded-3xl border border-stone-300/80 overflow-hidden shadow-2xl bg-white transition-all duration-300",children:v.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-stone-200",children:[v.jsxs("div",{className:"lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between bg-[#F8F5EE]",children:[v.jsxs("div",{children:[v.jsx("div",{className:"inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 border text-[#8A6352] border-[#8A6352]/30 bg-[#8A6352]/10",children:r.badge}),v.jsx("h2",{className:"text-2xl sm:text-4xl font-serif font-bold tracking-tight mb-4 text-[#281912]",children:r.heading}),v.jsx("p",{className:"text-sm sm:text-base leading-relaxed mb-8 text-[#5E4D43]",children:r.subheadline}),v.jsx("div",{className:"space-y-4",children:r.benefits.map((x,S)=>v.jsxs("div",{className:"flex items-start gap-3",children:[v.jsx("div",{className:"w-6 h-6 rounded-full bg-[#8A6352]/15 flex items-center justify-center shrink-0 mt-0.5",children:v.jsx(Eu,{className:"w-4 h-4 text-[#8A6352]"})}),v.jsx("span",{className:"text-xs sm:text-sm font-medium leading-relaxed text-[#3E302B]",children:x})]},S))})]}),v.jsxs("div",{className:"mt-8 pt-6 border-t border-stone-200 flex items-center gap-3 text-xs text-stone-500",children:[v.jsx(qh,{className:"w-5 h-5 text-emerald-600 shrink-0"}),v.jsx("span",{children:r.form.privacyNotice})]})]}),v.jsx("div",{className:"lg:col-span-7 p-8 sm:p-12 bg-white",children:d?v.jsxs("div",{className:"text-center py-12 px-4 animate-fadeIn",children:[v.jsx("div",{className:"w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 border border-emerald-500/40 flex items-center justify-center mx-auto mb-6",children:v.jsx(Eu,{className:"w-8 h-8"})}),v.jsx("h3",{className:"text-2xl sm:text-3xl font-serif font-bold mb-3 text-[#281912]",children:"Đăng Ký Thành Công!"}),v.jsxs("p",{className:"text-sm sm:text-base max-w-md mx-auto mb-8 text-[#5E4D43]",children:["Cảm ơn ",v.jsx("strong",{children:c.name}),". Chuyên viên tư vấn cao cấp của The Grand Horizon sẽ gửi trọn bộ file PDF & liên hệ hỗ trợ anh/chị qua số ",v.jsx("strong",{children:c.phone})," trong vòng 15 phút."]}),v.jsxs("div",{className:"flex flex-col sm:flex-row items-center justify-center gap-4",children:[v.jsxs("a",{href:"/nguyenhoanghaidang/demos/horizon/assets/floorplan-3d-real.jpg",download:"Grand-Horizon-Brochure-2026.jpg",className:"px-6 py-3.5 rounded-full bg-[#281912] text-white font-bold text-xs tracking-wider uppercase shadow-lg flex items-center gap-2 hover:bg-[#3E291C] active:scale-95 transition-all",children:[v.jsx(D_,{className:"w-4 h-4"}),v.jsx("span",{children:"TẢI BROCHURE & BẢNG GIÁ"})]}),v.jsx("button",{onClick:()=>h(!1),className:"px-6 py-3.5 rounded-full border border-stone-300 text-[#281912] font-bold text-xs tracking-wider uppercase hover:bg-stone-50 transition-all",children:"ĐĂNG KÝ THÊM CĂN KHÁC"})]})]}):v.jsxs("form",{onSubmit:_,className:"space-y-5",children:[v.jsxs("div",{className:"mb-2",children:[v.jsx("h3",{className:"text-xl font-serif font-bold text-[#281912]",children:"Thông Tin Nhận Bảng Giá & Chiết Khấu 9%"}),v.jsx("p",{className:"text-xs text-stone-500",children:"Điền thông tin bên dưới để nhận tài liệu dự án trực tiếp qua Zalo / Email."})]}),m&&v.jsx("div",{className:"p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 text-xs font-semibold",children:m}),v.jsxs("div",{children:[v.jsx("label",{className:"block text-xs font-bold uppercase tracking-wider mb-2 text-[#3E302B]",children:"Họ Và Tên Của Quý Khách *"}),v.jsx("input",{type:"text",required:!0,placeholder:r.form.namePlaceholder,value:c.name,onChange:x=>f({...c,name:x.target.value}),className:"w-full px-4 py-3.5 rounded-xl border border-stone-300 text-sm transition-all outline-none focus:ring-2 focus:ring-[#8A6352] bg-[#FDFCFB] text-[#281912] placeholder-stone-400"})]}),v.jsxs("div",{children:[v.jsx("label",{className:"block text-xs font-bold uppercase tracking-wider mb-2 text-[#3E302B]",children:"Số Điện Thoại Di Động (Zalo Nhận Bảng Giá) *"}),v.jsx("input",{type:"tel",required:!0,placeholder:r.form.phonePlaceholder,value:c.phone,onChange:x=>f({...c,phone:x.target.value}),className:"w-full px-4 py-3.5 rounded-xl border border-stone-300 text-sm transition-all outline-none focus:ring-2 focus:ring-[#8A6352] bg-[#FDFCFB] text-[#281912] placeholder-stone-400"})]}),v.jsxs("div",{children:[v.jsx("label",{className:"block text-xs font-bold uppercase tracking-wider mb-2 text-[#3E302B]",children:"Địa Chỉ Email (Nhận Brochure PDF & File Pháp Lý)"}),v.jsx("input",{type:"email",placeholder:r.form.emailPlaceholder,value:c.email,onChange:x=>f({...c,email:x.target.value}),className:"w-full px-4 py-3.5 rounded-xl border border-stone-300 text-sm transition-all outline-none focus:ring-2 focus:ring-[#8A6352] bg-[#FDFCFB] text-[#281912] placeholder-stone-400"})]}),v.jsxs("div",{children:[v.jsx("label",{className:"block text-xs font-bold uppercase tracking-wider mb-2 text-[#3E302B]",children:r.form.interestLabel}),v.jsx("select",{value:c.interest,onChange:x=>f({...c,interest:x.target.value}),className:"w-full px-4 py-3.5 rounded-xl border border-stone-300 text-sm transition-all outline-none focus:ring-2 focus:ring-[#8A6352] bg-[#FDFCFB] text-[#281912]",children:r.form.interestOptions.map((x,S)=>v.jsx("option",{value:x,className:"bg-white",children:x},S))})]}),v.jsxs("button",{type:"submit",className:"w-full py-4 rounded-xl font-bold text-sm tracking-wider uppercase text-white bg-[#281912] shadow-xl hover:bg-[#3E291C] hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 mt-4",children:[v.jsx(g1,{className:"w-4 h-4"}),v.jsx("span",{children:r.form.submitText})]})]})})]})})})})},J3=({data:o})=>v.jsxs("div",{className:"fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto",children:[v.jsxs("a",{href:o.brand.zalo,target:"_blank",rel:"noopener noreferrer","aria-label":"Tư vấn nhanh qua Zalo",className:"group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0068FF] text-white shadow-xl hover:shadow-[#0068FF]/50 transition-all duration-300 hover:scale-105 active:scale-95 animate-float",children:[v.jsx("span",{className:"absolute -inset-1 rounded-full bg-[#0068FF]/40 animate-ping pointer-events-none"}),v.jsx(d1,{className:"w-5 h-5 fill-white"}),v.jsx("span",{className:"text-xs font-bold tracking-wide pr-1",children:"Chat Zalo 24/7"})]}),v.jsxs("a",{href:`tel:${o.brand.hotline}`,"aria-label":"Gọi ngay Hotline tư vấn",className:"group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#E5C77A] via-[#C5A059] to-[#D4AF37] text-[#120E0A] shadow-xl hover:shadow-[#C5A059]/50 transition-all duration-300 hover:scale-105 active:scale-95",children:[v.jsx("div",{className:"w-6 h-6 rounded-full bg-black/10 flex items-center justify-center",children:v.jsx(Au,{className:"w-3.5 h-3.5 text-[#120E0A] animate-bounce"})}),v.jsx("span",{className:"text-xs font-bold tracking-wider",children:o.brand.hotlineFormatted})]})]}),$3=({currentTheme:o,onThemeChange:t})=>{const[i,r]=St.useState(!1);return v.jsx("div",{className:"fixed bottom-6 left-6 z-40",children:i?v.jsxs("div",{className:"p-4 rounded-3xl bg-[#121824]/95 text-white border border-[#C5A059]/40 backdrop-blur-xl shadow-2xl w-72 animate-fadeIn",children:[v.jsxs("div",{className:"flex items-center justify-between mb-3 pb-2 border-b border-white/10",children:[v.jsxs("div",{className:"flex items-center gap-2",children:[v.jsx(mx,{className:"w-4 h-4 text-[#C5A059]"}),v.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-[#E5C77A]",children:"Theme Tuner Studio"})]}),v.jsx("button",{onClick:()=>r(!1),className:"text-gray-400 hover:text-white p-1","aria-label":"Đóng bảng màu",children:v.jsx(xl,{className:"w-4 h-4"})})]}),v.jsxs("div",{className:"space-y-2",children:[v.jsxs("button",{onClick:()=>t("warm"),className:`w-full p-2.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition-all ${o==="warm"?"bg-[#C5A059] text-[#120E0A] font-bold shadow-md":"bg-white/5 hover:bg-white/10 text-gray-300"}`,children:[v.jsxs("div",{className:"flex items-center gap-2",children:[v.jsx("span",{className:"w-3.5 h-3.5 rounded-full bg-[#FBF9F5] border border-[#C5A059]"}),v.jsx("span",{children:"1. Warm Editorial Luxury"})]}),o==="warm"&&v.jsx(jh,{className:"w-3.5 h-3.5"})]}),v.jsxs("button",{onClick:()=>t("dark"),className:`w-full p-2.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition-all ${o==="dark"?"bg-[#C5A059] text-[#120E0A] font-bold shadow-md":"bg-white/5 hover:bg-white/10 text-gray-300"}`,children:[v.jsxs("div",{className:"flex items-center gap-2",children:[v.jsx("span",{className:"w-3.5 h-3.5 rounded-full bg-[#0B0F17] border border-[#C5A059]"}),v.jsx("span",{children:"2. Halo Lab Dark Obsidian"})]}),o==="dark"&&v.jsx(h1,{className:"w-3.5 h-3.5"})]}),v.jsxs("button",{onClick:()=>t("slate"),className:`w-full p-2.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition-all ${o==="slate"?"bg-[#C5A059] text-[#120E0A] font-bold shadow-md":"bg-white/5 hover:bg-white/10 text-gray-300"}`,children:[v.jsxs("div",{className:"flex items-center gap-2",children:[v.jsx("span",{className:"w-3.5 h-3.5 rounded-full bg-[#0F172A] border border-[#38BDF8]"}),v.jsx("span",{children:"3. Corporate Navy Trust"})]}),o==="slate"&&v.jsx(v1,{className:"w-3.5 h-3.5"})]})]}),v.jsx("div",{className:"mt-3 pt-2 border-t border-white/10 text-[10px] text-gray-400 font-mono text-center",children:"Dribbble 24175820 Design System"})]}):v.jsxs("button",{onClick:()=>r(!0),className:"flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#121824]/90 text-white border border-[#C5A059]/40 backdrop-blur-md shadow-xl hover:scale-105 active:scale-95 transition-all text-xs font-bold","aria-label":"Đổi màu giao diện",children:[v.jsx(mx,{className:"w-4 h-4 text-[#C5A059]"}),v.jsx("span",{className:"hidden sm:inline",children:"Vibe Tuner"})]})})},eC=({data:o,isDark:t})=>{const i=()=>{window.scrollTo({top:0,behavior:"smooth"})};return v.jsx("footer",{className:`border-t transition-colors duration-300 pt-16 pb-12 ${t?"bg-[#070A0F] border-white/10 text-gray-300":"bg-[#181310] border-stone-800 text-stone-300"}`,children:v.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[v.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/10",children:[v.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[v.jsx("div",{className:"flex items-center gap-3",children:v.jsx("img",{src:"/nguyenhoanghaidang/demos/horizon/assets/logo.svg",alt:o.brand.name,className:"h-10 w-auto invert"})}),v.jsx("p",{className:"text-xs sm:text-sm text-gray-400 max-w-md leading-relaxed",children:o.footer.disclaimer}),v.jsxs("div",{className:"pt-2 text-xs text-[#C5A059] font-mono",children:["Tổng Thầu: ",o.brand.generalContractor," • Vận Hành: ",o.brand.operator]})]}),v.jsxs("div",{className:"lg:col-span-4 space-y-3",children:[v.jsx("h4",{className:"text-sm font-bold uppercase tracking-wider text-white font-serif",children:"Văn Phòng Bán Hàng & Nhà Mẫu"}),v.jsxs("div",{className:"flex items-start gap-3 text-xs text-gray-300",children:[v.jsx(i1,{className:"w-4 h-4 text-[#C5A059] shrink-0 mt-0.5"}),v.jsx("span",{children:o.footer.salesOffice})]}),v.jsxs("div",{className:"flex items-start gap-3 text-xs text-gray-300",children:[v.jsx(B_,{className:"w-4 h-4 text-[#C5A059] shrink-0 mt-0.5"}),v.jsx("span",{children:o.brand.address})]}),v.jsxs("div",{className:"flex items-center gap-3 text-xs text-gray-300",children:[v.jsx(zp,{className:"w-4 h-4 text-[#C5A059] shrink-0"}),v.jsx("span",{children:o.footer.workingHours})]})]}),v.jsxs("div",{className:"lg:col-span-3 space-y-3",children:[v.jsx("h4",{className:"text-sm font-bold uppercase tracking-wider text-white font-serif",children:"Hotline Tư Vấn 24/7"}),v.jsxs("a",{href:`tel:${o.brand.hotline}`,className:"inline-flex items-center gap-2 text-lg font-serif font-bold text-[#E5C77A] hover:text-[#D4AF37] transition-colors",children:[v.jsx(Au,{className:"w-4 h-4"}),v.jsx("span",{children:o.footer.hotline})]}),v.jsxs("div",{className:"flex items-center gap-2 text-xs text-gray-400",children:[v.jsx(u1,{className:"w-4 h-4 text-[#C5A059]"}),v.jsx("a",{href:`mailto:${o.footer.email}`,className:"hover:underline",children:o.footer.email})]}),v.jsx("div",{className:"pt-2",children:v.jsxs("button",{onClick:i,className:"inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-xs font-semibold text-white hover:border-[#C5A059] hover:text-[#C5A059] transition-all",children:[v.jsx("span",{children:"Về đầu trang"}),v.jsx(e1,{className:"w-3.5 h-3.5"})]})})]})]}),v.jsxs("div",{className:"pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-sans",children:[v.jsx("div",{children:o.footer.copyright}),v.jsxs("div",{className:"flex items-center gap-6",children:[v.jsx("a",{href:"#overview",className:"hover:text-gray-300 transition-colors",children:"Chính Sách Bảo Mật"}),v.jsx("a",{href:"#floorplans",className:"hover:text-gray-300 transition-colors",children:"Điều Khoản Dự Án"}),v.jsx("a",{href:"#lead-form",className:"hover:text-gray-300 transition-colors",children:"Liên Hệ Đặt Chỗ"})]})]})]})})},gu=Gb;function tC(){const[o,t]=St.useState("warm"),[i,r]=St.useState(void 0),c=o==="dark"||o==="slate",f=()=>{switch(o){case"dark":return"bg-[#0B0F17] text-white";case"slate":return"bg-[#0F172A] text-white";case"warm":default:return"bg-[#FBF9F5] text-[#221815]"}},d=y=>gu.sections.find(b=>b.id===y),h=d("hero"),m=d("overview"),p=d("showcase"),_=d("floorplans"),x=d("amenities"),S=d("location"),E=d("timeline"),T=d("partners"),L=d("lead-form");return v.jsxs("div",{className:`min-h-screen transition-colors duration-500 font-sans selection:bg-[#8A6352]/30 ${f()}`,children:[v.jsx(_1,{data:gu,isDark:c}),v.jsxs("main",{children:[h&&v.jsx(B3,{section:h,isDark:c}),v.jsx(G3,{}),m&&v.jsx(V3,{section:m,isDark:c}),p&&v.jsx(k3,{section:p,isDark:c}),_&&v.jsx(j3,{section:_,isDark:c,onSelectUnit:y=>r(y)}),x&&v.jsx(X3,{section:x,isDark:c}),S&&v.jsx(q3,{section:S,isDark:c}),v.jsx(Z3,{isDark:c}),E&&v.jsx(W3,{section:E,isDark:c}),T&&v.jsx(Y3,{section:T,isDark:c}),L&&v.jsx(Q3,{section:L,isDark:c,preselectedUnit:i})]}),v.jsx(eC,{data:gu,isDark:c}),v.jsx(J3,{data:gu}),v.jsx($3,{currentTheme:o,onThemeChange:t})]})}Pb.createRoot(document.getElementById("root")).render(v.jsx(wb.StrictMode,{children:v.jsx(tC,{})}));
