(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();function Dy(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var dd={exports:{}},sl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var o0;function YM(){if(o0)return sl;o0=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:f}}return sl.Fragment=e,sl.jsx=i,sl.jsxs=i,sl}var l0;function WM(){return l0||(l0=1,dd.exports=YM()),dd.exports}var it=WM(),pd={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u0;function ZM(){if(u0)return ie;u0=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function P(w,W,mt){this.props=w,this.context=W,this.refs=x,this.updater=mt||A}P.prototype.isReactComponent={},P.prototype.setState=function(w,W){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,W,"setState")},P.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function z(){}z.prototype=P.prototype;function D(w,W,mt){this.props=w,this.context=W,this.refs=x,this.updater=mt||A}var Y=D.prototype=new z;Y.constructor=D,S(Y,P.prototype),Y.isPureReactComponent=!0;var I=Array.isArray;function O(){}var V={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function C(w,W,mt){var ut=mt.ref;return{$$typeof:o,type:w,key:W,ref:ut!==void 0?ut:null,props:mt}}function H(w,W){return C(w.type,W,w.props)}function ct(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function ot(w){var W={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(mt){return W[mt]})}var _t=/\/+/g;function dt(w,W){return typeof w=="object"&&w!==null&&w.key!=null?ot(""+w.key):W.toString(36)}function q(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(O,O):(w.status="pending",w.then(function(W){w.status==="pending"&&(w.status="fulfilled",w.value=W)},function(W){w.status==="pending"&&(w.status="rejected",w.reason=W)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function st(w,W,mt,ut,bt){var Xt=typeof w;(Xt==="undefined"||Xt==="boolean")&&(w=null);var Dt=!1;if(w===null)Dt=!0;else switch(Xt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(w.$$typeof){case o:case e:Dt=!0;break;case _:return Dt=w._init,st(Dt(w._payload),W,mt,ut,bt)}}if(Dt)return bt=bt(w),Dt=ut===""?"."+dt(w,0):ut,I(bt)?(mt="",Dt!=null&&(mt=Dt.replace(_t,"$&/")+"/"),st(bt,W,mt,"",function(se){return se})):bt!=null&&(ct(bt)&&(bt=H(bt,mt+(bt.key==null||w&&w.key===bt.key?"":(""+bt.key).replace(_t,"$&/")+"/")+Dt)),W.push(bt)),1;Dt=0;var Rt=ut===""?".":ut+":";if(I(w))for(var Bt=0;Bt<w.length;Bt++)ut=w[Bt],Xt=Rt+dt(ut,Bt),Dt+=st(ut,W,mt,Xt,bt);else if(Bt=T(w),typeof Bt=="function")for(w=Bt.call(w),Bt=0;!(ut=w.next()).done;)ut=ut.value,Xt=Rt+dt(ut,Bt++),Dt+=st(ut,W,mt,Xt,bt);else if(Xt==="object"){if(typeof w.then=="function")return st(q(w),W,mt,ut,bt);throw W=String(w),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function Q(w,W,mt){if(w==null)return w;var ut=[],bt=0;return st(w,ut,"","",function(Xt){return W.call(mt,Xt,bt++)}),ut}function xt(w){if(w._status===-1){var W=w._result,mt=W();mt.then(function(ut){(w._status===0||w._status===-1)&&(w._status=1,w._result=ut,mt.status===void 0&&(mt.status="fulfilled",mt.value=ut))},function(ut){(w._status===0||w._status===-1)&&(w._status=2,w._result=ut,mt.status===void 0&&(mt.status="rejected",mt.reason=ut))}),w._status===-1&&(w._status=0,w._result=mt)}if(w._status===1)return w._result.default;throw w._result}var St=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Gt(w){var W=V.T,mt={};mt.types=W!==null?W.types:null,V.T=mt;try{var ut=w(),bt=V.S;bt!==null&&bt(mt,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(O,St)}catch(Xt){St(Xt)}finally{W!==null&&mt.types!==null&&(W.types=mt.types),V.T=W}}function ne(w){var W=V.T;if(W!==null){var mt=W.types;mt===null?W.types=[w]:mt.indexOf(w)===-1&&mt.push(w)}else Gt(ne.bind(null,w))}var be={map:Q,forEach:function(w,W,mt){Q(w,function(){W.apply(this,arguments)},mt)},count:function(w){var W=0;return Q(w,function(){W++}),W},toArray:function(w){return Q(w,function(W){return W})||[]},only:function(w){if(!ct(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ie.Activity=p,ie.Children=be,ie.Component=P,ie.Fragment=i,ie.Profiler=l,ie.PureComponent=D,ie.StrictMode=r,ie.Suspense=m,ie.ViewTransition=y,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,ie.__COMPILER_RUNTIME={__proto__:null,c:function(w){return V.H.useMemoCache(w)}},ie.addTransitionType=ne,ie.cache=function(w){return function(){return w.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(w,W,mt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ut=S({},w.props),bt=w.key;if(W!=null)for(Xt in W.key!==void 0&&(bt=""+W.key),W)!U.call(W,Xt)||Xt==="key"||Xt==="__self"||Xt==="__source"||Xt==="ref"&&W.ref===void 0||(ut[Xt]=W[Xt]);var Xt=arguments.length-2;if(Xt===1)ut.children=mt;else if(1<Xt){for(var Dt=Array(Xt),Rt=0;Rt<Xt;Rt++)Dt[Rt]=arguments[Rt+2];ut.children=Dt}return C(w.type,bt,ut)},ie.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},ie.createElement=function(w,W,mt){var ut,bt={},Xt=null;if(W!=null)for(ut in W.key!==void 0&&(Xt=""+W.key),W)U.call(W,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(bt[ut]=W[ut]);var Dt=arguments.length-2;if(Dt===1)bt.children=mt;else if(1<Dt){for(var Rt=Array(Dt),Bt=0;Bt<Dt;Bt++)Rt[Bt]=arguments[Bt+2];bt.children=Rt}if(w&&w.defaultProps)for(ut in Dt=w.defaultProps,Dt)bt[ut]===void 0&&(bt[ut]=Dt[ut]);return C(w,Xt,bt)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(w){return{$$typeof:d,render:w}},ie.isValidElement=ct,ie.lazy=function(w){return{$$typeof:_,_payload:{_status:-1,_result:w},_init:xt}},ie.memo=function(w,W){return{$$typeof:g,type:w,compare:W===void 0?null:W}},ie.startTransition=Gt,ie.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},ie.use=function(w){return V.H.use(w)},ie.useActionState=function(w,W,mt){return V.H.useActionState(w,W,mt)},ie.useCallback=function(w,W){return V.H.useCallback(w,W)},ie.useContext=function(w){return V.H.useContext(w)},ie.useDebugValue=function(){},ie.useDeferredValue=function(w,W){return V.H.useDeferredValue(w,W)},ie.useEffect=function(w,W){return V.H.useEffect(w,W)},ie.useEffectEvent=function(w){return V.H.useEffectEvent(w)},ie.useId=function(){return V.H.useId()},ie.useImperativeHandle=function(w,W,mt){return V.H.useImperativeHandle(w,W,mt)},ie.useInsertionEffect=function(w,W){return V.H.useInsertionEffect(w,W)},ie.useLayoutEffect=function(w,W){return V.H.useLayoutEffect(w,W)},ie.useMemo=function(w,W){return V.H.useMemo(w,W)},ie.useOptimistic=function(w,W){return V.H.useOptimistic(w,W)},ie.useReducer=function(w,W,mt){return V.H.useReducer(w,W,mt)},ie.useRef=function(w){return V.H.useRef(w)},ie.useState=function(w){return V.H.useState(w)},ie.useSyncExternalStore=function(w,W,mt){return V.H.useSyncExternalStore(w,W,mt)},ie.useTransition=function(){return V.H.useTransition()},ie.version="19.3.1",ie}var c0;function Gp(){return c0||(c0=1,pd.exports=ZM()),pd.exports}var Li=Gp();const KM=Dy(Li);var md={exports:{}},rl={},gd={exports:{}},_d={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f0;function QM(){return f0||(f0=1,(function(o){function e(q,st){var Q=q.length;q.push(st);t:for(;0<Q;){var xt=Q-1>>>1,St=q[xt];if(0<l(St,st))q[xt]=st,q[Q]=St,Q=xt;else break t}}function i(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var st=q[0],Q=q.pop();if(Q!==st){q[0]=Q;t:for(var xt=0,St=q.length,Gt=St>>>1;xt<Gt;){var ne=2*(xt+1)-1,be=q[ne],w=ne+1,W=q[w];if(0>l(be,Q))w<St&&0>l(W,be)?(q[xt]=W,q[w]=Q,xt=w):(q[xt]=be,q[ne]=Q,xt=ne);else if(w<St&&0>l(W,Q))q[xt]=W,q[w]=Q,xt=w;else break t}}return st}function l(q,st){var Q=q.sortIndex-st.sortIndex;return Q!==0?Q:q.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],g=[],_=1,p=null,y=3,M=!1,T=!1,A=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var st=i(g);st!==null;){if(st.callback===null)r(g);else if(st.startTime<=q)r(g),st.sortIndex=st.expirationTime,e(m,st);else break;st=i(g)}}function Y(q){if(A=!1,D(q),!T)if(i(m)!==null)T=!0,I||(I=!0,ct());else{var st=i(g);st!==null&&dt(Y,st.startTime-q)}}var I=!1,O=-1,V=5,U=-1;function C(){return S?!0:!(o.unstable_now()-U<V)}function H(){if(S=!1,I){var q=o.unstable_now();U=q;var st=!0;try{t:{T=!1,A&&(A=!1,P(O),O=-1),M=!0;var Q=y;try{e:{for(D(q),p=i(m);p!==null&&!(p.expirationTime>q&&C());){var xt=p.callback;if(typeof xt=="function"){p.callback=null,y=p.priorityLevel;var St=xt(p.expirationTime<=q);if(q=o.unstable_now(),typeof St=="function"){p.callback=St,D(q),st=!0;break e}p===i(m)&&r(m),D(q)}else r(m);p=i(m)}if(p!==null)st=!0;else{var Gt=i(g);Gt!==null&&dt(Y,Gt.startTime-q),st=!1}}break t}finally{p=null,y=Q,M=!1}st=void 0}}finally{st?ct():I=!1}}}var ct;if(typeof z=="function")ct=function(){z(H)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,_t=ot.port2;ot.port1.onmessage=H,ct=function(){_t.postMessage(null)}}else ct=function(){x(H,0)};function dt(q,st){O=x(function(){q(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(q){switch(y){case 1:case 2:case 3:var st=3;break;default:st=y}var Q=y;y=st;try{return q()}finally{y=Q}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(q,st){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Q=y;y=q;try{return st()}finally{y=Q}},o.unstable_scheduleCallback=function(q,st,Q){var xt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?xt+Q:xt):Q=xt,q){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Q+St,q={id:_++,callback:st,priorityLevel:q,startTime:Q,expirationTime:St,sortIndex:-1},Q>xt?(q.sortIndex=Q,e(g,q),i(m)===null&&q===i(g)&&(A?(P(O),O=-1):A=!0,dt(Y,Q-xt))):(q.sortIndex=St,e(m,q),T||M||(T=!0,I||(I=!0,ct()))),q},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(q){var st=y;return function(){var Q=y;y=st;try{return q.apply(this,arguments)}finally{y=Q}}}})(_d)),_d}var h0;function JM(){return h0||(h0=1,gd.exports=QM()),gd.exports}var vd={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d0;function $M(){if(d0)return On;d0=1;var o=Gp();function e(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,p,y){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:_,containerInfo:p,implementation:y}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,On.browser=function(_){return{$$typeof:f,_reason:_}},On.createPortal=function(_,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(_,p,null,y)},On.flushSync=function(_){var p=m.T,y=r.p;try{if(m.T=null,r.p=2,_)return _()}finally{m.T=p,r.p=y,r.d.f()}},On.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(_,p))},On.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},On.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var y=p.as,M=g(y,p.crossOrigin),T=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?r.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:A}):y==="script"&&r.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},On.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=g(p.as,p.crossOrigin);r.d.M(_,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(_)},On.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,M=g(y,p.crossOrigin);r.d.L(_,y,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},On.preloadModule=function(_,p){if(typeof _=="string")if(p){var y=g(p.as,p.crossOrigin);r.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(_)},On.requestFormReset=function(_){r.d.r(_)},On.unstable_batchedUpdates=function(_,p){return _(p)},On.useFormState=function(_,p,y){return m.H.useFormState(_,p,y)},On.useFormStatus=function(){return m.H.useHostTransitionStatus()},On.version="19.3.1",On}var p0;function tE(){if(p0)return vd.exports;p0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),vd.exports=$M(),vd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m0;function eE(){if(m0)return rl;m0=1;var o=JM(),e=Gp(),i=tE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return m(u),t;if(c===s)return m(u),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=c;else{for(var v=!1,E=u.child;E;){if(E===a){v=!0,a=u,s=c;break}if(E===s){v=!0,s=u,a=c;break}E=E.sibling}if(!v){for(E=c.child;E;){if(E===a){v=!0,a=c,s=u;break}if(E===s){v=!0,s=c,a=u;break}E=E.sibling}if(!v)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,s,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,s,u,c))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=y(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,P=null;function z(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function D(t,n,a){return t===a?(P=t,!1):t===n?(P!==null&&(x=t),!0):!1}function Y(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var c=n;c;c=a(c))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,V=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),ct=Symbol.for("react.strict_mode"),ot=Symbol.for("react.profiler"),_t=Symbol.for("react.consumer"),dt=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Gt=Symbol.for("react.activity"),ne=Symbol.for("react.legacy_hidden"),be=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),mt=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function Xt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case ot:return"Profiler";case ct:return"StrictMode";case st:return"Suspense";case Q:return"SuspenseList";case Gt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case dt:return t.displayName||"Context";case _t:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:Xt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Xt(t(n))}catch{}}return null}var Dt=Array.isArray,Rt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},F=[],fn=-1;function re(t){return{current:t}}function Kt(t){0>fn||(t.current=F[fn],F[fn]=null,fn--)}function Ct(t,n){fn++,F[fn]=t.current,t.current=n}var Se=re(null),jt=re(null),N=re(null),b=re(null);function et(t,n){switch(Ct(N,n),Ct(jt,t),Ct(Se,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?gv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=gv(n),t=_v(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Kt(Se),Ct(Se,t)}function gt(){Kt(Se),Kt(jt),Kt(N)}function yt(t){var n=t.memoizedState;n!==null&&(Ir._currentValue=n.memoizedState,Ct(b,t)),n=Se.current;var a=_v(n,t.type);n!==a&&(Ct(jt,t),Ct(Se,a))}function pt(t){jt.current===t&&(Kt(Se),Kt(jt)),b.current===t&&(Kt(b),Ir._currentValue=se)}var qt,Lt;function Pt(t){if(qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);qt=n&&n[1]||"",Lt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qt+t+Lt}var ge=!1;function Et(t,n){if(!t||ge)return"";ge=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var ht=function(){throw Error()};if(Object.defineProperty(ht.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ht,[])}catch(wt){var X=wt}Reflect.construct(t,[],ht)}else{try{ht.call()}catch(wt){X=wt}ht=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ht=!0,new t}finally{ht&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){X=wt}(ht=t())&&typeof ht.catch=="function"&&ht.catch(function(){})}}catch(wt){if(wt&&X&&typeof wt.stack=="string")return[wt.stack,X.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),v=c[0],E=c[1];if(v&&E){var L=v.split(`
`),j=E.split(`
`);for(u=s=0;s<L.length&&!L[s].includes("DetermineComponentFrameRoot");)s++;for(;u<j.length&&!j[u].includes("DetermineComponentFrameRoot");)u++;if(s===L.length||u===j.length)for(s=L.length-1,u=j.length-1;1<=s&&0<=u&&L[s]!==j[u];)u--;for(;1<=s&&0<=u;s--,u--)if(L[s]!==j[u]){if(s!==1||u!==1)do if(s--,u--,0>u||L[s]!==j[u]){var nt=`
`+L[s].replace(" at new "," at ");return t.displayName&&nt.includes("<anonymous>")&&(nt=nt.replace("<anonymous>",t.displayName)),nt}while(1<=s&&0<=u);break}}}finally{ge=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Pt(a):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return Pt(t.type);case 16:return Pt("Lazy");case 13:return t.child!==n&&n!==null?Pt("Suspense Fallback"):Pt("Suspense");case 19:return Pt("SuspenseList");case 0:case 15:return Et(t.type,!1);case 11:return Et(t.type.render,!1);case 1:return Et(t.type,!0);case 31:return Pt("Activity");case 30:return Pt("ViewTransition");default:return""}}function Jt(t){try{var n="",a=null;do n+=Vt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var te=Object.prototype.hasOwnProperty,Ht=o.unstable_scheduleCallback,me=o.unstable_cancelCallback,le=o.unstable_shouldYield,Ie=o.unstable_requestPaint,G=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,lt=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,It=o.unstable_LowPriority,oe=o.unstable_IdlePriority,Ze=o.log,_n=o.unstable_setDisableYieldValue,Ae=null,Ye=null;function vn(t){if(typeof Ze=="function"&&_n(t),Ye&&typeof Ye.setStrictMode=="function")try{Ye.setStrictMode(Ae,t)}catch{}}var Pn=Math.clz32?Math.clz32:po,bl=Math.log,ta=Math.LN2;function po(t){return t>>>=0,t===0?32:31-(bl(t)/ta|0)|0}var gs=256,_s=262144,ea=4194304;function Bi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function na(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,c=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~c,s!==0?u=Bi(s):(v&=E,v!==0?u=Bi(v):a||(a=E&~t,a!==0&&(u=Bi(a))))):(E=s&~c,E!==0?u=Bi(E):v!==0?u=Bi(v):a||(a=s&~t,a!==0&&(u=Bi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Ua(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function mo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Pn(a),u=1<<s;n|=t[s],a&=~u}return n}function Hc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Al(){var t=ea;return ea<<=1,(ea&62914560)===0&&(ea=4194304),t}function go(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function vs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gc(t,n,a,s,u,c){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,L=t.expirationTimes,j=t.hiddenUpdates;for(a=v&~a;0<a;){var nt=31-Pn(a),ht=1<<nt;E[nt]=0,L[nt]=-1;var X=j[nt];if(X!==null)for(j[nt]=null,nt=0;nt<X.length;nt++){var tt=X[nt];tt!==null&&(tt.lane&=-536870913)}a&=~ht}s!==0&&Rl(t,s,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(v&~n))}function Rl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Pn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function R(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Pn(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function Z(t,n){var a=n&-n;return a=(a&42)!==0?1:at(a),(a&(t.suspendedLanes|n))!==0?0:a}function at(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function rt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=Bt.p;return t!==0?t:(t=window.event,t===void 0?32:t0(t.type))}function Mt(t,n){var a=Bt.p;try{return Bt.p=t,n()}finally{Bt.p=a}}var At=Math.random().toString(36).slice(2),Tt="__reactFiber$"+At,Ut="__reactProps$"+At,Qt="__reactContainer$"+At,ee="__reactEvents$"+At,Zt="__reactListeners$"+At,Re="__reactHandles$"+At,De="__reactResources$"+At,ke="__reactMarker$"+At,Ge="__reactLoad$"+At;function _e(t){delete t[Tt],delete t[Ut],delete t[Zt],delete t[Re]}function Yt(t){var n;if(n=t[Tt])return n;for(var a=t.parentNode;a;){if(n=a[Qt]||a[Tt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Ov(t);t!==null;){if(a=t[Tt])return a;t=Ov(t)}return n}t=a,a=t.parentNode}return null}function Ke(t){if(t=t[Tt]||t[Qt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function yn(t){var n=t[De];return n||(n=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function We(t){t[ke]=!0}function zn(t){t[Ge]=void 0}var Na=new Set,Ve={};function sn(t,n){hn(t,n),hn(t+"Capture",n)}function hn(t,n){for(Ve[t]=n,t=0;t<n.length;t++)Na.add(n[t])}var Rn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},tr={};function ia(t){return te.call(tr,t)?!0:te.call(Cn,t)?!1:Rn.test(t)?tr[t]=!0:(Cn[t]=!0,!1)}var Ue=!1;function nm(){var t=Ue;return Ue=!1,t}function Cl(t,n,a){if(ia(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function wl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function aa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ei(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function im(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function dx(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,c.call(this,v)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Vc(t){if(!t._valueTracker){var n=im(t)?"checked":"value";t._valueTracker=dx(t,n,""+t[n])}}function am(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=im(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var px=/[\n"\\]/g;function fi(t){return t.replace(px,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xc(t,n,a,s,u,c,v,E){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ei(n)):t.value!==""+ei(n)&&(t.value=""+ei(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?kc(t,ei(t.value)):kc(t,ei(n)):a!=null?kc(t,ei(a)):s!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ei(E):t.removeAttribute("name")}function sm(t,n,a,s,u,c,v,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Vc(t);return}a=a!=null?""+ei(a):"",n=n!=null?""+ei(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),Vc(t)}function kc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function er(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ei(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function rm(t,n,a){if(n!=null&&(n=""+ei(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ei(a):""}function om(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Dt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ei(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Vc(t)}function nr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var mx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function lm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||mx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function um(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ue=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(lm(t,u,s),Ue=!0)}else for(var c in n)n.hasOwnProperty(c)&&lm(t,c,n[c])}function jc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),_x=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dl(t){return _x.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var qc=null;function Yc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ir=null,ar=null;function cm(t){var n=Ke(t);if(n&&(t=n.stateNode)){var a=t[Ut]||null;t:switch(t=n.stateNode,n.type){case"input":if(Xc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[Ut]||null;if(!u)throw Error(r(90));Xc(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&am(s)}break t;case"textarea":rm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&er(t,!!a.multiple,n,!1)}}}var Wc=!1;function fm(t,n,a){if(Wc)return t(n,a);Wc=!0;try{var s=t(n);return s}finally{if(Wc=!1,(ir!==null||ar!==null)&&(Du(),ir&&(n=ir,t=ar,ar=ir=null,cm(n),t)))for(n=0;n<t.length;n++)cm(t[n])}}function _o(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ut]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zc=!1;if(sa)try{var vo={};Object.defineProperty(vo,"passive",{get:function(){Zc=!0}}),window.addEventListener("test",vo,vo),window.removeEventListener("test",vo,vo)}catch{Zc=!1}var La=null,Kc=null,Ul=null;function hm(){if(Ul)return Ul;var t,n=Kc,a=n.length,s,u="value"in La?La.value:La.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var v=a-t;for(s=1;s<=v&&n[a-s]===u[c-s];s++);return Ul=u.slice(t,1<s?1-s:void 0)}function Nl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ll(){return!0}function dm(){return!1}function Gn(t){function n(a,s,u,c,v){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=c,this.target=v,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ll:dm,this.isPropagationStopped=dm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ll)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ll)},persist:function(){},isPersistent:Ll}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ol=Gn(Oa),yo=O({},Oa,{view:0,detail:0}),vx=Gn(yo),Qc,Jc,xo,Pl=O({},yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==xo&&(xo&&t.type==="mousemove"?(Qc=t.screenX-xo.screenX,Jc=t.screenY-xo.screenY):Jc=Qc=0,xo=t),Qc)},movementY:function(t){return"movementY"in t?t.movementY:Jc}}),pm=Gn(Pl),yx=O({},Pl,{dataTransfer:0}),xx=Gn(yx),Sx=O({},yo,{relatedTarget:0}),$c=Gn(Sx),Mx=O({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ex=Gn(Mx),Tx=O({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),bx=Gn(Tx),Ax=O({},Oa,{data:0}),mm=Gn(Ax),Rx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Cx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Dx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=wx[t])?!!n[t]:!1}function tf(){return Dx}var Ux=O({},yo,{key:function(t){if(t.key){var n=Rx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Nl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Cx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Nl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Nl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Nx=Gn(Ux),Lx=O({},Pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gm=Gn(Lx),Ox=O({},Oa,{submitter:0}),Px=Gn(Ox),zx=O({},yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),Ix=Gn(zx),Bx=O({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fx=Gn(Bx),Hx=O({},Pl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Gx=Gn(Hx),Vx=O({},Oa,{newState:0,oldState:0,source:0}),Xx=Gn(Vx),kx=[9,13,27,32],ef=sa&&"CompositionEvent"in window,So=null;sa&&"documentMode"in document&&(So=document.documentMode);var jx=sa&&"TextEvent"in window&&!So,_m=sa&&(!ef||So&&8<So&&11>=So),vm=" ",ym=!1;function xm(t,n){switch(t){case"keyup":return kx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var sr=!1;function qx(t,n){switch(t){case"compositionend":return Sm(n);case"keypress":return n.which!==32?null:(ym=!0,vm);case"textInput":return t=n.data,t===vm&&ym?null:t;default:return null}}function Yx(t,n){if(sr)return t==="compositionend"||!ef&&xm(t,n)?(t=hm(),Ul=Kc=La=null,sr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return _m&&n.locale!=="ko"?null:n.data;default:return null}}var Wx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Wx[t.type]:n==="textarea"}function Em(t,n,a,s){ir?ar?ar.push(s):ar=[s]:ir=s,n=zu(n,"onChange"),0<n.length&&(a=new Ol("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Mo=null,Eo=null;function Zx(t){cv(t,0)}function zl(t){var n=Me(t);if(am(n))return t}function Tm(t,n){if(t==="change")return n}var bm=!1;if(sa){var nf;if(sa){var af="oninput"in document;if(!af){var Am=document.createElement("div");Am.setAttribute("oninput","return;"),af=typeof Am.oninput=="function"}nf=af}else nf=!1;bm=nf&&(!document.documentMode||9<document.documentMode)}function Rm(){Mo&&(Mo.detachEvent("onpropertychange",Cm),Eo=Mo=null)}function Cm(t){if(t.propertyName==="value"&&zl(Eo)){var n=[];Em(n,Eo,t,Yc(t)),fm(Zx,n)}}function Kx(t,n,a){t==="focusin"?(Rm(),Mo=n,Eo=a,Mo.attachEvent("onpropertychange",Cm)):t==="focusout"&&Rm()}function Qx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return zl(Eo)}function Jx(t,n){if(t==="click")return zl(n)}function $x(t,n){if(t==="input"||t==="change")return zl(n)}function tS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:tS;function To(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!te.call(n,u)||!ni(t[u],n[u]))return!1}return!0}function sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function wm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Dm(t,n){var a=wm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=wm(a)}}function Um(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Um(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Nm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=sf(t.document)}return n}function rf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var eS=sa&&"documentMode"in document&&11>=document.documentMode,rr=null,of=null,bo=null,lf=!1;function Lm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||rr==null||rr!==sf(s)||(s=rr,"selectionStart"in s&&rf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),bo&&To(bo,s)||(bo=s,s=zu(of,"onSelect"),0<s.length&&(n=new Ol("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=rr)))}function ys(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var or={animationend:ys("Animation","AnimationEnd"),animationiteration:ys("Animation","AnimationIteration"),animationstart:ys("Animation","AnimationStart"),transitionrun:ys("Transition","TransitionRun"),transitionstart:ys("Transition","TransitionStart"),transitioncancel:ys("Transition","TransitionCancel"),transitionend:ys("Transition","TransitionEnd")},uf={},Om={};sa&&(Om=document.createElement("div").style,"AnimationEvent"in window||(delete or.animationend.animation,delete or.animationiteration.animation,delete or.animationstart.animation),"TransitionEvent"in window||delete or.transitionend.transition);function xs(t){if(uf[t])return uf[t];if(!or[t])return t;var n=or[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Om)return uf[t]=n[a];return t}var Pm=xs("animationend"),zm=xs("animationiteration"),Im=xs("animationstart"),nS=xs("transitionrun"),iS=xs("transitionstart"),aS=xs("transitioncancel"),Bm=xs("transitionend"),Fm=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function Ti(t,n){Fm.set(t,n),sn(n,[t])}var sS=0;function ra(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ci.identifierPrefix;var a=sS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Hm(t){if(t==null||typeof t=="string")return t;var n=null,a=Rr;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function oa(t,n){return t=Hm(t),n=Hm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Il=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],lr=0,ff=0;function Bl(){for(var t=lr,n=ff=lr=0;n<t;){var a=hi[n];hi[n++]=null;var s=hi[n];hi[n++]=null;var u=hi[n];hi[n++]=null;var c=hi[n];if(hi[n++]=null,s!==null&&u!==null){var v=s.pending;v===null?u.next=u:(u.next=v.next,v.next=u),s.pending=u}c!==0&&Gm(a,u,c)}}function Fl(t,n,a,s){hi[lr++]=t,hi[lr++]=n,hi[lr++]=a,hi[lr++]=s,ff|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function hf(t,n,a,s){return Fl(t,n,a,s),Hl(t)}function Ss(t,n){return Fl(t,null,null,n),Hl(t)}function Gm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-Pn(a),t=c.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),c):null}function Hl(t){if(50<Yo)throw Yo=0,wu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ur={};function rS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,a,s){return new rS(t,n,a,s)}function df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function la(t,n){var a=t.alternate;return a===null?(a=qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Vm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Gl(t,n,a,s,u,c){var v=0;if(s=t,typeof s=="function")df(s)&&(v=1);else if(typeof s=="string")v=OM(t,a,Se.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Gt:return t=qn(31,a,n,u),t.elementType=Gt,t.lanes=c,t;case H:return Ms(a.children,u,c,n);case ct:v=8,u|=24;break;case ot:return t=qn(12,a,n,u|2),t.elementType=ot,t.lanes=c,t;case st:return t=qn(13,a,n,u),t.elementType=st,t.lanes=c,t;case Q:return t=qn(19,a,n,u),t.elementType=Q,t.lanes=c,t;case ne:case w:return t=u|32,t=qn(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case dt:v=10;break t;case _t:v=9;break t;case q:v=11;break t;case xt:v=14;break t;case St:v=16,s=null;break t}v=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=qn(v,a,n,u),n.elementType=t,n.type=s,n.lanes=c,n}function Ms(t,n,a,s){return t=qn(7,t,s,n),t.lanes=a,t}function pf(t,n,a){return t=qn(6,t,null,n),t.lanes=a,t}function Xm(t){var n=qn(18,null,null,0);return n.stateNode=t,n}function mf(t,n,a){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var km=new WeakMap;function di(t,n){if(typeof t=="object"&&t!==null){var a=km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Jt(n)},km.set(t,n),n)}return{value:t,source:n,stack:Jt(n)}}var cr=[],fr=0,Vl=null,Ao=0,pi=[],mi=0,Pa=null,Hi=1,Gi="";function ua(t,n){cr[fr++]=Ao,cr[fr++]=Vl,Vl=t,Ao=n}function jm(t,n,a){pi[mi++]=Hi,pi[mi++]=Gi,pi[mi++]=Pa,Pa=t;var s=Hi;t=Gi;var u=32-Pn(s)-1;s&=~(1<<u),a+=1;var c=32-Pn(n)+u;if(30<c){var v=u-u%5;c=(s&(1<<v)-1).toString(32),s>>=v,u-=v,Hi=1<<32-Pn(n)+u|a<<u|s,Gi=c+t}else Hi=1<<c|a<<u|s,Gi=t}function Xl(t){t.return!==null&&(ua(t,1),jm(t,1,0))}function gf(t){for(;t===Vl;)Vl=cr[--fr],cr[fr]=null,Ao=cr[--fr],cr[fr]=null;for(;t===Pa;)Pa=pi[--mi],pi[mi]=null,Gi=pi[--mi],pi[mi]=null,Hi=pi[--mi],pi[mi]=null}function qm(t,n){pi[mi++]=Hi,pi[mi++]=Gi,pi[mi++]=Pa,Hi=n.id,Gi=n.overflow,Pa=t}var xn=null,je=null,pe=!1,za=null,gi=!1,_f=Error(r(519));function Ia(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ro(di(n,t)),_f}function Ym(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Tt]=t,n[Ut]=s,a){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(a=0;a<Zo.length;a++)ye(Zo[a],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),sm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),om(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||pv(n.textContent,a)?(s.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),s.onScroll!=null&&ye("scroll",n),s.onScrollEnd!=null&&ye("scrollend",n),s.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||Ia(t,!0)}function kl(t){for(xn=t.return;xn;)switch(xn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:xn=xn.return}}function hr(t){if(t!==xn)return!1;if(!pe)return kl(t),pe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Yh(t.type,t.memoizedProps)),a=!a),a&&je&&Ia(t),kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));je=Lv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));je=Lv(t)}else n===27?(n=je,$a(t.type)?(t=nd,nd=null,je=t):je=n):je=xn?vi(t.stateNode.nextSibling):null;return!0}function Es(){je=xn=null,pe=!1}function vf(){var t=za;return t!==null&&(Zn===null?Zn=t:Zn.push.apply(Zn,t),za=null),t}function Ro(t){za===null?za=[t]:za.push(t)}var yf=re(null),Ts=null,ca=null;function Ba(t,n,a){Ct(yf,n._currentValue),n._currentValue=a}function fa(t){t._currentValue=yf.current,Kt(yf)}function jl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function xf(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var v=u.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=u;for(var L=0;L<n.length;L++)if(E.context===n[L]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),jl(c.return,a,t),s||(v=null);break t}c=E.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(r(341));v.lanes|=a,c=v.alternate,c!==null&&(c.lanes|=a),jl(v,a,t),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),jl(u.return,a,t),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function bs(t,n,a,s){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(r(387));if(v=v.memoizedProps,v!==null){var E=u.type;ni(u.pendingProps.value,v.value)||(t!==null?t.push(E):t=[E])}}else if(u===b.current){if(v=u.alternate,v===null)throw Error(r(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Ir):t=[Ir])}u=u.return}return t!==null&&xf(n,t,a,s),n.flags|=262144,t!==null}function ql(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function As(t){Ts=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return Wm(Ts,t)}function Yl(t,n){return Ts===null&&As(t),Wm(t,n)}function Wm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ca===null){if(t===null)throw Error(r(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return a}var oS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},lS=o.unstable_scheduleCallback,uS=o.unstable_NormalPriority,rn={$$typeof:dt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Sf(){return{controller:new oS,data:new Map,refCount:0}}function Co(t){t.refCount--,t.refCount===0&&lS(uS,function(){t.controller.abort()})}function Zm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var wo=null;function cS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Do=null,Mf=0,Rs=0,dr=null;function fS(t,n){if(Do===null){var a=Do=[];Mf=0,Rs=Bh(),dr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Mf++,n.then(Km,Km),n}function Km(){if(--Mf===0&&(wo=null,Do!==null)){dr!==null&&(dr.status="fulfilled");var t=Do;Do=null,Rs=0,dr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function hS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var Qm=Rt.S;Rt.S=function(t,n){if(X_=G(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&fS(t,n),wo!==null)for(var a=Ur;a!==null;)Zm(a,wo),a=a.next;if(a=t.types,a!==null){for(var s=Ur;s!==null;)Zm(s,a),s=s.next;if(Rs!==0){s=wo,s===null&&(s=wo=[]);for(var u=0;u<a.length;u++){var c=a[u];s.indexOf(c)===-1&&s.push(c)}}}Qm!==null&&Qm(t,n)};var Cs=re(null);function Ef(){var t=Cs.current;return t!==null?t:Xe.pooledCache}function Wl(t,n){n===null?Ct(Cs,Cs.current):Ct(Cs,n.pool)}function Jm(){var t=Ef();return t===null?null:{parent:rn._currentValue,pool:t}}var pr=Error(r(460)),Tf=Error(r(474)),Zl=Error(r(542)),Kl={then:function(){}};function $m(t){return t=t.status,t==="fulfilled"||t==="rejected"}function tg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ng(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ng(t),t}throw Ds=n,pr}}function ws(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ds=a,pr):a}}var Ds=null;function eg(){if(Ds===null)throw Error(r(459));var t=Ds;return Ds=null,t}function ng(t){if(t===pr||t===Zl)throw Error(r(483))}var mr=null,Uo=0;function Ql(t){var n=Uo;return Uo+=1,mr===null&&(mr=[]),tg(mr,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Jl(t,n){throw n.$$typeof===V?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function ig(t){function n(k,B){if(t){var J=k.deletions;J===null?(k.deletions=[B],k.flags|=16):J.push(B)}}function a(k,B){if(!t)return null;for(;B!==null;)n(k,B),B=B.sibling;return null}function s(k){for(var B=new Map;k!==null;)k.key===null?B.set(k.index,k):B.set(k.key,k),k=k.sibling;return B}function u(k,B){return k=la(k,B),k.index=0,k.sibling=null,k}function c(k,B,J){return k.index=J,t?(J=k.alternate,J!==null?(J=J.index,J<B?(k.flags|=2,B):J):(k.flags|=134217730,B)):(k.flags|=1048576,B)}function v(k){return t&&k.alternate===null&&(k.flags|=134217730),k}function E(k,B,J,ft){return B===null||B.tag!==6?(B=pf(J,k.mode,ft),B.return=k,B):(B=u(B,J),B.return=k,B)}function L(k,B,J,ft){var Ft=J.type;return Ft===H?(k=nt(k,B,J.props.children,ft,J.key),Fa(k,J),k):B!==null&&(B.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&ws(Ft)===B.type)?(B=u(B,J.props),Fa(B,J),B.return=k,B):(B=Gl(J.type,J.key,J.props,null,k.mode,ft),Fa(B,J),B.return=k,B)}function j(k,B,J,ft){return B===null||B.tag!==4||B.stateNode.containerInfo!==J.containerInfo||B.stateNode.implementation!==J.implementation?(B=mf(J,k.mode,ft),B.return=k,B):(B=u(B,J.children||[]),B.return=k,B)}function nt(k,B,J,ft,Ft){return B===null||B.tag!==7?(B=Ms(J,k.mode,ft,Ft),B.return=k,B):(B=u(B,J),B.return=k,B)}function ht(k,B,J){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=pf(""+B,k.mode,J),B.return=k,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case U:return J=Gl(B.type,B.key,B.props,null,k.mode,J),Fa(J,B),J.return=k,J;case C:return B=mf(B,k.mode,J),B.return=k,B;case St:return B=ws(B),ht(k,B,J)}if(Dt(B)||ut(B))return B=Ms(B,k.mode,J,null),B.return=k,B;if(typeof B.then=="function")return ht(k,Ql(B),J);if(B.$$typeof===dt)return ht(k,Yl(k,B),J);Jl(k,B)}return null}function X(k,B,J,ft){var Ft=B!==null?B.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ft!==null?null:E(k,B,""+J,ft);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case U:return J.key===Ft?L(k,B,J,ft):null;case C:return J.key===Ft?j(k,B,J,ft):null;case St:return J=ws(J),X(k,B,J,ft)}if(Dt(J)||ut(J))return Ft!==null?null:nt(k,B,J,ft,null);if(typeof J.then=="function")return X(k,B,Ql(J),ft);if(J.$$typeof===dt)return X(k,B,Yl(k,J),ft);Jl(k,J)}return null}function tt(k,B,J,ft,Ft){if(typeof ft=="string"&&ft!==""||typeof ft=="number"||typeof ft=="bigint")return k=k.get(J)||null,E(B,k,""+ft,Ft);if(typeof ft=="object"&&ft!==null){switch(ft.$$typeof){case U:return k=k.get(ft.key===null?J:ft.key)||null,L(B,k,ft,Ft);case C:return k=k.get(ft.key===null?J:ft.key)||null,j(B,k,ft,Ft);case St:return ft=ws(ft),tt(k,B,J,ft,Ft)}if(Dt(ft)||ut(ft))return k=k.get(J)||null,nt(B,k,ft,Ft,null);if(typeof ft.then=="function")return tt(k,B,J,Ql(ft),Ft);if(ft.$$typeof===dt)return tt(k,B,J,Yl(B,ft),Ft);Jl(B,ft)}return null}function wt(k,B,J,ft){for(var Ft=null,Te=null,Wt=B,$t=B=0,un=null;Wt!==null&&$t<J.length;$t++){Wt.index>$t?(un=Wt,Wt=null):un=Wt.sibling;var we=X(k,Wt,J[$t],ft);if(we===null){Wt===null&&(Wt=un);break}t&&Wt&&we.alternate===null&&n(k,Wt),B=c(we,B,$t),Te===null?Ft=we:Te.sibling=we,Te=we,Wt=un}if($t===J.length)return a(k,Wt),pe&&ua(k,$t),Ft;if(Wt===null){for(;$t<J.length;$t++)Wt=ht(k,J[$t],ft),Wt!==null&&(B=c(Wt,B,$t),Te===null?Ft=Wt:Te.sibling=Wt,Te=Wt);return pe&&ua(k,$t),Ft}for(Wt=s(Wt);$t<J.length;$t++)un=tt(Wt,k,$t,J[$t],ft),un!==null&&(t&&(we=un.alternate,we!==null&&Wt.delete(we.key===null?$t:we.key)),B=c(un,B,$t),Te===null?Ft=un:Te.sibling=un,Te=un);return t&&Wt.forEach(function(as){return n(k,as)}),pe&&ua(k,$t),Ft}function kt(k,B,J,ft){if(J==null)throw Error(r(151));for(var Ft=null,Te=null,Wt=B,$t=B=0,un=null,we=J.next();Wt!==null&&!we.done;$t++,we=J.next()){Wt.index>$t?(un=Wt,Wt=null):un=Wt.sibling;var as=X(k,Wt,we.value,ft);if(as===null){Wt===null&&(Wt=un);break}t&&Wt&&as.alternate===null&&n(k,Wt),B=c(as,B,$t),Te===null?Ft=as:Te.sibling=as,Te=as,Wt=un}if(we.done)return a(k,Wt),pe&&ua(k,$t),Ft;if(Wt===null){for(;!we.done;$t++,we=J.next())we=ht(k,we.value,ft),we!==null&&(B=c(we,B,$t),Te===null?Ft=we:Te.sibling=we,Te=we);return pe&&ua(k,$t),Ft}for(Wt=s(Wt);!we.done;$t++,we=J.next())we=tt(Wt,k,$t,we.value,ft),we!==null&&(t&&(un=we.alternate,un!==null&&Wt.delete(un.key===null?$t:un.key)),B=c(we,B,$t),Te===null?Ft=we:Te.sibling=we,Te=we);return t&&Wt.forEach(function(qM){return n(k,qM)}),pe&&ua(k,$t),Ft}function ce(k,B,J,ft){if(typeof J=="object"&&J!==null&&J.type===H&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case U:t:{for(var Ft=J.key;B!==null;){if(B.key===Ft){if(Ft=J.type,Ft===H){if(B.tag===7){a(k,B.sibling),ft=u(B,J.props.children),Fa(ft,J),ft.return=k,k=ft;break t}}else if(B.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&ws(Ft)===B.type){a(k,B.sibling),ft=u(B,J.props),Fa(ft,J),ft.return=k,k=ft;break t}a(k,B);break}else n(k,B);B=B.sibling}J.type===H?(ft=Ms(J.props.children,k.mode,ft,J.key),Fa(ft,J),ft.return=k,k=ft):(ft=Gl(J.type,J.key,J.props,null,k.mode,ft),Fa(ft,J),ft.return=k,k=ft)}return v(k);case C:t:{for(Ft=J.key;B!==null;){if(B.key===Ft)if(B.tag===4&&B.stateNode.containerInfo===J.containerInfo&&B.stateNode.implementation===J.implementation){a(k,B.sibling),ft=u(B,J.children||[]),ft.return=k,k=ft;break t}else{a(k,B);break}else n(k,B);B=B.sibling}ft=mf(J,k.mode,ft),ft.return=k,k=ft}return v(k);case St:return J=ws(J),ce(k,B,J,ft)}if(Dt(J))return wt(k,B,J,ft);if(ut(J)){if(Ft=ut(J),typeof Ft!="function")throw Error(r(150));return J=Ft.call(J),kt(k,B,J,ft)}if(typeof J.then=="function")return ce(k,B,Ql(J),ft);if(J.$$typeof===dt)return ce(k,B,Yl(k,J),ft);Jl(k,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,B!==null&&B.tag===6?(a(k,B.sibling),ft=u(B,J),ft.return=k,k=ft):(a(k,B),ft=pf(J,k.mode,ft),ft.return=k,k=ft),v(k)):a(k,B)}return function(k,B,J,ft){try{Uo=0;var Ft=ce(k,B,J,ft);return mr=null,Ft}catch(Wt){if(Wt===pr||Wt===Zl)throw Wt;var Te=qn(29,Wt,null,k.mode);return Te.lanes=ft,Te.return=k,Te}finally{}}}var Us=ig(!0),ag=ig(!1),Ha=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ne&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=Hl(t),Gm(t,null,a),n}return Fl(t,s,n,a),Hl(t)}function No(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,R(t,a)}}function Rf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=v:c=c.next=v,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Cf=!1;function Lo(){if(Cf){var t=dr;if(t!==null)throw t}}function Oo(t,n,a,s){Cf=!1;var u=t.updateQueue;Ha=!1;var c=u.firstBaseUpdate,v=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var L=E,j=L.next;L.next=null,v===null?c=j:v.next=j,v=L;var nt=t.alternate;nt!==null&&(nt=nt.updateQueue,E=nt.lastBaseUpdate,E!==v&&(E===null?nt.firstBaseUpdate=j:E.next=j,nt.lastBaseUpdate=L))}if(c!==null){var ht=u.baseState;v=0,nt=j=L=null,E=c;do{var X=E.lane&-536870913,tt=X!==E.lane;if(tt?(Ee&X)===X:(s&X)===X){X!==0&&X===Rs&&(Cf=!0),nt!==null&&(nt=nt.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var wt=t,kt=E;X=n;var ce=a;switch(kt.tag){case 1:if(wt=kt.payload,typeof wt=="function"){ht=wt.call(ce,ht,X);break t}ht=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=kt.payload,X=typeof wt=="function"?wt.call(ce,ht,X):wt,X==null)break t;ht=O({},ht,X);break t;case 2:Ha=!0}}X=E.callback,X!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=u.callbacks,tt===null?u.callbacks=[X]:tt.push(X))}else tt={lane:X,tag:E.tag,payload:E.payload,callback:E.callback,next:null},nt===null?(j=nt=tt,L=ht):nt=nt.next=tt,v|=X;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;tt=E,E=tt.next,tt.next=null,u.lastBaseUpdate=tt,u.shared.pending=null}}while(!0);nt===null&&(L=ht),u.baseState=L,u.firstBaseUpdate=j,u.lastBaseUpdate=nt,c===null&&(u.shared.lanes=0),Za|=v,t.lanes=v,t.memoizedState=ht}}function sg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function rg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)sg(a[t],n)}var Xa=re(null),$l=re(0);function og(t,n){t=ga,Ct($l,t),Ct(Xa,n),ga=t|n.baseLanes}function wf(){Ct($l,ga),Ct(Xa,Xa.current)}function Df(){ga=$l.current,Kt(Xa),Kt($l)}var Dn=re(null),In=null;function ka(t){var n=t.alternate;Ct(Un,Un.current&1),Ct(Dn,t),In===null&&(n===null||Xa.current!==null||n.memoizedState!==null)&&(In=t)}function Uf(t){Ct(Un,Un.current),Ct(Dn,t),In===null&&(In=t)}function lg(t){t.tag===22?(Ct(Un,Un.current),Ct(Dn,t),In===null&&(In=t)):ja()}function ja(){Ct(Un,Un.current),Ct(Dn,Dn.current)}function ii(t){Kt(Dn),In===t&&(In=null),Kt(Un)}var Un=re(0);function Po(t,n){Ct(Dn,Dn.current),Ct(Un,n)}function Nf(t){Kt(Un),Kt(Dn),In===t&&(In=null)}function tu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ha=0,ue=null,Be=null,on=null,eu=!1,gr=!1,Ns=!1,nu=0,zo=0,_r=null,dS=0;function tn(){throw Error(r(321))}function Lf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ni(t[a],n[a]))return!1;return!0}function Of(t,n,a,s,u,c){return ha=c,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=t===null||t.memoizedState===null?jg:qg,Ns=!1,c=a(s,u),Ns=!1,gr&&(c=cg(n,a,s,u)),ug(t),c}function ug(t){Rt.H=uu;var n=Be!==null&&Be.next!==null;if(ha=0,on=Be=ue=null,eu=!1,zo=0,_r=null,n)throw Error(r(300));t===null||ln||(t=t.dependencies,t!==null&&ql(t)&&(ln=!0))}function cg(t,n,a,s){ue=t;var u=0;do{if(gr&&(_r=null),zo=0,gr=!1,25<=u)throw Error(r(301));if(u+=1,on=Be=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Rt.H=SS,c=n(a,s)}while(gr);return c}function pS(){var t=Rt.H,n=t.useState()[0];return n=typeof n.then=="function"?Io(n):n,t=t.useState()[0],(Be!==null?Be.memoizedState:null)!==t&&(ue.flags|=1024),n}function Pf(){var t=nu!==0;return nu=0,t}function zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(eu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}eu=!1}ha=0,on=Be=ue=null,gr=!1,zo=nu=0,_r=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?ue.memoizedState=on=t:on=on.next=t,on}function an(){if(Be===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=Be.next;var n=on===null?ue.memoizedState:on.next;if(n!==null)on=n,Be=t;else{if(t===null)throw ue.alternate===null?Error(r(467)):Error(r(310));Be=t,t={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},on===null?ue.memoizedState=on=t:on=on.next=t}return on}function iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Io(t){var n=zo;return zo+=1,_r===null&&(_r=[]),t=tg(_r,t,n),n=ue,(on===null?n.memoizedState:on.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?jg:qg),t}function au(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Io(t);if(t.$$typeof===W)return;if(t.$$typeof===dt)return wn(t)}throw Error(r(438,String(t)))}function Bf(t){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ue.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=iu(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=be;return n.index++,a}function da(t,n){return typeof n=="function"?n(t):n}function su(t){var n=an();return Ff(n,Be,t)}function Ff(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,c=s.pending;if(c!==null){if(u!==null){var v=u.next;u.next=c.next,c.next=v}n.baseQueue=u=c,s.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var E=v=null,L=null,j=n,nt=!1;do{var ht=j.lane&-536870913;if(ht!==j.lane?(Ee&ht)===ht:(ha&ht)===ht){var X=j.revertLane;if(X===0)L!==null&&(L=L.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),ht===Rs&&(nt=!0);else if((ha&X)===X){j=j.next,X===Rs&&(nt=!0);continue}else ht={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},L===null?(E=L=ht,v=c):L=L.next=ht,ue.lanes|=X,Za|=X;ht=j.action,Ns&&a(c,ht),c=j.hasEagerState?j.eagerState:a(c,ht)}else X={lane:ht,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},L===null?(E=L=X,v=c):L=L.next=X,ue.lanes|=ht,Za|=ht;j=j.next}while(j!==null&&j!==n);if(L===null?v=c:L.next=E,!ni(c,t.memoizedState)&&(ln=!0,nt&&(a=dr,a!==null)))throw a;t.memoizedState=c,t.baseState=v,t.baseQueue=L,s.lastRenderedState=c}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Hf(t){var n=an(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do c=t(c,v.action),v=v.next;while(v!==u);ni(c,n.memoizedState)||(ln=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function fg(t,n,a){var s=ue,u=an(),c=pe;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var v=!ni((Be||u).memoizedState,a);if(v&&(u.memoizedState=a,ln=!0),u=u.queue,Xf(pg.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||v||on!==null&&(on.memoizedState.tag&1)!==0,vr(t?9:8,{destroy:void 0},dg.bind(null,s,u,a,n),null),t){if(s.flags|=2048,Xe===null)throw Error(r(349));c||(ha&127)!==0||hg(s,n,a)}return a}function hg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=iu(),ue.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function dg(t,n,a,s){n.value=a,n.getSnapshot=s,mg(n)&&gg(t)}function pg(t,n,a){return a(function(){mg(n)&&gg(t)})}function mg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ni(t,a)}catch{return!0}}function gg(t){var n=Ss(t,2);n!==null&&Kn(n,t,2)}function Gf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Ns){vn(!0);try{a()}finally{vn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},n}function _g(t,n,a,s){return t.baseState=a,Ff(t,Be,typeof s=="function"?s:da)}function mS(t,n,a,s,u){if(lu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){c.listeners.push(v)}};Rt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,vg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function vg(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var c=Rt.T,v={};v.types=c!==null?c.types:null,Rt.T=v;try{var E=a(u,s),L=Rt.S;L!==null&&L(v,E),yg(t,n,E)}catch(j){Vf(t,n,j)}finally{c!==null&&v.types!==null&&(c.types=v.types),Rt.T=c}}else try{c=a(u,s),yg(t,n,c)}catch(j){Vf(t,n,j)}}function yg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){xg(t,n,s)},function(s){return Vf(t,n,s)}):xg(t,n,a)}function xg(t,n,a){n.status="fulfilled",n.value=a,Sg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,vg(t,a)))}function Vf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Sg(n),n=n.next;while(n!==s)}t.action=null}function Sg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Mg(t,n){return n}function Eg(t,n){if(pe){var a=Xe.formState;if(a!==null){t:{var s=ue;if(pe){if(je){e:{for(var u=je,c=gi;u.nodeType!==8;){if(!c){u=null;break e}if(u=vi(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){je=vi(u.nextSibling),s=u.data==="F!";break t}}Ia(s)}s=!1}s&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mg,lastRenderedState:n},a.queue=s,a=Vg.bind(null,ue,s),s.dispatch=a,s=Gf(!1),c=Wf.bind(null,ue,!1,s.queue),s=Vn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=mS.bind(null,ue,u,c,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function Tg(t){var n=an();return bg(n,Be,t)}function bg(t,n,a){if(n=Ff(t,n,Mg)[0],t=su(da)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Io(n)}catch(v){throw v===pr?Zl:v}else s=n;n=an();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,vr(9,{destroy:void 0},gS.bind(null,u,a),null)),[s,c,t]}function gS(t,n){t.action=n}function Ag(t){var n=an(),a=Be;if(a!==null)return bg(n,a,t);an(),n=n.memoizedState,a=an();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function vr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ue.updateQueue,n===null&&(n=iu(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Rg(){return an().memoizedState}function ru(t,n,a,s){var u=Vn();ue.flags|=t,u.memoizedState=vr(1|n,{destroy:void 0},a,s===void 0?null:s)}function ou(t,n,a,s){var u=an();s=s===void 0?null:s;var c=u.memoizedState.inst;Be!==null&&s!==null&&Lf(s,Be.memoizedState.deps)?u.memoizedState=vr(n,c,a,s):(ue.flags|=t,u.memoizedState=vr(1|n,c,a,s))}function Cg(t,n){ru(8390656,8,t,n)}function Xf(t,n){ou(2048,8,t,n)}function _S(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=iu(),ue.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function wg(t){var n=an().memoizedState;return _S({ref:n,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Dg(t,n){return ou(4,2,t,n)}function Ug(t,n){return ou(4,4,t,n)}function Ng(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Lg(t,n,a){a=a!=null?a.concat([t]):null,ou(4,4,Ng.bind(null,n,t),a)}function kf(){}function Og(t,n){var a=an();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Lf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Pg(t,n){var a=an();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Lf(n,s[1]))return s[0];if(s=t(),Ns){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s}function jf(t,n,a){return a===void 0||(ha&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=j_(),ue.lanes|=t,Za|=t,a)}function zg(t,n,a,s){return ni(a,n)?a:Xa.current!==null?(t=jf(t,a,s),ni(t,n)||(ln=!0),t):(ha&106)===0||(ha&1073741824)!==0&&(Ee&261930)===0?(ln=!0,t.memoizedState=a):(t=j_(),ue.lanes|=t,Za|=t,n)}function Ig(t,n,a,s,u){var c=Bt.p;Bt.p=c!==0&&8>c?c:8;var v=Rt.T,E={};E.types=v!==null?v.types:null,Rt.T=E,Wf(t,!1,n,a);try{var L=u(),j=Rt.S;if(j!==null&&j(E,L),L!==null&&typeof L=="object"&&typeof L.then=="function"){var nt=hS(L,s);Bo(t,n,nt,oi(t))}else Bo(t,n,s,oi(t))}catch(ht){Bo(t,n,{then:function(){},status:"rejected",reason:ht},oi())}finally{Bt.p=c,v!==null&&E.types!==null&&(v.types=E.types),Rt.T=v}}function vS(){}function qf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=Bg(t).queue;Ig(t,u,n,se,a===null?vS:function(){return Fg(t),a(s)})}function Bg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:se},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Fg(t){var n=Bg(t);n.next===null&&(n=t.alternate.memoizedState),Bo(t,n.next.queue,{},oi())}function Yf(){return wn(Ir)}function Hg(){return an().memoizedState}function Gg(){return an().memoizedState}function yS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=oi();t=Ga(a);var s=Va(n,t,a);s!==null&&(Kn(s,n,a),No(s,n,a)),n={cache:Sf()},t.payload=n;return}n=n.return}}function xS(t,n,a){var s=oi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},lu(t)?Xg(n,a):(a=hf(t,n,a,s),a!==null&&(Kn(a,t,s),kg(a,n,s)))}function Vg(t,n,a){var s=oi();Bo(t,n,a,s)}function Bo(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(lu(t))Xg(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var v=n.lastRenderedState,E=c(v,a);if(u.hasEagerState=!0,u.eagerState=E,ni(E,v))return Fl(t,n,u,0),Xe===null&&Bl(),!1}catch{}finally{}if(a=hf(t,n,u,s),a!==null)return Kn(a,t,s),kg(a,n,s),!0}return!1}function Wf(t,n,a,s){if(s={lane:2,revertLane:Bh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},lu(t)){if(n)throw Error(r(479))}else n=hf(t,a,s,2),n!==null&&Kn(n,t,2)}function lu(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function Xg(t,n){gr=eu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function kg(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,R(t,a)}}var uu={readContext:wn,use:au,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn,useEffectEvent:tn},jg={readContext:wn,use:au,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:Cg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ru(4194308,4,Ng.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ru(4194308,4,t,n)},useInsertionEffect:function(t,n){ru(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var s=t();if(Ns){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Vn();if(a!==void 0){var u=a(n);if(Ns){vn(!0);try{a(n)}finally{vn(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=xS.bind(null,ue,t),[s.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=Gf(t);var n=t.queue,a=Vg.bind(null,ue,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:kf,useDeferredValue:function(t,n){var a=Vn();return jf(a,t,n)},useTransition:function(){var t=Gf(!1);return t=Ig.bind(null,ue,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ue,u=Vn();if(pe){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Xe===null)throw Error(r(349));(Ee&127)!==0||hg(s,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,Cg(pg.bind(null,s,c,t),[t]),s.flags|=2048,vr(9,{destroy:void 0},dg.bind(null,s,c,a,n),null),a},useId:function(){var t=Vn(),n=Xe.identifierPrefix;if(pe){var a=Gi,s=Hi;a=(s&~(1<<32-Pn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=nu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=dS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Yf,useFormState:Eg,useActionState:Eg,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Wf.bind(null,ue,!0,a),a.dispatch=n,[t,n]},useMemoCache:Bf,useCacheRefresh:function(){return Vn().memoizedState=yS.bind(null,ue)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Ne&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},qg={readContext:wn,use:au,useCallback:Og,useContext:wn,useEffect:Xf,useImperativeHandle:Lg,useInsertionEffect:Dg,useLayoutEffect:Ug,useMemo:Pg,useReducer:su,useRef:Rg,useState:function(){return su(da)},useDebugValue:kf,useDeferredValue:function(t,n){var a=an();return zg(a,Be.memoizedState,t,n)},useTransition:function(){var t=su(da)[0],n=an().memoizedState;return[typeof t=="boolean"?t:Io(t),n]},useSyncExternalStore:fg,useId:Hg,useHostTransitionStatus:Yf,useFormState:Tg,useActionState:Tg,useOptimistic:function(t,n){var a=an();return _g(a,Be,t,n)},useMemoCache:Bf,useCacheRefresh:Gg,useEffectEvent:wg},SS={readContext:wn,use:au,useCallback:Og,useContext:wn,useEffect:Xf,useImperativeHandle:Lg,useInsertionEffect:Dg,useLayoutEffect:Ug,useMemo:Pg,useReducer:Hf,useRef:Rg,useState:function(){return Hf(da)},useDebugValue:kf,useDeferredValue:function(t,n){var a=an();return Be===null?jf(a,t,n):zg(a,Be.memoizedState,t,n)},useTransition:function(){var t=Hf(da)[0],n=an().memoizedState;return[typeof t=="boolean"?t:Io(t),n]},useSyncExternalStore:fg,useId:Hg,useHostTransitionStatus:Yf,useFormState:Ag,useActionState:Ag,useOptimistic:function(t,n){var a=an();return Be!==null?_g(a,Be,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:Gg,useEffectEvent:wg};function Zf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=oi(),u=Ga(s);u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,s),n!==null&&(Kn(n,t,s),No(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=oi(),u=Ga(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,s),n!==null&&(Kn(n,t,s),No(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=oi(),s=Ga(a);s.tag=2,n!=null&&(s.callback=n),n=Va(t,s,a),n!==null&&(Kn(n,t,a),No(n,t,a))}};function Yg(t,n,a,s,u,c,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,v):n.prototype&&n.prototype.isPureReactComponent?!To(a,s)||!To(u,c):!0}function Wg(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Kf.enqueueReplaceState(n,n.state,null)}function Ls(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Zg(t){Il(t)}function Kg(t){console.error(t)}function Qg(t){Il(t)}function cu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Jg(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Qf(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){cu(t,n)},a}function $g(t){return t=Ga(t),t.tag=3,t}function t_(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=s.value;t.payload=function(){return u(c)},t.callback=function(){Jg(n,a,s)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){Jg(n,a,s),typeof u!="function"&&(Ka===null?Ka=new Set([this]):Ka.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function MS(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&bs(n,a,u,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return In===null?Uu():a.alternate===null&&en===0&&(en=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ph(t,s,u)),!1;case 22:return a.flags|=65536,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ph(t,s,u)),!1}throw Error(r(435,a.tag))}return Ph(t,s,u),Uu(),!1}if(pe)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==_f&&(t=Error(r(422),{cause:s}),Ro(di(t,a)))):(s!==_f&&(n=Error(r(423),{cause:s}),Ro(di(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=di(s,a),u=Qf(t.stateNode,s,u),Rf(t,u),en!==4&&(en=2)),!1;var c=Error(r(520),{cause:s});if(c=di(c,a),qo===null?qo=[c]:qo.push(c),en!==4&&(en=2),n===null)return!0;s=di(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Qf(a.stateNode,s,t),Rf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ka===null||!Ka.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=$g(u),t_(u,t,a,s),Rf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(r(461)),ln=!1;function dn(t,n,a,s){n.child=t===null?ag(n,null,a,s):Us(n,t.child,a,s)}function e_(t,n,a,s,u){a=a.render;var c=n.ref;if("ref"in s){var v={};for(var E in s)E!=="ref"&&(v[E]=s[E])}else v=s;return As(n),s=Of(t,n,a,v,c,u),E=Pf(),t!==null&&!ln?(zf(t,n,u),pa(t,n,u)):(pe&&E&&Xl(n),n.flags|=1,dn(t,n,s,u),n.child)}function n_(t,n,a,s,u){if(t===null){var c=a.type;return typeof c=="function"&&!df(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,i_(t,n,c,s,u)):(t=Gl(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!rh(t,u)){var v=c.memoizedProps;if(a=a.compare,a=a!==null?a:To,a(v,s)&&t.ref===n.ref)return pa(t,n,u)}return n.flags|=1,t=la(c,s),t.ref=n.ref,t.return=n,n.child=t}function i_(t,n,a,s,u){if(t!==null){var c=t.memoizedProps;if(To(c,s)&&t.ref===n.ref)if(ln=!1,n.pendingProps=s=c,rh(t,u))(t.flags&131072)!==0&&(ln=!0);else return n.lanes=t.lanes,pa(t,n,u)}return $f(t,n,a,s,u)}function a_(t,n,a,s){var u=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~c}else s=0,n.child=null;return s_(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Wl(n,c!==null?c.cachePool:null),c!==null?og(n,c):wf(),lg(n);else return s=n.lanes=536870912,s_(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(Wl(n,c.cachePool),og(n,c),ja(),n.memoizedState=null):(t!==null&&Wl(n,null),wf(),ja());return dn(t,n,u,a),n.child}function Fo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function s_(t,n,a,s,u){var c=Ef();return c=c===null?null:{parent:rn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&Wl(n,null),wf(),lg(n),t!==null&&bs(t,n,s,!0),n.childLanes=u,null}function fu(t,n){return n=hu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function r_(t,n,a){return Us(n,t.child,null,a),t=fu(n,n.pendingProps),t.flags|=2,ii(n),n.memoizedState=null,t}function ES(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(pe){if(s.mode==="hidden")return t=fu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Fo(null,t);if(Uf(n),(t=je)?(t=Nv(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,xn=n,je=null)):t=null,t===null)throw Ia(n);return n.lanes=536870912,null}return fu(n,s)}var c=t.memoizedState;if(c!==null){var v=c.dehydrated;if(Uf(n),u)if(n.flags&256)n.flags&=-257,n=r_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(ln||bs(t,n,a,!1),u=(a&t.childLanes)!==0,ln||u){if(Xa.current===null){if(s=Xe,s!==null&&(v=Z(s,a),v!==0&&v!==c.retryLane))throw c.retryLane=v,Ss(t,v),Kn(s,t,v),Jf;Uu()}n=r_(t,n,a)}else t=c.treeContext,je=vi(v.nextSibling),xn=n,pe=!0,za=null,gi=!1,t!==null&&qm(n,t),n=fu(n,s),n.flags|=134221824;return n}return t=la(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function yr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $f(t,n,a,s,u){return As(n),a=Of(t,n,a,s,void 0,u),s=Pf(),t!==null&&!ln?(zf(t,n,u),pa(t,n,u)):(pe&&s&&Xl(n),n.flags|=1,dn(t,n,a,u),n.child)}function o_(t,n,a,s,u,c){return As(n),n.updateQueue=null,a=cg(n,s,a,u),ug(t),s=Pf(),t!==null&&!ln?(zf(t,n,c),pa(t,n,c)):(pe&&s&&Xl(n),n.flags|=1,dn(t,n,a,c),n.child)}function l_(t,n,a,s,u){if(As(n),n.stateNode===null){var c=ur,v=a.contextType;typeof v=="object"&&v!==null&&(c=wn(v)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Kf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},bf(n),v=a.contextType,c.context=typeof v=="object"&&v!==null?wn(v):ur,c.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Zf(n,a,v,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(v=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),v!==c.state&&Kf.enqueueReplaceState(c,c.state,null),Oo(n,s,c,u),Lo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,L=Ls(a,E);c.props=L;var j=c.context,nt=a.contextType;v=ur,typeof nt=="object"&&nt!==null&&(v=wn(nt));var ht=a.getDerivedStateFromProps;nt=typeof ht=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,nt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||j!==v)&&Wg(n,c,s,v),Ha=!1;var X=n.memoizedState;c.state=X,Oo(n,s,c,u),Lo(),j=n.memoizedState,E||X!==j||Ha?(typeof ht=="function"&&(Zf(n,a,ht,s),j=n.memoizedState),(L=Ha||Yg(n,a,L,s,X,j,v))?(nt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=j),c.props=s,c.state=j,c.context=v,s=L):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Af(t,n),v=n.memoizedProps,nt=Ls(a,v),c.props=nt,ht=n.pendingProps,X=c.context,j=a.contextType,L=ur,typeof j=="object"&&j!==null&&(L=wn(j)),E=a.getDerivedStateFromProps,(j=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(v!==ht||X!==L)&&Wg(n,c,s,L),Ha=!1,X=n.memoizedState,c.state=X,Oo(n,s,c,u),Lo();var tt=n.memoizedState;v!==ht||X!==tt||Ha||t!==null&&t.dependencies!==null&&ql(t.dependencies)?(typeof E=="function"&&(Zf(n,a,E,s),tt=n.memoizedState),(nt=Ha||Yg(n,a,nt,s,X,tt,L)||t!==null&&t.dependencies!==null&&ql(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,tt,L),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,tt,L)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=tt),c.props=s,c.state=tt,c.context=L,s=nt):(typeof c.componentDidUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,yr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Us(n,t.child,null,u),n.child=Us(n,null,a,u)):dn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=pa(t,n,u),t}function u_(t,n,a,s){return Es(),n.flags|=256,dn(t,n,a,s),n.child}var th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function eh(t){return{baseLanes:t,cachePool:Jm()}}function nh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function c_(t,n,a){var s=n.pendingProps,u=!1,c=(n.flags&128)!==0,v;if((v=c)||(v=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(pe){if(u?ka(n):ja(),(t=je)?(t=Nv(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,xn=n,je=null)):t=null,t===null)throw Ia(n);return ed(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,u?(ja(),u=n.mode,c=hu({mode:"hidden",children:c},u),s=Ms(s,u,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=eh(a),s.childLanes=nh(t,v,a),n.memoizedState=th,Fo(null,s)):(ka(n),ih(n,c))}var E=t.memoizedState;if(E!==null){var L=E.dehydrated;if(L!==null)return TS(t,n,c,v,s,L,E,a)}return u?(ja(),u=s.fallback,c=n.mode,E=t.child,L=E.sibling,s=la(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,L!==null?u=la(L,u):(u=Ms(u,c,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,Fo(null,s),s=n.child,u=t.child.memoizedState,u===null?u=eh(a):(c=u.cachePool,c!==null?(E=rn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Jm(),u={baseLanes:u.baseLanes|a,cachePool:c}),s.memoizedState=u,s.childLanes=nh(t,v,a),n.memoizedState=th,Fo(t.child,s)):(ka(n),a=t.child,t=a.sibling,a=la(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function ih(t,n){return n=hu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function hu(t,n){return t=qn(22,t,null,n),t.lanes=0,t}function du(t,n,a){return Us(n,t.child,null,a),t=ih(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function TS(t,n,a,s,u,c,v,E){if(a)return n.flags&256?(ka(n),n.flags&=-257,du(t,n,E)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,null):(ja(),c=u.fallback,v=n.mode,u=hu({mode:"visible",children:u.children},v),c=Ms(c,v,E,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Us(n,t.child,null,E),u=n.child,u.memoizedState=eh(E),u.childLanes=nh(t,s,E),n.memoizedState=th,Fo(null,u));if(ka(n),ed(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var L=s.dgst;return s=L,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,Ro({value:u,source:null,stack:null})),du(t,n,E)}if(ln||bs(t,n,E,!1),s=(E&t.childLanes)!==0,ln||s){if(Xa.current!==null)return du(t,n,E);if(s=Xe,s!==null&&(u=Z(s,E),u!==0&&u!==v.retryLane))throw v.retryLane=u,Ss(t,u),Kn(s,t,u),Jf;return td(c)||Uu(),du(t,n,E)}return td(c)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,je=vi(c.nextSibling),xn=n,pe=!0,za=null,gi=!1,t!==null&&qm(n,t),n=ih(n,u.children),n.flags|=134221824,n)}function f_(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),jl(t.return,n,a)}function h_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&tu(a)===null&&(n=t),t=t.sibling}return n}function pu(t,n,a,s,u,c){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:c}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=a,v.tailMode=u,v.treeForkCount=c)}function ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function sh(t,n,a){var s=n.pendingProps,u=s.revealOrder,c=s.tail;s=s.children;var v=Un.current;if(n.flags&128)return Po(n,v),null;var E=(v&2)!==0;if(E?(v=v&1|2,n.flags|=128):v&=1,Po(n,v),u==="backwards"&&t!==null?(ah(t),dn(t,n,s,a),ah(t)):dn(t,n,s,a),s=pe?Ao:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&f_(t,a,n);else if(t.tag===19)f_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=h_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,ah(n)),pu(n,!0,u,null,c,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&tu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}pu(n,!0,a,null,c,s);break;case"together":pu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=h_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),pu(n,!1,u,a,c,s)}return n.child}function d_(t,n,a){var s=n.pendingProps;return Ba(n,n.type,s.value),dn(t,n,s.children,a),n.child}function pa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(bs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=la(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=la(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function rh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ql(t)))}function bS(t,n,a){switch(n.tag){case 3:et(n,n.stateNode.containerInfo),Ba(n,rn,t.memoizedState.cache),Es();break;case 27:case 5:yt(n);break;case 4:et(n,n.stateNode.containerInfo);break;case 10:Ba(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ka(n),n.flags|=128,null;s=bs(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?c_(t,n,a):(ka(n),t=pa(t,n,a),t!==null?t.sibling:null)}ka(n);break;case 19:if(n.flags&128)return sh(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(bs(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return sh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Po(n,Un.current),s)break;return null;case 22:return n.lanes=0,a_(t,n,a,n.pendingProps);case 24:Ba(n,rn,t.memoizedState.cache)}return pa(t,n,a)}function p_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)ln=!0;else{if(!rh(t,a)&&(n.flags&128)===0)return ln=!1,bS(t,n,a);ln=(t.flags&131072)!==0}else ln=!1,pe&&(n.flags&1048576)!==0&&jm(n,Ao,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=ws(n.elementType),n.type=t,typeof t=="function")df(t)?(s=Ls(t,s),n.tag=1,n=l_(null,n,t,s,a)):(n.tag=0,n=$f(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=e_(null,n,t,s,a);break t}else if(u===xt){n.tag=14,n=n_(null,n,t,s,a);break t}else if(u===dt){n.tag=10,n.type=t,n=d_(null,n,a);break t}}throw n=Xt(t)||t,Error(r(306,n,""))}}return n;case 0:return $f(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Ls(s,n.pendingProps),l_(t,n,s,u,a);case 3:t:{if(et(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;u=c.element,Af(t,n),Oo(n,s,null,a);var v=n.memoizedState;if(s=v.cache,Ba(n,rn,s),s!==c.cache&&xf(n,[rn],a,!0),Lo(),s=v.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=u_(t,n,s,a);break t}else if(s!==u){u=di(Error(r(424)),n),Ro(u),n=u_(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(je=vi(t.firstChild),xn=n,pe=!0,za=null,gi=!0,a=ag(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Es(),s===u){n=pa(t,n,a);break t}dn(t,n,s,a)}n=n.child}return n;case 26:return yr(t,n),t===null?(a=Fv(n.type,null,n.pendingProps,null))?n.memoizedState=a:pe||(n.stateNode=vv(n.type,n.pendingProps,N.current,n)):n.memoizedState=Fv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yt(n),t===null&&pe&&(s=n.stateNode=Pv(n.type,n.pendingProps,N.current),xn=n,gi=!0,u=je,$a(n.type)?(nd=u,je=vi(s.firstChild)):je=u),dn(t,n,n.pendingProps.children,a),yr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&pe&&((u=s=je)&&(s=yM(s,n.type,n.pendingProps,gi),s!==null?(n.stateNode=s,xn=n,je=vi(s.firstChild),gi=!1,u=!0):u=!1),u||Ia(n)),yt(n),u=n.type,c=n.pendingProps,v=t!==null?t.memoizedProps:null,s=c.children,Yh(u,c)?s=null:v!==null&&Yh(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=Of(t,n,pS,null,null,a),Ir._currentValue=u),yr(t,n),dn(t,n,s,a),n.child;case 6:return t===null&&pe&&((t=a=je)&&(a=xM(a,n.pendingProps,gi),a!==null?(n.stateNode=a,xn=n,je=null,t=!0):t=!1),t||Ia(n)),null;case 13:return c_(t,n,a);case 4:return et(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Us(n,null,s,a):dn(t,n,s,a),n.child;case 11:return e_(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,yr(t,n),dn(t,n,s,a),n.child;case 8:return dn(t,n,n.pendingProps.children,a),n.child;case 12:return dn(t,n,n.pendingProps.children,a),n.child;case 10:return d_(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,As(n),u=wn(u),s=s(u),n.flags|=1,dn(t,n,s,a),n.child;case 14:return n_(t,n,n.type,n.pendingProps,a);case 15:return i_(t,n,n.type,n.pendingProps,a);case 19:return sh(t,n,a);case 31:return ES(t,n,a);case 22:return a_(t,n,a,n.pendingProps);case 24:return As(n),s=wn(rn),t===null?(u=Ef(),u===null&&(u=Xe,c=Sf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:s,cache:u},bf(n),Ba(n,rn,u)):((t.lanes&a)!==0&&(Af(t,n),Oo(n,null,null,a),Lo()),u=t.memoizedState,c=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ba(n,rn,s)):(s=c.cache,Ba(n,rn,s),s!==u.cache&&xf(n,[rn],a,!0))),dn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:pe&&Xl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:yr(t,n),dn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ma(t){t.flags|=4}function oh(t,n,a,s,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Xv(n,s):Xv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(Z_())t.flags|=8192;else throw Ds=Kl,Tf}else t.flags&=-16777217}function m_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!kv(n))if(Z_())t.flags|=8192;else throw Ds=Kl,Tf}function mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Al():536870912,t.lanes|=n,Tr|=n)}function Ho(t,n){if(!pe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function AS(t,n,a){var s=n.pendingProps;switch(gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),fa(rn),gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(hr(n)?ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,vf())),qe(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(ma(n),c!==null?(qe(n),m_(n,c)):(qe(n),oh(n,u,null,s,a))):c?c!==t.memoizedState?(ma(n),qe(n),m_(n,c)):(qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ma(n),qe(n),oh(n,u,t,s,a)),null;case 27:if(pt(n),a=N.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return qe(n),n.subtreeFlags&=-33554433,null}t=Se.current,hr(n)?Ym(n):(t=Pv(u,s,a),n.stateNode=t,ma(n))}return qe(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return qe(n),n.subtreeFlags&=-33554433,null}if(c=Se.current,hr(n))Ym(n);else{var v=Qo(N.current);switch(c){case 1:c=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=v.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?v.createElement("select",{is:s.is}):v.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?v.createElement(u,{is:s.is}):v.createElement(u)}}c[Tt]=n,c[Ut]=s;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)c.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=c;t:switch(Ln(c,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ma(n)}}return qe(n),n.subtreeFlags&=-33554433,oh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=N.current,hr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=xn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Tt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||pv(t.nodeValue,a)),t||Ia(n,!0)}else t=Qo(t).createTextNode(s),t[Tt]=n,n.stateNode=t}return qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=hr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Tt]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),t=!1}else a=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ii(n),n):(ii(n),null);if((n.flags&128)!==0)throw Error(r(558))}return qe(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=hr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Tt]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),u=!1}else u=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ii(n),n):(ii(n),null)}return ii(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),mu(n,n.updateQueue),qe(n),null);case 4:return gt(),t===null&&Vh(n.stateNode.containerInfo),n.flags|=67108864,qe(n),null;case 10:return fa(n.type),qe(n),null;case 19:if(Nf(n),s=n.memoizedState,s===null)return qe(n),null;if(u=(n.flags&128)!==0,c=s.rendering,c===null)if(u)Ho(s,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=tu(t),c!==null){for(n.flags|=128,Ho(s,!1),t=c.updateQueue,n.updateQueue=t,mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Vm(a,t),a=a.sibling;return Po(n,Un.current&1|2),pe&&ua(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&G()>Ru&&(n.flags|=128,u=!0,Ho(s,!1),n.lanes=4194304)}else{if(!u)if(t=tu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,mu(n,t),Ho(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!pe)return qe(n),null}else 2*G()-s.renderingStartTime>Ru&&a!==536870912&&(n.flags|=128,u=!0,Ho(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=G(),t.sibling=null,c=Un.current,c=u?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||pe?Po(n,c):(a=c,Ct(Dn,n),Ct(Un,a),In===null&&(In=n)),pe&&ua(n,s.treeForkCount),t}return qe(n),null;case 22:case 23:return ii(n),Df(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),a=n.updateQueue,a!==null&&mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Kt(Cs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),fa(rn),qe(n),null;case 25:return null;case 30:return n.flags|=33554432,qe(n),null}throw Error(r(156,n.tag))}function RS(t,n){switch(gf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return fa(rn),gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if(ii(n),n.alternate===null)throw Error(r(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ii(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Nf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return fa(n.type),null;case 22:case 23:return ii(n),Df(),t!==null&&Kt(Cs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return fa(rn),null;case 25:return null;default:return null}}function g_(t,n){switch(gf(n),n.tag){case 3:fa(rn),gt();break;case 26:case 27:case 5:pt(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&ii(n);break;case 13:ii(n);break;case 19:Nf(n);break;case 10:fa(n.type);break;case 22:case 23:ii(n),Df(),t!==null&&Kt(Cs);break;case 24:fa(rn)}}function Go(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var c=a.create,v=a.inst;s=c(),v.destroy=s}a=a.next}while(a!==u)}}catch(E){Pe(n,n.return,E)}}function qa(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var c=u.next;s=c;do{if((s.tag&t)===t){var v=s.inst,E=v.destroy;if(E!==void 0){v.destroy=void 0,u=n;var L=a,j=E;try{j()}catch(nt){Pe(u,L,nt)}}}s=s.next}while(s!==c)}}catch(nt){Pe(n,n.return,nt)}}function __(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{rg(n,a)}catch(s){Pe(t,t.return,s)}}}function v_(t,n,a){a.props=Ls(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Pe(t,n,s)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,c=ra(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=bv(c)),s=u.ref;break;case 7:if(t.stateNode===null){var v=new li(t);p(t.child,!1,_M,v,void 0,void 0),t.stateNode=v}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){Pe(t,n,E)}}function Nn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Pe(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Pe(t,n,u)}else a.current=null}function gu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Uv(t.stateNode,n[a])}function y_(t){for(var n=t.return;n!==null&&(uh(n)&&Uv(t.stateNode,n.stateNode),!lh(n));)n=n.return}function Vo(t){for(var n=t.return;n!==null&&(uh(n)&&vM(t.stateNode,n.stateNode),!lh(n));)n=n.return}function lh(t){return t.tag===5||t.tag===3||t.tag===27}function uh(t){return t&&t.tag===7&&t.stateNode!==null}function ch(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Pe(t,t.return,u)}}function fh(t,n,a){try{var s=t.stateNode;$S(s,t.type,a,n),s[Ut]=n}catch(u){Pe(t,t.return,u)}}function x_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function hh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||x_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dh(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),gu(t,s),Ue=!0;else if(u!==4&&(u===27&&(gu(t,s),s=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(dh(t,n,a,s),t=t.sibling;t!==null;)dh(t,n,a,s),t=t.sibling}function _u(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),gu(t,s),Ue=!0;else if(u!==4&&(u===27&&(gu(t,s),s=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(_u(t,n,a,s),t=t.sibling;t!==null;)_u(t,n,a,s),t=t.sibling}function S_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Ln(n,s,a),n[Tt]=t,n[Ut]=a}catch(c){Pe(t,t.return,c)}}var vu=!1,ai=null;function M_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(vu=!0)}var Xi=null;function E_(){var t=Xi;return Xi=null,t}var Yn=0;function xr(t,n,a,s,u){return Yn=0,T_(t.child,n,a,s,u)}function T_(t,n,a,s,u){for(var c=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(s!==null){var E=Kh(v);s.push(E),E.view&&(c=!0)}else c||Kh(v).view&&(c=!0);vu=!0,Ev(v,Yn===0?n:n+"_"+Yn,a),Yn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||T_(t.child,n,a,s,u)&&(c=!0));t=t.sibling}return c}function ki(t,n){for(;t!==null;)t.tag===5?Tv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function yu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(yu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=oa(n.default,n.share),n!=="none"&&(xr(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function ph(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=ra(s,a),c=oa(s.default,a.paired?s.share:s.enter);c!=="none"?xr(t,u,c,null,!1)?(yu(t),a.paired||n||Cr(t,s.onEnter)):ki(t.child,!1):yu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t,n),t=t.sibling;else yu(t)}function mh(t){if(ai!==null&&ai.size!==0){var n=ai;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var c=oa(a.default,a.share);if(c!=="none"&&(xr(t,s,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Cr(t,a.onShare)):ki(t.child,!1)),n.delete(s),n.size===0)break}}}mh(t)}t=t.sibling}}}function gh(t){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode),s=ai!==null?ai.get(a):void 0,u=oa(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(xr(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,ai.delete(a),Cr(t,n.onShare)):Cr(t,n.onExit):ki(t.child,!1)),ai!==null&&mh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gh(t),t=t.sibling;else ai!==null&&mh(t)}function b_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode);n=oa(n.default,n.update),t.flags&=-5,n!=="none"&&xr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&b_(t);t=t.sibling}}function _h(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}_h(t)}t=t.sibling}}function xu(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),_h(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xu(t),t=t.sibling;else _h(t)}function A_(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&A_(t),t=t.sibling}function vh(t,n,a,s,u,c,v){for(var E=!1;n!==null;){if(n.tag===5){var L=n.stateNode;if(c!==null&&Yn<c.length){var j=c[Yn],nt=Kh(L);(j.view||nt.view)&&(E=!0);var ht;if(ht=(t.flags&4)===0)if(nt.clip)ht=!0;else{ht=j.rect;var X=nt.rect;ht=ht.y!==X.y||ht.x!==X.x||ht.height!==X.height||ht.width!==X.width}ht&&(t.flags|=4),nt.abs?nt=!j.abs:(j=j.rect,nt=nt.rect,nt=j.height!==nt.height||j.width!==nt.width),nt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Ev(L,Yn===0?a:a+"_"+Yn,u),E&&(t.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(L,Yn===0?s:s+"_"+Yn,n.memoizedProps)),Yn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:vh(t,n.child,a,s,u,c,v)&&(E=!0));n=n.sibling}return E}function R_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=ra(a,s),c=oa(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Yn=0,u=vh(s,E,u,u,c,v,!1),(t.flags&4)!==0&&u&&Cr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&R_(t);t=t.sibling}}var Sn=!1,Le=!1,ji=!1,yh=!1,C_=typeof WeakSet=="function"?WeakSet:Set,Mn=null,qi=!1,Xo=!1,Su=!1,xh=!1;function CS(t,n,a){if(t=t.containerInfo,jh=Br,t=Nm(t),rf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var c=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{s.nodeType,v.nodeType}catch{s=null;break t}var E=0,L=-1,j=-1,nt=0,ht=0,X=t,tt=null;e:for(;;){for(var wt;X!==s||c!==0&&X.nodeType!==3||(L=E+c),X!==v||u!==0&&X.nodeType!==3||(j=E+u),X.nodeType===3&&(E+=X.nodeValue.length),(wt=X.firstChild)!==null;)tt=X,X=wt;for(;;){if(X===t)break e;if(tt===s&&++nt===c&&(L=E),tt===v&&++ht===u&&(j=E),(wt=X.nextSibling)!==null)break;X=tt,tt=X.parentNode}X=wt}s=L===-1||j===-1?null:{start:L,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(qh={focusedElem:t,selectionRange:s},Br=!1,a=(a&335544064)===a,Mn=n,n=a?9270:1024;Mn!==null;){if(t=Mn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&gh(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&M_(t),Mu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&gh(s),Mu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&M_(t),Mu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Mn=s):(a&&b_(t),Mu(a))}}ai=null}function Mu(t){for(;Mn!==null;){var n=Mn,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var v=Ls(n.type,u);a=c.getSnapshotBeforeUpdate(v,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){Pe(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)$h(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":$h(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ra(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=oa(u.default,u.update),u!=="none"&&xr(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Mn=s;break}Mn=n.return}}function w_(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Yi(t,a),s&4&&Go(5,a);break;case 1:if(Yi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Pe(a,a.return,v)}else{var u=Ls(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Pe(a,a.return,v)}}s&64&&__(a),s&512&&Vi(a,a.return);break;case 3:if(Yi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{rg(t,n)}catch(v){Pe(a,a.return,v)}}break;case 27:n===null&&s&4&&S_(a);case 26:case 5:Yi(t,a),n===null&&s&4&&ch(a),s&512&&Vi(a,a.return);break;case 12:Yi(t,a);break;case 31:Yi(t,a),s&4&&L_(t,a);break;case 13:Yi(t,a),s&4&&O_(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=HS.bind(null,a),SM(t,a))));break;case 22:if(s=a.memoizedState!==null||Sn,!s){var c=n!==null&&n.memoizedState!==null||Le;n=Sn,u=Le,Sn=s,(Le=c)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ri(t,a,s)):Yi(t,a),Sn=n,Le=u}break;case 30:Yi(t,a),s&512&&Vi(a,a.return);break;case 7:s&512&&Vi(a,a.return);default:Yi(t,a)}}function Sh(t,n){for(t=t.child;t!==null;)D_(t,n),t=t.sibling}function D_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,v=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(L){Pe(t,t.return,L)}Mh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(L){Pe(t,t.return,L)}break;case 18:try{var E=t.stateNode;n?Mv(E,!0):Mv(t.stateNode,!1)}catch(L){Pe(t,t.return,L)}break;case 22:case 23:t.memoizedState===null&&Sh(t,n);break;default:Sh(t,n)}}function Mh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:D_(a,s);break t;case 22:a.memoizedState===null&&Mh(a,s);break t;default:Mh(a,s)}}t=t.sibling}}function U_(t){var n=t.alternate;n!==null&&(t.alternate=null,U_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&_e(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qe=null,Wn=!1;function bi(t,n,a){for(a=a.child;a!==null;)N_(t,n,a),a=a.sibling}function N_(t,n,a){if(Ye&&typeof Ye.onCommitFiberUnmount=="function")try{Ye.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Le||Nn(a,n),bi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Le&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Le||Nn(a,n),Vo(a);var s=Qe,u=Wn;$a(a.type)&&(Qe=a.stateNode,Wn=!1),bi(t,n,a),zv(a.stateNode,a.type,a.memoizedProps),Qe=s,Wn=u;break;case 5:Le||Nn(a,n),Vo(a);case 6:if(a.tag===6&&Vo(a),s=Qe,u=Wn,Qe=null,bi(t,n,a),Qe=s,Wn=u,Qe!==null)if(Wn)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(a.stateNode),Ue=!0}catch(c){Pe(a,n,c)}else try{Qe.removeChild(a.stateNode),Ue=!0}catch(c){Pe(a,n,c)}break;case 18:Qe!==null&&(Wn?(t=Qe,Sv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Fr(t)):Sv(Qe,a.stateNode));break;case 4:s=Qe,u=Wn,Qe=a.stateNode.containerInfo,Wn=!0,bi(t,n,a),Qe=s,Wn=u;break;case 0:case 11:case 14:case 15:qa(2,a,n),Le||qa(4,a,n),bi(t,n,a);break;case 1:Le||(Nn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&v_(a,n,s)),bi(t,n,a);break;case 21:bi(t,n,a);break;case 22:Le=(s=Le)||a.memoizedState!==null,bi(t,n,a),Le=s;break;case 30:Nn(a,n),bi(t,n,a);break;case 7:Le||Nn(a,n),bi(t,n,a);break;default:bi(t,n,a)}}function L_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Fr(t)}catch(a){Pe(n,n.return,a)}}}function O_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Fr(t)}catch(a){Pe(n,n.return,a)}}function wS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new C_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new C_),n;default:throw Error(r(435,t.tag))}}function Eu(t,n){var a=wS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=GS.bind(null,t,s);s.then(u,u)}})}function Xn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var c=s[u],v=t,E=n,L=E;t:for(;L!==null;){switch(L.tag){case 27:if($a(L.type)){Qe=L.stateNode,Wn=!1;break t}break;case 5:Qe=L.stateNode,Wn=!1;break t;case 3:case 4:Qe=L.stateNode.containerInfo,Wn=!0;break t}L=L.return}if(Qe===null)throw Error(r(160));N_(v,E,c),Qe=null,Wn=!1,v=c.alternate,v!==null&&(v.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)P_(n,t,a),n=n.sibling}var Ai=null;function P_(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var v=s[c];v.ref.impl=v.nextImpl}Xn(n,t,a),kn(t),u&4&&(qa(3,t,t.return),Go(3,t),qa(5,t,t.return));break;case 1:Xn(n,t,a),kn(t),u&512&&(Le||s===null||Nn(s,s.return)),u&64&&Sn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ai,Xn(n,t,a),kn(t),u&512&&(Le||s===null||Nn(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Sn)t.stateNode=vv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[ke]||s[Tt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Ln(s,n,a),s[Tt]=t,We(s),n=s;break t;case"link":if(c=Vv("link","href",u).get(n+(a.href||""))){for(v=0;v<c.length;v++)if(s=c[v],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(v,1);break e}}s=u.createElement(n),Ln(s,n,a),u.head.appendChild(s);break;case"meta":if(c=Vv("meta","content",u).get(n+(a.content||""))){for(v=0;v<c.length;v++)if(s=c[v],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(v,1);break e}}s=u.createElement(n),Ln(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Tt]=t,We(s),n=s}t.stateNode=n}else Sn||rd(c,t.type,t.stateNode);else t.stateNode=Gv(c,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Le||n.parentNode.removeChild(n)):u.count--,a===null?Sn||rd(c,t.type,t.stateNode):Gv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&fh(t,t.memoizedProps,s.memoizedProps);break;case 27:Xn(n,t,a),kn(t),u&512&&(Le||s===null||Nn(s,s.return)),s!==null&&u&4&&fh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=ji,ji=!1,Xn(n,t,a),ji=c,kn(t),u&512&&(Le||s===null||Nn(s,s.return)),t.flags&32){n=t.stateNode;try{nr(n,""),Ue=!0}catch(nt){Pe(t,t.return,nt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,fh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(yh=!0);break;case 6:if(Xn(n,t,a),kn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(nt){Pe(t,t.return,nt)}}break;case 3:if(Ue=!1,Bu=null,c=Ai,Ai=Jo(n.containerInfo),Xn(n,t,a),Ai=c,kn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Fr(n.containerInfo)}catch(nt){Pe(t,t.return,nt)}yh&&(yh=!1,z_(t)),Ue=!1;break;case 4:u=ji,ji=Sn,s=nm(),c=Ai,Ai=Jo(t.stateNode.containerInfo),Xn(n,t,a),kn(t),Ai=c,Ue&&Xo&&(Su=!0),Ue=s,ji=u;break;case 12:Xn(n,t,a),kn(t);break;case 31:Xn(n,t,a),kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 13:Xn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Au=G()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 22:c=t.memoizedState!==null,v=s!==null&&s.memoizedState!==null;var E=Sn,L=Le,j=ji;Sn=E||c,ji=j||c,Le=L||v,Xn(n,t,a),Le=L,ji=j,Sn=E,kn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||v||Sn||Le||(n=v||Le,a=Sn,s=Le,Sn=c||Sn,Le=n,Ya(t,2),Sn=a,Le=s),!c&&ji||Sh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Eu(t,a))));break;case 19:Xn(n,t,a),kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 30:u&512&&(Le||s===null||Nn(s,s.return)),u=nm(),c=Xo,v=(a&335544064)===a,E=t.memoizedProps,Xo=v&&oa(E.default,E.update)!=="none",Xn(n,t,a),kn(t),v&&s!==null&&Ue&&(t.flags|=4),Xo=c,Ue=u;break;case 21:break;case 7:u&512&&(Le||s===null||Nn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Xn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(x_(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(uh(u)){var c=u.stateNode;s===null?s=[c]:s.push(c)}if(lh(u))break;u=u.return}var v=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,L=hh(t);_u(t,L,E,v);break;case 5:var j=a.stateNode;a.flags&32&&(nr(j,""),a.flags&=-33);var nt=hh(t);_u(t,nt,j,v);break;case 3:case 4:var ht=a.stateNode.containerInfo,X=hh(t);dh(t,X,ht,v);break;default:throw Error(r(161))}}catch(tt){Pe(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function z_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;z_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Br=!0,n.reset(),Br=!1),t=t.sibling}}function Sr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)I_(n,t),n=n.sibling;else R_(n)}function I_(t,n){var a=t.alternate;if(a===null)ph(t,!1);else switch(t.tag){case 3:if(xh=qi=!1,E_(),Sr(n,t),!qi&&!Su){if(t=Xi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];Tv(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),xh=!0}Xi=null;break;case 5:Sr(n,t);break;case 4:s=qi,qi=!1,Sr(n,t),qi&&(Su=!0),qi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ph(t,!1):Sr(n,t));break;case 30:s=qi,u=E_(),qi=!1,Sr(n,t),qi&&(t.flags|=4);var c=t.memoizedProps,v=t.stateNode;n=ra(c,v),v=ra(a.memoizedProps,v);var E=oa(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Yn=0,n=vh(t,a,n,v,E,c,!0),Yn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Cr(t,t.memoizedProps.onUpdate),Xi=u):u!==null&&(u.push.apply(u,Xi),Xi=u),qi=(t.flags&32)!==0?!0:s;break;default:Sr(n,t)}}function Yi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)w_(t,n.alternate,n),n=n.sibling}function Ya(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),Ya(a,s);break;case 1:Nn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&v_(a,a.return,u),Ya(a,s);break;case 27:(s&2)!==0&&zv(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||Vo(a),Ya(a,s);break;case 6:Vo(a);break;case 26:Nn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Le||u.parentNode.removeChild(u),Ya(a,s);break;case 22:a.memoizedState===null&&Ya(a,s);break;case 30:Nn(a,a.return),Ya(a,s);break;case 7:Nn(a,a.return);default:Ya(a,s)}t=t.sibling}}function Ri(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,c=n,v=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ri(u,c,a),Go(4,c);break;case 1:if(Ri(u,c,a),s=c,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(nt){Pe(s,s.return,nt)}if(s=c,u=s.updateQueue,u!==null){var L=s.stateNode;try{var j=u.shared.hiddenCallbacks;if(j!==null)for(u.shared.hiddenCallbacks=null,u=0;u<j.length;u++)sg(j[u],L)}catch(nt){Pe(s,s.return,nt)}}E&&v&64&&__(c),Vi(c,c.return);break;case 27:(a&2)!==0&&S_(c);case 5:c.tag!==5&&c.tag!==27||y_(c),Ri(u,c,a),E&&s===null&&v&4&&ch(c),Vi(c,c.return);break;case 6:y_(c);break;case 26:L=c.stateNode,c.memoizedState!==null||L===null||Sn||rd(Jo(L.ownerDocument),c.type,L),Ri(u,c,a),E&&s===null&&v&4&&ch(c),Vi(c,c.return);break;case 12:Ri(u,c,a);break;case 31:Ri(u,c,a),E&&v&4&&L_(u,c);break;case 13:Ri(u,c,a),E&&v&4&&O_(u,c);break;case 22:c.memoizedState===null&&Ri(u,c,a),Vi(c,c.return);break;case 30:Ri(u,c,a),Vi(c,c.return);break;case 7:Vi(c,c.return);default:Ri(u,c,a)}n=n.sibling}}function Eh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Co(a))}function Th(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Co(t))}function _i(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)B_(t,n,a,s),n=n.sibling;else u&&A_(n)}function B_(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&xu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:_i(t,n,a,s),c&2048&&Go(9,n);break;case 1:_i(t,n,a,s);break;case 3:_i(t,n,a,s),u&&xh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Co(c)));break;case 12:if(c&2048){_i(t,n,a,s),c=n.stateNode;try{var v=n.memoizedProps,E=v.id,L=v.onPostCommit;typeof L=="function"&&L(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){Pe(n,n.return,j)}}else _i(t,n,a,s);break;case 31:_i(t,n,a,s);break;case 13:_i(t,n,a,s);break;case 23:break;case 22:v=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&xu(E),v._visibility&2?_i(t,n,a,s):ko(t,n)):(u&&E!==null&&E.memoizedState!==null&&xu(n),v._visibility&2?_i(t,n,a,s):(v._visibility|=2,Mr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Eh(E,n);break;case 24:_i(t,n,a,s),c&2048&&Th(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(ki(c.child,!0),ki(n.child,!0))),_i(t,n,a,s);break;default:_i(t,n,a,s)}}function Mr(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,v=n,E=a,L=s,j=v.flags;switch(v.tag){case 0:case 11:case 15:Mr(c,v,E,L,u),Go(8,v);break;case 23:break;case 22:var nt=v.stateNode;v.memoizedState!==null?nt._visibility&2?Mr(c,v,E,L,u):ko(c,v):(nt._visibility|=2,Mr(c,v,E,L,u)),u&&j&2048&&Eh(v.alternate,v);break;case 24:Mr(c,v,E,L,u),u&&j&2048&&Th(v.alternate,v);break;default:Mr(c,v,E,L,u)}n=n.sibling}}function ko(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:ko(a,s),u&2048&&Eh(s.alternate,s);break;case 24:ko(a,s),u&2048&&Th(s.alternate,s);break;default:ko(a,s)}n=n.sibling}}var Os=8192;function Ps(t,n,a){if(t.subtreeFlags&Os)for(t=t.child;t!==null;)F_(t,n,a),t=t.sibling}function F_(t,n,a){switch(t.tag){case 26:Ps(t,n,a),t.flags&Os&&(t.memoizedState!==null?PM(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&qv(a,t)));break;case 5:Ps(t,n,a),t.flags&Os&&(t=t.stateNode,(n&335544128)===n&&qv(a,t));break;case 3:case 4:var s=Ai;Ai=Jo(t.stateNode.containerInfo),Ps(t,n,a),Ai=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Os,Os=16777216,Ps(t,n,a),Os=s):Ps(t,n,a));break;case 30:if((t.flags&Os)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,ai===null&&(ai=new Map),ai.set(s,u)}Ps(t,n,a);break;default:Ps(t,n,a)}}function H_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Mn=s,V_(s,t)}H_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)G_(t),t=t.sibling}function G_(t){switch(t.tag){case 0:case 11:case 15:jo(t),t.flags&2048&&qa(9,t,t.return);break;case 3:jo(t);break;case 12:jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Tu(t)):jo(t);break;default:jo(t)}}function Tu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Mn=s,V_(s,t)}H_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:qa(8,n,n.return),Tu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Tu(n));break;default:Tu(n)}t=t.sibling}}function V_(t,n){for(;Mn!==null;){var a=Mn;switch(a.tag){case 0:case 11:case 15:qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Co(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Mn=s;else t:for(a=t;Mn!==null;){s=Mn;var u=s.sibling,c=s.return;if(U_(s),s===a){Mn=null;break t}if(u!==null){u.return=c,Mn=u;break t}Mn=c}}}var DS={getCacheForType:function(t){var n=wn(rn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(rn).controller.signal}},US=typeof WeakMap=="function"?WeakMap:Map,Ne=0,Xe=null,ve=null,Ee=0,Oe=0,si=null,Wa=!1,Er=!1,bh=!1,ga=0,en=0,Za=0,zs=0,bu=0,ri=0,Tr=0,qo=null,Zn=null,Ah=!1,Au=0,X_=0,Ru=1/0,Cu=null,Ka=null,$e=0,Ci=null,Is=null,Wi=0,Rh=0,Ch=null,k_=null,br=null,Ar=null,Rr=null,Yo=0,wu=null;function oi(){return(Ne&2)!==0&&Ee!==0?Ee&-Ee:Rt.T!==null?Bh():K()}function j_(){if(ri===0)if((Ee&536870912)===0||pe){var t=_s;_s<<=1,(_s&3932160)===0&&(_s=262144),ri=t}else ri=536870912;return t=Dn.current,t!==null&&(t.flags|=32),ri}function Cr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=bv(ra(t.memoizedProps,a))),Ar===null&&(Ar=[]),Ar.push(n.bind(null,s))}}function Kn(t,n,a){(t===Xe&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)&&(wr(t,0),Qa(t,Ee,ri,!1)),vs(t,a),((Ne&2)===0||t!==Xe)&&(t===Xe&&((Ne&2)===0&&(zs|=a),en===4&&Qa(t,Ee,ri,!1)),Zi(t))}function q_(t,n,a){if((Ne&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ua(t,n),u=s?OS(t,n):Dh(t,n,!0),c=s;do{if(u===0){Er&&!s&&Qa(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!NS(a)){u=Dh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var E=t;u=qo;var L=E.current.memoizedState.isDehydrated;if(L&&(wr(E,v).flags|=256),v=Dh(E,v,!1),v!==2&&v!==6){if(bh&&!L){E.errorRecoveryDisabledLanes|=c,zs|=c,u=4;break t}c=Zn,Zn=u,c!==null&&(Zn===null?Zn=c:Zn.push.apply(Zn,c))}u=v}if(c=!1,u!==2)continue}}if(u===1){wr(t,0),Qa(t,n,0,!0);break}t:{switch(s=t,c=u,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Qa(s,n,ri,!Wa);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Au+300-G(),10<u)){if(Qa(s,n,ri,!Wa),na(s,0,!0)!==0)break t;Wi=n,s.timeoutHandle=Zh(Y_.bind(null,s,a,Zn,Cu,Ah,n,ri,zs,Tr,Wa,c,"Throttled",-0,0),u);break t}Y_(s,a,Zn,Cu,Ah,n,ri,zs,Tr,Wa,c,null,-0,0)}}break}while(!0);Zi(t)}function Y_(t,n,a,s,u,c,v,E,L,j,nt,ht,X,tt){t.timeoutHandle=-1;var wt=n.subtreeFlags,kt=(c&335544064)===c;if(ht=null,(kt||wt&8192||(wt&16785408)===16785408)&&(ht={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},ai=null,F_(n,c,ht),kt&&(wt=ht,kt=t.containerInfo,kt=(kt.nodeType===9?kt:kt.ownerDocument).__reactViewTransition,kt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=el.bind(wt),kt.finished.then(wt,wt))),wt=(c&62914560)===c?Au-G():(c&4194048)===c?X_-G():0,wt=zM(ht,wt),wt!==null)){Wi=c,t.cancelPendingCommit=wt(ev.bind(null,t,n,c,a,s,u,v,E,L,j,nt,ht,null,X,tt)),Qa(t,c,v,!j);return}ev(t,n,c,a,s,u,v,E,L,j,nt,ht)}function NS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],c=u.getSnapshot;u=u.value;try{if(!ni(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Qa(t,n,a,s){n=mo(t,n),n&=~bu,n&=~zs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var c=31-Pn(u),v=1<<c;s[c]=-1,u&=~v}a!==0&&Rl(t,a,n)}function Du(){return(Ne&6)===0?(Wo(0),!1):!0}function wh(){if(ve!==null){if(Oe===0)var t=ve.return;else t=ve,ca=Ts=null,If(t),mr=null,Uo=0,t=ve;for(;t!==null;)g_(t.alternate,t),t=t.return;ve=null}}function wr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,nM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Wi=0,wh(),Xe=t,ve=a=la(t.current,null),Ee=n,Oe=0,si=null,Wa=!1,Er=Ua(t,n),bh=!1,Tr=ri=bu=zs=Za=en=0,Zn=qo=null,Ah=!1,ga=mo(t,n),Bl(),a}function W_(t,n){ue=null,Rt.H=uu,n===pr||n===Zl?(n=eg(),Oe=3):n===Tf?(n=eg(),Oe=4):Oe=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,ve===null&&(en=1,cu(t,di(n,t.current)))}function Z_(){var t=Dn.current;return t===null?!0:(Ee&4194048)===Ee?In===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===In:!1}function K_(){var t=Rt.H;return Rt.H=uu,t===null?uu:t}function Q_(){var t=Rt.A;return Rt.A=DS,t}function Uu(){en=4,Wa||(Ee&4194048)!==Ee&&Dn.current!==null||(Er=!0),(Za&134217727)===0&&(zs&134217727)===0||Xe===null||Qa(Xe,Ee,ri,!1)}function Dh(t,n,a){var s=Ne;Ne|=2;var u=K_(),c=Q_();(Xe!==t||Ee!==n)&&(Cu=null,wr(t,n)),n=!1;var v=en;t:do try{if(Oe!==0&&ve!==null){var E=ve,L=si;switch(Oe){case 8:wh(),v=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var j=Oe;if(Oe=0,si=null,Dr(t,E,L,j),a&&Er){v=0;break t}break;default:j=Oe,Oe=0,si=null,Dr(t,E,L,j)}}LS(),v=en;break}catch(nt){W_(t,nt)}while(!0);return n&&t.shellSuspendCounter++,ca=Ts=null,Ne=s,Rt.H=u,Rt.A=c,ve===null&&(Xe=null,Ee=0,Bl()),v}function LS(){for(;ve!==null;)J_(ve)}function OS(t,n){var a=Ne;Ne|=2;var s=K_(),u=Q_();Xe!==t||Ee!==n?(Cu=null,Ru=G()+500,wr(t,n)):Er=Ua(t,n);t:do try{if(Oe!==0&&ve!==null){n=ve;var c=si;e:switch(Oe){case 1:Oe=0,si=null,Dr(t,n,c,1);break;case 2:case 9:if($m(c)){Oe=0,si=null,$_(n);break}n=function(){Oe!==2&&Oe!==9||Xe!==t||(Oe=7),Zi(t)},c.then(n,n);break t;case 3:Oe=7;break t;case 4:Oe=5;break t;case 7:$m(c)?(Oe=0,si=null,$_(n)):(Oe=0,si=null,Dr(t,n,c,7));break;case 5:var v=null;switch(ve.tag){case 26:v=ve.memoizedState;case 5:case 27:var E=ve;if(v?kv(v):E.stateNode.complete){Oe=0,si=null;var L=E.sibling;if(L!==null)ve=L;else{var j=E.return;j!==null?(ve=j,Nu(j)):ve=null}break e}}Oe=0,si=null,Dr(t,n,c,5);break;case 6:Oe=0,si=null,Dr(t,n,c,6);break;case 8:wh(),en=6;break t;default:throw Error(r(462))}}PS();break}catch(nt){W_(t,nt)}while(!0);return ca=Ts=null,Rt.H=s,Rt.A=u,Ne=a,ve!==null?0:(Xe=null,Ee=0,Bl(),en)}function PS(){for(;ve!==null&&!le();)J_(ve)}function J_(t){var n=p_(t.alternate,t,ga);t.memoizedProps=t.pendingProps,n===null?Nu(t):ve=n}function $_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=o_(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=o_(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:If(n);var s=n;s===xn&&(pe?(kl(s),s.tag===5&&s.stateNode!=null&&(je=s.stateNode)):(kl(s),pe=!0));default:g_(a,n),n=ve=Vm(n,ga),n=p_(a,n,ga)}t.memoizedProps=t.pendingProps,n===null?Nu(t):ve=n}function Dr(t,n,a,s){ca=Ts=null,If(n),mr=null,Uo=0;var u=n.return;try{if(MS(t,u,n,a,Ee)){en=1,cu(t,di(a,t.current)),ve=null;return}}catch(c){if(u!==null)throw ve=u,c;en=1,cu(t,di(a,t.current)),ve=null;return}n.flags&32768?(pe||s===1?t=!0:Er||(Ee&536870912)!==0?t=!1:(Wa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Dn.current,s!==null&&s.tag===13&&(s.flags|=16384))),tv(n,t)):Nu(n)}function Nu(t){var n=t;do{if((n.flags&32768)!==0){tv(n,Wa);return}t=n.return;var a=AS(n.alternate,n,ga);if(a!==null){ve=a;return}if(n=n.sibling,n!==null){ve=n;return}ve=n=t}while(n!==null);en===0&&(en=5)}function tv(t,n){do{var a=RS(t.alternate,t);if(a!==null){a.flags&=32767,ve=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ve=t;return}ve=t=a}while(t!==null);en=6,ve=null}function ev(t,n,a,s,u,c,v,E,L,j,nt,ht){t.cancelPendingCommit=null;do Lu();while($e!==0);if((Ne&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Xe&&(ve=Xe=null,Ee=0),Is=n,Ci=t,Wi=a,Ch=u,k_=s,zS(t,n,a,v,E,L,ht)}}function zS(t,n,a,s,u,c,v){var E=n.lanes|n.childLanes;if(Rh=E,E|=ff,Gc(t,a,E,s,u,c),Ar=null,(a&335544064)===a?(Rr=cS(t),s=10262):(Rr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,VS(Ot,function(){return Oh(),null})):(t.callbackNode=null,t.callbackPriority=0),vu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Rt.T,Rt.T=null,u=Bt.p,Bt.p=2,c=Ne,Ne|=4;try{CS(t,n,a)}finally{Ne=c,Bt.p=u,Rt.T=s}}$e=1,vu?br=lM(v,t.containerInfo,Rr,Uh,Nh,BS,Lh,Oh,IS):(Uh(),Nh(),Lh())}function IS(t){if($e!==0){var n=Ci.onRecoverableError;n(t,{componentStack:null})}}function BS(){$e===3&&($e=0,I_(Is,Ci),$e=4)}function Uh(){if($e===1){$e=0;var t=Ci,n=Is,a=Wi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Rt.T,Rt.T=null;var u=Bt.p;Bt.p=2;var c=Ne;Ne|=4;try{Xo=Su=!1,P_(n,t,a),a=qh;var v=Nm(t.containerInfo),E=a.focusedElem,L=a.selectionRange;if(v!==E&&E&&E.ownerDocument&&Um(E.ownerDocument.documentElement,E)){if(L!==null&&rf(E)){var j=L.start,nt=L.end;if(nt===void 0&&(nt=j),"selectionStart"in E)E.selectionStart=j,E.selectionEnd=Math.min(nt,E.value.length);else{var ht=E.ownerDocument||document,X=ht&&ht.defaultView||window;if(X.getSelection){var tt=X.getSelection(),wt=E.textContent.length,kt=Math.min(L.start,wt),ce=L.end===void 0?kt:Math.min(L.end,wt);!tt.extend&&kt>ce&&(v=ce,ce=kt,kt=v);var k=Dm(E,kt),B=Dm(E,ce);if(k&&B&&(tt.rangeCount!==1||tt.anchorNode!==k.node||tt.anchorOffset!==k.offset||tt.focusNode!==B.node||tt.focusOffset!==B.offset)){var J=ht.createRange();J.setStart(k.node,k.offset),tt.removeAllRanges(),kt>ce?(tt.addRange(J),tt.extend(B.node,B.offset)):(J.setEnd(B.node,B.offset),tt.addRange(J))}}}}for(ht=[],tt=E;tt=tt.parentNode;)tt.nodeType===1&&ht.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<ht.length;E++){var ft=ht[E];ft.element.scrollLeft=ft.left,ft.element.scrollTop=ft.top}}Br=!!jh,qh=jh=null}finally{Ne=c,Bt.p=u,Rt.T=s}}t.current=n,$e=2}}function Nh(){if($e===2){$e=0;var t=Ci,n=Is,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Rt.T,Rt.T=null;var s=Bt.p;Bt.p=2;var u=Ne;Ne|=4;try{w_(t,n.alternate,n)}finally{Ne=u,Bt.p=s,Rt.T=a}}$e=3}}function Lh(){if($e===4||$e===3){$e=0;var t=br;br=null,Ie();var n=Ci,a=Is,s=Wi,u=k_,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?$e=5:($e=0,Is=Ci=null,nv(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Ka=null),rt(s),a=a.stateNode,Ye&&typeof Ye.onCommitFiberRoot=="function")try{Ye.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Rt.T,c=Bt.p,Bt.p=2,Rt.T=null;try{for(var v=n.onRecoverableError,E=0;E<u.length;E++){var L=u[E];v(L.value,{componentStack:L.stack})}}finally{Rt.T=a,Bt.p=c}}if(u=Ar,v=Rr,Rr=null,u!==null&&(Ar=null,v===null&&(v=[]),t!==null))for(L=0;L<u.length;L++)a=(0,u[L])(v),a!==void 0&&t.finished.finally(a);(Wi&3)!==0&&Lu(),Zi(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===wu?Yo++:(Yo=0,wu=n):(Yo=0,wu=null),Wo(0)}}function nv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Co(n)))}function Lu(){return br!==null&&(br.skipTransition(),br=null),Uh(),Nh(),Lh(),Oh()}function Oh(){if($e!==5)return!1;var t=Ci,n=Rh;Rh=0;var a=rt(Wi),s=Rt.T,u=Bt.p;try{Bt.p=32>a?32:a,Rt.T=null,a=Ch,Ch=null;var c=Ci,v=Wi;if($e=0,Is=Ci=null,Wi=0,(Ne&6)!==0)throw Error(r(331));var E=Ne;if(Ne|=4,G_(c.current),B_(c,c.current,v,a),Ne=E,Wo(0,!1),Ye&&typeof Ye.onPostCommitFiberRoot=="function")try{Ye.onPostCommitFiberRoot(Ae,c)}catch{}return!0}finally{Bt.p=u,Rt.T=s,nv(t,n)}}function iv(t,n,a){n=di(a,n),n=Qf(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(vs(t,2),Zi(t))}function Pe(t,n,a){if(t.tag===3)iv(t,t,a);else for(;n!==null;){if(n.tag===3){iv(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ka===null||!Ka.has(s))){t=di(a,t),a=$g(2),s=Va(n,a,2),s!==null&&(t_(a,s,n,t),vs(s,2),Zi(s));break}}n=n.return}}function Ph(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new US;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(bh=!0,u.add(a),t=FS.bind(null,t,n,a),n.then(t,t))}function FS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xe===t&&(Ee&a)===a&&((en===4||en===3&&(Ee&62914560)===Ee&&300>G()-Au)&&(Ne&2)===0?wr(t,0):bu|=a,Tr===Ee&&(Tr=0)),Zi(t)}function av(t,n){n===0&&(n=Al()),t=Ss(t,n),t!==null&&(vs(t,n),Zi(t))}function HS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),av(t,a)}function GS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),av(t,a)}function VS(t,n){return Ht(t,n)}var Ur=null,Nr=null,zh=!1,Ou=!1,Ih=!1,Ja=0;function Zi(t){t!==Nr&&t.next===null&&(Nr===null?Ur=Nr=t:Nr=Nr.next=t),Ou=!0,zh||(zh=!0,kS())}function Wo(t,n){if(!Ih&&Ou){Ih=!0;do for(var a=!1,s=Ur;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var c=0;else{var v=s.suspendedLanes,E=s.pingedLanes;c=(1<<31-Pn(42|t)+1)-1,c&=u&~(v&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,lv(s,c))}else c=Ee,c=na(s,s===Xe?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Ua(s,c)||(a=!0,lv(s,c));s=s.next}while(a);Ih=!1}}function XS(){sv()}function sv(){Ou=zh=!1;var t=0;Ja!==0&&eM()&&(t=Ja);for(var n=G(),a=null,s=Ur;s!==null;){var u=s.next,c=rv(s,n);c===0?(s.next=null,a===null?Ur=u:a.next=u,u===null&&(Nr=a)):(a=s,(t!==0||(c&3)!==0)&&(Ou=!0)),s=u}$e!==0&&$e!==5||Wo(t),Ja!==0&&(Ja=0)}function rv(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var v=31-Pn(c),E=1<<v,L=u[v];L===-1?((E&a)===0||(E&s)!==0)&&(u[v]=Hc(E,n)):L<=n&&(t.expiredLanes|=E),c&=~E}if(n=Xe,a=Ee,a=na(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&me(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ua(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&me(s),rt(a)){case 2:case 8:a=vt;break;case 32:a=Ot;break;case 268435456:a=oe;break;default:a=Ot}return s=ov.bind(null,t),a=Ht(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&me(s),t.callbackPriority=2,t.callbackNode=null,2}function ov(t,n){if($e!==0&&$e!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Lu()&&t.callbackNode!==a)return null;var s=Ee;return s=na(t,t===Xe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(q_(t,s,n),rv(t,G()),t.callbackNode!=null&&t.callbackNode===a?ov.bind(null,t):null)}function lv(t,n){if(Lu())return null;q_(t,n,!0)}function kS(){iM(function(){(Ne&6)!==0?Ht(lt,XS):sv()})}function Bh(){if(Ja===0){var t=Rs;t===0&&(t=gs,gs<<=1,(gs&261888)===0&&(gs=256)),Ja=t}return Ja}function uv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Dl(t)}function jS(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var c=uv((u[Ut]||null).action),v=s.submitter;v&&(n=(n=v[Ut]||null)?uv(n.formAction):v.getAttribute("formAction"),n!==null&&(c=n,v=null));var E=new Ol("action","action",null,s,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ja!==0){var L=new FormData(u,v);qf(a,{pending:!0,data:L,method:u.method,action:c},null,L)}}else typeof c=="function"&&(E.preventDefault(),L=new FormData(u,v),qf(a,{pending:!0,data:L,method:u.method,action:c},c,L))},currentTarget:u}]})}}for(var Fh=0;Fh<cf.length;Fh++){var Hh=cf[Fh],qS=Hh.toLowerCase(),YS=Hh[0].toUpperCase()+Hh.slice(1);Ti(qS,"on"+YS)}Ti(Pm,"onAnimationEnd"),Ti(zm,"onAnimationIteration"),Ti(Im,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(nS,"onTransitionRun"),Ti(iS,"onTransitionStart"),Ti(aS,"onTransitionCancel"),Ti(Bm,"onTransitionEnd"),hn("onMouseEnter",["mouseout","mouseover"]),hn("onMouseLeave",["mouseout","mouseover"]),hn("onPointerEnter",["pointerout","pointerover"]),hn("onPointerLeave",["pointerout","pointerover"]),sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),sn("onBeforeInput",["compositionend","keypress","textInput","paste"]),sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zo));function cv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var v=s.length-1;0<=v;v--){var E=s[v],L=E.instance,j=E.currentTarget;if(E=E.listener,L!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=j;try{c(u)}catch(nt){Il(nt)}u.currentTarget=null,c=L}else for(v=0;v<s.length;v++){if(E=s[v],L=E.instance,j=E.currentTarget,E=E.listener,L!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=j;try{c(u)}catch(nt){Il(nt)}u.currentTarget=null,c=L}}}}function ye(t,n){var a=n[ee];a===void 0&&(a=n[ee]=new Set);var s=t+"__bubble";a.has(s)||(fv(n,t,2,!1),a.add(s))}function Gh(t,n,a){var s=0;n&&(s|=4),fv(a,t,s,n)}var Pu="_reactListening"+Math.random().toString(36).slice(2);function Vh(t){if(!t[Pu]){t[Pu]=!0,Na.forEach(function(a){a!=="selectionchange"&&(WS.has(a)||Gh(a,!1,t),Gh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Pu]||(n[Pu]=!0,Gh("selectionchange",!1,n))}}function fv(t,n,a,s){switch(t0(n)){case 2:var u=HM;break;case 8:u=GM;break;default:u=ld}a=u.bind(null,n,a,t),u=void 0,!Zc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Xh(t,n,a,s,u){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var v=s.tag;if(v===3||v===4){var E=s.stateNode.containerInfo;if(E===u)break;if(v===4)for(v=s.return;v!==null;){var L=v.tag;if((L===3||L===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;E!==null;){if(v=Yt(E),v===null)return;if(L=v.tag,L===5||L===6||L===26||L===27){s=c=v;continue t}E=E.parentNode}}s=s.return}fm(function(){var j=c,nt=Yc(a),ht=[];t:{var X=Fm.get(t);if(X!==void 0){var tt=Ol,wt=t;switch(t){case"keypress":if(Nl(a)===0)break t;case"keydown":case"keyup":tt=Nx;break;case"focusin":wt="focus",tt=$c;break;case"focusout":wt="blur",tt=$c;break;case"beforeblur":case"afterblur":tt=$c;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=xx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=Ix;break;case Pm:case zm:case Im:tt=Ex;break;case Bm:tt=Fx;break;case"scroll":case"scrollend":tt=vx;break;case"wheel":tt=Gx;break;case"copy":case"cut":case"paste":tt=bx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=gm;break;case"submit":tt=Px;break;case"toggle":case"beforetoggle":tt=Xx}var kt=(n&4)!==0,ce=!kt&&(t==="scroll"||t==="scrollend"),k=kt?X!==null?X+"Capture":null:X;kt=[];for(var B=j,J;B!==null;){var ft=B;if(J=ft.stateNode,ft=ft.tag,ft!==5&&ft!==26&&ft!==27||J===null||k===null||(ft=_o(B,k),ft!=null&&kt.push(Ko(B,ft,J))),ce)break;B=B.return}0<kt.length&&(X=new tt(X,wt,null,a,nt),ht.push({event:X,listeners:kt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",tt&&a!==qc&&(wt=a.relatedTarget||a.fromElement)&&(Yt(wt)||wt[Qt]))break t;(X||tt)&&(wt=nt.window===nt?nt:(tt=nt.ownerDocument)?tt.defaultView||tt.parentWindow:window,X?(tt=a.relatedTarget||a.toElement,X=j,tt=tt?Yt(tt):null,tt!==null&&(ce=f(tt),kt=tt.tag,tt!==ce||kt!==5&&kt!==27&&kt!==6)&&(tt=null)):(X=null,tt=j),X!==tt&&(kt=pm,ft="onMouseLeave",k="onMouseEnter",B="mouse",(t==="pointerout"||t==="pointerover")&&(kt=gm,ft="onPointerLeave",k="onPointerEnter",B="pointer"),ce=X==null?wt:Me(X),J=tt==null?wt:Me(tt),wt=new kt(ft,B+"leave",X,a,nt),wt.target=ce,wt.relatedTarget=J,ft=null,Yt(nt)===j&&(kt=new kt(k,B+"enter",tt,a,nt),kt.target=J,kt.relatedTarget=ce,ft=kt),ce=ft,kt=X&&tt?I(X,tt,ZS):null,X!==null&&hv(ht,wt,X,kt,!1),tt!==null&&ce!==null&&hv(ht,ce,tt,kt,!0)))}t:{if(X=j?Me(j):window,tt=X.nodeName&&X.nodeName.toLowerCase(),tt==="select"||tt==="input"&&X.type==="file")var Ft=Tm;else if(Mm(X))if(bm)Ft=$x;else{Ft=Qx;var Te=Kx}else tt=X.nodeName,!tt||tt.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?j&&jc(j.elementType)&&(Ft=Tm):Ft=Jx;if(Ft&&(Ft=Ft(t,j))){Em(ht,Ft,a,nt);break t}Te&&Te(t,X,j)}switch(Te=j?Me(j):window,t){case"focusin":(Mm(Te)||Te.contentEditable==="true")&&(rr=Te,of=j,bo=null);break;case"focusout":bo=of=rr=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Lm(ht,a,nt);break;case"selectionchange":if(eS)break;case"keydown":case"keyup":Lm(ht,a,nt)}var Wt;if(ef)t:{switch(t){case"compositionstart":var $t="onCompositionStart";break t;case"compositionend":$t="onCompositionEnd";break t;case"compositionupdate":$t="onCompositionUpdate";break t}$t=void 0}else sr?xm(t,a)&&($t="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&($t="onCompositionStart");$t&&(_m&&a.locale!=="ko"&&(sr||$t!=="onCompositionStart"?$t==="onCompositionEnd"&&sr&&(Wt=hm()):(La=nt,Kc="value"in La?La.value:La.textContent,sr=!0)),Te=zu(j,$t),0<Te.length&&($t=new mm($t,t,null,a,nt),ht.push({event:$t,listeners:Te}),Wt?$t.data=Wt:(Wt=Sm(a),Wt!==null&&($t.data=Wt)))),(Wt=jx?qx(t,a):Yx(t,a))&&($t=zu(j,"onBeforeInput"),0<$t.length&&(Te=new mm("onBeforeInput","beforeinput",null,a,nt),ht.push({event:Te,listeners:$t}),Te.data=Wt)),jS(ht,t,j,a,nt)}cv(ht,n)})}function Ko(t,n,a){return{instance:t,listener:n,currentTarget:a}}function zu(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=_o(t,a),u!=null&&s.unshift(Ko(t,u,c)),u=_o(t,n),u!=null&&s.push(Ko(t,u,c))),t.tag===3)return s;t=t.return}return[]}function ZS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function hv(t,n,a,s,u){for(var c=n._reactName,v=[];a!==null&&a!==s;){var E=a,L=E.alternate,j=E.stateNode;if(E=E.tag,L!==null&&L===s)break;E!==5&&E!==26&&E!==27||j===null||(L=j,u?(j=_o(a,c),j!=null&&v.unshift(Ko(a,j,L))):u||(j=_o(a,c),j!=null&&v.push(Ko(a,j,L)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var KS=/\r\n?/g,QS=/\u0000|\uFFFD/g;function dv(t){return(typeof t=="string"?t:""+t).replace(KS,`
`).replace(QS,"")}function pv(t,n){return n=dv(n),dv(t)===n}function ze(t,n,a,s,u,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||nr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&nr(t,""+s);else return;break;case"className":wl(t,"class",s);break;case"tabIndex":wl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":wl(t,a,s);break;case"style":um(t,s,c);return;case"data":if(n!=="object"){wl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Dl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&ze(t,n,"name",u.name,u,null),ze(t,n,"formEncType",u.formEncType,u,null),ze(t,n,"formMethod",u.formMethod,u,null),ze(t,n,"formTarget",u.formTarget,u,null)):(ze(t,n,"encType",u.encType,u,null),ze(t,n,"method",u.method,u,null),ze(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Dl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Fi);return;case"onScroll":s!=null&&ye("scroll",t);return;case"onScrollEnd":s!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Dl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Cl(t,"popover",s);break;case"xlinkActuate":aa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":aa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":aa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":aa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":aa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":aa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":aa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":aa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":aa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Cl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=gx.get(a)||a,Cl(t,a,s);else return}Ue=!0}function kh(t,n,a,s,u,c){switch(a){case"style":um(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")nr(t,s);else if(typeof s=="number"||typeof s=="bigint")nr(t,""+s);else return;break;case"onScroll":s!=null&&ye("scroll",t);return;case"onScrollEnd":s!=null&&ye("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Ut]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,u);break t}Ue=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Cl(t,a,s)}return}Ue=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var s=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var v=a[c];if(v!=null)switch(c){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ze(t,n,c,v,a,null)}}u&&ze(t,n,"srcSet",a.srcSet,a,null),s&&ze(t,n,"src",a.src,a,null);return;case"input":ye("invalid",t);var E=c=v=u=null,L=null,j=null;for(s in a)if(a.hasOwnProperty(s)){var nt=a[s];if(nt!=null)switch(s){case"name":u=nt;break;case"type":v=nt;break;case"checked":L=nt;break;case"defaultChecked":j=nt;break;case"value":c=nt;break;case"defaultValue":E=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(r(137,n));break;default:ze(t,n,s,nt,a,null)}}sm(t,c,E,L,j,v,u,!1);return;case"select":ye("invalid",t),s=v=c=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":c=E;break;case"defaultValue":v=E;break;case"multiple":s=E;default:ze(t,n,u,E,a,null)}n=c,a=v,t.multiple=!!s,n!=null?er(t,!!s,n,!1):a!=null&&er(t,!!s,a,!0);return;case"textarea":ye("invalid",t),c=u=s=null;for(v in a)if(a.hasOwnProperty(v)&&(E=a[v],E!=null))switch(v){case"value":s=E;break;case"defaultValue":u=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:ze(t,n,v,E,a,null)}om(t,s,u,c);return;case"option":for(L in a)if(a.hasOwnProperty(L)&&(s=a[L],s!=null))switch(L){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:ze(t,n,L,s,a,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(s=0;s<Zo.length;s++)ye(Zo[s],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(s=a[j],s!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ze(t,n,j,s,a,null)}return;default:if(jc(n)){for(nt in a)a.hasOwnProperty(nt)&&(s=a[nt],s!==void 0&&kh(t,n,nt,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&ze(t,n,E,s,a,null))}var JS={};function $S(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,v=null,E=null,L=null,j=null,nt=null;for(tt in a){var ht=a[tt];if(a.hasOwnProperty(tt)&&ht!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":L=ht;default:s.hasOwnProperty(tt)||ze(t,n,tt,null,s,ht)}}for(var X in s){var tt=s[X];if(ht=a[X],s.hasOwnProperty(X)&&(tt!=null||ht!=null))switch(X){case"type":tt!==ht&&(Ue=!0),c=tt;break;case"name":tt!==ht&&(Ue=!0),u=tt;break;case"checked":tt!==ht&&(Ue=!0),j=tt;break;case"defaultChecked":tt!==ht&&(Ue=!0),nt=tt;break;case"value":tt!==ht&&(Ue=!0),v=tt;break;case"defaultValue":tt!==ht&&(Ue=!0),E=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(r(137,n));break;default:tt!==ht&&ze(t,n,X,tt,s,ht)}}Xc(t,v,E,L,j,nt,c,u);return;case"select":tt=v=E=X=null;for(c in a)if(L=a[c],a.hasOwnProperty(c)&&L!=null)switch(c){case"value":break;case"multiple":tt=L;default:s.hasOwnProperty(c)||ze(t,n,c,null,s,L)}for(u in s)if(c=s[u],L=a[u],s.hasOwnProperty(u)&&(c!=null||L!=null))switch(u){case"value":c!==L&&(Ue=!0),X=c;break;case"defaultValue":c!==L&&(Ue=!0),E=c;break;case"multiple":c!==L&&(Ue=!0),v=c;default:c!==L&&ze(t,n,u,c,s,L)}n=E,a=v,s=tt,X!=null?er(t,!!a,X,!1):!!s!=!!a&&(n!=null?er(t,!!a,n,!0):er(t,!!a,a?[]:"",!1));return;case"textarea":tt=X=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:ze(t,n,E,null,s,u)}for(v in s)if(u=s[v],c=a[v],s.hasOwnProperty(v)&&(u!=null||c!=null))switch(v){case"value":u!==c&&(Ue=!0),X=u;break;case"defaultValue":u!==c&&(Ue=!0),tt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==c&&ze(t,n,v,u,s,c)}rm(t,X,tt);return;case"option":for(var wt in a)if(X=a[wt],a.hasOwnProperty(wt)&&X!=null&&!s.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:ze(t,n,wt,null,s,X)}for(L in s)if(X=s[L],tt=a[L],s.hasOwnProperty(L)&&X!==tt&&(X!=null||tt!=null))switch(L){case"selected":X!==tt&&(Ue=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:ze(t,n,L,X,s,tt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var kt in a)X=a[kt],a.hasOwnProperty(kt)&&X!=null&&!s.hasOwnProperty(kt)&&ze(t,n,kt,null,s,X);for(j in s)if(X=s[j],tt=a[j],s.hasOwnProperty(j)&&X!==tt&&(X!=null||tt!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(r(137,n));break;default:ze(t,n,j,X,s,tt)}return;default:if(jc(n)){for(var ce in a)X=a[ce],a.hasOwnProperty(ce)&&X!==void 0&&!s.hasOwnProperty(ce)&&kh(t,n,ce,void 0,s,X);for(nt in s)X=s[nt],tt=a[nt],!s.hasOwnProperty(nt)||X===tt||X===void 0&&tt===void 0||kh(t,n,nt,X,s,tt);return}}for(var k in a)X=a[k],a.hasOwnProperty(k)&&X!=null&&!s.hasOwnProperty(k)&&ze(t,n,k,null,s,X);for(ht in s)X=s[ht],tt=a[ht],!s.hasOwnProperty(ht)||X===tt||X==null&&tt==null||ze(t,n,ht,X,s,tt)}function mv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function tM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],c=u.transferSize,v=u.initiatorType,E=u.duration;if(c&&E&&mv(v)){for(v=0,E=u.responseEnd,s+=1;s<a.length;s++){var L=a[s],j=L.startTime;if(j>E)break;var nt=L.transferSize,ht=L.initiatorType;nt&&mv(ht)&&(L=L.responseEnd,v+=nt*(L<E?1:(E-j)/(L-j)))}if(--s,n+=8*(c+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var jh=null,qh=null;function Qo(t){return t.nodeType===9?t:t.ownerDocument}function gv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function _v(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function vv(t,n,a,s){return a=Qo(a).createElement(t),a[Tt]=s,a[Ut]=n,Ln(a,t,n),We(a),a}function Yh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Wh=null;function eM(){var t=window.event;return t&&t.type==="popstate"?t===Wh?!1:(Wh=t,!0):(Wh=null,!1)}var Zh=typeof setTimeout=="function"?setTimeout:void 0,nM=typeof clearTimeout=="function"?clearTimeout:void 0,yv=typeof Promise=="function"?Promise:void 0,xv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zh,iM=typeof queueMicrotask=="function"?queueMicrotask:typeof yv<"u"?function(t){return yv.resolve(null).then(t).catch(aM)}:Zh;function aM(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function Sv(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Fr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")id(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,id(a);for(var c=a.firstChild;c;){var v=c.nextSibling,E=c.nodeName;c[ke]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=v}}else a==="body"&&id(t.ownerDocument.body);a=u}while(a);Fr(n)}function Mv(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Ev(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Tv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function sM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return sM(n,a,t)}function rM(t){return t.documentElement.clientHeight}function oM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function lM(t,n,a,s,u,c,v,E,L){var j=n.nodeType===9?n:n.ownerDocument;try{var nt=j.startViewTransition({update:function(){var X=j.defaultView,tt=X.navigation&&X.navigation.transition,wt=j.fonts.status;s();var kt=[];if(wt==="loaded"&&(rM(j),j.fonts.status==="loading"&&kt.push(j.fonts.ready)),wt=kt.length,t!==null)for(var ce=t.suspenseyImages,k=0,B=0;B<ce.length;B++){var J=ce[B];if(!J.complete){var ft=J.getBoundingClientRect();if(0<ft.bottom&&0<ft.right&&ft.top<X.innerHeight&&ft.left<X.innerWidth){if(k+=jv(J),k>Fu){kt.length=wt;break}J=new Promise(oM.bind(J)),kt.push(J)}}}if(0<kt.length)return X=Promise.race([Promise.all(kt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(u,u),(tt?Promise.allSettled([tt.finished,X]):X).then(c,c);if(u(),tt)return tt.finished.then(c,c);c()},types:a});j.__reactViewTransition=nt;var ht=[];return nt.ready.then(function(){for(var X=j.documentElement.getAnimations({subtree:!0}),tt=0;tt<X.length;tt++){var wt=X[tt],kt=wt.effect,ce=kt.pseudoElement;if(ce!=null&&ce.startsWith("::view-transition")){ht.push(wt),wt=kt.getKeyframes();for(var k=ce=void 0,B=!0,J=0;J<wt.length;J++){var ft=wt[J],Ft=ft.width;if(ce===void 0)ce=Ft;else if(ce!==Ft){B=!1;break}if(Ft=ft.height,k===void 0)k=Ft;else if(k!==Ft){B=!1;break}delete ft.width,delete ft.height,ft.transform==="none"&&delete ft.transform}B&&ce!==void 0&&k!==void 0&&(kt.setKeyframes(wt),B=getComputedStyle(kt.target,kt.pseudoElement),B.width!==ce||B.height!==k)&&(B=wt[0],B.width=ce,B.height=k,B=wt[wt.length-1],B.width=ce,B.height=k,kt.setKeyframes(wt))}}v()},function(X){j.__reactViewTransition===nt&&(j.__reactViewTransition=null);try{if(typeof X=="object"&&X!==null)switch(X.name){case"InvalidStateError":(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null)}X!==null&&L(X)}finally{s(),u(),v()}}),nt.finished.finally(function(){for(var X=0;X<ht.length;X++)ht[X].cancel();j.__reactViewTransition===nt&&(j.__reactViewTransition=null),E()}),nt}catch{return s(),u(),v(),null}}function Bs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Bs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Bs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[u])}return s},Bs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function bv(t){return{name:t,group:new Bs("group",t),imagePair:new Bs("image-pair",t),old:new Bs("old",t),new:new Bs("new",t)}}function li(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}li.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Rv(c,t,n,a)===-1){var v=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(L){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,L):n.handleEvent(L)}),s!==null&&(u=v.removeEventListener.bind(v,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Lr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),p(this._fragmentFiber.child,!1,uM,t,E,s)}this._eventListeners=c}};function uM(t,n,a,s){return S(t).addEventListener(n,a,s),!1}li.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Rv(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var c=u.cleanup;u=Lr(u.optionsOrUseCapture),p(this._fragmentFiber.child,!1,cM,t,a,u),s.splice(n,1),c!==null&&c()}};function cM(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function Lr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Av(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Rv(t,n,a,s){if(t.length===0)return-1;s=Av(s);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&Av(c.optionsOrUseCapture)===s)return u}return-1}li.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];s.addEventListener(c.type,c.attachedListener,Lr(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],s.removeEventListener(c.type,c.attachedListener,Lr(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},li.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Cv,t,void 0,void 0)};function Cv(t,n){return t.tag===6?!1:(t=S(t),MM(t,n))}li.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Cv(n[a],t);a--);};function Qh(t,n){return n.push(t),!1}li.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=Qo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,fM,t,void 0,void 0))};function fM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}li.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,hM,t,void 0,void 0)};function hM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}li.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,dM,t,void 0,void 0);for(var a=n=0;a<wi.length;a++){var s=wi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):wi[n++]=s}wi.length=n}};function dM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var wi=[],Jh=!1;function pM(t,n,a){wi.push({fragmentInstance:t,observer:n,instance:a}),Jh||(Jh=!0,EM(function(){Jh=!1;var s=wi;wi=[];for(var u=0;u<s.length;u++){var c=s[u];c.observer.unobserve(c.instance)}}))}li.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,mM,t,void 0,void 0),t};function mM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}li.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},li.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,Qh,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),u=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),L=v&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&c&&v&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&u===t||L||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||gM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function gM(t,n,a,s,u){var c=Yt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=y(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=I(a,c,Y),n===null?n=!1:(p(n,!0,z,c,a),c=x,x=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=I(s,c,Y),n===null?n=!1:(p(n,!0,D,c,s),c=x,P=x=null,n=c!==null)),n):!1}function wv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}li.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),wv(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=S(u),wv(u,a)):S(u).scrollIntoView(t),s+=a?-1:1}};function _M(t,n){return t=S(t),Dv(t,n),!1}function Dv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Uv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Lr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var v=0,E=0;E<wi.length;E++){var L=wi[E];(L.fragmentInstance!==n||L.observer!==c||L.instance!==t)&&(wi[v++]=L)}wi.length=v,c.observe(t)}),Dv(t,n))}function vM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Lr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?pM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function $h(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$h(a),_e(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function yM(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[ke])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=vi(t.nextSibling),t===null)break}return null}function xM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=vi(t.nextSibling),t===null))return null;return t}function Nv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=vi(t.nextSibling),t===null))return null;return t}function td(t){return t.data==="$?"||t.data==="$~"}function ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function SM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function vi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nd=null;function Lv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return vi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Ov(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function MM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function EM(t){xv(function(){xv(function(n){return t(n)})})}function Pv(t,n,a){switch(n=Qo(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function zv(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&ze(t,n,s,null,JS,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),_e(t)}function id(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);_e(t)}var yi=new Map,Iv=new Set;function Jo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var _a=Bt.d;Bt.d={f:TM,r:bM,D:AM,C:RM,L:CM,m:wM,X:UM,S:DM,M:NM};function TM(){var t=_a.f(),n=Du();return t||n}function bM(t){var n=Ke(t);n!==null&&n.tag===5&&n.type==="form"?Fg(n):_a.r(t)}var Or=typeof document>"u"?null:document;function Bv(t,n,a){var s=Or;if(s&&typeof n=="string"&&n){var u=fi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Iv.has(u)||(Iv.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Ln(n,"link",t),We(n),s.head.appendChild(n)))}}function AM(t){_a.D(t),Bv("dns-prefetch",t,null)}function RM(t,n){_a.C(t,n),Bv("preconnect",t,n)}function CM(t,n,a){_a.L(t,n,a);var s=Or;if(s&&t&&n){var u='link[rel="preload"][as="'+fi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+fi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+fi(a.imageSizes)+'"]')):u+='[href="'+fi(t)+'"]';var c=u;switch(n){case"style":c=Pr(t);break;case"script":c=zr(t)}if(!(yi.has(c)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(c,t),s.querySelector(u)!==null||n==="style"&&s.querySelector($o(c))||n==="script"&&s.querySelector(tl(c))))){var v=s.createElement("link");Ln(v,"link",t),n==="style"&&(v[Ge]=!0,v.onload=v.onerror=function(){zn(v)}),We(v),s.head.appendChild(v)}}}function wM(t,n){_a.m(t,n);var a=Or;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+fi(s)+'"][href="'+fi(t)+'"]',c=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=zr(t)}if(!yi.has(c)&&(t=O({rel:"modulepreload",href:t},n),yi.set(c,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(tl(c)))return}s=a.createElement("link"),Ln(s,"link",t),We(s),a.head.appendChild(s)}}}function DM(t,n,a){_a.S(t,n,a);var s=Or;if(s&&t){var u=yn(s).hoistableStyles,c=Pr(t);n=n||"default";var v=u.get(c);if(!v){var E={loading:0,preload:null};if(v=s.querySelector($o(c)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(c))&&ad(t,a);var L=v=s.createElement("link");We(L),Ln(L,"link",t),L._p=new Promise(function(j,nt){L.onload=j,L.onerror=nt}),L.addEventListener("load",function(){E.loading|=1}),L.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Iu(v,n,s)}v={type:"stylesheet",instance:v,count:1,state:E},u.set(c,v)}}}function UM(t,n){_a.X(t,n);var a=Or;if(a&&t){var s=yn(a).hoistableScripts,u=zr(t),c=s.get(u);c||(c=a.querySelector(tl(u)),c||(t=O({src:t,async:!0},n),(n=yi.get(u))&&sd(t,n),c=a.createElement("script"),We(c),Ln(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function NM(t,n){_a.M(t,n);var a=Or;if(a&&t){var s=yn(a).hoistableScripts,u=zr(t),c=s.get(u);c||(c=a.querySelector(tl(u)),c||(t=O({src:t,async:!0,type:"module"},n),(n=yi.get(u))&&sd(t,n),c=a.createElement("script"),We(c),Ln(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function Fv(t,n,a,s){var u=(u=N.current)?Jo(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Pr(a.href),n=yn(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Pr(a.href);var c=yn(u).hoistableStyles,v=c.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,v),(c=u.querySelector($o(t)))?c._p||(v.instance=c,v.state.loading=5):(c=yi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,c)),LM(u,t,c,v.state))),n&&s===null)throw Error(r(528,""));return v}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zr(a),n=yn(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Pr(t){return'href="'+fi(t)+'"'}function $o(t){return'link[rel="stylesheet"]['+t+"]"}function Hv(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function LM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ge]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ge]=!0,n.onload=n.onerror=zn.bind(null,n),Ln(n,"link",a),We(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function zr(t){return'[src="'+fi(t)+'"]'}function tl(t){return"script[async]"+t}function Gv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+fi(a.href)+'"]');if(s)return n.instance=s,We(s),s;var u=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),We(s),Ln(s,"style",u),Iu(s,a.precedence,t),n.instance=s;case"stylesheet":u=Pr(a.href);var c=t.querySelector($o(u));if(c)return n.state.loading|=4,n.instance=c,We(c),c;s=Hv(a),(u=yi.get(u))&&ad(s,u),c=(t.ownerDocument||t).createElement("link"),We(c);var v=c;return v._p=new Promise(function(E,L){v.onload=E,v.onerror=L}),Ln(c,"link",s),n.state.loading|=4,Iu(c,a.precedence,t),n.instance=c;case"script":return c=zr(a.src),(u=t.querySelector(tl(c)))?(n.instance=u,We(u),u):(s=a,(u=yi.get(c))&&(s=O({},a),sd(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),We(u),Ln(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Iu(s,a.precedence,t));return n.instance}function Iu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,c=u,v=0;v<s.length;v++){var E=s[v];if(E.dataset.precedence===n)c=E;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Bu=null;function Vv(t,n,a){if(Bu===null){var s=new Map,u=Bu=new Map;u.set(a,s)}else u=Bu,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[ke]||c[Tt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var v=c.getAttribute(n)||"";v=t+v;var E=s.get(v);E?E.push(c):s.set(v,[c])}}return s}function rd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function OM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Xv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function kv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function jv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function qv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=jv(n),t.suspenseyImages.push(n)),t=IM.bind(t),n.decode().then(t,t))}function PM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Pr(s.href),c=n.querySelector($o(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=el.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,We(c);return}c=n.ownerDocument||n,s=Hv(s),(u=yi.get(u))&&ad(s,u),c=c.createElement("link"),We(c);var v=c;v._p=new Promise(function(E,L){v.onload=E,v.onerror=L}),Ln(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=el.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Fu=0;function zM(t,n){return t.stylesheets&&t.count===0&&Gu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Fu===0&&(Fu=62500*tM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Fu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function Yv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Gu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function el(){this.count--,Yv(this)}function IM(){this.imgCount--,Yv(this)}var Hu=null;function Gu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hu=new Map,n.forEach(BM,t),Hu=null,el.call(t))}function BM(t,n){if(!(n.state.loading&4)){var a=Hu.get(t);if(a)var s=a.get(null);else{a=new Map,Hu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var v=u[c];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),s=v)}s&&a.set(null,s)}u=n.instance,v=u.getAttribute("data-precedence"),c=a.get(v)||s,c===s&&a.set(null,u),a.set(v,u),this.count++,s=el.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Ir={$$typeof:dt,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function FM(t,n,a,s,u,c,v,E,L){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=go(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=go(0),this.hiddenUpdates=go(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=L,this.transitionTypes=null,this.incompleteTransitions=new Map}function Wv(t,n,a,s,u,c,v,E,L,j,nt,ht){return t=new FM(t,n,a,v,L,j,nt,ht,E),n=1,c===!0&&(n|=24),c=qn(3,null,null,n),t.current=c,c.stateNode=t,n=Sf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},bf(c),t}function Zv(t){return t?(t=ur,t):ur}function Kv(t,n,a,s,u,c){u=Zv(u),s.context===null?s.context=u:s.pendingContext=u,s=Ga(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Va(t,s,n),a!==null&&(Kn(a,t,n),No(a,t,n))}function Qv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function od(t,n){Qv(t,n),(t=t.alternate)&&Qv(t,n)}function Jv(t){if(t.tag===13||t.tag===31){var n=Ss(t,67108864);n!==null&&Kn(n,t,67108864),od(t,67108864)}}function $v(t){if(t.tag===13||t.tag===31){var n=oi();n=at(n);var a=Ss(t,n);a!==null&&Kn(a,t,n),od(t,n)}}var Br=!0;function HM(t,n,a,s){var u=Rt.T;Rt.T=null;var c=Bt.p;try{Bt.p=2,ld(t,n,a,s)}finally{Bt.p=c,Rt.T=u}}function GM(t,n,a,s){var u=Rt.T;Rt.T=null;var c=Bt.p;try{Bt.p=8,ld(t,n,a,s)}finally{Bt.p=c,Rt.T=u}}function ld(t,n,a,s){if(Br){var u=ud(s);if(u===null)Xh(t,n,s,Vu,a),e0(t,s);else if(XM(u,t,n,a,s))s.stopPropagation();else if(e0(t,s),n&4&&-1<VM.indexOf(t)){for(;u!==null;){var c=Ke(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var v=Bi(c.pendingLanes);if(v!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;v;){var L=1<<31-Pn(v);E.entanglements[1]|=L,v&=~L}Zi(c),(Ne&6)===0&&(Ru=G()+500,Wo(0))}}break;case 31:case 13:E=Ss(c,2),E!==null&&Kn(E,c,2),Du(),od(c,2)}if(c=ud(s),c===null&&Xh(t,n,s,Vu,a),c===u)break;u=c}u!==null&&s.stopPropagation()}else Xh(t,n,s,null,a)}}function ud(t){return t=Yc(t),cd(t)}var Vu=null;function cd(t){if(Vu=null,t=Yt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Vu=t,null}function t0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case lt:return 2;case vt:return 8;case Ot:case It:return 32;case oe:return 268435456;default:return 32}default:return 32}}var fd=!1,ts=null,es=null,ns=null,nl=new Map,il=new Map,is=[],VM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function e0(t,n){switch(t){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":nl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":il.delete(n.pointerId)}}function al(t,n,a,s,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[u]},n!==null&&(n=Ke(n),n!==null&&Jv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function XM(t,n,a,s,u){switch(n){case"focusin":return ts=al(ts,t,n,a,s,u),!0;case"dragenter":return es=al(es,t,n,a,s,u),!0;case"mouseover":return ns=al(ns,t,n,a,s,u),!0;case"pointerover":var c=u.pointerId;return nl.set(c,al(nl.get(c)||null,t,n,a,s,u)),!0;case"gotpointercapture":return c=u.pointerId,il.set(c,al(il.get(c)||null,t,n,a,s,u)),!0}return!1}function n0(t){var n=Yt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){$v(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){$v(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ud(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);qc=s,a.target.dispatchEvent(s),qc=null}else return n=Ke(a),n!==null&&Jv(n),t.blockedOn=a,!1;n.shift()}return!0}function i0(t,n,a){Xu(t)&&a.delete(n)}function kM(){fd=!1,ts!==null&&Xu(ts)&&(ts=null),es!==null&&Xu(es)&&(es=null),ns!==null&&Xu(ns)&&(ns=null),nl.forEach(i0),il.forEach(i0)}function ku(t,n){t.blockedOn===n&&(t.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,kM)))}var ju=null;function a0(t){ju!==t&&(ju=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ju===t&&(ju=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(cd(s||a)===null)continue;break}var c=Ke(a);c!==null&&(t.splice(n,3),n-=3,qf(c,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Fr(t){function n(L){return ku(L,t)}ts!==null&&ku(ts,t),es!==null&&ku(es,t),ns!==null&&ku(ns,t),nl.forEach(n),il.forEach(n);for(var a=0;a<is.length;a++){var s=is[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<is.length&&(a=is[0],a.blockedOn===null);)n0(a),a.blockedOn===null&&is.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],c=a[s+1],v=u[Ut]||null;if(typeof c=="function")v||a0(a);else if(v){var E=null;if(c&&c.hasAttribute("formAction")){if(u=c,v=c[Ut]||null)E=v.formAction;else if(cd(u)!==null)continue}else E=v.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),a0(a)}}}function s0(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function hd(t){this._internalRoot=t}qu.prototype.render=hd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=oi();Kv(a,s,t,n,null,null)},qu.prototype.unmount=hd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Kv(t.current,2,null,t,null,null),Du(),n[Qt]=null}};function qu(t){this._internalRoot=t}qu.prototype.unstable_scheduleHydration=function(t){if(t){var n=K();t={blockedOn:null,target:t,priority:n};for(var a=0;a<is.length&&n!==0&&n<is[a].priority;a++);is.splice(a,0,t),a===0&&n0(t)}};var r0=e.version;if(r0!=="19.3.1")throw Error(r(527,r0,"19.3.1"));Bt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var jM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yu.isDisabled&&Yu.supportsFiber)try{Ae=Yu.inject(jM),Ye=Yu}catch{}}return rl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=Zg,c=Kg,v=Qg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Wv(t,1,!1,null,null,a,s,null,u,c,v,s0),t[Qt]=n.current,Vh(t),new hd(n)},rl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",c=Zg,v=Kg,E=Qg,L=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(L=a.formState)),n=Wv(t,1,!0,n,a??null,s,u,L,c,v,E,s0),n.context=Zv(null),a=n.current,s=oi(),s=at(s),u=Ga(s),u.callback=null,Va(a,u,s),a=s,n.current.lanes=a,vs(n,a),Zi(n),t[Qt]=n.current,Vh(t),new qu(n)},rl.version="19.3.1",rl}var g0;function nE(){if(g0)return md.exports;g0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),md.exports=eE(),md.exports}var iE=nE();const aE=Dy(iE);function sE({items:o,isOpen:e,onClose:i,onChangeQuantity:r,onCheckout:l}){const f=o.reduce((h,d)=>h+d.product.price*d.quantity,0);return e?it.jsx("div",{className:"cart-overlay",onMouseDown:h=>{h.target===h.currentTarget&&i()},children:it.jsxs("aside",{className:"cart-panel","aria-label":"Корзина","aria-modal":"true",role:"dialog",children:[it.jsxs("div",{className:"cart-panel__header",children:[it.jsxs("div",{children:[it.jsx("span",{className:"section-kicker",children:"ВАШ ВЫБОР"}),it.jsxs("h2",{children:["Корзина ",it.jsxs("span",{children:["(",o.reduce((h,d)=>h+d.quantity,0),")"]})]})]}),it.jsx("button",{className:"cart-close",type:"button",onClick:i,"aria-label":"Закрыть корзину",children:"×"})]}),o.length===0?it.jsxs("div",{className:"cart-empty",children:[it.jsx("span",{className:"cart-empty__icon",children:"○"}),it.jsx("p",{children:"Пока здесь ничего нет"}),it.jsx("span",{children:"Выберите предмет, который станет частью вашего дома."}),it.jsx("button",{type:"button",className:"button button--primary",onClick:i,children:"Перейти к покупкам"})]}):it.jsxs(it.Fragment,{children:[it.jsx("div",{className:"cart-items",children:o.map(({product:h,quantity:d})=>it.jsxs("div",{className:"cart-item",children:[it.jsx("img",{src:h.image||"/hw13/images/line-chair.svg",alt:""}),it.jsxs("div",{className:"cart-item__info",children:[it.jsx("span",{className:"product-card__meta",children:h.category}),it.jsx("strong",{children:h.name}),it.jsxs("span",{children:[new Intl.NumberFormat("ru-KG").format(h.price)," сом"]}),it.jsxs("div",{className:"quantity-control","aria-label":`Количество товара ${h.name}`,children:[it.jsx("button",{type:"button","aria-label":"Уменьшить количество",onClick:()=>r(h.id,d-1),children:"−"}),it.jsx("span",{children:d}),it.jsx("button",{type:"button","aria-label":"Увеличить количество",onClick:()=>r(h.id,d+1),children:"+"})]})]}),it.jsx("button",{className:"cart-remove",type:"button",onClick:()=>r(h.id,0),"aria-label":`Удалить ${h.name}`,children:"×"})]},h.id))}),it.jsxs("div",{className:"cart-summary",children:[it.jsxs("div",{children:[it.jsx("span",{children:"Итого"}),it.jsxs("strong",{children:[new Intl.NumberFormat("ru-KG").format(f)," сом"]})]}),it.jsx("p",{children:"Стоимость доставки уточнит менеджер"}),it.jsxs("button",{className:"button button--primary",type:"button",onClick:l,children:["Оформить заказ ",it.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]})]})}):null}function rE(){return it.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[it.jsx("path",{d:"M5 8.5h14l1 12H4l1-12Z"}),it.jsx("path",{d:"M9 9V6a3 3 0 0 1 6 0v3"})]})}function oE({cartCount:o,onCartClick:e}){return it.jsxs("header",{className:"site-header",children:[it.jsxs("a",{className:"brand",href:"#top","aria-label":"FORMA Studio — на главную",children:[it.jsx("span",{className:"brand__name",children:"FORMA"}),it.jsx("span",{className:"brand__caption",children:"STUDIO"})]}),it.jsxs("nav",{className:"main-nav","aria-label":"Главная навигация",children:[it.jsx("a",{href:"#top",children:"Главная"}),it.jsx("a",{href:"#catalog",children:"Каталог"}),it.jsx("a",{href:"#about",children:"О бренде"}),it.jsx("a",{href:"#contacts",children:"Контакты"})]}),it.jsxs("button",{className:"header-cart",type:"button",onClick:e,"aria-label":`Корзина, товаров: ${o}`,children:[it.jsx(rE,{}),it.jsx("span",{className:"header-cart__label",children:"Корзина"}),it.jsx("span",{className:"cart-count","aria-live":"polite",children:o})]})]})}function lE({product:o,onClick:e}){return it.jsxs("button",{className:"product-card",type:"button",onClick:()=>e(o),children:[it.jsxs("span",{className:"product-card__image-wrap",children:[it.jsx("img",{src:o.image,alt:o.imageAlt,loading:"lazy"}),it.jsx("span",{className:"product-card__arrow","aria-hidden":"true",children:"↗"})]}),it.jsx("span",{className:"product-card__meta",children:o.category}),it.jsx("span",{className:"product-card__name",children:o.name}),it.jsxs("span",{className:"product-card__price",children:[new Intl.NumberFormat("ru-KG").format(o.price)," сом"]})]})}function uE(o){return new Intl.NumberFormat("ru-KG").format(o)}function cE({product:o,onAddToCart:e,onBuyNow:i}){return it.jsxs("div",{className:"product-info",children:[it.jsxs("div",{className:"product-info__intro",children:[it.jsx("div",{className:"product-info__category",children:o.category}),it.jsx("h1",{children:o.name}),it.jsx("p",{className:"product-info__description",children:"Мягкая форма, чистые линии и природные материалы. NORD создан для медленных утренних кофе и долгих разговоров."}),it.jsxs("div",{className:"product-info__swatches","aria-label":"Цвет: тёплый песочный",children:[it.jsx("span",{className:"swatch swatch--sand"}),it.jsx("span",{className:"swatch swatch--olive"}),it.jsx("span",{className:"swatch swatch--charcoal"}),it.jsx("span",{className:"swatch-label",children:"Тёплый песочный"})]}),it.jsxs("div",{className:"product-info__price",children:[uE(o.price)," ",it.jsx("span",{children:"сом"})]}),it.jsxs("div",{className:"stock-status",children:[it.jsx("i",{})," В наличии ",it.jsx("span",{children:"·"})," Доставка 3–5 дней"]}),it.jsxs("div",{className:"product-info__actions",children:[it.jsxs("button",{className:"button button--primary",type:"button",onClick:e,children:["Добавить в корзину ",it.jsx("span",{"aria-hidden":"true",children:"↗"})]}),it.jsx("button",{className:"button button--secondary",type:"button",onClick:i,children:"Купить сейчас"})]}),it.jsxs("div",{className:"product-info__note",children:[it.jsx("span",{children:"✳"})," Бесплатная доставка по Бишкеку"]})]}),it.jsxs("div",{className:"product-info__details",children:[it.jsx("span",{children:"01 / ПРЕДМЕТЫ ДЛЯ ЖИЗНИ"}),it.jsx("span",{children:"РАЗРАБОТАНО В БИШКЕКЕ"})]})]})}const fE=[["Каркас","Массив ясеня"],["Обивка","Букле, 100% шерсть"],["Цвет","Тёплый песочный"],["Высота","78 см"],["Ширина","64 см"],["Глубина","68 см"],["Производство","Кыргызстан"]];function hE(){return it.jsxs("section",{className:"specs","aria-labelledby":"specs-title",children:[it.jsx("div",{className:"section-kicker",children:"ПРОДУМАНО ДО ДЕТАЛЕЙ"}),it.jsx("h2",{id:"specs-title",children:"Характеристики"}),it.jsx("dl",{className:"specs__list",children:fE.map(([o,e])=>it.jsxs("div",{className:"specs__row",children:[it.jsx("dt",{children:o}),it.jsx("dd",{children:e})]},o))})]})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vp="175",no={ROTATE:0,DOLLY:1,PAN:2},to={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dE=0,_0=1,pE=2,Uy=1,mE=2,Ta=3,wa=0,ti=1,ba=2,ds=0,io=1,v0=2,y0=3,x0=4,gE=5,qs=100,_E=101,vE=102,yE=103,xE=104,SE=200,ME=201,EE=202,TE=203,tp=204,ep=205,bE=206,AE=207,RE=208,CE=209,wE=210,DE=211,UE=212,NE=213,LE=214,np=0,ip=1,ap=2,so=3,sp=4,rp=5,op=6,lp=7,Xp=0,OE=1,PE=2,ps=0,zE=1,IE=2,BE=3,Ny=4,FE=5,HE=6,GE=7,Ly=300,ro=301,oo=302,up=303,cp=304,zc=306,Dc=1e3,Ws=1001,fp=1002,zi=1003,VE=1004,Wu=1005,Qi=1006,yd=1007,Zs=1008,Da=1009,Oy=1010,Py=1011,gl=1012,kp=1013,Ks=1014,Aa=1015,Sl=1016,jp=1017,qp=1018,_l=1020,zy=35902,Iy=1021,By=1022,Pi=1023,Fy=1024,Hy=1025,vl=1026,yl=1027,Gy=1028,Yp=1029,Vy=1030,Wp=1031,Zp=1033,Sc=33776,Mc=33777,Ec=33778,Tc=33779,hp=35840,dp=35841,pp=35842,mp=35843,gp=36196,_p=37492,vp=37496,yp=37808,xp=37809,Sp=37810,Mp=37811,Ep=37812,Tp=37813,bp=37814,Ap=37815,Rp=37816,Cp=37817,wp=37818,Dp=37819,Up=37820,Np=37821,bc=36492,Lp=36494,Op=36495,Xy=36283,Pp=36284,zp=36285,Ip=36286,XE=3200,kE=3201,Kp=0,jE=1,hs="",Tn="srgb",lo="srgb-linear",Uc="linear",Fe="srgb",Hr=7680,S0=519,qE=512,YE=513,WE=514,ky=515,ZE=516,KE=517,QE=518,JE=519,M0=35044,E0="300 es",Ra=2e3,Nc=2001;class $s{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ac=Math.PI/180,Bp=180/Math.PI;function Ml(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Bn[o&255]+Bn[o>>8&255]+Bn[o>>16&255]+Bn[o>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[i&63|128]+Bn[i>>8&255]+"-"+Bn[i>>16&255]+Bn[i>>24&255]+Bn[r&255]+Bn[r>>8&255]+Bn[r>>16&255]+Bn[r>>24&255]).toLowerCase()}function xe(o,e,i){return Math.max(e,Math.min(i,o))}function $E(o,e){return(o%e+e)%e}function xd(o,e,i){return(1-i)*o+i*e}function ol(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Qn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const tT={DEG2RAD:Ac};class ae{constructor(e=0,i=0){ae.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=xe(this.x,e.x,i.x),this.y=xe(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=xe(this.x,e,i),this.y=xe(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xe(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(xe(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*l+e.x,this.y=f*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(e,i,r,l,f,h,d,m,g){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,m,g)}set(e,i,r,l,f,h,d,m,g){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=f,_[5]=m,_[6]=r,_[7]=h,_[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[3],m=r[6],g=r[1],_=r[4],p=r[7],y=r[2],M=r[5],T=r[8],A=l[0],S=l[3],x=l[6],P=l[1],z=l[4],D=l[7],Y=l[2],I=l[5],O=l[8];return f[0]=h*A+d*P+m*Y,f[3]=h*S+d*z+m*I,f[6]=h*x+d*D+m*O,f[1]=g*A+_*P+p*Y,f[4]=g*S+_*z+p*I,f[7]=g*x+_*D+p*O,f[2]=y*A+M*P+T*Y,f[5]=y*S+M*z+T*I,f[8]=y*x+M*D+T*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],g=e[7],_=e[8];return i*h*_-i*d*g-r*f*_+r*d*m+l*f*g-l*h*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],g=e[7],_=e[8],p=_*h-d*g,y=d*m-_*f,M=g*f-h*m,T=i*p+r*y+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=p*A,e[1]=(l*g-_*r)*A,e[2]=(d*r-l*h)*A,e[3]=y*A,e[4]=(_*i-l*m)*A,e[5]=(l*f-d*i)*A,e[6]=M*A,e[7]=(r*m-g*i)*A,e[8]=(h*i-r*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,f,h,d){const m=Math.cos(f),g=Math.sin(f);return this.set(r*m,r*g,-r*(m*h+g*d)+h+e,-l*g,l*m,-l*(-g*h+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Sd.makeScale(e,i)),this}rotate(e){return this.premultiply(Sd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Sd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sd=new fe;function jy(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function xl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function eT(){const o=xl("canvas");return o.style.display="block",o}const T0={};function Rc(o){o in T0||(T0[o]=!0,console.warn(o))}function nT(o,e,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}function iT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function aT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const b0=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),A0=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sT(){const o={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Fe&&(l.r=Ca(l.r),l.g=Ca(l.g),l.b=Ca(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Fe&&(l.r=ao(l.r),l.g=ao(l.g),l.b=ao(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===hs?Uc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[lo]:{primaries:e,whitePoint:r,transfer:Uc,toXYZ:b0,fromXYZ:A0,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:r,transfer:Fe,toXYZ:b0,fromXYZ:A0,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),o}const Ce=sT();function Ca(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ao(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Gr;class rT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Gr===void 0&&(Gr=xl("canvas")),Gr.width=e.width,Gr.height=e.height;const l=Gr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Gr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=xl("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Ca(f[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ca(i[r]/255)*255):i[r]=Ca(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let oT=0;class Qp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=Ml(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Md(l[h].image)):f.push(Md(l[h]))}else f=Md(l);r.url=f}return i||(e.images[this.uuid]=r),r}}function Md(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?rT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lT=0;class Hn extends $s{constructor(e=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,r=Ws,l=Ws,f=Qi,h=Zs,d=Pi,m=Da,g=Hn.DEFAULT_ANISOTROPY,_=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=Ml(),this.name="",this.source=new Qp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=m,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ly)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dc:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case fp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dc:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case fp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Ly;Hn.DEFAULT_ANISOTROPY=1;class nn{constructor(e=0,i=0,r=0,l=1){nn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,f;const m=e.elements,g=m[0],_=m[4],p=m[8],y=m[1],M=m[5],T=m[9],A=m[2],S=m[6],x=m[10];if(Math.abs(_-y)<.01&&Math.abs(p-A)<.01&&Math.abs(T-S)<.01){if(Math.abs(_+y)<.1&&Math.abs(p+A)<.1&&Math.abs(T+S)<.1&&Math.abs(g+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(g+1)/2,D=(M+1)/2,Y=(x+1)/2,I=(_+y)/4,O=(p+A)/4,V=(T+S)/4;return z>D&&z>Y?z<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(z),l=I/r,f=O/r):D>Y?D<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(D),r=I/l,f=V/l):Y<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(Y),r=O/f,l=V/f),this.set(r,l,f,i),this}let P=Math.sqrt((S-T)*(S-T)+(p-A)*(p-A)+(y-_)*(y-_));return Math.abs(P)<.001&&(P=1),this.x=(S-T)/P,this.y=(p-A)/P,this.z=(y-_)/P,this.w=Math.acos((g+M+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=xe(this.x,e.x,i.x),this.y=xe(this.y,e.y,i.y),this.z=xe(this.z,e.z,i.z),this.w=xe(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=xe(this.x,e,i),this.y=xe(this.y,e,i),this.z=xe(this.z,e,i),this.w=xe(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xe(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uT extends $s{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new nn(0,0,e,i),this.scissorTest=!1,this.viewport=new nn(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new Hn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Qp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends uT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class qy extends Hn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cT extends Hn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,f,h,d){let m=r[l+0],g=r[l+1],_=r[l+2],p=r[l+3];const y=f[h+0],M=f[h+1],T=f[h+2],A=f[h+3];if(d===0){e[i+0]=m,e[i+1]=g,e[i+2]=_,e[i+3]=p;return}if(d===1){e[i+0]=y,e[i+1]=M,e[i+2]=T,e[i+3]=A;return}if(p!==A||m!==y||g!==M||_!==T){let S=1-d;const x=m*y+g*M+_*T+p*A,P=x>=0?1:-1,z=1-x*x;if(z>Number.EPSILON){const Y=Math.sqrt(z),I=Math.atan2(Y,x*P);S=Math.sin(S*I)/Y,d=Math.sin(d*I)/Y}const D=d*P;if(m=m*S+y*D,g=g*S+M*D,_=_*S+T*D,p=p*S+A*D,S===1-d){const Y=1/Math.sqrt(m*m+g*g+_*_+p*p);m*=Y,g*=Y,_*=Y,p*=Y}}e[i]=m,e[i+1]=g,e[i+2]=_,e[i+3]=p}static multiplyQuaternionsFlat(e,i,r,l,f,h){const d=r[l],m=r[l+1],g=r[l+2],_=r[l+3],p=f[h],y=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+_*p+m*M-g*y,e[i+1]=m*T+_*y+g*p-d*M,e[i+2]=g*T+_*M+d*y-m*p,e[i+3]=_*T-d*p-m*y-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,m=Math.sin,g=d(r/2),_=d(l/2),p=d(f/2),y=m(r/2),M=m(l/2),T=m(f/2);switch(h){case"XYZ":this._x=y*_*p+g*M*T,this._y=g*M*p-y*_*T,this._z=g*_*T+y*M*p,this._w=g*_*p-y*M*T;break;case"YXZ":this._x=y*_*p+g*M*T,this._y=g*M*p-y*_*T,this._z=g*_*T-y*M*p,this._w=g*_*p+y*M*T;break;case"ZXY":this._x=y*_*p-g*M*T,this._y=g*M*p+y*_*T,this._z=g*_*T+y*M*p,this._w=g*_*p-y*M*T;break;case"ZYX":this._x=y*_*p-g*M*T,this._y=g*M*p+y*_*T,this._z=g*_*T-y*M*p,this._w=g*_*p+y*M*T;break;case"YZX":this._x=y*_*p+g*M*T,this._y=g*M*p+y*_*T,this._z=g*_*T-y*M*p,this._w=g*_*p-y*M*T;break;case"XZY":this._x=y*_*p-g*M*T,this._y=g*M*p-y*_*T,this._z=g*_*T+y*M*p,this._w=g*_*p+y*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],f=i[8],h=i[1],d=i[5],m=i[9],g=i[2],_=i[6],p=i[10],y=r+d+p;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(_-m)*M,this._y=(f-g)*M,this._z=(h-l)*M}else if(r>d&&r>p){const M=2*Math.sqrt(1+r-d-p);this._w=(_-m)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+g)/M}else if(d>p){const M=2*Math.sqrt(1+d-r-p);this._w=(f-g)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(m+_)/M}else{const M=2*Math.sqrt(1+p-r-d);this._w=(h-l)/M,this._x=(f+g)/M,this._y=(m+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xe(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,f=e._z,h=e._w,d=i._x,m=i._y,g=i._z,_=i._w;return this._x=r*_+h*d+l*g-f*m,this._y=l*_+h*m+f*d-r*g,this._z=f*_+h*g+r*m-l*d,this._w=h*_-r*d-l*m-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=f,this;const m=1-d*d;if(m<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(m),_=Math.atan2(g,d),p=Math.sin((1-i)*_)/g,y=Math.sin(i*_)/g;return this._w=h*p+this._w*y,this._x=r*p+this._x*y,this._y=l*p+this._y*y,this._z=f*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,i=0,r=0){$.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(R0.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(R0.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,f=e.x,h=e.y,d=e.z,m=e.w,g=2*(h*l-d*r),_=2*(d*i-f*l),p=2*(f*r-h*i);return this.x=i+m*g+h*p-d*_,this.y=r+m*_+d*g-f*p,this.z=l+m*p+f*_-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=xe(this.x,e.x,i.x),this.y=xe(this.y,e.y,i.y),this.z=xe(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=xe(this.x,e,i),this.y=xe(this.y,e,i),this.z=xe(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xe(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,f=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-f*d,this.y=f*h-r*m,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ed.copy(this).projectOnVector(e),this.sub(Ed)}reflect(e){return this.sub(Ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(xe(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ed=new $,R0=new Js;class co{constructor(e=new $(1/0,1/0,1/0),i=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Di):Di.fromBufferAttribute(f,h),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zu.copy(r.boundingBox)),Zu.applyMatrix4(e.matrixWorld),this.union(Zu)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ll),Ku.subVectors(this.max,ll),Vr.subVectors(e.a,ll),Xr.subVectors(e.b,ll),kr.subVectors(e.c,ll),ss.subVectors(Xr,Vr),rs.subVectors(kr,Xr),Fs.subVectors(Vr,kr);let i=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Fs.z,Fs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Fs.z,0,-Fs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Fs.y,Fs.x,0];return!Td(i,Vr,Xr,kr,Ku)||(i=[1,0,0,0,1,0,0,0,1],!Td(i,Vr,Xr,kr,Ku))?!1:(Qu.crossVectors(ss,rs),i=[Qu.x,Qu.y,Qu.z],Td(i,Vr,Xr,kr,Ku))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const va=[new $,new $,new $,new $,new $,new $,new $,new $],Di=new $,Zu=new co,Vr=new $,Xr=new $,kr=new $,ss=new $,rs=new $,Fs=new $,ll=new $,Ku=new $,Qu=new $,Hs=new $;function Td(o,e,i,r,l){for(let f=0,h=o.length-3;f<=h;f+=3){Hs.fromArray(o,f);const d=l.x*Math.abs(Hs.x)+l.y*Math.abs(Hs.y)+l.z*Math.abs(Hs.z),m=e.dot(Hs),g=i.dot(Hs),_=r.dot(Hs);if(Math.max(-Math.max(m,g,_),Math.min(m,g,_))>d)return!1}return!0}const fT=new co,ul=new $,bd=new $;class El{constructor(e=new $,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):fT.setFromPoints(e).getCenter(r);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);const i=ul.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(ul,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(bd)),this.expandByPoint(ul.copy(e.center).sub(bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ya=new $,Ad=new $,Ju=new $,os=new $,Rd=new $,$u=new $,Cd=new $;class Ic{constructor(e=new $,i=new $(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Ad.copy(e).add(i).multiplyScalar(.5),Ju.copy(i).sub(e).normalize(),os.copy(this.origin).sub(Ad);const f=e.distanceTo(i)*.5,h=-this.direction.dot(Ju),d=os.dot(this.direction),m=-os.dot(Ju),g=os.lengthSq(),_=Math.abs(1-h*h);let p,y,M,T;if(_>0)if(p=h*m-d,y=h*d-m,T=f*_,p>=0)if(y>=-T)if(y<=T){const A=1/_;p*=A,y*=A,M=p*(p+h*y+2*d)+y*(h*p+y+2*m)+g}else y=f,p=Math.max(0,-(h*y+d)),M=-p*p+y*(y+2*m)+g;else y=-f,p=Math.max(0,-(h*y+d)),M=-p*p+y*(y+2*m)+g;else y<=-T?(p=Math.max(0,-(-h*f+d)),y=p>0?-f:Math.min(Math.max(-f,-m),f),M=-p*p+y*(y+2*m)+g):y<=T?(p=0,y=Math.min(Math.max(-f,-m),f),M=y*(y+2*m)+g):(p=Math.max(0,-(h*f+d)),y=p>0?f:Math.min(Math.max(-f,-m),f),M=-p*p+y*(y+2*m)+g);else y=h>0?-f:f,p=Math.max(0,-(h*y+d)),M=-p*p+y*(y+2*m)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Ad).addScaledVector(Ju,y),M}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const r=ya.dot(this.direction),l=ya.dot(ya)-r*r,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=r-h,m=r+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,f,h,d,m;const g=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,y=this.origin;return g>=0?(r=(e.min.x-y.x)*g,l=(e.max.x-y.x)*g):(r=(e.max.x-y.x)*g,l=(e.min.x-y.x)*g),_>=0?(f=(e.min.y-y.y)*_,h=(e.max.y-y.y)*_):(f=(e.max.y-y.y)*_,h=(e.min.y-y.y)*_),r>h||f>l||((f>r||isNaN(r))&&(r=f),(h<l||isNaN(l))&&(l=h),p>=0?(d=(e.min.z-y.z)*p,m=(e.max.z-y.z)*p):(d=(e.max.z-y.z)*p,m=(e.min.z-y.z)*p),r>m||d>l)||((d>r||r!==r)&&(r=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,r,l,f){Rd.subVectors(i,e),$u.subVectors(r,e),Cd.crossVectors(Rd,$u);let h=this.direction.dot(Cd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;os.subVectors(this.origin,e);const m=d*this.direction.dot($u.crossVectors(os,$u));if(m<0)return null;const g=d*this.direction.dot(Rd.cross(os));if(g<0||m+g>h)return null;const _=-d*os.dot(Cd);return _<0?null:this.at(_/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,i,r,l,f,h,d,m,g,_,p,y,M,T,A,S){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,m,g,_,p,y,M,T,A,S)}set(e,i,r,l,f,h,d,m,g,_,p,y,M,T,A,S){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=l,x[1]=f,x[5]=h,x[9]=d,x[13]=m,x[2]=g,x[6]=_,x[10]=p,x[14]=y,x[3]=M,x[7]=T,x[11]=A,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/jr.setFromMatrixColumn(e,0).length(),f=1/jr.setFromMatrixColumn(e,1).length(),h=1/jr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),m=Math.cos(l),g=Math.sin(l),_=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const y=h*_,M=h*p,T=d*_,A=d*p;i[0]=m*_,i[4]=-m*p,i[8]=g,i[1]=M+T*g,i[5]=y-A*g,i[9]=-d*m,i[2]=A-y*g,i[6]=T+M*g,i[10]=h*m}else if(e.order==="YXZ"){const y=m*_,M=m*p,T=g*_,A=g*p;i[0]=y+A*d,i[4]=T*d-M,i[8]=h*g,i[1]=h*p,i[5]=h*_,i[9]=-d,i[2]=M*d-T,i[6]=A+y*d,i[10]=h*m}else if(e.order==="ZXY"){const y=m*_,M=m*p,T=g*_,A=g*p;i[0]=y-A*d,i[4]=-h*p,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*_,i[9]=A-y*d,i[2]=-h*g,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const y=h*_,M=h*p,T=d*_,A=d*p;i[0]=m*_,i[4]=T*g-M,i[8]=y*g+A,i[1]=m*p,i[5]=A*g+y,i[9]=M*g-T,i[2]=-g,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const y=h*m,M=h*g,T=d*m,A=d*g;i[0]=m*_,i[4]=A-y*p,i[8]=T*p+M,i[1]=p,i[5]=h*_,i[9]=-d*_,i[2]=-g*_,i[6]=M*p+T,i[10]=y-A*p}else if(e.order==="XZY"){const y=h*m,M=h*g,T=d*m,A=d*g;i[0]=m*_,i[4]=-p,i[8]=g*_,i[1]=y*p+A,i[5]=h*_,i[9]=M*p-T,i[2]=T*p-M,i[6]=d*_,i[10]=A*p+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hT,e,dT)}lookAt(e,i,r){const l=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),ls.crossVectors(r,ui),ls.lengthSq()===0&&(Math.abs(r.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),ls.crossVectors(r,ui)),ls.normalize(),tc.crossVectors(ui,ls),l[0]=ls.x,l[4]=tc.x,l[8]=ui.x,l[1]=ls.y,l[5]=tc.y,l[9]=ui.y,l[2]=ls.z,l[6]=tc.z,l[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[4],m=r[8],g=r[12],_=r[1],p=r[5],y=r[9],M=r[13],T=r[2],A=r[6],S=r[10],x=r[14],P=r[3],z=r[7],D=r[11],Y=r[15],I=l[0],O=l[4],V=l[8],U=l[12],C=l[1],H=l[5],ct=l[9],ot=l[13],_t=l[2],dt=l[6],q=l[10],st=l[14],Q=l[3],xt=l[7],St=l[11],Gt=l[15];return f[0]=h*I+d*C+m*_t+g*Q,f[4]=h*O+d*H+m*dt+g*xt,f[8]=h*V+d*ct+m*q+g*St,f[12]=h*U+d*ot+m*st+g*Gt,f[1]=_*I+p*C+y*_t+M*Q,f[5]=_*O+p*H+y*dt+M*xt,f[9]=_*V+p*ct+y*q+M*St,f[13]=_*U+p*ot+y*st+M*Gt,f[2]=T*I+A*C+S*_t+x*Q,f[6]=T*O+A*H+S*dt+x*xt,f[10]=T*V+A*ct+S*q+x*St,f[14]=T*U+A*ot+S*st+x*Gt,f[3]=P*I+z*C+D*_t+Y*Q,f[7]=P*O+z*H+D*dt+Y*xt,f[11]=P*V+z*ct+D*q+Y*St,f[15]=P*U+z*ot+D*st+Y*Gt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[12],h=e[1],d=e[5],m=e[9],g=e[13],_=e[2],p=e[6],y=e[10],M=e[14],T=e[3],A=e[7],S=e[11],x=e[15];return T*(+f*m*p-l*g*p-f*d*y+r*g*y+l*d*M-r*m*M)+A*(+i*m*M-i*g*y+f*h*y-l*h*M+l*g*_-f*m*_)+S*(+i*g*p-i*d*M-f*h*p+r*h*M+f*d*_-r*g*_)+x*(-l*d*_-i*m*p+i*d*y+l*h*p-r*h*y+r*m*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],g=e[7],_=e[8],p=e[9],y=e[10],M=e[11],T=e[12],A=e[13],S=e[14],x=e[15],P=p*S*g-A*y*g+A*m*M-d*S*M-p*m*x+d*y*x,z=T*y*g-_*S*g-T*m*M+h*S*M+_*m*x-h*y*x,D=_*A*g-T*p*g+T*d*M-h*A*M-_*d*x+h*p*x,Y=T*p*m-_*A*m-T*d*y+h*A*y+_*d*S-h*p*S,I=i*P+r*z+l*D+f*Y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return e[0]=P*O,e[1]=(A*y*f-p*S*f-A*l*M+r*S*M+p*l*x-r*y*x)*O,e[2]=(d*S*f-A*m*f+A*l*g-r*S*g-d*l*x+r*m*x)*O,e[3]=(p*m*f-d*y*f-p*l*g+r*y*g+d*l*M-r*m*M)*O,e[4]=z*O,e[5]=(_*S*f-T*y*f+T*l*M-i*S*M-_*l*x+i*y*x)*O,e[6]=(T*m*f-h*S*f-T*l*g+i*S*g+h*l*x-i*m*x)*O,e[7]=(h*y*f-_*m*f+_*l*g-i*y*g-h*l*M+i*m*M)*O,e[8]=D*O,e[9]=(T*p*f-_*A*f-T*r*M+i*A*M+_*r*x-i*p*x)*O,e[10]=(h*A*f-T*d*f+T*r*g-i*A*g-h*r*x+i*d*x)*O,e[11]=(_*d*f-h*p*f-_*r*g+i*p*g+h*r*M-i*d*M)*O,e[12]=Y*O,e[13]=(_*A*l-T*p*l+T*r*y-i*A*y-_*r*S+i*p*S)*O,e[14]=(T*d*l-h*A*l-T*r*m+i*A*m+h*r*S-i*d*S)*O,e[15]=(h*p*l-_*d*l+_*r*m-i*p*m-h*r*y+i*d*y)*O,this}scale(e){const i=this.elements,r=e.x,l=e.y,f=e.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,h=e.x,d=e.y,m=e.z,g=f*h,_=f*d;return this.set(g*h+r,g*d-l*m,g*m+l*d,0,g*d+l*m,_*d+r,_*m-l*h,0,g*m-l*d,_*m+l*h,f*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,f,h){return this.set(1,r,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,f=i._x,h=i._y,d=i._z,m=i._w,g=f+f,_=h+h,p=d+d,y=f*g,M=f*_,T=f*p,A=h*_,S=h*p,x=d*p,P=m*g,z=m*_,D=m*p,Y=r.x,I=r.y,O=r.z;return l[0]=(1-(A+x))*Y,l[1]=(M+D)*Y,l[2]=(T-z)*Y,l[3]=0,l[4]=(M-D)*I,l[5]=(1-(y+x))*I,l[6]=(S+P)*I,l[7]=0,l[8]=(T+z)*O,l[9]=(S-P)*O,l[10]=(1-(y+A))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let f=jr.set(l[0],l[1],l[2]).length();const h=jr.set(l[4],l[5],l[6]).length(),d=jr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ui.copy(this);const g=1/f,_=1/h,p=1/d;return Ui.elements[0]*=g,Ui.elements[1]*=g,Ui.elements[2]*=g,Ui.elements[4]*=_,Ui.elements[5]*=_,Ui.elements[6]*=_,Ui.elements[8]*=p,Ui.elements[9]*=p,Ui.elements[10]*=p,i.setFromRotationMatrix(Ui),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,l,f,h,d=Ra){const m=this.elements,g=2*f/(i-e),_=2*f/(r-l),p=(i+e)/(i-e),y=(r+l)/(r-l);let M,T;if(d===Ra)M=-(h+f)/(h-f),T=-2*h*f/(h-f);else if(d===Nc)M=-h/(h-f),T=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=_,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,l,f,h,d=Ra){const m=this.elements,g=1/(i-e),_=1/(r-l),p=1/(h-f),y=(i+e)*g,M=(r+l)*_;let T,A;if(d===Ra)T=(h+f)*p,A=-2*p;else if(d===Nc)T=f*p,A=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*g,m[4]=0,m[8]=0,m[12]=-y,m[1]=0,m[5]=2*_,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=A,m[14]=-T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const jr=new $,Ui=new Je,hT=new $(0,0,0),dT=new $(1,1,1),ls=new $,tc=new $,ui=new $,C0=new Je,w0=new Js;class Ii{constructor(e=0,i=0,r=0,l=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],m=l[1],g=l[5],_=l[9],p=l[2],y=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(y,g),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(xe(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-xe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,g),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return C0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(C0,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return w0.setFromEuler(this),this.setFromQuaternion(w0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Yy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pT=0;const D0=new $,qr=new Js,xa=new Je,ec=new $,cl=new $,mT=new $,gT=new Js,U0=new $(1,0,0),N0=new $(0,1,0),L0=new $(0,0,1),O0={type:"added"},_T={type:"removed"},Yr={type:"childadded",child:null},wd={type:"childremoved",child:null};class An extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pT++}),this.uuid=Ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new $,i=new Ii,r=new Js,l=new $(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Je},normalMatrix:{value:new fe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return qr.setFromAxisAngle(e,i),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,i){return qr.setFromAxisAngle(e,i),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(U0,e)}rotateY(e){return this.rotateOnAxis(N0,e)}rotateZ(e){return this.rotateOnAxis(L0,e)}translateOnAxis(e,i){return D0.copy(e).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(U0,e)}translateY(e){return this.translateOnAxis(N0,e)}translateZ(e){return this.translateOnAxis(L0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ec.copy(e):ec.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(cl,ec,this.up):xa.lookAt(ec,cl,this.up),this.quaternion.setFromRotationMatrix(xa),l&&(xa.extractRotation(l.matrixWorld),qr.setFromRotationMatrix(xa),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(O0),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(_T),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(O0),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,e,mT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,gT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let g=0,_=m.length;g<_;g++){const p=m[g];f(e.shapes,p)}else f(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,g=this.material.length;m<g;m++)d.push(f(e.materials,this.material[m]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(f(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),g=h(e.textures),_=h(e.images),p=h(e.shapes),y=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),g.length>0&&(r.textures=g),_.length>0&&(r.images=_),p.length>0&&(r.shapes=p),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=l,r;function h(d){const m=[];for(const g in d){const _=d[g];delete _.metadata,m.push(_)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}An.DEFAULT_UP=new $(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new $,Sa=new $,Dd=new $,Ma=new $,Wr=new $,Zr=new $,P0=new $,Ud=new $,Nd=new $,Ld=new $,Od=new nn,Pd=new nn,zd=new nn;class Oi{constructor(e=new $,i=new $,r=new $){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Ni.subVectors(e,i),l.cross(Ni);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,r,l,f){Ni.subVectors(l,i),Sa.subVectors(r,i),Dd.subVectors(e,i);const h=Ni.dot(Ni),d=Ni.dot(Sa),m=Ni.dot(Dd),g=Sa.dot(Sa),_=Sa.dot(Dd),p=h*g-d*d;if(p===0)return f.set(0,0,0),null;const y=1/p,M=(g*m-d*_)*y,T=(h*_-d*m)*y;return f.set(1-M-T,T,M)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,i,r,l,f,h,d,m){return this.getBarycoord(e,i,r,l,Ma)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,Ma.x),m.addScaledVector(h,Ma.y),m.addScaledVector(d,Ma.z),m)}static getInterpolatedAttribute(e,i,r,l,f,h){return Od.setScalar(0),Pd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,i),Pd.fromBufferAttribute(e,r),zd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Od,f.x),h.addScaledVector(Pd,f.y),h.addScaledVector(zd,f.z),h}static isFrontFacing(e,i,r,l){return Ni.subVectors(r,i),Sa.subVectors(e,i),Ni.cross(Sa).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Ni.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Oi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,f){return Oi.getInterpolation(e,this.a,this.b,this.c,i,r,l,f)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,f=this.c;let h,d;Wr.subVectors(l,r),Zr.subVectors(f,r),Ud.subVectors(e,r);const m=Wr.dot(Ud),g=Zr.dot(Ud);if(m<=0&&g<=0)return i.copy(r);Nd.subVectors(e,l);const _=Wr.dot(Nd),p=Zr.dot(Nd);if(_>=0&&p<=_)return i.copy(l);const y=m*p-_*g;if(y<=0&&m>=0&&_<=0)return h=m/(m-_),i.copy(r).addScaledVector(Wr,h);Ld.subVectors(e,f);const M=Wr.dot(Ld),T=Zr.dot(Ld);if(T>=0&&M<=T)return i.copy(f);const A=M*g-m*T;if(A<=0&&g>=0&&T<=0)return d=g/(g-T),i.copy(r).addScaledVector(Zr,d);const S=_*T-M*p;if(S<=0&&p-_>=0&&M-T>=0)return P0.subVectors(f,l),d=(p-_)/(p-_+(M-T)),i.copy(l).addScaledVector(P0,d);const x=1/(S+A+y);return h=A*x,d=y*x,i.copy(r).addScaledVector(Wr,h).addScaledVector(Zr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Id(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class he{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ce.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=Ce.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ce.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=Ce.workingColorSpace){if(e=$E(e,1),i=xe(i,0,1),r=xe(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Id(h,f,e+1/3),this.g=Id(h,f,e),this.b=Id(h,f,e-1/3)}return Ce.toWorkingColorSpace(this,l),this}setStyle(e,i=Tn){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Tn){const r=Wy[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return Ce.fromWorkingColorSpace(Fn.copy(this),e),Math.round(xe(Fn.r*255,0,255))*65536+Math.round(xe(Fn.g*255,0,255))*256+Math.round(xe(Fn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Fn.copy(this),i);const r=Fn.r,l=Fn.g,f=Fn.b,h=Math.max(r,l,f),d=Math.min(r,l,f);let m,g;const _=(d+h)/2;if(d===h)m=0,g=0;else{const p=h-d;switch(g=_<=.5?p/(h+d):p/(2-h-d),h){case r:m=(l-f)/p+(l<f?6:0);break;case l:m=(f-r)/p+2;break;case f:m=(r-l)/p+4;break}m/=6}return e.h=m,e.s=g,e.l=_,e}getRGB(e,i=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Fn.copy(this),i),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Tn){Ce.fromWorkingColorSpace(Fn.copy(this),e);const i=Fn.r,r=Fn.g,l=Fn.b;return e!==Tn?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(us),this.setHSL(us.h+e,us.s+i,us.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(us),e.getHSL(nc);const r=xd(us.h,nc.h,i),l=xd(us.s,nc.s,i),f=xd(us.l,nc.l,i);return this.setHSL(r,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new he;he.NAMES=Wy;let vT=0;class $i extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=Ml(),this.name="",this.type="Material",this.blending=io,this.side=wa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tp,this.blendDst=ep,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==io&&(r.blending=this.blending),this.side!==wa&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==tp&&(r.blendSrc=this.blendSrc),this.blendDst!==ep&&(r.blendDst=this.blendDst),this.blendEquation!==qs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==so&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==S0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Hr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Hr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const h=[];for(const d in f){const m=f[d];delete m.metadata,h.push(m)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zy extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Xp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const cn=new $,ic=new ae;let yT=0;class Ji{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=M0,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)ic.fromBufferAttribute(this,i),ic.applyMatrix3(e),this.setXY(i,ic.x,ic.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)cn.fromBufferAttribute(this,i),cn.applyMatrix3(e),this.setXYZ(i,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)cn.fromBufferAttribute(this,i),cn.applyMatrix4(e),this.setXYZ(i,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)cn.fromBufferAttribute(this,i),cn.applyNormalMatrix(e),this.setXYZ(i,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)cn.fromBufferAttribute(this,i),cn.transformDirection(e),this.setXYZ(i,cn.x,cn.y,cn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=ol(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Qn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ol(i,this.array)),i}setX(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ol(i,this.array)),i}setY(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ol(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ol(i,this.array)),i}setW(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array),l=Qn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),r=Qn(r,this.array),l=Qn(l,this.array),f=Qn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==M0&&(e.usage=this.usage),e}}class Ky extends Ji{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Qy extends Ji{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class bn extends Ji{constructor(e,i,r){super(new Float32Array(e),i,r)}}let xT=0;const xi=new Je,Bd=new An,Kr=new $,ci=new co,fl=new co,En=new $;class Ei extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=Ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jy(e)?Qy:Ky)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new fe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,i,r){return xi.makeTranslation(e,i,r),this.applyMatrix4(xi),this}scale(e,i,r){return xi.makeScale(e,i,r),this.applyMatrix4(xi),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new bn(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new co);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];ci.setFromBufferAttribute(f),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new El);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const r=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];fl.setFromBufferAttribute(d),this.morphTargetsRelative?(En.addVectors(ci.min,fl.min),ci.expandByPoint(En),En.addVectors(ci.max,fl.max),ci.expandByPoint(En)):(ci.expandByPoint(fl.min),ci.expandByPoint(fl.max))}ci.getCenter(r);let l=0;for(let f=0,h=e.count;f<h;f++)En.fromBufferAttribute(e,f),l=Math.max(l,r.distanceToSquared(En));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],m=this.morphTargetsRelative;for(let g=0,_=d.count;g<_;g++)En.fromBufferAttribute(d,g),m&&(Kr.fromBufferAttribute(e,g),En.add(Kr)),l=Math.max(l,r.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ji(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let V=0;V<r.count;V++)d[V]=new $,m[V]=new $;const g=new $,_=new $,p=new $,y=new ae,M=new ae,T=new ae,A=new $,S=new $;function x(V,U,C){g.fromBufferAttribute(r,V),_.fromBufferAttribute(r,U),p.fromBufferAttribute(r,C),y.fromBufferAttribute(f,V),M.fromBufferAttribute(f,U),T.fromBufferAttribute(f,C),_.sub(g),p.sub(g),M.sub(y),T.sub(y);const H=1/(M.x*T.y-T.x*M.y);isFinite(H)&&(A.copy(_).multiplyScalar(T.y).addScaledVector(p,-M.y).multiplyScalar(H),S.copy(p).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(H),d[V].add(A),d[U].add(A),d[C].add(A),m[V].add(S),m[U].add(S),m[C].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let V=0,U=P.length;V<U;++V){const C=P[V],H=C.start,ct=C.count;for(let ot=H,_t=H+ct;ot<_t;ot+=3)x(e.getX(ot+0),e.getX(ot+1),e.getX(ot+2))}const z=new $,D=new $,Y=new $,I=new $;function O(V){Y.fromBufferAttribute(l,V),I.copy(Y);const U=d[V];z.copy(U),z.sub(Y.multiplyScalar(Y.dot(U))).normalize(),D.crossVectors(I,U);const H=D.dot(m[V])<0?-1:1;h.setXYZW(V,z.x,z.y,z.z,H)}for(let V=0,U=P.length;V<U;++V){const C=P[V],H=C.start,ct=C.count;for(let ot=H,_t=H+ct;ot<_t;ot+=3)O(e.getX(ot+0)),O(e.getX(ot+1)),O(e.getX(ot+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ji(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const l=new $,f=new $,h=new $,d=new $,m=new $,g=new $,_=new $,p=new $;if(e)for(let y=0,M=e.count;y<M;y+=3){const T=e.getX(y+0),A=e.getX(y+1),S=e.getX(y+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),_.subVectors(h,f),p.subVectors(l,f),_.cross(p),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,A),g.fromBufferAttribute(r,S),d.add(_),m.add(_),g.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(A,m.x,m.y,m.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let y=0,M=i.count;y<M;y+=3)l.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),_.subVectors(h,f),p.subVectors(l,f),_.cross(p),r.setXYZ(y+0,_.x,_.y,_.z),r.setXYZ(y+1,_.x,_.y,_.z),r.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)En.fromBufferAttribute(e,i),En.normalize(),e.setXYZ(i,En.x,En.y,En.z)}toNonIndexed(){function e(d,m){const g=d.array,_=d.itemSize,p=d.normalized,y=new g.constructor(m.length*_);let M=0,T=0;for(let A=0,S=m.length;A<S;A++){d.isInterleavedBufferAttribute?M=m[A]*d.data.stride+d.offset:M=m[A]*_;for(let x=0;x<_;x++)y[T++]=g[M++]}return new Ji(y,_,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ei,r=this.index.array,l=this.attributes;for(const d in l){const m=l[d],g=e(m,r);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const m=[],g=f[d];for(let _=0,p=g.length;_<p;_++){const y=g[_],M=e(y,r);m.push(M)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(e[g]=m[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const g=r[m];e.data.attributes[m]=g.toJSON(e.data)}const l={};let f=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],_=[];for(let p=0,y=g.length;p<y;p++){const M=g[p];_.push(M.toJSON(e.data))}_.length>0&&(l[m]=_,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const g in l){const _=l[g];this.setAttribute(g,_.clone(i))}const f=e.morphAttributes;for(const g in f){const _=[],p=f[g];for(let y=0,M=p.length;y<M;y++)_.push(p[y].clone(i));this.morphAttributes[g]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,_=h.length;g<_;g++){const p=h[g];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const z0=new Je,Gs=new Ic,ac=new El,I0=new $,sc=new $,rc=new $,oc=new $,Fd=new $,lc=new $,B0=new $,uc=new $;class $n extends An{constructor(e=new Ei,i=new Zy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){lc.set(0,0,0);for(let m=0,g=f.length;m<g;m++){const _=d[m],p=f[m];_!==0&&(Fd.fromBufferAttribute(p,e),h?lc.addScaledVector(Fd,_):lc.addScaledVector(Fd.sub(i),_))}i.add(lc)}return i}raycast(e,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ac.copy(r.boundingSphere),ac.applyMatrix4(f),Gs.copy(e.ray).recast(e.near),!(ac.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(ac,I0)===null||Gs.origin.distanceToSquared(I0)>(e.far-e.near)**2))&&(z0.copy(f).invert(),Gs.copy(e.ray).applyMatrix4(z0),!(r.boundingBox!==null&&Gs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Gs)))}_computeIntersections(e,i,r){let l;const f=this.geometry,h=this.material,d=f.index,m=f.attributes.position,g=f.attributes.uv,_=f.attributes.uv1,p=f.attributes.normal,y=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=y.length;T<A;T++){const S=y[T],x=h[S.materialIndex],P=Math.max(S.start,M.start),z=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let D=P,Y=z;D<Y;D+=3){const I=d.getX(D),O=d.getX(D+1),V=d.getX(D+2);l=cc(this,x,e,r,g,_,p,I,O,V),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let S=T,x=A;S<x;S+=3){const P=d.getX(S),z=d.getX(S+1),D=d.getX(S+2);l=cc(this,h,e,r,g,_,p,P,z,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let T=0,A=y.length;T<A;T++){const S=y[T],x=h[S.materialIndex],P=Math.max(S.start,M.start),z=Math.min(m.count,Math.min(S.start+S.count,M.start+M.count));for(let D=P,Y=z;D<Y;D+=3){const I=D,O=D+1,V=D+2;l=cc(this,x,e,r,g,_,p,I,O,V),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),A=Math.min(m.count,M.start+M.count);for(let S=T,x=A;S<x;S+=3){const P=S,z=S+1,D=S+2;l=cc(this,h,e,r,g,_,p,P,z,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function ST(o,e,i,r,l,f,h,d){let m;if(e.side===ti?m=r.intersectTriangle(h,f,l,!0,d):m=r.intersectTriangle(l,f,h,e.side===wa,d),m===null)return null;uc.copy(d),uc.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(uc);return g<i.near||g>i.far?null:{distance:g,point:uc.clone(),object:o}}function cc(o,e,i,r,l,f,h,d,m,g){o.getVertexPosition(d,sc),o.getVertexPosition(m,rc),o.getVertexPosition(g,oc);const _=ST(o,e,i,r,sc,rc,oc,B0);if(_){const p=new $;Oi.getBarycoord(B0,sc,rc,oc,p),l&&(_.uv=Oi.getInterpolatedAttribute(l,d,m,g,p,new ae)),f&&(_.uv1=Oi.getInterpolatedAttribute(f,d,m,g,p,new ae)),h&&(_.normal=Oi.getInterpolatedAttribute(h,d,m,g,p,new $),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const y={a:d,b:m,c:g,normal:new $,materialIndex:0};Oi.getNormal(sc,rc,oc,y.normal),_.face=y,_.barycoord=p}return _}class Tl extends Ei{constructor(e=1,i=1,r=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const m=[],g=[],_=[],p=[];let y=0,M=0;T("z","y","x",-1,-1,r,i,e,h,f,0),T("z","y","x",1,-1,r,i,-e,h,f,1),T("x","z","y",1,1,e,r,i,l,h,2),T("x","z","y",1,-1,e,r,-i,l,h,3),T("x","y","z",1,-1,e,i,r,l,f,4),T("x","y","z",-1,-1,e,i,-r,l,f,5),this.setIndex(m),this.setAttribute("position",new bn(g,3)),this.setAttribute("normal",new bn(_,3)),this.setAttribute("uv",new bn(p,2));function T(A,S,x,P,z,D,Y,I,O,V,U){const C=D/O,H=Y/V,ct=D/2,ot=Y/2,_t=I/2,dt=O+1,q=V+1;let st=0,Q=0;const xt=new $;for(let St=0;St<q;St++){const Gt=St*H-ot;for(let ne=0;ne<dt;ne++){const be=ne*C-ct;xt[A]=be*P,xt[S]=Gt*z,xt[x]=_t,g.push(xt.x,xt.y,xt.z),xt[A]=0,xt[S]=0,xt[x]=I>0?1:-1,_.push(xt.x,xt.y,xt.z),p.push(ne/O),p.push(1-St/V),st+=1}}for(let St=0;St<V;St++)for(let Gt=0;Gt<O;Gt++){const ne=y+Gt+dt*St,be=y+Gt+dt*(St+1),w=y+(Gt+1)+dt*(St+1),W=y+(Gt+1)+dt*St;m.push(ne,be,W),m.push(be,w,W),Q+=6}d.addGroup(M,Q,U),M+=Q,y+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function uo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function jn(o){const e={};for(let i=0;i<o.length;i++){const r=uo(o[i]);for(const l in r)e[l]=r[l]}return e}function MT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Jy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ce.workingColorSpace}const ET={clone:uo,merge:jn};var TT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TT,this.fragmentShader=bT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=MT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class $y extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ra}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new $,F0=new ae,H0=new ae;class Mi extends $y{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bp*2*Math.atan(Math.tan(Ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,i){return this.getViewBounds(e,F0,H0),i.subVectors(H0,F0)}setViewOffset(e,i,r,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ac*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,g=h.fullHeight;f+=h.offsetX*l/m,i-=h.offsetY*r/g,l*=h.width/m,r*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Qr=-90,Jr=1;class AT extends An{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Mi(Qr,Jr,e,i);l.layers=this.layers,this.add(l);const f=new Mi(Qr,Jr,e,i);f.layers=this.layers,this.add(f);const h=new Mi(Qr,Jr,e,i);h.layers=this.layers,this.add(h);const d=new Mi(Qr,Jr,e,i);d.layers=this.layers,this.add(d);const m=new Mi(Qr,Jr,e,i);m.layers=this.layers,this.add(m);const g=new Mi(Qr,Jr,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,f,h,d,m]=i;for(const g of i)this.remove(g);if(e===Ra)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Nc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,m,g,_]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,f),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,m),e.setRenderTarget(r,4,l),e.render(i,g),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,l),e.render(i,_),e.setRenderTarget(p,y,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class tx extends Hn{constructor(e=[],i=ro,r,l,f,h,d,m,g,_){super(e,i,r,l,f,h,d,m,g,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class RT extends Qs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new tx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Qi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Tl(5,5,5),f=new ms({name:"CubemapFromEquirect",uniforms:uo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:ds});f.uniforms.tEquirect.value=i;const h=new $n(l,f),d=i.minFilter;return i.minFilter===Zs&&(i.minFilter=Qi),new AT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(f)}}class dl extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const CT={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,f=null,h=null;const d=this._targetRay,m=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const A of e.hand.values()){const S=i.getJointPose(A,r),x=this._getHandJoint(g,A);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const _=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],y=_.position.distanceTo(p.position),M=.02,T=.005;g.inputState.pinching&&y>M+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&y<=M-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(CT)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new dl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class wT extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Gd=new $,DT=new $,UT=new fe;class fs{constructor(e=new $(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Gd.subVectors(r,i).cross(DT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Gd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||UT.getNormalMatrix(e),l=this.coplanarPoint(Gd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vs=new El,fc=new $;class Jp{constructor(e=new fs,i=new fs,r=new fs,l=new fs,f=new fs,h=new fs){this.planes=[e,i,r,l,f,h]}set(e,i,r,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ra){const r=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],m=l[3],g=l[4],_=l[5],p=l[6],y=l[7],M=l[8],T=l[9],A=l[10],S=l[11],x=l[12],P=l[13],z=l[14],D=l[15];if(r[0].setComponents(m-f,y-g,S-M,D-x).normalize(),r[1].setComponents(m+f,y+g,S+M,D+x).normalize(),r[2].setComponents(m+h,y+_,S+T,D+P).normalize(),r[3].setComponents(m-h,y-_,S-T,D-P).normalize(),r[4].setComponents(m-d,y-p,S-A,D-z).normalize(),i===Ra)r[5].setComponents(m+d,y+p,S+A,D+z).normalize();else if(i===Nc)r[5].setComponents(d,p,A,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(fc.x=l.normal.x>0?e.max.x:e.min.x,fc.y=l.normal.y>0?e.max.y:e.min.y,fc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cc extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lc=new $,Oc=new $,G0=new Je,hl=new Ic,hc=new El,Vd=new $,V0=new $;class NT extends An{constructor(e=new Ei,i=new Cc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,f=i.count;l<f;l++)Lc.fromBufferAttribute(i,l-1),Oc.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Lc.distanceTo(Oc);e.setAttribute("lineDistance",new bn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(l),hc.radius+=f,e.ray.intersectsSphere(hc)===!1)return;G0.copy(l).invert(),hl.copy(e.ray).applyMatrix4(G0);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,g=this.isLineSegments?2:1,_=r.index,y=r.attributes.position;if(_!==null){const M=Math.max(0,h.start),T=Math.min(_.count,h.start+h.count);for(let A=M,S=T-1;A<S;A+=g){const x=_.getX(A),P=_.getX(A+1),z=dc(this,e,hl,m,x,P,A);z&&i.push(z)}if(this.isLineLoop){const A=_.getX(T-1),S=_.getX(M),x=dc(this,e,hl,m,A,S,T-1);x&&i.push(x)}}else{const M=Math.max(0,h.start),T=Math.min(y.count,h.start+h.count);for(let A=M,S=T-1;A<S;A+=g){const x=dc(this,e,hl,m,A,A+1,A);x&&i.push(x)}if(this.isLineLoop){const A=dc(this,e,hl,m,T-1,M,T-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function dc(o,e,i,r,l,f,h){const d=o.geometry.attributes.position;if(Lc.fromBufferAttribute(d,l),Oc.fromBufferAttribute(d,f),i.distanceSqToSegment(Lc,Oc,Vd,V0)>r)return;Vd.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(Vd);if(!(g<e.near||g>e.far))return{distance:g,point:V0.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const X0=new $,k0=new $;class j0 extends NT{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,f=i.count;l<f;l+=2)X0.fromBufferAttribute(i,l),k0.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+X0.distanceTo(k0);e.setAttribute("lineDistance",new bn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pl extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const q0=new Je,Fp=new Ic,pc=new El,mc=new $;class Xd extends An{constructor(e=new Ei,i=new pl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),pc.copy(r.boundingSphere),pc.applyMatrix4(l),pc.radius+=f,e.ray.intersectsSphere(pc)===!1)return;q0.copy(l).invert(),Fp.copy(e.ray).applyMatrix4(q0);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,g=r.index,p=r.attributes.position;if(g!==null){const y=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let T=y,A=M;T<A;T++){const S=g.getX(T);mc.fromBufferAttribute(p,S),Y0(mc,S,m,l,e,i,this)}}else{const y=Math.max(0,h.start),M=Math.min(p.count,h.start+h.count);for(let T=y,A=M;T<A;T++)mc.fromBufferAttribute(p,T),Y0(mc,T,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Y0(o,e,i,r,l,f,h){const d=Fp.distanceSqToPoint(o);if(d<i){const m=new $;Fp.closestPointToPoint(o,m),m.applyMatrix4(r);const g=l.ray.origin.distanceTo(m);if(g<l.near||g>l.far)return;f.push({distance:g,distanceToRay:Math.sqrt(d),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class ex extends Hn{constructor(e,i,r=Ks,l,f,h,d=zi,m=zi,g,_=vl){if(_!==vl&&_!==yl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,f,h,d,m,_,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class $p extends Ei{constructor(e=1,i=32,r=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:l},i=Math.max(3,i);const f=[],h=[],d=[],m=[],g=new $,_=new ae;h.push(0,0,0),d.push(0,0,1),m.push(.5,.5);for(let p=0,y=3;p<=i;p++,y+=3){const M=r+p/i*l;g.x=e*Math.cos(M),g.y=e*Math.sin(M),h.push(g.x,g.y,g.z),d.push(0,0,1),_.x=(h[y]/e+1)/2,_.y=(h[y+1]/e+1)/2,m.push(_.x,_.y)}for(let p=1;p<=i;p++)f.push(p,p+1,0);this.setIndex(f),this.setAttribute("position",new bn(h,3)),this.setAttribute("normal",new bn(d,3)),this.setAttribute("uv",new bn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $p(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Bc extends Ei{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(r),m=Math.floor(l),g=d+1,_=m+1,p=e/d,y=i/m,M=[],T=[],A=[],S=[];for(let x=0;x<_;x++){const P=x*y-h;for(let z=0;z<g;z++){const D=z*p-f;T.push(D,-P,0),A.push(0,0,1),S.push(z/d),S.push(1-x/m)}}for(let x=0;x<m;x++)for(let P=0;P<d;P++){const z=P+g*x,D=P+g*(x+1),Y=P+1+g*(x+1),I=P+1+g*x;M.push(z,D,I),M.push(D,Y,I)}this.setIndex(M),this.setAttribute("position",new bn(T,3)),this.setAttribute("normal",new bn(A,3)),this.setAttribute("uv",new bn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.width,e.height,e.widthSegments,e.heightSegments)}}class LT extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kp,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nx extends $i{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new he(16777215),this.specular=new he(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kp,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Xp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class OT extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=XE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class PT extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Pc={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class zT{constructor(e,i,r){const l=this;let f=!1,h=0,d=0,m;const g=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=r,this.itemStart=function(_){d++,f===!1&&l.onStart!==void 0&&l.onStart(_,h,d),f=!0},this.itemEnd=function(_){h++,l.onProgress!==void 0&&l.onProgress(_,h,d),h===d&&(f=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(_){l.onError!==void 0&&l.onError(_)},this.resolveURL=function(_){return m?m(_):_},this.setURLModifier=function(_){return m=_,this},this.addHandler=function(_,p){return g.push(_,p),this},this.removeHandler=function(_){const p=g.indexOf(_);return p!==-1&&g.splice(p,2),this},this.getHandler=function(_){for(let p=0,y=g.length;p<y;p+=2){const M=g[p],T=g[p+1];if(M.global&&(M.lastIndex=0),M.test(_))return T}return null}}}const ix=new zT;class fo{constructor(e){this.manager=e!==void 0?e:ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const r=this;return new Promise(function(l,f){r.load(e,l,i,f)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}fo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ea={};class IT extends Error{constructor(e,i){super(e),this.response=i}}class ax extends fo{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,i,r,l){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const f=Pc.get(e);if(f!==void 0)return this.manager.itemStart(e),setTimeout(()=>{i&&i(f),this.manager.itemEnd(e)},0),f;if(Ea[e]!==void 0){Ea[e].push({onLoad:i,onProgress:r,onError:l});return}Ea[e]=[],Ea[e].push({onLoad:i,onProgress:r,onError:l});const h=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),d=this.mimeType,m=this.responseType;fetch(h).then(g=>{if(g.status===200||g.status===0){if(g.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||g.body===void 0||g.body.getReader===void 0)return g;const _=Ea[e],p=g.body.getReader(),y=g.headers.get("X-File-Size")||g.headers.get("Content-Length"),M=y?parseInt(y):0,T=M!==0;let A=0;const S=new ReadableStream({start(x){P();function P(){p.read().then(({done:z,value:D})=>{if(z)x.close();else{A+=D.byteLength;const Y=new ProgressEvent("progress",{lengthComputable:T,loaded:A,total:M});for(let I=0,O=_.length;I<O;I++){const V=_[I];V.onProgress&&V.onProgress(Y)}x.enqueue(D),P()}},z=>{x.error(z)})}}});return new Response(S)}else throw new IT(`fetch for "${g.url}" responded with ${g.status}: ${g.statusText}`,g)}).then(g=>{switch(m){case"arraybuffer":return g.arrayBuffer();case"blob":return g.blob();case"document":return g.text().then(_=>new DOMParser().parseFromString(_,d));case"json":return g.json();default:if(d==="")return g.text();{const p=/charset="?([^;"\s]*)"?/i.exec(d),y=p&&p[1]?p[1].toLowerCase():void 0,M=new TextDecoder(y);return g.arrayBuffer().then(T=>M.decode(T))}}}).then(g=>{Pc.add(e,g);const _=Ea[e];delete Ea[e];for(let p=0,y=_.length;p<y;p++){const M=_[p];M.onLoad&&M.onLoad(g)}}).catch(g=>{const _=Ea[e];if(_===void 0)throw this.manager.itemError(e),g;delete Ea[e];for(let p=0,y=_.length;p<y;p++){const M=_[p];M.onError&&M.onError(g)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class BT extends fo{constructor(e){super(e)}load(e,i,r,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const f=this,h=Pc.get(e);if(h!==void 0)return f.manager.itemStart(e),setTimeout(function(){i&&i(h),f.manager.itemEnd(e)},0),h;const d=xl("img");function m(){_(),Pc.add(e,this),i&&i(this),f.manager.itemEnd(e)}function g(p){_(),l&&l(p),f.manager.itemError(e),f.manager.itemEnd(e)}function _(){d.removeEventListener("load",m,!1),d.removeEventListener("error",g,!1)}return d.addEventListener("load",m,!1),d.addEventListener("error",g,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),f.manager.itemStart(e),d.src=e,d}}class FT extends fo{constructor(e){super(e)}load(e,i,r,l){const f=new Hn,h=new BT(this.manager);return h.setCrossOrigin(this.crossOrigin),h.setPath(this.path),h.load(e,function(d){f.image=d,f.needsUpdate=!0,i!==void 0&&i(f)},r,l),f}}class sx extends An{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const kd=new Je,W0=new $,Z0=new $;class HT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jp,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;W0.setFromMatrixPosition(e.matrixWorld),i.position.copy(W0),Z0.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Z0),i.updateMatrixWorld(),kd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class rx extends $y{constructor(e=-1,i=1,r=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=_*this.view.offsetY,m=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class GT extends HT{constructor(){super(new rx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class K0 extends sx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new GT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class VT extends sx{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class XT{static extractUrlBase(e){const i=e.lastIndexOf("/");return i===-1?"./":e.slice(0,i+1)}static resolveURL(e,i){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(i)&&/^\//.test(e)&&(i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:i+e)}}class kT extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Q0{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(xe(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class jT extends $s{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function J0(o,e,i,r){const l=qT(r);switch(i){case Iy:return o*e;case Fy:return o*e;case Hy:return o*e*2;case Gy:return o*e/l.components*l.byteLength;case Yp:return o*e/l.components*l.byteLength;case Vy:return o*e*2/l.components*l.byteLength;case Wp:return o*e*2/l.components*l.byteLength;case By:return o*e*3/l.components*l.byteLength;case Pi:return o*e*4/l.components*l.byteLength;case Zp:return o*e*4/l.components*l.byteLength;case Sc:case Mc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Tc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case dp:case mp:return Math.max(o,16)*Math.max(e,8)/4;case hp:case pp:return Math.max(o,8)*Math.max(e,8)/2;case gp:case _p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Up:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Np:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case bc:case Lp:case Op:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Xy:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case zp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function qT(o){switch(o){case Da:case Oy:return{byteLength:1,components:1};case gl:case Py:case Sl:return{byteLength:2,components:1};case jp:case qp:return{byteLength:2,components:4};case Ks:case kp:case Aa:return{byteLength:4,components:1};case zy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ox(){let o=null,e=!1,i=null,r=null;function l(f,h){i(f,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function YT(o){const e=new WeakMap;function i(d,m){const g=d.array,_=d.usage,p=g.byteLength,y=o.createBuffer();o.bindBuffer(m,y),o.bufferData(m,g,_),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:y,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:p}}function r(d,m,g){const _=m.array,p=m.updateRanges;if(o.bindBuffer(g,d),p.length===0)o.bufferSubData(g,0,_);else{p.sort((M,T)=>M.start-T.start);let y=0;for(let M=1;M<p.length;M++){const T=p[y],A=p[M];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++y,p[y]=A)}p.length=y+1;for(let M=0,T=p.length;M<T;M++){const A=p[M];o.bufferSubData(g,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,m));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,m),g.version=d.version}}return{get:l,remove:f,update:h}}var WT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZT=`#ifdef USE_ALPHAHASH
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
#endif`,KT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$T=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tb=`#ifdef USE_AOMAP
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
#endif`,eb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nb=`#ifdef USE_BATCHING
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
#endif`,ib=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ob=`#ifdef USE_IRIDESCENCE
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
#endif`,lb=`#ifdef USE_BUMPMAP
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
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,db=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_b=`#define PI 3.141592653589793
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
} // validated`,vb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yb=`vec3 transformedNormal = objectNormal;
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
#endif`,xb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",bb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ab=`#ifdef USE_ENVMAP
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
#endif`,Rb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cb=`#ifdef USE_ENVMAP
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
#endif`,wb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Db=`#ifdef USE_ENVMAP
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
#endif`,Ub=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ob=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pb=`#ifdef USE_GRADIENTMAP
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
}`,zb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ib=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fb=`uniform bool receiveShadow;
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
#endif`,Hb=`#ifdef USE_ENVMAP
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
#endif`,Gb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jb=`PhysicalMaterial material;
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
#endif`,qb=`struct PhysicalMaterial {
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
}`,Yb=`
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
#endif`,Wb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$b=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iA=`#if defined( USE_POINTS_UV )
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
#endif`,aA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uA=`#ifdef USE_MORPHTARGETS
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
#endif`,cA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gA=`#ifdef USE_NORMALMAP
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
#endif`,_A=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yA=`#ifdef USE_CLEARCOATMAP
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
#endif`,SA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,EA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NA=`float getShadowMask() {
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
}`,LA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OA=`#ifdef USE_SKINNING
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
#endif`,PA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zA=`#ifdef USE_SKINNING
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
#endif`,IA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GA=`#ifdef USE_TRANSMISSION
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
#endif`,VA=`#ifdef USE_TRANSMISSION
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
#endif`,XA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const YA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,WA=`uniform sampler2D t2D;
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
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,QA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$A=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,n1=`#define DISTANCE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`uniform float scale;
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,l1=`uniform vec3 diffuse;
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
}`,u1=`#define LAMBERT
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
}`,c1=`#define LAMBERT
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
}`,f1=`#define MATCAP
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
}`,h1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,p1=`#define NORMAL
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
}`,m1=`#define PHONG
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
}`,g1=`#define PHONG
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
}`,_1=`#define STANDARD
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
}`,v1=`#define STANDARD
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
}`,y1=`#define TOON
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
}`,x1=`#define TOON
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
}`,S1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,T1=`uniform vec3 color;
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
}`,b1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:WT,alphahash_pars_fragment:ZT,alphamap_fragment:KT,alphamap_pars_fragment:QT,alphatest_fragment:JT,alphatest_pars_fragment:$T,aomap_fragment:tb,aomap_pars_fragment:eb,batching_pars_vertex:nb,batching_vertex:ib,begin_vertex:ab,beginnormal_vertex:sb,bsdfs:rb,iridescence_fragment:ob,bumpmap_pars_fragment:lb,clipping_planes_fragment:ub,clipping_planes_pars_fragment:cb,clipping_planes_pars_vertex:fb,clipping_planes_vertex:hb,color_fragment:db,color_pars_fragment:pb,color_pars_vertex:mb,color_vertex:gb,common:_b,cube_uv_reflection_fragment:vb,defaultnormal_vertex:yb,displacementmap_pars_vertex:xb,displacementmap_vertex:Sb,emissivemap_fragment:Mb,emissivemap_pars_fragment:Eb,colorspace_fragment:Tb,colorspace_pars_fragment:bb,envmap_fragment:Ab,envmap_common_pars_fragment:Rb,envmap_pars_fragment:Cb,envmap_pars_vertex:wb,envmap_physical_pars_fragment:Hb,envmap_vertex:Db,fog_vertex:Ub,fog_pars_vertex:Nb,fog_fragment:Lb,fog_pars_fragment:Ob,gradientmap_pars_fragment:Pb,lightmap_pars_fragment:zb,lights_lambert_fragment:Ib,lights_lambert_pars_fragment:Bb,lights_pars_begin:Fb,lights_toon_fragment:Gb,lights_toon_pars_fragment:Vb,lights_phong_fragment:Xb,lights_phong_pars_fragment:kb,lights_physical_fragment:jb,lights_physical_pars_fragment:qb,lights_fragment_begin:Yb,lights_fragment_maps:Wb,lights_fragment_end:Zb,logdepthbuf_fragment:Kb,logdepthbuf_pars_fragment:Qb,logdepthbuf_pars_vertex:Jb,logdepthbuf_vertex:$b,map_fragment:tA,map_pars_fragment:eA,map_particle_fragment:nA,map_particle_pars_fragment:iA,metalnessmap_fragment:aA,metalnessmap_pars_fragment:sA,morphinstance_vertex:rA,morphcolor_vertex:oA,morphnormal_vertex:lA,morphtarget_pars_vertex:uA,morphtarget_vertex:cA,normal_fragment_begin:fA,normal_fragment_maps:hA,normal_pars_fragment:dA,normal_pars_vertex:pA,normal_vertex:mA,normalmap_pars_fragment:gA,clearcoat_normal_fragment_begin:_A,clearcoat_normal_fragment_maps:vA,clearcoat_pars_fragment:yA,iridescence_pars_fragment:xA,opaque_fragment:SA,packing:MA,premultiplied_alpha_fragment:EA,project_vertex:TA,dithering_fragment:bA,dithering_pars_fragment:AA,roughnessmap_fragment:RA,roughnessmap_pars_fragment:CA,shadowmap_pars_fragment:wA,shadowmap_pars_vertex:DA,shadowmap_vertex:UA,shadowmask_pars_fragment:NA,skinbase_vertex:LA,skinning_pars_vertex:OA,skinning_vertex:PA,skinnormal_vertex:zA,specularmap_fragment:IA,specularmap_pars_fragment:BA,tonemapping_fragment:FA,tonemapping_pars_fragment:HA,transmission_fragment:GA,transmission_pars_fragment:VA,uv_pars_fragment:XA,uv_pars_vertex:kA,uv_vertex:jA,worldpos_vertex:qA,background_vert:YA,background_frag:WA,backgroundCube_vert:ZA,backgroundCube_frag:KA,cube_vert:QA,cube_frag:JA,depth_vert:$A,depth_frag:t1,distanceRGBA_vert:e1,distanceRGBA_frag:n1,equirect_vert:i1,equirect_frag:a1,linedashed_vert:s1,linedashed_frag:r1,meshbasic_vert:o1,meshbasic_frag:l1,meshlambert_vert:u1,meshlambert_frag:c1,meshmatcap_vert:f1,meshmatcap_frag:h1,meshnormal_vert:d1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:_1,meshphysical_frag:v1,meshtoon_vert:y1,meshtoon_frag:x1,points_vert:S1,points_frag:M1,shadow_vert:E1,shadow_frag:T1,sprite_vert:b1,sprite_frag:A1},Nt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Ki={basic:{uniforms:jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new he(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:jn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:jn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new he(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:jn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:jn([Nt.points,Nt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:jn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:jn([Nt.common,Nt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:jn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:jn([Nt.sprite,Nt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:jn([Nt.common,Nt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:jn([Nt.lights,Nt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ki.physical={uniforms:jn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const gc={r:0,b:0,g:0},Xs=new Ii,R1=new Je;function C1(o,e,i,r,l,f,h){const d=new he(0);let m=f===!0?0:1,g,_,p=null,y=0,M=null;function T(z){let D=z.isScene===!0?z.background:null;return D&&D.isTexture&&(D=(z.backgroundBlurriness>0?i:e).get(D)),D}function A(z){let D=!1;const Y=T(z);Y===null?x(d,m):Y&&Y.isColor&&(x(Y,1),D=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?r.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(z,D){const Y=T(D);Y&&(Y.isCubeTexture||Y.mapping===zc)?(_===void 0&&(_=new $n(new Tl(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:uo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(I,O,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Xs.copy(D.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,Y.isCubeTexture&&Y.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),_.material.uniforms.envMap.value=Y,_.material.uniforms.flipEnvMap.value=Y.isCubeTexture&&Y.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(Xs)),_.material.toneMapped=Ce.getTransfer(Y.colorSpace)!==Fe,(p!==Y||y!==Y.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,p=Y,y=Y.version,M=o.toneMapping),_.layers.enableAll(),z.unshift(_,_.geometry,_.material,0,0,null)):Y&&Y.isTexture&&(g===void 0&&(g=new $n(new Bc(2,2),new ms({name:"BackgroundMaterial",uniforms:uo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:wa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=Y,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=Ce.getTransfer(Y.colorSpace)!==Fe,Y.matrixAutoUpdate===!0&&Y.updateMatrix(),g.material.uniforms.uvTransform.value.copy(Y.matrix),(p!==Y||y!==Y.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,p=Y,y=Y.version,M=o.toneMapping),g.layers.enableAll(),z.unshift(g,g.geometry,g.material,0,0,null))}function x(z,D){z.getRGB(gc,Jy(o)),r.buffers.color.setClear(gc.r,gc.g,gc.b,D,h)}function P(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(z,D=1){d.set(z),m=D,x(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(z){m=z,x(d,m)},render:A,addToRenderList:S,dispose:P}}function w1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=y(null);let f=l,h=!1;function d(C,H,ct,ot,_t){let dt=!1;const q=p(ot,ct,H);f!==q&&(f=q,g(f.object)),dt=M(C,ot,ct,_t),dt&&T(C,ot,ct,_t),_t!==null&&e.update(_t,o.ELEMENT_ARRAY_BUFFER),(dt||h)&&(h=!1,D(C,H,ct,ot),_t!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(_t).buffer))}function m(){return o.createVertexArray()}function g(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function p(C,H,ct){const ot=ct.wireframe===!0;let _t=r[C.id];_t===void 0&&(_t={},r[C.id]=_t);let dt=_t[H.id];dt===void 0&&(dt={},_t[H.id]=dt);let q=dt[ot];return q===void 0&&(q=y(m()),dt[ot]=q),q}function y(C){const H=[],ct=[],ot=[];for(let _t=0;_t<i;_t++)H[_t]=0,ct[_t]=0,ot[_t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ct,attributeDivisors:ot,object:C,attributes:{},index:null}}function M(C,H,ct,ot){const _t=f.attributes,dt=H.attributes;let q=0;const st=ct.getAttributes();for(const Q in st)if(st[Q].location>=0){const St=_t[Q];let Gt=dt[Q];if(Gt===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Gt=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Gt=C.instanceColor)),St===void 0||St.attribute!==Gt||Gt&&St.data!==Gt.data)return!0;q++}return f.attributesNum!==q||f.index!==ot}function T(C,H,ct,ot){const _t={},dt=H.attributes;let q=0;const st=ct.getAttributes();for(const Q in st)if(st[Q].location>=0){let St=dt[Q];St===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(St=C.instanceColor));const Gt={};Gt.attribute=St,St&&St.data&&(Gt.data=St.data),_t[Q]=Gt,q++}f.attributes=_t,f.attributesNum=q,f.index=ot}function A(){const C=f.newAttributes;for(let H=0,ct=C.length;H<ct;H++)C[H]=0}function S(C){x(C,0)}function x(C,H){const ct=f.newAttributes,ot=f.enabledAttributes,_t=f.attributeDivisors;ct[C]=1,ot[C]===0&&(o.enableVertexAttribArray(C),ot[C]=1),_t[C]!==H&&(o.vertexAttribDivisor(C,H),_t[C]=H)}function P(){const C=f.newAttributes,H=f.enabledAttributes;for(let ct=0,ot=H.length;ct<ot;ct++)H[ct]!==C[ct]&&(o.disableVertexAttribArray(ct),H[ct]=0)}function z(C,H,ct,ot,_t,dt,q){q===!0?o.vertexAttribIPointer(C,H,ct,_t,dt):o.vertexAttribPointer(C,H,ct,ot,_t,dt)}function D(C,H,ct,ot){A();const _t=ot.attributes,dt=ct.getAttributes(),q=H.defaultAttributeValues;for(const st in dt){const Q=dt[st];if(Q.location>=0){let xt=_t[st];if(xt===void 0&&(st==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),st==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor)),xt!==void 0){const St=xt.normalized,Gt=xt.itemSize,ne=e.get(xt);if(ne===void 0)continue;const be=ne.buffer,w=ne.type,W=ne.bytesPerElement,mt=w===o.INT||w===o.UNSIGNED_INT||xt.gpuType===kp;if(xt.isInterleavedBufferAttribute){const ut=xt.data,bt=ut.stride,Xt=xt.offset;if(ut.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Q.locationSize;Dt++)x(Q.location+Dt,ut.meshPerAttribute);C.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Dt=0;Dt<Q.locationSize;Dt++)S(Q.location+Dt);o.bindBuffer(o.ARRAY_BUFFER,be);for(let Dt=0;Dt<Q.locationSize;Dt++)z(Q.location+Dt,Gt/Q.locationSize,w,St,bt*W,(Xt+Gt/Q.locationSize*Dt)*W,mt)}else{if(xt.isInstancedBufferAttribute){for(let ut=0;ut<Q.locationSize;ut++)x(Q.location+ut,xt.meshPerAttribute);C.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ut=0;ut<Q.locationSize;ut++)S(Q.location+ut);o.bindBuffer(o.ARRAY_BUFFER,be);for(let ut=0;ut<Q.locationSize;ut++)z(Q.location+ut,Gt/Q.locationSize,w,St,Gt*W,Gt/Q.locationSize*ut*W,mt)}}else if(q!==void 0){const St=q[st];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Q.location,St);break;case 3:o.vertexAttrib3fv(Q.location,St);break;case 4:o.vertexAttrib4fv(Q.location,St);break;default:o.vertexAttrib1fv(Q.location,St)}}}}P()}function Y(){V();for(const C in r){const H=r[C];for(const ct in H){const ot=H[ct];for(const _t in ot)_(ot[_t].object),delete ot[_t];delete H[ct]}delete r[C]}}function I(C){if(r[C.id]===void 0)return;const H=r[C.id];for(const ct in H){const ot=H[ct];for(const _t in ot)_(ot[_t].object),delete ot[_t];delete H[ct]}delete r[C.id]}function O(C){for(const H in r){const ct=r[H];if(ct[C.id]===void 0)continue;const ot=ct[C.id];for(const _t in ot)_(ot[_t].object),delete ot[_t];delete ct[C.id]}}function V(){U(),h=!0,f!==l&&(f=l,g(f.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:U,dispose:Y,releaseStatesOfGeometry:I,releaseStatesOfProgram:O,initAttributes:A,enableAttribute:S,disableUnusedAttributes:P}}function D1(o,e,i){let r;function l(g){r=g}function f(g,_){o.drawArrays(r,g,_),i.update(_,r,1)}function h(g,_,p){p!==0&&(o.drawArraysInstanced(r,g,_,p),i.update(_,r,p))}function d(g,_,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,_,0,p);let M=0;for(let T=0;T<p;T++)M+=_[T];i.update(M,r,1)}function m(g,_,p,y){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<g.length;T++)h(g[T],_[T],y[T]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,_,0,y,0,p);let T=0;for(let A=0;A<p;A++)T+=_[A]*y[A];i.update(T,r,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function U1(o,e,i,r){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Pi&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const V=O===Sl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Da&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Aa&&!V)}function m(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const _=m(g);_!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",_,"instead."),g=_);const p=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),Y=T>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:p,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:P,maxVaryings:z,maxFragmentUniforms:D,vertexTextures:Y,maxSamples:I}}function N1(o){const e=this;let i=null,r=0,l=!1,f=!1;const h=new fs,d=new fe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const M=p.length!==0||y||r!==0||l;return l=y,r=p.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,y){i=_(p,y,0)},this.setState=function(p,y,M){const T=p.clippingPlanes,A=p.clipIntersection,S=p.clipShadows,x=o.get(p);if(!l||T===null||T.length===0||f&&!S)f?_(null):g();else{const P=f?0:r,z=P*4;let D=x.clippingState||null;m.value=D,D=_(T,y,z,M);for(let Y=0;Y!==z;++Y)D[Y]=i[Y];x.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function g(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(p,y,M,T){const A=p!==null?p.length:0;let S=null;if(A!==0){if(S=m.value,T!==!0||S===null){const x=M+A*4,P=y.matrixWorldInverse;d.getNormalMatrix(P),(S===null||S.length<x)&&(S=new Float32Array(x));for(let z=0,D=M;z!==A;++z,D+=4)h.copy(p[z]).applyMatrix4(P,d),h.normal.toArray(S,D),S[D+3]=h.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}function L1(o){let e=new WeakMap;function i(h,d){return d===up?h.mapping=ro:d===cp&&(h.mapping=oo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===up||d===cp)if(e.has(h)){const m=e.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const g=new RT(m.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const eo=4,$0=[.125,.215,.35,.446,.526,.582],Ys=20,jd=new rx,ty=new he;let qd=null,Yd=0,Wd=0,Zd=!1;const js=(1+Math.sqrt(5))/2,$r=1/js,ey=[new $(-js,$r,0),new $(js,$r,0),new $(-$r,0,js),new $($r,0,js),new $(0,js,-$r),new $(0,js,$r),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],O1=new $;class ny{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,f={}){const{size:h=256,position:d=O1}=f;qd=this._renderer.getRenderTarget(),Yd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ay(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qd,Yd,Wd),this._renderer.xr.enabled=Zd,e.scissorTest=!1,_c(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ro||e.mapping===oo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qd=this._renderer.getRenderTarget(),Yd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:Sl,format:Pi,colorSpace:lo,depthBuffer:!1},l=iy(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iy(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(f)),this._blurMaterial=z1(f,e,i)}return l}_compileMaterial(e){const i=new $n(this._lodPlanes[0],e);this._renderer.compile(i,jd)}_sceneToCubeUV(e,i,r,l,f){const m=new Mi(90,1,i,r),g=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,M=p.toneMapping;p.getClearColor(ty),p.toneMapping=ps,p.autoClear=!1;const T=new Zy({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),A=new $n(new Tl,T);let S=!1;const x=e.background;x?x.isColor&&(T.color.copy(x),e.background=null,S=!0):(T.color.copy(ty),S=!0);for(let P=0;P<6;P++){const z=P%3;z===0?(m.up.set(0,g[P],0),m.position.set(f.x,f.y,f.z),m.lookAt(f.x+_[P],f.y,f.z)):z===1?(m.up.set(0,0,g[P]),m.position.set(f.x,f.y,f.z),m.lookAt(f.x,f.y+_[P],f.z)):(m.up.set(0,g[P],0),m.position.set(f.x,f.y,f.z),m.lookAt(f.x,f.y,f.z+_[P]));const D=this._cubeSize;_c(l,z*D,P>2?D:0,D,D),p.setRenderTarget(l),S&&p.render(A,m),p.render(e,m)}A.geometry.dispose(),A.material.dispose(),p.toneMapping=M,p.autoClear=y,e.background=x}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===ro||e.mapping===oo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=sy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ay());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new $n(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const m=this._cubeSize;_c(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(h,jd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=ey[(l-f-1)%ey.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",f),this._halfBlur(h,e,r,r,l,"longitudinal",f)}_halfBlur(e,i,r,l,f,h,d){const m=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,p=new $n(this._lodPlanes[l],g),y=g.uniforms,M=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Ys-1),A=f/T,S=isFinite(f)?1+Math.floor(_*A):Ys;S>Ys&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ys}`);const x=[];let P=0;for(let O=0;O<Ys;++O){const V=O/A,U=Math.exp(-V*V/2);x.push(U),O===0?P+=U:O<S&&(P+=2*U)}for(let O=0;O<x.length;O++)x[O]=x[O]/P;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:z}=this;y.dTheta.value=T,y.mipInt.value=z-r;const D=this._sizeLods[l],Y=3*D*(l>z-eo?l-z+eo:0),I=4*(this._cubeSize-D);_c(i,Y,I,3*D,2*D),m.setRenderTarget(i),m.render(p,jd)}}function P1(o){const e=[],i=[],r=[];let l=o;const f=o-eo+1+$0.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-eo?m=$0[h-o+eo-1]:h===0&&(m=0),r.push(m);const g=1/(d-2),_=-g,p=1+g,y=[_,_,p,_,p,p,_,_,p,p,_,p],M=6,T=6,A=3,S=2,x=1,P=new Float32Array(A*T*M),z=new Float32Array(S*T*M),D=new Float32Array(x*T*M);for(let I=0;I<M;I++){const O=I%3*2/3-1,V=I>2?0:-1,U=[O,V,0,O+2/3,V,0,O+2/3,V+1,0,O,V,0,O+2/3,V+1,0,O,V+1,0];P.set(U,A*T*I),z.set(y,S*T*I);const C=[I,I,I,I,I,I];D.set(C,x*T*I)}const Y=new Ei;Y.setAttribute("position",new Ji(P,A)),Y.setAttribute("uv",new Ji(z,S)),Y.setAttribute("faceIndex",new Ji(D,x)),e.push(Y),l>eo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function iy(o,e,i){const r=new Qs(o,e,i);return r.texture.mapping=zc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function _c(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function z1(o,e,i){const r=new Float32Array(Ys),l=new $(0,1,0);return new ms({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:tm(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function ay(){return new ms({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tm(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function sy(){return new ms({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function tm(){return`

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
	`}function I1(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const m=d.mapping,g=m===up||m===cp,_=m===ro||m===oo;if(g||_){let p=e.get(d);const y=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new ny(o)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new ny(o)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function l(d){let m=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&m++;return m===g}function f(d){const m=d.target;m.removeEventListener("dispose",f);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function B1(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Rc("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function F1(o,e,i,r){const l={},f=new WeakMap;function h(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const T in y.attributes)e.remove(y.attributes[T]);y.removeEventListener("dispose",h),delete l[y.id];const M=f.get(y);M&&(e.remove(M),f.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(p,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function m(p){const y=p.attributes;for(const M in y)e.update(y[M],o.ARRAY_BUFFER)}function g(p){const y=[],M=p.index,T=p.attributes.position;let A=0;if(M!==null){const P=M.array;A=M.version;for(let z=0,D=P.length;z<D;z+=3){const Y=P[z+0],I=P[z+1],O=P[z+2];y.push(Y,I,I,O,O,Y)}}else if(T!==void 0){const P=T.array;A=T.version;for(let z=0,D=P.length/3-1;z<D;z+=3){const Y=z+0,I=z+1,O=z+2;y.push(Y,I,I,O,O,Y)}}else return;const S=new(jy(y)?Qy:Ky)(y,1);S.version=A;const x=f.get(p);x&&e.remove(x),f.set(p,S)}function _(p){const y=f.get(p);if(y){const M=p.index;M!==null&&y.version<M.version&&g(p)}else g(p);return f.get(p)}return{get:d,update:m,getWireframeAttribute:_}}function H1(o,e,i){let r;function l(y){r=y}let f,h;function d(y){f=y.type,h=y.bytesPerElement}function m(y,M){o.drawElements(r,M,f,y*h),i.update(M,r,1)}function g(y,M,T){T!==0&&(o.drawElementsInstanced(r,M,f,y*h,T),i.update(M,r,T))}function _(y,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,y,0,T);let S=0;for(let x=0;x<T;x++)S+=M[x];i.update(S,r,1)}function p(y,M,T,A){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<y.length;x++)g(y[x]/h,M[x],A[x]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,f,y,0,A,0,T);let x=0;for(let P=0;P<T;P++)x+=M[P]*A[P];i.update(x,r,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=g,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function G1(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function V1(o,e,i){const r=new WeakMap,l=new nn;function f(h,d,m){const g=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=_!==void 0?_.length:0;let y=r.get(d);if(y===void 0||y.count!==p){let C=function(){V.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var M=C;y!==void 0&&y.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],z=d.morphAttributes.color||[];let D=0;T===!0&&(D=1),A===!0&&(D=2),S===!0&&(D=3);let Y=d.attributes.position.count*D,I=1;Y>e.maxTextureSize&&(I=Math.ceil(Y/e.maxTextureSize),Y=e.maxTextureSize);const O=new Float32Array(Y*I*4*p),V=new qy(O,Y,I,p);V.type=Aa,V.needsUpdate=!0;const U=D*4;for(let H=0;H<p;H++){const ct=x[H],ot=P[H],_t=z[H],dt=Y*I*4*H;for(let q=0;q<ct.count;q++){const st=q*U;T===!0&&(l.fromBufferAttribute(ct,q),O[dt+st+0]=l.x,O[dt+st+1]=l.y,O[dt+st+2]=l.z,O[dt+st+3]=0),A===!0&&(l.fromBufferAttribute(ot,q),O[dt+st+4]=l.x,O[dt+st+5]=l.y,O[dt+st+6]=l.z,O[dt+st+7]=0),S===!0&&(l.fromBufferAttribute(_t,q),O[dt+st+8]=l.x,O[dt+st+9]=l.y,O[dt+st+10]=l.z,O[dt+st+11]=_t.itemSize===4?l.w:1)}}y={count:p,texture:V,size:new ae(Y,I)},r.set(d,y),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let S=0;S<g.length;S++)T+=g[S];const A=d.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",A),m.getUniforms().setValue(o,"morphTargetInfluences",g)}m.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function X1(o,e,i,r){let l=new WeakMap;function f(m){const g=r.render.frame,_=m.geometry,p=e.get(m,_);if(l.get(p)!==g&&(e.update(p),l.set(p,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==g&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,g))),m.isSkinnedMesh){const y=m.skeleton;l.get(y)!==g&&(y.update(),l.set(y,g))}return p}function h(){l=new WeakMap}function d(m){const g=m.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}const lx=new Hn,ry=new ex(1,1),ux=new qy,cx=new cT,fx=new tx,oy=[],ly=[],uy=new Float32Array(16),cy=new Float32Array(9),fy=new Float32Array(4);function ho(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let f=oy[l];if(f===void 0&&(f=new Float32Array(l),oy[l]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function mn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function gn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Fc(o,e){let i=ly[e];i===void 0&&(i=new Int32Array(e),ly[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function k1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function j1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2fv(this.addr,e),gn(i,e)}}function q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(mn(i,e))return;o.uniform3fv(this.addr,e),gn(i,e)}}function Y1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4fv(this.addr,e),gn(i,e)}}function W1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;fy.set(r),o.uniformMatrix2fv(this.addr,!1,fy),gn(i,r)}}function Z1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;cy.set(r),o.uniformMatrix3fv(this.addr,!1,cy),gn(i,r)}}function K1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;uy.set(r),o.uniformMatrix4fv(this.addr,!1,uy),gn(i,r)}}function Q1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function J1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2iv(this.addr,e),gn(i,e)}}function $1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3iv(this.addr,e),gn(i,e)}}function tR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4iv(this.addr,e),gn(i,e)}}function eR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function nR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2uiv(this.addr,e),gn(i,e)}}function iR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3uiv(this.addr,e),gn(i,e)}}function aR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4uiv(this.addr,e),gn(i,e)}}function sR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(ry.compareFunction=ky,f=ry):f=lx,i.setTexture2D(e||f,l)}function rR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||cx,l)}function oR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||fx,l)}function lR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||ux,l)}function uR(o){switch(o){case 5126:return k1;case 35664:return j1;case 35665:return q1;case 35666:return Y1;case 35674:return W1;case 35675:return Z1;case 35676:return K1;case 5124:case 35670:return Q1;case 35667:case 35671:return J1;case 35668:case 35672:return $1;case 35669:case 35673:return tR;case 5125:return eR;case 36294:return nR;case 36295:return iR;case 36296:return aR;case 35678:case 36198:case 36298:case 36306:case 35682:return sR;case 35679:case 36299:case 36307:return rR;case 35680:case 36300:case 36308:case 36293:return oR;case 36289:case 36303:case 36311:case 36292:return lR}}function cR(o,e){o.uniform1fv(this.addr,e)}function fR(o,e){const i=ho(e,this.size,2);o.uniform2fv(this.addr,i)}function hR(o,e){const i=ho(e,this.size,3);o.uniform3fv(this.addr,i)}function dR(o,e){const i=ho(e,this.size,4);o.uniform4fv(this.addr,i)}function pR(o,e){const i=ho(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function mR(o,e){const i=ho(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function gR(o,e){const i=ho(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function _R(o,e){o.uniform1iv(this.addr,e)}function vR(o,e){o.uniform2iv(this.addr,e)}function yR(o,e){o.uniform3iv(this.addr,e)}function xR(o,e){o.uniform4iv(this.addr,e)}function SR(o,e){o.uniform1uiv(this.addr,e)}function MR(o,e){o.uniform2uiv(this.addr,e)}function ER(o,e){o.uniform3uiv(this.addr,e)}function TR(o,e){o.uniform4uiv(this.addr,e)}function bR(o,e,i){const r=this.cache,l=e.length,f=Fc(i,l);mn(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||lx,f[h])}function AR(o,e,i){const r=this.cache,l=e.length,f=Fc(i,l);mn(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||cx,f[h])}function RR(o,e,i){const r=this.cache,l=e.length,f=Fc(i,l);mn(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||fx,f[h])}function CR(o,e,i){const r=this.cache,l=e.length,f=Fc(i,l);mn(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||ux,f[h])}function wR(o){switch(o){case 5126:return cR;case 35664:return fR;case 35665:return hR;case 35666:return dR;case 35674:return pR;case 35675:return mR;case 35676:return gR;case 5124:case 35670:return _R;case 35667:case 35671:return vR;case 35668:case 35672:return yR;case 35669:case 35673:return xR;case 5125:return SR;case 36294:return MR;case 36295:return ER;case 36296:return TR;case 35678:case 36198:case 36298:case 36306:case 35682:return bR;case 35679:case 36299:case 36307:return AR;case 35680:case 36300:case 36308:case 36293:return RR;case 36289:case 36303:case 36311:case 36292:return CR}}class DR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=uR(i.type)}}class UR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=wR(i.type)}}class NR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],r)}}}const Kd=/(\w+)(\])?(\[|\.)?/g;function hy(o,e){o.seq.push(e),o.map[e.id]=e}function LR(o,e,i){const r=o.name,l=r.length;for(Kd.lastIndex=0;;){const f=Kd.exec(r),h=Kd.lastIndex;let d=f[1];const m=f[2]==="]",g=f[3];if(m&&(d=d|0),g===void 0||g==="["&&h+2===l){hy(i,g===void 0?new DR(d,o,e):new UR(d,o,e));break}else{let p=i.map[d];p===void 0&&(p=new NR(d),hy(i,p)),i=p}}}class wc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);LR(f,h,this)}}setValue(e,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],m=r[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function dy(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const OR=37297;let PR=0;function zR(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const py=new fe;function IR(o){Ce._getMatrix(py,Ce.workingColorSpace,o);const e=`mat3( ${py.elements.map(i=>i.toFixed(4))} )`;switch(Ce.getTransfer(o)){case Uc:return[e,"LinearTransferOETF"];case Fe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function my(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+zR(o.getShaderSource(e),h)}else return l}function BR(o,e){const i=IR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function FR(o,e){let i;switch(e){case zE:i="Linear";break;case IE:i="Reinhard";break;case BE:i="Cineon";break;case Ny:i="ACESFilmic";break;case HE:i="AgX";break;case GE:i="Neutral";break;case FE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const vc=new $;function HR(){Ce.getLuminanceCoefficients(vc);const o=vc.x.toFixed(4),e=vc.y.toFixed(4),i=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function VR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function XR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function ml(o){return o!==""}function gy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _y(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hp(o){return o.replace(kR,qR)}const jR=new Map;function qR(o,e){let i=de[e];if(i===void 0){const r=jR.get(e);if(r!==void 0)i=de[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Hp(i)}const YR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vy(o){return o.replace(YR,WR)}function WR(o,e,i,r){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function yy(o){let e=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ZR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Uy?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===mE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(e="SHADOWMAP_TYPE_VSM"),e}function KR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ro:case oo:e="ENVMAP_TYPE_CUBE";break;case zc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function QR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case oo:e="ENVMAP_MODE_REFRACTION";break}return e}function JR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Xp:e="ENVMAP_BLENDING_MULTIPLY";break;case OE:e="ENVMAP_BLENDING_MIX";break;case PE:e="ENVMAP_BLENDING_ADD";break}return e}function $R(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function tC(o,e,i,r){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=ZR(i),g=KR(i),_=QR(i),p=JR(i),y=$R(i),M=GR(i),T=VR(f),A=l.createProgram();let S,x,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(ml).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(ml).join(`
`),x.length>0&&(x+=`
`)):(S=[yy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),x=[yy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",i.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ps?"#define TONE_MAPPING":"",i.toneMapping!==ps?de.tonemapping_pars_fragment:"",i.toneMapping!==ps?FR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,BR("linearToOutputTexel",i.outputColorSpace),HR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ml).join(`
`)),h=Hp(h),h=gy(h,i),h=_y(h,i),d=Hp(d),d=gy(d,i),d=_y(d,i),h=vy(h),d=vy(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===E0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===E0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const z=P+S+h,D=P+x+d,Y=dy(l,l.VERTEX_SHADER,z),I=dy(l,l.FRAGMENT_SHADER,D);l.attachShader(A,Y),l.attachShader(A,I),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function O(H){if(o.debug.checkShaderErrors){const ct=l.getProgramInfoLog(A).trim(),ot=l.getShaderInfoLog(Y).trim(),_t=l.getShaderInfoLog(I).trim();let dt=!0,q=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(dt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,Y,I);else{const st=my(l,Y,"vertex"),Q=my(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ct+`
`+st+`
`+Q)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(ot===""||_t==="")&&(q=!1);q&&(H.diagnostics={runnable:dt,programLog:ct,vertexShader:{log:ot,prefix:S},fragmentShader:{log:_t,prefix:x}})}l.deleteShader(Y),l.deleteShader(I),V=new wc(l,A),U=XR(l,A)}let V;this.getUniforms=function(){return V===void 0&&O(this),V};let U;this.getAttributes=function(){return U===void 0&&O(this),U};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(A,OR)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=PR++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=Y,this.fragmentShader=I,this}let eC=0;class nC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new iC(e),i.set(e,r)),r}}class iC{constructor(e){this.id=eC++,this.code=e,this.usedTimes=0}}function aC(o,e,i,r,l,f,h){const d=new Yy,m=new nC,g=new Set,_=[],p=l.logarithmicDepthBuffer,y=l.vertexTextures;let M=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(U){return g.add(U),U===0?"uv":`uv${U}`}function S(U,C,H,ct,ot){const _t=ct.fog,dt=ot.geometry,q=U.isMeshStandardMaterial?ct.environment:null,st=(U.isMeshStandardMaterial?i:e).get(U.envMap||q),Q=st&&st.mapping===zc?st.image.height:null,xt=T[U.type];U.precision!==null&&(M=l.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const St=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Gt=St!==void 0?St.length:0;let ne=0;dt.morphAttributes.position!==void 0&&(ne=1),dt.morphAttributes.normal!==void 0&&(ne=2),dt.morphAttributes.color!==void 0&&(ne=3);let be,w,W,mt;if(xt){const Ae=Ki[xt];be=Ae.vertexShader,w=Ae.fragmentShader}else be=U.vertexShader,w=U.fragmentShader,m.update(U),W=m.getVertexShaderID(U),mt=m.getFragmentShaderID(U);const ut=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),Xt=ot.isInstancedMesh===!0,Dt=ot.isBatchedMesh===!0,Rt=!!U.map,Bt=!!U.matcap,se=!!st,F=!!U.aoMap,fn=!!U.lightMap,re=!!U.bumpMap,Kt=!!U.normalMap,Ct=!!U.displacementMap,Se=!!U.emissiveMap,jt=!!U.metalnessMap,N=!!U.roughnessMap,b=U.anisotropy>0,et=U.clearcoat>0,gt=U.dispersion>0,yt=U.iridescence>0,pt=U.sheen>0,qt=U.transmission>0,Lt=b&&!!U.anisotropyMap,Pt=et&&!!U.clearcoatMap,ge=et&&!!U.clearcoatNormalMap,Et=et&&!!U.clearcoatRoughnessMap,Vt=yt&&!!U.iridescenceMap,Jt=yt&&!!U.iridescenceThicknessMap,te=pt&&!!U.sheenColorMap,Ht=pt&&!!U.sheenRoughnessMap,me=!!U.specularMap,le=!!U.specularColorMap,Ie=!!U.specularIntensityMap,G=qt&&!!U.transmissionMap,zt=qt&&!!U.thicknessMap,lt=!!U.gradientMap,vt=!!U.alphaMap,Ot=U.alphaTest>0,It=!!U.alphaHash,oe=!!U.extensions;let Ze=ps;U.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ze=o.toneMapping);const _n={shaderID:xt,shaderType:U.type,shaderName:U.name,vertexShader:be,fragmentShader:w,defines:U.defines,customVertexShaderID:W,customFragmentShaderID:mt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:Dt,batchingColor:Dt&&ot._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&ot.instanceColor!==null,instancingMorph:Xt&&ot.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ut===null?o.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:lo,alphaToCoverage:!!U.alphaToCoverage,map:Rt,matcap:Bt,envMap:se,envMapMode:se&&st.mapping,envMapCubeUVHeight:Q,aoMap:F,lightMap:fn,bumpMap:re,normalMap:Kt,displacementMap:y&&Ct,emissiveMap:Se,normalMapObjectSpace:Kt&&U.normalMapType===jE,normalMapTangentSpace:Kt&&U.normalMapType===Kp,metalnessMap:jt,roughnessMap:N,anisotropy:b,anisotropyMap:Lt,clearcoat:et,clearcoatMap:Pt,clearcoatNormalMap:ge,clearcoatRoughnessMap:Et,dispersion:gt,iridescence:yt,iridescenceMap:Vt,iridescenceThicknessMap:Jt,sheen:pt,sheenColorMap:te,sheenRoughnessMap:Ht,specularMap:me,specularColorMap:le,specularIntensityMap:Ie,transmission:qt,transmissionMap:G,thicknessMap:zt,gradientMap:lt,opaque:U.transparent===!1&&U.blending===io&&U.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ot,alphaHash:It,combine:U.combine,mapUv:Rt&&A(U.map.channel),aoMapUv:F&&A(U.aoMap.channel),lightMapUv:fn&&A(U.lightMap.channel),bumpMapUv:re&&A(U.bumpMap.channel),normalMapUv:Kt&&A(U.normalMap.channel),displacementMapUv:Ct&&A(U.displacementMap.channel),emissiveMapUv:Se&&A(U.emissiveMap.channel),metalnessMapUv:jt&&A(U.metalnessMap.channel),roughnessMapUv:N&&A(U.roughnessMap.channel),anisotropyMapUv:Lt&&A(U.anisotropyMap.channel),clearcoatMapUv:Pt&&A(U.clearcoatMap.channel),clearcoatNormalMapUv:ge&&A(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&A(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&A(U.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&A(U.iridescenceThicknessMap.channel),sheenColorMapUv:te&&A(U.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&A(U.sheenRoughnessMap.channel),specularMapUv:me&&A(U.specularMap.channel),specularColorMapUv:le&&A(U.specularColorMap.channel),specularIntensityMapUv:Ie&&A(U.specularIntensityMap.channel),transmissionMapUv:G&&A(U.transmissionMap.channel),thicknessMapUv:zt&&A(U.thicknessMap.channel),alphaMapUv:vt&&A(U.alphaMap.channel),vertexTangents:!!dt.attributes.tangent&&(Kt||b),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!dt.attributes.uv&&(Rt||vt),fog:!!_t,useFog:U.fog===!0,fogExp2:!!_t&&_t.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:bt,skinning:ot.isSkinnedMesh===!0,morphTargets:dt.morphAttributes.position!==void 0,morphNormals:dt.morphAttributes.normal!==void 0,morphColors:dt.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:ne,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Rt&&U.map.isVideoTexture===!0&&Ce.getTransfer(U.map.colorSpace)===Fe,decodeVideoTextureEmissive:Se&&U.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(U.emissiveMap.colorSpace)===Fe,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===ba,flipSided:U.side===ti,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:oe&&U.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&U.extensions.multiDraw===!0||Dt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return _n.vertexUv1s=g.has(1),_n.vertexUv2s=g.has(2),_n.vertexUv3s=g.has(3),g.clear(),_n}function x(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const H in U.defines)C.push(H),C.push(U.defines[H]);return U.isRawShaderMaterial===!1&&(P(C,U),z(C,U),C.push(o.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function P(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function z(U,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),U.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),U.push(d.mask)}function D(U){const C=T[U.type];let H;if(C){const ct=Ki[C];H=ET.clone(ct.uniforms)}else H=U.uniforms;return H}function Y(U,C){let H;for(let ct=0,ot=_.length;ct<ot;ct++){const _t=_[ct];if(_t.cacheKey===C){H=_t,++H.usedTimes;break}}return H===void 0&&(H=new tC(o,C,U,f),_.push(H)),H}function I(U){if(--U.usedTimes===0){const C=_.indexOf(U);_[C]=_[_.length-1],_.pop(),U.destroy()}}function O(U){m.remove(U)}function V(){m.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:D,acquireProgram:Y,releaseProgram:I,releaseShaderCache:O,programs:_,dispose:V}}function sC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:f}}function rC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function xy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Sy(){const o=[];let e=0;const i=[],r=[],l=[];function f(){e=0,i.length=0,r.length=0,l.length=0}function h(p,y,M,T,A,S){let x=o[e];return x===void 0?(x={id:p.id,object:p,geometry:y,material:M,groupOrder:T,renderOrder:p.renderOrder,z:A,group:S},o[e]=x):(x.id=p.id,x.object=p,x.geometry=y,x.material=M,x.groupOrder=T,x.renderOrder=p.renderOrder,x.z=A,x.group=S),e++,x}function d(p,y,M,T,A,S){const x=h(p,y,M,T,A,S);M.transmission>0?r.push(x):M.transparent===!0?l.push(x):i.push(x)}function m(p,y,M,T,A,S){const x=h(p,y,M,T,A,S);M.transmission>0?r.unshift(x):M.transparent===!0?l.unshift(x):i.unshift(x)}function g(p,y){i.length>1&&i.sort(p||rC),r.length>1&&r.sort(y||xy),l.length>1&&l.sort(y||xy)}function _(){for(let p=e,y=o.length;p<y;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:d,unshift:m,finish:_,sort:g}}function oC(){let o=new WeakMap;function e(r,l){const f=o.get(r);let h;return f===void 0?(h=new Sy,o.set(r,[h])):l>=f.length?(h=new Sy,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function lC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new $,color:new he};break;case"SpotLight":i={position:new $,direction:new $,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new $,color:new he,distance:0,decay:0};break;case"HemisphereLight":i={direction:new $,skyColor:new he,groundColor:new he};break;case"RectAreaLight":i={color:new he,position:new $,halfWidth:new $,halfHeight:new $};break}return o[e.id]=i,i}}}function uC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let cC=0;function fC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function hC(o){const e=new lC,i=uC(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new $);const l=new $,f=new Je,h=new Je;function d(g){let _=0,p=0,y=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let M=0,T=0,A=0,S=0,x=0,P=0,z=0,D=0,Y=0,I=0,O=0;g.sort(fC);for(let U=0,C=g.length;U<C;U++){const H=g[U],ct=H.color,ot=H.intensity,_t=H.distance,dt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)_+=ct.r*ot,p+=ct.g*ot,y+=ct.b*ot;else if(H.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(H.sh.coefficients[q],ot);O++}else if(H.isDirectionalLight){const q=e.get(H);if(q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const st=H.shadow,Q=i.get(H);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,r.directionalShadow[M]=Q,r.directionalShadowMap[M]=dt,r.directionalShadowMatrix[M]=H.shadow.matrix,P++}r.directional[M]=q,M++}else if(H.isSpotLight){const q=e.get(H);q.position.setFromMatrixPosition(H.matrixWorld),q.color.copy(ct).multiplyScalar(ot),q.distance=_t,q.coneCos=Math.cos(H.angle),q.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),q.decay=H.decay,r.spot[A]=q;const st=H.shadow;if(H.map&&(r.spotLightMap[Y]=H.map,Y++,st.updateMatrices(H),H.castShadow&&I++),r.spotLightMatrix[A]=st.matrix,H.castShadow){const Q=i.get(H);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,r.spotShadow[A]=Q,r.spotShadowMap[A]=dt,D++}A++}else if(H.isRectAreaLight){const q=e.get(H);q.color.copy(ct).multiplyScalar(ot),q.halfWidth.set(H.width*.5,0,0),q.halfHeight.set(0,H.height*.5,0),r.rectArea[S]=q,S++}else if(H.isPointLight){const q=e.get(H);if(q.color.copy(H.color).multiplyScalar(H.intensity),q.distance=H.distance,q.decay=H.decay,H.castShadow){const st=H.shadow,Q=i.get(H);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,Q.shadowCameraNear=st.camera.near,Q.shadowCameraFar=st.camera.far,r.pointShadow[T]=Q,r.pointShadowMap[T]=dt,r.pointShadowMatrix[T]=H.shadow.matrix,z++}r.point[T]=q,T++}else if(H.isHemisphereLight){const q=e.get(H);q.skyColor.copy(H.color).multiplyScalar(ot),q.groundColor.copy(H.groundColor).multiplyScalar(ot),r.hemi[x]=q,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Nt.LTC_FLOAT_1,r.rectAreaLTC2=Nt.LTC_FLOAT_2):(r.rectAreaLTC1=Nt.LTC_HALF_1,r.rectAreaLTC2=Nt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=p,r.ambient[2]=y;const V=r.hash;(V.directionalLength!==M||V.pointLength!==T||V.spotLength!==A||V.rectAreaLength!==S||V.hemiLength!==x||V.numDirectionalShadows!==P||V.numPointShadows!==z||V.numSpotShadows!==D||V.numSpotMaps!==Y||V.numLightProbes!==O)&&(r.directional.length=M,r.spot.length=A,r.rectArea.length=S,r.point.length=T,r.hemi.length=x,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=z,r.pointShadowMap.length=z,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=z,r.spotLightMatrix.length=D+Y-I,r.spotLightMap.length=Y,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=O,V.directionalLength=M,V.pointLength=T,V.spotLength=A,V.rectAreaLength=S,V.hemiLength=x,V.numDirectionalShadows=P,V.numPointShadows=z,V.numSpotShadows=D,V.numSpotMaps=Y,V.numLightProbes=O,r.version=cC++)}function m(g,_){let p=0,y=0,M=0,T=0,A=0;const S=_.matrixWorldInverse;for(let x=0,P=g.length;x<P;x++){const z=g[x];if(z.isDirectionalLight){const D=r.directional[p];D.direction.setFromMatrixPosition(z.matrixWorld),l.setFromMatrixPosition(z.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),p++}else if(z.isSpotLight){const D=r.spot[M];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(z.matrixWorld),l.setFromMatrixPosition(z.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),M++}else if(z.isRectAreaLight){const D=r.rectArea[T];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(S),h.identity(),f.copy(z.matrixWorld),f.premultiply(S),h.extractRotation(f),D.halfWidth.set(z.width*.5,0,0),D.halfHeight.set(0,z.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),T++}else if(z.isPointLight){const D=r.point[y];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(S),y++}else if(z.isHemisphereLight){const D=r.hemi[A];D.direction.setFromMatrixPosition(z.matrixWorld),D.direction.transformDirection(S),A++}}}return{setup:d,setupView:m,state:r}}function My(o){const e=new hC(o),i=[],r=[];function l(_){g.camera=_,i.length=0,r.length=0}function f(_){i.push(_)}function h(_){r.push(_)}function d(){e.setup(i)}function m(_){e.setupView(i,_)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:m,pushLight:f,pushShadow:h}}function dC(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new My(o),e.set(l,[d])):f>=h.length?(d=new My(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const pC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mC=`uniform sampler2D shadow_pass;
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
}`;function gC(o,e,i){let r=new Jp;const l=new ae,f=new ae,h=new nn,d=new OT({depthPacking:kE}),m=new PT,g={},_=i.maxTextureSize,p={[wa]:ti,[ti]:wa,[ba]:ba},y=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:pC,fragmentShader:mC}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const T=new Ei;T.setAttribute("position",new Ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new $n(T,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uy;let x=this.type;this.render=function(I,O,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;const U=o.getRenderTarget(),C=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),ct=o.state;ct.setBlending(ds),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const ot=x!==Ta&&this.type===Ta,_t=x===Ta&&this.type!==Ta;for(let dt=0,q=I.length;dt<q;dt++){const st=I[dt],Q=st.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const xt=Q.getFrameExtents();if(l.multiply(xt),f.copy(Q.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(f.x=Math.floor(_/xt.x),l.x=f.x*xt.x,Q.mapSize.x=f.x),l.y>_&&(f.y=Math.floor(_/xt.y),l.y=f.y*xt.y,Q.mapSize.y=f.y)),Q.map===null||ot===!0||_t===!0){const Gt=this.type!==Ta?{minFilter:zi,magFilter:zi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Qs(l.x,l.y,Gt),Q.map.texture.name=st.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const St=Q.getViewportCount();for(let Gt=0;Gt<St;Gt++){const ne=Q.getViewport(Gt);h.set(f.x*ne.x,f.y*ne.y,f.x*ne.z,f.y*ne.w),ct.viewport(h),Q.updateMatrices(st,Gt),r=Q.getFrustum(),D(O,V,Q.camera,st,this.type)}Q.isPointLightShadow!==!0&&this.type===Ta&&P(Q,V),Q.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(U,C,H)};function P(I,O){const V=e.update(A);y.defines.VSM_SAMPLES!==I.blurSamples&&(y.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Qs(l.x,l.y)),y.uniforms.shadow_pass.value=I.map.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(O,null,V,y,A,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(O,null,V,M,A,null)}function z(I,O,V,U){let C=null;const H=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)C=H;else if(C=V.isPointLight===!0?m:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const ct=C.uuid,ot=O.uuid;let _t=g[ct];_t===void 0&&(_t={},g[ct]=_t);let dt=_t[ot];dt===void 0&&(dt=C.clone(),_t[ot]=dt,O.addEventListener("dispose",Y)),C=dt}if(C.visible=O.visible,C.wireframe=O.wireframe,U===Ta?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:p[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,V.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ct=o.properties.get(C);ct.light=V}return C}function D(I,O,V,U,C){if(I.visible===!1)return;if(I.layers.test(O.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===Ta)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);const ot=e.update(I),_t=I.material;if(Array.isArray(_t)){const dt=ot.groups;for(let q=0,st=dt.length;q<st;q++){const Q=dt[q],xt=_t[Q.materialIndex];if(xt&&xt.visible){const St=z(I,xt,U,C);I.onBeforeShadow(o,I,O,V,ot,St,Q),o.renderBufferDirect(V,null,ot,St,I,Q),I.onAfterShadow(o,I,O,V,ot,St,Q)}}}else if(_t.visible){const dt=z(I,_t,U,C);I.onBeforeShadow(o,I,O,V,ot,dt,null),o.renderBufferDirect(V,null,ot,dt,I,null),I.onAfterShadow(o,I,O,V,ot,dt,null)}}const ct=I.children;for(let ot=0,_t=ct.length;ot<_t;ot++)D(ct[ot],O,V,U,C)}function Y(I){I.target.removeEventListener("dispose",Y);for(const V in g){const U=g[V],C=I.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const _C={[np]:ip,[ap]:op,[sp]:lp,[so]:rp,[ip]:np,[op]:ap,[lp]:sp,[rp]:so};function vC(o,e){function i(){let G=!1;const zt=new nn;let lt=null;const vt=new nn(0,0,0,0);return{setMask:function(Ot){lt!==Ot&&!G&&(o.colorMask(Ot,Ot,Ot,Ot),lt=Ot)},setLocked:function(Ot){G=Ot},setClear:function(Ot,It,oe,Ze,_n){_n===!0&&(Ot*=Ze,It*=Ze,oe*=Ze),zt.set(Ot,It,oe,Ze),vt.equals(zt)===!1&&(o.clearColor(Ot,It,oe,Ze),vt.copy(zt))},reset:function(){G=!1,lt=null,vt.set(-1,0,0,0)}}}function r(){let G=!1,zt=!1,lt=null,vt=null,Ot=null;return{setReversed:function(It){if(zt!==It){const oe=e.get("EXT_clip_control");It?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),zt=It;const Ze=Ot;Ot=null,this.setClear(Ze)}},getReversed:function(){return zt},setTest:function(It){It?ut(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(It){lt!==It&&!G&&(o.depthMask(It),lt=It)},setFunc:function(It){if(zt&&(It=_C[It]),vt!==It){switch(It){case np:o.depthFunc(o.NEVER);break;case ip:o.depthFunc(o.ALWAYS);break;case ap:o.depthFunc(o.LESS);break;case so:o.depthFunc(o.LEQUAL);break;case sp:o.depthFunc(o.EQUAL);break;case rp:o.depthFunc(o.GEQUAL);break;case op:o.depthFunc(o.GREATER);break;case lp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=It}},setLocked:function(It){G=It},setClear:function(It){Ot!==It&&(zt&&(It=1-It),o.clearDepth(It),Ot=It)},reset:function(){G=!1,lt=null,vt=null,Ot=null,zt=!1}}}function l(){let G=!1,zt=null,lt=null,vt=null,Ot=null,It=null,oe=null,Ze=null,_n=null;return{setTest:function(Ae){G||(Ae?ut(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(Ae){zt!==Ae&&!G&&(o.stencilMask(Ae),zt=Ae)},setFunc:function(Ae,Ye,vn){(lt!==Ae||vt!==Ye||Ot!==vn)&&(o.stencilFunc(Ae,Ye,vn),lt=Ae,vt=Ye,Ot=vn)},setOp:function(Ae,Ye,vn){(It!==Ae||oe!==Ye||Ze!==vn)&&(o.stencilOp(Ae,Ye,vn),It=Ae,oe=Ye,Ze=vn)},setLocked:function(Ae){G=Ae},setClear:function(Ae){_n!==Ae&&(o.clearStencil(Ae),_n=Ae)},reset:function(){G=!1,zt=null,lt=null,vt=null,Ot=null,It=null,oe=null,Ze=null,_n=null}}}const f=new i,h=new r,d=new l,m=new WeakMap,g=new WeakMap;let _={},p={},y=new WeakMap,M=[],T=null,A=!1,S=null,x=null,P=null,z=null,D=null,Y=null,I=null,O=new he(0,0,0),V=0,U=!1,C=null,H=null,ct=null,ot=null,_t=null;const dt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,st=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=st>=1):Q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=st>=2);let xt=null,St={};const Gt=o.getParameter(o.SCISSOR_BOX),ne=o.getParameter(o.VIEWPORT),be=new nn().fromArray(Gt),w=new nn().fromArray(ne);function W(G,zt,lt,vt){const Ot=new Uint8Array(4),It=o.createTexture();o.bindTexture(G,It),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<lt;oe++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(zt+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return It}const mt={};mt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),mt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),mt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ut(o.DEPTH_TEST),h.setFunc(so),re(!1),Kt(_0),ut(o.CULL_FACE),F(ds);function ut(G){_[G]!==!0&&(o.enable(G),_[G]=!0)}function bt(G){_[G]!==!1&&(o.disable(G),_[G]=!1)}function Xt(G,zt){return p[G]!==zt?(o.bindFramebuffer(G,zt),p[G]=zt,G===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=zt),G===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function Dt(G,zt){let lt=M,vt=!1;if(G){lt=y.get(zt),lt===void 0&&(lt=[],y.set(zt,lt));const Ot=G.textures;if(lt.length!==Ot.length||lt[0]!==o.COLOR_ATTACHMENT0){for(let It=0,oe=Ot.length;It<oe;It++)lt[It]=o.COLOR_ATTACHMENT0+It;lt.length=Ot.length,vt=!0}}else lt[0]!==o.BACK&&(lt[0]=o.BACK,vt=!0);vt&&o.drawBuffers(lt)}function Rt(G){return T!==G?(o.useProgram(G),T=G,!0):!1}const Bt={[qs]:o.FUNC_ADD,[_E]:o.FUNC_SUBTRACT,[vE]:o.FUNC_REVERSE_SUBTRACT};Bt[yE]=o.MIN,Bt[xE]=o.MAX;const se={[SE]:o.ZERO,[ME]:o.ONE,[EE]:o.SRC_COLOR,[tp]:o.SRC_ALPHA,[wE]:o.SRC_ALPHA_SATURATE,[RE]:o.DST_COLOR,[bE]:o.DST_ALPHA,[TE]:o.ONE_MINUS_SRC_COLOR,[ep]:o.ONE_MINUS_SRC_ALPHA,[CE]:o.ONE_MINUS_DST_COLOR,[AE]:o.ONE_MINUS_DST_ALPHA,[DE]:o.CONSTANT_COLOR,[UE]:o.ONE_MINUS_CONSTANT_COLOR,[NE]:o.CONSTANT_ALPHA,[LE]:o.ONE_MINUS_CONSTANT_ALPHA};function F(G,zt,lt,vt,Ot,It,oe,Ze,_n,Ae){if(G===ds){A===!0&&(bt(o.BLEND),A=!1);return}if(A===!1&&(ut(o.BLEND),A=!0),G!==gE){if(G!==S||Ae!==U){if((x!==qs||D!==qs)&&(o.blendEquation(o.FUNC_ADD),x=qs,D=qs),Ae)switch(G){case io:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case v0:o.blendFunc(o.ONE,o.ONE);break;case y0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case x0:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case io:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case v0:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case y0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case x0:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}P=null,z=null,Y=null,I=null,O.set(0,0,0),V=0,S=G,U=Ae}return}Ot=Ot||zt,It=It||lt,oe=oe||vt,(zt!==x||Ot!==D)&&(o.blendEquationSeparate(Bt[zt],Bt[Ot]),x=zt,D=Ot),(lt!==P||vt!==z||It!==Y||oe!==I)&&(o.blendFuncSeparate(se[lt],se[vt],se[It],se[oe]),P=lt,z=vt,Y=It,I=oe),(Ze.equals(O)===!1||_n!==V)&&(o.blendColor(Ze.r,Ze.g,Ze.b,_n),O.copy(Ze),V=_n),S=G,U=!1}function fn(G,zt){G.side===ba?bt(o.CULL_FACE):ut(o.CULL_FACE);let lt=G.side===ti;zt&&(lt=!lt),re(lt),G.blending===io&&G.transparent===!1?F(ds):F(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),f.setMask(G.colorWrite);const vt=G.stencilWrite;d.setTest(vt),vt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Se(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ut(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(G){C!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),C=G)}function Kt(G){G!==dE?(ut(o.CULL_FACE),G!==H&&(G===_0?o.cullFace(o.BACK):G===pE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),H=G}function Ct(G){G!==ct&&(q&&o.lineWidth(G),ct=G)}function Se(G,zt,lt){G?(ut(o.POLYGON_OFFSET_FILL),(ot!==zt||_t!==lt)&&(o.polygonOffset(zt,lt),ot=zt,_t=lt)):bt(o.POLYGON_OFFSET_FILL)}function jt(G){G?ut(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function N(G){G===void 0&&(G=o.TEXTURE0+dt-1),xt!==G&&(o.activeTexture(G),xt=G)}function b(G,zt,lt){lt===void 0&&(xt===null?lt=o.TEXTURE0+dt-1:lt=xt);let vt=St[lt];vt===void 0&&(vt={type:void 0,texture:void 0},St[lt]=vt),(vt.type!==G||vt.texture!==zt)&&(xt!==lt&&(o.activeTexture(lt),xt=lt),o.bindTexture(G,zt||mt[G]),vt.type=G,vt.texture=zt)}function et(){const G=St[xt];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function gt(){try{o.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{o.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{o.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(){try{o.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{o.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{o.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{o.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{o.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Jt(){try{o.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(G){be.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),be.copy(G))}function Ht(G){w.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),w.copy(G))}function me(G,zt){let lt=g.get(zt);lt===void 0&&(lt=new WeakMap,g.set(zt,lt));let vt=lt.get(G);vt===void 0&&(vt=o.getUniformBlockIndex(zt,G.name),lt.set(G,vt))}function le(G,zt){const vt=g.get(zt).get(G);m.get(zt)!==vt&&(o.uniformBlockBinding(zt,vt,G.__bindingPointIndex),m.set(zt,vt))}function Ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},xt=null,St={},p={},y=new WeakMap,M=[],T=null,A=!1,S=null,x=null,P=null,z=null,D=null,Y=null,I=null,O=new he(0,0,0),V=0,U=!1,C=null,H=null,ct=null,ot=null,_t=null,be.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ut,disable:bt,bindFramebuffer:Xt,drawBuffers:Dt,useProgram:Rt,setBlending:F,setMaterial:fn,setFlipSided:re,setCullFace:Kt,setLineWidth:Ct,setPolygonOffset:Se,setScissorTest:jt,activeTexture:N,bindTexture:b,unbindTexture:et,compressedTexImage2D:gt,compressedTexImage3D:yt,texImage2D:Vt,texImage3D:Jt,updateUBOMapping:me,uniformBlockBinding:le,texStorage2D:ge,texStorage3D:Et,texSubImage2D:pt,texSubImage3D:qt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Pt,scissor:te,viewport:Ht,reset:Ie}}function yC(o,e,i,r,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new ae,_=new WeakMap;let p;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(N,b){return M?new OffscreenCanvas(N,b):xl("canvas")}function A(N,b,et){let gt=1;const yt=jt(N);if((yt.width>et||yt.height>et)&&(gt=et/Math.max(yt.width,yt.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const pt=Math.floor(gt*yt.width),qt=Math.floor(gt*yt.height);p===void 0&&(p=T(pt,qt));const Lt=b?T(pt,qt):p;return Lt.width=pt,Lt.height=qt,Lt.getContext("2d").drawImage(N,0,0,pt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+pt+"x"+qt+")."),Lt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),N;return N}function S(N){return N.generateMipmaps}function x(N){o.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function z(N,b,et,gt,yt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let pt=b;if(b===o.RED&&(et===o.FLOAT&&(pt=o.R32F),et===o.HALF_FLOAT&&(pt=o.R16F),et===o.UNSIGNED_BYTE&&(pt=o.R8)),b===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(pt=o.R8UI),et===o.UNSIGNED_SHORT&&(pt=o.R16UI),et===o.UNSIGNED_INT&&(pt=o.R32UI),et===o.BYTE&&(pt=o.R8I),et===o.SHORT&&(pt=o.R16I),et===o.INT&&(pt=o.R32I)),b===o.RG&&(et===o.FLOAT&&(pt=o.RG32F),et===o.HALF_FLOAT&&(pt=o.RG16F),et===o.UNSIGNED_BYTE&&(pt=o.RG8)),b===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(pt=o.RG8UI),et===o.UNSIGNED_SHORT&&(pt=o.RG16UI),et===o.UNSIGNED_INT&&(pt=o.RG32UI),et===o.BYTE&&(pt=o.RG8I),et===o.SHORT&&(pt=o.RG16I),et===o.INT&&(pt=o.RG32I)),b===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),et===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),et===o.UNSIGNED_INT&&(pt=o.RGB32UI),et===o.BYTE&&(pt=o.RGB8I),et===o.SHORT&&(pt=o.RGB16I),et===o.INT&&(pt=o.RGB32I)),b===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),et===o.UNSIGNED_INT&&(pt=o.RGBA32UI),et===o.BYTE&&(pt=o.RGBA8I),et===o.SHORT&&(pt=o.RGBA16I),et===o.INT&&(pt=o.RGBA32I)),b===o.RGB&&et===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),b===o.RGBA){const qt=yt?Uc:Ce.getTransfer(gt);et===o.FLOAT&&(pt=o.RGBA32F),et===o.HALF_FLOAT&&(pt=o.RGBA16F),et===o.UNSIGNED_BYTE&&(pt=qt===Fe?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function D(N,b){let et;return N?b===null||b===Ks||b===_l?et=o.DEPTH24_STENCIL8:b===Aa?et=o.DEPTH32F_STENCIL8:b===gl&&(et=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ks||b===_l?et=o.DEPTH_COMPONENT24:b===Aa?et=o.DEPTH_COMPONENT32F:b===gl&&(et=o.DEPTH_COMPONENT16),et}function Y(N,b){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==zi&&N.minFilter!==Qi?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function I(N){const b=N.target;b.removeEventListener("dispose",I),V(b),b.isVideoTexture&&_.delete(b)}function O(N){const b=N.target;b.removeEventListener("dispose",O),C(b)}function V(N){const b=r.get(N);if(b.__webglInit===void 0)return;const et=N.source,gt=y.get(et);if(gt){const yt=gt[b.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&U(N),Object.keys(gt).length===0&&y.delete(et)}r.remove(N)}function U(N){const b=r.get(N);o.deleteTexture(b.__webglTexture);const et=N.source,gt=y.get(et);delete gt[b.__cacheKey],h.memory.textures--}function C(N){const b=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(b.__webglFramebuffer[gt]))for(let yt=0;yt<b.__webglFramebuffer[gt].length;yt++)o.deleteFramebuffer(b.__webglFramebuffer[gt][yt]);else o.deleteFramebuffer(b.__webglFramebuffer[gt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[gt])}else{if(Array.isArray(b.__webglFramebuffer))for(let gt=0;gt<b.__webglFramebuffer.length;gt++)o.deleteFramebuffer(b.__webglFramebuffer[gt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let gt=0;gt<b.__webglColorRenderbuffer.length;gt++)b.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[gt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const et=N.textures;for(let gt=0,yt=et.length;gt<yt;gt++){const pt=r.get(et[gt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),r.remove(et[gt])}r.remove(N)}let H=0;function ct(){H=0}function ot(){const N=H;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),H+=1,N}function _t(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function dt(N,b){const et=r.get(N);if(N.isVideoTexture&&Ct(N),N.isRenderTargetTexture===!1&&N.version>0&&et.__version!==N.version){const gt=N.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(et,N,b);return}}i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+b)}function q(N,b){const et=r.get(N);if(N.version>0&&et.__version!==N.version){w(et,N,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+b)}function st(N,b){const et=r.get(N);if(N.version>0&&et.__version!==N.version){w(et,N,b);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+b)}function Q(N,b){const et=r.get(N);if(N.version>0&&et.__version!==N.version){W(et,N,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+b)}const xt={[Dc]:o.REPEAT,[Ws]:o.CLAMP_TO_EDGE,[fp]:o.MIRRORED_REPEAT},St={[zi]:o.NEAREST,[VE]:o.NEAREST_MIPMAP_NEAREST,[Wu]:o.NEAREST_MIPMAP_LINEAR,[Qi]:o.LINEAR,[yd]:o.LINEAR_MIPMAP_NEAREST,[Zs]:o.LINEAR_MIPMAP_LINEAR},Gt={[qE]:o.NEVER,[JE]:o.ALWAYS,[YE]:o.LESS,[ky]:o.LEQUAL,[WE]:o.EQUAL,[QE]:o.GEQUAL,[ZE]:o.GREATER,[KE]:o.NOTEQUAL};function ne(N,b){if(b.type===Aa&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Qi||b.magFilter===yd||b.magFilter===Wu||b.magFilter===Zs||b.minFilter===Qi||b.minFilter===yd||b.minFilter===Wu||b.minFilter===Zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,xt[b.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,xt[b.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,xt[b.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,St[b.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,St[b.minFilter]),b.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Gt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zi||b.minFilter!==Wu&&b.minFilter!==Zs||b.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function be(N,b){let et=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",I));const gt=b.source;let yt=y.get(gt);yt===void 0&&(yt={},y.set(gt,yt));const pt=_t(b);if(pt!==N.__cacheKey){yt[pt]===void 0&&(yt[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),yt[pt].usedTimes++;const qt=yt[N.__cacheKey];qt!==void 0&&(yt[N.__cacheKey].usedTimes--,qt.usedTimes===0&&U(b)),N.__cacheKey=pt,N.__webglTexture=yt[pt].texture}return et}function w(N,b,et){let gt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(gt=o.TEXTURE_3D);const yt=be(N,b),pt=b.source;i.bindTexture(gt,N.__webglTexture,o.TEXTURE0+et);const qt=r.get(pt);if(pt.version!==qt.__version||yt===!0){i.activeTexture(o.TEXTURE0+et);const Lt=Ce.getPrimaries(Ce.workingColorSpace),Pt=b.colorSpace===hs?null:Ce.getPrimaries(b.colorSpace),ge=b.colorSpace===hs||Lt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Et=A(b.image,!1,l.maxTextureSize);Et=Se(b,Et);const Vt=f.convert(b.format,b.colorSpace),Jt=f.convert(b.type);let te=z(b.internalFormat,Vt,Jt,b.colorSpace,b.isVideoTexture);ne(gt,b);let Ht;const me=b.mipmaps,le=b.isVideoTexture!==!0,Ie=qt.__version===void 0||yt===!0,G=pt.dataReady,zt=Y(b,Et);if(b.isDepthTexture)te=D(b.format===yl,b.type),Ie&&(le?i.texStorage2D(o.TEXTURE_2D,1,te,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,te,Et.width,Et.height,0,Vt,Jt,null));else if(b.isDataTexture)if(me.length>0){le&&Ie&&i.texStorage2D(o.TEXTURE_2D,zt,te,me[0].width,me[0].height);for(let lt=0,vt=me.length;lt<vt;lt++)Ht=me[lt],le?G&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Vt,Jt,Ht.data):i.texImage2D(o.TEXTURE_2D,lt,te,Ht.width,Ht.height,0,Vt,Jt,Ht.data);b.generateMipmaps=!1}else le?(Ie&&i.texStorage2D(o.TEXTURE_2D,zt,te,Et.width,Et.height),G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Et.width,Et.height,Vt,Jt,Et.data)):i.texImage2D(o.TEXTURE_2D,0,te,Et.width,Et.height,0,Vt,Jt,Et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){le&&Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,te,me[0].width,me[0].height,Et.depth);for(let lt=0,vt=me.length;lt<vt;lt++)if(Ht=me[lt],b.format!==Pi)if(Vt!==null)if(le){if(G)if(b.layerUpdates.size>0){const Ot=J0(Ht.width,Ht.height,b.format,b.type);for(const It of b.layerUpdates){const oe=Ht.data.subarray(It*Ot/Ht.data.BYTES_PER_ELEMENT,(It+1)*Ot/Ht.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,It,Ht.width,Ht.height,1,Vt,oe)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Ht.width,Ht.height,Et.depth,Vt,Ht.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,lt,te,Ht.width,Ht.height,Et.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?G&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Ht.width,Ht.height,Et.depth,Vt,Jt,Ht.data):i.texImage3D(o.TEXTURE_2D_ARRAY,lt,te,Ht.width,Ht.height,Et.depth,0,Vt,Jt,Ht.data)}else{le&&Ie&&i.texStorage2D(o.TEXTURE_2D,zt,te,me[0].width,me[0].height);for(let lt=0,vt=me.length;lt<vt;lt++)Ht=me[lt],b.format!==Pi?Vt!==null?le?G&&i.compressedTexSubImage2D(o.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Vt,Ht.data):i.compressedTexImage2D(o.TEXTURE_2D,lt,te,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?G&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Vt,Jt,Ht.data):i.texImage2D(o.TEXTURE_2D,lt,te,Ht.width,Ht.height,0,Vt,Jt,Ht.data)}else if(b.isDataArrayTexture)if(le){if(Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,te,Et.width,Et.height,Et.depth),G)if(b.layerUpdates.size>0){const lt=J0(Et.width,Et.height,b.format,b.type);for(const vt of b.layerUpdates){const Ot=Et.data.subarray(vt*lt/Et.data.BYTES_PER_ELEMENT,(vt+1)*lt/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Et.width,Et.height,1,Vt,Jt,Ot)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Vt,Jt,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,te,Et.width,Et.height,Et.depth,0,Vt,Jt,Et.data);else if(b.isData3DTexture)le?(Ie&&i.texStorage3D(o.TEXTURE_3D,zt,te,Et.width,Et.height,Et.depth),G&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Vt,Jt,Et.data)):i.texImage3D(o.TEXTURE_3D,0,te,Et.width,Et.height,Et.depth,0,Vt,Jt,Et.data);else if(b.isFramebufferTexture){if(Ie)if(le)i.texStorage2D(o.TEXTURE_2D,zt,te,Et.width,Et.height);else{let lt=Et.width,vt=Et.height;for(let Ot=0;Ot<zt;Ot++)i.texImage2D(o.TEXTURE_2D,Ot,te,lt,vt,0,Vt,Jt,null),lt>>=1,vt>>=1}}else if(me.length>0){if(le&&Ie){const lt=jt(me[0]);i.texStorage2D(o.TEXTURE_2D,zt,te,lt.width,lt.height)}for(let lt=0,vt=me.length;lt<vt;lt++)Ht=me[lt],le?G&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,Vt,Jt,Ht):i.texImage2D(o.TEXTURE_2D,lt,te,Vt,Jt,Ht);b.generateMipmaps=!1}else if(le){if(Ie){const lt=jt(Et);i.texStorage2D(o.TEXTURE_2D,zt,te,lt.width,lt.height)}G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,Jt,Et)}else i.texImage2D(o.TEXTURE_2D,0,te,Vt,Jt,Et);S(b)&&x(gt),qt.__version=pt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function W(N,b,et){if(b.image.length!==6)return;const gt=be(N,b),yt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+et);const pt=r.get(yt);if(yt.version!==pt.__version||gt===!0){i.activeTexture(o.TEXTURE0+et);const qt=Ce.getPrimaries(Ce.workingColorSpace),Lt=b.colorSpace===hs?null:Ce.getPrimaries(b.colorSpace),Pt=b.colorSpace===hs||qt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const ge=b.isCompressedTexture||b.image[0].isCompressedTexture,Et=b.image[0]&&b.image[0].isDataTexture,Vt=[];for(let vt=0;vt<6;vt++)!ge&&!Et?Vt[vt]=A(b.image[vt],!0,l.maxCubemapSize):Vt[vt]=Et?b.image[vt].image:b.image[vt],Vt[vt]=Se(b,Vt[vt]);const Jt=Vt[0],te=f.convert(b.format,b.colorSpace),Ht=f.convert(b.type),me=z(b.internalFormat,te,Ht,b.colorSpace),le=b.isVideoTexture!==!0,Ie=pt.__version===void 0||gt===!0,G=yt.dataReady;let zt=Y(b,Jt);ne(o.TEXTURE_CUBE_MAP,b);let lt;if(ge){le&&Ie&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,me,Jt.width,Jt.height);for(let vt=0;vt<6;vt++){lt=Vt[vt].mipmaps;for(let Ot=0;Ot<lt.length;Ot++){const It=lt[Ot];b.format!==Pi?te!==null?le?G&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,It.width,It.height,te,It.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,me,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,It.width,It.height,te,Ht,It.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,me,It.width,It.height,0,te,Ht,It.data)}}}else{if(lt=b.mipmaps,le&&Ie){lt.length>0&&zt++;const vt=jt(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,me,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Et){le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Vt[vt].width,Vt[vt].height,te,Ht,Vt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,me,Vt[vt].width,Vt[vt].height,0,te,Ht,Vt[vt].data);for(let Ot=0;Ot<lt.length;Ot++){const oe=lt[Ot].image[vt].image;le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,oe.width,oe.height,te,Ht,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,me,oe.width,oe.height,0,te,Ht,oe.data)}}else{le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,te,Ht,Vt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,me,te,Ht,Vt[vt]);for(let Ot=0;Ot<lt.length;Ot++){const It=lt[Ot];le?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,te,Ht,It.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,me,te,Ht,It.image[vt])}}}S(b)&&x(o.TEXTURE_CUBE_MAP),pt.__version=yt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function mt(N,b,et,gt,yt,pt){const qt=f.convert(et.format,et.colorSpace),Lt=f.convert(et.type),Pt=z(et.internalFormat,qt,Lt,et.colorSpace),ge=r.get(b),Et=r.get(et);if(Et.__renderTarget=b,!ge.__hasExternalTextures){const Vt=Math.max(1,b.width>>pt),Jt=Math.max(1,b.height>>pt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?i.texImage3D(yt,pt,Pt,Vt,Jt,b.depth,0,qt,Lt,null):i.texImage2D(yt,pt,Pt,Vt,Jt,0,qt,Lt,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Kt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,yt,Et.__webglTexture,0,re(b)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,yt,Et.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ut(N,b,et){if(o.bindRenderbuffer(o.RENDERBUFFER,N),b.depthBuffer){const gt=b.depthTexture,yt=gt&&gt.isDepthTexture?gt.type:null,pt=D(b.stencilBuffer,yt),qt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=re(b);Kt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,pt,b.width,b.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,pt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,pt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,N)}else{const gt=b.textures;for(let yt=0;yt<gt.length;yt++){const pt=gt[yt],qt=f.convert(pt.format,pt.colorSpace),Lt=f.convert(pt.type),Pt=z(pt.internalFormat,qt,Lt,pt.colorSpace),ge=re(b);et&&Kt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ge,Pt,b.width,b.height):Kt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ge,Pt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=r.get(b.depthTexture);gt.__renderTarget=b,(!gt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),dt(b.depthTexture,0);const yt=gt.__webglTexture,pt=re(b);if(b.depthTexture.format===vl)Kt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(b.depthTexture.format===yl)Kt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Xt(N){const b=r.get(N),et=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const gt=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),gt){const yt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,gt.removeEventListener("dispose",yt)};gt.addEventListener("dispose",yt),b.__depthDisposeCallback=yt}b.__boundDepthTexture=gt}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");bt(b.__webglFramebuffer,N)}else if(et){b.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[gt]),b.__webglDepthbuffer[gt]===void 0)b.__webglDepthbuffer[gt]=o.createRenderbuffer(),ut(b.__webglDepthbuffer[gt],N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,pt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),ut(b.__webglDepthbuffer,N,!1);else{const gt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,yt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dt(N,b,et){const gt=r.get(N);b!==void 0&&mt(gt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&Xt(N)}function Rt(N){const b=N.texture,et=r.get(N),gt=r.get(b);N.addEventListener("dispose",O);const yt=N.textures,pt=N.isWebGLCubeRenderTarget===!0,qt=yt.length>1;if(qt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=b.version,h.memory.textures++),pt){et.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0){et.__webglFramebuffer[Lt]=[];for(let Pt=0;Pt<b.mipmaps.length;Pt++)et.__webglFramebuffer[Lt][Pt]=o.createFramebuffer()}else et.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){et.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)et.__webglFramebuffer[Lt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Lt=0,Pt=yt.length;Lt<Pt;Lt++){const ge=r.get(yt[Lt]);ge.__webglTexture===void 0&&(ge.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&Kt(N)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Lt=0;Lt<yt.length;Lt++){const Pt=yt[Lt];et.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[Lt]);const ge=f.convert(Pt.format,Pt.colorSpace),Et=f.convert(Pt.type),Vt=z(Pt.internalFormat,ge,Et,Pt.colorSpace,N.isXRRenderTarget===!0),Jt=re(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Vt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,et.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),ut(et.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),ne(o.TEXTURE_CUBE_MAP,b);for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)mt(et.__webglFramebuffer[Lt][Pt],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Pt);else mt(et.__webglFramebuffer[Lt],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);S(b)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Lt=0,Pt=yt.length;Lt<Pt;Lt++){const ge=yt[Lt],Et=r.get(ge);i.bindTexture(o.TEXTURE_2D,Et.__webglTexture),ne(o.TEXTURE_2D,ge),mt(et.__webglFramebuffer,N,ge,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),S(ge)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Lt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,gt.__webglTexture),ne(Lt,b),b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)mt(et.__webglFramebuffer[Pt],N,b,o.COLOR_ATTACHMENT0,Lt,Pt);else mt(et.__webglFramebuffer,N,b,o.COLOR_ATTACHMENT0,Lt,0);S(b)&&x(Lt),i.unbindTexture()}N.depthBuffer&&Xt(N)}function Bt(N){const b=N.textures;for(let et=0,gt=b.length;et<gt;et++){const yt=b[et];if(S(yt)){const pt=P(N),qt=r.get(yt).__webglTexture;i.bindTexture(pt,qt),x(pt),i.unbindTexture()}}}const se=[],F=[];function fn(N){if(N.samples>0){if(Kt(N)===!1){const b=N.textures,et=N.width,gt=N.height;let yt=o.COLOR_BUFFER_BIT;const pt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=r.get(N),Lt=b.length>1;if(Lt)for(let Pt=0;Pt<b.length;Pt++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Pt=0;Pt<b.length;Pt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Pt]);const ge=r.get(b[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ge,0)}o.blitFramebuffer(0,0,et,gt,0,0,et,gt,yt,o.NEAREST),m===!0&&(se.length=0,F.length=0,se.push(o.COLOR_ATTACHMENT0+Pt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(se.push(pt),F.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,F)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let Pt=0;Pt<b.length;Pt++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Pt]);const ge=r.get(b[Pt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,ge,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&m){const b=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function re(N){return Math.min(l.maxSamples,N.samples)}function Kt(N){const b=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(N){const b=h.render.frame;_.get(N)!==b&&(_.set(N,b),N.update())}function Se(N,b){const et=N.colorSpace,gt=N.format,yt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||et!==lo&&et!==hs&&(Ce.getTransfer(et)===Fe?(gt!==Pi||yt!==Da)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),b}function jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(g.width=N.naturalWidth||N.width,g.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(g.width=N.displayWidth,g.height=N.displayHeight):(g.width=N.width,g.height=N.height),g}this.allocateTextureUnit=ot,this.resetTextureUnits=ct,this.setTexture2D=dt,this.setTexture2DArray=q,this.setTexture3D=st,this.setTextureCube=Q,this.rebindTextures=Dt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Kt}function xC(o,e){function i(r,l=hs){let f;const h=Ce.getTransfer(l);if(r===Da)return o.UNSIGNED_BYTE;if(r===jp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===qp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===zy)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Oy)return o.BYTE;if(r===Py)return o.SHORT;if(r===gl)return o.UNSIGNED_SHORT;if(r===kp)return o.INT;if(r===Ks)return o.UNSIGNED_INT;if(r===Aa)return o.FLOAT;if(r===Sl)return o.HALF_FLOAT;if(r===Iy)return o.ALPHA;if(r===By)return o.RGB;if(r===Pi)return o.RGBA;if(r===Fy)return o.LUMINANCE;if(r===Hy)return o.LUMINANCE_ALPHA;if(r===vl)return o.DEPTH_COMPONENT;if(r===yl)return o.DEPTH_STENCIL;if(r===Gy)return o.RED;if(r===Yp)return o.RED_INTEGER;if(r===Vy)return o.RG;if(r===Wp)return o.RG_INTEGER;if(r===Zp)return o.RGBA_INTEGER;if(r===Sc||r===Mc||r===Ec||r===Tc)if(h===Fe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Sc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ec)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Tc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Sc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ec)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Tc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===hp||r===dp||r===pp||r===mp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===hp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===gp||r===_p||r===vp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===gp||r===_p)return h===Fe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===vp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===yp||r===xp||r===Sp||r===Mp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp||r===Up||r===Np)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===yp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Sp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Mp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ep)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Tp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===bp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ap)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Cp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===wp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Dp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Up)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Np)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===bc||r===Lp||r===Op)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===bc)return h===Fe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Op)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xy||r===Pp||r===zp||r===Ip)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===bc)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Pp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ip)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_l?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const SC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MC=`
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

}`;class EC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new Hn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ms({vertexShader:SC,fragmentShader:MC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new $n(new Bc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TC extends $s{constructor(e,i){super();const r=this;let l=null,f=1,h=null,d="local-floor",m=1,g=null,_=null,p=null,y=null,M=null,T=null;const A=new EC,S=i.getContextAttributes();let x=null,P=null;const z=[],D=[],Y=new ae;let I=null;const O=new Mi;O.viewport=new nn;const V=new Mi;V.viewport=new nn;const U=[O,V],C=new kT;let H=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let W=z[w];return W===void 0&&(W=new Hd,z[w]=W),W.getTargetRaySpace()},this.getControllerGrip=function(w){let W=z[w];return W===void 0&&(W=new Hd,z[w]=W),W.getGripSpace()},this.getHand=function(w){let W=z[w];return W===void 0&&(W=new Hd,z[w]=W),W.getHandSpace()};function ot(w){const W=D.indexOf(w.inputSource);if(W===-1)return;const mt=z[W];mt!==void 0&&(mt.update(w.inputSource,w.frame,g||h),mt.dispatchEvent({type:w.type,data:w.inputSource}))}function _t(){l.removeEventListener("select",ot),l.removeEventListener("selectstart",ot),l.removeEventListener("selectend",ot),l.removeEventListener("squeeze",ot),l.removeEventListener("squeezestart",ot),l.removeEventListener("squeezeend",ot),l.removeEventListener("end",_t),l.removeEventListener("inputsourceschange",dt);for(let w=0;w<z.length;w++){const W=D[w];W!==null&&(D[w]=null,z[w].disconnect(W))}H=null,ct=null,A.reset(),e.setRenderTarget(x),M=null,y=null,p=null,l=null,P=null,be.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(Y.width,Y.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(w){g=w},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return p},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(w){if(l=w,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",ot),l.addEventListener("selectstart",ot),l.addEventListener("selectend",ot),l.addEventListener("squeeze",ot),l.addEventListener("squeezestart",ot),l.addEventListener("squeezeend",ot),l.addEventListener("end",_t),l.addEventListener("inputsourceschange",dt),S.xrCompatible!==!0&&await i.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(Y),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,ut=null,bt=null;S.depth&&(bt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,mt=S.stencil?yl:vl,ut=S.stencil?_l:Ks);const Xt={colorFormat:i.RGBA8,depthFormat:bt,scaleFactor:f};p=new XRWebGLBinding(l,i),y=p.createProjectionLayer(Xt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),P=new Qs(y.textureWidth,y.textureHeight,{format:Pi,type:Da,depthTexture:new ex(y.textureWidth,y.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const mt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,mt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new Qs(M.framebufferWidth,M.framebufferHeight,{format:Pi,type:Da,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(m),g=null,h=await l.requestReferenceSpace(d),be.setContext(l),be.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function dt(w){for(let W=0;W<w.removed.length;W++){const mt=w.removed[W],ut=D.indexOf(mt);ut>=0&&(D[ut]=null,z[ut].disconnect(mt))}for(let W=0;W<w.added.length;W++){const mt=w.added[W];let ut=D.indexOf(mt);if(ut===-1){for(let Xt=0;Xt<z.length;Xt++)if(Xt>=D.length){D.push(mt),ut=Xt;break}else if(D[Xt]===null){D[Xt]=mt,ut=Xt;break}if(ut===-1)break}const bt=z[ut];bt&&bt.connect(mt)}}const q=new $,st=new $;function Q(w,W,mt){q.setFromMatrixPosition(W.matrixWorld),st.setFromMatrixPosition(mt.matrixWorld);const ut=q.distanceTo(st),bt=W.projectionMatrix.elements,Xt=mt.projectionMatrix.elements,Dt=bt[14]/(bt[10]-1),Rt=bt[14]/(bt[10]+1),Bt=(bt[9]+1)/bt[5],se=(bt[9]-1)/bt[5],F=(bt[8]-1)/bt[0],fn=(Xt[8]+1)/Xt[0],re=Dt*F,Kt=Dt*fn,Ct=ut/(-F+fn),Se=Ct*-F;if(W.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Se),w.translateZ(Ct),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),bt[10]===-1)w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const jt=Dt+Ct,N=Rt+Ct,b=re-Se,et=Kt+(ut-Se),gt=Bt*Rt/N*jt,yt=se*Rt/N*jt;w.projectionMatrix.makePerspective(b,et,gt,yt,jt,N),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function xt(w,W){W===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(W.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(l===null)return;let W=w.near,mt=w.far;A.texture!==null&&(A.depthNear>0&&(W=A.depthNear),A.depthFar>0&&(mt=A.depthFar)),C.near=V.near=O.near=W,C.far=V.far=O.far=mt,(H!==C.near||ct!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,ct=C.far),O.layers.mask=w.layers.mask|2,V.layers.mask=w.layers.mask|4,C.layers.mask=O.layers.mask|V.layers.mask;const ut=w.parent,bt=C.cameras;xt(C,ut);for(let Xt=0;Xt<bt.length;Xt++)xt(bt[Xt],ut);bt.length===2?Q(C,O,V):C.projectionMatrix.copy(O.projectionMatrix),St(w,C,ut)};function St(w,W,mt){mt===null?w.matrix.copy(W.matrixWorld):(w.matrix.copy(mt.matrixWorld),w.matrix.invert(),w.matrix.multiply(W.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Bp*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(y===null&&M===null))return m},this.setFoveation=function(w){m=w,y!==null&&(y.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(C)};let Gt=null;function ne(w,W){if(_=W.getViewerPose(g||h),T=W,_!==null){const mt=_.views;M!==null&&(e.setRenderTargetFramebuffer(P,M.framebuffer),e.setRenderTarget(P));let ut=!1;mt.length!==C.cameras.length&&(C.cameras.length=0,ut=!0);for(let Dt=0;Dt<mt.length;Dt++){const Rt=mt[Dt];let Bt=null;if(M!==null)Bt=M.getViewport(Rt);else{const F=p.getViewSubImage(y,Rt);Bt=F.viewport,Dt===0&&(e.setRenderTargetTextures(P,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(P))}let se=U[Dt];se===void 0&&(se=new Mi,se.layers.enable(Dt),se.viewport=new nn,U[Dt]=se),se.matrix.fromArray(Rt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Rt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Dt===0&&(C.matrix.copy(se.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ut===!0&&C.cameras.push(se)}const bt=l.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&p){const Dt=p.getDepthInformation(mt[0]);Dt&&Dt.isValid&&Dt.texture&&A.init(e,Dt,l.renderState)}}for(let mt=0;mt<z.length;mt++){const ut=D[mt],bt=z[mt];ut!==null&&bt!==void 0&&bt.update(ut,W,g||h)}Gt&&Gt(w,W),W.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:W}),T=null}const be=new ox;be.setAnimationLoop(ne),this.setAnimationLoop=function(w){Gt=w},this.dispose=function(){}}}const ks=new Ii,bC=new Je;function AC(o,e){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function r(S,x){x.color.getRGB(S.fogColor.value,Jy(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function l(S,x,P,z,D){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(S,x):x.isMeshToonMaterial?(f(S,x),p(S,x)):x.isMeshPhongMaterial?(f(S,x),_(S,x)):x.isMeshStandardMaterial?(f(S,x),y(S,x),x.isMeshPhysicalMaterial&&M(S,x,D)):x.isMeshMatcapMaterial?(f(S,x),T(S,x)):x.isMeshDepthMaterial?f(S,x):x.isMeshDistanceMaterial?(f(S,x),A(S,x)):x.isMeshNormalMaterial?f(S,x):x.isLineBasicMaterial?(h(S,x),x.isLineDashedMaterial&&d(S,x)):x.isPointsMaterial?m(S,x,P,z):x.isSpriteMaterial?g(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===ti&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===ti&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const P=e.get(x),z=P.envMap,D=P.envMapRotation;z&&(S.envMap.value=z,ks.copy(D),ks.x*=-1,ks.y*=-1,ks.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),S.envMapRotation.value.setFromMatrix4(bC.makeRotationFromEuler(ks)),S.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function h(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function d(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function m(S,x,P,z){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*P,S.scale.value=z*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function g(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function _(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function p(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function y(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function M(S,x,P){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ti&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,x){x.matcap&&(S.matcap.value=x.matcap)}function A(S,x){const P=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function RC(o,e,i,r){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(P,z){const D=z.program;r.uniformBlockBinding(P,D)}function g(P,z){let D=l[P.id];D===void 0&&(T(P),D=_(P),l[P.id]=D,P.addEventListener("dispose",S));const Y=z.program;r.updateUBOMapping(P,Y);const I=e.render.frame;f[P.id]!==I&&(y(P),f[P.id]=I)}function _(P){const z=p();P.__bindingPointIndex=z;const D=o.createBuffer(),Y=P.__size,I=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,Y,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,z,D),D}function p(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(P){const z=l[P.id],D=P.uniforms,Y=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let I=0,O=D.length;I<O;I++){const V=Array.isArray(D[I])?D[I]:[D[I]];for(let U=0,C=V.length;U<C;U++){const H=V[U];if(M(H,I,U,Y)===!0){const ct=H.__offset,ot=Array.isArray(H.value)?H.value:[H.value];let _t=0;for(let dt=0;dt<ot.length;dt++){const q=ot[dt],st=A(q);typeof q=="number"||typeof q=="boolean"?(H.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,ct+_t,H.__data)):q.isMatrix3?(H.__data[0]=q.elements[0],H.__data[1]=q.elements[1],H.__data[2]=q.elements[2],H.__data[3]=0,H.__data[4]=q.elements[3],H.__data[5]=q.elements[4],H.__data[6]=q.elements[5],H.__data[7]=0,H.__data[8]=q.elements[6],H.__data[9]=q.elements[7],H.__data[10]=q.elements[8],H.__data[11]=0):(q.toArray(H.__data,_t),_t+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ct,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(P,z,D,Y){const I=P.value,O=z+"_"+D;if(Y[O]===void 0)return typeof I=="number"||typeof I=="boolean"?Y[O]=I:Y[O]=I.clone(),!0;{const V=Y[O];if(typeof I=="number"||typeof I=="boolean"){if(V!==I)return Y[O]=I,!0}else if(V.equals(I)===!1)return V.copy(I),!0}return!1}function T(P){const z=P.uniforms;let D=0;const Y=16;for(let O=0,V=z.length;O<V;O++){const U=Array.isArray(z[O])?z[O]:[z[O]];for(let C=0,H=U.length;C<H;C++){const ct=U[C],ot=Array.isArray(ct.value)?ct.value:[ct.value];for(let _t=0,dt=ot.length;_t<dt;_t++){const q=ot[_t],st=A(q),Q=D%Y,xt=Q%st.boundary,St=Q+xt;D+=xt,St!==0&&Y-St<st.storage&&(D+=Y-St),ct.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=D,D+=st.storage}}}const I=D%Y;return I>0&&(D+=Y-I),P.__size=D,P.__cache={},this}function A(P){const z={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(z.boundary=4,z.storage=4):P.isVector2?(z.boundary=8,z.storage=8):P.isVector3||P.isColor?(z.boundary=16,z.storage=12):P.isVector4?(z.boundary=16,z.storage=16):P.isMatrix3?(z.boundary=48,z.storage=48):P.isMatrix4?(z.boundary=64,z.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),z}function S(P){const z=P.target;z.removeEventListener("dispose",S);const D=h.indexOf(z.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[z.id]),delete l[z.id],delete f[z.id]}function x(){for(const P in l)o.deleteBuffer(l[P]);h=[],l={},f={}}return{bind:m,update:g,dispose:x}}class CC{constructor(e={}){const{canvas:i=eT(),context:r=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),A=new Int32Array(4);let S=null,x=null;const P=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let Y=!1;this._outputColorSpace=Tn;let I=0,O=0,V=null,U=-1,C=null;const H=new nn,ct=new nn;let ot=null;const _t=new he(0);let dt=0,q=i.width,st=i.height,Q=1,xt=null,St=null;const Gt=new nn(0,0,q,st),ne=new nn(0,0,q,st);let be=!1;const w=new Jp;let W=!1,mt=!1;const ut=new Je,bt=new Je,Xt=new $,Dt=new nn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function se(){return V===null?Q:1}let F=r;function fn(R,Z){return i.getContext(R,Z)}try{const R={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Vp}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ot,!1),i.addEventListener("webglcontextcreationerror",It,!1),F===null){const Z="webgl2";if(F=fn(Z,R),F===null)throw fn(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,Kt,Ct,Se,jt,N,b,et,gt,yt,pt,qt,Lt,Pt,ge,Et,Vt,Jt,te,Ht,me,le,Ie,G;function zt(){re=new B1(F),re.init(),le=new xC(F,re),Kt=new U1(F,re,e,le),Ct=new vC(F,re),Kt.reverseDepthBuffer&&y&&Ct.buffers.depth.setReversed(!0),Se=new G1(F),jt=new sC,N=new yC(F,re,Ct,jt,Kt,le,Se),b=new L1(D),et=new I1(D),gt=new YT(F),Ie=new w1(F,gt),yt=new F1(F,gt,Se,Ie),pt=new X1(F,yt,gt,Se),te=new V1(F,Kt,N),Et=new N1(jt),qt=new aC(D,b,et,re,Kt,Ie,Et),Lt=new AC(D,jt),Pt=new oC,ge=new dC(re),Jt=new C1(D,b,et,Ct,pt,M,m),Vt=new gC(D,pt,Kt),G=new RC(F,Se,Kt,Ct),Ht=new D1(F,re,Se),me=new H1(F,re,Se),Se.programs=qt.programs,D.capabilities=Kt,D.extensions=re,D.properties=jt,D.renderLists=Pt,D.shadowMap=Vt,D.state=Ct,D.info=Se}zt();const lt=new TC(D,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(q,st,!1))},this.getSize=function(R){return R.set(q,st)},this.setSize=function(R,Z,at=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,st=Z,i.width=Math.floor(R*Q),i.height=Math.floor(Z*Q),at===!0&&(i.style.width=R+"px",i.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(q*Q,st*Q).floor()},this.setDrawingBufferSize=function(R,Z,at){q=R,st=Z,Q=at,i.width=Math.floor(R*at),i.height=Math.floor(Z*at),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(Gt)},this.setViewport=function(R,Z,at,rt){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,Z,at,rt),Ct.viewport(H.copy(Gt).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,Z,at,rt){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,Z,at,rt),Ct.scissor(ct.copy(ne).multiplyScalar(Q).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(R){Ct.setScissorTest(be=R)},this.setOpaqueSort=function(R){xt=R},this.setTransparentSort=function(R){St=R},this.getClearColor=function(R){return R.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,at=!0){let rt=0;if(R){let K=!1;if(V!==null){const Mt=V.texture.format;K=Mt===Zp||Mt===Wp||Mt===Yp}if(K){const Mt=V.texture.type,At=Mt===Da||Mt===Ks||Mt===gl||Mt===_l||Mt===jp||Mt===qp,Tt=Jt.getClearColor(),Ut=Jt.getClearAlpha(),Qt=Tt.r,ee=Tt.g,Zt=Tt.b;At?(T[0]=Qt,T[1]=ee,T[2]=Zt,T[3]=Ut,F.clearBufferuiv(F.COLOR,0,T)):(A[0]=Qt,A[1]=ee,A[2]=Zt,A[3]=Ut,F.clearBufferiv(F.COLOR,0,A))}else rt|=F.COLOR_BUFFER_BIT}Z&&(rt|=F.DEPTH_BUFFER_BIT),at&&(rt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ot,!1),i.removeEventListener("webglcontextcreationerror",It,!1),Jt.dispose(),Pt.dispose(),ge.dispose(),jt.dispose(),b.dispose(),et.dispose(),pt.dispose(),Ie.dispose(),G.dispose(),qt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Pn),lt.removeEventListener("sessionend",bl),ta.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Y=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),Y=!1;const R=Se.autoReset,Z=Vt.enabled,at=Vt.autoUpdate,rt=Vt.needsUpdate,K=Vt.type;zt(),Se.autoReset=R,Vt.enabled=Z,Vt.autoUpdate=at,Vt.needsUpdate=rt,Vt.type=K}function It(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const Z=R.target;Z.removeEventListener("dispose",oe),Ze(Z)}function Ze(R){_n(R),jt.remove(R)}function _n(R){const Z=jt.get(R).programs;Z!==void 0&&(Z.forEach(function(at){qt.releaseProgram(at)}),R.isShaderMaterial&&qt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,at,rt,K,Mt){Z===null&&(Z=Rt);const At=K.isMesh&&K.matrixWorld.determinant()<0,Tt=Hc(R,Z,at,rt,K);Ct.setMaterial(rt,At);let Ut=at.index,Qt=1;if(rt.wireframe===!0){if(Ut=yt.getWireframeAttribute(at),Ut===void 0)return;Qt=2}const ee=at.drawRange,Zt=at.attributes.position;let Re=ee.start*Qt,De=(ee.start+ee.count)*Qt;Mt!==null&&(Re=Math.max(Re,Mt.start*Qt),De=Math.min(De,(Mt.start+Mt.count)*Qt)),Ut!==null?(Re=Math.max(Re,0),De=Math.min(De,Ut.count)):Zt!=null&&(Re=Math.max(Re,0),De=Math.min(De,Zt.count));const ke=De-Re;if(ke<0||ke===1/0)return;Ie.setup(K,rt,Tt,at,Ut);let Ge,_e=Ht;if(Ut!==null&&(Ge=gt.get(Ut),_e=me,_e.setIndex(Ge)),K.isMesh)rt.wireframe===!0?(Ct.setLineWidth(rt.wireframeLinewidth*se()),_e.setMode(F.LINES)):_e.setMode(F.TRIANGLES);else if(K.isLine){let Yt=rt.linewidth;Yt===void 0&&(Yt=1),Ct.setLineWidth(Yt*se()),K.isLineSegments?_e.setMode(F.LINES):K.isLineLoop?_e.setMode(F.LINE_LOOP):_e.setMode(F.LINE_STRIP)}else K.isPoints?_e.setMode(F.POINTS):K.isSprite&&_e.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Rc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))_e.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Yt=K._multiDrawStarts,Ke=K._multiDrawCounts,Me=K._multiDrawCount,yn=Ut?gt.get(Ut).bytesPerElement:1,We=jt.get(rt).currentProgram.getUniforms();for(let zn=0;zn<Me;zn++)We.setValue(F,"_gl_DrawID",zn),_e.render(Yt[zn]/yn,Ke[zn])}else if(K.isInstancedMesh)_e.renderInstances(Re,ke,K.count);else if(at.isInstancedBufferGeometry){const Yt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Ke=Math.min(at.instanceCount,Yt);_e.renderInstances(Re,ke,Ke)}else _e.render(Re,ke)};function Ae(R,Z,at){R.transparent===!0&&R.side===ba&&R.forceSinglePass===!1?(R.side=ti,R.needsUpdate=!0,na(R,Z,at),R.side=wa,R.needsUpdate=!0,na(R,Z,at),R.side=ba):na(R,Z,at)}this.compile=function(R,Z,at=null){at===null&&(at=R),x=ge.get(at),x.init(Z),z.push(x),at.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),R!==at&&R.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights();const rt=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Mt=K.material;if(Mt)if(Array.isArray(Mt))for(let At=0;At<Mt.length;At++){const Tt=Mt[At];Ae(Tt,at,K),rt.add(Tt)}else Ae(Mt,at,K),rt.add(Mt)}),x=z.pop(),rt},this.compileAsync=function(R,Z,at=null){const rt=this.compile(R,Z,at);return new Promise(K=>{function Mt(){if(rt.forEach(function(At){jt.get(At).currentProgram.isReady()&&rt.delete(At)}),rt.size===0){K(R);return}setTimeout(Mt,10)}re.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ye=null;function vn(R){Ye&&Ye(R)}function Pn(){ta.stop()}function bl(){ta.start()}const ta=new ox;ta.setAnimationLoop(vn),typeof self<"u"&&ta.setContext(self),this.setAnimationLoop=function(R){Ye=R,lt.setAnimationLoop(R),R===null?ta.stop():ta.start()},lt.addEventListener("sessionstart",Pn),lt.addEventListener("sessionend",bl),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(Z),Z=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,Z,V),x=ge.get(R,z.length),x.init(Z),z.push(x),bt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),w.setFromProjectionMatrix(bt),mt=this.localClippingEnabled,W=Et.init(this.clippingPlanes,mt),S=Pt.get(R,P.length),S.init(),P.push(S),lt.enabled===!0&&lt.isPresenting===!0){const Mt=D.xr.getDepthSensingMesh();Mt!==null&&po(Mt,Z,-1/0,D.sortObjects)}po(R,Z,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(xt,St),Bt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Bt&&Jt.addToRenderList(S,R),this.info.render.frame++,W===!0&&Et.beginShadows();const at=x.state.shadowsArray;Vt.render(at,R,Z),W===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=S.opaque,K=S.transmissive;if(x.setupLights(),Z.isArrayCamera){const Mt=Z.cameras;if(K.length>0)for(let At=0,Tt=Mt.length;At<Tt;At++){const Ut=Mt[At];_s(rt,K,R,Ut)}Bt&&Jt.render(R);for(let At=0,Tt=Mt.length;At<Tt;At++){const Ut=Mt[At];gs(S,R,Ut,Ut.viewport)}}else K.length>0&&_s(rt,K,R,Z),Bt&&Jt.render(R),gs(S,R,Z);V!==null&&O===0&&(N.updateMultisampleRenderTarget(V),N.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(D,R,Z),Ie.resetDefaultState(),U=-1,C=null,z.pop(),z.length>0?(x=z[z.length-1],W===!0&&Et.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function po(R,Z,at,rt){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||w.intersectsSprite(R)){rt&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(bt);const At=pt.update(R),Tt=R.material;Tt.visible&&S.push(R,At,Tt,at,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||w.intersectsObject(R))){const At=pt.update(R),Tt=R.material;if(rt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Dt.copy(At.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(bt)),Array.isArray(Tt)){const Ut=At.groups;for(let Qt=0,ee=Ut.length;Qt<ee;Qt++){const Zt=Ut[Qt],Re=Tt[Zt.materialIndex];Re&&Re.visible&&S.push(R,At,Re,at,Dt.z,Zt)}}else Tt.visible&&S.push(R,At,Tt,at,Dt.z,null)}}const Mt=R.children;for(let At=0,Tt=Mt.length;At<Tt;At++)po(Mt[At],Z,at,rt)}function gs(R,Z,at,rt){const K=R.opaque,Mt=R.transmissive,At=R.transparent;x.setupLightsView(at),W===!0&&Et.setGlobalState(D.clippingPlanes,at),rt&&Ct.viewport(H.copy(rt)),K.length>0&&ea(K,Z,at),Mt.length>0&&ea(Mt,Z,at),At.length>0&&ea(At,Z,at),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function _s(R,Z,at,rt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[rt.id]===void 0&&(x.state.transmissionRenderTarget[rt.id]=new Qs(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Sl:Da,minFilter:Zs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const Mt=x.state.transmissionRenderTarget[rt.id],At=rt.viewport||H;Mt.setSize(At.z*D.transmissionResolutionScale,At.w*D.transmissionResolutionScale);const Tt=D.getRenderTarget();D.setRenderTarget(Mt),D.getClearColor(_t),dt=D.getClearAlpha(),dt<1&&D.setClearColor(16777215,.5),D.clear(),Bt&&Jt.render(at);const Ut=D.toneMapping;D.toneMapping=ps;const Qt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),x.setupLightsView(rt),W===!0&&Et.setGlobalState(D.clippingPlanes,rt),ea(R,at,rt),N.updateMultisampleRenderTarget(Mt),N.updateRenderTargetMipmap(Mt),re.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Zt=0,Re=Z.length;Zt<Re;Zt++){const De=Z[Zt],ke=De.object,Ge=De.geometry,_e=De.material,Yt=De.group;if(_e.side===ba&&ke.layers.test(rt.layers)){const Ke=_e.side;_e.side=ti,_e.needsUpdate=!0,Bi(ke,at,rt,Ge,_e,Yt),_e.side=Ke,_e.needsUpdate=!0,ee=!0}}ee===!0&&(N.updateMultisampleRenderTarget(Mt),N.updateRenderTargetMipmap(Mt))}D.setRenderTarget(Tt),D.setClearColor(_t,dt),Qt!==void 0&&(rt.viewport=Qt),D.toneMapping=Ut}function ea(R,Z,at){const rt=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Mt=R.length;K<Mt;K++){const At=R[K],Tt=At.object,Ut=At.geometry,Qt=At.group;let ee=At.material;ee.allowOverride===!0&&rt!==null&&(ee=rt),Tt.layers.test(at.layers)&&Bi(Tt,Z,at,Ut,ee,Qt)}}function Bi(R,Z,at,rt,K,Mt){R.onBeforeRender(D,Z,at,rt,K,Mt),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(D,Z,at,rt,R,Mt),K.transparent===!0&&K.side===ba&&K.forceSinglePass===!1?(K.side=ti,K.needsUpdate=!0,D.renderBufferDirect(at,Z,rt,K,R,Mt),K.side=wa,K.needsUpdate=!0,D.renderBufferDirect(at,Z,rt,K,R,Mt),K.side=ba):D.renderBufferDirect(at,Z,rt,K,R,Mt),R.onAfterRender(D,Z,at,rt,K,Mt)}function na(R,Z,at){Z.isScene!==!0&&(Z=Rt);const rt=jt.get(R),K=x.state.lights,Mt=x.state.shadowsArray,At=K.state.version,Tt=qt.getParameters(R,K.state,Mt,Z,at),Ut=qt.getProgramCacheKey(Tt);let Qt=rt.programs;rt.environment=R.isMeshStandardMaterial?Z.environment:null,rt.fog=Z.fog,rt.envMap=(R.isMeshStandardMaterial?et:b).get(R.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,Qt===void 0&&(R.addEventListener("dispose",oe),Qt=new Map,rt.programs=Qt);let ee=Qt.get(Ut);if(ee!==void 0){if(rt.currentProgram===ee&&rt.lightsStateVersion===At)return mo(R,Tt),ee}else Tt.uniforms=qt.getUniforms(R),R.onBeforeCompile(Tt,D),ee=qt.acquireProgram(Tt,Ut),Qt.set(Ut,ee),rt.uniforms=Tt.uniforms;const Zt=rt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=Et.uniform),mo(R,Tt),rt.needsLights=go(R),rt.lightsStateVersion=At,rt.needsLights&&(Zt.ambientLightColor.value=K.state.ambient,Zt.lightProbe.value=K.state.probe,Zt.directionalLights.value=K.state.directional,Zt.directionalLightShadows.value=K.state.directionalShadow,Zt.spotLights.value=K.state.spot,Zt.spotLightShadows.value=K.state.spotShadow,Zt.rectAreaLights.value=K.state.rectArea,Zt.ltc_1.value=K.state.rectAreaLTC1,Zt.ltc_2.value=K.state.rectAreaLTC2,Zt.pointLights.value=K.state.point,Zt.pointLightShadows.value=K.state.pointShadow,Zt.hemisphereLights.value=K.state.hemi,Zt.directionalShadowMap.value=K.state.directionalShadowMap,Zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Zt.spotShadowMap.value=K.state.spotShadowMap,Zt.spotLightMatrix.value=K.state.spotLightMatrix,Zt.spotLightMap.value=K.state.spotLightMap,Zt.pointShadowMap.value=K.state.pointShadowMap,Zt.pointShadowMatrix.value=K.state.pointShadowMatrix),rt.currentProgram=ee,rt.uniformsList=null,ee}function Ua(R){if(R.uniformsList===null){const Z=R.currentProgram.getUniforms();R.uniformsList=wc.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function mo(R,Z){const at=jt.get(R);at.outputColorSpace=Z.outputColorSpace,at.batching=Z.batching,at.batchingColor=Z.batchingColor,at.instancing=Z.instancing,at.instancingColor=Z.instancingColor,at.instancingMorph=Z.instancingMorph,at.skinning=Z.skinning,at.morphTargets=Z.morphTargets,at.morphNormals=Z.morphNormals,at.morphColors=Z.morphColors,at.morphTargetsCount=Z.morphTargetsCount,at.numClippingPlanes=Z.numClippingPlanes,at.numIntersection=Z.numClipIntersection,at.vertexAlphas=Z.vertexAlphas,at.vertexTangents=Z.vertexTangents,at.toneMapping=Z.toneMapping}function Hc(R,Z,at,rt,K){Z.isScene!==!0&&(Z=Rt),N.resetTextureUnits();const Mt=Z.fog,At=rt.isMeshStandardMaterial?Z.environment:null,Tt=V===null?D.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:lo,Ut=(rt.isMeshStandardMaterial?et:b).get(rt.envMap||At),Qt=rt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ee=!!at.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Zt=!!at.morphAttributes.position,Re=!!at.morphAttributes.normal,De=!!at.morphAttributes.color;let ke=ps;rt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ke=D.toneMapping);const Ge=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,_e=Ge!==void 0?Ge.length:0,Yt=jt.get(rt),Ke=x.state.lights;if(W===!0&&(mt===!0||R!==C)){const Rn=R===C&&rt.id===U;Et.setState(rt,R,Rn)}let Me=!1;rt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ke.state.version||Yt.outputColorSpace!==Tt||K.isBatchedMesh&&Yt.batching===!1||!K.isBatchedMesh&&Yt.batching===!0||K.isBatchedMesh&&Yt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Yt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Yt.instancing===!1||!K.isInstancedMesh&&Yt.instancing===!0||K.isSkinnedMesh&&Yt.skinning===!1||!K.isSkinnedMesh&&Yt.skinning===!0||K.isInstancedMesh&&Yt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Yt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Yt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Yt.instancingMorph===!1&&K.morphTexture!==null||Yt.envMap!==Ut||rt.fog===!0&&Yt.fog!==Mt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Et.numPlanes||Yt.numIntersection!==Et.numIntersection)||Yt.vertexAlphas!==Qt||Yt.vertexTangents!==ee||Yt.morphTargets!==Zt||Yt.morphNormals!==Re||Yt.morphColors!==De||Yt.toneMapping!==ke||Yt.morphTargetsCount!==_e)&&(Me=!0):(Me=!0,Yt.__version=rt.version);let yn=Yt.currentProgram;Me===!0&&(yn=na(rt,Z,K));let We=!1,zn=!1,Na=!1;const Ve=yn.getUniforms(),sn=Yt.uniforms;if(Ct.useProgram(yn.program)&&(We=!0,zn=!0,Na=!0),rt.id!==U&&(U=rt.id,zn=!0),We||C!==R){Ct.buffers.depth.getReversed()?(ut.copy(R.projectionMatrix),iT(ut),aT(ut),Ve.setValue(F,"projectionMatrix",ut)):Ve.setValue(F,"projectionMatrix",R.projectionMatrix),Ve.setValue(F,"viewMatrix",R.matrixWorldInverse);const Cn=Ve.map.cameraPosition;Cn!==void 0&&Cn.setValue(F,Xt.setFromMatrixPosition(R.matrixWorld)),Kt.logarithmicDepthBuffer&&Ve.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ve.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,zn=!0,Na=!0)}if(K.isSkinnedMesh){Ve.setOptional(F,K,"bindMatrix"),Ve.setOptional(F,K,"bindMatrixInverse");const Rn=K.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ve.setValue(F,"boneTexture",Rn.boneTexture,N))}K.isBatchedMesh&&(Ve.setOptional(F,K,"batchingTexture"),Ve.setValue(F,"batchingTexture",K._matricesTexture,N),Ve.setOptional(F,K,"batchingIdTexture"),Ve.setValue(F,"batchingIdTexture",K._indirectTexture,N),Ve.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&Ve.setValue(F,"batchingColorTexture",K._colorsTexture,N));const hn=at.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&te.update(K,at,yn),(zn||Yt.receiveShadow!==K.receiveShadow)&&(Yt.receiveShadow=K.receiveShadow,Ve.setValue(F,"receiveShadow",K.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(sn.envMap.value=Ut,sn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Z.environment!==null&&(sn.envMapIntensity.value=Z.environmentIntensity),zn&&(Ve.setValue(F,"toneMappingExposure",D.toneMappingExposure),Yt.needsLights&&Al(sn,Na),Mt&&rt.fog===!0&&Lt.refreshFogUniforms(sn,Mt),Lt.refreshMaterialUniforms(sn,rt,Q,st,x.state.transmissionRenderTarget[R.id]),wc.upload(F,Ua(Yt),sn,N)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(wc.upload(F,Ua(Yt),sn,N),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ve.setValue(F,"center",K.center),Ve.setValue(F,"modelViewMatrix",K.modelViewMatrix),Ve.setValue(F,"normalMatrix",K.normalMatrix),Ve.setValue(F,"modelMatrix",K.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const Rn=rt.uniformsGroups;for(let Cn=0,tr=Rn.length;Cn<tr;Cn++){const ia=Rn[Cn];G.update(ia,yn),G.bind(ia,yn)}}return yn}function Al(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function go(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,Z,at){const rt=jt.get(R);rt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),jt.get(R.texture).__webglTexture=Z,jt.get(R.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:at,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){const at=jt.get(R);at.__webglFramebuffer=Z,at.__useDefaultFramebuffer=Z===void 0};const vs=F.createFramebuffer();this.setRenderTarget=function(R,Z=0,at=0){V=R,I=Z,O=at;let rt=!0,K=null,Mt=!1,At=!1;if(R){const Ut=jt.get(R);if(Ut.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),rt=!1;else if(Ut.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(Ut.__hasExternalTextures)N.rebindTextures(R,jt.get(R.texture).__webglTexture,jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Zt=R.depthTexture;if(Ut.__boundDepthTexture!==Zt){if(Zt!==null&&jt.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}const Qt=R.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(At=!0);const ee=jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ee[Z])?K=ee[Z][at]:K=ee[Z],Mt=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?K=jt.get(R).__webglMultisampledFramebuffer:Array.isArray(ee)?K=ee[at]:K=ee,H.copy(R.viewport),ct.copy(R.scissor),ot=R.scissorTest}else H.copy(Gt).multiplyScalar(Q).floor(),ct.copy(ne).multiplyScalar(Q).floor(),ot=be;if(at!==0&&(K=vs),Ct.bindFramebuffer(F.FRAMEBUFFER,K)&&rt&&Ct.drawBuffers(R,K),Ct.viewport(H),Ct.scissor(ct),Ct.setScissorTest(ot),Mt){const Ut=jt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut.__webglTexture,at)}else if(At){const Ut=jt.get(R.texture),Qt=Z;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.__webglTexture,at,Qt)}else if(R!==null&&at!==0){const Ut=jt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ut.__webglTexture,at)}U=-1},this.readRenderTargetPixels=function(R,Z,at,rt,K,Mt,At){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt){Ct.bindFramebuffer(F.FRAMEBUFFER,Tt);try{const Ut=R.texture,Qt=Ut.format,ee=Ut.type;if(!Kt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-rt&&at>=0&&at<=R.height-K&&F.readPixels(Z,at,rt,K,le.convert(Qt),le.convert(ee),Mt)}finally{const Ut=V!==null?jt.get(V).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,Z,at,rt,K,Mt,At){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt)if(Z>=0&&Z<=R.width-rt&&at>=0&&at<=R.height-K){Ct.bindFramebuffer(F.FRAMEBUFFER,Tt);const Ut=R.texture,Qt=Ut.format,ee=Ut.type;if(!Kt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Zt),F.bufferData(F.PIXEL_PACK_BUFFER,Mt.byteLength,F.STREAM_READ),F.readPixels(Z,at,rt,K,le.convert(Qt),le.convert(ee),0);const Re=V!==null?jt.get(V).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Re);const De=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nT(F,De,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Zt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Mt),F.deleteBuffer(Zt),F.deleteSync(De),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,at=0){const rt=Math.pow(2,-at),K=Math.floor(R.image.width*rt),Mt=Math.floor(R.image.height*rt),At=Z!==null?Z.x:0,Tt=Z!==null?Z.y:0;N.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,at,0,0,At,Tt,K,Mt),Ct.unbindTexture()};const Gc=F.createFramebuffer(),Rl=F.createFramebuffer();this.copyTextureToTexture=function(R,Z,at=null,rt=null,K=0,Mt=null){Mt===null&&(K!==0?(Rc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=K,K=0):Mt=0);let At,Tt,Ut,Qt,ee,Zt,Re,De,ke;const Ge=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(at!==null)At=at.max.x-at.min.x,Tt=at.max.y-at.min.y,Ut=at.isBox3?at.max.z-at.min.z:1,Qt=at.min.x,ee=at.min.y,Zt=at.isBox3?at.min.z:0;else{const hn=Math.pow(2,-K);At=Math.floor(Ge.width*hn),Tt=Math.floor(Ge.height*hn),R.isDataArrayTexture?Ut=Ge.depth:R.isData3DTexture?Ut=Math.floor(Ge.depth*hn):Ut=1,Qt=0,ee=0,Zt=0}rt!==null?(Re=rt.x,De=rt.y,ke=rt.z):(Re=0,De=0,ke=0);const _e=le.convert(Z.format),Yt=le.convert(Z.type);let Ke;Z.isData3DTexture?(N.setTexture3D(Z,0),Ke=F.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(N.setTexture2DArray(Z,0),Ke=F.TEXTURE_2D_ARRAY):(N.setTexture2D(Z,0),Ke=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment);const Me=F.getParameter(F.UNPACK_ROW_LENGTH),yn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),We=F.getParameter(F.UNPACK_SKIP_PIXELS),zn=F.getParameter(F.UNPACK_SKIP_ROWS),Na=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ge.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ge.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Qt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ee),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);const Ve=R.isDataArrayTexture||R.isData3DTexture,sn=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){const hn=jt.get(R),Rn=jt.get(Z),Cn=jt.get(hn.__renderTarget),tr=jt.get(Rn.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,tr.__webglFramebuffer);for(let ia=0;ia<Ut;ia++)Ve&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.get(R).__webglTexture,K,Zt+ia),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.get(Z).__webglTexture,Mt,ke+ia)),F.blitFramebuffer(Qt,ee,At,Tt,Re,De,At,Tt,F.DEPTH_BUFFER_BIT,F.NEAREST);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||jt.has(R)){const hn=jt.get(R),Rn=jt.get(Z);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,Gc),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Rl);for(let Cn=0;Cn<Ut;Cn++)Ve?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,K,Zt+Cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,K),sn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rn.__webglTexture,Mt,ke+Cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rn.__webglTexture,Mt),K!==0?F.blitFramebuffer(Qt,ee,At,Tt,Re,De,At,Tt,F.COLOR_BUFFER_BIT,F.NEAREST):sn?F.copyTexSubImage3D(Ke,Mt,Re,De,ke+Cn,Qt,ee,At,Tt):F.copyTexSubImage2D(Ke,Mt,Re,De,Qt,ee,At,Tt);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else sn?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Ke,Mt,Re,De,ke,At,Tt,Ut,_e,Yt,Ge.data):Z.isCompressedArrayTexture?F.compressedTexSubImage3D(Ke,Mt,Re,De,ke,At,Tt,Ut,_e,Ge.data):F.texSubImage3D(Ke,Mt,Re,De,ke,At,Tt,Ut,_e,Yt,Ge):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Mt,Re,De,At,Tt,_e,Yt,Ge.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Mt,Re,De,Ge.width,Ge.height,_e,Ge.data):F.texSubImage2D(F.TEXTURE_2D,Mt,Re,De,At,Tt,_e,Yt,Ge);F.pixelStorei(F.UNPACK_ROW_LENGTH,Me),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,We),F.pixelStorei(F.UNPACK_SKIP_ROWS,zn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Na),Mt===0&&Z.generateMipmaps&&F.generateMipmap(Ke),Ct.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,at=null,rt=null,K=0){return Rc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Z,at,rt,K)},this.initRenderTarget=function(R){jt.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){I=0,O=0,V=null,Ct.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ce._getUnpackColorSpace()}}class wC extends fo{constructor(e){super(e)}load(e,i,r,l){const f=this,h=this.path===""?XT.extractUrlBase(e):this.path,d=new ax(this.manager);d.setPath(this.path),d.setRequestHeader(this.requestHeader),d.setWithCredentials(this.withCredentials),d.load(e,function(m){try{i(f.parse(m,h))}catch(g){l?l(g):console.error(g),f.manager.itemError(e)}},r,l)}setMaterialOptions(e){return this.materialOptions=e,this}parse(e,i){const r=e.split(`
`);let l={};const f=/\s+/,h={};for(let m=0;m<r.length;m++){let g=r[m];if(g=g.trim(),g.length===0||g.charAt(0)==="#")continue;const _=g.indexOf(" ");let p=_>=0?g.substring(0,_):g;p=p.toLowerCase();let y=_>=0?g.substring(_+1):"";if(y=y.trim(),p==="newmtl")l={name:y},h[y]=l;else if(p==="ka"||p==="kd"||p==="ks"||p==="ke"){const M=y.split(f,3);l[p]=[parseFloat(M[0]),parseFloat(M[1]),parseFloat(M[2])]}else l[p]=y}const d=new DC(this.resourcePath||i,this.materialOptions);return d.setCrossOrigin(this.crossOrigin),d.setManager(this.manager),d.setMaterials(h),d}}class DC{constructor(e="",i={}){this.baseUrl=e,this.options=i,this.materialsInfo={},this.materials={},this.materialsArray=[],this.nameLookup={},this.crossOrigin="anonymous",this.side=this.options.side!==void 0?this.options.side:wa,this.wrap=this.options.wrap!==void 0?this.options.wrap:Dc}setCrossOrigin(e){return this.crossOrigin=e,this}setManager(e){this.manager=e}setMaterials(e){this.materialsInfo=this.convert(e),this.materials={},this.materialsArray=[],this.nameLookup={}}convert(e){if(!this.options)return e;const i={};for(const r in e){const l=e[r],f={};i[r]=f;for(const h in l){let d=!0,m=l[h];const g=h.toLowerCase();switch(g){case"kd":case"ka":case"ks":this.options&&this.options.normalizeRGB&&(m=[m[0]/255,m[1]/255,m[2]/255]),this.options&&this.options.ignoreZeroRGBs&&m[0]===0&&m[1]===0&&m[2]===0&&(d=!1);break}d&&(f[g]=m)}}return i}preload(){for(const e in this.materialsInfo)this.create(e)}getIndex(e){return this.nameLookup[e]}getAsArray(){let e=0;for(const i in this.materialsInfo)this.materialsArray[e]=this.create(i),this.nameLookup[i]=e,e++;return this.materialsArray}create(e){return this.materials[e]===void 0&&this.createMaterial_(e),this.materials[e]}createMaterial_(e){const i=this,r=this.materialsInfo[e],l={name:e,side:this.side};function f(d,m){return typeof m!="string"||m===""?"":/^https?:\/\//i.test(m)?m:d+m}function h(d,m){if(l[d])return;const g=i.getTextureParams(m,l),_=i.loadTexture(f(i.baseUrl,g.url));_.repeat.copy(g.scale),_.offset.copy(g.offset),_.wrapS=i.wrap,_.wrapT=i.wrap,(d==="map"||d==="emissiveMap")&&(_.colorSpace=Tn),l[d]=_}for(const d in r){const m=r[d];let g;if(m!=="")switch(d.toLowerCase()){case"kd":l.color=Ce.toWorkingColorSpace(new he().fromArray(m),Tn);break;case"ks":l.specular=Ce.toWorkingColorSpace(new he().fromArray(m),Tn);break;case"ke":l.emissive=Ce.toWorkingColorSpace(new he().fromArray(m),Tn);break;case"map_kd":h("map",m);break;case"map_ks":h("specularMap",m);break;case"map_ke":h("emissiveMap",m);break;case"norm":h("normalMap",m);break;case"map_bump":case"bump":h("bumpMap",m);break;case"disp":h("displacementMap",m);break;case"map_d":h("alphaMap",m),l.transparent=!0;break;case"ns":l.shininess=parseFloat(m);break;case"d":g=parseFloat(m),g<1&&(l.opacity=g,l.transparent=!0);break;case"tr":g=parseFloat(m),this.options&&this.options.invertTrProperty&&(g=1-g),g>0&&(l.opacity=1-g,l.transparent=!0);break}}return this.materials[e]=new nx(l),this.materials[e]}getTextureParams(e,i){const r={scale:new ae(1,1),offset:new ae(0,0)},l=e.split(/\s+/);let f;return f=l.indexOf("-bm"),f>=0&&(i.bumpScale=parseFloat(l[f+1]),l.splice(f,2)),f=l.indexOf("-mm"),f>=0&&(i.displacementBias=parseFloat(l[f+1]),i.displacementScale=parseFloat(l[f+2]),l.splice(f,3)),f=l.indexOf("-s"),f>=0&&(r.scale.set(parseFloat(l[f+1]),parseFloat(l[f+2])),l.splice(f,4)),f=l.indexOf("-o"),f>=0&&(r.offset.set(parseFloat(l[f+1]),parseFloat(l[f+2])),l.splice(f,4)),r.url=l.join(" ").trim(),r}loadTexture(e,i,r,l,f){const h=this.manager!==void 0?this.manager:ix;let d=h.getHandler(e);d===null&&(d=new FT(h)),d.setCrossOrigin&&d.setCrossOrigin(this.crossOrigin);const m=d.load(e,r,l,f);return i!==void 0&&(m.mapping=i),m}}const UC=/^[og]\s*(.+)?/,NC=/^mtllib /,LC=/^usemtl /,OC=/^usemap /,Ey=/\s+/,Ty=new $,Qd=new $,by=new $,Ay=new $,Si=new $,yc=new he;function PC(){const o={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,i){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=i!==!1;return}const r=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:i!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(l,f){const h=this._finalize(!1);h&&(h.inherited||h.groupCount<=0)&&this.materials.splice(h.index,1);const d={index:this.materials.length,name:l||"",mtllib:Array.isArray(f)&&f.length>0?f[f.length-1]:"",smooth:h!==void 0?h.smooth:this.smooth,groupStart:h!==void 0?h.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(m){const g={index:typeof m=="number"?m:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return g.clone=this.clone.bind(g),g}};return this.materials.push(d),d},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(l){const f=this.currentMaterial();if(f&&f.groupEnd===-1&&(f.groupEnd=this.geometry.vertices.length/3,f.groupCount=f.groupEnd-f.groupStart,f.inherited=!1),l&&this.materials.length>1)for(let h=this.materials.length-1;h>=0;h--)this.materials[h].groupCount<=0&&this.materials.splice(h,1);return l&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),f}},r&&r.name&&typeof r.clone=="function"){const l=r.clone(0);l.inherited=!0,this.object.materials.push(l)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,i){const r=parseInt(e,10);return(r>=0?r-1:r+i/3)*3},parseNormalIndex:function(e,i){const r=parseInt(e,10);return(r>=0?r-1:r+i/3)*3},parseUVIndex:function(e,i){const r=parseInt(e,10);return(r>=0?r-1:r+i/2)*2},addVertex:function(e,i,r){const l=this.vertices,f=this.object.geometry.vertices;f.push(l[e+0],l[e+1],l[e+2]),f.push(l[i+0],l[i+1],l[i+2]),f.push(l[r+0],l[r+1],l[r+2])},addVertexPoint:function(e){const i=this.vertices;this.object.geometry.vertices.push(i[e+0],i[e+1],i[e+2])},addVertexLine:function(e){const i=this.vertices;this.object.geometry.vertices.push(i[e+0],i[e+1],i[e+2])},addNormal:function(e,i,r){const l=this.normals,f=this.object.geometry.normals;f.push(l[e+0],l[e+1],l[e+2]),f.push(l[i+0],l[i+1],l[i+2]),f.push(l[r+0],l[r+1],l[r+2])},addFaceNormal:function(e,i,r){const l=this.vertices,f=this.object.geometry.normals;Ty.fromArray(l,e),Qd.fromArray(l,i),by.fromArray(l,r),Si.subVectors(by,Qd),Ay.subVectors(Ty,Qd),Si.cross(Ay),Si.normalize(),f.push(Si.x,Si.y,Si.z),f.push(Si.x,Si.y,Si.z),f.push(Si.x,Si.y,Si.z)},addColor:function(e,i,r){const l=this.colors,f=this.object.geometry.colors;l[e]!==void 0&&f.push(l[e+0],l[e+1],l[e+2]),l[i]!==void 0&&f.push(l[i+0],l[i+1],l[i+2]),l[r]!==void 0&&f.push(l[r+0],l[r+1],l[r+2])},addUV:function(e,i,r){const l=this.uvs,f=this.object.geometry.uvs;f.push(l[e+0],l[e+1]),f.push(l[i+0],l[i+1]),f.push(l[r+0],l[r+1])},addDefaultUV:function(){const e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){const i=this.uvs;this.object.geometry.uvs.push(i[e+0],i[e+1])},addFace:function(e,i,r,l,f,h,d,m,g){const _=this.vertices.length;let p=this.parseVertexIndex(e,_),y=this.parseVertexIndex(i,_),M=this.parseVertexIndex(r,_);if(this.addVertex(p,y,M),this.addColor(p,y,M),d!==void 0&&d!==""){const T=this.normals.length;p=this.parseNormalIndex(d,T),y=this.parseNormalIndex(m,T),M=this.parseNormalIndex(g,T),this.addNormal(p,y,M)}else this.addFaceNormal(p,y,M);if(l!==void 0&&l!==""){const T=this.uvs.length;p=this.parseUVIndex(l,T),y=this.parseUVIndex(f,T),M=this.parseUVIndex(h,T),this.addUV(p,y,M),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";const i=this.vertices.length;for(let r=0,l=e.length;r<l;r++){const f=this.parseVertexIndex(e[r],i);this.addVertexPoint(f),this.addColor(f)}},addLineGeometry:function(e,i){this.object.geometry.type="Line";const r=this.vertices.length,l=this.uvs.length;for(let f=0,h=e.length;f<h;f++)this.addVertexLine(this.parseVertexIndex(e[f],r));for(let f=0,h=i.length;f<h;f++)this.addUVLine(this.parseUVIndex(i[f],l))}};return o.startObject("",!1),o}class zC extends fo{constructor(e){super(e),this.materials=null}load(e,i,r,l){const f=this,h=new ax(this.manager);h.setPath(this.path),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(d){try{i(f.parse(d))}catch(m){l?l(m):console.error(m),f.manager.itemError(e)}},r,l)}setMaterials(e){return this.materials=e,this}parse(e){const i=new PC;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));const r=e.split(`
`);let l=[];for(let d=0,m=r.length;d<m;d++){const g=r[d].trimStart();if(g.length===0)continue;const _=g.charAt(0);if(_!=="#")if(_==="v"){const p=g.split(Ey);switch(p[0]){case"v":i.vertices.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3])),p.length>=7?(yc.setRGB(parseFloat(p[4]),parseFloat(p[5]),parseFloat(p[6]),Tn),i.colors.push(yc.r,yc.g,yc.b)):i.colors.push(void 0,void 0,void 0);break;case"vn":i.normals.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3]));break;case"vt":i.uvs.push(parseFloat(p[1]),parseFloat(p[2]));break}}else if(_==="f"){const y=g.slice(1).trim().split(Ey),M=[];for(let A=0,S=y.length;A<S;A++){const x=y[A];if(x.length>0){const P=x.split("/");M.push(P)}}const T=M[0];for(let A=1,S=M.length-1;A<S;A++){const x=M[A],P=M[A+1];i.addFace(T[0],x[0],P[0],T[1],x[1],P[1],T[2],x[2],P[2])}}else if(_==="l"){const p=g.substring(1).trim().split(" ");let y=[];const M=[];if(g.indexOf("/")===-1)y=p;else for(let T=0,A=p.length;T<A;T++){const S=p[T].split("/");S[0]!==""&&y.push(S[0]),S[1]!==""&&M.push(S[1])}i.addLineGeometry(y,M)}else if(_==="p"){const y=g.slice(1).trim().split(" ");i.addPointGeometry(y)}else if((l=UC.exec(g))!==null){const p=(" "+l[0].slice(1).trim()).slice(1);i.startObject(p)}else if(LC.test(g))i.object.startMaterial(g.substring(7).trim(),i.materialLibraries);else if(NC.test(g))i.materialLibraries.push(g.substring(7).trim());else if(OC.test(g))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(_==="s"){if(l=g.split(" "),l.length>1){const y=l[1].trim().toLowerCase();i.object.smooth=y!=="0"&&y!=="off"}else i.object.smooth=!0;const p=i.object.currentMaterial();p&&(p.smooth=i.object.smooth)}else{if(g==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+g+'"')}}i.finalize();const f=new dl;if(f.materialLibraries=[].concat(i.materialLibraries),!(i.objects.length===1&&i.objects[0].geometry.vertices.length===0)===!0)for(let d=0,m=i.objects.length;d<m;d++){const g=i.objects[d],_=g.geometry,p=g.materials,y=_.type==="Line",M=_.type==="Points";let T=!1;if(_.vertices.length===0)continue;const A=new Ei;A.setAttribute("position",new bn(_.vertices,3)),_.normals.length>0&&A.setAttribute("normal",new bn(_.normals,3)),_.colors.length>0&&(T=!0,A.setAttribute("color",new bn(_.colors,3))),_.hasUVIndices===!0&&A.setAttribute("uv",new bn(_.uvs,2));const S=[];for(let P=0,z=p.length;P<z;P++){const D=p[P],Y=D.name+"_"+D.smooth+"_"+T;let I=i.materials[Y];if(this.materials!==null){if(I=this.materials.create(D.name),y&&I&&!(I instanceof Cc)){const O=new Cc;$i.prototype.copy.call(O,I),O.color.copy(I.color),I=O}else if(M&&I&&!(I instanceof pl)){const O=new pl({size:10,sizeAttenuation:!1});$i.prototype.copy.call(O,I),O.color.copy(I.color),O.map=I.map,I=O}}I===void 0&&(y?I=new Cc:M?I=new pl({size:1,sizeAttenuation:!1}):I=new nx,I.name=D.name,I.flatShading=!D.smooth,I.vertexColors=T,i.materials[Y]=I),S.push(I)}let x;if(S.length>1){for(let P=0,z=p.length;P<z;P++){const D=p[P];A.addGroup(D.groupStart,D.groupCount,P)}y?x=new j0(A,S):M?x=new Xd(A,S):x=new $n(A,S)}else y?x=new j0(A,S[0]):M?x=new Xd(A,S[0]):x=new $n(A,S[0]);x.name=g.name,f.add(x)}else if(i.vertices.length>0){const d=new pl({size:1,sizeAttenuation:!1}),m=new Ei;m.setAttribute("position",new bn(i.vertices,3)),i.colors.length>0&&i.colors[0]!==void 0&&(m.setAttribute("color",new bn(i.colors,3)),d.vertexColors=!0);const g=new Xd(m,d);f.add(g)}return f}}const Ry={type:"change"},em={type:"start"},hx={type:"end"},xc=new Ic,Cy=new fs,IC=Math.cos(70*tT.DEG2RAD),pn=new $,Jn=2*Math.PI,He={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jd=1e-6;class BC extends jT{constructor(e,i=null){super(e,i),this.state=He.NONE,this.target=new $,this.cursor=new $,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:no.ROTATE,MIDDLE:no.DOLLY,RIGHT:no.PAN},this.touches={ONE:to.ROTATE,TWO:to.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new $,this._lastQuaternion=new Js,this._lastTargetPosition=new $,this._quat=new Js().setFromUnitVectors(e.up,new $(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Q0,this._sphericalDelta=new Q0,this._scale=1,this._panOffset=new $,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new $,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=HC.bind(this),this._onPointerDown=FC.bind(this),this._onPointerUp=GC.bind(this),this._onContextMenu=WC.bind(this),this._onMouseWheel=kC.bind(this),this._onKeyDown=jC.bind(this),this._onTouchStart=qC.bind(this),this._onTouchMove=YC.bind(this),this._onMouseDown=VC.bind(this),this._onMouseMove=XC.bind(this),this._interceptControlDown=ZC.bind(this),this._interceptControlUp=KC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ry),this.update(),this.state=He.NONE}update(e=null){const i=this.object.position;pn.copy(i).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===He.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=Jn:r>Math.PI&&(r-=Jn),l<-Math.PI?l+=Jn:l>Math.PI&&(l-=Jn),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),i.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=pn.length();h=this._clampDistance(d*this._scale);const m=d-h;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),f=!!m}else if(this.object.isOrthographicCamera){const d=new $(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=m!==this.object.zoom;const g=new $(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(xc.origin.copy(this.object.position),xc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xc.direction))<IC?this.object.lookAt(this.target):(Cy.setFromNormalAndCoplanarPoint(this.object.up,this.target),xc.intersectPlane(Cy,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Jd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jd||this._lastTargetPosition.distanceToSquared(this.target)>Jd?(this.dispatchEvent(Ry),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jn/60*this.autoRotateSpeed*e:Jn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){pn.setFromMatrixColumn(i,0),pn.multiplyScalar(-e),this._panOffset.add(pn)}_panUp(e,i){this.screenSpacePanning===!0?pn.setFromMatrixColumn(i,1):(pn.setFromMatrixColumn(i,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(e),this._panOffset.add(pn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;pn.copy(l).sub(this.target);let f=pn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),l=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ae,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function FC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function HC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function GC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hx),this.state=He.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function VC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case no.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=He.DOLLY;break;case no.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=He.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=He.ROTATE}break;case no.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=He.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=He.PAN}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(em)}function XC(o){switch(this.state){case He.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case He.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case He.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function kC(o){this.enabled===!1||this.enableZoom===!1||this.state!==He.NONE||(o.preventDefault(),this.dispatchEvent(em),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(hx))}function jC(o){this.enabled!==!1&&this._handleKeyDown(o)}function qC(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case to.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=He.TOUCH_ROTATE;break;case to.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=He.TOUCH_PAN;break;default:this.state=He.NONE}break;case 2:switch(this.touches.TWO){case to.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=He.TOUCH_DOLLY_PAN;break;case to.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=He.TOUCH_DOLLY_ROTATE;break;default:this.state=He.NONE}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(em)}function YC(o){switch(this._trackPointer(o),this.state){case He.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case He.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case He.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case He.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=He.NONE}}function WC(o){this.enabled!==!1&&o.preventDefault()}function ZC(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KC(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function QC(){const o=Li.useRef(null),e=Li.useRef(null),i=Li.useRef(null),[r,l]=Li.useState("loading");Li.useEffect(()=>{const h=o.current;if(!h)return;let d=!1,m=0,g=null;const _=new wT;_.background=new he("#eae6de");const p=new Mi(38,1,.1,100);p.position.set(2.5,1.7,-4.6),i.current=p;const y=new CC({antialias:!0,alpha:!1});y.setPixelRatio(Math.min(window.devicePixelRatio,2)),y.outputColorSpace=Tn,y.toneMapping=Ny,y.toneMappingExposure=1.15,y.domElement.setAttribute("aria-label","Интерактивная 3D-модель кресла NORD"),h.appendChild(y.domElement);const M=new VT(16777215,2.1);_.add(M);const T=new K0(16774111,3.2);T.position.set(4,7,5),_.add(T);const A=new K0(16777215,1.35);A.position.set(-5,3,-4),_.add(A);const S=new $n(new $p(2.4,64),new LT({color:"#d9d3c9",roughness:.92}));S.rotation.x=-Math.PI/2,S.position.y=-1.16,_.add(S);const x=new BC(p,y.domElement);x.enableDamping=!0,x.dampingFactor=.07,x.enablePan=!1,x.minDistance=2.7,x.maxDistance=7.5,x.minPolarAngle=Math.PI*.2,x.maxPolarAngle=Math.PI*.48,x.target.set(0,0,0),e.current=x;const P=new ResizeObserver(()=>{const{width:D,height:Y}=h.getBoundingClientRect();!D||!Y||(p.aspect=D/Y,p.updateProjectionMatrix(),y.setSize(D,Y,!1))});P.observe(h);const z=()=>{m=window.requestAnimationFrame(z),x.update(),y.render(_,p)};return z(),new wC().load("/hw13/models/chair.mtl",D=>{if(d)return;D.preload();const Y=new zC;Y.setMaterials(D),Y.load("/hw13/models/chair.obj",I=>{if(d){wy(I);return}const O=new co().setFromObject(I),V=O.getSize(new $),U=O.getCenter(new $),C=V.y||1;I.scale.setScalar(2.25/C),I.position.set(-U.x*I.scale.x,-O.min.y*I.scale.y-1.16+.025,-U.z*I.scale.z),I.traverse(H=>{H instanceof $n&&(H.castShadow=!1,H.receiveShadow=!1)}),g=I,_.add(I),l("ready")},void 0,I=>{d||(console.error("Не удалось загрузить 3D-модель кресла.",I),l("error"))})},void 0,D=>{d||(console.error("Не удалось загрузить материалы кресла.",D),l("error"))}),()=>{d=!0,window.cancelAnimationFrame(m),P.disconnect(),x.dispose(),e.current=null,i.current=null,g&&(_.remove(g),wy(g)),S.geometry.dispose(),Array.isArray(S.material)?S.material.forEach(D=>D.dispose()):S.material.dispose(),y.dispose(),y.domElement.remove()}},[]);const f=()=>{const h=i.current,d=e.current;!h||!d||(h.position.set(2.5,1.7,-4.6),d.target.set(0,0,0),d.update())};return it.jsxs("section",{className:"viewer","aria-label":"Просмотр товара в 3D",children:[it.jsxs("div",{className:"viewer__topline",children:[it.jsx("span",{children:"01 — 03"}),it.jsxs("span",{className:"viewer__badge",children:[it.jsx("i",{})," 3D ОБЗОР"]})]}),it.jsxs("div",{className:"viewer__stage",ref:o,children:[r==="loading"&&it.jsx("div",{className:"viewer-message",children:"Подготавливаем модель…"}),r==="error"&&it.jsx("div",{className:"viewer-message viewer-message--error",children:"Не удалось загрузить 3D-модель. Обновите страницу или попробуйте позже."}),it.jsx("div",{className:"viewer__ground-label",children:"NORD / 01"})]}),it.jsxs("div",{className:"viewer__footer",children:[it.jsxs("span",{className:"viewer__hint",children:[it.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:it.jsx("path",{d:"M8 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.7-2.9L3.8 15a1.7 1.7 0 0 1 2.7-2.1L8 14.7"})}),"Перетаскивайте, чтобы вращать"]}),it.jsxs("button",{className:"reset-view",type:"button",onClick:f,children:[it.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:it.jsx("path",{d:"M3.3 8a6.8 6.8 0 1 1-.1 4M3 3.7V8h4.3"})}),"Сбросить вид"]})]})]})}function wy(o){o.traverse(e=>{if(!(e instanceof $n))return;e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(r=>{Object.values(r).forEach(l=>{l instanceof Hn&&l.dispose()}),r.dispose()})})}const $d={id:"nord-chair",name:"Кресло NORD",category:"КРЕСЛА / КОЛЛЕКЦИЯ 2025",price:42900,image:"",imageAlt:"Кресло NORD"},JC=[{id:"line-chair",name:"Стул LINE",category:"Стул",price:28500,image:"/hw13/images/line-chair.svg",imageAlt:"Стул LINE из светлого дерева"},{id:"arc-table",name:"Столик ARC",category:"Столик",price:19800,image:"/hw13/images/arc-table.svg",imageAlt:"Журнальный столик ARC"},{id:"soft-lamp",name:"Светильник SOFT",category:"Освещение",price:16400,image:"/hw13/images/soft-lamp.svg",imageAlt:"Настольный светильник SOFT"}];function $C(){const[o,e]=Li.useState([]),[i,r]=Li.useState(!1),[l,f]=Li.useState(""),h=o.reduce((_,p)=>_+p.quantity,0);Li.useEffect(()=>{if(!l)return;const _=window.setTimeout(()=>f(""),2800);return()=>window.clearTimeout(_)},[l]),Li.useEffect(()=>{if(!i)return;const _=p=>{p.key==="Escape"&&r(!1)};return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[i]);const d=_=>{e(p=>p.find(M=>M.product.id===_.id)?p.map(M=>M.product.id===_.id?{...M,quantity:M.quantity+1}:M):[...p,{product:_,quantity:1}]),f(`${_.name} добавлено в корзину`)},m=(_,p)=>{e(y=>p<=0?y.filter(M=>M.product.id!==_):y.map(M=>M.product.id===_?{...M,quantity:p}:M))},g=()=>{d($d),r(!0)};return it.jsxs(it.Fragment,{children:[it.jsx("div",{id:"top"}),it.jsx(oE,{cartCount:h,onCartClick:()=>r(!0)}),it.jsxs("main",{children:[it.jsxs("div",{className:"page-intro",children:[it.jsxs("span",{children:["ГЛАВНАЯ ",it.jsx("span",{children:"/"})," КАТАЛОГ ",it.jsx("span",{children:"/"})," КРЕСЛА"]}),it.jsx("span",{children:"МАСТЕРСКАЯ ФОРМЫ · БИШКЕК"})]}),it.jsxs("section",{className:"product-layout",id:"catalog",children:[it.jsx(QC,{}),it.jsx(cE,{product:$d,onAddToCart:()=>d($d),onBuyNow:g})]}),it.jsxs("div",{className:"editorial-strip",id:"about",children:[it.jsx("span",{className:"editorial-strip__mark",children:"F."}),it.jsx("p",{children:"Мы создаём вещи, которые становятся частью вашей истории. Спокойно, честно, надолго."}),it.jsx("span",{className:"editorial-strip__signature",children:"ФОРМА СЛЕДУЕТ ЗА ЧУВСТВОМ"})]}),it.jsxs("section",{className:"lower-content",children:[it.jsx(hE,{}),it.jsxs("section",{className:"related","aria-labelledby":"related-title",children:[it.jsxs("div",{className:"related__heading",children:[it.jsxs("div",{children:[it.jsx("div",{className:"section-kicker",children:"ПОДБОРКА FORMA"}),it.jsx("h2",{id:"related-title",children:"Вам также понравится"})]}),it.jsxs("a",{href:"#catalog",className:"text-link",children:["Весь каталог ",it.jsx("span",{"aria-hidden":"true",children:"↗"})]})]}),it.jsx("div",{className:"product-grid",children:JC.map(_=>it.jsx(lE,{product:_,onClick:d},_.id))})]})]}),it.jsxs("section",{className:"newsletter",id:"contacts",children:[it.jsxs("div",{children:[it.jsx("span",{className:"section-kicker",children:"ОСТАВАЙТЕСЬ РЯДОМ"}),it.jsx("h2",{children:"Письма о красивом."}),it.jsx("p",{children:"Новые коллекции, заметки из мастерской и немного вдохновения."})]}),it.jsxs("form",{className:"newsletter__form",onSubmit:_=>{_.preventDefault(),f("Спасибо! Вы подписались на новости FORMA."),_.currentTarget.reset()},children:[it.jsx("label",{className:"visually-hidden",htmlFor:"newsletter-email",children:"Ваш email"}),it.jsx("input",{id:"newsletter-email",type:"email",placeholder:"Ваш email",required:!0}),it.jsx("button",{type:"submit","aria-label":"Подписаться",children:"↗"})]})]})]}),it.jsxs("footer",{className:"site-footer",children:[it.jsxs("a",{className:"brand brand--footer",href:"#top",children:[it.jsx("span",{className:"brand__name",children:"FORMA"}),it.jsx("span",{className:"brand__caption",children:"STUDIO"})]}),it.jsx("span",{children:"© FORMA STUDIO 2025"}),it.jsx("span",{children:"СДЕЛАНО С ЗАБОТОЙ В БИШКЕКЕ"})]}),l&&it.jsx("div",{className:"toast",role:"status",children:l}),it.jsx(sE,{items:o,isOpen:i,onClose:()=>r(!1),onChangeQuantity:m,onCheckout:()=>{r(!1),e([]),f("Спасибо за заказ! Мы свяжемся с вами для подтверждения.")}})]})}aE.createRoot(document.getElementById("root")).render(it.jsx(KM.StrictMode,{children:it.jsx($C,{})}));
