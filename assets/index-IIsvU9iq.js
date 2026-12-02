(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function bE(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Td={exports:{}},fe={};var yv;function AE(){if(yv)return fe;yv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),y=Symbol.iterator;function T(U){return U===null||typeof U!="object"?null:(U=y&&U[y]||U["@@iterator"],typeof U=="function"?U:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,M={};function w(U,J,St){this.props=U,this.context=J,this.refs=M,this.updater=St||C}w.prototype.isReactComponent={},w.prototype.setState=function(U,J){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,J,"setState")},w.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function z(){}z.prototype=w.prototype;function L(U,J,St){this.props=U,this.context=J,this.refs=M,this.updater=St||C}var P=L.prototype=new z;P.constructor=L,x(P,w.prototype),P.isPureReactComponent=!0;var O=Array.isArray;function E(){}var N={H:null,A:null,T:null,S:null},j=Object.prototype.hasOwnProperty;function H(U,J,St){var At=St.ref;return{$$typeof:o,type:U,key:J,ref:At!==void 0?At:null,props:St}}function W(U,J){return H(U.type,J,U.props)}function tt(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function ut(U){var J={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(St){return J[St]})}var G=/\/+/g;function it(U,J){return typeof U=="object"&&U!==null&&U.key!=null?ut(""+U.key):J.toString(36)}function q(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(E,E):(U.status="pending",U.then(function(J){U.status==="pending"&&(U.status="fulfilled",U.value=J)},function(J){U.status==="pending"&&(U.status="rejected",U.reason=J)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function V(U,J,St,At,bt){var zt=typeof U;(zt==="undefined"||zt==="boolean")&&(U=null);var ee=!1;if(U===null)ee=!0;else switch(zt){case"bigint":case"string":case"number":ee=!0;break;case"object":switch(U.$$typeof){case o:case e:ee=!0;break;case v:return ee=U._init,V(ee(U._payload),J,St,At,bt)}}if(ee)return bt=bt(U),ee=At===""?"."+it(U,0):At,O(bt)?(St="",ee!=null&&(St=ee.replace(G,"$&/")+"/"),V(bt,J,St,"",function(ge){return ge})):bt!=null&&(tt(bt)&&(bt=W(bt,St+(bt.key==null||U&&U.key===bt.key?"":(""+bt.key).replace(G,"$&/")+"/")+ee)),J.push(bt)),1;ee=0;var Tt=At===""?".":At+":";if(O(U))for(var Ft=0;Ft<U.length;Ft++)At=U[Ft],zt=Tt+it(At,Ft),ee+=V(At,J,St,zt,bt);else if(Ft=T(U),typeof Ft=="function")for(U=Ft.call(U),Ft=0;!(At=U.next()).done;)At=At.value,zt=Tt+it(At,Ft++),ee+=V(At,J,St,zt,bt);else if(zt==="object"){if(typeof U.then=="function")return V(q(U),J,St,At,bt);throw J=String(U),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return ee}function K(U,J,St){if(U==null)return U;var At=[],bt=0;return V(U,At,"","",function(zt){return J.call(St,zt,bt++)}),At}function Z(U){if(U._status===-1){var J=U._result,St=J();St.then(function(At){(U._status===0||U._status===-1)&&(U._status=1,U._result=At,St.status===void 0&&(St.status="fulfilled",St.value=At))},function(At){(U._status===0||U._status===-1)&&(U._status=2,U._result=At,St.status===void 0&&(St.status="rejected",St.reason=At))}),U._status===-1&&(U._status=0,U._result=St)}if(U._status===1)return U._result.default;throw U._result}var ct=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function yt(U){var J=N.T,St={};St.types=J!==null?J.types:null,N.T=St;try{var At=U(),bt=N.S;bt!==null&&bt(St,At),typeof At=="object"&&At!==null&&typeof At.then=="function"&&At.then(E,ct)}catch(zt){ct(zt)}finally{J!==null&&St.types!==null&&(J.types=St.types),N.T=J}}function Gt(U){var J=N.T;if(J!==null){var St=J.types;St===null?J.types=[U]:St.indexOf(U)===-1&&St.push(U)}else yt(Gt.bind(null,U))}var $t={map:K,forEach:function(U,J,St){K(U,function(){J.apply(this,arguments)},St)},count:function(U){var J=0;return K(U,function(){J++}),J},toArray:function(U){return K(U,function(J){return J})||[]},only:function(U){if(!tt(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return fe.Activity=g,fe.Children=$t,fe.Component=w,fe.Fragment=i,fe.Profiler=l,fe.PureComponent=L,fe.StrictMode=s,fe.Suspense=m,fe.ViewTransition=S,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,fe.__COMPILER_RUNTIME={__proto__:null,c:function(U){return N.H.useMemoCache(U)}},fe.addTransitionType=Gt,fe.cache=function(U){return function(){return U.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(U,J,St){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var At=x({},U.props),bt=U.key;if(J!=null)for(zt in J.key!==void 0&&(bt=""+J.key),J)!j.call(J,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&J.ref===void 0||(At[zt]=J[zt]);var zt=arguments.length-2;if(zt===1)At.children=St;else if(1<zt){for(var ee=Array(zt),Tt=0;Tt<zt;Tt++)ee[Tt]=arguments[Tt+2];At.children=ee}return H(U.type,bt,At)},fe.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:c,_context:U},U},fe.createElement=function(U,J,St){var At,bt={},zt=null;if(J!=null)for(At in J.key!==void 0&&(zt=""+J.key),J)j.call(J,At)&&At!=="key"&&At!=="__self"&&At!=="__source"&&(bt[At]=J[At]);var ee=arguments.length-2;if(ee===1)bt.children=St;else if(1<ee){for(var Tt=Array(ee),Ft=0;Ft<ee;Ft++)Tt[Ft]=arguments[Ft+2];bt.children=Tt}if(U&&U.defaultProps)for(At in ee=U.defaultProps,ee)bt[At]===void 0&&(bt[At]=ee[At]);return H(U,zt,bt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(U){return{$$typeof:d,render:U}},fe.isValidElement=tt,fe.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:Z}},fe.memo=function(U,J){return{$$typeof:p,type:U,compare:J===void 0?null:J}},fe.startTransition=yt,fe.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},fe.use=function(U){return N.H.use(U)},fe.useActionState=function(U,J,St){return N.H.useActionState(U,J,St)},fe.useCallback=function(U,J){return N.H.useCallback(U,J)},fe.useContext=function(U){return N.H.useContext(U)},fe.useDebugValue=function(){},fe.useDeferredValue=function(U,J){return N.H.useDeferredValue(U,J)},fe.useEffect=function(U,J){return N.H.useEffect(U,J)},fe.useEffectEvent=function(U){return N.H.useEffectEvent(U)},fe.useId=function(){return N.H.useId()},fe.useImperativeHandle=function(U,J,St){return N.H.useImperativeHandle(U,J,St)},fe.useInsertionEffect=function(U,J){return N.H.useInsertionEffect(U,J)},fe.useLayoutEffect=function(U,J){return N.H.useLayoutEffect(U,J)},fe.useMemo=function(U,J){return N.H.useMemo(U,J)},fe.useOptimistic=function(U,J){return N.H.useOptimistic(U,J)},fe.useReducer=function(U,J,St){return N.H.useReducer(U,J,St)},fe.useRef=function(U){return N.H.useRef(U)},fe.useState=function(U){return N.H.useState(U)},fe.useSyncExternalStore=function(U,J,St){return N.H.useSyncExternalStore(U,J,St)},fe.useTransition=function(){return N.H.useTransition()},fe.version="19.3.1",fe}var Ev;function Qp(){return Ev||(Ev=1,Td.exports=AE()),Td.exports}var Ve=Qp();const Et=bE(Ve);var bd={exports:{}},xl={},Ad={exports:{}},Rd={};var Tv;function RE(){return Tv||(Tv=1,(function(o){function e(q,V){var K=q.length;q.push(V);t:for(;0<K;){var Z=K-1>>>1,ct=q[Z];if(0<l(ct,V))q[Z]=V,q[K]=ct,K=Z;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var V=q[0],K=q.pop();if(K!==V){q[0]=K;t:for(var Z=0,ct=q.length,yt=ct>>>1;Z<yt;){var Gt=2*(Z+1)-1,$t=q[Gt],U=Gt+1,J=q[U];if(0>l($t,K))U<ct&&0>l(J,$t)?(q[Z]=J,q[U]=K,Z=U):(q[Z]=$t,q[Gt]=K,Z=Gt);else if(U<ct&&0>l(J,K))q[Z]=J,q[U]=K,Z=U;else break t}}return V}function l(q,V){var K=q.sortIndex-V.sortIndex;return K!==0?K:q.id-V.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],v=1,g=null,S=3,y=!1,T=!1,C=!1,x=!1,M=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function L(q){for(var V=i(p);V!==null;){if(V.callback===null)s(p);else if(V.startTime<=q)s(p),V.sortIndex=V.expirationTime,e(m,V);else break;V=i(p)}}function P(q){if(C=!1,L(q),!T)if(i(m)!==null)T=!0,O||(O=!0,tt());else{var V=i(p);V!==null&&it(P,V.startTime-q)}}var O=!1,E=-1,N=5,j=-1;function H(){return x?!0:!(o.unstable_now()-j<N)}function W(){if(x=!1,O){var q=o.unstable_now();j=q;var V=!0;try{t:{T=!1,C&&(C=!1,w(E),E=-1),y=!0;var K=S;try{e:{for(L(q),g=i(m);g!==null&&!(g.expirationTime>q&&H());){var Z=g.callback;if(typeof Z=="function"){g.callback=null,S=g.priorityLevel;var ct=Z(g.expirationTime<=q);if(q=o.unstable_now(),typeof ct=="function"){g.callback=ct,L(q),V=!0;break e}g===i(m)&&s(m),L(q)}else s(m);g=i(m)}if(g!==null)V=!0;else{var yt=i(p);yt!==null&&it(P,yt.startTime-q),V=!1}}break t}finally{g=null,S=K,y=!1}V=void 0}}finally{V?tt():O=!1}}}var tt;if(typeof z=="function")tt=function(){z(W)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,G=ut.port2;ut.port1.onmessage=W,tt=function(){G.postMessage(null)}}else tt=function(){M(W,0)};function it(q,V){E=M(function(){q(o.unstable_now())},V)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(q){switch(S){case 1:case 2:case 3:var V=3;break;default:V=S}var K=S;S=V;try{return q()}finally{S=K}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(q,V){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var K=S;S=q;try{return V()}finally{S=K}},o.unstable_scheduleCallback=function(q,V,K){var Z=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?Z+K:Z):K=Z,q){case 1:var ct=-1;break;case 2:ct=250;break;case 5:ct=1073741823;break;case 4:ct=1e4;break;default:ct=5e3}return ct=K+ct,q={id:v++,callback:V,priorityLevel:q,startTime:K,expirationTime:ct,sortIndex:-1},K>Z?(q.sortIndex=K,e(p,q),i(m)===null&&q===i(p)&&(C?(w(E),E=-1):C=!0,it(P,K-Z))):(q.sortIndex=ct,e(m,q),T||y||(T=!0,O||(O=!0,tt()))),q},o.unstable_shouldYield=H,o.unstable_wrapCallback=function(q){var V=S;return function(){var K=S;S=V;try{return q.apply(this,arguments)}finally{S=K}}}})(Rd)),Rd}var bv;function CE(){return bv||(bv=1,Ad.exports=RE()),Ad.exports}var Cd={exports:{}},Fn={};var Av;function wE(){if(Av)return Fn;Av=1;var o=Qp();function e(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)g+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,g,S){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:v,containerInfo:g,implementation:S}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Fn.browser=function(v){return{$$typeof:c,_reason:v}},Fn.createPortal=function(v,g){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(v,g,null,S)},Fn.flushSync=function(v){var g=m.T,S=s.p;try{if(m.T=null,s.p=2,v)return v()}finally{m.T=g,s.p=S,s.d.f()}},Fn.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},Fn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Fn.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var S=g.as,y=p(S,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,C=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;S==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:T,fetchPriority:C}):S==="script"&&s.d.X(v,{crossOrigin:y,integrity:T,fetchPriority:C,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Fn.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var S=p(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},Fn.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var S=g.as,y=p(S,g.crossOrigin);s.d.L(v,S,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Fn.preloadModule=function(v,g){if(typeof v=="string")if(g){var S=p(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},Fn.requestFormReset=function(v){s.d.r(v)},Fn.unstable_batchedUpdates=function(v,g){return v(g)},Fn.useFormState=function(v,g,S){return m.H.useFormState(v,g,S)},Fn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Fn.version="19.3.1",Fn}var Rv;function DE(){if(Rv)return Cd.exports;Rv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Cd.exports=wE(),Cd.exports}var Cv;function NE(){if(Cv)return xl;Cv=1;var o=CE(),e=Qp(),i=DE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,A=u.child;A;){if(A===a){_=!0,a=u,r=f;break}if(A===r){_=!0,r=u,a=f;break}A=A.sibling}if(!_){for(A=f.child;A;){if(A===a){_=!0,a=f,r=u;break}if(A===r){_=!0,r=f,a=u;break}A=A.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,r))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,w=null;function z(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function L(t,n,a){return t===a?(w=t,!1):t===n?(w!==null&&(M=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var E=Object.assign,N=Symbol.for("react.element"),j=Symbol.for("react.transitional.element"),H=Symbol.for("react.portal"),W=Symbol.for("react.fragment"),tt=Symbol.for("react.strict_mode"),ut=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),it=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),ct=Symbol.for("react.lazy"),yt=Symbol.for("react.activity"),Gt=Symbol.for("react.legacy_hidden"),$t=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),St=Symbol.iterator;function At(t){return t===null||typeof t!="object"?null:(t=St&&t[St]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case W:return"Fragment";case ut:return"Profiler";case tt:return"StrictMode";case V:return"Suspense";case K:return"SuspenseList";case yt:return"Activity";case U:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case H:return"Portal";case it:return t.displayName||"Context";case G:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Z:return n=t.displayName||null,n!==null?n:zt(t.type)||"Memo";case ct:n=t._payload,t=t._init;try{return zt(t(n))}catch{}}return null}var ee=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ft=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge={pending:!1,data:null,method:null,action:null},ue=[],Be=-1;function Ne(t){return{current:t}}function Te(t){0>Be||(t.current=ue[Be],ue[Be]=null,Be--)}function ie(t,n){Be++,ue[Be]=t.current,t.current=n}var Qe=Ne(null),ke=Ne(null),nn=Ne(null),fn=Ne(null);function mn(t,n){switch(ie(nn,n),ie(ke,t),ie(Qe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?N_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=N_(n),t=U_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Te(Qe),ie(Qe,t)}function I(){Te(Qe),Te(ke),Te(nn)}function Qt(t){var n=t.memoizedState;n!==null&&(Kr._currentValue=n.memoizedState,ie(fn,t)),n=Qe.current;var a=U_(n,t.type);n!==a&&(ie(ke,t),ie(Qe,a))}function oe(t){ke.current===t&&(Te(Qe),Te(ke)),fn.current===t&&(Te(fn),Kr._currentValue=ge)}var Ee,It;function Ie(t){if(Ee===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ee=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ee+t+It}var te=!1;function ht(t,n){if(!t||te)return"";te=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Mt=function(){throw Error()};if(Object.defineProperty(Mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Mt,[])}catch(Vt){var Q=Vt}Reflect.construct(t,[],Mt)}else{try{Mt.call()}catch(Vt){Q=Vt}Mt=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Mt=!0,new t}finally{Mt&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(Vt){Q=Vt}(Mt=t())&&typeof Mt.catch=="function"&&Mt.catch(function(){})}}catch(Vt){if(Vt&&Q&&typeof Vt.stack=="string")return[Vt.stack,Q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],A=f[1];if(_&&A){var B=_.split(`
`),et=A.split(`
`);for(u=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;u<et.length&&!et[u].includes("DetermineComponentFrameRoot");)u++;if(r===B.length||u===et.length)for(r=B.length-1,u=et.length-1;1<=r&&0<=u&&B[r]!==et[u];)u--;for(;1<=r&&0<=u;r--,u--)if(B[r]!==et[u]){if(r!==1||u!==1)do if(r--,u--,0>u||B[r]!==et[u]){var lt=`
`+B[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=u);break}}}finally{te=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ie(a):""}function D(t,n){switch(t.tag){case 26:case 27:case 5:return Ie(t.type);case 16:return Ie("Lazy");case 13:return t.child!==n&&n!==null?Ie("Suspense Fallback"):Ie("Suspense");case 19:return Ie("SuspenseList");case 0:case 15:return ht(t.type,!1);case 11:return ht(t.type.render,!1);case 1:return ht(t.type,!0);case 31:return Ie("Activity");case 30:return Ie("ViewTransition");default:return""}}function b(t){try{var n="",a=null;do n+=D(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Y=Object.prototype.hasOwnProperty,gt=o.unstable_scheduleCallback,ft=o.unstable_cancelCallback,Rt=o.unstable_shouldYield,wt=o.unstable_requestPaint,pt=o.unstable_now,_t=o.unstable_getCurrentPriorityLevel,Dt=o.unstable_ImmediatePriority,F=o.unstable_UserBlockingPriority,vt=o.unstable_NormalPriority,mt=o.unstable_LowPriority,Ut=o.unstable_IdlePriority,Nt=o.log,Pt=o.unstable_setDisableYieldValue,jt=null,ae=null;function Ct(t){if(typeof Nt=="function"&&Pt(t),ae&&typeof ae.setStrictMode=="function")try{ae.setStrictMode(jt,t)}catch{}}var qt=Math.clz32?Math.clz32:Fe,de=Math.log,kt=Math.LN2;function Fe(t){return t>>>=0,t===0?32:31-(de(t)/kt|0)|0}var rn=256,si=262144,As=4194304;function Ui(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function lr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var A=r&134217727;return A!==0?(r=A&~f,r!==0?u=Ui(r):(_&=A,_!==0?u=Ui(_):a||(a=A&~t,a!==0&&(u=Ui(a))))):(A=r&~f,A!==0?u=Ui(A):_!==0?u=Ui(_):a||(a=r&~t,a!==0&&(u=Ui(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ba(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ro(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-qt(a),u=1<<r;n|=t[r],a&=~u}return n}function fa(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ur(){var t=As;return As<<=1,(As&62914560)===0&&(As=4194304),t}function cr(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Fa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function fr(t,n,a,r,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,B=t.expirationTimes,et=t.hiddenUpdates;for(a=_&~a;0<a;){var lt=31-qt(a),Mt=1<<lt;A[lt]=0,B[lt]=-1;var Q=et[lt];if(Q!==null)for(et[lt]=null,lt=0;lt<Q.length;lt++){var rt=Q[lt];rt!==null&&(rt.lane&=-536870913)}a&=~Mt}r!==0&&Co(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Co(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-qt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function wo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-qt(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function Ha(t,n){var a=n&-n;return a=(a&42)!==0?1:Do(a),(a&(t.suspendedLanes|n))!==0?0:a}function Do(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function hr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function No(){var t=Ft.p;return t!==0?t:(t=window.event,t===void 0?32:mv(t.type))}function Zl(t,n){var a=Ft.p;try{return Ft.p=t,n()}finally{Ft.p=a}}var Li=Math.random().toString(36).slice(2),yn="__reactFiber$"+Li,Ln="__reactProps$"+Li,R="__reactContainer$"+Li,k="__reactEvents$"+Li,dt="__reactListeners$"+Li,at="__reactHandles$"+Li,st="__reactResources$"+Li,Lt="__reactMarker$"+Li,Wt="__reactLoad$"+Li;function Ot(t){delete t[yn],delete t[Ln],delete t[dt],delete t[at]}function Ht(t){var n;if(n=t[yn])return n;for(var a=t.parentNode;a;){if(n=a[R]||a[yn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=K_(t);t!==null;){if(a=t[yn])return a;t=K_(t)}return n}t=a,a=t.parentNode}return null}function Zt(t){if(t=t[yn]||t[R]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function se(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function pe(t){var n=t[st];return n||(n=t[st]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Bt(t){t[Lt]=!0}function Me(t){t[Wt]=void 0}var on=new Set,We={};function Ue(t,n){ln(t,n),ln(t+"Capture",n)}function ln(t,n){for(We[t]=n,t=0;t<n.length;t++)on.add(n[t])}var Kt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},Oe={};function ha(t){return Y.call(Oe,t)?!0:Y.call(An,t)?!1:Kt.test(t)?Oe[t]=!0:(An[t]=!0,!1)}var le=!1;function Rs(){var t=le;return le=!1,t}function ri(t,n,a){if(ha(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function vi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function me(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function He(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function an(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function hn(t){if(!t._valueTracker){var n=jn(t)?"checked":"value";t._valueTracker=an(t,n,""+t[n])}}function Si(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=jn(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Kl=/[\n"\\]/g;function xi(t){return t.replace(Kl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function tf(t,n,a,r,u,f,_,A){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+He(n)):t.value!==""+He(n)&&(t.value=""+He(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?ef(t,He(t.value)):ef(t,He(n)):a!=null?ef(t,He(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+He(A):t.removeAttribute("name")}function xm(t,n,a,r,u,f,_,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){hn(t);return}a=a!=null?""+He(a):"",n=n!=null?""+He(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=A?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),hn(t)}function ef(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function dr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+He(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Mm(t,n,a){if(n!=null&&(n=""+He(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+He(a):""}function ym(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(ee(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=He(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),hn(t)}function pr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Yx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Em(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Yx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Tm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",le=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Em(t,u,r),le=!0)}else for(var f in n)n.hasOwnProperty(f)&&Em(t,f,n[f])}function nf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Zx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Kx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ql(t){return Kx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Yi(){}var af=null;function sf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var mr=null,gr=null;function bm(t){var n=Zt(t);if(n&&(t=n.stateNode)){var a=t[Ln]||null;t:switch(t=n.stateNode,n.type){case"input":if(tf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+xi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Ln]||null;if(!u)throw Error(s(90));tf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Si(r)}break t;case"textarea":Mm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&dr(t,!!a.multiple,n,!1)}}}var rf=!1;function Am(t,n,a){if(rf)return t(n,a);rf=!0;try{var r=t(n);return r}finally{if(rf=!1,(mr!==null||gr!==null)&&(Qu(),mr&&(n=mr,t=gr,gr=mr=null,bm(n),t)))for(n=0;n<t.length;n++)bm(t[n])}}function Uo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ln]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var da=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),of=!1;if(da)try{var Lo={};Object.defineProperty(Lo,"passive",{get:function(){of=!0}}),window.addEventListener("test",Lo,Lo),window.removeEventListener("test",Lo,Lo)}catch{of=!1}var Ga=null,lf=null,Jl=null;function Rm(){if(Jl)return Jl;var t,n=lf,a=n.length,r,u="value"in Ga?Ga.value:Ga.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return Jl=u.slice(t,1<r?1-r:void 0)}function jl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function $l(){return!0}function Cm(){return!1}function Wn(t){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?$l:Cm,this.isPropagationStopped=Cm,this}return E(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=$l)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=$l)},persist:function(){},isPersistent:$l}),n}var Va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},tu=Wn(Va),Oo=E({},Va,{view:0,detail:0}),Qx=Wn(Oo),uf,cf,Po,eu=E({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Po&&(Po&&t.type==="mousemove"?(uf=t.screenX-Po.screenX,cf=t.screenY-Po.screenY):cf=uf=0,Po=t),uf)},movementY:function(t){return"movementY"in t?t.movementY:cf}}),wm=Wn(eu),Jx=E({},eu,{dataTransfer:0}),jx=Wn(Jx),$x=E({},Oo,{relatedTarget:0}),ff=Wn($x),tM=E({},Va,{animationName:0,elapsedTime:0,pseudoElement:0}),eM=Wn(tM),nM=E({},Va,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),iM=Wn(nM),aM=E({},Va,{data:0}),Dm=Wn(aM),sM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lM(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=oM[t])?!!n[t]:!1}function hf(){return lM}var uM=E({},Oo,{key:function(t){if(t.key){var n=sM[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=jl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?rM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hf,charCode:function(t){return t.type==="keypress"?jl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?jl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),cM=Wn(uM),fM=E({},eu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nm=Wn(fM),hM=E({},Va,{submitter:0}),dM=Wn(hM),pM=E({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hf}),mM=Wn(pM),gM=E({},Va,{propertyName:0,elapsedTime:0,pseudoElement:0}),_M=Wn(gM),vM=E({},eu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),SM=Wn(vM),xM=E({},Va,{newState:0,oldState:0,source:0}),MM=Wn(xM),yM=[9,13,27,32],df=da&&"CompositionEvent"in window,Io=null;da&&"documentMode"in document&&(Io=document.documentMode);var EM=da&&"TextEvent"in window&&!Io,Um=da&&(!df||Io&&8<Io&&11>=Io),Lm=" ",Om=!1;function Pm(t,n){switch(t){case"keyup":return yM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Im(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var _r=!1;function TM(t,n){switch(t){case"compositionend":return Im(n);case"keypress":return n.which!==32?null:(Om=!0,Lm);case"textInput":return t=n.data,t===Lm&&Om?null:t;default:return null}}function bM(t,n){if(_r)return t==="compositionend"||!df&&Pm(t,n)?(t=Rm(),Jl=lf=Ga=null,_r=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Um&&n.locale!=="ko"?null:n.data;default:return null}}var AM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!AM[t.type]:n==="textarea"}function Bm(t,n,a,r){mr?gr?gr.push(r):gr=[r]:mr=r,n=nc(n,"onChange"),0<n.length&&(a=new tu("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var zo=null,Bo=null;function RM(t){b_(t,0)}function nu(t){var n=se(t);if(Si(n))return t}function Fm(t,n){if(t==="change")return n}var Hm=!1;if(da){var pf;if(da){var mf="oninput"in document;if(!mf){var Gm=document.createElement("div");Gm.setAttribute("oninput","return;"),mf=typeof Gm.oninput=="function"}pf=mf}else pf=!1;Hm=pf&&(!document.documentMode||9<document.documentMode)}function Vm(){zo&&(zo.detachEvent("onpropertychange",km),Bo=zo=null)}function km(t){if(t.propertyName==="value"&&nu(Bo)){var n=[];Bm(n,Bo,t,sf(t)),Am(RM,n)}}function CM(t,n,a){t==="focusin"?(Vm(),zo=n,Bo=a,zo.attachEvent("onpropertychange",km)):t==="focusout"&&Vm()}function wM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return nu(Bo)}function DM(t,n){if(t==="click")return nu(n)}function NM(t,n){if(t==="input"||t==="change")return nu(n)}function UM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var oi=typeof Object.is=="function"?Object.is:UM;function Fo(t,n){if(oi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Y.call(n,u)||!oi(t[u],n[u]))return!1}return!0}function gf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Xm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Wm(t,n){var a=Xm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Xm(a)}}function qm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?qm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Ym(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=gf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=gf(t.document)}return n}function _f(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var LM=da&&"documentMode"in document&&11>=document.documentMode,vr=null,vf=null,Ho=null,Sf=!1;function Zm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Sf||vr==null||vr!==gf(r)||(r=vr,"selectionStart"in r&&_f(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ho&&Fo(Ho,r)||(Ho=r,r=nc(vf,"onSelect"),0<r.length&&(n=new tu("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=vr)))}function Cs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Sr={animationend:Cs("Animation","AnimationEnd"),animationiteration:Cs("Animation","AnimationIteration"),animationstart:Cs("Animation","AnimationStart"),transitionrun:Cs("Transition","TransitionRun"),transitionstart:Cs("Transition","TransitionStart"),transitioncancel:Cs("Transition","TransitionCancel"),transitionend:Cs("Transition","TransitionEnd")},xf={},Km={};da&&(Km=document.createElement("div").style,"AnimationEvent"in window||(delete Sr.animationend.animation,delete Sr.animationiteration.animation,delete Sr.animationstart.animation),"TransitionEvent"in window||delete Sr.transitionend.transition);function ws(t){if(xf[t])return xf[t];if(!Sr[t])return t;var n=Sr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Km)return xf[t]=n[a];return t}var Qm=ws("animationend"),Jm=ws("animationiteration"),jm=ws("animationstart"),OM=ws("transitionrun"),PM=ws("transitionstart"),IM=ws("transitioncancel"),$m=ws("transitionend"),t0=new Map,Mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Mf.push("scrollEnd");function Oi(t,n){t0.set(t,n),Ue(n,[t])}var zM=0;function pa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Bi.identifierPrefix;var a=zM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function e0(t){if(t==null||typeof t=="string")return t;var n=null,a=Fr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ma(t,n){return t=e0(t),n=e0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var iu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Mi=[],xr=0,yf=0;function au(){for(var t=xr,n=yf=xr=0;n<t;){var a=Mi[n];Mi[n++]=null;var r=Mi[n];Mi[n++]=null;var u=Mi[n];Mi[n++]=null;var f=Mi[n];if(Mi[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&n0(a,u,f)}}function su(t,n,a,r){Mi[xr++]=t,Mi[xr++]=n,Mi[xr++]=a,Mi[xr++]=r,yf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Ef(t,n,a,r){return su(t,n,a,r),ru(t)}function Ds(t,n){return su(t,null,null,n),ru(t)}function n0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-qt(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function ru(t){if(50<ll)throw ll=0,Ku=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Mr={};function BM(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,n,a,r){return new BM(t,n,a,r)}function Tf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ga(t,n){var a=t.alternate;return a===null?(a=$n(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function i0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function ou(t,n,a,r,u,f){var _=0;if(r=t,typeof r=="function")Tf(r)&&(_=1);else if(typeof r=="string")_=hE(t,a,Qe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case yt:return t=$n(31,a,n,u),t.elementType=yt,t.lanes=f,t;case W:return Ns(a.children,u,f,n);case tt:_=8,u|=24;break;case ut:return t=$n(12,a,n,u|2),t.elementType=ut,t.lanes=f,t;case V:return t=$n(13,a,n,u),t.elementType=V,t.lanes=f,t;case K:return t=$n(19,a,n,u),t.elementType=K,t.lanes=f,t;case Gt:case U:return t=u|32,t=$n(30,a,n,t),t.elementType=U,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case it:_=10;break t;case G:_=9;break t;case q:_=11;break t;case Z:_=14;break t;case ct:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=$n(_,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Ns(t,n,a,r){return t=$n(7,t,r,n),t.lanes=a,t}function bf(t,n,a){return t=$n(6,t,null,n),t.lanes=a,t}function a0(t){var n=$n(18,null,null,0);return n.stateNode=t,n}function Af(t,n,a){return n=$n(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var s0=new WeakMap;function yi(t,n){if(typeof t=="object"&&t!==null){var a=s0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:b(n)},s0.set(t,n),n)}return{value:t,source:n,stack:b(n)}}var yr=[],Er=0,lu=null,Go=0,Ei=[],Ti=0,ka=null,Zi=1,Ki="";function _a(t,n){yr[Er++]=Go,yr[Er++]=lu,lu=t,Go=n}function r0(t,n,a){Ei[Ti++]=Zi,Ei[Ti++]=Ki,Ei[Ti++]=ka,ka=t;var r=Zi;t=Ki;var u=32-qt(r)-1;r&=~(1<<u),a+=1;var f=32-qt(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Zi=1<<32-qt(n)+u|a<<u|r,Ki=f+t}else Zi=1<<f|a<<u|r,Ki=t}function uu(t){t.return!==null&&(_a(t,1),r0(t,1,0))}function Rf(t){for(;t===lu;)lu=yr[--Er],yr[Er]=null,Go=yr[--Er],yr[Er]=null;for(;t===ka;)ka=Ei[--Ti],Ei[Ti]=null,Ki=Ei[--Ti],Ei[Ti]=null,Zi=Ei[--Ti],Ei[Ti]=null}function o0(t,n){Ei[Ti++]=Zi,Ei[Ti++]=Ki,Ei[Ti++]=ka,Zi=n.id,Ki=n.overflow,ka=t}var Rn=null,tn=null,ye=!1,Xa=null,bi=!1,Cf=Error(s(519));function Wa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vo(yi(n,t)),Cf}function l0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[yn]=t,n[Ln]=r,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<cl.length;a++)Ae(cl[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),xm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),ym(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||w_(n.textContent,a)?(r.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),r.onScroll!=null&&Ae("scroll",n),r.onScrollEnd!=null&&Ae("scrollend",n),r.onClick!=null&&(n.onclick=Yi),n=!0):n=!1,n||Wa(t,!0)}function cu(t){for(Rn=t.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:Rn=Rn.return}}function Tr(t){if(t!==Rn)return!1;if(!ye)return cu(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||ad(t.type,t.memoizedProps)),a=!a),a&&tn&&Wa(t),cu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));tn=Z_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));tn=Z_(t)}else n===27?(n=tn,os(t.type)?(t=dd,dd=null,tn=t):tn=n):tn=Rn?Ri(t.stateNode.nextSibling):null;return!0}function Us(){tn=Rn=null,ye=!1}function wf(){var t=Xa;return t!==null&&(ni===null?ni=t:ni.push.apply(ni,t),Xa=null),t}function Vo(t){Xa===null?Xa=[t]:Xa.push(t)}var Df=Ne(null),Ls=null,va=null;function qa(t,n,a){ie(Df,n._currentValue),n._currentValue=a}function Sa(t){t._currentValue=Df.current,Te(Df)}function fu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Nf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=u;for(var B=0;B<n.length;B++)if(A.context===n[B]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),fu(f.return,a,t),r||(_=null);break t}f=A.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),fu(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),fu(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Os(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var A=u.type;oi(u.pendingProps.value,_.value)||(t!==null?t.push(A):t=[A])}}else if(u===fn.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Kr):t=[Kr])}u=u.return}return t!==null&&Nf(n,t,a,r),n.flags|=262144,t!==null}function hu(t){for(t=t.firstContext;t!==null;){if(!oi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ps(t){Ls=t,va=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function On(t){return u0(Ls,t)}function du(t,n){return Ls===null&&Ps(t),u0(t,n)}function u0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},va===null){if(t===null)throw Error(s(308));va=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else va=va.next=n;return a}var FM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},HM=o.unstable_scheduleCallback,GM=o.unstable_NormalPriority,_n={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Uf(){return{controller:new FM,data:new Map,refCount:0}}function ko(t){t.refCount--,t.refCount===0&&HM(GM,function(){t.controller.abort()})}function c0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Xo=null;function VM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Wo=null,Lf=0,Is=0,br=null;function kM(t,n){if(Wo===null){var a=Wo=[];Lf=0,Is=Kh(),br={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Lf++,n.then(f0,f0),n}function f0(){if(--Lf===0&&(Xo=null,Wo!==null)){br!==null&&(br.status="fulfilled");var t=Wo;Wo=null,Is=0,br=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function XM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var h0=Tt.S;Tt.S=function(t,n){if(a_=pt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&kM(t,n),Xo!==null)for(var a=kr;a!==null;)c0(a,Xo),a=a.next;if(a=t.types,a!==null){for(var r=kr;r!==null;)c0(r,a),r=r.next;if(Is!==0){r=Xo,r===null&&(r=Xo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}h0!==null&&h0(t,n)};var zs=Ne(null);function Of(){var t=zs.current;return t!==null?t:je.pooledCache}function pu(t,n){n===null?ie(zs,zs.current):ie(zs,n.pool)}function d0(){var t=Of();return t===null?null:{parent:_n._currentValue,pool:t}}var Ar=Error(s(460)),Pf=Error(s(474)),mu=Error(s(542)),gu={then:function(){}};function p0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function m0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Yi,Yi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,_0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Yi,Yi);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,_0(t),t}throw Fs=n,Ar}}function Bs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fs=a,Ar):a}}var Fs=null;function g0(){if(Fs===null)throw Error(s(459));var t=Fs;return Fs=null,t}function _0(t){if(t===Ar||t===mu)throw Error(s(483))}var Rr=null,qo=0;function _u(t){var n=qo;return qo+=1,Rr===null&&(Rr=[]),m0(Rr,t,n)}function Ya(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function vu(t,n){throw n.$$typeof===N?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function v0(t){function n($,X){if(t){var nt=$.deletions;nt===null?($.deletions=[X],$.flags|=16):nt.push(X)}}function a($,X){if(!t)return null;for(;X!==null;)n($,X),X=X.sibling;return null}function r($){for(var X=new Map;$!==null;)$.key===null?X.set($.index,$):X.set($.key,$),$=$.sibling;return X}function u($,X){return $=ga($,X),$.index=0,$.sibling=null,$}function f($,X,nt){return $.index=nt,t?(nt=$.alternate,nt!==null?(nt=nt.index,nt<X?($.flags|=2,X):nt):($.flags|=134217730,X)):($.flags|=1048576,X)}function _($){return t&&$.alternate===null&&($.flags|=134217730),$}function A($,X,nt,xt){return X===null||X.tag!==6?(X=bf(nt,$.mode,xt),X.return=$,X):(X=u(X,nt),X.return=$,X)}function B($,X,nt,xt){var Yt=nt.type;return Yt===W?($=lt($,X,nt.props.children,xt,nt.key),Ya($,nt),$):X!==null&&(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===ct&&Bs(Yt)===X.type)?(X=u(X,nt.props),Ya(X,nt),X.return=$,X):(X=ou(nt.type,nt.key,nt.props,null,$.mode,xt),Ya(X,nt),X.return=$,X)}function et($,X,nt,xt){return X===null||X.tag!==4||X.stateNode.containerInfo!==nt.containerInfo||X.stateNode.implementation!==nt.implementation?(X=Af(nt,$.mode,xt),X.return=$,X):(X=u(X,nt.children||[]),X.return=$,X)}function lt($,X,nt,xt,Yt){return X===null||X.tag!==7?(X=Ns(nt,$.mode,xt,Yt),X.return=$,X):(X=u(X,nt),X.return=$,X)}function Mt($,X,nt){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=bf(""+X,$.mode,nt),X.return=$,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case j:return nt=ou(X.type,X.key,X.props,null,$.mode,nt),Ya(nt,X),nt.return=$,nt;case H:return X=Af(X,$.mode,nt),X.return=$,X;case ct:return X=Bs(X),Mt($,X,nt)}if(ee(X)||At(X))return X=Ns(X,$.mode,nt,null),X.return=$,X;if(typeof X.then=="function")return Mt($,_u(X),nt);if(X.$$typeof===it)return Mt($,du($,X),nt);vu($,X)}return null}function Q($,X,nt,xt){var Yt=X!==null?X.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Yt!==null?null:A($,X,""+nt,xt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case j:return nt.key===Yt?B($,X,nt,xt):null;case H:return nt.key===Yt?et($,X,nt,xt):null;case ct:return nt=Bs(nt),Q($,X,nt,xt)}if(ee(nt)||At(nt))return Yt!==null?null:lt($,X,nt,xt,null);if(typeof nt.then=="function")return Q($,X,_u(nt),xt);if(nt.$$typeof===it)return Q($,X,du($,nt),xt);vu($,nt)}return null}function rt($,X,nt,xt,Yt){if(typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint")return $=$.get(nt)||null,A(X,$,""+xt,Yt);if(typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case j:return $=$.get(xt.key===null?nt:xt.key)||null,B(X,$,xt,Yt);case H:return $=$.get(xt.key===null?nt:xt.key)||null,et(X,$,xt,Yt);case ct:return xt=Bs(xt),rt($,X,nt,xt,Yt)}if(ee(xt)||At(xt))return $=$.get(nt)||null,lt(X,$,xt,Yt,null);if(typeof xt.then=="function")return rt($,X,nt,_u(xt),Yt);if(xt.$$typeof===it)return rt($,X,nt,du(X,xt),Yt);vu(X,xt)}return null}function Vt($,X,nt,xt){for(var Yt=null,De=null,ne=X,re=X=0,xn=null;ne!==null&&re<nt.length;re++){ne.index>re?(xn=ne,ne=null):xn=ne.sibling;var Pe=Q($,ne,nt[re],xt);if(Pe===null){ne===null&&(ne=xn);break}t&&ne&&Pe.alternate===null&&n($,ne),X=f(Pe,X,re),De===null?Yt=Pe:De.sibling=Pe,De=Pe,ne=xn}if(re===nt.length)return a($,ne),ye&&_a($,re),Yt;if(ne===null){for(;re<nt.length;re++)ne=Mt($,nt[re],xt),ne!==null&&(X=f(ne,X,re),De===null?Yt=ne:De.sibling=ne,De=ne);return ye&&_a($,re),Yt}for(ne=r(ne);re<nt.length;re++)xn=rt(ne,$,re,nt[re],xt),xn!==null&&(t&&(Pe=xn.alternate,Pe!==null&&ne.delete(Pe.key===null?re:Pe.key)),X=f(xn,X,re),De===null?Yt=xn:De.sibling=xn,De=xn);return t&&ne.forEach(function(hs){return n($,hs)}),ye&&_a($,re),Yt}function Jt($,X,nt,xt){if(nt==null)throw Error(s(151));for(var Yt=null,De=null,ne=X,re=X=0,xn=null,Pe=nt.next();ne!==null&&!Pe.done;re++,Pe=nt.next()){ne.index>re?(xn=ne,ne=null):xn=ne.sibling;var hs=Q($,ne,Pe.value,xt);if(hs===null){ne===null&&(ne=xn);break}t&&ne&&hs.alternate===null&&n($,ne),X=f(hs,X,re),De===null?Yt=hs:De.sibling=hs,De=hs,ne=xn}if(Pe.done)return a($,ne),ye&&_a($,re),Yt;if(ne===null){for(;!Pe.done;re++,Pe=nt.next())Pe=Mt($,Pe.value,xt),Pe!==null&&(X=f(Pe,X,re),De===null?Yt=Pe:De.sibling=Pe,De=Pe);return ye&&_a($,re),Yt}for(ne=r(ne);!Pe.done;re++,Pe=nt.next())Pe=rt(ne,$,re,Pe.value,xt),Pe!==null&&(t&&(xn=Pe.alternate,xn!==null&&ne.delete(xn.key===null?re:xn.key)),X=f(Pe,X,re),De===null?Yt=Pe:De.sibling=Pe,De=Pe);return t&&ne.forEach(function(TE){return n($,TE)}),ye&&_a($,re),Yt}function ve($,X,nt,xt){if(typeof nt=="object"&&nt!==null&&nt.type===W&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case j:t:{for(var Yt=nt.key;X!==null;){if(X.key===Yt){if(Yt=nt.type,Yt===W){if(X.tag===7){a($,X.sibling),xt=u(X,nt.props.children),Ya(xt,nt),xt.return=$,$=xt;break t}}else if(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===ct&&Bs(Yt)===X.type){a($,X.sibling),xt=u(X,nt.props),Ya(xt,nt),xt.return=$,$=xt;break t}a($,X);break}else n($,X);X=X.sibling}nt.type===W?(xt=Ns(nt.props.children,$.mode,xt,nt.key),Ya(xt,nt),xt.return=$,$=xt):(xt=ou(nt.type,nt.key,nt.props,null,$.mode,xt),Ya(xt,nt),xt.return=$,$=xt)}return _($);case H:t:{for(Yt=nt.key;X!==null;){if(X.key===Yt)if(X.tag===4&&X.stateNode.containerInfo===nt.containerInfo&&X.stateNode.implementation===nt.implementation){a($,X.sibling),xt=u(X,nt.children||[]),xt.return=$,$=xt;break t}else{a($,X);break}else n($,X);X=X.sibling}xt=Af(nt,$.mode,xt),xt.return=$,$=xt}return _($);case ct:return nt=Bs(nt),ve($,X,nt,xt)}if(ee(nt))return Vt($,X,nt,xt);if(At(nt)){if(Yt=At(nt),typeof Yt!="function")throw Error(s(150));return nt=Yt.call(nt),Jt($,X,nt,xt)}if(typeof nt.then=="function")return ve($,X,_u(nt),xt);if(nt.$$typeof===it)return ve($,X,du($,nt),xt);vu($,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,X!==null&&X.tag===6?(a($,X.sibling),xt=u(X,nt),xt.return=$,$=xt):(a($,X),xt=bf(nt,$.mode,xt),xt.return=$,$=xt),_($)):a($,X)}return function($,X,nt,xt){try{qo=0;var Yt=ve($,X,nt,xt);return Rr=null,Yt}catch(ne){if(ne===Ar||ne===mu)throw ne;var De=$n(29,ne,null,$.mode);return De.lanes=xt,De.return=$,De}}}var Hs=v0(!0),S0=v0(!1),Za=!1;function If(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ka(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Qa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ge&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=ru(t),n0(t,null,a),n}return su(t,r,n,a),ru(t)}function Yo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,wo(t,a)}}function Bf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Ff=!1;function Zo(){if(Ff){var t=br;if(t!==null)throw t}}function Ko(t,n,a,r){Ff=!1;var u=t.updateQueue;Za=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var B=A,et=B.next;B.next=null,_===null?f=et:_.next=et,_=B;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,A=lt.lastBaseUpdate,A!==_&&(A===null?lt.firstBaseUpdate=et:A.next=et,lt.lastBaseUpdate=B))}if(f!==null){var Mt=u.baseState;_=0,lt=et=B=null,A=f;do{var Q=A.lane&-536870913,rt=Q!==A.lane;if(rt?(we&Q)===Q:(r&Q)===Q){Q!==0&&Q===Is&&(Ff=!0),lt!==null&&(lt=lt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Vt=t,Jt=A;Q=n;var ve=a;switch(Jt.tag){case 1:if(Vt=Jt.payload,typeof Vt=="function"){Mt=Vt.call(ve,Mt,Q);break t}Mt=Vt;break t;case 3:Vt.flags=Vt.flags&-65537|128;case 0:if(Vt=Jt.payload,Q=typeof Vt=="function"?Vt.call(ve,Mt,Q):Vt,Q==null)break t;Mt=E({},Mt,Q);break t;case 2:Za=!0}}Q=A.callback,Q!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=u.callbacks,rt===null?u.callbacks=[Q]:rt.push(Q))}else rt={lane:Q,tag:A.tag,payload:A.payload,callback:A.callback,next:null},lt===null?(et=lt=rt,B=Mt):lt=lt.next=rt,_|=Q;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;rt=A,A=rt.next,rt.next=null,u.lastBaseUpdate=rt,u.shared.pending=null}}while(!0);lt===null&&(B=Mt),u.baseState=B,u.firstBaseUpdate=et,u.lastBaseUpdate=lt,f===null&&(u.shared.lanes=0),is|=_,t.lanes=_,t.memoizedState=Mt}}function x0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function M0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)x0(a[t],n)}var Ja=Ne(null),Su=Ne(0);function y0(t,n){t=Ta,ie(Su,t),ie(Ja,n),Ta=t|n.baseLanes}function Hf(){ie(Su,Ta),ie(Ja,Ja.current)}function Gf(){Ta=Su.current,Te(Ja),Te(Su)}var Pn=Ne(null),Gn=null;function ja(t){var n=t.alternate;ie(In,In.current&1),ie(Pn,t),Gn===null&&(n===null||Ja.current!==null||n.memoizedState!==null)&&(Gn=t)}function Vf(t){ie(In,In.current),ie(Pn,t),Gn===null&&(Gn=t)}function E0(t){t.tag===22?(ie(In,In.current),ie(Pn,t),Gn===null&&(Gn=t)):$a()}function $a(){ie(In,In.current),ie(Pn,Pn.current)}function li(t){Te(Pn),Gn===t&&(Gn=null),Te(In)}var In=Ne(0);function Qo(t,n){ie(Pn,Pn.current),ie(In,n)}function kf(t){Te(In),Te(Pn),Gn===t&&(Gn=null)}function xu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||fd(a)||hd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var xa=0,_e=null,Je=null,vn=null,Mu=!1,Cr=!1,Gs=!1,yu=0,Jo=0,wr=null,WM=0;function dn(){throw Error(s(321))}function Xf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!oi(t[a],n[a]))return!1;return!0}function Wf(t,n,a,r,u,f){return xa=f,_e=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?rg:og,Gs=!1,f=a(r,u),Gs=!1,Cr&&(f=b0(n,a,r,u)),T0(t),f}function T0(t){Tt.H=wu;var n=Je!==null&&Je.next!==null;if(xa=0,vn=Je=_e=null,Mu=!1,Jo=0,wr=null,n)throw Error(s(300));t===null||Sn||(t=t.dependencies,t!==null&&hu(t)&&(Sn=!0))}function b0(t,n,a,r){_e=t;var u=0;do{if(Cr&&(wr=null),Jo=0,Cr=!1,25<=u)throw Error(s(301));if(u+=1,vn=Je=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Tt.H=$M,f=n(a,r)}while(Cr);return f}function qM(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?jo(n):n,t=t.useState()[0],(Je!==null?Je.memoizedState:null)!==t&&(_e.flags|=1024),n}function qf(){var t=yu!==0;return yu=0,t}function Yf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Zf(t){if(Mu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Mu=!1}xa=0,vn=Je=_e=null,Cr=!1,Jo=yu=0,wr=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?_e.memoizedState=vn=t:vn=vn.next=t,vn}function gn(){if(Je===null){var t=_e.alternate;t=t!==null?t.memoizedState:null}else t=Je.next;var n=vn===null?_e.memoizedState:vn.next;if(n!==null)vn=n,Je=t;else{if(t===null)throw _e.alternate===null?Error(s(467)):Error(s(310));Je=t,t={memoizedState:Je.memoizedState,baseState:Je.baseState,baseQueue:Je.baseQueue,queue:Je.queue,next:null},vn===null?_e.memoizedState=vn=t:vn=vn.next=t}return vn}function Eu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(t){var n=Jo;return Jo+=1,wr===null&&(wr=[]),t=m0(wr,t,n),n=_e,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?rg:og),t}function Tu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return jo(t);if(t.$$typeof===J)return;if(t.$$typeof===it)return On(t)}throw Error(s(438,String(t)))}function Kf(t){var n=null,a=_e.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=_e.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Eu(),_e.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=$t;return n.index++,a}function Ma(t,n){return typeof n=="function"?n(t):n}function bu(t){var n=gn();return Qf(n,Je,t)}function Qf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var A=_=null,B=null,et=n,lt=!1;do{var Mt=et.lane&-536870913;if(Mt!==et.lane?(we&Mt)===Mt:(xa&Mt)===Mt){var Q=et.revertLane;if(Q===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null}),Mt===Is&&(lt=!0);else if((xa&Q)===Q){et=et.next,Q===Is&&(lt=!0);continue}else Mt={lane:0,revertLane:et.revertLane,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},B===null?(A=B=Mt,_=f):B=B.next=Mt,_e.lanes|=Q,is|=Q;Mt=et.action,Gs&&a(f,Mt),f=et.hasEagerState?et.eagerState:a(f,Mt)}else Q={lane:Mt,revertLane:et.revertLane,gesture:et.gesture,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},B===null?(A=B=Q,_=f):B=B.next=Q,_e.lanes|=Mt,is|=Mt;et=et.next}while(et!==null&&et!==n);if(B===null?_=f:B.next=A,!oi(f,t.memoizedState)&&(Sn=!0,lt&&(a=br,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=B,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Jf(t){var n=gn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);oi(f,n.memoizedState)||(Sn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function A0(t,n,a){var r=_e,u=gn(),f=ye;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!oi((Je||u).memoizedState,a);if(_&&(u.memoizedState=a,Sn=!0),u=u.queue,th(w0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||_||vn!==null&&(vn.memoizedState.tag&1)!==0,Dr(t?9:8,{destroy:void 0},C0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,je===null)throw Error(s(349));f||(xa&127)!==0||R0(r,n,a)}return a}function R0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=_e.updateQueue,n===null?(n=Eu(),_e.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function C0(t,n,a,r){n.value=a,n.getSnapshot=r,D0(n)&&N0(t)}function w0(t,n,a){return a(function(){D0(n)&&N0(t)})}function D0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!oi(t,a)}catch{return!0}}function N0(t){var n=Ds(t,2);n!==null&&ii(n,t,2)}function jf(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Gs){Ct(!0);try{a()}finally{Ct(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:t},n}function U0(t,n,a,r){return t.baseState=a,Qf(t,Je,typeof r=="function"?r:Ma)}function YM(t,n,a,r,u){if(Cu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};Tt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,L0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function L0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=Tt.T,_={};_.types=f!==null?f.types:null,Tt.T=_;try{var A=a(u,r),B=Tt.S;B!==null&&B(_,A),O0(t,n,A)}catch(et){$f(t,n,et)}finally{f!==null&&_.types!==null&&(f.types=_.types),Tt.T=f}}else try{f=a(u,r),O0(t,n,f)}catch(et){$f(t,n,et)}}function O0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){P0(t,n,r)},function(r){return $f(t,n,r)}):P0(t,n,a)}function P0(t,n,a){n.status="fulfilled",n.value=a,I0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,L0(t,a)))}function $f(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,I0(n),n=n.next;while(n!==r)}t.action=null}function I0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function z0(t,n){return n}function B0(t,n){if(ye){var a=je.formState;if(a!==null){t:{var r=_e;if(ye){if(tn){e:{for(var u=tn,f=bi;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ri(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){tn=Ri(u.nextSibling),r=u.data==="F!";break t}}Wa(r)}r=!1}r&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:z0,lastRenderedState:n},a.queue=r,a=ig.bind(null,_e,r),r.dispatch=a,r=jf(!1),f=sh.bind(null,_e,!1,r.queue),r=qn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=YM.bind(null,_e,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function F0(t){var n=gn();return H0(n,Je,t)}function H0(t,n,a){if(n=Qf(t,n,z0)[0],t=bu(Ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=jo(n)}catch(_){throw _===Ar?mu:_}else r=n;n=gn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(_e.flags|=2048,Dr(9,{destroy:void 0},ZM.bind(null,u,a),null)),[r,f,t]}function ZM(t,n){t.action=n}function G0(t){var n=gn(),a=Je;if(a!==null)return H0(n,a,t);gn(),n=n.memoizedState,a=gn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Dr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=_e.updateQueue,n===null&&(n=Eu(),_e.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function V0(){return gn().memoizedState}function Au(t,n,a,r){var u=qn();_e.flags|=t,u.memoizedState=Dr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Ru(t,n,a,r){var u=gn();r=r===void 0?null:r;var f=u.memoizedState.inst;Je!==null&&r!==null&&Xf(r,Je.memoizedState.deps)?u.memoizedState=Dr(n,f,a,r):(_e.flags|=t,u.memoizedState=Dr(1|n,f,a,r))}function k0(t,n){Au(8390656,8,t,n)}function th(t,n){Ru(2048,8,t,n)}function KM(t){_e.flags|=4;var n=_e.updateQueue;if(n===null)n=Eu(),_e.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function X0(t){var n=gn().memoizedState;return KM({ref:n,nextImpl:t}),function(){if((Ge&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function W0(t,n){return Ru(4,2,t,n)}function q0(t,n){return Ru(4,4,t,n)}function Y0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Z0(t,n,a){a=a!=null?a.concat([t]):null,Ru(4,4,Y0.bind(null,n,t),a)}function eh(){}function K0(t,n){var a=gn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Xf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Q0(t,n){var a=gn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Xf(n,r[1]))return r[0];if(r=t(),Gs){Ct(!0);try{t()}finally{Ct(!1)}}return a.memoizedState=[r,n],r}function nh(t,n,a){return a===void 0||(xa&1073741824)!==0&&(we&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=r_(),_e.lanes|=t,is|=t,a)}function J0(t,n,a,r){return oi(a,n)?a:Ja.current!==null?(t=nh(t,a,r),oi(t,n)||(Sn=!0),t):(xa&106)===0||(xa&1073741824)!==0&&(we&261930)===0?(Sn=!0,t.memoizedState=a):(t=r_(),_e.lanes|=t,is|=t,n)}function j0(t,n,a,r,u){var f=Ft.p;Ft.p=f!==0&&8>f?f:8;var _=Tt.T,A={};A.types=_!==null?_.types:null,Tt.T=A,sh(t,!1,n,a);try{var B=u(),et=Tt.S;if(et!==null&&et(A,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var lt=XM(B,r);$o(t,n,lt,hi(t))}else $o(t,n,r,hi(t))}catch(Mt){$o(t,n,{then:function(){},status:"rejected",reason:Mt},hi())}finally{Ft.p=f,_!==null&&A.types!==null&&(_.types=A.types),Tt.T=_}}function QM(){}function ih(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=$0(t).queue;j0(t,u,n,ge,a===null?QM:function(){return tg(t),a(r)})}function $0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ge,baseState:ge,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:ge},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function tg(t){var n=$0(t);n.next===null&&(n=t.alternate.memoizedState),$o(t,n.next.queue,{},hi())}function ah(){return On(Kr)}function eg(){return gn().memoizedState}function ng(){return gn().memoizedState}function JM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=hi();t=Ka(a);var r=Qa(n,t,a);r!==null&&(ii(r,n,a),Yo(r,n,a)),n={cache:Uf()},t.payload=n;return}n=n.return}}function jM(t,n,a){var r=hi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Cu(t)?ag(n,a):(a=Ef(t,n,a,r),a!==null&&(ii(a,t,r),sg(a,n,r)))}function ig(t,n,a){var r=hi();$o(t,n,a,r)}function $o(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Cu(t))ag(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,A=f(_,a);if(u.hasEagerState=!0,u.eagerState=A,oi(A,_))return su(t,n,u,0),je===null&&au(),!1}catch{}if(a=Ef(t,n,u,r),a!==null)return ii(a,t,r),sg(a,n,r),!0}return!1}function sh(t,n,a,r){if(r={lane:2,revertLane:Kh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Cu(t)){if(n)throw Error(s(479))}else n=Ef(t,a,r,2),n!==null&&ii(n,t,2)}function Cu(t){var n=t.alternate;return t===_e||n!==null&&n===_e}function ag(t,n){Cr=Mu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function sg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,wo(t,a)}}var wu={readContext:On,use:Tu,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useLayoutEffect:dn,useInsertionEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useSyncExternalStore:dn,useId:dn,useHostTransitionStatus:dn,useFormState:dn,useActionState:dn,useOptimistic:dn,useMemoCache:dn,useCacheRefresh:dn,useEffectEvent:dn},rg={readContext:On,use:Tu,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:On,useEffect:k0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Au(4194308,4,Y0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Au(4194308,4,t,n)},useInsertionEffect:function(t,n){Au(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var r=t();if(Gs){Ct(!0);try{t()}finally{Ct(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=qn();if(a!==void 0){var u=a(n);if(Gs){Ct(!0);try{a(n)}finally{Ct(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=jM.bind(null,_e,t),[r.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=jf(t);var n=t.queue,a=ig.bind(null,_e,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:eh,useDeferredValue:function(t,n){var a=qn();return nh(a,t,n)},useTransition:function(){var t=jf(!1);return t=j0.bind(null,_e,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=_e,u=qn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),je===null)throw Error(s(349));(we&127)!==0||R0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,k0(w0.bind(null,r,f,t),[t]),r.flags|=2048,Dr(9,{destroy:void 0},C0.bind(null,r,f,a,n),null),a},useId:function(){var t=qn(),n=je.identifierPrefix;if(ye){var a=Ki,r=Zi;a=(r&~(1<<32-qt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=yu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=WM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:ah,useFormState:B0,useActionState:B0,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=sh.bind(null,_e,!0,a),a.dispatch=n,[t,n]},useMemoCache:Kf,useCacheRefresh:function(){return qn().memoizedState=JM.bind(null,_e)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((Ge&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},og={readContext:On,use:Tu,useCallback:K0,useContext:On,useEffect:th,useImperativeHandle:Z0,useInsertionEffect:W0,useLayoutEffect:q0,useMemo:Q0,useReducer:bu,useRef:V0,useState:function(){return bu(Ma)},useDebugValue:eh,useDeferredValue:function(t,n){var a=gn();return J0(a,Je.memoizedState,t,n)},useTransition:function(){var t=bu(Ma)[0],n=gn().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:A0,useId:eg,useHostTransitionStatus:ah,useFormState:F0,useActionState:F0,useOptimistic:function(t,n){var a=gn();return U0(a,Je,t,n)},useMemoCache:Kf,useCacheRefresh:ng,useEffectEvent:X0},$M={readContext:On,use:Tu,useCallback:K0,useContext:On,useEffect:th,useImperativeHandle:Z0,useInsertionEffect:W0,useLayoutEffect:q0,useMemo:Q0,useReducer:Jf,useRef:V0,useState:function(){return Jf(Ma)},useDebugValue:eh,useDeferredValue:function(t,n){var a=gn();return Je===null?nh(a,t,n):J0(a,Je.memoizedState,t,n)},useTransition:function(){var t=Jf(Ma)[0],n=gn().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:A0,useId:eg,useHostTransitionStatus:ah,useFormState:G0,useActionState:G0,useOptimistic:function(t,n){var a=gn();return Je!==null?U0(a,Je,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Kf,useCacheRefresh:ng,useEffectEvent:X0};function rh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:E({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var oh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=hi(),u=Ka(r);u.payload=n,a!=null&&(u.callback=a),n=Qa(t,u,r),n!==null&&(ii(n,t,r),Yo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=hi(),u=Ka(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Qa(t,u,r),n!==null&&(ii(n,t,r),Yo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=hi(),r=Ka(a);r.tag=2,n!=null&&(r.callback=n),n=Qa(t,r,a),n!==null&&(ii(n,t,a),Yo(n,t,a))}};function lg(t,n,a,r,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!Fo(a,r)||!Fo(u,f):!0}function ug(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&oh.enqueueReplaceState(n,n.state,null)}function Vs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=E({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function cg(t){iu(t)}function fg(t){console.error(t)}function hg(t){iu(t)}function Du(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function dg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function lh(t,n,a){return a=Ka(a),a.tag=3,a.payload={element:null},a.callback=function(){Du(t,n)},a}function pg(t){return t=Ka(t),t.tag=3,t}function mg(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){dg(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){dg(n,a,r),typeof u!="function"&&(as===null?as=new Set([this]):as.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function ty(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Os(n,a,u,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Ju():a.alternate===null&&pn===0&&(pn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===gu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),qh(t,r,u)),!1;case 22:return a.flags|=65536,r===gu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),qh(t,r,u)),!1}throw Error(s(435,a.tag))}return qh(t,r,u),Ju(),!1}if(ye)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Cf&&(t=Error(s(422),{cause:r}),Vo(yi(t,a)))):(r!==Cf&&(n=Error(s(423),{cause:r}),Vo(yi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=yi(r,a),u=lh(t.stateNode,r,u),Bf(t,u),pn!==4&&(pn=2)),!1;var f=Error(s(520),{cause:r});if(f=yi(f,a),ol===null?ol=[f]:ol.push(f),pn!==4&&(pn=2),n===null)return!0;r=yi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=lh(a.stateNode,r,t),Bf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(as===null||!as.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=pg(u),mg(u,t,a,r),Bf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var uh=Error(s(461)),Sn=!1;function En(t,n,a,r){n.child=t===null?S0(n,null,a,r):Hs(n,t.child,a,r)}function gg(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var A in r)A!=="ref"&&(_[A]=r[A])}else _=r;return Ps(n),r=Wf(t,n,a,_,f,u),A=qf(),t!==null&&!Sn?(Yf(t,n,u),ya(t,n,u)):(ye&&A&&uu(n),n.flags|=1,En(t,n,r,u),n.child)}function _g(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!Tf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,vg(t,n,f,r,u)):(t=ou(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!_h(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Fo,a(_,r)&&t.ref===n.ref)return ya(t,n,u)}return n.flags|=1,t=ga(f,r),t.ref=n.ref,t.return=n,n.child=t}function vg(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(Fo(f,r)&&t.ref===n.ref)if(Sn=!1,n.pendingProps=r=f,_h(t,u))(t.flags&131072)!==0&&(Sn=!0);else return n.lanes=t.lanes,ya(t,n,u)}return ch(t,n,a,r,u)}function Sg(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return xg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&pu(n,f!==null?f.cachePool:null),f!==null?y0(n,f):Hf(),E0(n);else return r=n.lanes=536870912,xg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(pu(n,f.cachePool),y0(n,f),$a(),n.memoizedState=null):(t!==null&&pu(n,null),Hf(),$a());return En(t,n,u,a),n.child}function tl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function xg(t,n,a,r,u){var f=Of();return f=f===null?null:{parent:_n._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&pu(n,null),Hf(),E0(n),t!==null&&Os(t,n,r,!0),n.childLanes=u,null}function Nu(t,n){return n=Uu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Mg(t,n,a){return Hs(n,t.child,null,a),t=Nu(n,n.pendingProps),t.flags|=2,li(n),n.memoizedState=null,t}function ey(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(r.mode==="hidden")return t=Nu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},tl(null,t);if(Vf(n),(t=tn)?(t=Y_(t,bi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Zi,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=a0(t),a.return=n,n.child=a,Rn=n,tn=null)):t=null,t===null)throw Wa(n);return n.lanes=536870912,null}return Nu(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Vf(n),u)if(n.flags&256)n.flags&=-257,n=Mg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Sn||Os(t,n,a,!1),u=(a&t.childLanes)!==0,Sn||u){if(Ja.current===null){if(r=je,r!==null&&(_=Ha(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Ds(t,_),ii(r,t,_),uh;Ju()}n=Mg(t,n,a)}else t=f.treeContext,tn=Ri(_.nextSibling),Rn=n,ye=!0,Xa=null,bi=!1,t!==null&&o0(n,t),n=Nu(n,r),n.flags|=134221824;return n}return t=ga(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Nr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ch(t,n,a,r,u){return Ps(n),a=Wf(t,n,a,r,void 0,u),r=qf(),t!==null&&!Sn?(Yf(t,n,u),ya(t,n,u)):(ye&&r&&uu(n),n.flags|=1,En(t,n,a,u),n.child)}function yg(t,n,a,r,u,f){return Ps(n),n.updateQueue=null,a=b0(n,r,a,u),T0(t),r=qf(),t!==null&&!Sn?(Yf(t,n,f),ya(t,n,f)):(ye&&r&&uu(n),n.flags|=1,En(t,n,a,f),n.child)}function Eg(t,n,a,r,u){if(Ps(n),n.stateNode===null){var f=Mr,_=a.contextType;typeof _=="object"&&_!==null&&(f=On(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=oh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},If(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?On(_):Mr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(rh(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&oh.enqueueReplaceState(f,f.state,null),Ko(n,r,f,u),Zo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var A=n.memoizedProps,B=Vs(a,A);f.props=B;var et=f.context,lt=a.contextType;_=Mr,typeof lt=="object"&&lt!==null&&(_=On(lt));var Mt=a.getDerivedStateFromProps;lt=typeof Mt=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||et!==_)&&ug(n,f,r,_),Za=!1;var Q=n.memoizedState;f.state=Q,Ko(n,r,f,u),Zo(),et=n.memoizedState,A||Q!==et||Za?(typeof Mt=="function"&&(rh(n,a,Mt,r),et=n.memoizedState),(B=Za||lg(n,a,B,r,Q,et,_))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=et),f.props=r,f.state=et,f.context=_,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,zf(t,n),_=n.memoizedProps,lt=Vs(a,_),f.props=lt,Mt=n.pendingProps,Q=f.context,et=a.contextType,B=Mr,typeof et=="object"&&et!==null&&(B=On(et)),A=a.getDerivedStateFromProps,(et=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==Mt||Q!==B)&&ug(n,f,r,B),Za=!1,Q=n.memoizedState,f.state=Q,Ko(n,r,f,u),Zo();var rt=n.memoizedState;_!==Mt||Q!==rt||Za||t!==null&&t.dependencies!==null&&hu(t.dependencies)?(typeof A=="function"&&(rh(n,a,A,r),rt=n.memoizedState),(lt=Za||lg(n,a,lt,r,Q,rt,B)||t!==null&&t.dependencies!==null&&hu(t.dependencies))?(et||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,rt,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,rt,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=rt),f.props=r,f.state=rt,f.context=B,r=lt):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Nr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Hs(n,t.child,null,u),n.child=Hs(n,null,a,u)):En(t,n,a,u),n.memoizedState=f.state,t=n.child):t=ya(t,n,u),t}function Tg(t,n,a,r){return Us(),n.flags|=256,En(t,n,a,r),n.child}var fh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hh(t){return{baseLanes:t,cachePool:d0()}}function dh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=fi),t}function bg(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(In.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(u?ja(n):$a(),(t=tn)?(t=Y_(t,bi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Zi,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=a0(t),a.return=n,n.child=a,Rn=n,tn=null)):t=null,t===null)throw Wa(n);return hd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?($a(),u=n.mode,f=Uu({mode:"hidden",children:f},u),r=Ns(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=hh(a),r.childLanes=dh(t,_,a),n.memoizedState=fh,tl(null,r)):(ja(n),ph(n,f))}var A=t.memoizedState;if(A!==null){var B=A.dehydrated;if(B!==null)return ny(t,n,f,_,r,B,A,a)}return u?($a(),u=r.fallback,f=n.mode,A=t.child,B=A.sibling,r=ga(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,B!==null?u=ga(B,u):(u=Ns(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,tl(null,r),r=n.child,u=t.child.memoizedState,u===null?u=hh(a):(f=u.cachePool,f!==null?(A=_n._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=d0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=dh(t,_,a),n.memoizedState=fh,tl(t.child,r)):(ja(n),a=t.child,t=a.sibling,a=ga(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function ph(t,n){return n=Uu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Uu(t,n){return t=$n(22,t,null,n),t.lanes=0,t}function Lu(t,n,a){return Hs(n,t.child,null,a),t=ph(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function ny(t,n,a,r,u,f,_,A){if(a)return n.flags&256?(ja(n),n.flags&=-257,Lu(t,n,A)):n.memoizedState!==null?($a(),n.child=t.child,n.flags|=128,null):($a(),f=u.fallback,_=n.mode,u=Uu({mode:"visible",children:u.children},_),f=Ns(f,_,A,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Hs(n,t.child,null,A),u=n.child,u.memoizedState=hh(A),u.childLanes=dh(t,r,A),n.memoizedState=fh,tl(null,u));if(ja(n),hd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Vo({value:u,source:null,stack:null})),Lu(t,n,A)}if(Sn||Os(t,n,A,!1),r=(A&t.childLanes)!==0,Sn||r){if(Ja.current!==null)return Lu(t,n,A);if(r=je,r!==null&&(u=Ha(r,A),u!==0&&u!==_.retryLane))throw _.retryLane=u,Ds(t,u),ii(r,t,u),uh;return fd(f)||Ju(),Lu(t,n,A)}return fd(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,tn=Ri(f.nextSibling),Rn=n,ye=!0,Xa=null,bi=!1,t!==null&&o0(n,t),n=ph(n,u.children),n.flags|=134221824,n)}function Ag(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),fu(t.return,n,a)}function Rg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&xu(a)===null&&(n=t),t=t.sibling}return n}function Ou(t,n,a,r,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function mh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function gh(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=In.current;if(n.flags&128)return Qo(n,_),null;var A=(_&2)!==0;if(A?(_=_&1|2,n.flags|=128):_&=1,Qo(n,_),u==="backwards"&&t!==null?(mh(t),En(t,n,r,a),mh(t)):En(t,n,r,a),r=ye?Go:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ag(t,a,n);else if(t.tag===19)Ag(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=Rg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,mh(n)),Ou(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&xu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Ou(n,!0,a,null,f,r);break;case"together":Ou(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Rg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Ou(n,!1,u,a,f,r)}return n.child}function Cg(t,n,a){var r=n.pendingProps;return qa(n,n.type,r.value),En(t,n,r.children,a),n.child}function ya(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),is|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Os(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ga(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ga(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function _h(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&hu(t)))}function iy(t,n,a){switch(n.tag){case 3:mn(n,n.stateNode.containerInfo),qa(n,_n,t.memoizedState.cache),Us();break;case 27:case 5:Qt(n);break;case 4:mn(n,n.stateNode.containerInfo);break;case 10:qa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Vf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ja(n),n.flags|=128,null;r=Os(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?bg(t,n,a):(ja(n),t=ya(t,n,a),t!==null?t.sibling:null)}ja(n);break;case 19:if(n.flags&128)return gh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Os(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return gh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Qo(n,In.current),r)break;return null;case 22:return n.lanes=0,Sg(t,n,a,n.pendingProps);case 24:qa(n,_n,t.memoizedState.cache)}return ya(t,n,a)}function wg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Sn=!0;else{if(!_h(t,a)&&(n.flags&128)===0)return Sn=!1,iy(t,n,a);Sn=(t.flags&131072)!==0}else Sn=!1,ye&&(n.flags&1048576)!==0&&r0(n,Go,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Bs(n.elementType),n.type=t,typeof t=="function")Tf(t)?(r=Vs(t,r),n.tag=1,n=Eg(null,n,t,r,a)):(n.tag=0,n=ch(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=gg(null,n,t,r,a);break t}else if(u===Z){n.tag=14,n=_g(null,n,t,r,a);break t}else if(u===it){n.tag=10,n.type=t,n=Cg(null,n,a);break t}}throw n=zt(t)||t,Error(s(306,n,""))}}return n;case 0:return ch(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Vs(r,n.pendingProps),Eg(t,n,r,u,a);case 3:t:{if(mn(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,zf(t,n),Ko(n,r,null,a);var _=n.memoizedState;if(r=_.cache,qa(n,_n,r),r!==f.cache&&Nf(n,[_n],a,!0),Zo(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Tg(t,n,r,a);break t}else if(r!==u){u=yi(Error(s(424)),n),Vo(u),n=Tg(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,tn=Ri(t.firstChild),Rn=n,ye=!0,Xa=null,bi=!0,a=S0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Us(),r===u){n=ya(t,n,a);break t}En(t,n,r,a)}n=n.child}return n;case 26:return Nr(t,n),t===null?(a=tv(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=L_(n.type,n.pendingProps,nn.current,n)):n.memoizedState=tv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Qt(n),t===null&&ye&&(r=n.stateNode=Q_(n.type,n.pendingProps,nn.current),Rn=n,bi=!0,u=tn,os(n.type)?(dd=u,tn=Ri(r.firstChild)):tn=u),En(t,n,n.pendingProps.children,a),Nr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((u=r=tn)&&(r=Jy(r,n.type,n.pendingProps,bi),r!==null?(n.stateNode=r,Rn=n,tn=Ri(r.firstChild),bi=!1,u=!0):u=!1),u||Wa(n)),Qt(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,ad(u,f)?r=null:_!==null&&ad(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Wf(t,n,qM,null,null,a),Kr._currentValue=u),Nr(t,n),En(t,n,r,a),n.child;case 6:return t===null&&ye&&((t=a=tn)&&(a=jy(a,n.pendingProps,bi),a!==null?(n.stateNode=a,Rn=n,tn=null,t=!0):t=!1),t||Wa(n)),null;case 13:return bg(t,n,a);case 4:return mn(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Hs(n,null,r,a):En(t,n,r,a),n.child;case 11:return gg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Nr(t,n),En(t,n,r,a),n.child;case 8:return En(t,n,n.pendingProps.children,a),n.child;case 12:return En(t,n,n.pendingProps.children,a),n.child;case 10:return Cg(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Ps(n),u=On(u),r=r(u),n.flags|=1,En(t,n,r,a),n.child;case 14:return _g(t,n,n.type,n.pendingProps,a);case 15:return vg(t,n,n.type,n.pendingProps,a);case 19:return gh(t,n,a);case 31:return ey(t,n,a);case 22:return Sg(t,n,a,n.pendingProps);case 24:return Ps(n),r=On(_n),t===null?(u=Of(),u===null&&(u=je,f=Uf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},If(n),qa(n,_n,u)):((t.lanes&a)!==0&&(zf(t,n),Ko(n,null,null,a),Zo()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),qa(n,_n,r)):(r=f.cache,qa(n,_n,r),r!==u.cache&&Nf(n,[_n],a,!0))),En(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&uu(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Nr(t,n),En(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ea(t){t.flags|=4}function vh(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?av(n,r):av(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(c_())t.flags|=8192;else throw Fs=gu,Pf}else t.flags&=-16777217}function Dg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!sv(n))if(c_())t.flags|=8192;else throw Fs=gu,Pf}function Pu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?ur():536870912,t.lanes|=n,Ir|=n)}function el(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function en(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function ay(t,n,a){var r=n.pendingProps;switch(Rf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Sa(_n),I(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Tr(n)?Ea(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,wf())),en(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Ea(n),f!==null?(en(n),Dg(n,f)):(en(n),vh(n,u,null,r,a))):f?f!==t.memoizedState?(Ea(n),en(n),Dg(n,f)):(en(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ea(n),en(n),vh(n,u,t,r,a)),null;case 27:if(oe(n),a=nn.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ea(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}t=Qe.current,Tr(n)?l0(n):(t=Q_(u,r,a),n.stateNode=t,Ea(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(oe(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ea(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}if(f=Qe.current,Tr(n))l0(n);else{var _=hl(nn.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[yn]=n,f[Ln]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Bn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ea(n)}}return en(n),n.subtreeFlags&=-33554433,vh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ea(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=nn.current,Tr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=Rn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[yn]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||w_(t.nodeValue,a)),t||Wa(n,!0)}else t=hl(t).createTextNode(r),t[yn]=n,n.stateNode=t}return en(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Tr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[yn]=n}else Us(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),t=!1}else a=wf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(li(n),n):(li(n),null);if((n.flags&128)!==0)throw Error(s(558))}return en(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Tr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[yn]=n}else Us(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),u=!1}else u=wf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(li(n),n):(li(n),null)}return li(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Pu(n,n.updateQueue),en(n),null);case 4:return I(),t===null&&$h(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return Sa(n.type),en(n),null;case 19:if(kf(n),r=n.memoizedState,r===null)return en(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)el(r,!1);else{if(pn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=xu(t),f!==null){for(n.flags|=128,el(r,!1),t=f.updateQueue,n.updateQueue=t,Pu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)i0(a,t),a=a.sibling;return Qo(n,In.current&1|2),ye&&_a(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&pt()>Yu&&(n.flags|=128,u=!0,el(r,!1),n.lanes=4194304)}else{if(!u)if(t=xu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Pu(n,t),el(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ye)return en(n),null}else 2*pt()-r.renderingStartTime>Yu&&a!==536870912&&(n.flags|=128,u=!0,el(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=pt(),t.sibling=null,f=In.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ye?Qo(n,f):(a=f,ie(Pn,n),ie(In,a),Gn===null&&(Gn=n)),ye&&_a(n,r.treeForkCount),t}return en(n),null;case 22:case 23:return li(n),Gf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),a=n.updateQueue,a!==null&&Pu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Te(zs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Sa(_n),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(s(156,n.tag))}function sy(t,n){switch(Rf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Sa(_n),I(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return oe(n),null;case 31:if(n.memoizedState!==null){if(li(n),n.alternate===null)throw Error(s(340));Us()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(li(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Us()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return kf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return I(),null;case 10:return Sa(n.type),null;case 22:case 23:return li(n),Gf(),t!==null&&Te(zs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Sa(_n),null;case 25:return null;default:return null}}function Ng(t,n){switch(Rf(n),n.tag){case 3:Sa(_n),I();break;case 26:case 27:case 5:oe(n);break;case 4:I();break;case 31:n.memoizedState!==null&&li(n);break;case 13:li(n);break;case 19:kf(n);break;case 10:Sa(n.type);break;case 22:case 23:li(n),Gf(),t!==null&&Te(zs);break;case 24:Sa(_n)}}function nl(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(A){Ye(n,n.return,A)}}function ts(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var _=r.inst,A=_.destroy;if(A!==void 0){_.destroy=void 0,u=n;var B=a,et=A;try{et()}catch(lt){Ye(u,B,lt)}}}r=r.next}while(r!==f)}}catch(lt){Ye(n,n.return,lt)}}function Ug(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{M0(n,a)}catch(r){Ye(t,t.return,r)}}}function Lg(t,n,a){a.props=Vs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ye(t,n,r)}}function Qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=pa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=H_(f)),r=u.ref;break;case 7:if(t.stateNode===null){var _=new di(t);g(t.child,!1,Ky,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(A){Ye(t,n,A)}}function zn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ye(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ye(t,n,u)}else a.current=null}function Iu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)q_(t.stateNode,n[a])}function Og(t){for(var n=t.return;n!==null&&(xh(n)&&q_(t.stateNode,n.stateNode),!Sh(n));)n=n.return}function il(t){for(var n=t.return;n!==null&&(xh(n)&&Qy(t.stateNode,n.stateNode),!Sh(n));)n=n.return}function Sh(t){return t.tag===5||t.tag===3||t.tag===27}function xh(t){return t&&t.tag===7&&t.stateNode!==null}function Mh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ye(t,t.return,u)}}function yh(t,n,a){try{var r=t.stateNode;Ny(r,t.type,a,n),r[Ln]=n}catch(u){Ye(t,t.return,u)}}function Pg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&os(t.type)||t.tag===4}function Eh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Pg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&os(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Th(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Yi)),Iu(t,r),le=!0;else if(u!==4&&(u===27&&(Iu(t,r),r=null,os(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Th(t,n,a,r),t=t.sibling;t!==null;)Th(t,n,a,r),t=t.sibling}function zu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Iu(t,r),le=!0;else if(u!==4&&(u===27&&(Iu(t,r),r=null,os(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(zu(t,n,a,r),t=t.sibling;t!==null;)zu(t,n,a,r),t=t.sibling}function Ig(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Bn(n,r,a),n[yn]=t,n[Ln]=a}catch(f){Ye(t,t.return,f)}}var Bu=!1,ui=null;function zg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Bu=!0)}var Ji=null;function Bg(){var t=Ji;return Ji=null,t}var ti=0;function Ur(t,n,a,r,u){return ti=0,Fg(t.child,n,a,r,u)}function Fg(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var A=od(_);r.push(A),A.view&&(f=!0)}else f||od(_).view&&(f=!0);Bu=!0,B_(_,ti===0?n:n+"_"+ti,a),ti++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||Fg(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function ji(t,n){for(;t!==null;)t.tag===5?F_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ji(t.child,n)),t=t.sibling}function Fu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Fu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ma(n.default,n.share),n!=="none"&&(Ur(t,a,n,null,!1)||ji(t.child,!1))}t=t.sibling}}function bh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=pa(r,a),f=ma(r.default,a.paired?r.share:r.enter);f!=="none"?Ur(t,u,f,null,!1)?(Fu(t),a.paired||n||Hr(t,r.onEnter)):ji(t.child,!1):Fu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)bh(t,n),t=t.sibling;else Fu(t)}function Ah(t){if(ui!==null&&ui.size!==0){var n=ui;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=ma(a.default,a.share);if(f!=="none"&&(Ur(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Hr(t,a.onShare)):ji(t.child,!1)),n.delete(r),n.size===0)break}}}Ah(t)}t=t.sibling}}}function Rh(t){if(t.tag===30){var n=t.memoizedProps,a=pa(n,t.stateNode),r=ui!==null?ui.get(a):void 0,u=ma(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Ur(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,ui.delete(a),Hr(t,n.onShare)):Hr(t,n.onExit):ji(t.child,!1)),ui!==null&&Ah(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rh(t),t=t.sibling;else ui!==null&&Ah(t)}function Hg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=pa(n,t.stateNode);n=ma(n.default,n.update),t.flags&=-5,n!=="none"&&Ur(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Hg(t);t=t.sibling}}function Ch(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ji(t.child,!1))}Ch(t)}t=t.sibling}}function Hu(t){if(t.tag===30)t.stateNode.paired=null,ji(t.child,!1),Ch(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Hu(t),t=t.sibling;else Ch(t)}function Gg(t){for(t=t.child;t!==null;)t.tag===30?ji(t.child,!1):(t.subtreeFlags&33554432)!==0&&Gg(t),t=t.sibling}function wh(t,n,a,r,u,f,_){for(var A=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&ti<f.length){var et=f[ti],lt=od(B);(et.view||lt.view)&&(A=!0);var Mt;if(Mt=(t.flags&4)===0)if(lt.clip)Mt=!0;else{Mt=et.rect;var Q=lt.rect;Mt=Mt.y!==Q.y||Mt.x!==Q.x||Mt.height!==Q.height||Mt.width!==Q.width}Mt&&(t.flags|=4),lt.abs?lt=!et.abs:(et=et.rect,lt=lt.rect,lt=et.height!==lt.height||et.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&B_(B,ti===0?a:a+"_"+ti,u),A&&(t.flags&4)!==0||(Ji===null&&(Ji=[]),Ji.push(B,ti===0?r:r+"_"+ti,n.memoizedProps)),ti++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:wh(t,n.child,a,r,u,f,_)&&(A=!0));n=n.sibling}return A}function Vg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=pa(a,r),f=ma(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var A=t.child;ti=0,u=wh(r,A,u,u,f,_,!1),(t.flags&4)!==0&&u&&Hr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Vg(t);t=t.sibling}}var Cn=!1,Xe=!1,$i=!1,Dh=!1,kg=typeof WeakSet=="function"?WeakSet:Set,wn=null,ta=!1,al=!1,Gu=!1,Nh=!1;function ry(t,n,a){if(t=t.containerInfo,nd=Qr,t=Ym(t),_f(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var A=0,B=-1,et=-1,lt=0,Mt=0,Q=t,rt=null;e:for(;;){for(var Vt;Q!==r||f!==0&&Q.nodeType!==3||(B=A+f),Q!==_||u!==0&&Q.nodeType!==3||(et=A+u),Q.nodeType===3&&(A+=Q.nodeValue.length),(Vt=Q.firstChild)!==null;)rt=Q,Q=Vt;for(;;){if(Q===t)break e;if(rt===r&&++lt===f&&(B=A),rt===_&&++Mt===u&&(et=A),(Vt=Q.nextSibling)!==null)break;Q=rt,rt=Q.parentNode}Q=Vt}r=B===-1||et===-1?null:{start:B,end:et}}else r=null}r=r||{start:0,end:0}}else r=null;for(id={focusedElem:t,selectionRange:r},Qr=!1,a=(a&335544064)===a,wn=n,n=a?9270:1024;wn!==null;){if(t=wn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Rh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&zg(t),Vu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Rh(r),Vu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&zg(t),Vu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,wn=r):(a&&Hg(t),Vu(a))}}ui=null}function Vu(t){for(;wn!==null;){var n=wn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=Vs(n.type,u);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(A){Ye(n,n.return,A)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)cd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":cd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=pa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ma(u.default,u.update),u!=="none"&&Ur(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,wn=r;break}wn=n.return}}function Xg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ea(t,a),r&4&&nl(5,a);break;case 1:if(ea(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ye(a,a.return,_)}else{var u=Vs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ye(a,a.return,_)}}r&64&&Ug(a),r&512&&Qi(a,a.return);break;case 3:if(ea(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{M0(t,n)}catch(_){Ye(a,a.return,_)}}break;case 27:n===null&&r&4&&Ig(a);case 26:case 5:ea(t,a),n===null&&r&4&&Mh(a),r&512&&Qi(a,a.return);break;case 12:ea(t,a);break;case 31:ea(t,a),r&4&&Zg(t,a);break;case 13:ea(t,a),r&4&&Kg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=vy.bind(null,a),$y(t,a))));break;case 22:if(r=a.memoizedState!==null||Cn,!r){var f=n!==null&&n.memoizedState!==null||Xe;n=Cn,u=Xe,Cn=r,(Xe=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),zi(t,a,r)):ea(t,a),Cn=n,Xe=u}break;case 30:ea(t,a),r&512&&Qi(a,a.return);break;case 7:r&512&&Qi(a,a.return);default:ea(t,a)}}function Uh(t,n){for(t=t.child;t!==null;)Wg(t,n),t=t.sibling}function Wg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(B){Ye(t,t.return,B)}Lh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,le=!0}catch(B){Ye(t,t.return,B)}break;case 18:try{var A=t.stateNode;n?z_(A,!0):z_(t.stateNode,!1)}catch(B){Ye(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Uh(t,n);break;default:Uh(t,n)}}function Lh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Wg(a,r);break t;case 22:a.memoizedState===null&&Lh(a,r);break t;default:Lh(a,r)}}t=t.sibling}}function qg(t){var n=t.alternate;n!==null&&(t.alternate=null,qg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ot(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var sn=null,ei=!1;function Pi(t,n,a){for(a=a.child;a!==null;)Yg(t,n,a),a=a.sibling}function Yg(t,n,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(jt,a)}catch{}switch(a.tag){case 26:Xe||zn(a,n),Pi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Xe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Xe||zn(a,n),il(a);var r=sn,u=ei;os(a.type)&&(sn=a.stateNode,ei=!1),Pi(t,n,a),J_(a.stateNode,a.type,a.memoizedProps),sn=r,ei=u;break;case 5:Xe||zn(a,n),il(a);case 6:if(a.tag===6&&il(a),r=sn,u=ei,sn=null,Pi(t,n,a),sn=r,ei=u,sn!==null)if(ei)try{(sn.nodeType===9?sn.body:sn.nodeName==="HTML"?sn.ownerDocument.body:sn).removeChild(a.stateNode),le=!0}catch(f){Ye(a,n,f)}else try{sn.removeChild(a.stateNode),le=!0}catch(f){Ye(a,n,f)}break;case 18:sn!==null&&(ei?(t=sn,I_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Jr(t)):I_(sn,a.stateNode));break;case 4:r=sn,u=ei,sn=a.stateNode.containerInfo,ei=!0,Pi(t,n,a),sn=r,ei=u;break;case 0:case 11:case 14:case 15:ts(2,a,n),Xe||ts(4,a,n),Pi(t,n,a);break;case 1:Xe||(zn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Lg(a,n,r)),Pi(t,n,a);break;case 21:Pi(t,n,a);break;case 22:Xe=(r=Xe)||a.memoizedState!==null,Pi(t,n,a),Xe=r;break;case 30:zn(a,n),Pi(t,n,a);break;case 7:Xe||zn(a,n),Pi(t,n,a);break;default:Pi(t,n,a)}}function Zg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Jr(t)}catch(a){Ye(n,n.return,a)}}}function Kg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Jr(t)}catch(a){Ye(n,n.return,a)}}function oy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new kg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new kg),n;default:throw Error(s(435,t.tag))}}function ku(t,n){var a=oy(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Sy.bind(null,t,r);r.then(u,u)}})}function Yn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],_=t,A=n,B=A;t:for(;B!==null;){switch(B.tag){case 27:if(os(B.type)){sn=B.stateNode,ei=!1;break t}break;case 5:sn=B.stateNode,ei=!1;break t;case 3:case 4:sn=B.stateNode.containerInfo,ei=!0;break t}B=B.return}if(sn===null)throw Error(s(160));Yg(_,A,f),sn=null,ei=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Qg(n,t,a),n=n.sibling}var Ii=null;function Qg(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}Yn(n,t,a),Zn(t),u&4&&(ts(3,t,t.return),nl(3,t),ts(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),u&512&&(Xe||r===null||zn(r,r.return)),u&64&&Cn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ii,Yn(n,t,a),Zn(t),u&512&&(Xe||r===null||zn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Cn)t.stateNode=L_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Lt]||r[yn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Bn(r,n,a),r[yn]=t,Bt(r),n=r;break t;case"link":if(f=iv("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}r=u.createElement(n),Bn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=iv("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}r=u.createElement(n),Bn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[yn]=t,Bt(r),n=r}t.stateNode=n}else Cn||_d(f,t.type,t.stateNode);else t.stateNode=nv(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Xe||n.parentNode.removeChild(n)):u.count--,a===null?Cn||_d(f,t.type,t.stateNode):nv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&yh(t,t.memoizedProps,r.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),u&512&&(Xe||r===null||zn(r,r.return)),r!==null&&u&4&&yh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=$i,$i=!1,Yn(n,t,a),$i=f,Zn(t),u&512&&(Xe||r===null||zn(r,r.return)),t.flags&32){n=t.stateNode;try{pr(n,""),le=!0}catch(lt){Ye(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,yh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(Dh=!0);break;case 6:if(Yn(n,t,a),Zn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,le=!0}catch(lt){Ye(t,t.return,lt)}}break;case 3:if(le=!1,ac=null,f=Ii,Ii=dl(n.containerInfo),Yn(n,t,a),Ii=f,Zn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Jr(n.containerInfo)}catch(lt){Ye(t,t.return,lt)}Dh&&(Dh=!1,Jg(t)),le=!1;break;case 4:u=$i,$i=Cn,r=Rs(),f=Ii,Ii=dl(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),Ii=f,le&&al&&(Gu=!0),le=r,$i=u;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ku(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(qu=pt()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ku(t,n)));break;case 22:f=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var A=Cn,B=Xe,et=$i;Cn=A||f,$i=et||f,Xe=B||_,Yn(n,t,a),Xe=B,$i=et,Cn=A,Zn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||Cn||Xe||(n=_||Xe,a=Cn,r=Xe,Cn=f||Cn,Xe=n,es(t,2),Cn=a,Xe=r),!f&&$i||Uh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,ku(t,a))));break;case 19:Yn(n,t,a),Zn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ku(t,n)));break;case 30:u&512&&(Xe||r===null||zn(r,r.return)),u=Rs(),f=al,_=(a&335544064)===a,A=t.memoizedProps,al=_&&ma(A.default,A.update)!=="none",Yn(n,t,a),Zn(t),_&&r!==null&&le&&(t.flags|=4),al=f,le=u;break;case 21:break;case 7:u&512&&(Xe||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Pg(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(xh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(Sh(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,B=Eh(t);zu(t,B,A,_);break;case 5:var et=a.stateNode;a.flags&32&&(pr(et,""),a.flags&=-33);var lt=Eh(t);zu(t,lt,et,_);break;case 3:case 4:var Mt=a.stateNode.containerInfo,Q=Eh(t);Th(t,Q,Mt,_);break;default:throw Error(s(161))}}catch(rt){Ye(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Jg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Jg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Qr=!0,n.reset(),Qr=!1),t=t.sibling}}function Lr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)jg(n,t),n=n.sibling;else Vg(n)}function jg(t,n){var a=t.alternate;if(a===null)bh(t,!1);else switch(t.tag){case 3:if(Nh=ta=!1,Bg(),Lr(n,t),!ta&&!Gu){if(t=Ji,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];F_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Nh=!0}Ji=null;break;case 5:Lr(n,t);break;case 4:r=ta,ta=!1,Lr(n,t),ta&&(Gu=!0),ta=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?bh(t,!1):Lr(n,t));break;case 30:r=ta,u=Bg(),ta=!1,Lr(n,t),ta&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=pa(f,_),_=pa(a.memoizedProps,_);var A=ma(f.default,f.update);A==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ti=0,n=wh(t,a,n,_,A,f,!0),ti!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Hr(t,t.memoizedProps.onUpdate),Ji=u):u!==null&&(u.push.apply(u,Ji),Ji=u),ta=(t.flags&32)!==0?!0:r;break;default:Lr(n,t)}}function ea(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Xg(t,n.alternate,n),n=n.sibling}function es(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ts(4,a,a.return),es(a,r);break;case 1:zn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Lg(a,a.return,u),es(a,r);break;case 27:(r&2)!==0&&J_(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||il(a),es(a,r);break;case 6:il(a);break;case 26:zn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Xe||u.parentNode.removeChild(u),es(a,r);break;case 22:a.memoizedState===null&&es(a,r);break;case 30:zn(a,a.return),es(a,r);break;case 7:zn(a,a.return);default:es(a,r)}t=t.sibling}}function zi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,_=f.flags,A=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:zi(u,f,a),nl(4,f);break;case 1:if(zi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){Ye(r,r.return,lt)}if(r=f,u=r.updateQueue,u!==null){var B=r.stateNode;try{var et=u.shared.hiddenCallbacks;if(et!==null)for(u.shared.hiddenCallbacks=null,u=0;u<et.length;u++)x0(et[u],B)}catch(lt){Ye(r,r.return,lt)}}A&&_&64&&Ug(f),Qi(f,f.return);break;case 27:(a&2)!==0&&Ig(f);case 5:f.tag!==5&&f.tag!==27||Og(f),zi(u,f,a),A&&r===null&&_&4&&Mh(f),Qi(f,f.return);break;case 6:Og(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Cn||_d(dl(B.ownerDocument),f.type,B),zi(u,f,a),A&&r===null&&_&4&&Mh(f),Qi(f,f.return);break;case 12:zi(u,f,a);break;case 31:zi(u,f,a),A&&_&4&&Zg(u,f);break;case 13:zi(u,f,a),A&&_&4&&Kg(u,f);break;case 22:f.memoizedState===null&&zi(u,f,a),Qi(f,f.return);break;case 30:zi(u,f,a),Qi(f,f.return);break;case 7:Qi(f,f.return);default:zi(u,f,a)}n=n.sibling}}function Oh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ko(a))}function Ph(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ko(t))}function Ai(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)$g(t,n,a,r),n=n.sibling;else u&&Gg(n)}function $g(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Hu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(t,n,a,r),f&2048&&nl(9,n);break;case 1:Ai(t,n,a,r);break;case 3:Ai(t,n,a,r),u&&Nh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&ko(f)));break;case 12:if(f&2048){Ai(t,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,A=_.id,B=_.onPostCommit;typeof B=="function"&&B(A,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(et){Ye(n,n.return,et)}}else Ai(t,n,a,r);break;case 31:Ai(t,n,a,r);break;case 13:Ai(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&Hu(A),_._visibility&2?Ai(t,n,a,r):sl(t,n)):(u&&A!==null&&A.memoizedState!==null&&Hu(n),_._visibility&2?Ai(t,n,a,r):(_._visibility|=2,Or(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Oh(A,n);break;case 24:Ai(t,n,a,r),f&2048&&Ph(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(ji(f.child,!0),ji(n.child,!0))),Ai(t,n,a,r);break;default:Ai(t,n,a,r)}}function Or(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,A=a,B=r,et=_.flags;switch(_.tag){case 0:case 11:case 15:Or(f,_,A,B,u),nl(8,_);break;case 23:break;case 22:var lt=_.stateNode;_.memoizedState!==null?lt._visibility&2?Or(f,_,A,B,u):sl(f,_):(lt._visibility|=2,Or(f,_,A,B,u)),u&&et&2048&&Oh(_.alternate,_);break;case 24:Or(f,_,A,B,u),u&&et&2048&&Ph(_.alternate,_);break;default:Or(f,_,A,B,u)}n=n.sibling}}function sl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:sl(a,r),u&2048&&Oh(r.alternate,r);break;case 24:sl(a,r),u&2048&&Ph(r.alternate,r);break;default:sl(a,r)}n=n.sibling}}var ks=8192;function Xs(t,n,a){if(t.subtreeFlags&ks)for(t=t.child;t!==null;)t_(t,n,a),t=t.sibling}function t_(t,n,a){switch(t.tag){case 26:Xs(t,n,a),t.flags&ks&&(t.memoizedState!==null?dE(a,Ii,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&ov(a,t)));break;case 5:Xs(t,n,a),t.flags&ks&&(t=t.stateNode,(n&335544128)===n&&ov(a,t));break;case 3:case 4:var r=Ii;Ii=dl(t.stateNode.containerInfo),Xs(t,n,a),Ii=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=ks,ks=16777216,Xs(t,n,a),ks=r):Xs(t,n,a));break;case 30:if((t.flags&ks)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,ui===null&&(ui=new Map),ui.set(r,u)}Xs(t,n,a);break;default:Xs(t,n,a)}}function e_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function rl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];wn=r,i_(r,t)}e_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)n_(t),t=t.sibling}function n_(t){switch(t.tag){case 0:case 11:case 15:rl(t),t.flags&2048&&ts(9,t,t.return);break;case 3:rl(t);break;case 12:rl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Xu(t)):rl(t);break;default:rl(t)}}function Xu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];wn=r,i_(r,t)}e_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ts(8,n,n.return),Xu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Xu(n));break;default:Xu(n)}t=t.sibling}}function i_(t,n){for(;wn!==null;){var a=wn;switch(a.tag){case 0:case 11:case 15:ts(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ko(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,wn=r;else t:for(a=t;wn!==null;){r=wn;var u=r.sibling,f=r.return;if(qg(r),r===a){wn=null;break t}if(u!==null){u.return=f,wn=u;break t}wn=f}}}var ly={getCacheForType:function(t){var n=On(_n),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return On(_n).controller.signal}},uy=typeof WeakMap=="function"?WeakMap:Map,Ge=0,je=null,be=null,we=0,qe=0,ci=null,ns=!1,Pr=!1,Ih=!1,Ta=0,pn=0,is=0,Ws=0,Wu=0,fi=0,Ir=0,ol=null,ni=null,zh=!1,qu=0,a_=0,Yu=1/0,Zu=null,as=null,un=0,Bi=null,qs=null,na=0,Bh=0,Fh=null,s_=null,zr=null,Br=null,Fr=null,ll=0,Ku=null;function hi(){return(Ge&2)!==0&&we!==0?we&-we:Tt.T!==null?Kh():No()}function r_(){if(fi===0)if((we&536870912)===0||ye){var t=si;si<<=1,(si&3932160)===0&&(si=262144),fi=t}else fi=536870912;return t=Pn.current,t!==null&&(t.flags|=32),fi}function Hr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=H_(pa(t.memoizedProps,a))),Br===null&&(Br=[]),Br.push(n.bind(null,r))}}function ii(t,n,a){(t===je&&(qe===2||qe===9)||t.cancelPendingCommit!==null)&&(Gr(t,0),ss(t,we,fi,!1)),Fa(t,a),((Ge&2)===0||t!==je)&&(t===je&&((Ge&2)===0&&(Ws|=a),pn===4&&ss(t,we,fi,!1)),ia(t))}function o_(t,n,a){if((Ge&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ba(t,n),u=r?hy(t,n):Gh(t,n,!0),f=r;do{if(u===0){Pr&&!r&&ss(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!cy(a)){u=Gh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var A=t;u=ol;var B=A.current.memoizedState.isDehydrated;if(B&&(Gr(A,_).flags|=256),_=Gh(A,_,!1),_!==2&&_!==6){if(Ih&&!B){A.errorRecoveryDisabledLanes|=f,Ws|=f,u=4;break t}f=ni,ni=u,f!==null&&(ni===null?ni=f:ni.push.apply(ni,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Gr(t,0),ss(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ss(r,n,fi,!ns);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=qu+300-pt(),10<u)){if(ss(r,n,fi,!ns),lr(r,0,!0)!==0)break t;na=n,r.timeoutHandle=rd(l_.bind(null,r,a,ni,Zu,zh,n,fi,Ws,Ir,ns,f,"Throttled",-0,0),u);break t}l_(r,a,ni,Zu,zh,n,fi,Ws,Ir,ns,f,null,-0,0)}}break}while(!0);ia(t)}function l_(t,n,a,r,u,f,_,A,B,et,lt,Mt,Q,rt){t.timeoutHandle=-1;var Vt=n.subtreeFlags,Jt=(f&335544064)===f;if(Mt=null,(Jt||Vt&8192||(Vt&16785408)===16785408)&&(Mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Yi},ui=null,t_(n,f,Mt),Jt&&(Vt=Mt,Jt=t.containerInfo,Jt=(Jt.nodeType===9?Jt:Jt.ownerDocument).__reactViewTransition,Jt!=null&&(Vt.count++,Vt.waitingForViewTransition=!0,Vt=gl.bind(Vt),Jt.finished.then(Vt,Vt))),Vt=(f&62914560)===f?qu-pt():(f&4194048)===f?a_-pt():0,Vt=pE(Mt,Vt),Vt!==null)){na=f,t.cancelPendingCommit=Vt(g_.bind(null,t,n,f,a,r,u,_,A,B,et,lt,Mt,null,Q,rt)),ss(t,f,_,!et);return}g_(t,n,f,a,r,u,_,A,B,et,lt,Mt)}function cy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!oi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ss(t,n,a,r){n=Ro(t,n),n&=~Wu,n&=~Ws,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-qt(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&Co(t,a,n)}function Qu(){return(Ge&6)===0?(ul(0),!1):!0}function Hh(){if(be!==null){if(qe===0)var t=be.return;else t=be,va=Ls=null,Zf(t),Rr=null,qo=0,t=be;for(;t!==null;)Ng(t.alternate,t),t=t.return;be=null}}function Gr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Oy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),na=0,Hh(),je=t,be=a=ga(t.current,null),we=n,qe=0,ci=null,ns=!1,Pr=Ba(t,n),Ih=!1,Ir=fi=Wu=Ws=is=pn=0,ni=ol=null,zh=!1,Ta=Ro(t,n),au(),a}function u_(t,n){_e=null,Tt.H=wu,n===Ar||n===mu?(n=g0(),qe=3):n===Pf?(n=g0(),qe=4):qe=n===uh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ci=n,be===null&&(pn=1,Du(t,yi(n,t.current)))}function c_(){var t=Pn.current;return t===null?!0:(we&4194048)===we?Gn===null:(we&62914560)===we||(we&536870912)!==0?t===Gn:!1}function f_(){var t=Tt.H;return Tt.H=wu,t===null?wu:t}function h_(){var t=Tt.A;return Tt.A=ly,t}function Ju(){pn=4,ns||(we&4194048)!==we&&Pn.current!==null||(Pr=!0),(is&134217727)===0&&(Ws&134217727)===0||je===null||ss(je,we,fi,!1)}function Gh(t,n,a){var r=Ge;Ge|=2;var u=f_(),f=h_();(je!==t||we!==n)&&(Zu=null,Gr(t,n)),n=!1;var _=pn;t:do try{if(qe!==0&&be!==null){var A=be,B=ci;switch(qe){case 8:Hh(),_=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var et=qe;if(qe=0,ci=null,Vr(t,A,B,et),a&&Pr){_=0;break t}break;default:et=qe,qe=0,ci=null,Vr(t,A,B,et)}}fy(),_=pn;break}catch(lt){u_(t,lt)}while(!0);return n&&t.shellSuspendCounter++,va=Ls=null,Ge=r,Tt.H=u,Tt.A=f,be===null&&(je=null,we=0,au()),_}function fy(){for(;be!==null;)d_(be)}function hy(t,n){var a=Ge;Ge|=2;var r=f_(),u=h_();je!==t||we!==n?(Zu=null,Yu=pt()+500,Gr(t,n)):Pr=Ba(t,n);t:do try{if(qe!==0&&be!==null){n=be;var f=ci;e:switch(qe){case 1:qe=0,ci=null,Vr(t,n,f,1);break;case 2:case 9:if(p0(f)){qe=0,ci=null,p_(n);break}n=function(){qe!==2&&qe!==9||je!==t||(qe=7),ia(t)},f.then(n,n);break t;case 3:qe=7;break t;case 4:qe=5;break t;case 7:p0(f)?(qe=0,ci=null,p_(n)):(qe=0,ci=null,Vr(t,n,f,7));break;case 5:var _=null;switch(be.tag){case 26:_=be.memoizedState;case 5:case 27:var A=be;if(_?sv(_):A.stateNode.complete){qe=0,ci=null;var B=A.sibling;if(B!==null)be=B;else{var et=A.return;et!==null?(be=et,ju(et)):be=null}break e}}qe=0,ci=null,Vr(t,n,f,5);break;case 6:qe=0,ci=null,Vr(t,n,f,6);break;case 8:Hh(),pn=6;break t;default:throw Error(s(462))}}dy();break}catch(lt){u_(t,lt)}while(!0);return va=Ls=null,Tt.H=r,Tt.A=u,Ge=a,be!==null?0:(je=null,we=0,au(),pn)}function dy(){for(;be!==null&&!Rt();)d_(be)}function d_(t){var n=wg(t.alternate,t,Ta);t.memoizedProps=t.pendingProps,n===null?ju(t):be=n}function p_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=yg(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=yg(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:Zf(n);var r=n;r===Rn&&(ye?(cu(r),r.tag===5&&r.stateNode!=null&&(tn=r.stateNode)):(cu(r),ye=!0));default:Ng(a,n),n=be=i0(n,Ta),n=wg(a,n,Ta)}t.memoizedProps=t.pendingProps,n===null?ju(t):be=n}function Vr(t,n,a,r){va=Ls=null,Zf(n),Rr=null,qo=0;var u=n.return;try{if(ty(t,u,n,a,we)){pn=1,Du(t,yi(a,t.current)),be=null;return}}catch(f){if(u!==null)throw be=u,f;pn=1,Du(t,yi(a,t.current)),be=null;return}n.flags&32768?(ye||r===1?t=!0:Pr||(we&536870912)!==0?t=!1:(ns=t=!0,(r===2||r===9||r===3||r===6)&&(r=Pn.current,r!==null&&r.tag===13&&(r.flags|=16384))),m_(n,t)):ju(n)}function ju(t){var n=t;do{if((n.flags&32768)!==0){m_(n,ns);return}t=n.return;var a=ay(n.alternate,n,Ta);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);pn===0&&(pn=5)}function m_(t,n){do{var a=sy(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);pn=6,be=null}function g_(t,n,a,r,u,f,_,A,B,et,lt,Mt){t.cancelPendingCommit=null;do $u();while(un!==0);if((Ge&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===je&&(be=je=null,we=0),qs=n,Bi=t,na=a,Fh=u,s_=r,py(t,n,a,_,A,B,Mt)}}function py(t,n,a,r,u,f,_){var A=n.lanes|n.childLanes;if(Bh=A,A|=yf,fr(t,a,A,r,u,f),Br=null,(a&335544064)===a?(Fr=VM(t),r=10262):(Fr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,xy(vt,function(){return Wh(),null})):(t.callbackNode=null,t.callbackPriority=0),Bu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null,u=Ft.p,Ft.p=2,f=Ge,Ge|=4;try{ry(t,n,a)}finally{Ge=f,Ft.p=u,Tt.T=r}}un=1,Bu?zr=Hy(_,t.containerInfo,Fr,Vh,kh,gy,Xh,Wh,my):(Vh(),kh(),Xh())}function my(t){if(un!==0){var n=Bi.onRecoverableError;n(t,{componentStack:null})}}function gy(){un===3&&(un=0,jg(qs,Bi),un=4)}function Vh(){if(un===1){un=0;var t=Bi,n=qs,a=na,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null;var u=Ft.p;Ft.p=2;var f=Ge;Ge|=4;try{al=Gu=!1,Qg(n,t,a),a=id;var _=Ym(t.containerInfo),A=a.focusedElem,B=a.selectionRange;if(_!==A&&A&&A.ownerDocument&&qm(A.ownerDocument.documentElement,A)){if(B!==null&&_f(A)){var et=B.start,lt=B.end;if(lt===void 0&&(lt=et),"selectionStart"in A)A.selectionStart=et,A.selectionEnd=Math.min(lt,A.value.length);else{var Mt=A.ownerDocument||document,Q=Mt&&Mt.defaultView||window;if(Q.getSelection){var rt=Q.getSelection(),Vt=A.textContent.length,Jt=Math.min(B.start,Vt),ve=B.end===void 0?Jt:Math.min(B.end,Vt);!rt.extend&&Jt>ve&&(_=ve,ve=Jt,Jt=_);var $=Wm(A,Jt),X=Wm(A,ve);if($&&X&&(rt.rangeCount!==1||rt.anchorNode!==$.node||rt.anchorOffset!==$.offset||rt.focusNode!==X.node||rt.focusOffset!==X.offset)){var nt=Mt.createRange();nt.setStart($.node,$.offset),rt.removeAllRanges(),Jt>ve?(rt.addRange(nt),rt.extend(X.node,X.offset)):(nt.setEnd(X.node,X.offset),rt.addRange(nt))}}}}for(Mt=[],rt=A;rt=rt.parentNode;)rt.nodeType===1&&Mt.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<Mt.length;A++){var xt=Mt[A];xt.element.scrollLeft=xt.left,xt.element.scrollTop=xt.top}}Qr=!!nd,id=nd=null}finally{Ge=f,Ft.p=u,Tt.T=r}}t.current=n,un=2}}function kh(){if(un===2){un=0;var t=Bi,n=qs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var r=Ft.p;Ft.p=2;var u=Ge;Ge|=4;try{Xg(t,n.alternate,n)}finally{Ge=u,Ft.p=r,Tt.T=a}}un=3}}function Xh(){if(un===4||un===3){un=0;var t=zr;zr=null,wt();var n=Bi,a=qs,r=na,u=s_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?un=5:(un=0,qs=Bi=null,__(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(as=null),hr(r),a=a.stateNode,ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(jt,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Tt.T,f=Ft.p,Ft.p=2,Tt.T=null;try{for(var _=n.onRecoverableError,A=0;A<u.length;A++){var B=u[A];_(B.value,{componentStack:B.stack})}}finally{Tt.T=a,Ft.p=f}}if(u=Br,_=Fr,Fr=null,u!==null&&(Br=null,_===null&&(_=[]),t!==null))for(B=0;B<u.length;B++)a=(0,u[B])(_),a!==void 0&&t.finished.finally(a);(na&3)!==0&&$u(),ia(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Ku?ll++:(ll=0,Ku=n):(ll=0,Ku=null),ul(0)}}function __(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,ko(n)))}function $u(){return zr!==null&&(zr.skipTransition(),zr=null),Vh(),kh(),Xh(),Wh()}function Wh(){if(un!==5)return!1;var t=Bi,n=Bh;Bh=0;var a=hr(na),r=Tt.T,u=Ft.p;try{Ft.p=32>a?32:a,Tt.T=null,a=Fh,Fh=null;var f=Bi,_=na;if(un=0,qs=Bi=null,na=0,(Ge&6)!==0)throw Error(s(331));var A=Ge;if(Ge|=4,n_(f.current),$g(f,f.current,_,a),Ge=A,ul(0,!1),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(jt,f)}catch{}return!0}finally{Ft.p=u,Tt.T=r,__(t,n)}}function v_(t,n,a){n=yi(a,n),n=lh(t.stateNode,n,2),t=Qa(t,n,2),t!==null&&(Fa(t,2),ia(t))}function Ye(t,n,a){if(t.tag===3)v_(t,t,a);else for(;n!==null;){if(n.tag===3){v_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(as===null||!as.has(r))){t=yi(a,t),a=pg(2),r=Qa(n,a,2),r!==null&&(mg(a,r,n,t),Fa(r,2),ia(r));break}}n=n.return}}function qh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new uy;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Ih=!0,u.add(a),t=_y.bind(null,t,n,a),n.then(t,t))}function _y(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(we&a)===a&&((pn===4||pn===3&&(we&62914560)===we&&300>pt()-qu)&&(Ge&2)===0?Gr(t,0):Wu|=a,Ir===we&&(Ir=0)),ia(t)}function S_(t,n){n===0&&(n=ur()),t=Ds(t,n),t!==null&&(Fa(t,n),ia(t))}function vy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),S_(t,a)}function Sy(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),S_(t,a)}function xy(t,n){return gt(t,n)}var kr=null,Xr=null,Yh=!1,tc=!1,Zh=!1,rs=0;function ia(t){t!==Xr&&t.next===null&&(Xr===null?kr=Xr=t:Xr=Xr.next=t),tc=!0,Yh||(Yh=!0,yy())}function ul(t,n){if(!Zh&&tc){Zh=!0;do for(var a=!1,r=kr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,A=r.pingedLanes;f=(1<<31-qt(42|t)+1)-1,f&=u&~(_&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,E_(r,f))}else f=we,f=lr(r,r===je?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ba(r,f)||(a=!0,E_(r,f));r=r.next}while(a);Zh=!1}}function My(){x_()}function x_(){tc=Yh=!1;var t=0;rs!==0&&Ly()&&(t=rs);for(var n=pt(),a=null,r=kr;r!==null;){var u=r.next,f=M_(r,n);f===0?(r.next=null,a===null?kr=u:a.next=u,u===null&&(Xr=a)):(a=r,(t!==0||(f&3)!==0)&&(tc=!0)),r=u}un!==0&&un!==5||ul(t),rs!==0&&(rs=0)}function M_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-qt(f),A=1<<_,B=u[_];B===-1?((A&a)===0||(A&r)!==0)&&(u[_]=fa(A,n)):B<=n&&(t.expiredLanes|=A),f&=~A}if(n=je,a=we,a=lr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(qe===2||qe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ft(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ba(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ft(r),hr(a)){case 2:case 8:a=F;break;case 32:a=vt;break;case 268435456:a=Ut;break;default:a=vt}return r=y_.bind(null,t),a=gt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ft(r),t.callbackPriority=2,t.callbackNode=null,2}function y_(t,n){if(un!==0&&un!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if($u()&&t.callbackNode!==a)return null;var r=we;return r=lr(t,t===je?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(o_(t,r,n),M_(t,pt()),t.callbackNode!=null&&t.callbackNode===a?y_.bind(null,t):null)}function E_(t,n){if($u())return null;o_(t,n,!0)}function yy(){Py(function(){(Ge&6)!==0?gt(Dt,My):x_()})}function Kh(){if(rs===0){var t=Is;t===0&&(t=rn,rn<<=1,(rn&261888)===0&&(rn=256)),rs=t}return rs}function T_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ql(t)}function Ey(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=T_((u[Ln]||null).action),_=r.submitter;_&&(n=(n=_[Ln]||null)?T_(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var A=new tu("action","action",null,r,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(rs!==0){var B=new FormData(u,_);ih(a,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(A.preventDefault(),B=new FormData(u,_),ih(a,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var Qh=0;Qh<Mf.length;Qh++){var Jh=Mf[Qh],Ty=Jh.toLowerCase(),by=Jh[0].toUpperCase()+Jh.slice(1);Oi(Ty,"on"+by)}Oi(Qm,"onAnimationEnd"),Oi(Jm,"onAnimationIteration"),Oi(jm,"onAnimationStart"),Oi("dblclick","onDoubleClick"),Oi("focusin","onFocus"),Oi("focusout","onBlur"),Oi(OM,"onTransitionRun"),Oi(PM,"onTransitionStart"),Oi(IM,"onTransitionCancel"),Oi($m,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),Ue("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ue("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ue("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ue("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ue("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ue("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ay=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cl));function b_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var A=r[_],B=A.instance,et=A.currentTarget;if(A=A.listener,B!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=et;try{f(u)}catch(lt){iu(lt)}u.currentTarget=null,f=B}else for(_=0;_<r.length;_++){if(A=r[_],B=A.instance,et=A.currentTarget,A=A.listener,B!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=et;try{f(u)}catch(lt){iu(lt)}u.currentTarget=null,f=B}}}}function Ae(t,n){var a=n[k];a===void 0&&(a=n[k]=new Set);var r=t+"__bubble";a.has(r)||(A_(n,t,2,!1),a.add(r))}function jh(t,n,a){var r=0;n&&(r|=4),A_(a,t,r,n)}var ec="_reactListening"+Math.random().toString(36).slice(2);function $h(t){if(!t[ec]){t[ec]=!0,on.forEach(function(a){a!=="selectionchange"&&(Ay.has(a)||jh(a,!1,t),jh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ec]||(n[ec]=!0,jh("selectionchange",!1,n))}}function A_(t,n,a,r){switch(mv(n)){case 2:var u=vE;break;case 8:u=SE;break;default:u=Sd}a=u.bind(null,n,a,t),u=void 0,!of||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function td(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var A=r.stateNode.containerInfo;if(A===u)break;if(_===4)for(_=r.return;_!==null;){var B=_.tag;if((B===3||B===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;A!==null;){if(_=Ht(A),_===null)return;if(B=_.tag,B===5||B===6||B===26||B===27){r=f=_;continue t}A=A.parentNode}}r=r.return}Am(function(){var et=f,lt=sf(a),Mt=[];t:{var Q=t0.get(t);if(Q!==void 0){var rt=tu,Vt=t;switch(t){case"keypress":if(jl(a)===0)break t;case"keydown":case"keyup":rt=cM;break;case"focusin":Vt="focus",rt=ff;break;case"focusout":Vt="blur",rt=ff;break;case"beforeblur":case"afterblur":rt=ff;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=wm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=jx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=mM;break;case Qm:case Jm:case jm:rt=eM;break;case $m:rt=_M;break;case"scroll":case"scrollend":rt=Qx;break;case"wheel":rt=SM;break;case"copy":case"cut":case"paste":rt=iM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=Nm;break;case"submit":rt=dM;break;case"toggle":case"beforetoggle":rt=MM}var Jt=(n&4)!==0,ve=!Jt&&(t==="scroll"||t==="scrollend"),$=Jt?Q!==null?Q+"Capture":null:Q;Jt=[];for(var X=et,nt;X!==null;){var xt=X;if(nt=xt.stateNode,xt=xt.tag,xt!==5&&xt!==26&&xt!==27||nt===null||$===null||(xt=Uo(X,$),xt!=null&&Jt.push(fl(X,xt,nt))),ve)break;X=X.return}0<Jt.length&&(Q=new rt(Q,Vt,null,a,lt),Mt.push({event:Q,listeners:Jt}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",Q=t==="mouseout"||t==="pointerout",rt&&a!==af&&(Vt=a.relatedTarget||a.fromElement)&&(Ht(Vt)||Vt[R]))break t;(Q||rt)&&(Vt=lt.window===lt?lt:(rt=lt.ownerDocument)?rt.defaultView||rt.parentWindow:window,Q?(rt=a.relatedTarget||a.toElement,Q=et,rt=rt?Ht(rt):null,rt!==null&&(ve=c(rt),Jt=rt.tag,rt!==ve||Jt!==5&&Jt!==27&&Jt!==6)&&(rt=null)):(Q=null,rt=et),Q!==rt&&(Jt=wm,xt="onMouseLeave",$="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Jt=Nm,xt="onPointerLeave",$="onPointerEnter",X="pointer"),ve=Q==null?Vt:se(Q),nt=rt==null?Vt:se(rt),Vt=new Jt(xt,X+"leave",Q,a,lt),Vt.target=ve,Vt.relatedTarget=nt,xt=null,Ht(lt)===et&&(Jt=new Jt($,X+"enter",rt,a,lt),Jt.target=nt,Jt.relatedTarget=ve,xt=Jt),ve=xt,Jt=Q&&rt?O(Q,rt,Ry):null,Q!==null&&R_(Mt,Vt,Q,Jt,!1),rt!==null&&ve!==null&&R_(Mt,ve,rt,Jt,!0)))}t:{if(Q=et?se(et):window,rt=Q.nodeName&&Q.nodeName.toLowerCase(),rt==="select"||rt==="input"&&Q.type==="file")var Yt=Fm;else if(zm(Q))if(Hm)Yt=NM;else{Yt=wM;var De=CM}else rt=Q.nodeName,!rt||rt.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?et&&nf(et.elementType)&&(Yt=Fm):Yt=DM;if(Yt&&(Yt=Yt(t,et))){Bm(Mt,Yt,a,lt);break t}De&&De(t,Q,et)}switch(De=et?se(et):window,t){case"focusin":(zm(De)||De.contentEditable==="true")&&(vr=De,vf=et,Ho=null);break;case"focusout":Ho=vf=vr=null;break;case"mousedown":Sf=!0;break;case"contextmenu":case"mouseup":case"dragend":Sf=!1,Zm(Mt,a,lt);break;case"selectionchange":if(LM)break;case"keydown":case"keyup":Zm(Mt,a,lt)}var ne;if(df)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else _r?Pm(t,a)&&(re="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(Um&&a.locale!=="ko"&&(_r||re!=="onCompositionStart"?re==="onCompositionEnd"&&_r&&(ne=Rm()):(Ga=lt,lf="value"in Ga?Ga.value:Ga.textContent,_r=!0)),De=nc(et,re),0<De.length&&(re=new Dm(re,t,null,a,lt),Mt.push({event:re,listeners:De}),ne?re.data=ne:(ne=Im(a),ne!==null&&(re.data=ne)))),(ne=EM?TM(t,a):bM(t,a))&&(re=nc(et,"onBeforeInput"),0<re.length&&(De=new Dm("onBeforeInput","beforeinput",null,a,lt),Mt.push({event:De,listeners:re}),De.data=ne)),Ey(Mt,t,et,a,lt)}b_(Mt,n)})}function fl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function nc(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Uo(t,a),u!=null&&r.unshift(fl(t,u,f)),u=Uo(t,n),u!=null&&r.push(fl(t,u,f))),t.tag===3)return r;t=t.return}return[]}function Ry(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function R_(t,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var A=a,B=A.alternate,et=A.stateNode;if(A=A.tag,B!==null&&B===r)break;A!==5&&A!==26&&A!==27||et===null||(B=et,u?(et=Uo(a,f),et!=null&&_.unshift(fl(a,et,B))):u||(et=Uo(a,f),et!=null&&_.push(fl(a,et,B)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var Cy=/\r\n?/g,wy=/\u0000|\uFFFD/g;function C_(t){return(typeof t=="string"?t:""+t).replace(Cy,`
`).replace(wy,"")}function w_(t,n){return n=C_(n),C_(t)===n}function Ze(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||pr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&pr(t,""+r);else return;break;case"className":vi(t,"class",r);break;case"tabIndex":vi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":vi(t,a,r);break;case"style":Tm(t,r,f);return;case"data":if(n!=="object"){vi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ql(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ze(t,n,"name",u.name,u,null),Ze(t,n,"formEncType",u.formEncType,u,null),Ze(t,n,"formMethod",u.formMethod,u,null),Ze(t,n,"formTarget",u.formTarget,u,null)):(Ze(t,n,"encType",u.encType,u,null),Ze(t,n,"method",u.method,u,null),Ze(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ql(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Yi);return;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Ql(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),ri(t,"popover",r);break;case"xlinkActuate":me(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":me(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":me(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":me(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":me(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":me(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":me(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":me(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":me(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ri(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Zx.get(a)||a,ri(t,a,r);else return}le=!0}function ed(t,n,a,r,u,f){switch(a){case"style":Tm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")pr(t,r);else if(typeof r=="number"||typeof r=="bigint")pr(t,""+r);else return;break;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Yi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!We.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Ln]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):ri(t,a,r)}return}le=!0}function Bn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ze(t,n,f,_,a,null)}}u&&Ze(t,n,"srcSet",a.srcSet,a,null),r&&Ze(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var A=f=_=u=null,B=null,et=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":u=lt;break;case"type":_=lt;break;case"checked":B=lt;break;case"defaultChecked":et=lt;break;case"value":f=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Ze(t,n,r,lt,a,null)}}xm(t,f,A,B,et,_,u,!1);return;case"select":Ae("invalid",t),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":f=A;break;case"defaultValue":_=A;break;case"multiple":r=A;default:Ze(t,n,u,A,a,null)}n=f,a=_,t.multiple=!!r,n!=null?dr(t,!!r,n,!1):a!=null&&dr(t,!!r,a,!0);return;case"textarea":Ae("invalid",t),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(A=a[_],A!=null))switch(_){case"value":r=A;break;case"defaultValue":u=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Ze(t,n,_,A,a,null)}ym(t,r,u,f);return;case"option":for(B in a)a.hasOwnProperty(B)&&(r=a[B],r!=null)&&(B==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ze(t,n,B,r,a,null));return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(r=0;r<cl.length;r++)Ae(cl[r],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(et in a)if(a.hasOwnProperty(et)&&(r=a[et],r!=null))switch(et){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ze(t,n,et,r,a,null)}return;default:if(nf(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&ed(t,n,lt,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Ze(t,n,A,r,a,null))}var Dy={};function Ny(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,A=null,B=null,et=null,lt=null;for(rt in a){var Mt=a[rt];if(a.hasOwnProperty(rt)&&Mt!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":B=Mt;default:r.hasOwnProperty(rt)||Ze(t,n,rt,null,r,Mt)}}for(var Q in r){var rt=r[Q];if(Mt=a[Q],r.hasOwnProperty(Q)&&(rt!=null||Mt!=null))switch(Q){case"type":rt!==Mt&&(le=!0),f=rt;break;case"name":rt!==Mt&&(le=!0),u=rt;break;case"checked":rt!==Mt&&(le=!0),et=rt;break;case"defaultChecked":rt!==Mt&&(le=!0),lt=rt;break;case"value":rt!==Mt&&(le=!0),_=rt;break;case"defaultValue":rt!==Mt&&(le=!0),A=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==Mt&&Ze(t,n,Q,rt,r,Mt)}}tf(t,_,A,B,et,lt,f,u);return;case"select":rt=_=A=Q=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":rt=B;default:r.hasOwnProperty(f)||Ze(t,n,f,null,r,B)}for(u in r)if(f=r[u],B=a[u],r.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":f!==B&&(le=!0),Q=f;break;case"defaultValue":f!==B&&(le=!0),A=f;break;case"multiple":f!==B&&(le=!0),_=f;default:f!==B&&Ze(t,n,u,f,r,B)}n=A,a=_,r=rt,Q!=null?dr(t,!!a,Q,!1):!!r!=!!a&&(n!=null?dr(t,!!a,n,!0):dr(t,!!a,a?[]:"",!1));return;case"textarea":rt=Q=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Ze(t,n,A,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(le=!0),Q=u;break;case"defaultValue":u!==f&&(le=!0),rt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ze(t,n,_,u,r,f)}Mm(t,Q,rt);return;case"option":for(var Vt in a)Q=a[Vt],a.hasOwnProperty(Vt)&&Q!=null&&!r.hasOwnProperty(Vt)&&(Vt==="selected"?t.selected=!1:Ze(t,n,Vt,null,r,Q));for(B in r)Q=r[B],rt=a[B],r.hasOwnProperty(B)&&Q!==rt&&(Q!=null||rt!=null)&&(B==="selected"?(Q!==rt&&(le=!0),t.selected=Q&&typeof Q!="function"&&typeof Q!="symbol"):Ze(t,n,B,Q,r,rt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in a)Q=a[Jt],a.hasOwnProperty(Jt)&&Q!=null&&!r.hasOwnProperty(Jt)&&Ze(t,n,Jt,null,r,Q);for(et in r)if(Q=r[et],rt=a[et],r.hasOwnProperty(et)&&Q!==rt&&(Q!=null||rt!=null))switch(et){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(s(137,n));break;default:Ze(t,n,et,Q,r,rt)}return;default:if(nf(n)){for(var ve in a)Q=a[ve],a.hasOwnProperty(ve)&&Q!==void 0&&!r.hasOwnProperty(ve)&&ed(t,n,ve,void 0,r,Q);for(lt in r)Q=r[lt],rt=a[lt],!r.hasOwnProperty(lt)||Q===rt||Q===void 0&&rt===void 0||ed(t,n,lt,Q,r,rt);return}}for(var $ in a)Q=a[$],a.hasOwnProperty($)&&Q!=null&&!r.hasOwnProperty($)&&Ze(t,n,$,null,r,Q);for(Mt in r)Q=r[Mt],rt=a[Mt],!r.hasOwnProperty(Mt)||Q===rt||Q==null&&rt==null||Ze(t,n,Mt,Q,r,rt)}function D_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Uy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,A=u.duration;if(f&&A&&D_(_)){for(_=0,A=u.responseEnd,r+=1;r<a.length;r++){var B=a[r],et=B.startTime;if(et>A)break;var lt=B.transferSize,Mt=B.initiatorType;lt&&D_(Mt)&&(B=B.responseEnd,_+=lt*(B<A?1:(A-et)/(B-et)))}if(--r,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var nd=null,id=null;function hl(t){return t.nodeType===9?t:t.ownerDocument}function N_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function U_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function L_(t,n,a,r){return a=hl(a).createElement(t),a[yn]=r,a[Ln]=n,Bn(a,t,n),Bt(a),a}function ad(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var sd=null;function Ly(){var t=window.event;return t&&t.type==="popstate"?t===sd?!1:(sd=t,!0):(sd=null,!1)}var rd=typeof setTimeout=="function"?setTimeout:void 0,Oy=typeof clearTimeout=="function"?clearTimeout:void 0,O_=typeof Promise=="function"?Promise:void 0,P_=typeof requestAnimationFrame=="function"?requestAnimationFrame:rd,Py=typeof queueMicrotask=="function"?queueMicrotask:typeof O_<"u"?function(t){return O_.resolve(null).then(t).catch(Iy)}:rd;function Iy(t){setTimeout(function(){throw t})}function os(t){return t==="head"}function I_(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Jr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")pd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,pd(a);for(var f=a.firstChild;f;){var _=f.nextSibling,A=f.nodeName;f[Lt]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&pd(t.ownerDocument.body);a=u}while(a);Jr(n)}function z_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function B_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function F_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function zy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function od(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return zy(n,a,t)}function By(t){return t.documentElement.clientHeight}function Fy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Hy(t,n,a,r,u,f,_,A,B){var et=n.nodeType===9?n:n.ownerDocument;try{var lt=et.startViewTransition({update:function(){var Q=et.defaultView,rt=Q.navigation&&Q.navigation.transition,Vt=et.fonts.status;r();var Jt=[];if(Vt==="loaded"&&(By(et),et.fonts.status==="loading"&&Jt.push(et.fonts.ready)),Vt=Jt.length,t!==null)for(var ve=t.suspenseyImages,$=0,X=0;X<ve.length;X++){var nt=ve[X];if(!nt.complete){var xt=nt.getBoundingClientRect();if(0<xt.bottom&&0<xt.right&&xt.top<Q.innerHeight&&xt.left<Q.innerWidth){if($+=rv(nt),$>sc){Jt.length=Vt;break}nt=new Promise(Fy.bind(nt)),Jt.push(nt)}}}if(0<Jt.length)return Q=Promise.race([Promise.all(Jt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(u,u),(rt?Promise.allSettled([rt.finished,Q]):Q).then(f,f);if(u(),rt)return rt.finished.then(f,f);f()},types:a});et.__reactViewTransition=lt;var Mt=[];return lt.ready.then(function(){for(var Q=et.documentElement.getAnimations({subtree:!0}),rt=0;rt<Q.length;rt++){var Vt=Q[rt],Jt=Vt.effect,ve=Jt.pseudoElement;if(ve!=null&&ve.startsWith("::view-transition")){Mt.push(Vt),Vt=Jt.getKeyframes();for(var $=ve=void 0,X=!0,nt=0;nt<Vt.length;nt++){var xt=Vt[nt],Yt=xt.width;if(ve===void 0)ve=Yt;else if(ve!==Yt){X=!1;break}if(Yt=xt.height,$===void 0)$=Yt;else if($!==Yt){X=!1;break}delete xt.width,delete xt.height,xt.transform==="none"&&delete xt.transform}X&&ve!==void 0&&$!==void 0&&(Jt.setKeyframes(Vt),X=getComputedStyle(Jt.target,Jt.pseudoElement),X.width!==ve||X.height!==$)&&(X=Vt[0],X.width=ve,X.height=$,X=Vt[Vt.length-1],X.width=ve,X.height=$,Jt.setKeyframes(Vt))}}_()},function(Q){et.__reactViewTransition===lt&&(et.__reactViewTransition=null);try{typeof Q=="object"&&Q!==null&&Q.name==="InvalidStateError"&&(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null),Q!==null&&B(Q)}finally{r(),u(),_()}}),lt.finished.finally(function(){for(var Q=0;Q<Mt.length;Q++)Mt[Q].cancel();et.__reactViewTransition===lt&&(et.__reactViewTransition=null),A()}),lt}catch{return r(),u(),_(),null}}function Ys(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ys.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:E({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ys.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},Ys.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function H_(t){return{name:t,group:new Ys("group",t),imagePair:new Ys("image-pair",t),old:new Ys("old",t),new:new Ys("new",t)}}function di(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}di.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(V_(f,t,n,a)===-1){var _=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(B){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(u=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Wr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:u}),g(this._fragmentFiber.child,!1,Gy,t,A,r)}this._eventListeners=f}};function Gy(t,n,a,r){return x(t).addEventListener(n,a,r),!1}di.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=V_(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Wr(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,Vy,t,a,u),r.splice(n,1),f!==null&&f()}};function Vy(t,n,a,r){return x(t).removeEventListener(n,a,r),!1}function Wr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function G_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function V_(t,n,a,r){if(t.length===0)return-1;r=G_(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&G_(f.optionsOrUseCapture)===r)return u}return-1}di.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Wr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Wr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},di.prototype.focus=function(t){g(this._fragmentFiber.child,!0,k_,t,void 0,void 0)};function k_(t,n){return t.tag===6?!1:(t=x(t),tE(t,n))}di.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,ld,n,void 0,void 0);for(var a=n.length-1;0<=a&&!k_(n[a],t);a--);};function ld(t,n){return n.push(t),!1}di.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=x(t),t=hl(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,ky,t,void 0,void 0))};function ky(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}di.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,Xy,t,void 0,void 0)};function Xy(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}di.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,Wy,t,void 0,void 0);for(var a=n=0;a<Fi.length;a++){var r=Fi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Fi[n++]=r}Fi.length=n}};function Wy(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var Fi=[],ud=!1;function qy(t,n,a){Fi.push({fragmentInstance:t,observer:n,instance:a}),ud||(ud=!0,eE(function(){ud=!1;var r=Fi;Fi=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}di.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,Yy,t,void 0,void 0),t};function Yy(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}di.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},di.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,ld,a,void 0,void 0);var r=x(n);if(a.length===0){if(a=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),u=x(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),A=u.compareDocumentPosition(t),B=_&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||B||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Zy(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Zy(t,n,a,r,u){var f=Ht(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=S(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=O(a,f,P),n===null?n=!1:(g(n,!0,z,f,a),f=M,M=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=O(r,f,P),n===null?n=!1:(g(n,!0,L,f,r),f=M,w=M=null,n=f!==null)),n):!1}function X_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}di.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,ld,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=x(r),X_(t,a);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=x(u),X_(u,a)):x(u).scrollIntoView(t),r+=a?-1:1}};function Ky(t,n){return t=x(t),W_(t,n),!1}function W_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function q_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Wr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,A=0;A<Fi.length;A++){var B=Fi[A];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(Fi[_++]=B)}Fi.length=_,f.observe(t)}),W_(t,n))}function Qy(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Wr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?qy(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function cd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":cd(a),Ot(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Jy(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Lt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ri(t.nextSibling),t===null)break}return null}function jy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ri(t.nextSibling),t===null))return null;return t}function Y_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ri(t.nextSibling),t===null))return null;return t}function fd(t){return t.data==="$?"||t.data==="$~"}function hd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function $y(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ri(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var dd=null;function Z_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ri(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function K_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function tE(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function eE(t){P_(function(){P_(function(n){return t(n)})})}function Q_(t,n,a){switch(n=hl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function J_(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ze(t,n,r,null,Dy,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Yi&&(t.onclick=null),Ot(t)}function pd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ot(t)}var Ci=new Map,j_=new Set;function dl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ba=Ft.d;Ft.d={f:nE,r:iE,D:aE,C:sE,L:rE,m:oE,X:uE,S:lE,M:cE};function nE(){var t=ba.f(),n=Qu();return t||n}function iE(t){var n=Zt(t);n!==null&&n.tag===5&&n.type==="form"?tg(n):ba.r(t)}var qr=typeof document>"u"?null:document;function $_(t,n,a){var r=qr;if(r&&typeof n=="string"&&n){var u=xi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),j_.has(u)||(j_.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Bn(n,"link",t),Bt(n),r.head.appendChild(n)))}}function aE(t){ba.D(t),$_("dns-prefetch",t,null)}function sE(t,n){ba.C(t,n),$_("preconnect",t,n)}function rE(t,n,a){ba.L(t,n,a);var r=qr;if(r&&t&&n){var u='link[rel="preload"][as="'+xi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+xi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+xi(a.imageSizes)+'"]')):u+='[href="'+xi(t)+'"]';var f=u;switch(n){case"style":f=Yr(t);break;case"script":f=Zr(t)}if(!(Ci.has(f)||(t=E({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ci.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(pl(f))||n==="script"&&r.querySelector(ml(f))))){var _=r.createElement("link");Bn(_,"link",t),n==="style"&&(_[Wt]=!0,_.onload=_.onerror=function(){Me(_)}),Bt(_),r.head.appendChild(_)}}}function oE(t,n){ba.m(t,n);var a=qr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+xi(r)+'"][href="'+xi(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Zr(t)}if(!Ci.has(f)&&(t=E({rel:"modulepreload",href:t},n),Ci.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ml(f)))return}r=a.createElement("link"),Bn(r,"link",t),Bt(r),a.head.appendChild(r)}}}function lE(t,n,a){ba.S(t,n,a);var r=qr;if(r&&t){var u=pe(r).hoistableStyles,f=Yr(t);n=n||"default";var _=u.get(f);if(!_){var A={loading:0,preload:null};if(_=r.querySelector(pl(f)))A.loading=5;else{t=E({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ci.get(f))&&md(t,a);var B=_=r.createElement("link");Bt(B),Bn(B,"link",t),B._p=new Promise(function(et,lt){B.onload=et,B.onerror=lt}),B.addEventListener("load",function(){A.loading|=1}),B.addEventListener("error",function(){A.loading|=2}),A.loading|=4,ic(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:A},u.set(f,_)}}}function uE(t,n){ba.X(t,n);var a=qr;if(a&&t){var r=pe(a).hoistableScripts,u=Zr(t),f=r.get(u);f||(f=a.querySelector(ml(u)),f||(t=E({src:t,async:!0},n),(n=Ci.get(u))&&gd(t,n),f=a.createElement("script"),Bt(f),Bn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function cE(t,n){ba.M(t,n);var a=qr;if(a&&t){var r=pe(a).hoistableScripts,u=Zr(t),f=r.get(u);f||(f=a.querySelector(ml(u)),f||(t=E({src:t,async:!0,type:"module"},n),(n=Ci.get(u))&&gd(t,n),f=a.createElement("script"),Bt(f),Bn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function tv(t,n,a,r){var u=(u=nn.current)?dl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Yr(a.href),n=pe(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Yr(a.href);var f=pe(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(pl(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Ci.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ci.set(t,f)),fE(u,t,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Zr(a),n=pe(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Yr(t){return'href="'+xi(t)+'"'}function pl(t){return'link[rel="stylesheet"]['+t+"]"}function ev(t){return E({},t,{"data-precedence":t.precedence,precedence:null})}function fE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Wt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Wt]=!0,n.onload=n.onerror=Me.bind(null,n),Bn(n,"link",a),Bt(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Zr(t){return'[src="'+xi(t)+'"]'}function ml(t){return"script[async]"+t}function nv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+xi(a.href)+'"]');if(r)return n.instance=r,Bt(r),r;var u=E({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Bt(r),Bn(r,"style",u),ic(r,a.precedence,t),n.instance=r;case"stylesheet":u=Yr(a.href);var f=t.querySelector(pl(u));if(f)return n.state.loading|=4,n.instance=f,Bt(f),f;r=ev(a),(u=Ci.get(u))&&md(r,u),f=(t.ownerDocument||t).createElement("link"),Bt(f);var _=f;return _._p=new Promise(function(A,B){_.onload=A,_.onerror=B}),Bn(f,"link",r),n.state.loading|=4,ic(f,a.precedence,t),n.instance=f;case"script":return f=Zr(a.src),(u=t.querySelector(ml(f)))?(n.instance=u,Bt(u),u):(r=a,(u=Ci.get(f))&&(r=E({},a),gd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Bt(u),Bn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,ic(r,a.precedence,t));return n.instance}function ic(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var A=r[_];if(A.dataset.precedence===n)f=A;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function md(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function gd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ac=null;function iv(t,n,a){if(ac===null){var r=new Map,u=ac=new Map;u.set(a,r)}else u=ac,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Lt]||f[yn]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var A=r.get(_);A?A.push(f):r.set(_,[f])}}return r}function _d(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function hE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function av(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function sv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function rv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ov(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=rv(n),t.suspenseyImages.push(n)),t=mE.bind(t),n.decode().then(t,t))}function dE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Yr(r.href),f=n.querySelector(pl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=gl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Bt(f);return}f=n.ownerDocument||n,r=ev(r),(u=Ci.get(u))&&md(r,u),f=f.createElement("link"),Bt(f);var _=f;_._p=new Promise(function(A,B){_.onload=A,_.onerror=B}),Bn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=gl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var sc=0;function pE(t,n){return t.stylesheets&&t.count===0&&oc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&oc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&sc===0&&(sc=62500*Uy());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&oc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>sc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function lv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)oc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function gl(){this.count--,lv(this)}function mE(){this.imgCount--,lv(this)}var rc=null;function oc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,rc=new Map,n.forEach(gE,t),rc=null,gl.call(t))}function gE(t,n){if(!(n.state.loading&4)){var a=rc.get(t);if(a)var r=a.get(null);else{a=new Map,rc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=gl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Kr={$$typeof:it,Provider:null,Consumer:null,_currentValue:ge,_currentValue2:ge,_threadCount:0};function _E(t,n,a,r,u,f,_,A,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=cr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cr(0),this.hiddenUpdates=cr(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function uv(t,n,a,r,u,f,_,A,B,et,lt,Mt){return t=new _E(t,n,a,_,B,et,lt,Mt,A),n=1,f===!0&&(n|=24),f=$n(3,null,null,n),t.current=f,f.stateNode=t,n=Uf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},If(f),t}function cv(t){return t?(t=Mr,t):Mr}function fv(t,n,a,r,u,f){u=cv(u),r.context===null?r.context=u:r.pendingContext=u,r=Ka(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Qa(t,r,n),a!==null&&(ii(a,t,n),Yo(a,t,n))}function hv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function vd(t,n){hv(t,n),(t=t.alternate)&&hv(t,n)}function dv(t){if(t.tag===13||t.tag===31){var n=Ds(t,67108864);n!==null&&ii(n,t,67108864),vd(t,67108864)}}function pv(t){if(t.tag===13||t.tag===31){var n=hi();n=Do(n);var a=Ds(t,n);a!==null&&ii(a,t,n),vd(t,n)}}var Qr=!0;function vE(t,n,a,r){var u=Tt.T;Tt.T=null;var f=Ft.p;try{Ft.p=2,Sd(t,n,a,r)}finally{Ft.p=f,Tt.T=u}}function SE(t,n,a,r){var u=Tt.T;Tt.T=null;var f=Ft.p;try{Ft.p=8,Sd(t,n,a,r)}finally{Ft.p=f,Tt.T=u}}function Sd(t,n,a,r){if(Qr){var u=xd(r);if(u===null)td(t,n,r,lc,a),gv(t,r);else if(ME(u,t,n,a,r))r.stopPropagation();else if(gv(t,r),n&4&&-1<xE.indexOf(t)){for(;u!==null;){var f=Zt(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Ui(f.pendingLanes);if(_!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;_;){var B=1<<31-qt(_);A.entanglements[1]|=B,_&=~B}ia(f),(Ge&6)===0&&(Yu=pt()+500,ul(0))}}break;case 31:case 13:A=Ds(f,2),A!==null&&ii(A,f,2),Qu(),vd(f,2)}if(f=xd(r),f===null&&td(t,n,r,lc,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else td(t,n,r,null,a)}}function xd(t){return t=sf(t),Md(t)}var lc=null;function Md(t){if(lc=null,t=Ht(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return lc=t,null}function mv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_t()){case Dt:return 2;case F:return 8;case vt:case mt:return 32;case Ut:return 268435456;default:return 32}default:return 32}}var yd=!1,ls=null,us=null,cs=null,_l=new Map,vl=new Map,fs=[],xE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function gv(t,n){switch(t){case"focusin":case"focusout":ls=null;break;case"dragenter":case"dragleave":us=null;break;case"mouseover":case"mouseout":cs=null;break;case"pointerover":case"pointerout":_l.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":vl.delete(n.pointerId)}}function Sl(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Zt(n),n!==null&&dv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function ME(t,n,a,r,u){switch(n){case"focusin":return ls=Sl(ls,t,n,a,r,u),!0;case"dragenter":return us=Sl(us,t,n,a,r,u),!0;case"mouseover":return cs=Sl(cs,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return _l.set(f,Sl(_l.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,vl.set(f,Sl(vl.get(f)||null,t,n,a,r,u)),!0}return!1}function _v(t){var n=Ht(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Zl(t.priority,function(){pv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Zl(t.priority,function(){pv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function uc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=xd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);af=r,a.target.dispatchEvent(r),af=null}else return n=Zt(a),n!==null&&dv(n),t.blockedOn=a,!1;n.shift()}return!0}function vv(t,n,a){uc(t)&&a.delete(n)}function yE(){yd=!1,ls!==null&&uc(ls)&&(ls=null),us!==null&&uc(us)&&(us=null),cs!==null&&uc(cs)&&(cs=null),_l.forEach(vv),vl.forEach(vv)}function cc(t,n){t.blockedOn===n&&(t.blockedOn=null,yd||(yd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,yE)))}var fc=null;function Sv(t){fc!==t&&(fc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){fc===t&&(fc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(Md(r||a)===null)continue;break}var f=Zt(a);f!==null&&(t.splice(n,3),n-=3,ih(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Jr(t){function n(B){return cc(B,t)}ls!==null&&cc(ls,t),us!==null&&cc(us,t),cs!==null&&cc(cs,t),_l.forEach(n),vl.forEach(n);for(var a=0;a<fs.length;a++){var r=fs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<fs.length&&(a=fs[0],a.blockedOn===null);)_v(a),a.blockedOn===null&&fs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[Ln]||null;if(typeof f=="function")_||Sv(a);else if(_){var A=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Ln]||null)A=_.formAction;else if(Md(u)!==null)continue}else A=_.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),Sv(a)}}}function xv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Ed(t){this._internalRoot=t}hc.prototype.render=Ed.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=hi();fv(a,r,t,n,null,null)},hc.prototype.unmount=Ed.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;fv(t.current,2,null,t,null,null),Qu(),n[R]=null}};function hc(t){this._internalRoot=t}hc.prototype.unstable_scheduleHydration=function(t){if(t){var n=No();t={blockedOn:null,target:t,priority:n};for(var a=0;a<fs.length&&n!==0&&n<fs[a].priority;a++);fs.splice(a,0,t),a===0&&_v(t)}};var Mv=e.version;if(Mv!=="19.3.1")throw Error(s(527,Mv,"19.3.1"));Ft.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var EE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var dc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!dc.isDisabled&&dc.supportsFiber)try{jt=dc.inject(EE),ae=dc}catch{}}return xl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=cg,f=fg,_=hg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=uv(t,1,!1,null,null,a,r,null,u,f,_,xv),t[R]=n.current,$h(t),new Ed(n)},xl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=cg,_=fg,A=hg,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=uv(t,1,!0,n,a??null,r,u,B,f,_,A,xv),n.context=cv(null),a=n.current,r=hi(),r=Do(r),u=Ka(r),u.callback=null,Qa(a,u,r),a=r,n.current.lanes=a,Fa(n,a),ia(n),t[R]=n.current,$h(t),new hc(n)},xl.version="19.3.1",xl}var wv;function UE(){if(wv)return bd.exports;wv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),bd.exports=NE(),bd.exports}var LE=UE();const Jp="187",OE=0,Dv=1,PE=2,Ul=1,IE=2,Dl=3,er=0,Jn=1,Na=2,_o=0,Ll=1,Nv=2,Uv=3,Lv=4,zE=5,mo=100,BE=101,FE=102,HE=103,GE=104,VE=200,kE=201,XE=202,WE=203,XS=204,WS=205,qE=206,YE=207,ZE=208,KE=209,QE=210,JE=211,jE=212,$E=213,t1=214,ap=0,sp=1,rp=2,zl=3,op=4,lp=5,up=6,cp=7,jp=0,e1=1,n1=2,La=0,qS=1,YS=2,ZS=3,$p=4,KS=5,QS=6,JS=7,jS=300,xo=301,Bl=302,wd=303,Dd=304,fp=1e3,Ua=1001,hp=1002,Hn=1003,i1=1004,pc=1005,ai=1006,Nd=1007,ys=1008,_i=1009,$S=1010,tx=1011,Fl=1012,tm=1013,ua=1014,Wi=1015,ca=1016,em=1017,nm=1018,Mo=1020,ex=35902,nx=35899,ix=1021,ax=1022,oa=1023,bs=1026,Es=1027,im=1028,am=1029,nr=1030,sm=1031,rm=1033,Bc=33776,Fc=33777,Hc=33778,Gc=33779,dp=35840,pp=35841,mp=35842,gp=35843,_p=36196,vp=37492,Sp=37496,xp=37488,Mp=37489,Xc=37490,yp=37491,Ep=37808,Tp=37809,bp=37810,Ap=37811,Rp=37812,Cp=37813,wp=37814,Dp=37815,Np=37816,Up=37817,Lp=37818,Op=37819,Pp=37820,Ip=37821,zp=36492,Bp=36494,Fp=36495,Hp=36283,Gp=36284,Wc=36285,Vp=36286,a1=3200,qc=0,s1=1,Ms="",gi="srgb",Yc="srgb-linear",Zc="linear",Ke="srgb",Ud=7680,r1=519,o1=512,l1=513,u1=514,sx=515,c1=516,f1=517,rx=518,ox=519,h1=35044,Ov="300 es",qi=2e3,Hl=2001;function d1(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Kc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function p1(){const o=Kc("canvas");return o.style.display="block",o}const Pv={};function Iv(...o){const e="THREE."+o.shift();console.log(e,...o)}function lx(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ce(...o){o=lx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function ze(...o){o=lx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function vo(...o){const e=o.join(" ");e in Pv||(Pv[e]=!0,ce(...o))}function m1(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const g1={[ap]:ap,[rp]:up,[op]:op,[zl]:lp,[sp]:sp,[up]:rp,[cp]:cp,[lp]:zl};class ar{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zv=1234567;const Ol=Math.PI/180,Gl=180/Math.PI;function To(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function om(o,e){return(o%e+e)%e}function _1(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function v1(o,e,i){return o!==e?(i-o)/(e-o):0}function Pl(o,e,i){return(1-i)*o+i*e}function S1(o,e,i,s){return Pl(o,e,1-Math.exp(-i*s))}function x1(o,e=1){return e-Math.abs(om(o,e*2)-e)}function M1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function y1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function E1(o,e){return o+Math.floor(Math.random()*(e-o+1))}function T1(o,e){return o+Math.random()*(e-o)}function b1(o){return o*(.5-Math.random())}function A1(o){o!==void 0&&(zv=o);let e=zv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R1(o){return o*Ol}function C1(o){return o*Gl}function w1(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function D1(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function ux(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function N1(o,e,i,s,l){const c=Math.cos,h=Math.sin,d=c(i/2),m=h(i/2),p=c((e+s)/2),v=h((e+s)/2),g=c((e-s)/2),S=h((e-s)/2),y=c((s-e)/2),T=h((s-e)/2);switch(l){case"XYX":o.set(d*v,m*g,m*S,d*p);break;case"YZY":o.set(m*S,d*v,m*g,d*p);break;case"ZXZ":o.set(m*g,m*S,d*v,d*p);break;case"XZX":o.set(d*v,m*T,m*y,d*p);break;case"YXY":o.set(m*y,d*v,m*T,d*p);break;case"ZYZ":o.set(m*T,m*y,d*v,d*p);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function lm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cx(o,e){if(e.constructor===Float32Array)return o;const i=lm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function fx(o,e){if(e.constructor===Float32Array)return o;const i=lm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const ds={DEG2RAD:Ol,RAD2DEG:Gl,generateUUID:To,clamp:Re,euclideanModulo:om,mapLinear:_1,inverseLerp:v1,lerp:Pl,damp:S1,pingpong:x1,smoothstep:M1,smootherstep:y1,randInt:E1,randFloat:T1,randFloatSpread:b1,seededRandom:A1,degToRad:R1,radToDeg:C1,isPowerOfTwo:w1,ceilPowerOfTwo:D1,floorPowerOfTwo:ux,setQuaternionFromProperEuler:N1,normalize:fx,denormalize:cx},gm=class gm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gm.prototype.isVector2=!0;let Ce=gm;class Ia{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let m=s[l+0],p=s[l+1],v=s[l+2],g=s[l+3],S=c[h+0],y=c[h+1],T=c[h+2],C=c[h+3];if(g!==C||m!==S||p!==y||v!==T){let x=m*S+p*y+v*T+g*C;x<0&&(S=-S,y=-y,T=-T,C=-C,x=-x);let M=1-d;if(x<.9995){const w=Math.acos(x),z=Math.sin(w);M=Math.sin(M*w)/z,d=Math.sin(d*w)/z,m=m*M+S*d,p=p*M+y*d,v=v*M+T*d,g=g*M+C*d}else{m=m*M+S*d,p=p*M+y*d,v=v*M+T*d,g=g*M+C*d;const w=1/Math.sqrt(m*m+p*p+v*v+g*g);m*=w,p*=w,v*=w,g*=w}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],m=s[l+1],p=s[l+2],v=s[l+3],g=c[h],S=c[h+1],y=c[h+2],T=c[h+3];return e[i]=d*T+v*g+m*y-p*S,e[i+1]=m*T+v*S+p*g-d*y,e[i+2]=p*T+v*y+d*S-m*g,e[i+3]=v*T-d*g-m*S-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(s/2),v=d(l/2),g=d(c/2),S=m(s/2),y=m(l/2),T=m(c/2);switch(h){case"XYZ":this._x=S*v*g+p*y*T,this._y=p*y*g-S*v*T,this._z=p*v*T+S*y*g,this._w=p*v*g-S*y*T;break;case"YXZ":this._x=S*v*g+p*y*T,this._y=p*y*g-S*v*T,this._z=p*v*T-S*y*g,this._w=p*v*g+S*y*T;break;case"ZXY":this._x=S*v*g-p*y*T,this._y=p*y*g+S*v*T,this._z=p*v*T+S*y*g,this._w=p*v*g-S*y*T;break;case"ZYX":this._x=S*v*g-p*y*T,this._y=p*y*g+S*v*T,this._z=p*v*T-S*y*g,this._w=p*v*g+S*y*T;break;case"YZX":this._x=S*v*g+p*y*T,this._y=p*y*g+S*v*T,this._z=p*v*T-S*y*g,this._w=p*v*g-S*y*T;break;case"XZY":this._x=S*v*g-p*y*T,this._y=p*y*g-S*v*T,this._z=p*v*T+S*y*g,this._w=p*v*g+S*y*T;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],v=i[6],g=i[10],S=s+d+g;if(S>0){const y=.5/Math.sqrt(S+1);this._w=.25/y,this._x=(v-m)*y,this._y=(c-p)*y,this._z=(h-l)*y}else if(s>d&&s>g){const y=2*Math.sqrt(1+s-d-g);this._w=(v-m)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(c+p)/y}else if(d>g){const y=2*Math.sqrt(1+d-s-g);this._w=(c-p)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(m+v)/y}else{const y=2*Math.sqrt(1+g-s-d);this._w=(h-l)/y,this._x=(c+p)/y,this._y=(m+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,m=i._y,p=i._z,v=i._w;return this._x=s*v+h*d+l*p-c*m,this._y=l*v+h*m+c*d-s*p,this._z=c*v+h*p+s*m-l*d,this._w=h*v-s*d-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,c=e._z,h=e._w,d=this.dot(e);d<0&&(s=-s,l=-l,c=-c,h=-h,d=-d);let m=1-i;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);m=Math.sin(m*p)/v,i=Math.sin(i*p)/v,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+h*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+h*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _m=class _m{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Bv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Bv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*l-d*s),v=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+m*p+h*g-d*v,this.y=s+m*v+d*p-c*g,this.z=l+m*g+c*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Ld.copy(this).projectOnVector(e),this.sub(Ld)}reflect(e){return this.sub(Ld.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_m.prototype.isVector3=!0;let ot=_m;const Ld=new ot,Bv=new Ia,vm=class vm{constructor(e,i,s,l,c,h,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p)}set(e,i,s,l,c,h,d,m,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=m,v[6]=s,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],v=s[4],g=s[7],S=s[2],y=s[5],T=s[8],C=l[0],x=l[3],M=l[6],w=l[1],z=l[4],L=l[7],P=l[2],O=l[5],E=l[8];return c[0]=h*C+d*w+m*P,c[3]=h*x+d*z+m*O,c[6]=h*M+d*L+m*E,c[1]=p*C+v*w+g*P,c[4]=p*x+v*z+g*O,c[7]=p*M+v*L+g*E,c[2]=S*C+y*w+T*P,c[5]=S*x+y*z+T*O,c[8]=S*M+y*L+T*E,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-s*c*v+s*d*m+l*c*p-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8],g=v*h-d*p,S=d*m-v*c,y=p*c-h*m,T=i*g+s*S+l*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=g*C,e[1]=(l*p-v*s)*C,e[2]=(d*s-l*h)*C,e[3]=S*C,e[4]=(v*i-l*m)*C,e[5]=(l*c-d*i)*C,e[6]=y*C,e[7]=(s*m-p*i)*C,e[8]=(h*i-s*c)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*h+p*d)+h+e,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return vo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Od.makeScale(e,i)),this}rotate(e){return vo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Od.makeRotation(-e)),this}translate(e,i){return vo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Od.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vm.prototype.isMatrix3=!0;let he=vm;const Od=new he,Fv=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hv=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U1(){const o={enabled:!0,workingColorSpace:Yc,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ke&&(l.r=Oa(l.r),l.g=Oa(l.g),l.b=Oa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ke&&(l.r=So(l.r),l.g=So(l.g),l.b=So(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ms?Zc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Yc]:{primaries:e,whitePoint:s,transfer:Zc,toXYZ:Fv,fromXYZ:Hv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:e,whitePoint:s,transfer:Ke,toXYZ:Fv,fromXYZ:Hv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),o}const Le=U1();function Oa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function So(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let jr;class L1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{jr===void 0&&(jr=Kc("canvas")),jr.width=e.width,jr.height=e.height;const l=jr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=jr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Kc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Oa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Oa(i[s]/255)*255):i[s]=Oa(i[s]);return{data:i,width:e.width,height:e.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let O1=0;class um{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=To(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Pd(l[h].image)):c.push(Pd(l[h]))}else c=Pd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Pd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?L1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}let P1=0;const Id=new ot;class Xn extends ar{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,s=Ua,l=Ua,c=ai,h=ys,d=oa,m=_i,p=Xn.DEFAULT_ANISOTROPY,v=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=To(),this.name="",this.source=new um(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Id).x}get height(){return this.source.getSize(Id).y}get depth(){return this.source.getSize(Id).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){ce(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ce(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fp:e.x=e.x-Math.floor(e.x);break;case Ua:e.x=e.x<0?0:1;break;case hp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fp:e.y=e.y-Math.floor(e.y);break;case Ua:e.y=e.y<0?0:1;break;case hp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=jS;Xn.DEFAULT_ANISOTROPY=1;const Sm=class Sm{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,p=m[0],v=m[4],g=m[8],S=m[1],y=m[5],T=m[9],C=m[2],x=m[6],M=m[10];if(Math.abs(v-S)<.01&&Math.abs(g-C)<.01&&Math.abs(T-x)<.01){if(Math.abs(v+S)<.1&&Math.abs(g+C)<.1&&Math.abs(T+x)<.1&&Math.abs(p+y+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(p+1)/2,L=(y+1)/2,P=(M+1)/2,O=(v+S)/4,E=(g+C)/4,N=(T+x)/4;return z>L&&z>P?z<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(z),l=O/s,c=E/s):L>P?L<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(L),s=O/l,c=N/l):P<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(P),s=E/c,l=N/c),this.set(s,l,c,i),this}let w=Math.sqrt((x-T)*(x-T)+(g-C)*(g-C)+(S-v)*(S-v));return Math.abs(w)<.001&&(w=1),this.x=(x-T)/w,this.y=(g-C)/w,this.z=(S-v)/w,this.w=Math.acos((p+y+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sm.prototype.isVector4=!0;let cn=Sm;class I1 extends ar{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new cn(0,0,e,i),this.scissorTest=!1,this.viewport=new cn(0,0,e,i),this.textures=[];const l=s.count;for(let c=0;c<l;c++)this.textures[c]=new Xn({width:e,height:i,depth:s.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new um(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class la extends I1{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class hx extends Xn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class z1 extends Xn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Jc=class Jc{constructor(e,i,s,l,c,h,d,m,p,v,g,S,y,T,C,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p,v,g,S,y,T,C,x)}set(e,i,s,l,c,h,d,m,p,v,g,S,y,T,C,x){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=c,M[5]=h,M[9]=d,M[13]=m,M[2]=p,M[6]=v,M[10]=g,M[14]=S,M[3]=y,M[7]=T,M[11]=C,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jc().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/$r.setFromMatrixColumn(e,0).length(),c=1/$r.setFromMatrixColumn(e,1).length(),h=1/$r.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const S=h*v,y=h*g,T=d*v,C=d*g;i[0]=m*v,i[4]=-m*g,i[8]=p,i[1]=y+T*p,i[5]=S-C*p,i[9]=-d*m,i[2]=C-S*p,i[6]=T+y*p,i[10]=h*m}else if(e.order==="YXZ"){const S=m*v,y=m*g,T=p*v,C=p*g;i[0]=S+C*d,i[4]=T*d-y,i[8]=h*p,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=y*d-T,i[6]=C+S*d,i[10]=h*m}else if(e.order==="ZXY"){const S=m*v,y=m*g,T=p*v,C=p*g;i[0]=S-C*d,i[4]=-h*g,i[8]=T+y*d,i[1]=y+T*d,i[5]=h*v,i[9]=C-S*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const S=h*v,y=h*g,T=d*v,C=d*g;i[0]=m*v,i[4]=T*p-y,i[8]=S*p+C,i[1]=m*g,i[5]=C*p+S,i[9]=y*p-T,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const S=h*m,y=h*p,T=d*m,C=d*p;i[0]=m*v,i[4]=C-S*g,i[8]=T*g+y,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=y*g+T,i[10]=S-C*g}else if(e.order==="XZY"){const S=h*m,y=h*p,T=d*m,C=d*p;i[0]=m*v,i[4]=-g,i[8]=p*v,i[1]=S*g+C,i[5]=h*v,i[9]=y*g-T,i[2]=T*g-y,i[6]=d*v,i[10]=C*g+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B1,e,F1)}lookAt(e,i,s){const l=this.elements;return pi.subVectors(e,i),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),ps.crossVectors(s,pi),ps.lengthSq()===0&&(Math.abs(s.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),ps.crossVectors(s,pi)),ps.normalize(),mc.crossVectors(pi,ps),l[0]=ps.x,l[4]=mc.x,l[8]=pi.x,l[1]=ps.y,l[5]=mc.y,l[9]=pi.y,l[2]=ps.z,l[6]=mc.z,l[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],v=s[1],g=s[5],S=s[9],y=s[13],T=s[2],C=s[6],x=s[10],M=s[14],w=s[3],z=s[7],L=s[11],P=s[15],O=l[0],E=l[4],N=l[8],j=l[12],H=l[1],W=l[5],tt=l[9],ut=l[13],G=l[2],it=l[6],q=l[10],V=l[14],K=l[3],Z=l[7],ct=l[11],yt=l[15];return c[0]=h*O+d*H+m*G+p*K,c[4]=h*E+d*W+m*it+p*Z,c[8]=h*N+d*tt+m*q+p*ct,c[12]=h*j+d*ut+m*V+p*yt,c[1]=v*O+g*H+S*G+y*K,c[5]=v*E+g*W+S*it+y*Z,c[9]=v*N+g*tt+S*q+y*ct,c[13]=v*j+g*ut+S*V+y*yt,c[2]=T*O+C*H+x*G+M*K,c[6]=T*E+C*W+x*it+M*Z,c[10]=T*N+C*tt+x*q+M*ct,c[14]=T*j+C*ut+x*V+M*yt,c[3]=w*O+z*H+L*G+P*K,c[7]=w*E+z*W+L*it+P*Z,c[11]=w*N+z*tt+L*q+P*ct,c[15]=w*j+z*ut+L*V+P*yt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],m=e[9],p=e[13],v=e[2],g=e[6],S=e[10],y=e[14],T=e[3],C=e[7],x=e[11],M=e[15],w=m*y-p*S,z=d*y-p*g,L=d*S-m*g,P=h*y-p*v,O=h*S-m*v,E=h*g-d*v;return i*(C*w-x*z+M*L)-s*(T*w-x*P+M*O)+l*(T*z-C*P+M*E)-c*(T*L-C*O+x*E)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[1],h=e[5],d=e[9],m=e[2],p=e[6],v=e[10];return i*(h*v-d*p)-s*(c*v-d*m)+l*(c*p-h*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8],g=e[9],S=e[10],y=e[11],T=e[12],C=e[13],x=e[14],M=e[15],w=i*d-s*h,z=i*m-l*h,L=i*p-c*h,P=s*m-l*d,O=s*p-c*d,E=l*p-c*m,N=v*C-g*T,j=v*x-S*T,H=v*M-y*T,W=g*x-S*C,tt=g*M-y*C,ut=S*M-y*x,G=w*ut-z*tt+L*W+P*H-O*j+E*N;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const it=1/G;return e[0]=(d*ut-m*tt+p*W)*it,e[1]=(l*tt-s*ut-c*W)*it,e[2]=(C*E-x*O+M*P)*it,e[3]=(S*O-g*E-y*P)*it,e[4]=(m*H-h*ut-p*j)*it,e[5]=(i*ut-l*H+c*j)*it,e[6]=(x*L-T*E-M*z)*it,e[7]=(v*E-S*L+y*z)*it,e[8]=(h*tt-d*H+p*N)*it,e[9]=(s*H-i*tt-c*N)*it,e[10]=(T*O-C*L+M*w)*it,e[11]=(g*L-v*O-y*w)*it,e[12]=(d*j-h*W-m*N)*it,e[13]=(i*W-s*j+l*N)*it,e[14]=(C*z-T*P-x*w)*it,e[15]=(v*P-g*z+S*w)*it,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,m=e.z,p=c*h,v=c*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,v*d+s,v*m-l*h,0,p*m-l*d,v*m+l*h,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,v=h+h,g=d+d,S=c*p,y=c*v,T=c*g,C=h*v,x=h*g,M=d*g,w=m*p,z=m*v,L=m*g,P=s.x,O=s.y,E=s.z;return l[0]=(1-(C+M))*P,l[1]=(y+L)*P,l[2]=(T-z)*P,l[3]=0,l[4]=(y-L)*O,l[5]=(1-(S+M))*O,l[6]=(x+w)*O,l[7]=0,l[8]=(T+z)*E,l[9]=(x-w)*E,l[10]=(1-(S+C))*E,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let h=$r.set(l[0],l[1],l[2]).length();const d=$r.set(l[4],l[5],l[6]).length(),m=$r.set(l[8],l[9],l[10]).length();c<0&&(h=-h),Hi.copy(this);const p=1/h,v=1/d,g=1/m;return Hi.elements[0]*=p,Hi.elements[1]*=p,Hi.elements[2]*=p,Hi.elements[4]*=v,Hi.elements[5]*=v,Hi.elements[6]*=v,Hi.elements[8]*=g,Hi.elements[9]*=g,Hi.elements[10]*=g,i.setFromRotationMatrix(Hi),s.x=h,s.y=d,s.z=m,this}makePerspective(e,i,s,l,c,h,d=qi,m=!1){const p=this.elements,v=2*c/(i-e),g=2*c/(s-l),S=(i+e)/(i-e),y=(s+l)/(s-l);let T,C;if(m)T=c/(h-c),C=h*c/(h-c);else if(d===qi)T=-(h+c)/(h-c),C=-2*h*c/(h-c);else if(d===Hl)T=-h/(h-c),C=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=qi,m=!1){const p=this.elements,v=2/(i-e),g=2/(s-l),S=-(i+e)/(i-e),y=-(s+l)/(s-l);let T,C;if(m)T=1/(h-c),C=h/(h-c);else if(d===qi)T=-2/(h-c),C=-(h+c)/(h-c);else if(d===Hl)T=-1/(h-c),C=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=g,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Jc.prototype.isMatrix4=!0;let $e=Jc;const $r=new ot,Hi=new $e,B1=new ot(0,0,0),F1=new ot(1,1,1),ps=new ot,mc=new ot,pi=new ot,Gv=new $e,Vv=new Ia;class za{constructor(e=0,i=0,s=0,l=za.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],v=l[9],g=l[2],S=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Re(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Re(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(S,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,y),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Gv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Vv.setFromEuler(this),this.setFromQuaternion(Vv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}za.DEFAULT_ORDER="XYZ";class cm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let H1=0;const kv=new ot,to=new Ia,Aa=new $e,gc=new ot,Ml=new ot,G1=new ot,V1=new Ia,Xv=new ot(1,0,0),Wv=new ot(0,1,0),qv=new ot(0,0,1),Yv={type:"added"},k1={type:"removed"},eo={type:"childadded",child:null},zd={type:"childremoved",child:null};class Un extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=To(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Un.DEFAULT_UP.clone();const e=new ot,i=new za,s=new Ia,l=new ot(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new $e},normalMatrix:{value:new he}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return to.setFromAxisAngle(e,i),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,i){return to.setFromAxisAngle(e,i),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(Xv,e)}rotateY(e){return this.rotateOnAxis(Wv,e)}rotateZ(e){return this.rotateOnAxis(qv,e)}translateOnAxis(e,i){return kv.copy(e).applyQuaternion(this.quaternion),this.position.add(kv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Xv,e)}translateY(e){return this.translateOnAxis(Wv,e)}translateZ(e){return this.translateOnAxis(qv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Aa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?gc.copy(e):gc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Aa.lookAt(Ml,gc,this.up):Aa.lookAt(gc,Ml,this.up),this.quaternion.setFromRotationMatrix(Aa),l&&(Aa.extractRotation(l.matrixWorld),to.setFromRotationMatrix(Aa),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yv),eo.child=e,this.dispatchEvent(eo),eo.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(k1),zd.child=e,this.dispatchEvent(zd),zd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Aa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Aa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Aa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yv),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ml,e,G1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ml,V1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let h=0,d=c.length;h<d;h++)c[h].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const g=m[p];c(e.shapes,g)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),v=h(e.images),g=h(e.shapes),S=h(e.skeletons),y=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),S.length>0&&(s.skeletons=S),y.length>0&&(s.animations=y),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Un.DEFAULT_UP=new ot(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class go extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const X1={type:"move"};class Bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new go,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new go,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new go,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const C of e.hand.values()){const x=i.getJointPose(C,s),M=this._getHandJoint(p,C);x!==null&&(M.matrix.fromArray(x.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=x.radius),M.visible=x!==null}const v=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],S=v.position.distanceTo(g.position),y=.02,T=.005;p.inputState.pinching&&S>y+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=y-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(X1)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new go;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},_c={h:0,s:0,l:0};function Fd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Se{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=gi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=om(e,1),i=Re(i,0,1),s=Re(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Fd(h,c,e+1/3),this.g=Fd(h,c,e),this.b=Fd(h,c,e-1/3)}return Le.colorSpaceToWorking(this,l),this}setStyle(e,i=gi){function s(c){c!==void 0&&parseFloat(c)<1&&ce("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,i);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:ce("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=gi){const s=dx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gi){return Le.workingToColorSpace(kn.copy(this),e),Math.round(Re(kn.r*255,0,255))*65536+Math.round(Re(kn.g*255,0,255))*256+Math.round(Re(kn.b*255,0,255))}getHexString(e=gi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.workingToColorSpace(kn.copy(this),i);const s=kn.r,l=kn.g,c=kn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let m,p;const v=(d+h)/2;if(d===h)m=0,p=0;else{const g=h-d;switch(p=v<=.5?g/(h+d):g/(2-h-d),h){case s:m=(l-c)/g+(l<c?6:0);break;case l:m=(c-s)/g+2;break;case c:m=(s-l)/g+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=Le.workingColorSpace){return Le.workingToColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=gi){Le.workingToColorSpace(kn.copy(this),e);const i=kn.r,s=kn.g,l=kn.b;return e!==gi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+i,ms.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ms),e.getHSL(_c);const s=Pl(ms.h,_c.h,i),l=Pl(ms.s,_c.s,i),c=Pl(ms.l,_c.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Se;Se.NAMES=dx;class px extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new za,this.environmentIntensity=1,this.environmentRotation=new za,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Gi=new ot,Ra=new ot,Hd=new ot,Ca=new ot,no=new ot,io=new ot,Zv=new ot,Gd=new ot,Vd=new ot,kd=new ot,Xd=new cn,Wd=new cn,qd=new cn;class Xi{constructor(e=new ot,i=new ot,s=new ot){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Gi.subVectors(e,i),l.cross(Gi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Gi.subVectors(l,i),Ra.subVectors(s,i),Hd.subVectors(e,i);const h=Gi.dot(Gi),d=Gi.dot(Ra),m=Gi.dot(Hd),p=Ra.dot(Ra),v=Ra.dot(Hd),g=h*p-d*d;if(g===0)return c.set(0,0,0),null;const S=1/g,y=(p*m-d*v)*S,T=(h*v-d*m)*S;return c.set(1-y-T,T,y)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ca)===null?!1:Ca.x>=0&&Ca.y>=0&&Ca.x+Ca.y<=1}static getInterpolation(e,i,s,l,c,h,d,m){return this.getBarycoord(e,i,s,l,Ca)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ca.x),m.addScaledVector(h,Ca.y),m.addScaledVector(d,Ca.z),m)}static getInterpolatedAttribute(e,i,s,l,c,h){return Xd.setScalar(0),Wd.setScalar(0),qd.setScalar(0),Xd.fromBufferAttribute(e,i),Wd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Xd,c.x),h.addScaledVector(Wd,c.y),h.addScaledVector(qd,c.z),h}static isFrontFacing(e,i,s,l){return Gi.subVectors(s,i),Ra.subVectors(e,i),Gi.cross(Ra).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),Ra.subVectors(this.a,this.b),Gi.cross(Ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Xi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Xi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;no.subVectors(l,s),io.subVectors(c,s),Gd.subVectors(e,s);const m=no.dot(Gd),p=io.dot(Gd);if(m<=0&&p<=0)return i.copy(s);Vd.subVectors(e,l);const v=no.dot(Vd),g=io.dot(Vd);if(v>=0&&g<=v)return i.copy(l);const S=m*g-v*p;if(S<=0&&m>=0&&v<=0&&m-v>0)return h=m/(m-v),i.copy(s).addScaledVector(no,h);kd.subVectors(e,c);const y=no.dot(kd),T=io.dot(kd);if(T>=0&&y<=T)return i.copy(c);const C=y*p-m*T;if(C<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(s).addScaledVector(io,d);const x=v*T-y*g;if(x<=0&&g-v>=0&&y-T>=0)return Zv.subVectors(c,l),d=(g-v)/(g-v+(y-T)),i.copy(l).addScaledVector(Zv,d);const M=1/(x+C+S);return h=C*M,d=S*M,i.copy(s).addScaledVector(no,h).addScaledVector(io,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class sr{constructor(e=new ot(1/0,1/0,1/0),i=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Vi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Vi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Vi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Vi):Vi.fromBufferAttribute(c,h),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),vc.copy(s.boundingBox)),vc.applyMatrix4(e.matrixWorld),this.union(vc)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yl),Sc.subVectors(this.max,yl),ao.subVectors(e.a,yl),so.subVectors(e.b,yl),ro.subVectors(e.c,yl),gs.subVectors(so,ao),_s.subVectors(ro,so),Zs.subVectors(ao,ro);let i=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Zs.z,Zs.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Zs.z,0,-Zs.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Zs.y,Zs.x,0];return!Yd(i,ao,so,ro,Sc)||(i=[1,0,0,0,1,0,0,0,1],!Yd(i,ao,so,ro,Sc))?!1:(xc.crossVectors(gs,_s),i=[xc.x,xc.y,xc.z],Yd(i,ao,so,ro,Sc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wa=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Vi=new ot,vc=new sr,ao=new ot,so=new ot,ro=new ot,gs=new ot,_s=new ot,Zs=new ot,yl=new ot,Sc=new ot,xc=new ot,Ks=new ot;function Yd(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Ks.fromArray(o,c);const d=l.x*Math.abs(Ks.x)+l.y*Math.abs(Ks.y)+l.z*Math.abs(Ks.z),m=e.dot(Ks),p=i.dot(Ks),v=s.dot(Ks);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const Mn=new ot,Mc=new Ce;let W1=0;class Ts extends ar{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=h1,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=e!==void 0?lm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Mc.fromBufferAttribute(this,i),Mc.applyMatrix3(e),this.setXY(i,Mc.x,Mc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.applyMatrix3(e),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.applyMatrix4(e),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.applyNormalMatrix(e),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.transformDirection(e),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),c=this._normalize(c)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):cx(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):fx(e,this.array)}}class mx extends Ts{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class gx extends Ts{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Pa extends Ts{constructor(e,i,s){super(new Float32Array(e),i,s)}}const q1=new sr,El=new ot,Zd=new ot;class Xl{constructor(e=new ot,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):q1.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;El.subVectors(e,this.center);const i=El.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(El,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(El.copy(e.center).add(Zd)),this.expandByPoint(El.copy(e.center).sub(Zd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Y1=0;const wi=new $e,Kd=new Un,oo=new ot,mi=new sr,Tl=new sr,Dn=new ot;class rr extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=To(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d1(e)?gx:mx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new he().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,i,s){return wi.makeTranslation(e,i,s),this.applyMatrix4(wi),this}scale(e,i,s){return wi.makeScale(e,i,s),this.applyMatrix4(wi),this}lookAt(e){return Kd.lookAt(e),Kd.updateMatrix(),this.applyMatrix4(Kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Pa(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];mi.setFromBufferAttribute(c),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(e){const s=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Tl.setFromBufferAttribute(d),this.morphTargetsRelative?(Dn.addVectors(mi.min,Tl.min),mi.expandByPoint(Dn),Dn.addVectors(mi.max,Tl.max),mi.expandByPoint(Dn)):(mi.expandByPoint(Tl.min),mi.expandByPoint(Tl.max))}mi.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)Dn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Dn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Dn.fromBufferAttribute(d,p),m&&(oo.fromBufferAttribute(e,p),Dn.add(oo)),l=Math.max(l,s.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Ts(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],m=[],p=new Uint8Array(s.count);for(let j=0;j<s.count;j++)d[j]=new ot,m[j]=new ot;const v=new ot,g=new ot,S=new ot,y=new Ce,T=new Ce,C=new Ce,x=new ot,M=new ot;function w(j,H,W){p[j]=p[H]=p[W]=1,v.fromBufferAttribute(s,j),g.fromBufferAttribute(s,H),S.fromBufferAttribute(s,W),y.fromBufferAttribute(c,j),T.fromBufferAttribute(c,H),C.fromBufferAttribute(c,W),g.sub(v),S.sub(v),T.sub(y),C.sub(y);const tt=1/(T.x*C.y-C.x*T.y);isFinite(tt)&&(x.copy(g).multiplyScalar(C.y).addScaledVector(S,-T.y).multiplyScalar(tt),M.copy(S).multiplyScalar(T.x).addScaledVector(g,-C.x).multiplyScalar(tt),d[j].add(x),d[H].add(x),d[W].add(x),m[j].add(M),m[H].add(M),m[W].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let j=0,H=z.length;j<H;++j){const W=z[j],tt=W.start,ut=W.count;for(let G=tt,it=tt+ut;G<it;G+=3)w(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const L=new ot,P=new ot,O=new ot,E=new ot;function N(j){O.fromBufferAttribute(l,j),E.copy(O);const H=d[j];L.copy(H),L.sub(O.multiplyScalar(O.dot(H))).normalize(),P.crossVectors(E,H);const tt=P.dot(m[j])<0?-1:1;h.setXYZW(j,L.x,L.y,L.z,tt)}for(let j=0,H=s.count;j<H;++j)p[j]&&N(j);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Ts(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,y=s.count;S<y;S++)s.setXYZ(S,0,0,0);const l=new ot,c=new ot,h=new ot,d=new ot,m=new ot,p=new ot,v=new ot,g=new ot;if(e)for(let S=0,y=e.count;S<y;S+=3){const T=e.getX(S+0),C=e.getX(S+1),x=e.getX(S+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,x),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),d.fromBufferAttribute(s,T),m.fromBufferAttribute(s,C),p.fromBufferAttribute(s,x),d.add(v),m.add(v),p.add(v),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(C,m.x,m.y,m.z),s.setXYZ(x,p.x,p.y,p.z)}else for(let S=0,y=i.count;S<y;S+=3)l.fromBufferAttribute(i,S+0),c.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Dn.fromBufferAttribute(e,i),Dn.normalize(),e.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(d,m){const p=d.array,v=d.itemSize,g=d.normalized,S=new p.constructor(m.length*v);let y=0,T=0;for(let C=0,x=m.length;C<x;C++){d.isInterleavedBufferAttribute?y=m[C]*d.data.stride+d.offset:y=m[C]*v;for(let M=0;M<v;M++)S[T++]=p[y++]}return new Ts(S,v,g)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new rr,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let v=0,g=p.length;v<g;v++){const S=p[v],y=e(S,s);m.push(y)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let g=0,S=p.length;g<S;g++){const y=p[g];v.push(y.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=e.morphAttributes;for(const p in c){const v=[],g=c[p];for(let S=0,y=g.length;S<y;S++)v.push(g[S].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const g=h[p];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qd=new ot,Z1=new ot,K1=new he;class Ss{constructor(e=new ot(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Qd.subVectors(s,i).cross(Z1.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Qd),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const h=-(e.start.dot(this.normal)+this.constant)/c;return s===!0&&(h<0||h>1)?null:i.copy(e.start).addScaledVector(l,h)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||K1.getNormalMatrix(e),l=this.coplanarPoint(Qd).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Q1=0;class bo extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=To(),this.name="",this.type="Material",this.blending=Ll,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=XS,this.blendDst=WS,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=zl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ud,this.stencilZFail=Ud,this.stencilZPass=Ud,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){ce(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ce(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Ss().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Ce().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Da=new ot,Jd=new ot,yc=new ot,Ec=new ot;class _x{constructor(e=new ot,i=new ot(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Da)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Da.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Da.copy(this.origin).addScaledVector(this.direction,i),Da.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Jd.copy(e).add(i).multiplyScalar(.5),yc.copy(i).sub(e).normalize(),Ec.copy(this.origin).sub(Jd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(yc),d=Ec.dot(this.direction),m=-Ec.dot(yc),p=Ec.lengthSq(),v=Math.abs(1-h*h);let g,S,y,T;if(v>0)if(g=h*m-d,S=h*d-m,T=c*v,g>=0)if(S>=-T)if(S<=T){const C=1/v;g*=C,S*=C,y=g*(g+h*S+2*d)+S*(h*g+S+2*m)+p}else S=c,g=Math.max(0,-(h*S+d)),y=-g*g+S*(S+2*m)+p;else S=-c,g=Math.max(0,-(h*S+d)),y=-g*g+S*(S+2*m)+p;else S<=-T?(g=Math.max(0,-(-h*c+d)),S=g>0?-c:Math.min(Math.max(-c,-m),c),y=-g*g+S*(S+2*m)+p):S<=T?(g=0,S=Math.min(Math.max(-c,-m),c),y=S*(S+2*m)+p):(g=Math.max(0,-(h*c+d)),S=g>0?c:Math.min(Math.max(-c,-m),c),y=-g*g+S*(S+2*m)+p);else S=h>0?-c:c,g=Math.max(0,-(h*S+d)),y=-g*g+S*(S+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Jd).addScaledVector(yc,S),y}intersectSphere(e,i){if(e.radius<0)return null;Da.subVectors(e.center,this.origin);const s=Da.dot(this.direction),l=Da.dot(Da)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,m;const p=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,S=this.origin;return p>=0?(s=(e.min.x-S.x)*p,l=(e.max.x-S.x)*p):(s=(e.max.x-S.x)*p,l=(e.min.x-S.x)*p),v>=0?(c=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(c=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-S.z)*g,m=(e.max.z-S.z)*g):(d=(e.max.z-S.z)*g,m=(e.min.z-S.z)*g),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Da)!==null}intersectTriangle(e,i,s,l,c){const h=this.origin,d=this.direction,m=d.x,p=d.y,v=d.z,g=e.x-h.x,S=e.y-h.y,y=e.z-h.z,T=i.x-h.x,C=i.y-h.y,x=i.z-h.z,M=s.x-h.x,w=s.y-h.y,z=s.z-h.z,L=Math.abs(m),P=Math.abs(p),O=Math.abs(v);let E,N,j,H,W,tt,ut,G,it,q,V,K;if(L>=P&&L>=O?(j=m,tt=g,it=T,K=M,m>=0?(E=p,N=v,H=S,W=y,ut=C,G=x,q=w,V=z):(E=v,N=p,H=y,W=S,ut=x,G=C,q=z,V=w)):P>=O?(j=p,tt=S,it=C,K=w,p>=0?(E=v,N=m,H=y,W=g,ut=x,G=T,q=z,V=M):(E=m,N=v,H=g,W=y,ut=T,G=x,q=M,V=z)):(j=v,tt=y,it=x,K=z,v>=0?(E=m,N=p,H=g,W=S,ut=T,G=C,q=M,V=w):(E=p,N=m,H=S,W=g,ut=C,G=T,q=w,V=M)),j===0)return null;const Z=E/j,ct=N/j,yt=1/j,Gt=H-Z*tt,$t=W-ct*tt,U=ut-Z*it,J=G-ct*it,St=q-Z*K,At=V-ct*K,bt=St*J-At*U,zt=Gt*At-$t*St,ee=U*$t-J*Gt;if(l){if(bt<0||zt<0||ee<0)return null}else if((bt<0||zt<0||ee<0)&&(bt>0||zt>0||ee>0))return null;const Tt=bt+zt+ee;if(Tt===0)return null;const Ft=yt*(bt*tt+zt*it+ee*K);return(Tt>0?Ft<0:Ft>0)?null:this.at(Ft/Tt,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vx extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new za,this.combine=jp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kv=new $e,Qs=new _x,Tc=new Xl,Qv=new ot,bc=new ot,Ac=new ot,Rc=new ot,jd=new ot,Cc=new ot,Jv=new ot,wc=new ot;class Nn extends Un{constructor(e=new rr,i=new vx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){Cc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const v=d[m],g=c[m];v!==0&&(jd.fromBufferAttribute(g,e),h?Cc.addScaledVector(jd,v):Cc.addScaledVector(jd.sub(i),v))}i.add(Cc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Tc.copy(s.boundingSphere),Tc.applyMatrix4(c),Qs.copy(e.ray).recast(e.near),!(Tc.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Tc,Qv)===null||Qs.origin.distanceToSquared(Qv)>(e.far-e.near)**2))&&(Kv.copy(c).invert(),Qs.copy(e.ray).applyMatrix4(Kv),!(s.boundingBox!==null&&Qs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Qs)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,S=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,C=S.length;T<C;T++){const x=S[T],M=h[x.materialIndex],w=Math.max(x.start,y.start),z=Math.min(d.count,Math.min(x.start+x.count,y.start+y.count));for(let L=w,P=z;L<P;L+=3){const O=d.getX(L),E=d.getX(L+1),N=d.getX(L+2);l=Dc(this,M,e,s,p,v,g,O,E,N),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),C=Math.min(d.count,y.start+y.count);for(let x=T,M=C;x<M;x+=3){const w=d.getX(x),z=d.getX(x+1),L=d.getX(x+2);l=Dc(this,h,e,s,p,v,g,w,z,L),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let T=0,C=S.length;T<C;T++){const x=S[T],M=h[x.materialIndex],w=Math.max(x.start,y.start),z=Math.min(m.count,Math.min(x.start+x.count,y.start+y.count));for(let L=w,P=z;L<P;L+=3){const O=L,E=L+1,N=L+2;l=Dc(this,M,e,s,p,v,g,O,E,N),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),C=Math.min(m.count,y.start+y.count);for(let x=T,M=C;x<M;x+=3){const w=x,z=x+1,L=x+2;l=Dc(this,h,e,s,p,v,g,w,z,L),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function J1(o,e,i,s,l,c,h,d){let m;if(e.side===Jn?m=s.intersectTriangle(h,c,l,!0,d):m=s.intersectTriangle(l,c,h,e.side===er,d),m===null)return null;wc.copy(d),wc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(wc);return p<i.near||p>i.far?null:{distance:p,point:wc.clone(),object:o}}function Dc(o,e,i,s,l,c,h,d,m,p){o.getVertexPosition(d,bc),o.getVertexPosition(m,Ac),o.getVertexPosition(p,Rc);const v=J1(o,e,i,s,bc,Ac,Rc,Jv);if(v){const g=new ot;Xi.getBarycoord(Jv,bc,Ac,Rc,g),l&&(v.uv=Xi.getInterpolatedAttribute(l,d,m,p,g,new Ce)),c&&(v.uv1=Xi.getInterpolatedAttribute(c,d,m,p,g,new Ce)),h&&(v.normal=Xi.getInterpolatedAttribute(h,d,m,p,g,new ot),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:m,c:p,normal:new ot,materialIndex:0};Xi.getNormal(bc,Ac,Rc,S.normal),v.face=S,v.barycoord=g}return v}class Sx extends Xn{constructor(e=null,i=1,s=1,l,c,h,d,m,p=Hn,v=Hn,g,S){super(null,h,d,m,p,v,l,c,g,S),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jv extends Ts{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const lo=new $e,$v=new $e,Nc=[],tS=new sr,j1=new $e,bl=new Nn,Al=new Xl;class $1 extends Nn{constructor(e,i,s){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new jv(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,j1)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,lo),tS.copy(e.boundingBox).applyMatrix4(lo),this.boundingBox.union(tS)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,lo),Al.copy(e.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(Al)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){return i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,h=e*c+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(e,i){const s=this.matrixWorld,l=this.count;if(bl.geometry=this.geometry,bl.material=this.material,bl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(s),e.ray.intersectsSphere(Al)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,lo),$v.multiplyMatrices(s,lo),bl.matrixWorld=$v,bl.raycast(e,Nc);for(let h=0,d=Nc.length;h<d;h++){const m=Nc[h];m.instanceId=c,m.object=this,i.push(m)}Nc.length=0}}setColorAt(e,i){return this.instanceColor===null&&(this.instanceColor=new jv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,i){return i.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new Sx(new Float32Array(l*this.count),l,this.count,im,Wi));const c=this.morphTexture.source.data.data;let h=0;for(let p=0;p<s.length;p++)h+=s[p];const d=this.geometry.morphTargetsRelative?1:1-h,m=l*e;return c[m]=d,c.set(s,m+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Js=new Xl,tT=new Ce(.5,.5),Uc=new ot;class Vl{constructor(e=new Ss,i=new Ss,s=new Ss,l=new Ss,c=new Ss,h=new Ss){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=qi,s=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],m=c[2],p=c[3],v=c[4],g=c[5],S=c[6],y=c[7],T=c[8],C=c[9],x=c[10],M=c[11],w=c[12],z=c[13],L=c[14],P=c[15];if(l[0].setComponents(p-h,y-v,M-T,P-w).normalize(),l[1].setComponents(p+h,y+v,M+T,P+w).normalize(),l[2].setComponents(p+d,y+g,M+C,P+z).normalize(),l[3].setComponents(p-d,y-g,M-C,P-z).normalize(),s)l[4].setComponents(m,S,x,L).normalize(),l[5].setComponents(p-m,y-S,M-x,P-L).normalize();else if(l[4].setComponents(p-m,y-S,M-x,P-L).normalize(),i===qi)l[5].setComponents(p+m,y+S,M+x,P+L).normalize();else if(i===Hl)l[5].setComponents(m,S,x,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Js.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);const i=tT.distanceTo(e.center);return Js.radius=.7071067811865476+i,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Uc.x=l.normal.x>0?e.max.x:e.min.x,Uc.y=l.normal.y>0?e.max.y:e.min.y,Uc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const eS=new $e;class fm{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const c=i[l];eS.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),s[l]===void 0&&(s[l]=new Vl),s[l].setFromProjectionMatrix(eS,c.coordinateSystem,c.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new Vl),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new fm().copy(this)}}class xx extends Xn{constructor(e=[],i=xo,s,l,c,h,d,m,p,v){super(e,i,s,l,c,h,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mx extends Xn{constructor(e,i,s,l,c,h,d,m,p){super(e,i,s,l,c,h,d,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yo extends Xn{constructor(e,i,s=ua,l,c,h,d=Hn,m=Hn,p,v=bs,g=1){if(v!==bs&&v!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:g};super(S,l,c,h,d,m,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new um(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class yx extends yo{constructor(e,i=ua,s=xo,l,c,h=Hn,d=Hn,m,p=bs){const v={width:e,height:e,depth:1},g=[v,v,v,v,v,v];super(e,e,i,s,l,c,h,d,m,p),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ex extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class or extends rr{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],v=[],g=[];let S=0,y=0;T("z","y","x",-1,-1,s,i,e,h,c,0),T("z","y","x",1,-1,s,i,-e,h,c,1),T("x","z","y",1,1,e,s,i,l,h,2),T("x","z","y",1,-1,e,s,-i,l,h,3),T("x","y","z",1,-1,e,i,s,l,c,4),T("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new Pa(p,3)),this.setAttribute("normal",new Pa(v,3)),this.setAttribute("uv",new Pa(g,2));function T(C,x,M,w,z,L,P,O,E,N,j){const H=L/E,W=P/N,tt=L/2,ut=P/2,G=O/2,it=E+1,q=N+1;let V=0,K=0;const Z=new ot;for(let ct=0;ct<q;ct++){const yt=ct*W-ut;for(let Gt=0;Gt<it;Gt++){const $t=Gt*H-tt;Z[C]=$t*w,Z[x]=yt*z,Z[M]=G,p.push(Z.x,Z.y,Z.z),Z[C]=0,Z[x]=0,Z[M]=O>0?1:-1,v.push(Z.x,Z.y,Z.z),g.push(Gt/E),g.push(1-ct/N),V+=1}}for(let ct=0;ct<N;ct++)for(let yt=0;yt<E;yt++){const Gt=S+yt+it*ct,$t=S+yt+it*(ct+1),U=S+(yt+1)+it*(ct+1),J=S+(yt+1)+it*ct;m.push(Gt,$t,J),m.push($t,U,J),K+=6}d.addGroup(y,K,j),y+=K,S+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Wl extends rr{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,v=m+1,g=e/d,S=i/m,y=[],T=[],C=[],x=[];for(let M=0;M<v;M++){const w=M*S-h;for(let z=0;z<p;z++){const L=z*g-c;T.push(L,-w,0),C.push(0,0,1),x.push(z/d),x.push(1-M/m)}}for(let M=0;M<m;M++)for(let w=0;w<d;w++){const z=w+p*M,L=w+p*(M+1),P=w+1+p*(M+1),O=w+1+p*M;y.push(z,L,O),y.push(L,P,O)}this.setIndex(y),this.setAttribute("position",new Pa(T,3)),this.setAttribute("normal",new Pa(C,3)),this.setAttribute("uv",new Pa(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.width,e.height,e.widthSegments,e.heightSegments)}}function Eo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(nS(l))l.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(nS(l[0])){const c=[];for(let h=0,d=l.length;h<d;h++)c[h]=l[h].clone();e[i][s]=c}else e[i][s]=l.slice();else e[i][s]=l}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const s=Eo(o[i]);for(const l in s)e[l]=s[l]}return e}function nS(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function eT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Tx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const nT={clone:Eo,merge:Kn};var iT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ir extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iT,this.fragmentShader=aT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=eT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Se().setHex(l.value);break;case"v2":this.uniforms[s].value=new Ce().fromArray(l.value);break;case"v3":this.uniforms[s].value=new ot().fromArray(l.value);break;case"v4":this.uniforms[s].value=new cn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new he().fromArray(l.value);break;case"m4":this.uniforms[s].value=new $e().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class sT extends ir{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class kp extends bo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new za,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class iS extends kp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class rT extends bo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new za,this.combine=jp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oT extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=a1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lT extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class hm extends Un{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class uT extends hm{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const $d=new $e,aS=new ot,sS=new ot;class bx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vl,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;aS.setFromMatrixPosition(e.matrixWorld),i.position.copy(aS),sS.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(sS),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,s,l){$d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix($d,e.coordinateSystem,e.reversedDepth);const c=this._frameExtents,h=l?l.z/c.x:1,d=l?l.w/c.y:1,m=l?l.x/c.x:0,p=l?l.y/c.y:0;e.coordinateSystem===Hl||e.reversedDepth?i.set(.5*h,0,0,.5*h+m,0,.5*d,0,.5*d+p,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+m,0,.5*d,0,.5*d+p,0,0,.5,.5,0,0,0,1),i.multiply($d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lc=new ot,Oc=new Ia,aa=new ot;class Ax extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lc,Oc,aa),aa.x===1&&aa.y===1&&aa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Oc,aa.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(Lc,Oc,aa),aa.x===1&&aa.y===1&&aa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Oc,aa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const vs=new ot,rS=new Ce,oS=new Ce;class Ni extends Ax{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Gl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,i){return this.getViewBounds(e,rS,oS),i.subVectors(oS,rS)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ol*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class cT extends bx{constructor(){super(new Ni(90,1,.5,500)),this.isPointLightShadow=!0}}class fT extends hm{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new cT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class Rx extends Ax{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class hT extends bx{constructor(){super(new Rx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dT extends hm{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new hT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const uo=-90,co=1;class Xp extends Un{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ni(uo,co,e,i);l.layers=this.layers,this.add(l);const c=new Ni(uo,co,e,i);c.layers=this.layers,this.add(c);const h=new Ni(uo,co,e,i);h.layers=this.layers,this.add(h);const d=new Ni(uo,co,e,i);d.layers=this.layers,this.add(d);const m=new Ni(uo,co,e,i);m.layers=this.layers,this.add(m);const p=new Ni(uo,co,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(e===qi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Hl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,v]=this.children,g=e.getRenderTarget(),S=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(s,1,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,2,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,3,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(s,4,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),s.texture.mipmapsAutoUpdate=C,e.setRenderTarget(s,5,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(g,S,y),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class pT extends Ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const lS=new $e;class mT{constructor(e,i,s=0,l=1/0){this.ray=new _x(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new cm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):ze("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return lS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lS),this}intersectObject(e,i=!0,s=[]){return Wp(e,this,s,i),s.sort(uS),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)Wp(e[l],this,s,i);return s.sort(uS),s}}function uS(o,e){return o.distance-e.distance}function Wp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)Wp(c[h],e,i,!0)}}function cS(o,e,i,s){const l=gT(s);switch(i){case ix:return o*e;case im:return o*e/l.components*l.byteLength;case am:return o*e/l.components*l.byteLength;case nr:return o*e*2/l.components*l.byteLength;case sm:return o*e*2/l.components*l.byteLength;case ax:return o*e*3/l.components*l.byteLength;case oa:return o*e*4/l.components*l.byteLength;case rm:return o*e*4/l.components*l.byteLength;case Bc:case Fc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Hc:case Gc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case pp:case gp:return Math.max(o,16)*Math.max(e,8)/4;case dp:case mp:return Math.max(o,8)*Math.max(e,8)/2;case _p:case vp:case xp:case Mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Sp:case Xc:case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case bp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Pp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Ip:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case zp:case Bp:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Hp:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Wc:case Vp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function gT(o){switch(o){case _i:case $S:return{byteLength:1,components:1};case Fl:case tx:case ca:return{byteLength:2,components:1};case em:case nm:return{byteLength:2,components:4};case ua:case tm:case Wi:return{byteLength:4,components:1};case ex:case nx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jp}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jp);function Cx(){let o=null,e=!1,i=null,s=null;function l(c,h){s=o.requestAnimationFrame(l),i(c,h)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function _T(o){const e=new WeakMap;function i(d,m){const p=d.array,v=d.usage,g=p.byteLength,S=o.createBuffer();o.bindBuffer(m,S),o.bufferData(m,p,v),d.onUploadCallback();let y;if(p instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=o.SHORT;else if(p instanceof Uint32Array)y=o.UNSIGNED_INT;else if(p instanceof Int32Array)y=o.INT;else if(p instanceof Int8Array)y=o.BYTE;else if(p instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,m,p){const v=m.array,g=m.updateRanges;if(o.bindBuffer(p,d),g.length===0)o.bufferSubData(p,0,v);else{g.sort((y,T)=>y.start-T.start);let S=0;for(let y=1;y<g.length;y++){const T=g[S],C=g[y];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++S,g[S]=C)}g.length=S+1;for(let y=0,T=g.length;y<T;y++){const C=g[y];o.bufferSubData(p,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:h}}var vT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ST=`#ifdef USE_ALPHAHASH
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
#endif`,xT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,MT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ET=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,TT=`#ifdef USE_AOMAP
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
#endif`,bT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,AT=`#ifdef USE_BATCHING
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
#endif`,RT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,CT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NT=`#ifdef USE_IRIDESCENCE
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
#endif`,UT=`#ifdef USE_BUMPMAP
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
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,PT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,IT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,BT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,FT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,HT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,GT=`#define PI 3.141592653589793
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
} // validated`,VT=`vec3 transformedNormal = objectNormal;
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
#endif`,kT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,XT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,WT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YT="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,KT=`#ifdef USE_ENVMAP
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
#endif`,QT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,JT=`#ifdef USE_ENVMAP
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
#endif`,jT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$T=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ib=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ab=`#ifdef USE_GRADIENTMAP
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
}`,sb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ub=`#ifdef USE_ENVMAP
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
#endif`,cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pb=`PhysicalMaterial material;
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
#endif`,mb=`uniform sampler2D dfgLUT;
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
}`,gb=`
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
#endif`,_b=`#if defined( RE_IndirectDiffuse )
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ab=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rb=`#if defined( USE_POINTS_UV )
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
#endif`,Cb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Db=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ub=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lb=`#ifdef USE_MORPHTARGETS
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
#endif`,Ob=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hb=`#ifdef USE_NORMALMAP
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
#endif`,Gb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$b=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nA=`float getShadowMask() {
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
}`,iA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aA=`#ifdef USE_SKINNING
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
#endif`,sA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rA=`#ifdef USE_SKINNING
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
#endif`,oA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fA=`#ifdef USE_TRANSMISSION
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
#endif`,hA=`#ifdef USE_TRANSMISSION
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
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _A=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vA=`uniform sampler2D t2D;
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
}`,SA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xA=`uniform float backgroundBlurriness;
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
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EA=`#include <common>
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
}`,TA=`#if DEPTH_PACKING == 3200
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
}`,bA=`#define DISTANCE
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
}`,AA=`#define DISTANCE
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`uniform float scale;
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
}`,DA=`uniform vec3 diffuse;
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
}`,NA=`#include <common>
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
}`,UA=`uniform vec3 diffuse;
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
}`,LA=`#define LAMBERT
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
}`,OA=`#define LAMBERT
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
}`,PA=`#define MATCAP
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
}`,IA=`#define MATCAP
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
}`,zA=`#define NORMAL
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
}`,BA=`#define NORMAL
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
}`,FA=`#define PHONG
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
}`,HA=`#define PHONG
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
}`,GA=`#define STANDARD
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
}`,VA=`#define STANDARD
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
}`,kA=`#define TOON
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
}`,XA=`#define TOON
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
}`,WA=`uniform float size;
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
}`,qA=`uniform vec3 diffuse;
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
}`,YA=`#include <common>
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
}`,ZA=`uniform vec3 color;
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
}`,KA=`uniform float rotation;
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
}`,QA=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:vT,alphahash_pars_fragment:ST,alphamap_fragment:xT,alphamap_pars_fragment:MT,alphatest_fragment:yT,alphatest_pars_fragment:ET,aomap_fragment:TT,aomap_pars_fragment:bT,batching_pars_vertex:AT,batching_vertex:RT,begin_vertex:CT,beginnormal_vertex:wT,bsdfs:DT,iridescence_fragment:NT,bumpmap_pars_fragment:UT,clipping_planes_fragment:LT,clipping_planes_pars_fragment:OT,clipping_planes_pars_vertex:PT,clipping_planes_vertex:IT,color_fragment:zT,color_pars_fragment:BT,color_pars_vertex:FT,color_vertex:HT,common:GT,defaultnormal_vertex:VT,displacementmap_pars_vertex:kT,displacementmap_vertex:XT,emissivemap_fragment:WT,emissivemap_pars_fragment:qT,colorspace_fragment:YT,colorspace_pars_fragment:ZT,envmap_fragment:KT,envmap_common_pars_fragment:QT,envmap_pars_fragment:JT,envmap_pars_vertex:jT,envmap_physical_pars_fragment:ub,envmap_vertex:$T,fog_vertex:tb,fog_pars_vertex:eb,fog_fragment:nb,fog_pars_fragment:ib,gradientmap_pars_fragment:ab,lightmap_pars_fragment:sb,lights_lambert_fragment:rb,lights_lambert_pars_fragment:ob,lights_pars_begin:lb,lights_toon_fragment:cb,lights_toon_pars_fragment:fb,lights_phong_fragment:hb,lights_phong_pars_fragment:db,lights_physical_fragment:pb,lights_physical_pars_fragment:mb,lights_fragment_begin:gb,lights_fragment_maps:_b,lights_fragment_end:vb,lightprobes_pars_fragment:Sb,logdepthbuf_fragment:xb,logdepthbuf_pars_fragment:Mb,logdepthbuf_pars_vertex:yb,logdepthbuf_vertex:Eb,map_fragment:Tb,map_pars_fragment:bb,map_particle_fragment:Ab,map_particle_pars_fragment:Rb,metalnessmap_fragment:Cb,metalnessmap_pars_fragment:wb,morphinstance_vertex:Db,morphcolor_vertex:Nb,morphnormal_vertex:Ub,morphtarget_pars_vertex:Lb,morphtarget_vertex:Ob,normal_fragment_begin:Pb,normal_fragment_maps:Ib,normal_pars_fragment:zb,normal_pars_vertex:Bb,normal_vertex:Fb,normalmap_pars_fragment:Hb,clearcoat_normal_fragment_begin:Gb,clearcoat_normal_fragment_maps:Vb,clearcoat_pars_fragment:kb,iridescence_pars_fragment:Xb,opaque_fragment:Wb,packing:qb,premultiplied_alpha_fragment:Yb,project_vertex:Zb,dithering_fragment:Kb,dithering_pars_fragment:Qb,roughnessmap_fragment:Jb,roughnessmap_pars_fragment:jb,shadowmap_pars_fragment:$b,shadowmap_pars_vertex:tA,shadowmap_vertex:eA,shadowmask_pars_fragment:nA,skinbase_vertex:iA,skinning_pars_vertex:aA,skinning_vertex:sA,skinnormal_vertex:rA,specularmap_fragment:oA,specularmap_pars_fragment:lA,tonemapping_fragment:uA,tonemapping_pars_fragment:cA,transmission_fragment:fA,transmission_pars_fragment:hA,uv_pars_fragment:dA,uv_pars_vertex:pA,uv_vertex:mA,worldpos_vertex:gA,background_vert:_A,background_frag:vA,backgroundCube_vert:SA,backgroundCube_frag:xA,cube_vert:MA,cube_frag:yA,depth_vert:EA,depth_frag:TA,distance_vert:bA,distance_frag:AA,equirect_vert:RA,equirect_frag:CA,linedashed_vert:wA,linedashed_frag:DA,meshbasic_vert:NA,meshbasic_frag:UA,meshlambert_vert:LA,meshlambert_frag:OA,meshmatcap_vert:PA,meshmatcap_frag:IA,meshnormal_vert:zA,meshnormal_frag:BA,meshphong_vert:FA,meshphong_frag:HA,meshphysical_vert:GA,meshphysical_frag:VA,meshtoon_vert:kA,meshtoon_frag:XA,points_vert:WA,points_frag:qA,shadow_vert:YA,shadow_frag:ZA,sprite_vert:KA,sprite_frag:QA},Xt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ra={basic:{uniforms:Kn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Kn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Kn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Kn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Kn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Se(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Kn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Kn([Xt.points,Xt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Kn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Kn([Xt.common,Xt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Kn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Kn([Xt.sprite,Xt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Kn([Xt.common,Xt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Kn([Xt.lights,Xt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ra.physical={uniforms:Kn([ra.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Pc={r:0,b:0,g:0},JA=new $e,wx=new he;wx.set(-1,0,0,0,1,0,0,0,1);function jA(o,e,i,s,l,c){const h=new Se(0);let d=l===!0?0:1,m,p,v=null,g=0,S=null;function y(w){let z=w.isScene===!0?w.background:null;if(z&&z.isTexture){const L=w.backgroundBlurriness>0;z=e.get(z,L)}return z}function T(w){let z=!1;const L=y(w);L===null?x(h,d):L&&L.isColor&&(x(L,1),z=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,c):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||z)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function C(w,z){const L=y(z);L&&L.isCubeTexture?(p===void 0&&(p=new Nn(new or(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:Eo(ra.backgroundCube.uniforms),vertexShader:ra.backgroundCube.vertexShader,fragmentShader:ra.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(P,O,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=L,p.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(JA.makeRotationFromEuler(z.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(wx),p.material.toneMapped=Le.getTransfer(L.colorSpace)!==Ke,(v!==L||g!==L.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,v=L,g=L.version,S=o.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)):L&&L.isTexture&&(m===void 0&&(m=new Nn(new Wl(2,2),new ir({name:"BackgroundMaterial",uniforms:Eo(ra.background.uniforms),vertexShader:ra.background.vertexShader,fragmentShader:ra.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=L,m.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,m.material.toneMapped=Le.getTransfer(L.colorSpace)!==Ke,L.matrixAutoUpdate===!0&&L.updateMatrix(),m.material.uniforms.uvTransform.value.copy(L.matrix),(v!==L||g!==L.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,v=L,g=L.version,S=o.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function x(w,z){w.getRGB(Pc,Tx(o)),i.buffers.color.setClear(Pc.r,Pc.g,Pc.b,z,c)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(w,z=1){h.set(w),d=z,x(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(w){d=w,x(h,d)},render:T,addToRenderList:C,dispose:M}}function $A(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let c=l,h=!1;function d(W,tt,ut,G,it){let q=!1;const V=g(W,G,ut,tt);c!==V&&(c=V,p(c.object)),q=y(W,G,ut,it),q&&T(W,G,ut,it),it!==null&&e.update(it,o.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,L(W,tt,ut,G),it!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function m(){return o.createVertexArray()}function p(W){return o.bindVertexArray(W)}function v(W){return o.deleteVertexArray(W)}function g(W,tt,ut,G){const it=G.wireframe===!0;let q=s[tt.id];q===void 0&&(q={},s[tt.id]=q);const V=W.isInstancedMesh===!0?W.id:0;let K=q[V];K===void 0&&(K={},q[V]=K);let Z=K[ut.id];Z===void 0&&(Z={},K[ut.id]=Z);let ct=Z[it];return ct===void 0&&(ct=S(m()),Z[it]=ct),ct}function S(W){const tt=[],ut=[],G=[];for(let it=0;it<i;it++)tt[it]=0,ut[it]=0,G[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:ut,attributeDivisors:G,object:W,attributes:{},index:null}}function y(W,tt,ut,G){const it=c.attributes,q=tt.attributes;let V=0;const K=ut.getAttributes();for(const Z in K)if(K[Z].location>=0){const yt=it[Z];let Gt=q[Z];if(Gt===void 0&&(Z==="instanceMatrix"&&W.instanceMatrix&&(Gt=W.instanceMatrix),Z==="instanceColor"&&W.instanceColor&&(Gt=W.instanceColor)),yt===void 0||yt.attribute!==Gt||Gt&&yt.data!==Gt.data)return!0;V++}return c.attributesNum!==V||c.index!==G}function T(W,tt,ut,G){const it={},q=tt.attributes;let V=0;const K=ut.getAttributes();for(const Z in K)if(K[Z].location>=0){let yt=q[Z];yt===void 0&&(Z==="instanceMatrix"&&W.instanceMatrix&&(yt=W.instanceMatrix),Z==="instanceColor"&&W.instanceColor&&(yt=W.instanceColor));const Gt={};Gt.attribute=yt,yt&&yt.data&&(Gt.data=yt.data),it[Z]=Gt,V++}c.attributes=it,c.attributesNum=V,c.index=G}function C(){const W=c.newAttributes;for(let tt=0,ut=W.length;tt<ut;tt++)W[tt]=0}function x(W){M(W,0)}function M(W,tt){const ut=c.newAttributes,G=c.enabledAttributes,it=c.attributeDivisors;ut[W]=1,G[W]===0&&(o.enableVertexAttribArray(W),G[W]=1),it[W]!==tt&&(o.vertexAttribDivisor(W,tt),it[W]=tt)}function w(){const W=c.newAttributes,tt=c.enabledAttributes;for(let ut=0,G=tt.length;ut<G;ut++)tt[ut]!==W[ut]&&(o.disableVertexAttribArray(ut),tt[ut]=0)}function z(W,tt,ut,G,it,q,V){V===!0?o.vertexAttribIPointer(W,tt,ut,it,q):o.vertexAttribPointer(W,tt,ut,G,it,q)}function L(W,tt,ut,G){C();const it=G.attributes,q=ut.getAttributes(),V=tt.defaultAttributeValues;for(const K in q){const Z=q[K];if(Z.location>=0){let ct=it[K];if(ct===void 0&&(K==="instanceMatrix"&&W.instanceMatrix&&(ct=W.instanceMatrix),K==="instanceColor"&&W.instanceColor&&(ct=W.instanceColor)),ct!==void 0){const yt=ct.normalized,Gt=ct.itemSize,$t=e.get(ct);if($t===void 0)continue;const U=$t.buffer,J=$t.type,St=$t.bytesPerElement,At=J===o.INT||J===o.UNSIGNED_INT||ct.gpuType===tm;if(ct.isInterleavedBufferAttribute){const bt=ct.data,zt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,ee=ct.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Tt=0;Tt<Z.locationSize;Tt++)M(Z.location+Tt,bt.meshPerAttribute);W.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Tt=0;Tt<Z.locationSize;Tt++)x(Z.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Tt=0;Tt<Z.locationSize;Tt++)z(Z.location+Tt,Gt/Z.locationSize,J,yt,zt*St,(ee+Gt/Z.locationSize*Tt)*St,At)}else{if(ct.isInstancedBufferAttribute){for(let bt=0;bt<Z.locationSize;bt++)M(Z.location+bt,ct.meshPerAttribute);W.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let bt=0;bt<Z.locationSize;bt++)x(Z.location+bt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let bt=0;bt<Z.locationSize;bt++)z(Z.location+bt,Gt/Z.locationSize,J,yt,Gt*St,Gt/Z.locationSize*bt*St,At)}}else if(V!==void 0){const yt=V[K];if(yt!==void 0)switch(yt.length){case 2:o.vertexAttrib2fv(Z.location,yt);break;case 3:o.vertexAttrib3fv(Z.location,yt);break;case 4:o.vertexAttrib4fv(Z.location,yt);break;default:o.vertexAttrib1fv(Z.location,yt)}}}}w()}function P(){j();for(const W in s){const tt=s[W];for(const ut in tt){const G=tt[ut];for(const it in G){const q=G[it];for(const V in q)v(q[V].object),delete q[V];delete G[it]}}delete s[W]}}function O(W){if(s[W.id]===void 0)return;const tt=s[W.id];for(const ut in tt){const G=tt[ut];for(const it in G){const q=G[it];for(const V in q)v(q[V].object),delete q[V];delete G[it]}}delete s[W.id]}function E(W){for(const tt in s){const ut=s[tt];for(const G in ut){const it=ut[G];if(it[W.id]===void 0)continue;const q=it[W.id];for(const V in q)v(q[V].object),delete q[V];delete it[W.id]}}}function N(W){for(const tt in s){const ut=s[tt],G=W.isInstancedMesh===!0?W.id:0,it=ut[G];if(it!==void 0){for(const q in it){const V=it[q];for(const K in V)v(V[K].object),delete V[K];delete it[q]}delete ut[G],Object.keys(ut).length===0&&delete s[tt]}}}function j(){H(),h=!0,c!==l&&(c=l,p(c.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:j,resetDefaultState:H,dispose:P,releaseStatesOfGeometry:O,releaseStatesOfObject:N,releaseStatesOfProgram:E,initAttributes:C,enableAttribute:x,disableUnusedAttributes:w}}function tR(o,e,i){let s;function l(m){s=m}function c(m,p){o.drawArrays(s,m,p),i.update(p,s,1)}function h(m,p,v){v!==0&&(o.drawArraysInstanced(s,m,p,v),i.update(p,s,v))}function d(m,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,p,0,v);let S=0;for(let y=0;y<v;y++)S+=p[y];i.update(S,s,1)}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function eR(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(E){return!(E!==oa&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(E){const N=E===ca&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==_i&&E!==Wi&&!N&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(ce("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),w=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:S,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:w,maxVaryings:z,maxFragmentUniforms:L,maxSamples:P,samples:O}}function nR(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new Ss,d=new he,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,S){const y=g.length!==0||S||s!==0||l;return l=S,s=g.length,y},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,S){i=v(g,S,0)},this.setState=function(g,S,y){const T=g.clippingPlanes,C=g.clipIntersection,x=g.clipShadows,M=o.get(g);if(!l||T===null||T.length===0||c&&!x)c?v(null):p();else{const w=c?0:s,z=w*4;let L=M.clippingState||null;m.value=L,L=v(T,S,z,y);for(let P=0;P!==z;++P)L[P]=i[P];M.clippingState=L,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=w}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(g,S,y,T){const C=g!==null?g.length:0;let x=null;if(C!==0){if(x=m.value,T!==!0||x===null){const M=y+C*4,w=S.matrixWorldInverse;d.getNormalMatrix(w),(x===null||x.length<M)&&(x=new Float32Array(M));for(let z=0,L=y;z!==C;++z,L+=4)h.copy(g[z]).applyMatrix4(w,d),h.normal.toArray(x,L),x[L+3]=h.constant}m.value=x,m.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,x}}class dm extends la{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new xx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new or(5,5,5),c=new ir({name:"CubemapFromEquirect",uniforms:Eo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Jn,blending:_o});c.uniforms.tEquirect.value=i;const h=new Nn(l,c),d=i.minFilter;return i.minFilter===ys&&(i.minFilter=ai),new Xp(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}const fS=256,iR=3,aR=20,Dx=256,Nx=16,sR=3,rR=new ot,oR=new Se;class kl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xp(1,10,null),this._boxMesh=new Nn(new or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=rR}=c,m=this._renderer;this._setSize(h);const p=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const g=m.autoClear,S=m.autoClearColor,y=m.autoClearDepth,T=m.autoClearStencil,C=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,C===null&&(e.background=m.getClearColor(oR));const x=new Xp(s,l,v);return x.position.copy(d),x.update(m,e),m.autoClear=g,m.autoClearColor=S,m.autoClearDepth=y,m.autoClearStencil=T,e.background=C,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(fS,ux(e))}_fromTexture(e,i){e.mapping===xo||e.mapping===Bl?this._setSize(e.image.length===0?fS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=hS(e,!1,!1),s=Math.log2(e)-iR;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=hS(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,c=this._cubeCamera;l.material=s,c.renderTarget=e,c.activeMipmapLevel=i;const h=e.width>>i;e.viewport.set(0,0,h,h),c.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===xo||e.mapping===Bl?(this._cubemapMaterial===null&&(this._cubemapMaterial=pS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dS()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lR(),this._integrationMaterial=uR());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(i/Nx);for(let h=0;h<=s;h++){const d=kl.lodToRoughness(h,s);if(h>s-sR)c.roughness.value=d,this._renderCube(e,h,this._integrationMaterial);else{const m=d>0?Math.log2(i)+.5*Math.log2(6/(Dx*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=m,this._renderCube(e,h,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=cR());const s=this._blurMaterial,l=s.uniforms,c=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=c.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(c,0,s)}}function hS(o,e,i){return new dm(o,{minFilter:ys,generateMipmaps:e,type:ca,colorSpace:Yc,depthBuffer:i})}function ql(o,e,i){return new ir({name:o,uniforms:e,vertexShader:xe.cube_vert,fragmentShader:i,side:Jn,blending:_o,depthTest:!1,depthWrite:!1})}function lR(){return ql("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dx}u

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
	`)}function uR(){return ql("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nx}},`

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
	`)}function cR(){return ql("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aR}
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
	`)}function dS(){return ql("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pS(){return ql("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fR(o){let e=new WeakMap,i=new WeakMap,s=null;function l(S,y=!1){return S==null?null:y?h(S):c(S)}function c(S){if(S&&S.isTexture){const y=S.mapping;if(y===wd||y===Dd)if(e.has(S)){const T=e.get(S).texture;return d(T,S.mapping)}else{const T=S.image;if(T&&T.height>0){const C=new dm(T.height);return C.fromEquirectangularTexture(o,S),e.set(S,C),S.addEventListener("dispose",p),d(C.texture,S.mapping)}else return null}}return S}function h(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const y=S.mapping,T=y===wd||y===Dd,C=y===xo||y===Bl;if(T||C){let x=i.get(S);const M=x!==void 0?x.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==M)return s===null&&(s=new kl(o)),x=T?s.fromEquirectangular(S,x):s.fromCubemap(S,x),x.texture.pmremVersion=S.pmremVersion,i.set(S,x),x.texture;if(x!==void 0)return x.texture;{const w=S.image;return T&&w&&w.height>0||C&&w&&m(w)?(s===null&&(s=new kl(o)),x=T?s.fromEquirectangular(S):s.fromCubemap(S),x.texture.pmremVersion=S.pmremVersion,i.set(S,x),S.addEventListener("dispose",v),x.texture):null}}}return S}function d(S,y){return y===wd?S.mapping=xo:y===Dd&&(S.mapping=Bl),S}function m(S){let y=0;const T=6;for(let C=0;C<T;C++)S[C]!==void 0&&y++;return y===T}function p(S){const y=S.target;y.removeEventListener("dispose",p);const T=e.get(y);T!==void 0&&(e.delete(y),T.dispose())}function v(S){const y=S.target;y.removeEventListener("dispose",v);const T=i.get(y);T!==void 0&&(i.delete(y),T.dispose())}function g(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function hR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&vo("WebGLRenderer: "+s+" extension not supported."),l}}}function dR(o,e,i,s){const l={},c=new WeakMap,h=new FinalizationRegistry(T=>delete l[T]);function d(T){m(T.target)}function m(T){T.index!==null&&e.remove(T.index);for(const x in T.attributes)e.remove(T.attributes[x]);T.removeEventListener("dispose",d),delete l[T.id],h.unregister(T);const C=c.get(T);C&&(e.remove(C),c.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function p(T,C){return l[C.id]!==void 0||(C.addEventListener("dispose",d),l[C.id]=new WeakRef(C),h.register(C,C.id,C),i.memory.geometries++),C}function v(T){const C=T.attributes;for(const x in C)e.update(C[x],o.ARRAY_BUFFER)}function g(T){const C=T.index,x=T.attributes.position;let M=0;if(x===void 0)return;const w=C!==null?C.array.length:x.array.length/3-1,z=x.count>=65535?gx:mx,L=new z(Math.ceil(w/3)*6,1),P=L.array;if(C!==null){const E=C.array;M=C.version;for(let N=0,j=0;N<w;N+=3){const H=E[N+0],W=E[N+1],tt=E[N+2];P[j++]=H,P[j++]=W,P[j++]=W,P[j++]=tt,P[j++]=tt,P[j++]=H}}else{M=x.version;for(let E=0,N=0;E<w;E+=3){const j=E+0,H=E+1,W=E+2;P[N++]=j,P[N++]=H,P[N++]=H,P[N++]=W,P[N++]=W,P[N++]=j}}L.version=M;const O=c.get(T);O&&e.remove(O),c.set(T,L)}function S(T){const C=c.get(T);if(C){const x=T.index;x!==null&&C.version<x.version&&g(T)}else g(T);return c.get(T)}function y(){for(const T in l){const C=l[T].deref();C!==void 0&&m(C)}}return{get:p,update:v,getWireframeAttribute:S,dispose:y}}function pR(o,e,i){let s;function l(g){s=g}let c,h;function d(g){c=g.type,h=g.bytesPerElement}function m(g,S){o.drawElements(s,S,c,g*h),i.update(S,s,1)}function p(g,S,y){y!==0&&(o.drawElementsInstanced(s,S,c,g*h,y),i.update(S,s,y))}function v(g,S,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,g,0,y);let C=0;for(let x=0;x<y;x++)C+=S[x];i.update(C,s,1)}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=v}function mR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:ze("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function gR(o,e,i){const s=new WeakMap,l=new cn;function c(h,d,m){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let S=s.get(d);if(S===void 0||S.count!==g){let H=function(){N.dispose(),s.delete(d),d.removeEventListener("dispose",H)};var y=H;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],w=d.morphAttributes.normal||[],z=d.morphAttributes.color||[];let L=0;T===!0&&(L=1),C===!0&&(L=2),x===!0&&(L=3);let P=d.attributes.position.count*L,O=1;P>e.maxTextureSize&&(O=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const E=new Float32Array(P*O*4*g),N=new hx(E,P,O,g);N.type=Wi,N.needsUpdate=!0;const j=L*4;for(let W=0;W<g;W++){const tt=M[W],ut=w[W],G=z[W],it=P*O*4*W;for(let q=0;q<tt.count;q++){const V=q*j;T===!0&&(l.fromBufferAttribute(tt,q),E[it+V+0]=l.x,E[it+V+1]=l.y,E[it+V+2]=l.z,E[it+V+3]=0),C===!0&&(l.fromBufferAttribute(ut,q),E[it+V+4]=l.x,E[it+V+5]=l.y,E[it+V+6]=l.z,E[it+V+7]=0),x===!0&&(l.fromBufferAttribute(G,q),E[it+V+8]=l.x,E[it+V+9]=l.y,E[it+V+10]=l.z,E[it+V+11]=G.itemSize===4?l.w:1)}}S={count:g,texture:N,size:new Ce(P,O)},s.set(d,S),d.addEventListener("dispose",H)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let x=0;x<p.length;x++)T+=p[x];const C=d.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",C),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:c}}function _R(o,e,i,s,l){let c=new WeakMap;function h(p){const v=l.render.frame,g=p.geometry,S=e.get(p,g);if(c.get(S)!==v&&(e.update(S),c.set(S,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,v))),p.isSkinnedMesh){const y=p.skeleton;c.get(y)!==v&&(y.update(),c.set(y,v))}return S}function d(){c=new WeakMap}function m(p){const v=p.target;v.removeEventListener("dispose",m),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:d}}const vR={[qS]:"LINEAR_TONE_MAPPING",[YS]:"REINHARD_TONE_MAPPING",[ZS]:"CINEON_TONE_MAPPING",[$p]:"ACES_FILMIC_TONE_MAPPING",[QS]:"AGX_TONE_MAPPING",[JS]:"NEUTRAL_TONE_MAPPING",[KS]:"CUSTOM_TONE_MAPPING"};function SR(o,e,i,s,l,c){const h=new la(e,i,{type:o,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,m=null,p=null;const v=new rr;v.setAttribute("position",new Pa([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Pa([0,2,0,0,2,0],2));const g=new sT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new Nn(v,g),y=new Rx(-1,1,1,-1,0,1);let T=null,C=null,x=!1,M,w=null,z=[],L=!1;this.setSize=function(P,O){h.setSize(P,O),d!==null&&d.setSize(P,O),m!==null&&m.setSize(P,O);for(let E=0;E<z.length;E++){const N=z[E];N.setSize&&N.setSize(P,O)}},this.setEffects=function(P){z=P,L=z.length>0&&z[0].isRenderPass===!0;const O=h.width,E=h.height;z.length>0&&d===null&&(d=new la(O,E,{type:ca,depthBuffer:!1,stencilBuffer:!1}),m=new la(O,E,{type:ca,depthBuffer:!1,stencilBuffer:!1}));const N=l===!0&&z.some(j=>j.needsDepthTexture===!0);N!==(h.depthTexture!==null)&&(N===!0&&p===null&&(p=new yo(O,E),c===!0&&(p.format=Es,p.type=Mo)),h.dispose(),h.depthTexture=N?p:null,h.resolveDepthBuffer=N,h.storeMultisampledDepthBuffer=N);for(let j=0;j<z.length;j++){const H=z[j];H.setSize&&H.setSize(O,E),N&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(p)}},this.begin=function(P,O){if(x||P.toneMapping===La&&z.length===0)return!1;if(w=O,O!==null){const E=O.width,N=O.height;(h.width!==E||h.height!==N)&&this.setSize(E,N)}return L===!1&&P.setRenderTarget(h),M=P.toneMapping,P.toneMapping=La,!0},this.hasRenderPass=function(){return L},this.end=function(P,O){P.toneMapping=M,x=!0;let E=h,N=d;for(let j=0;j<z.length;j++){const H=z[j];H.enabled!==!1&&(H.render(P,N,E,O),H.needsSwap!==!1&&(E=N,N=N===d?m:d))}if(T!==P.outputColorSpace||C!==P.toneMapping){T=P.outputColorSpace,C=P.toneMapping,g.defines={},Le.getTransfer(T)===Ke&&(g.defines.SRGB_TRANSFER="");const j=vR[C];j&&(g.defines[j]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=E.texture,P.setRenderTarget(w),P.render(S,y),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),m!==null&&m.dispose(),v.dispose(),g.dispose()}}const Ux=new Xn,Lx=new yo(1,1),Ox=new yx(1),Px=new hx,Ix=new z1,zx=new xx,mS=[],gS=[],_S=new Float32Array(16),vS=new Float32Array(9),SS=new Float32Array(4);function Ao(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=mS[l];if(c===void 0&&(c=new Float32Array(l),mS[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function Tn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function bn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function jc(o,e){let i=gS[e];i===void 0&&(i=new Int32Array(e),gS[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function xR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2fv(this.addr,e),bn(i,e)}}function yR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Tn(i,e))return;o.uniform3fv(this.addr,e),bn(i,e)}}function ER(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4fv(this.addr,e),bn(i,e)}}function TR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Tn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),bn(i,e)}else{if(Tn(i,s))return;SS.set(s),o.uniformMatrix2fv(this.addr,!1,SS),bn(i,s)}}function bR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Tn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),bn(i,e)}else{if(Tn(i,s))return;vS.set(s),o.uniformMatrix3fv(this.addr,!1,vS),bn(i,s)}}function AR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Tn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),bn(i,e)}else{if(Tn(i,s))return;_S.set(s),o.uniformMatrix4fv(this.addr,!1,_S),bn(i,s)}}function RR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function CR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2iv(this.addr,e),bn(i,e)}}function wR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Tn(i,e))return;o.uniform3iv(this.addr,e),bn(i,e)}}function DR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4iv(this.addr,e),bn(i,e)}}function NR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function UR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2uiv(this.addr,e),bn(i,e)}}function LR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Tn(i,e))return;o.uniform3uiv(this.addr,e),bn(i,e)}}function OR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4uiv(this.addr,e),bn(i,e)}}function $c(o){return o.version===0&&(o.compareFunction=ox,o.needsUpdate=!0),o}function PR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?c=$c(Lx):c=Ux,i.setTexture2D(e||c,l)}function IR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Ix,l)}function zR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_CUBE_SHADOW?c=$c(Ox):c=zx,i.setTextureCube(e||c,l)}function BR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Px,l)}function FR(o){switch(o){case 5126:return xR;case 35664:return MR;case 35665:return yR;case 35666:return ER;case 35674:return TR;case 35675:return bR;case 35676:return AR;case 5124:case 35670:return RR;case 35667:case 35671:return CR;case 35668:case 35672:return wR;case 35669:case 35673:return DR;case 5125:return NR;case 36294:return UR;case 36295:return LR;case 36296:return OR;case 35678:case 36198:case 36298:case 36306:case 35682:return PR;case 35679:case 36299:case 36307:return IR;case 35680:case 36300:case 36308:case 36293:return zR;case 36289:case 36303:case 36311:case 36292:return BR}}function HR(o,e){o.uniform1fv(this.addr,e)}function GR(o,e){const i=Ao(e,this.size,2);o.uniform2fv(this.addr,i)}function VR(o,e){const i=Ao(e,this.size,3);o.uniform3fv(this.addr,i)}function kR(o,e){const i=Ao(e,this.size,4);o.uniform4fv(this.addr,i)}function XR(o,e){const i=Ao(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function WR(o,e){const i=Ao(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function qR(o,e){const i=Ao(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function YR(o,e){o.uniform1iv(this.addr,e)}function ZR(o,e){o.uniform2iv(this.addr,e)}function KR(o,e){o.uniform3iv(this.addr,e)}function QR(o,e){o.uniform4iv(this.addr,e)}function JR(o,e){o.uniform1uiv(this.addr,e)}function jR(o,e){o.uniform2uiv(this.addr,e)}function $R(o,e){o.uniform3uiv(this.addr,e)}function t3(o,e){o.uniform4uiv(this.addr,e)}function e3(o,e,i){const s=this.cache,l=e.length,c=jc(i,l);Tn(s,c)||(o.uniform1iv(this.addr,c),bn(s,c));let h;this.type===o.SAMPLER_2D_SHADOW?h=$c(Lx):h=Ux;for(let d=0;d!==l;++d)i.setTexture2D(e[d]||h,c[d])}function n3(o,e,i){const s=this.cache,l=e.length,c=jc(i,l);Tn(s,c)||(o.uniform1iv(this.addr,c),bn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Ix,c[h])}function i3(o,e,i){const s=this.cache,l=e.length,c=jc(i,l);Tn(s,c)||(o.uniform1iv(this.addr,c),bn(s,c));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=$c(Ox):h=zx;for(let d=0;d!==l;++d)i.setTextureCube(e[d]||h,c[d])}function a3(o,e,i){const s=this.cache,l=e.length,c=jc(i,l);Tn(s,c)||(o.uniform1iv(this.addr,c),bn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Px,c[h])}function s3(o){switch(o){case 5126:return HR;case 35664:return GR;case 35665:return VR;case 35666:return kR;case 35674:return XR;case 35675:return WR;case 35676:return qR;case 5124:case 35670:return YR;case 35667:case 35671:return ZR;case 35668:case 35672:return KR;case 35669:case 35673:return QR;case 5125:return JR;case 36294:return jR;case 36295:return $R;case 36296:return t3;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return n3;case 35680:case 36300:case 36308:case 36293:return i3;case 36289:case 36303:case 36311:case 36292:return a3}}class r3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=FR(i.type)}}class o3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=s3(i.type)}}class l3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const tp=/(\w+)(\])?(\[|\.)?/g;function xS(o,e){o.seq.push(e),o.map[e.id]=e}function u3(o,e,i){const s=o.name,l=s.length;for(tp.lastIndex=0;;){const c=tp.exec(s),h=tp.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){xS(i,p===void 0?new r3(d,o,e):new o3(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new l3(d),xS(i,g)),i=g}}}class Vc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=e.getActiveUniform(i,h),m=e.getUniformLocation(i,d.name);u3(d,m,this)}const l=[],c=[];for(const h of this.seq)h.type===e.SAMPLER_2D_SHADOW||h.type===e.SAMPLER_CUBE_SHADOW||h.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(h):c.push(h);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function MS(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const c3=37297;let f3=0;function h3(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const yS=new he;function d3(o){Le._getMatrix(yS,Le.workingColorSpace,o);const e=`mat3( ${yS.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Zc:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function ES(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+h3(o.getShaderSource(e),d)}else return c}function p3(o,e){const i=d3(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const m3={[qS]:"Linear",[YS]:"Reinhard",[ZS]:"Cineon",[$p]:"ACESFilmic",[QS]:"AgX",[JS]:"Neutral",[KS]:"Custom"};function g3(o,e){const i=m3[e];return i===void 0?(ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ic=new ot;function _3(){Le.getLuminanceCoefficients(Ic);const o=Ic.x.toFixed(4),e=Ic.y.toFixed(4),i=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nl).join(`
`)}function S3(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function x3(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Nl(o){return o!==""}function TS(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bS(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const M3=/^[ \t]*#include +<([\w\d./]+)>/gm;function qp(o){return o.replace(M3,y3)}function y3(o,e){const i=xe[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qp(i)}const E3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function AS(o){return o.replace(E3,T3)}function T3(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function RS(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const b3={[Ul]:"SHADOWMAP_TYPE_PCF",[Dl]:"SHADOWMAP_TYPE_VSM"};function A3(o){return b3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const R3={[Bl]:"ENVMAP_MODE_REFRACTION"};function C3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":R3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const w3={[jp]:"ENVMAP_BLENDING_MULTIPLY",[e1]:"ENVMAP_BLENDING_MIX",[n1]:"ENVMAP_BLENDING_ADD"};function D3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":w3[o.combine]||"ENVMAP_BLENDING_NONE"}function N3(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=A3(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=C3(i),g=D3(i),S=v3(i),y=S3(c),T=l.createProgram();let C,x,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(C=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(Nl).join(`
`),C.length>0&&(C+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(Nl).join(`
`),x.length>0&&(x+=`
`)):(C=[RS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nl).join(`
`),x=[RS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==La?"#define TONE_MAPPING":"",i.toneMapping!==La?xe.tonemapping_pars_fragment:"",i.toneMapping!==La?g3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,p3("linearToOutputTexel",i.outputColorSpace),_3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Nl).join(`
`)),h=qp(h),h=TS(h,i),h=bS(h,i),d=qp(d),d=TS(d,i),d=bS(d,i),h=AS(h),d=AS(d),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,C=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,x=["#define varying in",i.glslVersion===Ov?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ov?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const w=M+C+h,z=M+x+d,L=MS(l,l.VERTEX_SHADER,w),P=MS(l,l.FRAGMENT_SHADER,z);l.attachShader(T,L),l.attachShader(T,P),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(H){if(o.debug.checkShaderErrors){const W=l.getProgramInfoLog(T)||"",tt=l.getShaderInfoLog(L)||"",ut=l.getShaderInfoLog(P)||"",G=W.trim(),it=tt.trim(),q=ut.trim();let V=!0,K=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(V=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,L,P);else{const Z=ES(l,L,"vertex"),ct=ES(l,P,"fragment");ze("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+G+`
`+Z+`
`+ct)}else G!==""?ce("WebGLProgram: Program Info Log:",G):(it===""||q==="")&&(K=!1);K&&(H.diagnostics={runnable:V,programLog:G,vertexShader:{log:it,prefix:C},fragmentShader:{log:q,prefix:x}})}l.deleteShader(L),l.deleteShader(P),E=new Vc(l,T),N=x3(l,T)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let N;this.getAttributes=function(){return N===void 0&&O(this),N};let j=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=l.getProgramParameter(T,c3)),j},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=f3++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=L,this.fragmentShader=P,this}let U3=0;class L3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new O3(e),i.set(e,s)),s}}class O3{constructor(e){this.id=U3++,this.code=e,this.usedTimes=0}}function P3(o){return o===nr||o===Xc||o===Wc}function I3(o,e,i,s,l,c){const h=new cm,d=new L3,m=new Set,p=[],v=new Map,g=s.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return m.add(E),E===0?"uv":`uv${E}`}function T(E,N,j,H,W,tt){const ut=H.fog,G=W.geometry,it=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,q=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,V=e.get(E.envMap||it,q),K=S[E.type];let Z=s.precision;E.precision!==null&&(Z=s.getMaxPrecision(E.precision),Z!==E.precision&&ce("WebGLProgram.getParameters:",E.precision,"not supported, using",Z,"instead."));const ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=ct!==void 0?ct.length:0;let Gt=0;G.morphAttributes.position!==void 0&&(Gt=1),G.morphAttributes.normal!==void 0&&(Gt=2),G.morphAttributes.color!==void 0&&(Gt=3);let $t,U,J,St;if(K){const kt=ra[K];$t=kt.vertexShader,U=kt.fragmentShader}else{$t=E.vertexShader,U=E.fragmentShader;const kt=d.getVertexShaderStage(E),Fe=d.getFragmentShaderStage(E);d.update(E,kt,Fe),J=kt.id,St=Fe.id}const At=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),zt=W.isInstancedMesh===!0,ee=W.isBatchedMesh===!0,Tt=!!E.map,Ft=!!E.matcap,ge=!!V,ue=ge&&V.isPMREMTexture===!0,Be=!!E.aoMap,Ne=!!E.lightMap,Te=!!E.bumpMap&&E.wireframe===!1,ie=!!E.normalMap,Qe=!!E.displacementMap,ke=!!E.emissiveMap,nn=!!E.metalnessMap,fn=!!E.roughnessMap,mn=E.anisotropy>0,I=E.clearcoat>0,Qt=E.diffuseRoughness>0,oe=E.dispersion>0,Ee=E.retroreflectivity>0,It=E.iridescence>0,Ie=E.sheen>0,te=E.transmission>0,ht=mn&&!!E.anisotropyMap,D=I&&!!E.clearcoatMap,b=I&&!!E.clearcoatNormalMap,Y=I&&!!E.clearcoatRoughnessMap,gt=Qt&&!!E.diffuseRoughnessMap,ft=It&&!!E.iridescenceMap,Rt=It&&!!E.iridescenceThicknessMap,wt=Ie&&!!E.sheenColorMap,pt=Ie&&!!E.sheenRoughnessMap,_t=!!E.specularMap,Dt=!!E.specularColorMap,F=!!E.specularIntensityMap,vt=te&&!!E.transmissionMap,mt=te&&!!E.thicknessMap,Ut=!!E.gradientMap,Nt=!!E.alphaMap,Pt=E.alphaTest>0,jt=!!E.alphaHash,ae=!!E.extensions;let Ct=La;E.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Ct=o.toneMapping);const qt=ue?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,de={shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:$t,fragmentShader:U,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:St,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:Z,batching:ee,batchingColor:ee&&W._colorsTexture!==null,instancing:zt,instancingColor:zt&&W.instanceColor!==null,instancingMorph:zt&&W.morphTexture!==null,outputColorSpace:At===null?o.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Tt,matcap:Ft,envMap:ge,envMapMode:ge&&V.mapping,envMapPMREM:ue,envMapMaxLod:ue?qt.length-1:null,envMapSize:ue?qt[0].width:null,aoMap:Be,lightMap:Ne,bumpMap:Te,normalMap:ie,displacementMap:Qe,emissiveMap:ke,normalMapObjectSpace:ie&&E.normalMapType===s1,normalMapTangentSpace:ie&&E.normalMapType===qc,packedNormalMap:ie&&E.normalMapType===qc&&P3(E.normalMap.format),metalnessMap:nn,roughnessMap:fn,anisotropy:mn,anisotropyMap:ht,clearcoat:I,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:Y,diffuseRoughness:Qt,diffuseRoughnessMap:gt,dispersion:oe,retroreflection:Ee,iridescence:It,iridescenceMap:ft,iridescenceThicknessMap:Rt,sheen:Ie,sheenColorMap:wt,sheenRoughnessMap:pt,specularMap:_t,specularColorMap:Dt,specularIntensityMap:F,transmission:te,transmissionMap:vt,thicknessMap:mt,gradientMap:Ut,opaque:E.transparent===!1&&E.blending===Ll&&E.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Pt,alphaHash:jt,combine:E.combine,mapUv:Tt&&y(E.map.channel),aoMapUv:Be&&y(E.aoMap.channel),lightMapUv:Ne&&y(E.lightMap.channel),bumpMapUv:Te&&y(E.bumpMap.channel),normalMapUv:ie&&y(E.normalMap.channel),displacementMapUv:Qe&&y(E.displacementMap.channel),emissiveMapUv:ke&&y(E.emissiveMap.channel),metalnessMapUv:nn&&y(E.metalnessMap.channel),roughnessMapUv:fn&&y(E.roughnessMap.channel),anisotropyMapUv:ht&&y(E.anisotropyMap.channel),clearcoatMapUv:D&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:b&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&y(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&y(E.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:pt&&y(E.sheenRoughnessMap.channel),specularMapUv:_t&&y(E.specularMap.channel),specularColorMapUv:Dt&&y(E.specularColorMap.channel),specularIntensityMapUv:F&&y(E.specularIntensityMap.channel),transmissionMapUv:vt&&y(E.transmissionMap.channel),thicknessMapUv:mt&&y(E.thicknessMap.channel),alphaMapUv:Nt&&y(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ie||mn),vertexNormals:!!G.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!G.attributes.uv&&(Tt||Nt),fog:!!ut,useFog:E.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||G.attributes.normal===void 0&&ie===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:bt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Gt,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:tt.filter(kt=>kt.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:o.shadowMap.enabled&&j.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Tt&&E.map.isVideoTexture===!0&&Le.getTransfer(E.map.colorSpace)===Ke,decodeVideoTextureEmissive:ke&&E.emissiveMap.isVideoTexture===!0&&Le.getTransfer(E.emissiveMap.colorSpace)===Ke,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Na,flipSided:E.side===Jn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ae&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&E.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return de.vertexUv1s=m.has(1),de.vertexUv2s=m.has(2),de.vertexUv3s=m.has(3),m.clear(),de}function C(E){const N=[];if(E.shaderID?N.push(E.shaderID):(N.push(E.customVertexShaderID),N.push(E.customFragmentShaderID)),E.defines!==void 0)for(const j in E.defines)N.push(j),N.push(E.defines[j]);return E.isRawShaderMaterial===!1&&(x(N,E),M(N,E),N.push(o.outputColorSpace)),N.push(E.customProgramCacheKey),N.join()}function x(E,N){E.push(N.precision),E.push(N.outputColorSpace),E.push(N.envMapMode),E.push(N.envMapPMREM),E.push(N.envMapMaxLod),E.push(N.envMapSize),E.push(N.mapUv),E.push(N.alphaMapUv),E.push(N.lightMapUv),E.push(N.aoMapUv),E.push(N.bumpMapUv),E.push(N.normalMapUv),E.push(N.displacementMapUv),E.push(N.emissiveMapUv),E.push(N.metalnessMapUv),E.push(N.roughnessMapUv),E.push(N.anisotropyMapUv),E.push(N.clearcoatMapUv),E.push(N.clearcoatNormalMapUv),E.push(N.clearcoatRoughnessMapUv),E.push(N.diffuseRoughnessMapUv),E.push(N.iridescenceMapUv),E.push(N.iridescenceThicknessMapUv),E.push(N.sheenColorMapUv),E.push(N.sheenRoughnessMapUv),E.push(N.specularMapUv),E.push(N.specularColorMapUv),E.push(N.specularIntensityMapUv),E.push(N.transmissionMapUv),E.push(N.thicknessMapUv),E.push(N.combine),E.push(N.fogExp2),E.push(N.sizeAttenuation),E.push(N.morphTargetsCount),E.push(N.numSunLights),E.push(N.numDirLights),E.push(N.numPointLights),E.push(N.numSpotLights),E.push(N.numSpotLightMaps),E.push(N.numHemiLights),E.push(N.numRectAreaLights),E.push(N.numSunLightShadows),E.push(N.numDirLightShadows),E.push(N.numPointLightShadows),E.push(N.numSpotLightShadows),E.push(N.numSpotLightShadowsWithMaps),E.push(N.numLightProbes),E.push(N.numLightProbeGrids),E.push(N.shadowMapType),E.push(N.toneMapping),E.push(N.numClippingPlanes),E.push(N.numClipIntersection),E.push(N.depthPacking)}function M(E,N){h.disableAll(),N.instancing&&h.enable(0),N.instancingColor&&h.enable(1),N.instancingMorph&&h.enable(2),N.matcap&&h.enable(3),N.envMap&&h.enable(4),N.normalMapObjectSpace&&h.enable(5),N.normalMapTangentSpace&&h.enable(6),N.clearcoat&&h.enable(7),N.iridescence&&h.enable(8),N.alphaTest&&h.enable(9),N.vertexColors&&h.enable(10),N.vertexAlphas&&h.enable(11),N.vertexUv1s&&h.enable(12),N.vertexUv2s&&h.enable(13),N.vertexUv3s&&h.enable(14),N.vertexTangents&&h.enable(15),N.anisotropy&&h.enable(16),N.alphaHash&&h.enable(17),N.batching&&h.enable(18),N.dispersion&&h.enable(19),N.retroreflection&&h.enable(24),N.diffuseRoughness&&h.enable(25),N.batchingColor&&h.enable(20),N.gradientMap&&h.enable(21),N.packedNormalMap&&h.enable(22),N.vertexNormals&&h.enable(23),E.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.reversedDepthBuffer&&h.enable(4),N.skinning&&h.enable(5),N.morphTargets&&h.enable(6),N.morphNormals&&h.enable(7),N.morphColors&&h.enable(8),N.premultipliedAlpha&&h.enable(9),N.shadowMapEnabled&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),N.decodeVideoTextureEmissive&&h.enable(20),N.alphaToCoverage&&h.enable(21),N.numLightProbeGrids>0&&h.enable(22),N.hasPositionAttribute&&h.enable(23),E.push(h.mask)}function w(E){const N=S[E.type];let j;if(N){const H=ra[N];j=nT.clone(H.uniforms)}else j=E.uniforms;return j}function z(E,N){let j=v.get(N);return j!==void 0?++j.usedTimes:(j=new N3(o,N,E,l),p.push(j),v.set(N,j)),j}function L(E){if(--E.usedTimes===0){const N=p.indexOf(E);p[N]=p[p.length-1],p.pop(),v.delete(E.cacheKey),E.destroy()}}function P(E){d.remove(E)}function O(){d.dispose()}return{getParameters:T,getProgramCacheKey:C,getUniforms:w,acquireProgram:z,releaseProgram:L,releaseShaderCache:P,programs:p,dispose:O}}function z3(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function B3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function CS(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function wS(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(S){let y=0;return S.isInstancedMesh&&(y+=2),S.isSkinnedMesh&&(y+=1),y}function d(S,y,T,C,x,M){let w=o[e];return w===void 0?(w={id:S.id,object:S,geometry:y,material:T,materialVariant:h(S),groupOrder:C,renderOrder:S.renderOrder,z:x,group:M},o[e]=w):(w.id=S.id,w.object=S,w.geometry=y,w.material=T,w.materialVariant=h(S),w.groupOrder=C,w.renderOrder=S.renderOrder,w.z=x,w.group=M),e++,w}function m(S,y,T,C,x,M,w){w.reversedDepth===!0&&(x=-x);const z=d(S,y,T,C,x,M);T.transmission>0?s.push(z):T.transparent===!0?l.push(z):i.push(z)}function p(S,y,T,C,x,M){const w=d(S,y,T,C,x,M);T.transmission>0?s.unshift(w):T.transparent===!0?l.unshift(w):i.unshift(w)}function v(S,y){i.length>1&&i.sort(S||B3),s.length>1&&s.sort(y||CS),l.length>1&&l.sort(y||CS)}function g(){for(let S=e,y=o.length;S<y;S++){const T=o[S];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:m,unshift:p,finish:g,sort:v}}function F3(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new wS,o.set(s,[h])):l>=c.length?(h=new wS,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function H3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new ot,color:new Se};break;case"SpotLight":i={position:new ot,direction:new ot,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ot,color:new Se,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ot,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":i={color:new Se,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return o[e.id]=i,i}}}function G3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let V3=0;function k3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function X3(o){const e=new H3,i=G3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new ot);const l=new ot,c=new $e,h=new $e;function d(p){let v=0,g=0,S=0;for(let tt=0;tt<9;tt++)s.probe[tt].set(0,0,0);let y=0,T=0,C=0,x=0,M=0,w=0,z=0,L=0,P=0,O=0,E=0,N=0,j=0,H=0;p.sort(k3);for(let tt=0,ut=p.length;tt<ut;tt++){const G=p[tt],it=G.color,q=G.intensity,V=G.distance;let K=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===nr?K=G.shadow.map.texture:K=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)v+=it.r*q,g+=it.g*q,S+=it.b*q;else if(G.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(G.sh.coefficients[Z],q);H++}else if(G.isSunLight){const Z=e.get(G);if(Z.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ct=G.shadow,yt=i.get(G);yt.shadowIntensity=ct.intensity,yt.shadowBias=ct.bias,yt.shadowNormalBias=ct.normalBias,yt.shadowRadius=ct.radius,yt.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),s.sunShadow[T]=yt,s.sunShadowMap[T]=K;const Gt=ct.getViewportCount();for(let $t=0;$t<Gt;$t++)s.sunShadowMatrix[C+$t]=ct.getMatrix($t),s.sunShadowCascade[C+$t]=ct._cascadeData[$t];C+=Gt,T++}s.sun[y]=Z,y++}else if(G.isDirectionalLight){const Z=e.get(G);if(Z.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ct=G.shadow,yt=i.get(G);yt.shadowIntensity=ct.intensity,yt.shadowBias=ct.bias,yt.shadowNormalBias=ct.normalBias,yt.shadowRadius=ct.radius,yt.shadowMapSize=ct.mapSize,s.directionalShadow[x]=yt,s.directionalShadowMap[x]=K,s.directionalShadowMatrix[x]=G.shadow.matrix,P++}s.directional[x]=Z,x++}else if(G.isSpotLight){const Z=e.get(G);Z.position.setFromMatrixPosition(G.matrixWorld),Z.color.copy(it).multiplyScalar(q),Z.distance=V,Z.coneCos=Math.cos(G.angle),Z.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),Z.decay=G.decay,s.spot[w]=Z;const ct=G.shadow;if(G.map&&(s.spotLightMap[N]=G.map,N++,ct.updateMatrices(G),G.castShadow&&j++),s.spotLightMatrix[w]=ct.matrix,G.castShadow){const yt=i.get(G);yt.shadowIntensity=ct.intensity,yt.shadowBias=ct.bias,yt.shadowNormalBias=ct.normalBias,yt.shadowRadius=ct.radius,yt.shadowMapSize=ct.mapSize,s.spotShadow[w]=yt,s.spotShadowMap[w]=K,E++}w++}else if(G.isRectAreaLight){const Z=e.get(G);Z.color.copy(it).multiplyScalar(q),Z.halfWidth.set(G.width*.5,0,0),Z.halfHeight.set(0,G.height*.5,0),s.rectArea[z]=Z,z++}else if(G.isPointLight){const Z=e.get(G);if(Z.color.copy(G.color).multiplyScalar(G.intensity),Z.distance=G.distance,Z.decay=G.decay,G.castShadow){const ct=G.shadow,yt=i.get(G);yt.shadowIntensity=ct.intensity,yt.shadowBias=ct.bias,yt.shadowNormalBias=ct.normalBias,yt.shadowRadius=ct.radius,yt.shadowMapSize=ct.mapSize,yt.shadowCameraNear=ct.camera.near,yt.shadowCameraFar=ct.camera.far,s.pointShadow[M]=yt,s.pointShadowMap[M]=K,s.pointShadowMatrix[M]=G.shadow.matrix,O++}s.point[M]=Z,M++}else if(G.isHemisphereLight){const Z=e.get(G);Z.skyColor.copy(G.color).multiplyScalar(q),Z.groundColor.copy(G.groundColor).multiplyScalar(q),s.hemi[L]=Z,L++}}z>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Xt.LTC_FLOAT_1,s.rectAreaLTC2=Xt.LTC_FLOAT_2):(s.rectAreaLTC1=Xt.LTC_HALF_1,s.rectAreaLTC2=Xt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=S;const W=s.hash;(W.sunLength!==y||W.directionalLength!==x||W.pointLength!==M||W.spotLength!==w||W.rectAreaLength!==z||W.hemiLength!==L||W.numSunShadows!==T||W.numDirectionalShadows!==P||W.numPointShadows!==O||W.numSpotShadows!==E||W.numSpotMaps!==N||W.numLightProbes!==H)&&(s.sun.length=y,s.directional.length=x,s.spot.length=w,s.rectArea.length=z,s.point.length=M,s.hemi.length=L,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=C,s.sunShadowCascade.length=C,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.directionalShadowMatrix.length=P,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+N-j,s.spotLightMap.length=N,s.numSpotLightShadowsWithMaps=j,s.numLightProbes=H,W.sunLength=y,W.directionalLength=x,W.pointLength=M,W.spotLength=w,W.rectAreaLength=z,W.hemiLength=L,W.numSunShadows=T,W.numDirectionalShadows=P,W.numPointShadows=O,W.numSpotShadows=E,W.numSpotMaps=N,W.numLightProbes=H,s.version=V3++)}function m(p,v){let g=0,S=0,y=0,T=0,C=0,x=0;const M=v.matrixWorldInverse;for(let w=0,z=p.length;w<z;w++){const L=p[w];if(L.isSunLight){const P=s.sun[g];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(M),g++}else if(L.isDirectionalLight){const P=s.directional[S];P.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(l),P.direction.transformDirection(M),S++}else if(L.isSpotLight){const P=s.spot[T];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(M),P.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(l),P.direction.transformDirection(M),T++}else if(L.isRectAreaLight){const P=s.rectArea[C];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(M),h.identity(),c.copy(L.matrixWorld),c.premultiply(M),h.extractRotation(c),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),P.halfWidth.applyMatrix4(h),P.halfHeight.applyMatrix4(h),C++}else if(L.isPointLight){const P=s.point[y];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(M),y++}else if(L.isHemisphereLight){const P=s.hemi[x];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(M),x++}}}return{setup:d,setupView:m,state:s}}function DS(o){const e=new X3(o),i=[],s=[],l=[];function c(g){v.camera=g,i.length=0,s.length=0,l.length=0}function h(g){g.isLightProbeGrid?l.push(g):i.push(g)}function d(g){s.push(g)}function m(){e.setup(i),l.sort((g,S)=>g.priority-S.priority||g.id-S.id)}function p(g){e.setupView(i,g)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:v,setupLights:m,setupLightsView:p,pushLight:h,pushShadow:d}}function W3(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new DS(o),e.set(l,[d])):c>=h.length?(d=new DS(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const q3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y3=`uniform sampler2D shadow_pass;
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
}`,Z3=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],K3=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],NS=new $e,Rl=new ot,ep=new ot;function Q3(o,e,i){let s=new Vl;const l=new Ce,c=new Ce,h=new cn,d=new oT,m=new lT,p={},v=i.maxTextureSize,g={[er]:Jn,[Jn]:er,[Na]:Na},S=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:q3,fragmentShader:Y3}),y=S.clone();y.defines.HORIZONTAL_PASS=1;const T=new rr;T.setAttribute("position",new Ts(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Nn(T,S),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let M=this.type;this.render=function(O,E,N){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||O.length===0)return;this.type===IE&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ul);const j=o.getRenderTarget(),H=o.getActiveCubeFace(),W=o.getActiveMipmapLevel(),tt=o.state;tt.setBlending(_o),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);const ut=M!==this.type;ut&&E.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(it=>it.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,it=O.length;G<it;G++){const q=O[G],V=q.shadow;if(V===void 0){ce("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;l.copy(V.mapSize);const K=V.getFrameExtents();l.multiply(K),c.copy(V.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/K.x),l.x=c.x*K.x,V.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/K.y),l.y=c.y*K.y,V.mapSize.y=c.y));const Z=o.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||ut===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Dl){if(q.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new la(l.x,l.y,{format:nr,type:ca,minFilter:ai,magFilter:ai,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new yo(l.x,l.y,Wi),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=bs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn}else q.isPointLight?(V.map=new dm(l.x),V.map.depthTexture=new yx(l.x,ua)):(V.map=new la(l.x,l.y),V.map.depthTexture=new yo(l.x,l.y,ua)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=bs,this.type===Ul?(V.map.depthTexture.compareFunction=Z?rx:sx,V.map.depthTexture.minFilter=ai,V.map.depthTexture.magFilter=ai):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==l.x||V.map.height!==l.y)&&V.map.setSize(l.x,l.y);const ct=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,N);const yt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:N.layers;for(let Gt=0;Gt<ct;Gt++){const $t=V.getCamera(Gt);if(q.isPointLight){const U=V.camera,J=V.matrix,St=q.distance||U.far;St!==U.far&&(U.far=St,U.updateProjectionMatrix()),Rl.setFromMatrixPosition(q.matrixWorld),U.position.copy(Rl),ep.copy(U.position),ep.add(Z3[Gt]),U.up.copy(K3[Gt]),U.lookAt(ep),U.updateMatrixWorld(),J.makeTranslation(-Rl.x,-Rl.y,-Rl.z),NS.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),V._frustum.setFromProjectionMatrix(NS,U.coordinateSystem,U.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)o.setRenderTarget(V.map,Gt),o.clear();else{Gt===0&&(o.setRenderTarget(V.map),o.clear());const U=V.getViewport(Gt);h.set(c.x*U.x,c.y*U.y,c.x*U.z,c.y*U.w),tt.viewport(h)}s=V.getFrustum(Gt),L(E,N,$t,q,yt,this.type)}V.isPointLightShadow!==!0&&this.type===Dl&&w(V,N),V.needsUpdate=!1}M=this.type,x.needsUpdate=!1,o.setRenderTarget(j,H,W)};function w(O,E){const N=e.update(C);S.defines.VSM_SAMPLES!==O.blurSamples&&(S.defines.VSM_SAMPLES=O.blurSamples,y.defines.VSM_SAMPLES=O.blurSamples,S.needsUpdate=!0,y.needsUpdate=!0),O.mapPass===null?O.mapPass=new la(l.x,l.y,{format:nr,type:ca}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),S.uniforms.shadow_pass.value=O.map.depthTexture,S.uniforms.resolution.value.set(O.map.width,O.map.height),S.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(E,null,N,S,C,null),y.uniforms.shadow_pass.value=O.mapPass.texture,y.uniforms.resolution.value.set(O.map.width,O.map.height),y.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(E,null,N,y,C,null)}function z(O,E,N,j){let H=null;const W=N.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(W!==void 0)H=W;else if(H=N.isPointLight===!0?m:d,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const tt=H.uuid,ut=E.uuid;let G=p[tt];G===void 0&&(G={},p[tt]=G);let it=G[ut];it===void 0&&(it=H.clone(),G[ut]=it,E.addEventListener("dispose",P)),H=it}if(H.visible=E.visible,H.wireframe=E.wireframe,j===Dl?H.side=E.shadowSide!==null?E.shadowSide:E.side:H.side=E.shadowSide!==null?E.shadowSide:g[E.side],H.alphaMap=E.alphaMap,H.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,H.map=E.map,H.clipShadows=E.clipShadows,H.clippingPlanes=E.clippingPlanes,H.clipIntersection=E.clipIntersection,H.displacementMap=E.displacementMap,H.displacementScale=E.displacementScale,H.displacementBias=E.displacementBias,H.wireframeLinewidth=E.wireframeLinewidth,H.linewidth=E.linewidth,N.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const tt=o.properties.get(H);tt.light=N}return H}function L(O,E,N,j,H,W){if(O.visible===!1)return;if(O.layers.test(H)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&W===Dl)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,O.matrixWorld);const G=e.update(O),it=O.material;if(Array.isArray(it)){const q=G.groups;for(let V=0,K=q.length;V<K;V++){const Z=q[V],ct=it[Z.materialIndex];if(ct&&ct.visible){const yt=z(O,ct,j,W);O.onBeforeShadow(o,O,E,N,G,yt,Z),o.renderBufferDirect(N,null,G,yt,O,Z),O.onAfterShadow(o,O,E,N,G,yt,Z)}}}else if(it.visible){const q=z(O,it,j,W);O.onBeforeShadow(o,O,E,N,G,q,null),o.renderBufferDirect(N,null,G,q,O,null),O.onAfterShadow(o,O,E,N,G,q,null)}}const ut=O.children;for(let G=0,it=ut.length;G<it;G++)L(ut[G],E,N,j,H,W)}function P(O){O.target.removeEventListener("dispose",P);for(const N in p){const j=p[N],H=O.target.uuid;H in j&&(j[H].dispose(),delete j[H])}}}function J3(o,e){function i(){let F=!1;const vt=new cn;let mt=null;const Ut=new cn(0,0,0,0);return{setMask:function(Nt){mt!==Nt&&!F&&(o.colorMask(Nt,Nt,Nt,Nt),mt=Nt)},setLocked:function(Nt){F=Nt},setClear:function(Nt,Pt,jt,ae,Ct){Ct===!0&&(Nt*=ae,Pt*=ae,jt*=ae),vt.set(Nt,Pt,jt,ae),Ut.equals(vt)===!1&&(o.clearColor(Nt,Pt,jt,ae),Ut.copy(vt))},reset:function(){F=!1,mt=null,Ut.set(-1,0,0,0)}}}function s(){let F=!1,vt=!1,mt=null,Ut=null,Nt=null;return{setReversed:function(Pt){if(vt!==Pt){const jt=e.get("EXT_clip_control");Pt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),vt=Pt;const ae=Nt;Nt=null,this.setClear(ae)}},getReversed:function(){return vt},setTest:function(Pt){Pt?bt(o.DEPTH_TEST):zt(o.DEPTH_TEST)},setMask:function(Pt){mt!==Pt&&!F&&(o.depthMask(Pt),mt=Pt)},setFunc:function(Pt){if(vt&&(Pt=g1[Pt]),Ut!==Pt){switch(Pt){case ap:o.depthFunc(o.NEVER);break;case sp:o.depthFunc(o.ALWAYS);break;case rp:o.depthFunc(o.LESS);break;case zl:o.depthFunc(o.LEQUAL);break;case op:o.depthFunc(o.EQUAL);break;case lp:o.depthFunc(o.GEQUAL);break;case up:o.depthFunc(o.GREATER);break;case cp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ut=Pt}},setLocked:function(Pt){F=Pt},setClear:function(Pt){Nt!==Pt&&(Nt=Pt,vt&&(Pt=1-Pt),o.clearDepth(Pt))},reset:function(){F=!1,mt=null,Ut=null,Nt=null,vt=!1}}}function l(){let F=!1,vt=null,mt=null,Ut=null,Nt=null,Pt=null,jt=null,ae=null,Ct=null;return{setTest:function(qt){F||(qt?bt(o.STENCIL_TEST):zt(o.STENCIL_TEST))},setMask:function(qt){vt!==qt&&!F&&(o.stencilMask(qt),vt=qt)},setFunc:function(qt,de,kt){(mt!==qt||Ut!==de||Nt!==kt)&&(o.stencilFunc(qt,de,kt),mt=qt,Ut=de,Nt=kt)},setOp:function(qt,de,kt){(Pt!==qt||jt!==de||ae!==kt)&&(o.stencilOp(qt,de,kt),Pt=qt,jt=de,ae=kt)},setLocked:function(qt){F=qt},setClear:function(qt){Ct!==qt&&(o.clearStencil(qt),Ct=qt)},reset:function(){F=!1,vt=null,mt=null,Ut=null,Nt=null,Pt=null,jt=null,ae=null,Ct=null}}}const c=new i,h=new s,d=new l;let m={};const p=new WeakMap;let v={},g={},S={},y=new WeakMap,T=[],C=null,x=!1,M=null,w=null,z=null,L=null,P=null,O=null,E=null,N=new Se(0,0,0),j=0,H=!1,W=null,tt=null,ut=null,G=null,it=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,K=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=K>=1):Z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=K>=2);let ct=null,yt={};const Gt=o.getParameter(o.SCISSOR_BOX),$t=o.getParameter(o.VIEWPORT),U=new cn().fromArray(Gt),J=new cn().fromArray($t);function St(F,vt,mt,Ut){const Nt=new Uint8Array(4),Pt=o.createTexture();o.bindTexture(F,Pt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<mt;jt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(vt,0,o.RGBA,1,1,Ut,0,o.RGBA,o.UNSIGNED_BYTE,Nt):o.texImage2D(vt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Nt);return Pt}const At={};At[o.TEXTURE_2D]=St(o.TEXTURE_2D,o.TEXTURE_2D,1),At[o.TEXTURE_CUBE_MAP]=St(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[o.TEXTURE_2D_ARRAY]=St(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),At[o.TEXTURE_3D]=St(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),bt(o.DEPTH_TEST),h.setFunc(zl),Te(!1),ie(Dv),bt(o.CULL_FACE),Be(_o);function bt(F){v[F]!==!0&&(o.enable(F),v[F]=!0)}function zt(F){v[F]!==!1&&(o.disable(F),v[F]=!1)}function ee(F,vt){return S[F]!==vt?(o.bindFramebuffer(F,vt),S[F]=vt,F===o.DRAW_FRAMEBUFFER&&(S[o.FRAMEBUFFER]=vt),F===o.FRAMEBUFFER&&(S[o.DRAW_FRAMEBUFFER]=vt),!0):!1}function Tt(F,vt){let mt=T,Ut=!1;if(F){mt=y.get(vt),mt===void 0&&(mt=[],y.set(vt,mt));const Nt=F.textures;if(mt.length!==Nt.length||mt[0]!==o.COLOR_ATTACHMENT0){for(let Pt=0,jt=Nt.length;Pt<jt;Pt++)mt[Pt]=o.COLOR_ATTACHMENT0+Pt;mt.length=Nt.length,Ut=!0}}else mt[0]!==o.BACK&&(mt[0]=o.BACK,Ut=!0);Ut&&o.drawBuffers(mt)}function Ft(F){return C!==F?(o.useProgram(F),C=F,!0):!1}const ge={[mo]:o.FUNC_ADD,[BE]:o.FUNC_SUBTRACT,[FE]:o.FUNC_REVERSE_SUBTRACT};ge[HE]=o.MIN,ge[GE]=o.MAX;const ue={[VE]:o.ZERO,[kE]:o.ONE,[XE]:o.SRC_COLOR,[XS]:o.SRC_ALPHA,[QE]:o.SRC_ALPHA_SATURATE,[ZE]:o.DST_COLOR,[qE]:o.DST_ALPHA,[WE]:o.ONE_MINUS_SRC_COLOR,[WS]:o.ONE_MINUS_SRC_ALPHA,[KE]:o.ONE_MINUS_DST_COLOR,[YE]:o.ONE_MINUS_DST_ALPHA,[JE]:o.CONSTANT_COLOR,[jE]:o.ONE_MINUS_CONSTANT_COLOR,[$E]:o.CONSTANT_ALPHA,[t1]:o.ONE_MINUS_CONSTANT_ALPHA};function Be(F,vt,mt,Ut,Nt,Pt,jt,ae,Ct,qt){if(F===_o){x===!0&&(zt(o.BLEND),x=!1);return}if(x===!1&&(bt(o.BLEND),x=!0),F!==zE){if(F!==M||qt!==H){if((w!==mo||P!==mo)&&(o.blendEquation(o.FUNC_ADD),w=mo,P=mo),qt)switch(F){case Ll:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Nv:o.blendFunc(o.ONE,o.ONE);break;case Uv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Lv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:ze("WebGLState: Invalid blending: ",F);break}else switch(F){case Ll:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Nv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Uv:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lv:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",F);break}z=null,L=null,O=null,E=null,N.set(0,0,0),j=0,M=F,H=qt}return}Nt=Nt||vt,Pt=Pt||mt,jt=jt||Ut,(vt!==w||Nt!==P)&&(o.blendEquationSeparate(ge[vt],ge[Nt]),w=vt,P=Nt),(mt!==z||Ut!==L||Pt!==O||jt!==E)&&(o.blendFuncSeparate(ue[mt],ue[Ut],ue[Pt],ue[jt]),z=mt,L=Ut,O=Pt,E=jt),(ae.equals(N)===!1||Ct!==j)&&(o.blendColor(ae.r,ae.g,ae.b,Ct),N.copy(ae),j=Ct),M=F,H=!1}function Ne(F,vt){F.side===Na?zt(o.CULL_FACE):bt(o.CULL_FACE);let mt=F.side===Jn;vt&&(mt=!mt),Te(mt),F.blending===Ll&&F.transparent===!1?Be(_o):Be(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),c.setMask(F.colorWrite);const Ut=F.stencilWrite;d.setTest(Ut),Ut&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ke(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?bt(o.SAMPLE_ALPHA_TO_COVERAGE):zt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Te(F){W!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),W=F)}function ie(F){F!==OE?(bt(o.CULL_FACE),F!==tt&&(F===Dv?o.cullFace(o.BACK):F===PE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):zt(o.CULL_FACE),tt=F}function Qe(F){F!==ut&&(V&&o.lineWidth(F),ut=F)}function ke(F,vt,mt){F?(bt(o.POLYGON_OFFSET_FILL),(G!==vt||it!==mt)&&(G=vt,it=mt,h.getReversed()&&(vt=-vt,mt=-mt),o.polygonOffset(vt,mt))):zt(o.POLYGON_OFFSET_FILL)}function nn(F){F?bt(o.SCISSOR_TEST):zt(o.SCISSOR_TEST)}function fn(F){F===void 0&&(F=o.TEXTURE0+q-1),ct!==F&&(o.activeTexture(F),ct=F)}function mn(F,vt,mt){mt===void 0&&(ct===null?mt=o.TEXTURE0+q-1:mt=ct);let Ut=yt[mt];Ut===void 0&&(Ut={type:void 0,texture:void 0},yt[mt]=Ut),(Ut.type!==F||Ut.texture!==vt)&&(ct!==mt&&(o.activeTexture(mt),ct=mt),o.bindTexture(F,vt||At[F]),Ut.type=F,Ut.texture=vt)}function I(){const F=yt[ct];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Qt(){try{o.compressedTexImage2D(...arguments)}catch(F){ze("WebGLState:",F)}}function oe(){try{o.compressedTexImage3D(...arguments)}catch(F){ze("WebGLState:",F)}}function Ee(){try{o.texSubImage2D(...arguments)}catch(F){ze("WebGLState:",F)}}function It(){try{o.texSubImage3D(...arguments)}catch(F){ze("WebGLState:",F)}}function Ie(){try{o.compressedTexSubImage2D(...arguments)}catch(F){ze("WebGLState:",F)}}function te(){try{o.compressedTexSubImage3D(...arguments)}catch(F){ze("WebGLState:",F)}}function ht(){try{o.texStorage2D(...arguments)}catch(F){ze("WebGLState:",F)}}function D(){try{o.texStorage3D(...arguments)}catch(F){ze("WebGLState:",F)}}function b(){try{o.texImage2D(...arguments)}catch(F){ze("WebGLState:",F)}}function Y(){try{o.texImage3D(...arguments)}catch(F){ze("WebGLState:",F)}}function gt(F){return g[F]!==void 0?g[F]:o.getParameter(F)}function ft(F,vt){g[F]!==vt&&(o.pixelStorei(F,vt),g[F]=vt)}function Rt(F){U.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),U.copy(F))}function wt(F){J.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),J.copy(F))}function pt(F,vt){let mt=p.get(vt);mt===void 0&&(mt=new WeakMap,p.set(vt,mt));let Ut=mt.get(F);Ut===void 0&&(Ut=o.getUniformBlockIndex(vt,F.name),o.uniformBlockBinding(vt,Ut,Ut),mt.set(F,Ut))}function _t(F,vt,mt){const Nt=p.get(vt).get(F);m[Nt]!==mt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Nt,mt),m[Nt]=mt)}function Dt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},g={},ct=null,yt={},S={},m={},y=new WeakMap,T=[],C=null,x=!1,M=null,w=null,z=null,L=null,P=null,O=null,E=null,N=new Se(0,0,0),j=0,H=!1,W=null,tt=null,ut=null,G=null,it=null,U.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:bt,disable:zt,bindFramebuffer:ee,drawBuffers:Tt,useProgram:Ft,setBlending:Be,setMaterial:Ne,setFlipSided:Te,setCullFace:ie,setLineWidth:Qe,setPolygonOffset:ke,setScissorTest:nn,activeTexture:fn,bindTexture:mn,unbindTexture:I,compressedTexImage2D:Qt,compressedTexImage3D:oe,texImage2D:b,texImage3D:Y,pixelStorei:ft,getParameter:gt,updateUBOMapping:pt,uniformBlockBinding:_t,texStorage2D:ht,texStorage3D:D,texSubImage2D:Ee,texSubImage3D:It,compressedTexSubImage2D:Ie,compressedTexSubImage3D:te,scissor:Rt,viewport:wt,reset:Dt}}function j3(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ce,v=new WeakMap,g=new Set;let S;const y=new WeakMap,T=new Set,C=new FinalizationRegistry(D=>T.delete(D));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,b){return x?new OffscreenCanvas(D,b):Kc("canvas")}function w(D,b,Y){let gt=1;const ft=ht(D);if((ft.width>Y||ft.height>Y)&&(gt=Y/Math.max(ft.width,ft.height)),gt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Rt=Math.floor(gt*ft.width),wt=Math.floor(gt*ft.height);S===void 0&&(S=M(Rt,wt));const pt=b?M(Rt,wt):S;return pt.width=Rt,pt.height=wt,pt.getContext("2d").drawImage(D,0,0,Rt,wt),ce("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Rt+"x"+wt+")."),pt}else return"data"in D&&ce("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function z(D){return D.generateMipmaps}function L(D){o.generateMipmap(D)}function P(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(D,b,Y,gt,ft,Rt=!1){if(D!==null){if(o[D]!==void 0)return o[D];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let wt;gt&&(wt=e.get("EXT_texture_norm16"),wt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=b;if(b===o.RED&&(Y===o.FLOAT&&(pt=o.R32F),Y===o.HALF_FLOAT&&(pt=o.R16F),Y===o.UNSIGNED_BYTE&&(pt=o.R8),Y===o.UNSIGNED_SHORT&&wt&&(pt=wt.R16_EXT),Y===o.SHORT&&wt&&(pt=wt.R16_SNORM_EXT)),b===o.RED_INTEGER&&(Y===o.UNSIGNED_BYTE&&(pt=o.R8UI),Y===o.UNSIGNED_SHORT&&(pt=o.R16UI),Y===o.UNSIGNED_INT&&(pt=o.R32UI),Y===o.BYTE&&(pt=o.R8I),Y===o.SHORT&&(pt=o.R16I),Y===o.INT&&(pt=o.R32I)),b===o.RG&&(Y===o.FLOAT&&(pt=o.RG32F),Y===o.HALF_FLOAT&&(pt=o.RG16F),Y===o.UNSIGNED_BYTE&&(pt=o.RG8),Y===o.UNSIGNED_SHORT&&wt&&(pt=wt.RG16_EXT),Y===o.SHORT&&wt&&(pt=wt.RG16_SNORM_EXT)),b===o.RG_INTEGER&&(Y===o.UNSIGNED_BYTE&&(pt=o.RG8UI),Y===o.UNSIGNED_SHORT&&(pt=o.RG16UI),Y===o.UNSIGNED_INT&&(pt=o.RG32UI),Y===o.BYTE&&(pt=o.RG8I),Y===o.SHORT&&(pt=o.RG16I),Y===o.INT&&(pt=o.RG32I)),b===o.RGB_INTEGER&&(Y===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),Y===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),Y===o.UNSIGNED_INT&&(pt=o.RGB32UI),Y===o.BYTE&&(pt=o.RGB8I),Y===o.SHORT&&(pt=o.RGB16I),Y===o.INT&&(pt=o.RGB32I)),b===o.RGBA_INTEGER&&(Y===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),Y===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),Y===o.UNSIGNED_INT&&(pt=o.RGBA32UI),Y===o.BYTE&&(pt=o.RGBA8I),Y===o.SHORT&&(pt=o.RGBA16I),Y===o.INT&&(pt=o.RGBA32I)),b===o.RGB&&(Y===o.UNSIGNED_SHORT&&wt&&(pt=wt.RGB16_EXT),Y===o.SHORT&&wt&&(pt=wt.RGB16_SNORM_EXT),Y===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),Y===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),b===o.RGBA){const _t=Rt?Zc:Le.getTransfer(ft);Y===o.FLOAT&&(pt=o.RGBA32F),Y===o.HALF_FLOAT&&(pt=o.RGBA16F),Y===o.UNSIGNED_BYTE&&(pt=_t===Ke?o.SRGB8_ALPHA8:o.RGBA8),Y===o.UNSIGNED_SHORT&&wt&&(pt=wt.RGBA16_EXT),Y===o.SHORT&&wt&&(pt=wt.RGBA16_SNORM_EXT),Y===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),Y===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function E(D,b){let Y;return D?b===null||b===ua||b===Mo?Y=o.DEPTH24_STENCIL8:b===Wi?Y=o.DEPTH32F_STENCIL8:b===Fl&&(Y=o.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ua||b===Mo?Y=o.DEPTH_COMPONENT24:b===Wi?Y=o.DEPTH_COMPONENT32F:b===Fl&&(Y=o.DEPTH_COMPONENT16),Y}function N(D,b){return z(D)===!0||D.isFramebufferTexture&&D.minFilter!==Hn&&D.minFilter!==ai?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function j(D){const b=new WeakRef(D);s.get(D).__ref=b,T.add(b),C.register(D,b,b)}function H(D){const b=s.get(D).__ref;b!==void 0&&(T.delete(b),C.unregister(b))}function W(D){ut(D.target)}function tt(D){G(D.target)}function ut(D){D.removeEventListener("dispose",W),H(D),q(D),D.isVideoTexture&&v.delete(D),D.isHTMLTexture&&g.delete(D)}function G(D){D.removeEventListener("dispose",tt),H(D),K(D)}function it(){for(const D of T){const b=D.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):ut(b))}T.clear(),g.clear()}function q(D){const b=s.get(D);if(b.__webglInit===void 0)return;const Y=D.source,gt=y.get(Y);if(gt){const ft=gt[b.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&V(D),Object.keys(gt).length===0&&y.delete(Y)}s.remove(D)}function V(D){const b=s.get(D);o.deleteTexture(b.__webglTexture);const Y=D.source,gt=y.get(Y);delete gt[b.__cacheKey],h.memory.textures--}function K(D){const b=s.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();const Y=D.depthTexture;if(Y&&Y.renderTarget===D&&ut(Y),D.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(b.__webglFramebuffer[ft]))for(let Rt=0;Rt<b.__webglFramebuffer[ft].length;Rt++)o.deleteFramebuffer(b.__webglFramebuffer[ft][Rt]);else o.deleteFramebuffer(b.__webglFramebuffer[ft]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[ft])}else{if(Array.isArray(b.__webglFramebuffer))for(let ft=0;ft<b.__webglFramebuffer.length;ft++)o.deleteFramebuffer(b.__webglFramebuffer[ft]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ft=0;ft<b.__webglColorRenderbuffer.length;ft++)b.__webglColorRenderbuffer[ft]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[ft]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const gt=D.textures;for(let ft=0,Rt=gt.length;ft<Rt;ft++){const wt=s.get(gt[ft]);wt.__webglTexture&&(o.deleteTexture(wt.__webglTexture),h.memory.textures--),s.remove(gt[ft])}s.remove(D)}let Z=0;function ct(){Z=0}function yt(){return Z}function Gt(D){Z=D}function $t(){const D=Z;return D>=l.maxTextures&&ce("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+l.maxTextures),Z+=1,D}function U(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function J(D,b){const Y=s.get(D);if(D.isVideoTexture&&Ie(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){const gt=D.image;if(gt===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(Y,D,b);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,Y.__webglTexture,o.TEXTURE0+b)}function St(D,b){const Y=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){Ne(Y,D,b);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,Y.__webglTexture,o.TEXTURE0+b)}function At(D,b){const Y=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){Ne(Y,D,b);return}i.bindTexture(o.TEXTURE_3D,Y.__webglTexture,o.TEXTURE0+b)}function bt(D,b){const Y=s.get(D);if(D.version>0&&Y.__version!==D.version){Te(Y,D,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,Y.__webglTexture,o.TEXTURE0+b)}const zt={[fp]:o.REPEAT,[Ua]:o.CLAMP_TO_EDGE,[hp]:o.MIRRORED_REPEAT},ee={[Hn]:o.NEAREST,[i1]:o.NEAREST_MIPMAP_NEAREST,[pc]:o.NEAREST_MIPMAP_LINEAR,[ai]:o.LINEAR,[Nd]:o.LINEAR_MIPMAP_NEAREST,[ys]:o.LINEAR_MIPMAP_LINEAR},Tt={[o1]:o.NEVER,[ox]:o.ALWAYS,[l1]:o.LESS,[sx]:o.LEQUAL,[u1]:o.EQUAL,[rx]:o.GEQUAL,[c1]:o.GREATER,[f1]:o.NOTEQUAL};function Ft(D,b){if(b.type===Wi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ai||b.magFilter===Nd||b.magFilter===pc||b.magFilter===ys||b.minFilter===ai||b.minFilter===Nd||b.minFilter===pc||b.minFilter===ys)&&ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,zt[b.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,zt[b.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,zt[b.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,ee[b.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,ee[b.minFilter]),b.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Hn||b.minFilter!==pc&&b.minFilter!==ys||b.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");o.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function ge(D,b){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",W),j(b));const gt=b.source;let ft=y.get(gt);ft===void 0&&(ft={},y.set(gt,ft));const Rt=U(b);if(Rt!==D.__cacheKey){ft[Rt]===void 0&&(ft[Rt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,Y=!0),ft[Rt].usedTimes++;const wt=ft[D.__cacheKey];wt!==void 0&&(ft[D.__cacheKey].usedTimes--,wt.usedTimes===0&&V(b)),D.__cacheKey=Rt,D.__webglTexture=ft[Rt].texture}return Y}function ue(D,b,Y){return Math.floor(Math.floor(D/Y)/b)}function Be(D,b,Y,gt){const Rt=D.updateRanges;if(Rt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,Y,gt,b.data);else{Rt.sort((F,vt)=>F.start-vt.start);let wt=0;for(let F=1;F<Rt.length;F++){const vt=Rt[wt],mt=Rt[F],Ut=vt.start+vt.count,Nt=ue(mt.start,b.width,4),Pt=ue(vt.start,b.width,4);mt.start<=Ut+1&&Nt===Pt&&ue(mt.start+mt.count-1,b.width,4)===Nt?vt.count=Math.max(vt.count,mt.start+mt.count-vt.start):(++wt,Rt[wt]=mt)}Rt.length=wt+1;const pt=i.getParameter(o.UNPACK_ROW_LENGTH),_t=i.getParameter(o.UNPACK_SKIP_PIXELS),Dt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let F=0,vt=Rt.length;F<vt;F++){const mt=Rt[F],Ut=Math.floor(mt.start/4),Nt=Math.ceil(mt.count/4),Pt=Ut%b.width,jt=Math.floor(Ut/b.width),ae=Nt,Ct=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(o.UNPACK_SKIP_ROWS,jt),i.texSubImage2D(o.TEXTURE_2D,0,Pt,jt,ae,Ct,Y,gt,b.data)}D.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,pt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(o.UNPACK_SKIP_ROWS,Dt)}}function Ne(D,b,Y){let gt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(gt=o.TEXTURE_3D);const ft=ge(D,b),Rt=b.source;i.bindTexture(gt,D.__webglTexture,o.TEXTURE0+Y);const wt=s.get(Rt);if(Rt.version!==wt.__version||ft===!0){if(i.activeTexture(o.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const Ct=Le.getPrimaries(Le.workingColorSpace),qt=b.colorSpace===Ms?null:Le.getPrimaries(b.colorSpace),de=b.colorSpace===Ms||Ct===qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment);let _t=w(b.image,!1,l.maxTextureSize);_t=te(b,_t);const Dt=c.convert(b.format,b.colorSpace),F=c.convert(b.type);let vt=O(b.internalFormat,Dt,F,b.normalized,b.colorSpace,b.isVideoTexture);Ft(gt,b);let mt;const Ut=b.mipmaps,Nt=b.isVideoTexture!==!0,Pt=wt.__version===void 0||ft===!0,jt=Rt.dataReady,ae=N(b,_t);if(b.isDepthTexture)vt=E(b.format===Es,b.type),Pt&&(Nt?i.texStorage2D(o.TEXTURE_2D,1,vt,_t.width,_t.height):i.texImage2D(o.TEXTURE_2D,0,vt,_t.width,_t.height,0,Dt,F,null));else if(b.isDataTexture)if(Ut.length>0){Nt&&Pt&&i.texStorage2D(o.TEXTURE_2D,ae,vt,Ut[0].width,Ut[0].height);for(let Ct=0,qt=Ut.length;Ct<qt;Ct++)mt=Ut[Ct],Nt?jt&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,mt.width,mt.height,Dt,F,mt.data):i.texImage2D(o.TEXTURE_2D,Ct,vt,mt.width,mt.height,0,Dt,F,mt.data);b.generateMipmaps=!1}else Nt?(Pt&&i.texStorage2D(o.TEXTURE_2D,ae,vt,_t.width,_t.height),jt&&Be(b,_t,Dt,F)):i.texImage2D(o.TEXTURE_2D,0,vt,_t.width,_t.height,0,Dt,F,_t.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Nt&&Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ae,vt,Ut[0].width,Ut[0].height,_t.depth);for(let Ct=0,qt=Ut.length;Ct<qt;Ct++)if(mt=Ut[Ct],b.format!==oa)if(Dt!==null)if(Nt){if(jt)if(b.layerUpdates.size>0){const de=cS(mt.width,mt.height,b.format,b.type);for(const kt of b.layerUpdates){const Fe=mt.data.subarray(kt*de/mt.data.BYTES_PER_ELEMENT,(kt+1)*de/mt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,kt,mt.width,mt.height,1,Dt,Fe)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,mt.width,mt.height,_t.depth,Dt,mt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ct,vt,mt.width,mt.height,_t.depth,0,mt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?jt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,mt.width,mt.height,_t.depth,Dt,F,mt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ct,vt,mt.width,mt.height,_t.depth,0,Dt,F,mt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Nt&&Pt&&i.texStorage2D(o.TEXTURE_2D,ae,vt,Ut[0].width,Ut[0].height);for(let Ct=0,qt=Ut.length;Ct<qt;Ct++)mt=Ut[Ct],b.format!==oa?Dt!==null?Nt?jt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Ct,0,0,mt.width,mt.height,Dt,mt.data):i.compressedTexImage2D(o.TEXTURE_2D,Ct,vt,mt.width,mt.height,0,mt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?jt&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,mt.width,mt.height,Dt,F,mt.data):i.texImage2D(o.TEXTURE_2D,Ct,vt,mt.width,mt.height,0,Dt,F,mt.data)}else if(b.isDataArrayTexture)if(Nt){if(Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ae,vt,_t.width,_t.height,_t.depth),jt)if(b.layerUpdates.size>0){const Ct=cS(_t.width,_t.height,b.format,b.type);for(const qt of b.layerUpdates){const de=_t.data.subarray(qt*Ct/_t.data.BYTES_PER_ELEMENT,(qt+1)*Ct/_t.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,qt,_t.width,_t.height,1,Dt,F,de)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Dt,F,_t.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,vt,_t.width,_t.height,_t.depth,0,Dt,F,_t.data);else if(b.isData3DTexture)Nt?(Pt&&i.texStorage3D(o.TEXTURE_3D,ae,vt,_t.width,_t.height,_t.depth),jt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Dt,F,_t.data)):i.texImage3D(o.TEXTURE_3D,0,vt,_t.width,_t.height,_t.depth,0,Dt,F,_t.data);else if(b.isFramebufferTexture){if(Pt)if(Nt)i.texStorage2D(o.TEXTURE_2D,ae,vt,_t.width,_t.height);else{let Ct=_t.width,qt=_t.height;for(let de=0;de<ae;de++)i.texImage2D(o.TEXTURE_2D,de,vt,Ct,qt,0,Dt,F,null),Ct>>=1,qt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in o){const Ct=o.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),_t.parentNode!==Ct){Ct.appendChild(_t),g.add(b),Ct.onpaint=qt=>{const de=qt.changedElements;for(const kt of g)de.includes(kt.image)&&(kt.needsUpdate=!0)},Ct.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,_t);else{const de=o.RGBA,kt=o.RGBA,Fe=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,de,kt,Fe,_t)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(Nt&&Pt){const Ct=ht(Ut[0]);i.texStorage2D(o.TEXTURE_2D,ae,vt,Ct.width,Ct.height)}for(let Ct=0,qt=Ut.length;Ct<qt;Ct++)mt=Ut[Ct],Nt?jt&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,Dt,F,mt):i.texImage2D(o.TEXTURE_2D,Ct,vt,Dt,F,mt);b.generateMipmaps=!1}else if(Nt){if(Pt){const Ct=ht(_t);i.texStorage2D(o.TEXTURE_2D,ae,vt,Ct.width,Ct.height)}jt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt,F,_t)}else i.texImage2D(o.TEXTURE_2D,0,vt,Dt,F,_t);z(b)&&b.mipmapsAutoUpdate===!0&&L(gt),wt.__version=Rt.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Te(D,b,Y){if(b.image.length!==6)return;const gt=ge(D,b),ft=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+Y);const Rt=s.get(ft);if(ft.version!==Rt.__version||gt===!0){i.activeTexture(o.TEXTURE0+Y);const wt=Le.getPrimaries(Le.workingColorSpace),pt=b.colorSpace===Ms?null:Le.getPrimaries(b.colorSpace),_t=b.colorSpace===Ms||wt===pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,F=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let kt=0;kt<6;kt++)!Dt&&!F?vt[kt]=w(b.image[kt],!0,l.maxCubemapSize):vt[kt]=F?b.image[kt].image:b.image[kt],vt[kt]=te(b,vt[kt]);const mt=vt[0],Ut=c.convert(b.format,b.colorSpace),Nt=c.convert(b.type);let Pt=O(b.internalFormat,Ut,Nt,b.normalized,b.colorSpace);const jt=b.isVideoTexture!==!0,ae=Rt.__version===void 0||gt===!0,Ct=ft.dataReady;let qt=N(b,mt);Ft(o.TEXTURE_CUBE_MAP,b);let de;if(b.isDepthTexture){if(Pt=E(b.format===Es,b.type),ae)if(jt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Pt,mt.width,mt.height);else for(let kt=0;kt<6;kt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Pt,mt.width,mt.height,0,Ut,Nt,null)}else if(Dt){jt&&ae&&i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,Pt,mt.width,mt.height);for(let kt=0;kt<6;kt++){de=vt[kt].mipmaps;for(let Fe=0;Fe<de.length;Fe++){const rn=de[Fe];b.format!==oa?Ut!==null?jt?Ct&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe,0,0,rn.width,rn.height,Ut,rn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe,Pt,rn.width,rn.height,0,rn.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe,0,0,rn.width,rn.height,Ut,Nt,rn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe,Pt,rn.width,rn.height,0,Ut,Nt,rn.data)}}}else{if(de=b.mipmaps,jt&&ae){de.length>0&&qt++;const kt=ht(vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,Pt,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(F){jt?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,vt[kt].width,vt[kt].height,Ut,Nt,vt[kt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Pt,vt[kt].width,vt[kt].height,0,Ut,Nt,vt[kt].data);for(let Fe=0;Fe<de.length;Fe++){const si=de[Fe].image[kt].image;jt?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe+1,0,0,si.width,si.height,Ut,Nt,si.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe+1,Pt,si.width,si.height,0,Ut,Nt,si.data)}}else{jt?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,Ut,Nt,vt[kt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Pt,Ut,Nt,vt[kt]);for(let Fe=0;Fe<de.length;Fe++){const rn=de[Fe];jt?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe+1,0,0,Ut,Nt,rn.image[kt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe+1,Pt,Ut,Nt,rn.image[kt])}}}z(b)&&b.mipmapsAutoUpdate===!0&&L(o.TEXTURE_CUBE_MAP),Rt.__version=ft.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function ie(D,b,Y,gt,ft,Rt){const wt=c.convert(Y.format,Y.colorSpace),pt=c.convert(Y.type),_t=O(Y.internalFormat,wt,pt,Y.normalized,Y.colorSpace),Dt=s.get(b),F=s.get(Y);if(F.__renderTarget=b,!Dt.__hasExternalTextures){const vt=Math.max(1,b.width>>Rt),mt=Math.max(1,b.height>>Rt);ft===o.TEXTURE_3D||ft===o.TEXTURE_2D_ARRAY?i.texImage3D(ft,Rt,_t,vt,mt,b.depth,0,wt,pt,null):i.texImage2D(ft,Rt,_t,vt,mt,0,wt,pt,null)}i.bindFramebuffer(o.FRAMEBUFFER,D),It(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,ft,F.__webglTexture,0,Ee(b)):(ft===o.TEXTURE_2D||ft>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,ft,F.__webglTexture,Rt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Qe(D,b,Y){if(o.bindRenderbuffer(o.RENDERBUFFER,D),b.depthBuffer){const gt=b.depthTexture,ft=gt&&gt.isDepthTexture?gt.type:null,Rt=E(b.stencilBuffer,ft),wt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;It(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ee(b),Rt,b.width,b.height):Y?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ee(b),Rt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Rt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,wt,o.RENDERBUFFER,D)}else{const gt=b.textures;for(let ft=0;ft<gt.length;ft++){const Rt=gt[ft],wt=c.convert(Rt.format,Rt.colorSpace),pt=c.convert(Rt.type),_t=O(Rt.internalFormat,wt,pt,Rt.normalized,Rt.colorSpace);It(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ee(b),_t,b.width,b.height):Y?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ee(b),_t,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,_t,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ke(D,b,Y){const gt=b.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ft=s.get(b.depthTexture);ft.__renderTarget=b;const Rt=gt?b.depthTexture.image[0]:b.depthTexture.image;(!ft.__webglTexture||Rt.width!==b.width||Rt.height!==b.height)&&(Rt.width=b.width,Rt.height=b.height,b.depthTexture.needsUpdate=!0),gt?bt(b.depthTexture,0):J(b.depthTexture,0);const wt=ft.__webglTexture,pt=Ee(b),_t=gt?o.TEXTURE_CUBE_MAP_POSITIVE_X+Y:o.TEXTURE_2D,Dt=b.depthTexture.format===Es?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(b.depthTexture.format===bs)It(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,_t,wt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,Dt,_t,wt,0);else if(b.depthTexture.format===Es)It(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,_t,wt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,Dt,_t,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(D){const b=s.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const gt=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),gt){const ft=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,gt.removeEventListener("dispose",ft)};gt.addEventListener("dispose",ft),b.__depthDisposeCallback=ft}b.__boundDepthTexture=gt}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let gt=0;gt<6;gt++)ke(b.__webglFramebuffer[gt],D,gt);else D.texture.mipmaps.length>0?ke(b.__webglFramebuffer[0],D,0):ke(b.__webglFramebuffer,D,0);else if(Y){b.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[gt]),b.__webglDepthbuffer[gt]===void 0)b.__webglDepthbuffer[gt]=o.createRenderbuffer(),Qe(b.__webglDepthbuffer[gt],D,!1);else{const ft=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Rt=b.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,Rt),o.framebufferRenderbuffer(o.FRAMEBUFFER,ft,o.RENDERBUFFER,Rt)}}else if(D.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),Qe(b.__webglDepthbuffer,D,!1);else{const ft=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Rt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Rt),o.framebufferRenderbuffer(o.FRAMEBUFFER,ft,o.RENDERBUFFER,Rt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function fn(D,b,Y){const gt=s.get(D);b!==void 0&&ie(gt.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Y!==void 0&&nn(D)}function mn(D){const b=D.texture,Y=s.get(D),gt=s.get(b);D.addEventListener("dispose",tt),j(D);const ft=D.textures,Rt=D.isWebGLCubeRenderTarget===!0,wt=ft.length>1;if(wt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=b.version,h.memory.textures++),Rt){Y.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps.length>0){Y.__webglFramebuffer[pt]=[];for(let _t=0;_t<b.mipmaps.length;_t++)Y.__webglFramebuffer[pt][_t]=o.createFramebuffer()}else Y.__webglFramebuffer[pt]=o.createFramebuffer()}else{if(b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)Y.__webglFramebuffer[pt]=o.createFramebuffer()}else Y.__webglFramebuffer=o.createFramebuffer();if(wt)for(let pt=0,_t=ft.length;pt<_t;pt++){const Dt=s.get(ft[pt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=o.createTexture(),h.memory.textures++)}if(D.samples>0&&It(D)===!1){Y.__webglMultisampledFramebuffer=o.createFramebuffer(),Y.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let pt=0;pt<ft.length;pt++){const _t=ft[pt];Y.__webglColorRenderbuffer[pt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Y.__webglColorRenderbuffer[pt]);const Dt=c.convert(_t.format,_t.colorSpace),F=c.convert(_t.type),vt=O(_t.internalFormat,Dt,F,_t.normalized,_t.colorSpace,D.isXRRenderTarget===!0),mt=Ee(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,mt,vt,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+pt,o.RENDERBUFFER,Y.__webglColorRenderbuffer[pt])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=o.createRenderbuffer(),Qe(Y.__webglDepthRenderbuffer,D,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Rt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),Ft(o.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)ie(Y.__webglFramebuffer[pt][_t],D,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else ie(Y.__webglFramebuffer[pt],D,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);z(b)?L(o.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}else if(wt){for(let pt=0,_t=ft.length;pt<_t;pt++){const Dt=ft[pt],F=s.get(Dt);let vt=o.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(vt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(vt,F.__webglTexture),Ft(vt,Dt),ie(Y.__webglFramebuffer,D,Dt,o.COLOR_ATTACHMENT0+pt,vt,0),z(Dt)&&L(vt)}i.unbindTexture()}else{let pt=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pt,gt.__webglTexture),Ft(pt,b),b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)ie(Y.__webglFramebuffer[_t],D,b,o.COLOR_ATTACHMENT0,pt,_t);else ie(Y.__webglFramebuffer,D,b,o.COLOR_ATTACHMENT0,pt,0);z(b)?L(pt):b.mipmaps.length>0&&o.texParameteri(pt,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}D.depthBuffer&&nn(D)}function I(D){const b=D.textures;for(let Y=0,gt=b.length;Y<gt;Y++){const ft=b[Y];if(z(ft)&&ft.mipmapsAutoUpdate===!0){const Rt=P(D),wt=s.get(ft).__webglTexture;i.bindTexture(Rt,wt),L(Rt),i.unbindTexture()}}}const Qt=[];function oe(D){if(D.samples>0){if(It(D)===!1){const b=D.textures,Y=D.width,gt=D.height;let ft=o.COLOR_BUFFER_BIT;const Rt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=s.get(D),pt=b.length>1;if(pt)for(let Dt=0;Dt<b.length;Dt++)i.bindFramebuffer(o.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=o.STENCIL_BUFFER_BIT)),pt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,wt.__webglColorRenderbuffer[Dt]);const F=s.get(b[Dt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,F,0)}o.blitFramebuffer(0,0,Y,gt,0,0,Y,gt,ft,o.NEAREST),m===!0&&(Qt.length=0,Qt.push(o.COLOR_ATTACHMENT0+Dt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Qt.push(Rt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Qt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),pt)for(let Dt=0;Dt<b.length;Dt++){i.bindFramebuffer(o.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,wt.__webglColorRenderbuffer[Dt]);const F=s.get(b[Dt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,F,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&m){const b=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function Ee(D){return Math.min(l.maxSamples,D.samples)}function It(D){const b=s.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ie(D){const b=h.render.frame;v.get(D)!==b&&(v.set(D,b),D.update())}function te(D,b){const Y=D.colorSpace,gt=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==Yc&&Y!==Ms&&(Le.getTransfer(Y)===Ke?(gt!==oa||ft!==_i)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",Y)),b}function ht(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=$t,this.resetTextureUnits=ct,this.getTextureUnits=yt,this.setTextureUnits=Gt,this.setTexture2D=J,this.setTexture2DArray=St,this.setTexture3D=At,this.setTextureCube=bt,this.rebindTextures=fn,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=It,this.dispose=it}function $3(o,e){function i(s,l=Ms){let c;const h=Le.getTransfer(l);if(s===_i)return o.UNSIGNED_BYTE;if(s===em)return o.UNSIGNED_SHORT_4_4_4_4;if(s===nm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===ex)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===nx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===$S)return o.BYTE;if(s===tx)return o.SHORT;if(s===Fl)return o.UNSIGNED_SHORT;if(s===tm)return o.INT;if(s===ua)return o.UNSIGNED_INT;if(s===Wi)return o.FLOAT;if(s===ca)return o.HALF_FLOAT;if(s===ix)return o.ALPHA;if(s===ax)return o.RGB;if(s===oa)return o.RGBA;if(s===bs)return o.DEPTH_COMPONENT;if(s===Es)return o.DEPTH_STENCIL;if(s===im)return o.RED;if(s===am)return o.RED_INTEGER;if(s===nr)return o.RG;if(s===sm)return o.RG_INTEGER;if(s===rm)return o.RGBA_INTEGER;if(s===Bc||s===Fc||s===Hc||s===Gc)if(h===Ke)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Bc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Fc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Hc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Gc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Bc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Fc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Hc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Gc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===dp||s===pp||s===mp||s===gp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===dp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===pp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===mp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===gp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===_p||s===vp||s===Sp||s===xp||s===Mp||s===Xc||s===yp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===_p||s===vp)return h===Ke?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Sp)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===xp)return c.COMPRESSED_R11_EAC;if(s===Mp)return c.COMPRESSED_SIGNED_R11_EAC;if(s===Xc)return c.COMPRESSED_RG11_EAC;if(s===yp)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Np||s===Up||s===Lp||s===Op||s===Pp||s===Ip)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Ep)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Tp)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===bp)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ap)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Rp)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Cp)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===wp)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Dp)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Np)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Up)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Lp)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Op)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Pp)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ip)return h===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===zp||s===Bp||s===Fp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===zp)return h===Ke?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Bp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Fp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Hp||s===Gp||s===Wc||s===Vp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Hp)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Gp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Wc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Vp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Mo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`;class n2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Ex(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ir({vertexShader:t2,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Nn(new Wl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i2 extends ar{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,v=null,g=null,S=null,y=null,T=null;const C=typeof XRWebGLBinding<"u",x=new n2,M={},w=i.getContextAttributes();let z=null,L=null;const P=[],O=[],E=new Ce;let N=null,j=null;const H=new Ni;H.viewport=new cn;const W=new Ni;W.viewport=new cn;const tt=[H,W],ut=new pT;let G=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let J=P[U];return J===void 0&&(J=new Bd,P[U]=J),J.getTargetRaySpace()},this.getControllerGrip=function(U){let J=P[U];return J===void 0&&(J=new Bd,P[U]=J),J.getGripSpace()},this.getHand=function(U){let J=P[U];return J===void 0&&(J=new Bd,P[U]=J),J.getHandSpace()};function q(U){const J=O.indexOf(U.inputSource);if(J===-1)return;const St=P[J];St!==void 0&&(St.update(U.inputSource,U.frame,p||h),St.dispatchEvent({type:U.type,data:U.inputSource}))}function V(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",V),l.removeEventListener("inputsourceschange",K);for(let U=0;U<P.length;U++){const J=O[U];J!==null&&(O[U]=null,P[U].disconnect(J))}G=null,it=null,x.reset();for(const U in M)delete M[U];if(e.setRenderTarget(z),y=null,S=null,g=null,l=null,L=null,$t.stop(),s.isPresenting=!1,e.setPixelRatio(N),e.setSize(E.width,E.height,!1),j!==null){const U=j.camera;U.fov=j.fov,U.zoom=j.zoom,U.updateProjectionMatrix(),j=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){c=U,s.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,s.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(U){p=U},this.getBaseLayer=function(){return S!==null?S:y},this.getBinding=function(){return g===null&&C&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(z=e.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",V),l.addEventListener("inputsourceschange",K),w.xrCompatible!==!0&&await i.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(E),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,At=null,bt=null;w.depth&&(bt=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,St=w.stencil?Es:bs,At=w.stencil?Mo:ua);const zt={colorFormat:i.RGBA8,depthFormat:bt,scaleFactor:c};g=this.getBinding(),S=g.createProjectionLayer(zt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),L=new la(S.textureWidth,S.textureHeight,{format:oa,type:_i,depthTexture:new yo(S.textureWidth,S.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const St={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,St),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),L=new la(y.framebufferWidth,y.framebufferHeight,{format:oa,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),$t.setContext(l),$t.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(U){for(let J=0;J<U.removed.length;J++){const St=U.removed[J],At=O.indexOf(St);At>=0&&(O[At]=null,P[At].disconnect(St))}for(let J=0;J<U.added.length;J++){const St=U.added[J];let At=O.indexOf(St);if(At===-1){for(let zt=0;zt<P.length;zt++)if(zt>=O.length){O.push(St),At=zt;break}else if(O[zt]===null){O[zt]=St,At=zt;break}if(At===-1)break}const bt=P[At];bt&&bt.connect(St)}}function Z(U,J){J===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(J.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let J=U.near,St=U.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(St=x.depthFar)),ut.near=W.near=H.near=J,ut.far=W.far=H.far=St,(G!==ut.near||it!==ut.far)&&(l.updateRenderState({depthNear:ut.near,depthFar:ut.far}),G=ut.near,it=ut.far),ut.layers.mask=U.layers.mask|6,H.layers.mask=ut.layers.mask&-5,W.layers.mask=ut.layers.mask&-3;const At=U.parent,bt=ut.cameras;Z(ut,At);for(let zt=0;zt<bt.length;zt++)Z(bt[zt],At);ut.projectionMatrix.copy(H.projectionMatrix),ut.projectionMatrixInverse.copy(H.projectionMatrixInverse),j===null&&U.isPerspectiveCamera&&(j={camera:U,fov:U.fov,zoom:U.zoom}),ct(U,ut,At)};function ct(U,J,St){St===null?U.matrix.copy(J.matrixWorld):(U.matrix.copy(St.matrixWorld),U.matrix.invert(),U.matrix.multiply(J.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(J.projectionMatrix),U.projectionMatrixInverse.copy(J.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Gl*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return ut},this.getFoveation=function(){if(!(S===null&&y===null))return m},this.setFoveation=function(U){m=U,S!==null&&(S.fixedFoveation=U),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=U)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ut)},this.getCameraTexture=function(U){return M[U]};let yt=null;function Gt(U,J){if(v=J.getViewerPose(p||h),T=J,v!==null){const St=v.views;y!==null&&(e.setRenderTargetFramebuffer(L,y.framebuffer),e.setRenderTarget(L));let At=!1;St.length!==ut.cameras.length&&(ut.cameras.length=0,At=!0);for(let Tt=0;Tt<St.length;Tt++){const Ft=St[Tt];let ge=null;if(y!==null)ge=y.getViewport(Ft);else{const Be=g.getViewSubImage(S,Ft);ge=Be.viewport,Tt===0&&(e.setRenderTargetTextures(L,Be.colorTexture,Be.depthStencilTexture),e.setRenderTarget(L))}let ue=tt[Tt];ue===void 0&&(ue=new Ni,ue.layers.enable(Tt),ue.viewport=new cn,tt[Tt]=ue),ue.matrix.fromArray(Ft.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Ft.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(ge.x,ge.y,ge.width,ge.height),Tt===0&&(ut.matrix.copy(ue.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale)),At===!0&&ut.cameras.push(ue)}const bt=l.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){g=s.getBinding();const Tt=g.getDepthInformation(St[0]);Tt&&Tt.isValid&&Tt.texture&&x.init(Tt,l.renderState)}if(bt&&bt.includes("camera-access")&&C){e.state.unbindTexture(),g=s.getBinding();for(let Tt=0;Tt<St.length;Tt++){const Ft=St[Tt].camera;if(Ft){let ge=M[Ft];ge||(ge=new Ex,M[Ft]=ge);const ue=g.getCameraImage(Ft);ge.sourceTexture=ue}}}}for(let St=0;St<P.length;St++){const At=O[St],bt=P[St];At!==null&&bt!==void 0&&bt.update(At,J,p||h)}yt&&yt(U,J),J.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:J}),T=null}const $t=new Cx;$t.setAnimationLoop(Gt),this.setAnimationLoop=function(U){yt=U},this.dispose=function(){}}}const a2=new $e,Bx=new he;Bx.set(-1,0,0,0,1,0,0,0,1);function s2(o,e){function i(x,M){x.matrixAutoUpdate===!0&&x.updateMatrix(),M.value.copy(x.matrix)}function s(x,M){M.color.getRGB(x.fogColor.value,Tx(o)),M.isFog?(x.fogNear.value=M.near,x.fogFar.value=M.far):M.isFogExp2&&(x.fogDensity.value=M.density)}function l(x,M,w,z,L){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?c(x,M):M.isMeshLambertMaterial?(c(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(c(x,M),g(x,M)):M.isMeshPhongMaterial?(c(x,M),v(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(c(x,M),S(x,M),M.isMeshPhysicalMaterial&&y(x,M,L)):M.isMeshMatcapMaterial?(c(x,M),T(x,M)):M.isMeshDepthMaterial?c(x,M):M.isMeshDistanceMaterial?(c(x,M),C(x,M)):M.isMeshNormalMaterial?c(x,M):M.isLineBasicMaterial?(h(x,M),M.isLineDashedMaterial&&d(x,M)):M.isPointsMaterial?m(x,M,w,z):M.isSpriteMaterial?p(x,M):M.isShadowMaterial?(x.color.value.copy(M.color),x.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function c(x,M){x.opacity.value=M.opacity,M.color&&x.diffuse.value.copy(M.color),M.emissive&&x.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.bumpMap&&(x.bumpMap.value=M.bumpMap,i(M.bumpMap,x.bumpMapTransform),x.bumpScale.value=M.bumpScale,M.side===Jn&&(x.bumpScale.value*=-1)),M.normalMap&&(x.normalMap.value=M.normalMap,i(M.normalMap,x.normalMapTransform),x.normalScale.value.copy(M.normalScale),M.side===Jn&&x.normalScale.value.negate()),M.displacementMap&&(x.displacementMap.value=M.displacementMap,i(M.displacementMap,x.displacementMapTransform),x.displacementScale.value=M.displacementScale,x.displacementBias.value=M.displacementBias),M.emissiveMap&&(x.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,x.emissiveMapTransform)),M.specularMap&&(x.specularMap.value=M.specularMap,i(M.specularMap,x.specularMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest);const w=e.get(M),z=w.envMap,L=w.envMapRotation;z&&(x.envMap.value=z,x.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(L)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Bx),x.reflectivity.value=M.reflectivity,x.ior.value=M.ior,x.refractionRatio.value=M.refractionRatio),M.lightMap&&(x.lightMap.value=M.lightMap,x.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,x.lightMapTransform)),M.aoMap&&(x.aoMap.value=M.aoMap,x.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,x.aoMapTransform))}function h(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform))}function d(x,M){x.dashSize.value=M.dashSize,x.totalSize.value=M.dashSize+M.gapSize,x.scale.value=M.scale}function m(x,M,w,z){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.size.value=M.size*w,x.scale.value=z*.5,M.map&&(x.map.value=M.map,i(M.map,x.uvTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function p(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.rotation.value=M.rotation,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function v(x,M){x.specular.value.copy(M.specular),x.shininess.value=Math.max(M.shininess,1e-4)}function g(x,M){M.gradientMap&&(x.gradientMap.value=M.gradientMap)}function S(x,M){x.metalness.value=M.metalness,M.metalnessMap&&(x.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,x.metalnessMapTransform)),x.roughness.value=M.roughness,M.roughnessMap&&(x.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,x.roughnessMapTransform)),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)}function y(x,M,w){x.ior.value=M.ior,M.diffuseRoughness>0&&(x.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),M.sheen>0&&(x.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),x.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(x.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,x.sheenColorMapTransform)),M.sheenRoughnessMap&&(x.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,x.sheenRoughnessMapTransform))),M.clearcoat>0&&(x.clearcoat.value=M.clearcoat,x.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(x.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,x.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(x.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===Jn&&x.clearcoatNormalScale.value.negate())),M.dispersion>0&&(x.dispersion.value=M.dispersion),M.retroreflectivity>0&&(x.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(x.iridescence.value=M.iridescence,x.iridescenceIOR.value=M.iridescenceIOR,x.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(x.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,x.iridescenceMapTransform)),M.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),M.transmission>0&&(x.transmission.value=M.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),M.transmissionMap&&(x.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,x.transmissionMapTransform)),x.thickness.value=M.thickness,M.thicknessMap&&(x.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=M.attenuationDistance,x.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(x.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(x.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=M.specularIntensity,x.specularColor.value.copy(M.specularColor),M.specularColorMap&&(x.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,x.specularColorMapTransform)),M.specularIntensityMap&&(x.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,x.specularIntensityMapTransform))}function T(x,M){M.matcap&&(x.matcap.value=M.matcap)}function C(x,M){const w=e.get(M).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function r2(o,e,i,s){let l={},c={};function h(w,z){const L=z.program;s.uniformBlockBinding(w,L,l[w.id])}function d(w,z){let L=l[w.id];L===void 0&&(T(w),L=m(w),l[w.id]=L,w.addEventListener("dispose",x));const P=z.program;s.updateUBOMapping(w,P);const O=e.render.frame;c[w.id]!==O&&(p(w),c[w.id]=O)}function m(w){const z=o.createBuffer(),L=w.__size,P=w.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,L,P),o.bindBuffer(o.UNIFORM_BUFFER,null),z}function p(w){const z=l[w.id],L=w.uniforms,P=w.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let O=0,E=L.length;O<E;O++){const N=L[O];if(Array.isArray(N))for(let j=0,H=N.length;j<H;j++)v(N[j],O,j,P);else v(N,O,0,P)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function v(w,z,L,P){if(S(w,z,L,P)===!0){const O=w.__offset,E=w.value;if(Array.isArray(E)){let N=0;for(let j=0;j<E.length;j++){const H=E[j],W=C(H,!0);g(H,w.__data,N),N+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else g(E,w.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,w.__data)}}function g(w,z,L){typeof w=="number"||typeof w=="boolean"?z[L]=w:w.isMatrix3?(z[L]=w.elements[0],z[L+1]=w.elements[1],z[L+2]=w.elements[2],z[L+3]=0,z[L+4]=w.elements[3],z[L+5]=w.elements[4],z[L+6]=w.elements[5],z[L+7]=0,z[L+8]=w.elements[6],z[L+9]=w.elements[7],z[L+10]=w.elements[8],z[L+11]=0):ArrayBuffer.isView(w)?z.set(w.subarray(0,z.length-L),L):w.toArray(z,L)}function S(w,z,L,P){const O=w.value,E=z+"_"+L;if(Array.isArray(O)){P[E]===void 0&&(P[E]=[]);const N=P[E];let j=!1;for(let H=0;H<O.length;H++)y(O[H],N,H)===!0&&(j=!0);return j}return y(O,P,E)}function y(w,z,L){if(z[L]===void 0)return typeof w=="number"||typeof w=="boolean"?z[L]=w:ArrayBuffer.isView(w)?z[L]=w.slice():z[L]=w.clone(),!0;{const P=z[L];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return z[L]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(P.equals(w)===!1)return P.copy(w),!0}}return!1}function T(w){const z=w.uniforms;let L=0;const P=16;for(let E=0,N=z.length;E<N;E++){const j=Array.isArray(z[E])?z[E]:[z[E]];for(let H=0,W=j.length;H<W;H++){const tt=j[H],ut=Array.isArray(tt.value)?tt.value:[tt.value],G=Array.isArray(z[E])||Array.isArray(tt.value);let it=L;for(let V=0,K=ut.length;V<K;V++){const Z=ut[V],ct=C(Z,G),yt=L%P,Gt=yt%ct.boundary,$t=yt+Gt;L+=Gt,$t!==0&&P-$t<ct.storage&&(L+=P-$t),V===0&&(it=L),L+=ct.storage}const q=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new q((L-it)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=it}}const O=L%P;return O>0&&(L+=P-O),w.__size=L,w.__cache={},this}function C(w,z){const L={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(L.boundary=4,L.storage=4):w.isVector2?(L.boundary=8,L.storage=8):w.isVector3||w.isColor?(L.boundary=16,L.storage=12):w.isVector4?(L.boundary=16,L.storage=16):w.isMatrix3?(L.boundary=16,L.storage=48):w.isMatrix4?(L.boundary=16,L.storage=64):w.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(L.boundary=16,L.storage=w.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",w),z===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function x(w){const z=w.target;z.removeEventListener("dispose",x),o.deleteBuffer(l[z.id]),delete l[z.id],delete c[z.id]}function M(){for(const w in l)o.deleteBuffer(l[w]);l={},c={}}return{bind:h,update:d,dispose:M}}const o2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let sa=null;function l2(){return sa===null&&(sa=new Sx(o2,16,16,nr,ca),sa.name="DFG_LUT",sa.minFilter=ai,sa.magFilter=ai,sa.wrapS=Ua,sa.wrapT=Ua,sa.generateMipmaps=!1,sa.needsUpdate=!0),sa}class u2{constructor(e={}){const{canvas:i=p1(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:S=!1,outputBufferType:y=_i}=e;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=h;const C=y,x=new Set([rm,sm,am]),M=new Set([_i,ua,Fl,Mo,em,nm]),w=new Uint32Array(4),z=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let P=null,O=null;const E=[],N=[];let j=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=La,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let W=!1,tt=null,ut=null,G=null,it=null;this._outputColorSpace=gi;let q=0,V=0,K=null,Z=-1,ct=null;const yt=new cn,Gt=new cn;let $t=null;const U=new Se(0);let J=0,St=i.width,At=i.height,bt=1,zt=null,ee=null;const Tt=new cn(0,0,St,At),Ft=new cn(0,0,St,At);let ge=!1;const ue=new Vl,Be=new fm;let Ne=!1,Te=!1;const ie=new $e,Qe=new ot,ke=new cn,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fn=!1;function mn(){return K===null?bt:1}let I=s;function Qt(R,k){return i.getContext(R,k)}let oe,Ee,It,Ie,te,ht,D,b,Y,gt,ft,Rt,wt,pt,_t,Dt,F,vt,mt,Ut,Nt,Pt,jt;try{const R={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Jp}`),i.addEventListener("webglcontextlost",qt,!1),i.addEventListener("webglcontextrestored",de,!1),i.addEventListener("webglcontextcreationerror",kt,!1),I===null){const k="webgl2";if(I=Qt(k,R),I===null)throw Qt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(R){throw i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",de,!1),i.removeEventListener("webglcontextcreationerror",kt,!1),ze("WebGLRenderer: "+R.message),R}function ae(){oe=new hR(I),oe.init(),Nt=new $3(I,oe),Ee=new eR(I,oe,e,Nt),It=new J3(I,oe),Ee.reversedDepthBuffer&&S&&It.buffers.depth.setReversed(!0),ut=I.createFramebuffer(),G=I.createFramebuffer(),it=I.createFramebuffer(),Ie=new mR(I),te=new z3,ht=new j3(I,oe,It,te,Ee,Nt,Ie),D=new fR(H),b=new _T(I),Pt=new $A(I,b),Y=new dR(I,b,Ie,Pt),gt=new _R(I,Y,b,Pt,Ie),vt=new gR(I,Ee,ht),_t=new nR(te),ft=new I3(H,D,oe,Ee,Pt,_t),Rt=new s2(H,te),wt=new F3,pt=new W3(oe),F=new jA(H,D,It,gt,T,m),Dt=new Q3(H,gt,Ee),jt=new r2(I,Ie,Ee,It),mt=new tR(I,oe,Ie),Ut=new pR(I,oe,Ie),Ie.programs=ft.programs,H.capabilities=Ee,H.extensions=oe,H.properties=te,H.renderLists=wt,H.shadowMap=Dt,H.state=It,H.info=Ie}C!==_i&&(j=new SR(C,i.width,i.height,d,l,c));const Ct=new i2(H,I);this.xr=Ct,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=oe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=oe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(R){R!==void 0&&(bt=R,this.setSize(St,At,!1))},this.getSize=function(R){return R.set(St,At)},this.setSize=function(R,k,dt=!0){if(Ct.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}St=R,At=k,i.width=Math.floor(R*bt),i.height=Math.floor(k*bt),dt===!0&&(i.style.width=R+"px",i.style.height=k+"px"),j!==null&&j.setSize(i.width,i.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(St*bt,At*bt).floor()},this.setDrawingBufferSize=function(R,k,dt){St=R,At=k,bt=dt,i.width=Math.floor(R*dt),i.height=Math.floor(k*dt),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(C===_i){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(yt)},this.getViewport=function(R){return R.copy(Tt)},this.setViewport=function(R,k,dt,at){R.isVector4?Tt.set(R.x,R.y,R.z,R.w):Tt.set(R,k,dt,at),It.viewport(yt.copy(Tt).multiplyScalar(mn()).round())},this.getScissor=function(R){return R.copy(Ft)},this.setScissor=function(R,k,dt,at){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,k,dt,at),It.scissor(Gt.copy(Ft).multiplyScalar(mn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){It.setScissorTest(ge=R)},this.setOpaqueSort=function(R){zt=R},this.setTransparentSort=function(R){ee=R},this.getClearColor=function(R){return R.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,dt=!0){let at=0;if(R){let st=!1;if(K!==null){const Lt=K.texture.format;st=x.has(Lt)}if(st){const Lt=K.texture.type,Wt=M.has(Lt),Ot=F.getClearColor(),Ht=F.getClearAlpha(),Zt=Ot.r,se=Ot.g,pe=Ot.b;Wt?(w[0]=Zt,w[1]=se,w[2]=pe,w[3]=Ht,I.clearBufferuiv(I.COLOR,0,w)):(z[0]=Zt,z[1]=se,z[2]=pe,z[3]=Ht,I.clearBufferiv(I.COLOR,0,z))}else at|=I.COLOR_BUFFER_BIT}k&&(at|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(at|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&I.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),tt=R},this.dispose=function(){i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",de,!1),i.removeEventListener("webglcontextcreationerror",kt,!1),F.dispose(),wt.dispose(),pt.dispose(),ht.dispose(),te.dispose(),D.dispose(),gt.dispose(),Y.dispose(),Pt.dispose(),jt.dispose(),ft.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Ba),Ct.removeEventListener("sessionend",Ro),fa.stop()};function qt(R){R.preventDefault(),Iv("WebGLRenderer: Context Lost."),W=!0}function de(){Iv("WebGLRenderer: Context Restored."),W=!1;const R=Ie.autoReset,k=Dt.enabled,dt=Dt.autoUpdate,at=Dt.needsUpdate,st=Dt.type;ae(),Ie.autoReset=R,Dt.enabled=k,Dt.autoUpdate=dt,Dt.needsUpdate=at,Dt.type=st}function kt(R){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Fe(R){const k=R.target;k.removeEventListener("dispose",Fe),rn(k)}function rn(R){si(R),te.remove(R)}function si(R){const k=te.get(R).programs;k!==void 0&&(k.forEach(function(dt){ft.releaseProgram(dt)}),R.isShaderMaterial&&ft.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,dt,at,st,Lt){k===null&&(k=nn);const Wt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Ot=Zl(R,k,dt,at,st);It.setMaterial(at,Wt);let Ht=dt.index,Zt=1;if(at.wireframe===!0){if(Ht=Y.getWireframeAttribute(dt),Ht===void 0)return;Zt=2}const se=dt.drawRange,pe=dt.attributes.position;let Bt=se.start*Zt,Me=(se.start+se.count)*Zt;Lt!==null&&(Bt=Math.max(Bt,Lt.start*Zt),Me=Math.min(Me,(Lt.start+Lt.count)*Zt)),Ht!==null?(Bt=Math.max(Bt,0),Me=Math.min(Me,Ht.count)):pe!=null&&(Bt=Math.max(Bt,0),Me=Math.min(Me,pe.count));const on=Me-Bt;if(on<0||on===1/0)return;Pt.setup(st,at,Ot,dt,Ht);let We,Ue=mt;if(Ht!==null&&(We=b.get(Ht),Ue=Ut,Ue.setIndex(We)),st.isMesh)at.wireframe===!0?(It.setLineWidth(at.wireframeLinewidth*mn()),Ue.setMode(I.LINES)):Ue.setMode(I.TRIANGLES);else if(st.isLine){let ln=at.linewidth;ln===void 0&&(ln=1),It.setLineWidth(ln*mn()),st.isLineSegments?Ue.setMode(I.LINES):st.isLineLoop?Ue.setMode(I.LINE_LOOP):Ue.setMode(I.LINE_STRIP)}else st.isPoints?Ue.setMode(I.POINTS):st.isSprite&&Ue.setMode(I.TRIANGLES);if(st.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Ue.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const ln=st._multiDrawStarts,Kt=st._multiDrawCounts,An=st._multiDrawCount,Oe=Ht?b.get(Ht).bytesPerElement:1,ha=te.get(at).currentProgram.getUniforms();for(let le=0;le<An;le++)ha.setValue(I,"_gl_DrawID",le),Ue.render(ln[le]/Oe,Kt[le])}else if(st.isInstancedMesh)Ue.renderInstances(Bt,on,st.count);else if(dt.isInstancedBufferGeometry){const ln=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Kt=Math.min(dt.instanceCount,ln);Ue.renderInstances(Bt,on,Kt)}else Ue.render(Bt,on)};function As(R,k,dt,at){tt!==null&&R.isNodeMaterial&&tt.setObject(at,R),Ne===!0&&_t.setState(R,dt,!1),R.transparent===!0&&R.side===Na&&R.forceSinglePass===!1?(R.side=Jn,R.needsUpdate=!0,Ha(R,k,at),R.side=er,R.needsUpdate=!0,Ha(R,k,at),R.side=Na):Ha(R,k,at)}this.compile=function(R,k,dt=null){dt===null&&(dt=R),tt!==null&&tt.renderStart(R,k,dt),O=pt.get(dt),O.init(k),N.push(O),dt.traverseVisible(function(st){st.isLight&&st.layers.test(k.layers)&&(O.pushLight(st),st.castShadow&&O.pushShadow(st))}),R!==dt&&R.traverseVisible(function(st){st.isLight&&st.layers.test(k.layers)&&(O.pushLight(st),st.castShadow&&O.pushShadow(st))}),O.setupLights(),tt!==null&&tt.updateLights(O.state.lightsArray),Te=this.localClippingEnabled,Ne=_t.init(this.clippingPlanes,Te),Ne===!0&&_t.setGlobalState(this.clippingPlanes,k),tt!==null&&Dt.render(O.state.shadowsArray,dt,k);const at=new Set;return R.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Lt=st.material;if(Lt)if(Array.isArray(Lt))for(let Wt=0;Wt<Lt.length;Wt++){const Ot=Lt[Wt];As(Ot,dt,k,st),at.add(Ot)}else As(Lt,dt,k,st),at.add(Lt)}),O=N.pop(),tt!==null&&tt.renderEnd(),at},this.compileAsync=function(R,k,dt=null){const at=this.compile(R,k,dt);return new Promise(st=>{function Lt(){if(at.forEach(function(Wt){const Ht=te.get(Wt).currentProgram;(Ht===void 0||Ht.isReady())&&at.delete(Wt)}),at.size===0){st(R);return}setTimeout(Lt,10)}oe.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Ui=null;function lr(R){Ui&&Ui(R)}function Ba(){fa.stop()}function Ro(){fa.start()}const fa=new Cx;fa.setAnimationLoop(lr),typeof self<"u"&&fa.setContext(self),this.setAnimationLoop=function(R){Ui=R,Ct.setAnimationLoop(R),R===null?fa.stop():fa.start()},Ct.addEventListener("sessionstart",Ba),Ct.addEventListener("sessionend",Ro),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;tt!==null&&tt.renderStart(R,k);const dt=Ct.enabled===!0&&Ct.isPresenting===!0,at=j!==null&&(K===null||dt)&&j.begin(H,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(k),k=Ct.getCamera()),R.isScene===!0&&R.onBeforeRender(H,R,k,K),O=pt.get(R,N.length),O.init(k),O.state.textureUnits=ht.getTextureUnits(),N.push(O),ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Be.setFromArrayCamera(k):ue.setFromProjectionMatrix(ie,qi,k.reversedDepth),Te=this.localClippingEnabled,Ne=_t.init(this.clippingPlanes,Te),P=wt.get(R,E.length),P.init(),E.push(P),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){const Wt=H.xr.getDepthSensingMesh();Wt!==null&&ur(Wt,k,-1/0,H.sortObjects)}ur(R,k,0,H.sortObjects),P.finish(),tt!==null&&tt.updateLights(O.state.lightsArray),H.sortObjects===!0&&P.sort(zt,ee),fn=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,fn&&F.addToRenderList(P,R),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&_t.beginShadows();const st=O.state.shadowsArray;if(Dt.render(st,R,k),Ne===!0&&_t.endShadows(),(at&&j.hasRenderPass())===!1){const Wt=P.opaque,Ot=P.transmissive;if(O.setupLights(),k.isArrayCamera){const Ht=k.cameras;if(Ot.length>0)for(let Zt=0,se=Ht.length;Zt<se;Zt++){const pe=Ht[Zt];Fa(Wt,Ot,R,pe)}fn&&F.render(R);for(let Zt=0,se=Ht.length;Zt<se;Zt++){const pe=Ht[Zt];cr(P,R,pe,pe.viewport)}}else Ot.length>0&&Fa(Wt,Ot,R,k),fn&&F.render(R),cr(P,R,k)}K!==null&&V===0&&(ht.updateMultisampleRenderTarget(K),ht.updateRenderTargetMipmap(K)),at&&j.end(H),R.isScene===!0&&R.onAfterRender(H,R,k),Pt.resetDefaultState(),Z=-1,ct=null,N.pop(),N.length>0?(O=N[N.length-1],ht.setTextureUnits(O.state.textureUnits),Ne===!0&&_t.setGlobalState(H.clippingPlanes,O.state.camera)):O=null,E.pop(),E.length>0?P=E[E.length-1]:P=null,tt!==null&&tt.renderEnd()};function ur(R,k,dt,at){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)dt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)O.pushLight(R),R.castShadow&&O.pushShadow(R);else if(R.isSprite){const Wt=k.isArrayCamera?Be:ue;if(!R.frustumCulled||R.intersectsFrustum(Wt)){at&&ke.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ie);const Ot=gt.update(R),Ht=R.material;Ht.visible&&P.push(R,Ot,Ht,dt,ke.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){const Wt=k.isArrayCamera?Be:ue;if(!R.frustumCulled||R.intersectsFrustum(Wt)){const Ot=gt.update(R),Ht=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ke.copy(R.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),ke.copy(Ot.boundingSphere.center)),ke.applyMatrix4(R.matrixWorld).applyMatrix4(ie)),Array.isArray(Ht)){const Zt=Ot.groups;for(let se=0,pe=Zt.length;se<pe;se++){const Bt=Zt[se],Me=Ht[Bt.materialIndex];Me&&Me.visible&&P.push(R,Ot,Me,dt,ke.z,Bt,k)}}else Ht.visible&&P.push(R,Ot,Ht,dt,ke.z,null,k)}}}const Lt=R.children;for(let Wt=0,Ot=Lt.length;Wt<Ot;Wt++)ur(Lt[Wt],k,dt,at)}function cr(R,k,dt,at){const{opaque:st,transmissive:Lt,transparent:Wt}=R;O.setupLightsView(dt),Ne===!0&&_t.setGlobalState(H.clippingPlanes,dt),at&&It.viewport(yt.copy(at)),st.length>0&&fr(st,k,dt),Lt.length>0&&fr(Lt,k,dt),Wt.length>0&&fr(Wt,k,dt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Fa(R,k,dt,at){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[at.id]===void 0){const Bt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[at.id]=new la(1,1,{generateMipmaps:!0,type:Bt?ca:_i,minFilter:ys,samples:Math.max(4,Ee.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}const Lt=O.state.transmissionRenderTarget[at.id],Wt=at.viewport||yt;Lt.setSize(Wt.z*H.transmissionResolutionScale,Wt.w*H.transmissionResolutionScale);const Ot=H.getRenderTarget(),Ht=H.getActiveCubeFace(),Zt=H.getActiveMipmapLevel();H.setRenderTarget(Lt),H.getClearColor(U),J=H.getClearAlpha(),J<1&&H.setClearColor(16777215,.5),H.clear(),fn&&F.render(dt);const se=H.toneMapping;H.toneMapping=La;const pe=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),O.setupLightsView(at),Ne===!0&&_t.setGlobalState(H.clippingPlanes,at),fr(R,dt,at),ht.updateMultisampleRenderTarget(Lt),ht.updateRenderTargetMipmap(Lt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Me=0,on=k.length;Me<on;Me++){const We=k[Me],{object:Ue,geometry:ln,material:Kt,group:An}=We;if(Kt.side===Na&&Ue.layers.test(at.layers)){const Oe=Kt.side;Kt.side=Jn,Kt.needsUpdate=!0,Co(Ue,dt,at,ln,Kt,An),Kt.side=Oe,Kt.needsUpdate=!0,Bt=!0}}Bt===!0&&(ht.updateMultisampleRenderTarget(Lt),ht.updateRenderTargetMipmap(Lt))}H.setRenderTarget(Ot,Ht,Zt),H.setClearColor(U,J),pe!==void 0&&(at.viewport=pe),H.toneMapping=se}function fr(R,k,dt){const at=k.isScene===!0?k.overrideMaterial:null;for(let st=0,Lt=R.length;st<Lt;st++){const Wt=R[st],{object:Ot,geometry:Ht,group:Zt}=Wt;let se=Wt.material;se.allowOverride===!0&&at!==null&&(se=at),Ot.layers.test(dt.layers)&&Co(Ot,k,dt,Ht,se,Zt)}}function Co(R,k,dt,at,st,Lt){tt!==null&&st.isNodeMaterial&&tt.setObject(R,st),R.onBeforeRender(H,k,dt,at,st,Lt),R.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),st.onBeforeRender(H,k,dt,at,R,Lt),st.transparent===!0&&st.side===Na&&st.forceSinglePass===!1?(st.side=Jn,st.needsUpdate=!0,H.renderBufferDirect(dt,k,at,st,R,Lt),st.side=er,st.needsUpdate=!0,H.renderBufferDirect(dt,k,at,st,R,Lt),st.side=Na):H.renderBufferDirect(dt,k,at,st,R,Lt),R.onAfterRender(H,k,dt,at,st,Lt)}function wo(R){let k=0;for(const dt of R)dt.texture!==null&&k++;return k}function Ha(R,k,dt){k.isScene!==!0&&(k=nn);const at=te.get(R),st=O.state.lights,Lt=O.state.shadowsArray,Wt=st.state.version,Ot=ft.getParameters(R,st.state,Lt,k,dt,O.state.lightProbeGridArray),Ht=ft.getProgramCacheKey(Ot);let Zt=at.programs;at.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,at.fog=k.fog;const se=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;at.envMap=D.get(R.envMap||at.environment,se),at.envMapRotation=at.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Zt===void 0&&(R.addEventListener("dispose",Fe),Zt=new Map,at.programs=Zt,at.programVariants=new Map);let pe=Zt.get(Ht);if(pe!==void 0){if(at.currentProgram===pe&&at.lightsStateVersion===Wt)return No(R,Ot),pe}else Ot.uniforms=ft.getUniforms(R),tt!==null&&R.isNodeMaterial&&tt.build(R,dt,Ot),R.onBeforeCompile(Ot,H),pe=ft.acquireProgram(Ot,Ht),Zt.set(Ht,pe),at.uniforms=Ot.uniforms;const Bt=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=_t.uniform),No(R,Ot),at.needsLights=yn(R),at.lightsStateVersion=Wt,at.needsLights&&(Bt.ambientLightColor.value=st.state.ambient,Bt.lightProbe.value=st.state.probe,Bt.sunLights.value=st.state.sun,Bt.sunLightShadows.value=st.state.sunShadow,Bt.directionalLights.value=st.state.directional,Bt.directionalLightShadows.value=st.state.directionalShadow,Bt.spotLights.value=st.state.spot,Bt.spotLightShadows.value=st.state.spotShadow,Bt.rectAreaLights.value=st.state.rectArea,Bt.ltc_1.value=st.state.rectAreaLTC1,Bt.ltc_2.value=st.state.rectAreaLTC2,Bt.pointLights.value=st.state.point,Bt.pointLightShadows.value=st.state.pointShadow,Bt.hemisphereLights.value=st.state.hemi,Bt.sunShadowMatrix.value=st.state.sunShadowMatrix,Bt.sunShadowCascade.value=st.state.sunShadowCascade,Bt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Bt.spotLightMatrix.value=st.state.spotLightMatrix,Bt.spotLightMap.value=st.state.spotLightMap,Bt.pointShadowMatrix.value=st.state.pointShadowMatrix),at.numLightProbeGrids=wo(O.state.lightProbeGridArray),at.currentProgram=pe,at.uniformsList=null,pe}function Do(R,k,dt,at,st){const Lt=te.get(R),Wt=Lt.currentProgram.id+","+at+","+st;let Ot=Lt.programVariants.get(Wt);return Ot===void 0?(Ot=Ha(R,k,dt),Lt.programVariants.set(Wt,Ot)):(Lt.currentProgram=Ot,Lt.uniformsList=null,Lt.outputColorSpace=at,Lt.toneMapping=st),Ot}function hr(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=Vc.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function No(R,k){const dt=te.get(R);dt.outputColorSpace=k.outputColorSpace,dt.batching=k.batching,dt.batchingColor=k.batchingColor,dt.instancing=k.instancing,dt.instancingColor=k.instancingColor,dt.instancingMorph=k.instancingMorph,dt.skinning=k.skinning,dt.morphTargets=k.morphTargets,dt.morphNormals=k.morphNormals,dt.morphColors=k.morphColors,dt.morphTargetsCount=k.morphTargetsCount,dt.numClippingPlanes=k.numClippingPlanes,dt.numIntersection=k.numClipIntersection,dt.vertexAlphas=k.vertexAlphas,dt.vertexTangents=k.vertexTangents,dt.toneMapping=k.toneMapping}function Zl(R,k,dt,at,st){k.isScene!==!0&&(k=nn),ht.resetTextureUnits();const Lt=k.fog,Wt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?k.environment:null,Ot=K===null?H.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Le.workingColorSpace,Ht=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Zt=D.get(at.envMap||Wt,Ht),se=at.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,pe=!!dt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Bt=!!dt.morphAttributes.position,Me=!!dt.morphAttributes.normal,on=!!dt.morphAttributes.color;let We=La;at.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(We=H.toneMapping);const Ue=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,ln=Ue!==void 0?Ue.length:0,Kt=te.get(at),An=O.state.lights;if(Ne===!0&&(Te===!0||R!==ct)){const an=R===ct&&at.id===Z;_t.setState(at,R,an)}let Oe=!1,ha=!1;at.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==An.state.version||st.isBatchedMesh&&Kt.batching===!1||!st.isBatchedMesh&&Kt.batching===!0||st.isBatchedMesh&&Kt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Kt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Kt.instancing===!1||!st.isInstancedMesh&&Kt.instancing===!0||st.isSkinnedMesh&&Kt.skinning===!1||!st.isSkinnedMesh&&Kt.skinning===!0||st.isInstancedMesh&&Kt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Kt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Kt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Kt.instancingMorph===!1&&st.morphTexture!==null||Kt.envMap!==Zt||at.fog===!0&&Kt.fog!==Lt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==_t.numPlanes||Kt.numIntersection!==_t.numIntersection)||Kt.vertexAlphas!==se||Kt.vertexTangents!==pe||Kt.morphTargets!==Bt||Kt.morphNormals!==Me||Kt.morphColors!==on||Kt.morphTargetsCount!==ln||Kt.numLightProbeGrids!==wo(O.state.lightProbeGridArray)?Oe=!0:(Kt.outputColorSpace!==Ot||Kt.toneMapping!==We)&&(ha=!0):(Oe=!0,Kt.__version=at.version);let le=Kt.currentProgram;(Oe===!0||ha===!0)&&(le=ha===!0?Do(at,k,st,Ot,We):Ha(at,k,st),tt&&at.isNodeMaterial&&tt.onUpdateProgram(at,le,Kt));let Rs=!1,ri=!1,vi=!1;const me=le.getUniforms(),He=Kt.uniforms;if(It.useProgram(le.program)&&(Rs=!0,ri=!0,vi=!0),at.id!==Z&&(Z=at.id,ri=!0),Rs||ct!==R){It.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),me.setValue(I,"projectionMatrix",R.projectionMatrix),me.setValue(I,"viewMatrix",R.matrixWorldInverse);const hn=me.map.cameraPosition;hn!==void 0&&hn.setValue(I,Qe.setFromMatrixPosition(R.matrixWorld)),Ee.logarithmicDepthBuffer&&me.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&me.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),ct!==R&&(ct=R,ri=!0,vi=!0)}if(Kt.needsLights&&(An.state.sunShadowMap.length>0&&me.setValue(I,"sunShadowMap",An.state.sunShadowMap,ht),An.state.directionalShadowMap.length>0&&me.setValue(I,"directionalShadowMap",An.state.directionalShadowMap,ht),An.state.spotShadowMap.length>0&&me.setValue(I,"spotShadowMap",An.state.spotShadowMap,ht),An.state.pointShadowMap.length>0&&me.setValue(I,"pointShadowMap",An.state.pointShadowMap,ht)),st.isSkinnedMesh){me.setOptional(I,st,"bindMatrix"),me.setOptional(I,st,"bindMatrixInverse");const an=st.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),me.setValue(I,"boneTexture",an.boneTexture,ht))}st.isBatchedMesh&&(me.setOptional(I,st,"batchingTexture"),me.setValue(I,"batchingTexture",st._matricesTexture,ht),me.setOptional(I,st,"batchingIdTexture"),me.setValue(I,"batchingIdTexture",st._indirectTexture,ht),me.setOptional(I,st,"batchingColorTexture"),st._colorsTexture!==null&&me.setValue(I,"batchingColorTexture",st._colorsTexture,ht));const jn=dt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&vt.update(st,dt,le),(ri||Kt.receiveShadow!==st.receiveShadow)&&(Kt.receiveShadow=st.receiveShadow,me.setValue(I,"receiveShadow",st.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&k.environment!==null&&(He.envMapIntensity.value=k.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=l2()),ri){if(me.setValue(I,"toneMappingExposure",H.toneMappingExposure),Kt.needsLights&&Li(He,vi),Lt&&at.fog===!0&&Rt.refreshFogUniforms(He,Lt),Rt.refreshMaterialUniforms(He,at,bt,At,O.state.transmissionRenderTarget[R.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){const an=L;let hn=0;for(const Si of O.state.lightProbeGridArray)Si.texture!==null&&(an.textures[hn]=Si.texture,an.min[hn]=Si.boundingBox.min,an.max[hn]=Si.boundingBox.max,an.resolution[hn]=Si.resolution,hn++);for(const Si in an)an[Si].length=hn;He.probesSH.value=an.textures,He.probesMin.value=an.min,He.probesMax.value=an.max,He.probesResolution.value=an.resolution}Vc.upload(I,hr(Kt),He,ht)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Vc.upload(I,hr(Kt),He,ht),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&me.setValue(I,"center",st.center),me.setValue(I,"modelViewMatrix",st.modelViewMatrix),me.setValue(I,"normalMatrix",st.normalMatrix),me.setValue(I,"modelMatrix",st.matrixWorld),at.uniformsGroups!==void 0){const an=at.uniformsGroups;for(let hn=0,Si=an.length;hn<Si;hn++){const Kl=an[hn];jt.update(Kl,le),jt.bind(Kl,le)}}return le}function Li(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function yn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,k,dt){const at=te.get(R);at.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),te.get(R.texture).__webglTexture=k,te.get(R.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:dt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const dt=te.get(R);dt.__webglFramebuffer=k,dt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,dt=0){K=R,q=k,V=dt;let at=null,st=!1,Lt=!1;if(R){const Ot=te.get(R);if(Ot.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(I.FRAMEBUFFER,Ot.__webglFramebuffer),yt.copy(R.viewport),Gt.copy(R.scissor),$t=R.scissorTest,It.viewport(yt),It.scissor(Gt),It.setScissorTest($t),Z=-1;return}else if(Ot.__webglFramebuffer===void 0)ht.setupRenderTarget(R);else if(Ot.__hasExternalTextures)ht.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const se=R.depthTexture;if(Ot.__boundDepthTexture!==se){if(se!==null&&te.has(se)&&(R.width!==se.image.width||R.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(R)}}const Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Lt=!0);const Zt=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[k])?at=Zt[k][dt]:at=Zt[k],st=!0):R.samples>0&&ht.useMultisampledRTT(R)===!1?at=te.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?at=Zt[dt]:at=Zt,yt.copy(R.viewport),Gt.copy(R.scissor),$t=R.scissorTest}else yt.copy(Tt).multiplyScalar(bt).floor(),Gt.copy(Ft).multiplyScalar(bt).floor(),$t=ge;if(dt!==0&&(at=ut),It.bindFramebuffer(I.FRAMEBUFFER,at)&&It.drawBuffers(R,at),It.viewport(yt),It.scissor(Gt),It.setScissorTest($t),st){const Ot=te.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ot.__webglTexture,dt)}else if(Lt){const Ot=k;for(let Ht=0;Ht<R.textures.length;Ht++){const Zt=te.get(R.textures[Ht]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ht,Zt.__webglTexture,dt,Ot)}}else if(R!==null&&dt!==0){const Ot=te.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ot.__webglTexture,dt)}Z=-1};function Ln(R){const k=te.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=Ee.textureFormatReadable(R.format),k.__typeReadable=Ee.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,dt,at,st,Lt,Wt,Ot=0){if(!(R&&R.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ht=Ht[Wt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){It.bindFramebuffer(I.FRAMEBUFFER,Ht);try{const Zt=R.textures[Ot],se=Zt.format,pe=Zt.type;R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ot);const Bt=Ln(Zt);if(Bt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-at&&dt>=0&&dt<=R.height-st&&I.readPixels(k,dt,at,st,Nt.convert(se),Nt.convert(pe),Lt)}finally{const Zt=K!==null?te.get(K).__webglFramebuffer:null;It.bindFramebuffer(I.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(R,k,dt,at,st,Lt,Wt,Ot=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ht=Ht[Wt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(k>=0&&k<=R.width-at&&dt>=0&&dt<=R.height-st){It.bindFramebuffer(I.FRAMEBUFFER,Ht);const Zt=R.textures[Ot],se=Zt.format,pe=Zt.type;R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ot);const Bt=Ln(Zt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Me),I.bufferData(I.PIXEL_PACK_BUFFER,Lt.byteLength,I.STREAM_READ),I.readPixels(k,dt,at,st,Nt.convert(se),Nt.convert(pe),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);const on=K!==null?te.get(K).__webglFramebuffer:null;It.bindFramebuffer(I.FRAMEBUFFER,on);const We=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await m1(I,We,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Me),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Lt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Me),I.deleteSync(We),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,dt=0){const at=Math.pow(2,-dt),st=Math.floor(R.image.width*at),Lt=Math.floor(R.image.height*at),Wt=k!==null?k.x:0,Ot=k!==null?k.y:0;ht.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,dt,0,0,Wt,Ot,st,Lt),It.unbindTexture()},this.copyTextureToTexture=function(R,k,dt=null,at=null,st=0,Lt=0){let Wt,Ot,Ht,Zt,se,pe,Bt,Me,on;const We=R.isCompressedTexture?R.mipmaps[Lt]:R.image;if(dt!==null)Wt=dt.max.x-dt.min.x,Ot=dt.max.y-dt.min.y,Ht=dt.isBox3?dt.max.z-dt.min.z:1,Zt=dt.min.x,se=dt.min.y,pe=dt.isBox3?dt.min.z:0;else{const me=Math.pow(2,-st);Wt=Math.floor(We.width*me),Ot=Math.floor(We.height*me),R.isDataArrayTexture?Ht=We.depth:R.isData3DTexture?Ht=Math.floor(We.depth*me):Ht=1,Zt=0,se=0,pe=0}at!==null?(Bt=at.x,Me=at.y,on=at.z):(Bt=0,Me=0,on=0);const Ue=Nt.convert(k.format),ln=Nt.convert(k.type);let Kt;k.isData3DTexture?(ht.setTexture3D(k,0),Kt=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ht.setTexture2DArray(k,0),Kt=I.TEXTURE_2D_ARRAY):(ht.setTexture2D(k,0),Kt=I.TEXTURE_2D),It.activeTexture(I.TEXTURE0),It.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),It.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),It.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const An=It.getParameter(I.UNPACK_ROW_LENGTH),Oe=It.getParameter(I.UNPACK_IMAGE_HEIGHT),ha=It.getParameter(I.UNPACK_SKIP_PIXELS),le=It.getParameter(I.UNPACK_SKIP_ROWS),Rs=It.getParameter(I.UNPACK_SKIP_IMAGES);It.pixelStorei(I.UNPACK_ROW_LENGTH,We.width),It.pixelStorei(I.UNPACK_IMAGE_HEIGHT,We.height),It.pixelStorei(I.UNPACK_SKIP_PIXELS,Zt),It.pixelStorei(I.UNPACK_SKIP_ROWS,se),It.pixelStorei(I.UNPACK_SKIP_IMAGES,pe);const ri=R.isDataArrayTexture||R.isData3DTexture,vi=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const me=te.get(R),He=te.get(k),jn=te.get(me.__renderTarget),an=te.get(He.__renderTarget);It.bindFramebuffer(I.READ_FRAMEBUFFER,jn.__webglFramebuffer),It.bindFramebuffer(I.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let hn=0;hn<Ht;hn++)ri&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,te.get(R).__webglTexture,st,pe+hn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,te.get(k).__webglTexture,Lt,on+hn)),I.blitFramebuffer(Zt,se,Zt+Wt,se+Ot,Bt,Me,Bt+Wt,Me+Ot,I.DEPTH_BUFFER_BIT,I.NEAREST);It.bindFramebuffer(I.READ_FRAMEBUFFER,null),It.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(st!==0||R.isRenderTargetTexture||te.has(R)){const me=te.get(R),He=te.get(k);It.bindFramebuffer(I.READ_FRAMEBUFFER,G),It.bindFramebuffer(I.DRAW_FRAMEBUFFER,it);for(let jn=0;jn<Ht;jn++)ri?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,me.__webglTexture,st,pe+jn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,me.__webglTexture,st),vi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.__webglTexture,Lt,on+jn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,He.__webglTexture,Lt),st!==0?I.blitFramebuffer(Zt,se,Zt+Wt,se+Ot,Bt,Me,Bt+Wt,Me+Ot,I.COLOR_BUFFER_BIT,I.NEAREST):vi?I.copyTexSubImage3D(Kt,Lt,Bt,Me,on+jn,Zt,se,Wt,Ot):I.copyTexSubImage2D(Kt,Lt,Bt,Me,Zt,se,Wt,Ot);It.bindFramebuffer(I.READ_FRAMEBUFFER,null),It.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else vi?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Kt,Lt,Bt,Me,on,Wt,Ot,Ht,Ue,ln,We.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Kt,Lt,Bt,Me,on,Wt,Ot,Ht,Ue,We.data):I.texSubImage3D(Kt,Lt,Bt,Me,on,Wt,Ot,Ht,Ue,ln,We):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Lt,Bt,Me,Wt,Ot,Ue,ln,We.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Lt,Bt,Me,We.width,We.height,Ue,We.data):I.texSubImage2D(I.TEXTURE_2D,Lt,Bt,Me,Wt,Ot,Ue,ln,We);It.pixelStorei(I.UNPACK_ROW_LENGTH,An),It.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Oe),It.pixelStorei(I.UNPACK_SKIP_PIXELS,ha),It.pixelStorei(I.UNPACK_SKIP_ROWS,le),It.pixelStorei(I.UNPACK_SKIP_IMAGES,Rs),Lt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&I.generateMipmap(Kt),It.unbindTexture()},this.initRenderTarget=function(R){te.get(R).__webglFramebuffer===void 0&&ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ht.setTextureCube(R,0):R.isData3DTexture?ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ht.setTexture2DArray(R,0):ht.setTexture2D(R,0),It.unbindTexture()},this.resetState=function(){q=0,V=0,K=null,It.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const Cl=new ot;function Di(o,e,i,s,l,c){const h=2*Math.PI*l/4,d=Math.max(c-2*l,0),m=Math.PI/4;Cl.copy(e),Cl[s]=0,Cl.normalize();const p=.5*h/(h+d),v=1-Cl.angleTo(o)/m;return Math.sign(Cl[i])===1?v*p:d/(h+d)+p+p*(1-v)}class pm extends or{constructor(e=1,i=1,s=1,l=2,c=.1){const h=l*2+1;if(c=Math.min(e/2,i/2,s/2,c),super(1,1,1,h,h,h),this.type="RoundedBoxGeometry",this.parameters={width:e,height:i,depth:s,segments:l,radius:c},h===1)return;const d=this.toNonIndexed();this.index=null,this.attributes.position=d.attributes.position,this.attributes.normal=d.attributes.normal,this.attributes.uv=d.attributes.uv;const m=new ot,p=new ot,v=new ot(e,i,s).divideScalar(2).subScalar(c),g=this.attributes.position.array,S=this.attributes.normal.array,y=this.attributes.uv.array,T=g.length/6,C=new ot,x=.5/h;for(let M=0,w=0;M<g.length;M+=3,w+=2)switch(m.fromArray(g,M),p.copy(m),p.x-=Math.sign(p.x)*x,p.y-=Math.sign(p.y)*x,p.z-=Math.sign(p.z)*x,p.normalize(),g[M+0]=v.x*Math.sign(m.x)+p.x*c,g[M+1]=v.y*Math.sign(m.y)+p.y*c,g[M+2]=v.z*Math.sign(m.z)+p.z*c,S[M+0]=p.x,S[M+1]=p.y,S[M+2]=p.z,Math.floor(M/T)){case 0:C.set(1,0,0),y[w+0]=Di(C,p,"z","y",c,s),y[w+1]=1-Di(C,p,"y","z",c,i);break;case 1:C.set(-1,0,0),y[w+0]=1-Di(C,p,"z","y",c,s),y[w+1]=1-Di(C,p,"y","z",c,i);break;case 2:C.set(0,1,0),y[w+0]=1-Di(C,p,"x","z",c,e),y[w+1]=Di(C,p,"z","x",c,s);break;case 3:C.set(0,-1,0),y[w+0]=1-Di(C,p,"x","z",c,e),y[w+1]=1-Di(C,p,"z","x",c,s);break;case 4:C.set(0,0,1),y[w+0]=1-Di(C,p,"x","y",c,e),y[w+1]=1-Di(C,p,"y","x",c,i);break;case 5:C.set(0,0,-1),y[w+0]=Di(C,p,"x","y",c,e),y[w+1]=1-Di(C,p,"y","x",c,i);break}}static fromJSON(e){return new pm(e.width,e.height,e.depth,e.segments,e.radius)}}class c2 extends px{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new or;e.deleteAttribute("uv");const i=new kp({side:Jn}),s=new kp,l=new fT(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const c=new Nn(e,i);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const h=new $1(e,s,6),d=new Un;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),h.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),h.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),h.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),h.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),h.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),h.setMatrixAt(5,d.matrix),this.add(h);const m=new Nn(e,fo(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const p=new Nn(e,fo(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const v=new Nn(e,fo(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const g=new Nn(e,fo(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const S=new Nn(e,fo(20));S.position.set(3.235,11.486,-12.541),S.scale.set(2.5,2,.1),this.add(S);const y=new Nn(e,fo(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const e=new Set;this.traverse(i=>{i.isMesh&&(e.add(i.geometry),e.add(i.material))});for(const i of e)i.dispose()}}function fo(o){return new rT({color:0,emissive:16777215,emissiveIntensity:o})}function US(o,e){o.beginPath();for(let s=0;s<4;s++){const l=e[(s+3)%4],c=e[s],h=e[(s+1)%4],d=c[0]+.042*(l[0]-c[0]),m=c[1]+.042*(l[1]-c[1]);s===0?o.moveTo(d,m):o.lineTo(d,m),o.quadraticCurveTo(c[0],c[1],c[0]+.042*(h[0]-c[0]),c[1]+.042*(h[1]-c[1]))}o.closePath()}function f2(o,e,i){const[s,l,,c]=i;function h(p,v){const g=(1-p-v)*s[3],S=p*l[3],y=v*c[3],T=g+S+y;return[(g*s[0]+S*l[0]+y*c[0])/T,(g*s[1]+S*l[1]+y*c[1])/T]}const d=Array.from({length:3},(p,v)=>[0,.5,1].map(g=>h(g,v/2))),m=e.width/2;for(let p=0;p<2;p++)for(let v=0;v<2;v++){const g=d[p][v],S=d[p][v+1],y=d[p+1][v],T=d[p+1][v+1];for(const C of[!1,!0]){const x=C?T:g,M=C?y:S,w=C?S:y;o.save(),o.beginPath(),o.moveTo(...x),o.lineTo(...M),o.lineTo(...w),o.closePath(),o.clip(),o.transform(M[0]-x[0],M[1]-x[1],w[0]-x[0],w[1]-x[1],x[0],x[1]),C&&(o.translate(1,1),o.scale(-1,-1)),o.drawImage(e,v*m,p*m,m,m,0,0,1,1),o.restore()}}}function h2(o){const e=o.getContext("2d"),i=new ot(-.4,1,.65).normalize(),s=.465,l=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]].map(p=>p.map(v=>new ot(...v)));let c,h,d;function m(p,v){p.applyMatrix4(v.matrixWorldInverse);const g=-p.z,S=p.applyMatrix4(v.projectionMatrix);return[(S.x+1)*c/2,(1-S.y)*h/2,S.z,g]}return{domElement:o,setSize(p,v){c=p,h=v,d=Math.min(1.5,devicePixelRatio),o.width=c*d,o.height=h*d},render(p,v){e.setTransform(d,0,0,d,0,0),e.clearRect(0,0,c,h),p.updateMatrixWorld(!0);const g=m(new ot(.12,-2.25,0),v);e.save(),e.translate(g[0],g[1]),e.scale(h*.32,h*.065);const S=e.createRadialGradient(0,0,0,0,0,1);S.addColorStop(0,"#33352f3d"),S.addColorStop(1,"#33352f00"),e.fillStyle=S,e.fillRect(-1,-1,2,2),e.restore();const y=[];p.traverse(T=>{T.userData.block&&l.forEach(([C,x,M],w)=>{const z=C.clone().multiplyScalar(s),L=z.clone().applyMatrix4(T.matrixWorld),P=C.clone().transformDirection(T.matrixWorld);if(P.dot(v.position.clone().sub(L))<=0)return;const O=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([E,N])=>m(z.clone().addScaledVector(x,E*s).addScaledVector(M,N*s).applyMatrix4(T.matrixWorld),v));y.push({pts:O,z:m(L,v)[2],mat:T.material[w],shade:Math.max(0,.26-.24*P.dot(i))})})}),y.sort((T,C)=>C.z-T.z);for(const{pts:T,mat:C,shade:x}of y)e.save(),US(e,T),e.clip(),e.fillStyle="#"+C.color.getHexString(),e.fill(),C.map&&f2(e,C.map.image,T),US(e,T),e.fillStyle="rgba(30,36,44,"+x+")",e.fill(),e.strokeStyle="rgba(255,255,255,.32)",e.lineWidth=1,e.stroke(),e.restore()},dispose(){}}}const Fx=(o,e,i)=>`M${o-i} ${e}a${i} ${i} 0 1 1 ${i*2} 0a${i} ${i} 0 1 1 ${-i*2} 0Z`,wl=o=>Fx(24,24,o),Hx=[{stroke:wl(17),fill:wl(3)},{stroke:"M24 7 41 24 24 41 7 24Z"},{stroke:"M13 24h22 M24 13v22"},{stroke:wl(17)+" "+wl(7)},{fill:[[24,14],[34,24],[24,34],[14,24]].map(([o,e])=>Fx(o,e,2.4)).join(" ")},{stroke:"M11 8H37Q40 8 40 11V37Q40 40 37 40H11Q8 40 8 37V11Q8 8 11 8Z",fill:wl(3)}],mm="boom",Yp=["boom","house","wave","noir","ambient","dub"],Qn={boom:{name:"Бум-бэп",bpm:89,scale:[0,3,5,7,10,14],swing:.2,radioGain:1.16,lead:{wave:"triangle",cut:2450,attack:.007,tail:1.75,layer:.2,interval:12},bass:{wave:"triangle",cut:420,tail:1.28,level:.25},keys:{wave:"triangle",attack:.018,tail:5,cut:1700,level:.085},drums:{kick:[115,45,.18,.57],snare:[1850,180,.135,.28],hat:[6400,.045,.095]},echo:[.335,.11,.08],skin:{plate:"#b57a51",mark:"#21130b",shell:"#523523",key:"#ffdfb6",rim:"#e39455",roughness:.72,metalness:.06}},noir:{name:"Джаз-нуар",bpm:112,scale:[0,2,3,7,10,14],swing:.28,radioGain:1.11,lead:{wave:"sine",cut:4200,attack:.009,tail:2.08,layer:.3,interval:19},bass:{wave:"triangle",cut:920,tail:1.6,level:.27},keys:{wave:"sine",attack:.016,tail:4.7,cut:2750,level:.1},drums:{kick:[93,49,.15,.22],snare:[3700,230,.16,.12],hat:[8400,.075,.075]},echo:[.27,.12,.12],skin:{plate:"#41577b",mark:"#f7e5b7",shell:"#222a3c",key:"#ffe5bd",rim:"#8cacff",roughness:.43,metalness:.34}},house:{name:"Дип-хаус",bpm:123,scale:[0,2,4,7,9,14],swing:.03,radioGain:.72,lead:{wave:"triangle",cut:3e3,attack:.006,tail:1.15,layer:.16,interval:12},bass:{wave:"sawtooth",cut:310,tail:.84,level:.32},keys:{wave:"triangle",attack:.012,tail:1.8,cut:2600,level:.12},drums:{kick:[160,48,.23,.69],snare:[3020,202,.175,.22],hat:[7600,.06,.085]},echo:[.244,.18,.19],skin:{plate:"#3ea58f",mark:"#082b28",shell:"#153b3e",key:"#e2fff7",rim:"#66f6d9",roughness:.25,metalness:.23}},dub:{name:"Даб",bpm:76,scale:[0,3,5,7,10,12],swing:.09,radioGain:.86,lead:{wave:"triangle",cut:2120,attack:.011,tail:1.05,layer:.21,interval:12},bass:{wave:"sine",cut:370,tail:3,level:.35},keys:{wave:"triangle",attack:.012,tail:1.14,cut:1400,level:.1},drums:{kick:[120,42,.225,.53],snare:[1650,149,.14,.19],hat:[6100,.07,.07]},echo:[.395,.35,.4],skin:{plate:"#637c39",mark:"#ffd783",shell:"#293b21",key:"#ffdc8a",rim:"#a4f08c",roughness:.48,metalness:.13}},ambient:{name:"Эмбиент",bpm:68,scale:[0,2,4,7,9,14],swing:0,radioGain:1.02,lead:{wave:"sine",cut:3500,attack:.2,tail:3.5,layer:.21,interval:19},bass:{wave:"sine",cut:340,tail:3.1,level:.24},keys:{wave:"sine",attack:.46,tail:12,cut:1800,level:.088},drums:{kick:[70,44,.24,.14],snare:[2600,170,.19,.065],hat:[5900,.13,.057]},echo:[.661,.32,.28],skin:{plate:"#bec8e4",mark:"#263652",shell:"#7385ac",key:"#faf4ff",rim:"#b4b2f6",roughness:.3,metalness:.06}},wave:{name:"Синтвейв",bpm:106,scale:[0,2,3,7,8,12],swing:0,radioGain:.87,lead:{wave:"sawtooth",cut:1880,attack:.027,tail:2.36,layer:.34,interval:0},bass:{wave:"sawtooth",cut:530,tail:.72,level:.28},keys:{wave:"triangle",attack:.065,tail:5.7,cut:1700,level:.085},drums:{kick:[145,47,.2,.49],snare:[2190,198,.22,.29],hat:[6800,.067,.085]},echo:[.425,.23,.23],skin:{plate:"#7b5ba1",mark:"#ffe5f8",shell:"#3b254f",key:"#ffd4e9",rim:"#ff75c7",roughness:.26,metalness:.39}}},LS={clearcoat:.22,clearcoatRoughness:.33,envMapIntensity:.48},js=128;function OS(o,e,i,s=0){const l=document.createElement("canvas");l.width=l.height=js;const c=l.getContext("2d");if(c.fillStyle=e,c.fillRect(0,0,js,js),s){const d=c.getImageData(0,0,js,js);for(let m=0;m<d.data.length;m+=4){const p=s*(Math.sin(m*12.9898)+.5*Math.sin(m*.0229));for(let v=0;v<3;v++)d.data[m+v]+=p}c.putImageData(d,0,0)}c.translate(js/2,js/2),c.scale(1.16,1.16),c.translate(-24,-24),c.strokeStyle=c.fillStyle=i,c.lineWidth=2.2,c.lineCap=c.lineJoin="round",o.stroke&&c.stroke(new Path2D(o.stroke)),o.fill&&c.fill(new Path2D(o.fill));const h=new Mx(l);return h.anisotropy=4,h}function d2(){const{shell:o,roughness:e,metalness:i}=Qn[mm].skin,s=new iS({...LS,color:o,roughness:e,metalness:i}),l=new Map,c=new Map;function h(d,m){const p=m+":"+d;if(!l.has(p)){const v=Hx[d],{plate:g,mark:S,roughness:y,metalness:T}=Qn[m].skin,C=OS(v,g,S,y*8);C.colorSpace=gi,c.has(d)||c.set(d,OS(v,"#bdbdbd","#555555"));const x=new iS({...LS,roughness:y,metalness:T,name:p,map:C,bumpMap:c.get(d),bumpScale:.018});l.set(p,x)}return l.get(p)}return{shell:s,engraving:h,dispose(){s.dispose();for(const d of l.values())d.map.dispose(),d.dispose();for(const d of c.values())d.dispose()}}}const Il=["Мелодия","Бас","Барабаны"],tr=8,Qc=3,PS=6,p2=[0,1,2,1,2,0,3,4,5],Gx=Array.from({length:PS},(o,e)=>p2.map(i=>(i+e)%PS)),m2=Gx[0].reduce((o,e,i)=>{const s=Math.floor(i/Qc);return(o[s]??=[]).push({row:s,col:i%Qc,key:"initial-"+i,pattern:e}),o},[]);function g2(o,e){return{level:e?.level??100,octave:e?.octave??0,steps:o}}function Yl(o){return o?(o-1)%3+1:0}function _2(o){return o.map((e,i)=>({x:(i+.5)/tr,y:e?.75-(e-1)*.1:.81,note:e}))}function v2(o){let e=-1/0,i=0,s=0,l=0,c=0,h=0,d=!1,m=!1,p=null;return function(g,S,y){const T=Math.max(Math.abs(g),Math.abs(S));if(!T)return;const C=Math.abs(g)>=Math.abs(S)?g>0?"left":"right":S>0?"up":"down",x=y-e,M=["left","right"].includes(C)===["left","right"].includes(p),w=d&&C!==p&&T>=6&&(M||Math.min(Math.abs(g),Math.abs(S))<T*.65),z=d&&m&&T>=6&&T>h*1.6&&T-h>3;if((x>140||w||z)&&(s=0,l=0,c=0,d=!1,m=!1,i=y,p=C),d&&y-i>80&&T<c*.65&&(m=!0),c=Math.max(c,T),h=T,e=y,d)return;s+=g,l+=S;const L=Math.max(Math.abs(s),Math.abs(l));if(L<48)return;d=!0,p=Math.abs(s)>=Math.abs(l)?s>0?"left":"right":l>0?"up":"down";const P=L/Math.max(16,y-i+16),O=Math.round(Math.max(150,530/(1+P*.55)));o(p,O)}}const Zp=["x","y","z"],ho={x:new ot(1,0,0),y:new ot(0,1,0),z:new ot(0,0,1)},po=Math.PI/2,np=[{axis:"x",sign:1,face:3,row:o=>1-o.y,col:o=>1-o.z},{axis:"x",sign:-1,face:1,row:o=>1-o.y,col:o=>1+o.z},{axis:"y",sign:1,face:4,row:o=>1+o.z,col:o=>1+o.x},{axis:"y",sign:-1,face:5,row:o=>1-o.z,col:o=>1+o.x},{axis:"z",sign:1,face:0,row:o=>1-o.y,col:o=>1+o.x},{axis:"z",sign:-1,face:2,row:o=>1-o.y,col:o=>1-o.x}],Kp=o=>o*o*(3-2*o),S2=new Ia,IS={left:["y",-1],right:["y",1],up:["x",1],down:["x",-1]};function x2(o){return o<=.79?Kp(o/.79)*1.037:1+.037*(1-Kp((o-.79)/.21))}function M2(o){const e=o-1;return 1+2.02*e**3+1.02*e**2}const zS=104,y2=2.2,$s=.93;function BS(o,e,i,s){const l=new dT(e,i);return l.position.set(...s),o.add(l),l}function zc(o){return Zp.reduce((e,i)=>Math.abs(o[i])>Math.abs(o[e])?i:e,"x")}function E2(o,e){const i=document.createElement("canvas"),s=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}),l=s?new u2({canvas:i,context:s,alpha:!0,antialias:!0}):h2(i);s&&(l.setPixelRatio(Math.min(devicePixelRatio,1.7)),l.shadowMap.enabled=!0,l.shadowMap.type=Ul,l.toneMapping=$p,l.toneMappingExposure=.91);const c=l.domElement;c.setAttribute("aria-label","Куб из 27 парящих блоков"),o.appendChild(c);const h=new px,d=new go;h.add(d);let m;if(s){const ht=new c2,D=new kl(l);m=D.fromScene(ht,.04),h.environment=m.texture,D.dispose(),ht.dispose()}const p=new Ni(zS,1,.06,80),v=BS(h,16774372,2.35,[-4.5,8,4.5]);v.castShadow=!0,v.shadow.mapSize.set(1024,1024),Object.assign(v.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:22}),v.shadow.normalBias=.026,v.shadow.bias=-3e-4;const g=BS(h,13621759,.8,[5,2,-4]);h.add(new uT(16775923,11052206,.34));const S=document.createElement("canvas");S.width=S.height=256;const y=S.getContext("2d"),T=y.createRadialGradient(128,128,2,128,128,124);T.addColorStop(0,"rgba(41,40,56,.32)"),T.addColorStop(.45,"rgba(49,47,58,.17)"),T.addColorStop(1,"rgba(54,55,65,0)"),y.fillStyle=T,y.fillRect(0,0,256,256);const C=new Mx(S),x=new Nn(new Wl(5.2,4.15),new vx({map:C,transparent:!0,depthWrite:!1}));x.rotation.x=-po,x.position.set(.18,-2.18,.04),h.add(x);const M=new pm($s,$s,$s,4,.061),w=d2(),z=[];for(let ht=1;ht>=-1;ht--)for(let D=1;D>=-1;D--)for(let b=-1;b<=1;b++){const Y=new ot(b,ht,D),gt=z.length,ft=new Nn(M,np.map(()=>w.shell)),Rt=np.map(({axis:wt,sign:pt,face:_t,row:Dt,col:F},vt)=>{if(Y[wt]!==pt)return null;const mt=Gx[_t][Dt(Y)*3+F(Y)],Ut=gt+":"+wt+pt;return ft.material[vt]=w.engraving(mt,Yp[_t]),{key:Ut,pattern:mt}});ft.userData.block=!0,ft.castShadow=ft.receiveShadow=!0,d.add(ft),z.push({mesh:ft,grid:Y,sides:Rt,index:gt})}const L=matchMedia("(prefers-reduced-motion: reduce)").matches;let P=S2.clone(),O=null,E=null,N;const j=ho.z.clone(),H=new ot,W=new Ia;let tt=Qn[mm].skin;const ut=new Se(tt.rim),G=new Se(tt.key),it=new Se(tt.shell);let q=1.17,V=1.17,K=null,Z=null,ct=0,yt=0,Gt=null;const $t=[],U=[],J=new Ia,St=new mT,At=new Ce;function bt(){const ht=(q+$s/2)*y2;p.position.set(0,0,ht),p.lookAt(0,0,0),p.updateMatrixWorld()}const zt=o.parentElement.style;let ee;function Tt(){ee=q;const ht=q+$s/2,D=o.clientHeight*p.projectionMatrix.elements[5]/(2*(p.position.z-ht));zt.setProperty("--face-width",(2*q+$s)*D+"px"),zt.setProperty("--face-row",q*D+"px"),zt.setProperty("--row-height",$s*D+"px")}function Ft(){const ht=o.clientWidth,D=o.clientHeight;if(!ht||!D)return;p.aspect=ht/D,p.zoom=ht<570?.84:.94;const b=ds.degToRad(zS/2);p.fov=ds.radToDeg(2*Math.atan(Math.tan(b)/Math.min(1,p.aspect))),p.updateProjectionMatrix(),l.setSize(ht,D,!1),bt(),Tt()}const ge=new ResizeObserver(Ft);ge.observe(o),Ft();function ue(){W.copy(P).invert(),j.copy(ho.z).applyQuaternion(W).round();const ht=zc(j),D=np.find(gt=>gt.axis===ht&&gt.sign===j[ht]).face,b=Yp[D],Y=Array.from({length:3},()=>Array(3));N=new Map;for(const gt of z){const ft=gt.grid.clone().applyQuaternion(P).round();if(ft.z!==1)continue;const Rt=j.clone().applyQuaternion(gt.mesh.quaternion.clone().invert()).round(),wt=zc(Rt),pt=gt.sides[Zp.indexOf(wt)*2+(Rt[wt]<0?1:0)],_t=1-ft.y,Dt=ft.x+1,F={...pt,row:_t,col:Dt};N.set(gt.mesh,F),Y[_t][Dt]=F}tt=Qn[b].skin,ut.set(tt.rim),G.set(tt.key),it.set(tt.shell),e.onScore(Y,$t.length,b)}function Be(ht,D=530){if(K||O||Z||U.length)return;const[b,Y]=IS[ht];O={from:P.clone(),axis:b,angle:(b==="x"?-Y:Y)*po,start:performance.now(),duration:D},e.onBusy(!0)}const Ne=v2((ht,D)=>{K||Z||U.length||(O?E={direction:ht,duration:D}:Be(ht,D))});function Te(ht){if(ht.ctrlKey||ht.metaKey||!ht.deltaX&&!ht.deltaY)return;ht.preventDefault();const D=ht.deltaMode===1?16:ht.deltaMode===2?o.clientHeight:1;Ne(ht.deltaX*D,ht.deltaY*D,performance.now())}o.addEventListener("wheel",Te,{passive:!1});function ie(ht,D,b){const[Y,gt]=IS[b];H.copy(ho[Y]).applyQuaternion(W).round();const ft=zc(H),Rt=H[ft]*(Y==="x"?D-1:1-ht);return fn(ft,Rt,gt*H[ft])}function Qe(ht){const D=new go;d.add(D);const b=z.filter(Y=>Y.grid[ht.axis]===ht.layer);for(const Y of b)Y.mesh.position.copy(Y.grid).multiplyScalar(q),D.attach(Y.mesh);K={...ht,pivot:D,group:b,angle:0,from:0,to:null,start:0,duration:0}}function ke(ht,D=!0){K.from=K.angle,K.to=ht,K.start=performance.now(),K.duration=L?45:Math.max(185,Math.abs(ht-K.angle)*236),K.remember=D}function nn(){const ht=K,D=ht.to;ht.pivot.rotation[ht.axis]=D,ht.pivot.updateMatrixWorld(!0);for(const b of ht.group)d.attach(b.mesh),b.grid.applyAxisAngle(ho[ht.axis],D).round(),b.mesh.quaternion.normalize(),b.mesh.position.copy(b.grid).multiplyScalar(q);d.remove(ht.pivot),D&&ht.remember&&$t.push({axis:ht.axis,layer:ht.layer,dir:Math.sign(D)}),K=null,D&&ue(),e.onBusy(U.length>0)}function fn(ht,D,b,Y=!0){return O||K||Z||U.length?!1:(Qe({axis:ht,layer:D}),e.onBusy(!0),ke(b*po,Y),!0)}function mn(){if(O||K||Z||U.length)return;let ht;for(let D=0;D<4;D++){const b=Zp.filter(gt=>gt!==ht),Y=b[Math.floor(Math.random()*b.length)];U.push({axis:Y,layer:Math.floor(Math.random()*3)-1,dir:Math.random()<.5?1:-1}),ht=Y}e.onBusy(!0)}function I(ht){const D=c.getBoundingClientRect();At.set((ht.clientX-D.left)/D.width*2-1,1-(ht.clientY-D.top)/D.height*2),St.setFromCamera(At,p);const b=St.intersectObjects(z.map(Y=>Y.mesh),!1)[0];return N.get(b?.object)}function Qt(ht){if(O||Z||K||U.length||ht.button!==0)return;const D=I(ht);D&&(Z={id:ht.pointerId,x:ht.clientX,y:ht.clientY,cell:D,moved:!1},c.setPointerCapture(ht.pointerId))}function oe(ht){if(!Z){c.style.cursor=!O&&I(ht)?"grab":"default";return}if(Z.id!==ht.pointerId)return;const D=ht.clientX-Z.x,b=ht.clientY-Z.y;if(Math.hypot(D,b)<6&&!Z.moved)return;if(Z.moved=!0,!K){Z.horizontal=Math.abs(D)>=Math.abs(b);const gt=Z.horizontal?"y":"x";H.copy(ho[gt]).applyQuaternion(W).round();const ft=zc(H);Z.sign=H[ft];const Rt=Z.sign*(Z.horizontal?1-Z.cell.row:Z.cell.col-1);Qe({axis:ft,layer:Rt}),e.onBusy(!0),o.classList.add("dragging")}const Y=Z.horizontal?D:b;K.angle=ds.clamp(Y/(Math.min(c.clientWidth,c.clientHeight)*.29),-1,1)*po*Z.sign,K.pivot.rotation[K.axis]=K.angle}function Ee(ht,D=!1){if(!Z||ht.pointerId!==Z.id)return;const{cell:b,moved:Y}=Z;K&&ke(D||Math.abs(K.angle)<.14?0:Math.sign(K.angle)*po),Z=null,o.classList.remove("dragging"),c.hasPointerCapture(ht.pointerId)&&c.releasePointerCapture(ht.pointerId),!Y&&!D&&e.onSelect(b)}const It=ht=>Ee(ht),Ie=ht=>Ee(ht,!0);c.addEventListener("pointerdown",Qt),c.addEventListener("pointermove",oe),c.addEventListener("pointerup",It),c.addEventListener("pointercancel",Ie),c.addEventListener("lostpointercapture",Ie);function te(ht){if(yt=requestAnimationFrame(te),document.hidden)return;const D=Math.min(.06,(ht-ct)/1e3);ct=ht;const b=1-Math.exp(-D*12);if(q+=(V-q)*b,O){const gt=ds.clamp((ht-O.start)/(L?60:O.duration),0,1),ft=O.angle*(L?gt:x2(gt));if(J.setFromAxisAngle(ho[O.axis],ft),d.quaternion.copy(O.from).premultiply(J),gt===1)if(P.copy(d.quaternion).normalize(),O=null,ue(),E){const Rt=E;E=null,Be(Rt.direction,Rt.duration)}else e.onBusy(!1)}bt(),Math.abs(q-ee)>5e-4&&Tt();const Y=L?1:b*.37;if(g.color.lerp(ut,Y),v.color.lerp(G,Y),w.shell.color.lerp(it,Y),w.shell.roughness=ds.lerp(w.shell.roughness,tt.roughness,Y),w.shell.metalness=ds.lerp(w.shell.metalness,tt.metalness,Y),!K&&U.length){const gt=U.shift();Qe(gt),ke(gt.dir*po)}if(K&&K.to!==null){const gt=Math.min(1,(ht-K.start)/K.duration),ft=Math.max(0,gt),Rt=L||!K.to?Kp(ft):M2(ft);K.angle=ds.lerp(K.from,K.to,Rt),K.pivot.rotation[K.axis]=K.angle,gt>=1&&nn()}for(const gt of z){if(gt.mesh.parent!==d)continue;gt.mesh.position.copy(gt.grid).multiplyScalar(q),L||(gt.mesh.position.y+=Math.sin(ht*86e-5+gt.index*1.78)*.019,gt.mesh.position.x+=Math.sin(ht*6e-4+gt.index*1.42)*.008);const ft=N.get(gt.mesh),wt=Gt&&ft&&Gt.row===ft.row&&Gt.col===ft.col?1.065:1;gt.mesh.scale.setScalar(ds.lerp(gt.mesh.scale.x,wt,b))}L||(d.position.y=Math.sin(ht*7e-4)*.032),l.render(h,p)}return ue(),yt=requestAnimationFrame(te),{rotate:Be,moveScreen:ie,shuffle:mn,setFocus(ht){Gt=ht},undo(){if(O||K||Z||U.length||!$t.length)return;const ht=$t.pop();fn(ht.axis,ht.layer,-ht.dir,!1)},setSpread(ht){V=1.02+ht*.0043},dispose(){cancelAnimationFrame(yt),ge.disconnect(),o.removeEventListener("wheel",Te),c.remove(),M.dispose(),w.dispose(),C.dispose(),x.material.dispose(),x.geometry.dispose(),v.shadow.map?.dispose(),m?.dispose(),l.dispose()}}}const T2={boom:{parts:[["30604052","00324500","53402001","03040530","20405030","50043600"],["10020126","10201005","10030200","10000026","10120250","10025000"],["10310030","10301030","10300130","10300030","10310031","10302030"]],chords:[[0,3,7,10,14],[-4,3,7,12,15],[5,3,8,12,15],[7,5,11,14,17],[-2,5,8,12,15]],routes:[[0,1,2,3],[0,2,4,1],[0,4,1,3]],bridge:[2,1,4,3],outro:[0,1,3,0],comp:"0050002007000010",percussion:"0020020200200202",fill:"0000000000005252"},noir:{parts:[["00435603","50603021","23045031","30560400","60645031","01360452"],["10401052","10401025","10304025","10401050","10402015","10306025"],["10003000","10000030","10301000","10000000","10001030","10300030"]],chords:[[0,3,7,10,14],[2,5,8,12,15],[7,5,8,11,14],[0,3,7,9,14],[5,3,8,12,15]],routes:[[0,1,2,3],[0,4,1,2],[3,4,2,0]],bridge:[4,1,2,2],outro:[0,1,2,3],comp:"0000400600400090",percussion:"6000606600006066",fill:"0000000000005656"},house:{parts:[["05042306","04065040","30604052","00452306","05043260","03560400"],["02030205","01020265","02030250","01020260","03020325","02030620"],["10101011","10101010","12121010","10101210","10101012","10121012"]],chords:[[0,4,7,11,14],[-3,4,7,12,14],[5,4,7,9,12],[7,5,9,12,14],[2,5,9,12,16]],routes:[[0,1,2,3],[0,2,4,3],[0,4,1,2]],bridge:[1,2,4,3],outro:[0,2,3,0],comp:"0070005000700060",percussion:"0040304200403042",fill:"0000000000032324"},dub:{parts:[["00050300","04000620","20004050","00400520","50003004","00003502"],["10002200","10003005","10000250","10004000","10022005","10000206"],["00003300","00001302","00003010","10003000","00003100","10001300"]],chords:[[0,3,7,10,14],[-2,5,8,12,14],[5,3,8,12,15],[-4,3,7,12,15],[7,5,10,12,14]],routes:[[0,1,2,3],[0,2,3,4],[0,3,1,4]],bridge:[2,3,4,4],outro:[0,2,4,0],comp:"0090007000900070",percussion:"0020020250200202",fill:"0000000000005052"},ambient:{parts:[["00060040","50000300","03000062","40006000","00300050","60003000"],["10002000","10000030","10000000","10004000","10000020","10003000"],["00000020","10000000","00002000","00020000","10000020","00000200"]],chords:[[0,4,7,11,14],[-3,4,7,11,12],[5,4,7,9,12],[7,2,4,9,12],[4,2,7,11,14]],routes:[[0,1,2,3],[0,4,1,2],[0,2,4,3]],bridge:[1,2,4,3],outro:[0,4,2,0],comp:"9000000000000000",percussion:"0000000000000000",fill:"0000000000000006"},wave:{parts:[["64030453","40320506","40635031","35602304","65043020","50346520"],["13231325","13132315","13251325","13121325","13231365","13121365"],["10301030","10301031","12321230","10301330","10311030","10301033"]],chords:[[0,3,7,14,15],[-4,3,7,12,15],[3,5,7,10,14],[-2,5,10,12,14],[7,5,7,11,14]],routes:[[0,1,2,3],[0,2,1,4],[0,3,1,4]],bridge:[1,2,3,4],outro:[0,1,4,0],comp:"8000000060000000",percussion:"0020020200200242",fill:"0000000000002523"}},Vx=Object.fromEntries(Object.entries(T2).map(([o,e])=>[o,{...e,parts:e.parts.map(i=>i.map(s=>Array.from(s,Number)))}]));function kx(o,e,i){return Vx[o].parts[e][i]}const xs=[{id:"intro",label:"Вступление",bars:4,energy:.45,weights:[5,5,2,0]},{id:"develop",label:"Развитие",bars:8,energy:.78,weights:[4,2,5,2]},{id:"peak",label:"Кульминация",bars:4,energy:1,weights:[3,0,3,7]},{id:"bridge",label:"Бридж",bars:4,energy:.56,weights:[4,6,3,0]},{id:"outro",label:"Завершение",bars:4,energy:.32,weights:[6,5,1,0]}],FS=xs.reduce((o,e)=>o+e.bars,0),ip=[0,1,0,2],kc=o=>o*o*(3-2*o);function b2(o){let e=o>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/2**32)}function HS(o,e){let i=e()*o.reduce((s,l)=>s+l,0);return o.findIndex(s=>(i-=s)<0)}function A2(o,e){return e.flatMap(s=>[s-12,s,s+12]).reduce((s,l)=>Math.abs(l-o)<Math.abs(s-o)?l:s)}function R2(o,e,{section:i,variant:s,cadence:l,pivot:c,scale:h,chord:d,nextChord:m}){const p=o.steps.find(Boolean);if(!p)return e===2?o:{...o,pitches:o.steps.map(()=>null)};let v=o.steps.map((x,M)=>l?M===0&&e!==2?p:0:c&&M<2?M===0?e===2?1:p:0:e===2?i==="outro"&&M>4||i==="bridge"&&M%2&&Yl(x)===2?0:x:e===1?i==="outro"&&M%2?0:x:s===1&&(M===3||M===7)?0:s===2&&M===7?o.steps[0]||p:s===3&&!x&&(M===3||M===7)?o.steps[M-1]||p:x);if(e===2)return{...o,steps:v};v.some(Boolean)||(v=o.steps);const[g,...S]=d,y=S.find(x=>[3,4].includes((x-g+24)%12))??g+3,T=[g,g+7,g+12,g+(y-g+24)%12,m[0]-1,g-5],C=v.map((x,M)=>{if(!x)return null;if(l)return e===0?12:0;if(c&&M===0)return e===0?7:0;if(e===1)return T[x-1];const w=h[x-1],z=A2(w,d);return M%2===0&&Math.abs(z-w)<=2?z:w});return{...o,steps:v,pitches:C}}function C2(o,e,i,s,l,{cadence:c,pivot:h,fill:d}){const[m,,p]=e,v=m.steps.some(Boolean)?m.level/100:0,g=p.steps.some(Boolean)?p.level/100:0,S=s==="outro"||s==="bridge";return Array.from({length:tr},(y,T)=>{const C=[];if(c||h&&T<2)return C;for(const x of[0,1]){const M=T*2+x,w=x/2,z=Number(o.comp[M]);v&&z&&(!S||z>=7)&&C.push({offset:w,pitches:i.slice(1),velocity:v*z/9*(.67+.33*l[T])});const L=d?Number(o.fill[M]):0,P=L||Number(o.percussion[M]),O=!S||T<4&&x===0;g&&P&&O&&(w||Yl(p.steps[T])!==P)&&C.push({offset:w,hit:P,velocity:g*(L?.7:.78)*(.65+.35*l[T])})}return C})}function w2(o=Math.floor(Math.random()*2**32)){const e=b2(o);let i=0,s=0,l=0,c=0,h=-1,d=-1;return{next(m,p,v,g=!1){v!=null&&(l=v,c=i);const S=Vx[p];s===0&&(h=HS(S.routes.map((ut,G)=>G===h?0:1),e));let y=0,T=s;for(;T>=xs[y].bars;)T-=xs[y].bars,y++;const C=xs[y],x=T%ip.length,M=(l+ip[(i-c)%ip.length])%Qc,w=s===FS-1,L=x===0||w?0:HS(C.weights.map((ut,G)=>G===d?0:ut),e);d=L;const P=S[C.id]??S.routes[h],O=S.chords[P[x]],E=S.chords[P[(x+1)%P.length]],N=xs[(y+xs.length-1)%xs.length],j=Array.from({length:tr},(ut,G)=>{const it=(T+G/tr)/C.bars;return N.energy+(C.energy-N.energy)*kc(it)}),H=g&&!w,W=m.map((ut,G)=>R2(ut[M],G,{section:C.id,variant:L,cadence:w,pivot:H,chord:O,nextChord:E,scale:Qn[p].scale})),tt=C2(S,W,O,C.id,j,{cadence:w,pivot:H,fill:x===3&&C.id!=="intro"&&C.id!=="outro"});return i++,s=(s+1)%FS,{parts:W,extras:tt,phrase:M,section:C.id,energy:j,cadence:w}}}}const GS=16;class D2{constructor(){const e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.gain.value=.54,this.master.connect(e.createDynamicsCompressor()).connect(e.destination),this.noise=e.createBuffer(1,Math.ceil(e.sampleRate*.45),e.sampleRate);const i=this.noise.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;this.lanes=Array.from({length:3},()=>{const s=e.createGain();return s.connect(this.master),s}),this.timer=null,this.frames=new Set,this.mixes=new Set}async wake(){await this.ctx.resume()}mute(e){this.lanes.forEach((i,s)=>i.gain.setTargetAtTime(e[s]?0:1,this.ctx.currentTime,.015))}createMix(e,{level:i=1,playback:s="manual"}={}){const l=this.ctx,c=Qn[e],h=s==="radio"?c.radioGain:1,d=this.lanes.map(w=>{const z=l.createGain();return z.gain.value=i*h,z.connect(w),z}),m=l.createGain(),p=l.createDelay(),v=l.createGain(),g=l.createBiquadFilter(),S=l.createGain(),y=l.createStereoPanner(),[T,C,x]=c.echo;p.delayTime.value=T,v.gain.value=C,g.frequency.value=e==="dub"?1750:2800,S.gain.value=x,y.pan.value=.38,m.connect(d[0]),m.connect(p).connect(g),g.connect(v).connect(y).connect(d[0]),g.connect(S).connect(p);const M={mode:e,trim:h,outputs:d,inputs:[m,d[1],d[2]],nodes:[m,p,v,g,S,y,...d],sources:new Set,from:i,to:i,start:0,end:0};return this.mixes.add(M),M}fade(e,i,s,l){const c=e.start===e.end?1:Math.max(0,Math.min(1,(s-e.start)/(e.end-e.start))),h=e.from+(e.to-e.from)*kc(c);for(const{gain:d}of e.outputs){d.cancelScheduledValues(s),d.setValueAtTime(h*e.trim,s);for(let m=1;m<=GS;m++){const p=m/GS;d.linearRampToValueAtTime((h+(i-h)*kc(p))*e.trim,s+l*p)}}Object.assign(e,{from:h,to:i,start:s,end:s+l})}retire(e,i){clearTimeout(e.cleanup),e.cleanup=setTimeout(()=>this.release(e),Math.max(0,i-this.ctx.currentTime)*1e3+40)}release(e){this.mixes.delete(e)&&(clearTimeout(e.cleanup),e.sources.forEach(i=>i.stop()),e.nodes.forEach(i=>i.disconnect()),this.previewMix===e&&(this.previewMix=null))}voice(e,i,s,{attack:l,length:c,level:h,pan:d=0,hold:m=0},p){const v=this.ctx,g=v.createGain(),S=[],y=[g];p({tone:(L,P,O=g)=>{const E=v.createOscillator();return E.type=L,E.frequency.value=P,E.connect(O),S.push(E),E},noise:L=>{const P=v.createBufferSource();P.buffer=this.noise,P.connect(L),S.push(P)},filter:(L,P,O=.7,E=g)=>{const N=v.createBiquadFilter();return N.type=L,N.frequency.value=P,N.Q.value=O,N.connect(E),y.push(N),N},gain:(L,P=g)=>{const O=v.createGain();return O.gain.value=L,O.connect(P),y.push(O),O},env:g}),g.gain.setValueAtTime(1e-4,s);const w=Math.max(2e-4,h);if(g.gain.exponentialRampToValueAtTime(w,s+l),m&&g.gain.linearRampToValueAtTime(w*.42,s+m),g.gain.exponentialRampToValueAtTime(1e-4,s+c),d){const L=v.createStereoPanner();L.pan.value=d,g.connect(L).connect(e.inputs[i]),y.push(L)}else g.connect(e.inputs[i]);let z=S.length;for(const L of S)e.sources.add(L),L.onended=()=>{L.disconnect(),e.sources.delete(L),--z===0&&y.forEach(P=>P.disconnect())},L.start(s),L.stop(s+c+.012)}drum(e,i,s,l){const{kick:c,snare:h,hat:d}=Qn[e.mode].drums;if(i===1){const[m,p,v,g]=c;this.voice(e,2,s,{attack:.004,length:v,level:g*l},({tone:S})=>{const y=S("sine",m);y.frequency.setValueAtTime(m,s),y.frequency.exponentialRampToValueAtTime(p,s+Math.min(.115,v*.62))})}else if(i===3||i===5){const[m,p,v,g]=h,S=i===5;this.voice(e,2,s,{attack:.002,length:S?.063:v,level:(S?g*.63:g)*l,hold:!S&&e.mode==="wave"?.12:0,pan:S?-.19:0},({tone:y,noise:T,filter:C,gain:x})=>{T(C(S?"bandpass":"highpass",m,S?4:.8)),y("triangle",S?p*2.7:p,x(S?.29:.17))})}else{const[m,p,v]=d,g=i===6,S=i===4;this.voice(e,2,s,{attack:.003,length:g?.23:S?.16:p,level:v*l*(g||S?1.15:1),pan:g?.28:-.23},({noise:y,filter:T})=>y(T(g?"bandpass":"highpass",m,g?2.25:.72)))}}note(e,i,s,l,c,h,d=null,m=!1){const p=h.steps[s];if(!p||!h.level)return;const v=Qn[e.mode],g=d==null?1:[.66+.32*d,.61+.33*d,.65+.33*d][i],S=d==null||s%2===0?1:.88,y=h.level/100*g*S;if(i===2){this.drum(e,Yl(p),l,y);return}const T=h.pitches?.[s]??v.scale[p-1],C=(i===0?261.626:65.406)*2**((T+h.octave*12)/12);if(i===1){const{wave:j,cut:H,tail:W,level:tt}=v.bass;this.voice(e,i,l,{attack:.008,length:c*(m?3.1:W),level:tt*y},({tone:ut,filter:G,gain:it})=>{ut(j,C,G("lowpass",H)),j==="sawtooth"&&ut("sine",C,it(.44))});return}const{wave:x,cut:M,attack:w,tail:z,layer:L,interval:P}=v.lead,O=Math.max(w+.06,c*(m?3.8:z)),E=M*(d==null?1:.62+.38*d),N=x==="sawtooth"?.17:.21;this.voice(e,i,l,{attack:w,length:O,level:N*y,pan:-.1},({tone:j,filter:H,gain:W})=>{const tt=H("lowpass",E,e.mode==="boom"?1.15:.7);tt.frequency.setTargetAtTime(E*.48,l+Math.min(.12,w),.115),j(x,C,tt),j(P?"sine":x,C*2**(P/12),W(L,tt)).detune.value=P?3:8})}chord(e,i,s,l,c){const{wave:h,attack:d,tail:m,cut:p,level:v}=Qn[e.mode].keys,g=Math.max(d+.12,l*m);this.voice(e,0,s,{attack:d,length:g,level:v*i.velocity,pan:c%2?.26:-.18},({tone:S,filter:y,gain:T})=>{const C=T(.67,y("lowpass",p));i.pitches.forEach((x,M)=>{const w=S(h,130.813*2**(x/12),C);w.detune.value=M%2?2.6:-2.6})})}preview(e,i,s,l){this.stopPreview();const c=this.previewMix=this.createMix(l),h=30/s,d=this.ctx.currentTime+.012;i.steps.forEach((m,p)=>this.note(c,e,p,d+p*h,h,i)),this.retire(c,d+(tr+4)*h+2*Qn[l].echo[0])}stopPreview(){this.previewMix&&(this.endMix(this.previewMix),this.previewMix=null)}endMix(e){const i=this.ctx.currentTime;this.fade(e,0,i,.025),this.retire(e,i+.025)}start(e,i){this.stop();let s=this.ctx.currentTime+.045,l=0,c,h;const d=(v,g)=>{const{score:S,mode:y,tempo:T,playback:C}=v,x=c,M=x&&x.mode!==y,w=x&&x.playback!==C,z=this.requestedPhrase;this.requestedPhrase=null;let L=z??(x?(x.phrase+1)%Qc:v.phrase),P;C==="radio"?(h?P=h.next(S,y,z,M):(h=w2(),P=h.next(S,y,L,M)),L=P.phrase):h=null;const O=30/T,E=Qn[y].swing??0,N=x?.duration??O;let j=x?.mix;if(x||(j=this.createMix(y,{playback:C})),M||w){const H=M&&C==="radio"&&x.playback==="radio",W=N*(H?2:.48);j=this.createMix(y,{level:0,playback:C}),this.fade(x.mix,0,g,W),this.fade(j,1,g,W),this.retire(x.mix,g+W),H&&!P.cadence&&P.parts.slice(0,2).forEach((tt,ut)=>{x.parts[ut].steps.some(Boolean)&&this.note(x.mix,ut,0,g,N,{...tt,octave:x.parts[ut].octave,level:Math.min(tt.level,x.parts[ut].level)},P.energy[0])})}return{score:S,mode:y,playback:C,phrase:L,mix:j,duration:O,fromDuration:N,swing:E,fromSwing:x?.swing??E,parts:P?.parts??S.map(H=>H[L]),section:P?.section,energy:P?.energy,cadence:P?.cadence,extras:P?.extras}},m=()=>{if(this.ctx.state!=="running")return;const v=this.ctx.currentTime,g=document.hidden;for(s<v&&(s=v+.018);s<v+(g?1.15:l===0?.036:.085);){l===0&&(c=d(e(),s));const S=kc(l/(tr-1)),y=c.fromDuration+(c.duration-c.fromDuration)*S,T=c.fromSwing+(c.swing-c.fromSwing)*S,C=s+y*T*(l%2);c.parts.forEach((x,M)=>this.note(c.mix,M,l,C,y,x,c.energy?.[l],c.cadence)),c.extras?.[l].forEach(x=>{const M=x.offset*y*(l%2?1-T:1+T);x.hit?this.drum(c.mix,x.hit,C+M,x.velocity):this.chord(c.mix,x,C+M,y,l)}),(!g||l===0)&&this.queueFrame({step:l,score:c.score,mode:c.mode,phrase:c.phrase,section:c.section,playback:c.playback},C,i),s+=y,l=(l+1)%tr}},p=()=>{m(),this.timer=setTimeout(p,document.hidden?160:16)};this.onVisibility=()=>{clearTimeout(this.timer),p()},document.addEventListener("visibilitychange",this.onVisibility),p()}queueFrame(e,i,s){const l=()=>{const c=setTimeout(()=>{this.frames.delete(c),this.ctx.currentTime+.008<i?l():s(e)},Math.max(this.ctx.state==="running"?16:200,(i-this.ctx.currentTime)*1e3));this.frames.add(c)};l()}jump(e){this.requestedPhrase=e}stop(){clearTimeout(this.timer),this.timer=null,this.onVisibility&&document.removeEventListener("visibilitychange",this.onVisibility),this.onVisibility=null,this.requestedPhrase=null,this.frames.forEach(clearTimeout),this.frames.clear(),this.mixes.forEach(e=>this.endMix(e)),this.previewMix=null}dispose(){this.stop(),this.mixes.forEach(e=>this.release(e)),this.ctx.close()}}const N2={shuffle:"M3 6h3c5 0 6 12 11 12h4m-4-4 4 4-4 4 M3 18h3c2.5 0 4-3.2 5-5 M13 8c1-1.4 2-2 4-2h4m-4-4 4 4-4 4",undo:"M9 4 4 9l5 5 M5 9h9a6 6 0 0 1 0 12",play:"m8 5 11 7-11 7z",stop:"M6 6h12v12H6z",plus:"M5 12h14 M12 5v14",minus:"M5 12h14",close:"m6 6 12 12m0-12L6 18",help:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m-2.5 6a2.5 2.5 0 1 1 4.06 1.95c-1.08.87-1.56 1.04-1.56 2.55m0 3h.01",sound:"m3 10 4 0 5-5v14l-5-5H3z M16 8a6 6 0 0 1 0 8",mute:"M5 5l14 14 M3 10h4l5-5v8 M12 16v3l-5-5H3z",left:"m14 6-6 6 6 6",right:"m10 6 6 6-6 6",up:"m6 14 6-6 6 6",down:"m6 10 6 6 6-6"};function ki({name:o,size:e=18}){return Et.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:["play","stop"].includes(o)?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.55",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},Et.createElement("path",{d:N2[o]}))}function Xx({pattern:o}){const{stroke:e,fill:i}=Hx[o];return Et.createElement("svg",{className:"engraving-symbol",viewBox:"0 0 48 48","aria-hidden":"true"},e&&Et.createElement("path",{d:e,fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"}),i&&Et.createElement("path",{d:i,fill:"currentColor"}))}function U2({part:o,row:e,step:i}){const s=e===2?["пауза","бочка","хэт","малый барабан"]:["пауза","I","II","III","IV","V","VI"],l=o.steps.map(c=>s[e===2?Yl(c):c]).join(", ");return Et.createElement("svg",{className:"part-glyph",viewBox:"0 0 96 18",role:"img","aria-label":Il[e]+". "+l,"data-steps":o.steps.join(",")},Et.createElement("path",{d:"M4 14.6H92",fill:"none",stroke:"currentColor",opacity:".2"}),i>=0&&Et.createElement("rect",{className:"step-cursor",x:i*12+1,y:"1",width:"10",height:"16",rx:"3"}),_2(o.steps).map(({x:c,y:h,note:d},m)=>Et.createElement("rect",{key:m,x:96*c-2,y:18*h-2,width:"4",height:"4",rx:"1",fill:"currentColor",opacity:d?1:.22})))}const Wx=o=>String(o+1).padStart(2,"0"),L2={up:"Вверх",left:"Влево",right:"Вправо",down:"Вниз"},VS={radio:"Радио",manual:"Партитура"},O2=Object.fromEntries(xs.map(({id:o,label:e})=>[o,e])),P2={boom:"Хип-хоп с ломаным битом",noir:"Свинг и контрабас",house:"Ровная бочка и клавишные",dub:"Глубокий бас и эхо",ambient:"Медленные аккорды",wave:"Октавный бас и синтезаторы"},qx=(o,e,i)=>o+":"+e+":"+i;function kS(o,e,i,s){const{row:l,pattern:c,key:h}=o,d=s[qx(e,l,c)]??kx(e,l,c);return g2(d,i[h])}function I2({dialog:o,cell:e,part:i,change:s,changeStep:l,preview:c,onClose:h}){const d=i?.steps.map(m=>e.row===2?Yl(m):m);return Et.createElement("dialog",{ref:o,className:"part-editor","aria-labelledby":"part-name",onClose:h,onClick:m=>{m.target===o.current&&o.current.close()}},e&&Et.createElement("article",null,Et.createElement("div",{className:"guide-title"},Et.createElement("h2",{id:"part-name"},Il[e.row]," ",Et.createElement("small",null,"· Фраза ",Wx(e.col))),Et.createElement("button",{onClick:()=>o.current.close(),"aria-label":"Закрыть редактор"},Et.createElement(ki,{name:"close"}))),Et.createElement("p",{className:"editor-pattern"},Et.createElement(Xx,{pattern:e.pattern}),"Правка шагов действует на этот знак в текущей дорожке станции."),Et.createElement("fieldset",null,Et.createElement("legend",null,"Восемь шагов"),Et.createElement("div",{className:"editor-steps"},d.map((m,p)=>Et.createElement("label",{key:p},Et.createElement("span",null,p+1),Et.createElement("select",{value:m,"aria-label":"Шаг "+(p+1),onChange:v=>l(p,Number(v.target.value))},Et.createElement("option",{value:0},"—"),(e.row===2?["Бочка","Хэт","Малый"]:["I","II","III","IV","V","VI"]).map((v,g)=>Et.createElement("option",{key:v,value:g+1},v))))))),Et.createElement("div",{className:"editor-level"},Et.createElement("label",{htmlFor:"part-level"},"Громкость"),Et.createElement("output",{htmlFor:"part-level"},i.level,"%"),Et.createElement("input",{id:"part-level",type:"range",min:"0",max:"100",value:i.level,onChange:m=>s({level:+m.target.value})})),e.row!==2&&Et.createElement("label",{className:"editor-field"},"Октава",Et.createElement("select",{value:i.octave,onChange:m=>s({octave:+m.target.value})},Et.createElement("option",{value:-1},"Ниже"),Et.createElement("option",{value:0},"Исходная"),Et.createElement("option",{value:1},"Выше"))),Et.createElement("div",{className:"editor-actions"},Et.createElement("button",{className:"preview-part",onClick:c},Et.createElement(ki,{name:"play",size:15}),"Прослушать"),Et.createElement("button",{className:"start",onClick:()=>o.current.close()},"Готово"))))}function z2(){const[o,e]=Ve.useState(m2),[i,s]=Ve.useState(0),[l,c]=Ve.useState(!1),[h,d]=Ve.useState(mm),[m,p]=Ve.useState(null),[v,g]=Ve.useState("radio"),[S,y]=Ve.useState([!1,!1,!1]),[T,C]=Ve.useState(!1),[x,M]=Ve.useState(0),[w,z]=Ve.useState(null),[L,P]=Ve.useState(""),[O,E]=Ve.useState({row:0,col:0}),[N,j]=Ve.useState(!1),[H,W]=Ve.useState(null),[tt,ut]=Ve.useState({}),[G,it]=Ve.useState({}),q=Ve.useRef(null),V=Ve.useRef(null),K=Ve.useRef(null),Z=Ve.useRef(null),ct=Ve.useRef(null),yt=Ve.useRef({}),Gt=Ve.useRef(!1),$t=Ve.useRef(0),U=Ve.useRef(0),J=m??Qn[h].bpm,St=Ve.useMemo(()=>o.map(I=>I.map(Qt=>kS(Qt,h,tt,G))),[o,h,tt,G]),At=w?.score===St?w.step:-1,bt=H&&kS(H,h,tt,G),zt=w?.mode??h,ee=O2[w?.section],Tt=w&&(zt!==h||w.playback!==v),Ft=Qn[zt].name+(ee?" · "+ee:""),ge=zt!==h?Qn[h].name:VS[v];yt.current={score:St,tempo:J,muted:S,phrase:x,mode:h,playback:v},Ve.useEffect(()=>{H&&!ct.current.open&&ct.current.showModal()},[H]),Ve.useEffect(()=>{try{const I=E2(q.current,{onScore:(Qt,oe,Ee)=>{e(Qt),s(oe),d(Ee)},onBusy:c,onSelect:Qe});V.current=I,I.setSpread(38),j(!0)}catch(I){console.error(I),P("Не удалось открыть 3D-сцену. Попробуйте обновить страницу.")}return()=>{V.current?.dispose(),K.current?.dispose()}},[]),Ve.useEffect(()=>{K.current?.mute(S)},[S]);async function ue(){return K.current??=new D2,await K.current.wake(),K.current.mute(yt.current.muted),K.current}async function Be(){const I=++$t.current;if(U.current++,Gt.current){Gt.current=!1,K.current?.stop(),C(!1),z(null);return}Gt.current=!0;try{const Qt=await ue();if($t.current!==I)return;Qt.start(()=>yt.current,oe=>{M(oe.phrase),z(oe)}),C(!0)}catch{if($t.current!==I)return;K.current?.stop(),Gt.current=!1,C(!1),z(null),P("Браузеру не удалось включить звук.")}}function Ne(I){p(Math.max(50,Math.min(180,I)))}function Te(I){y(Qt=>Qt.map((oe,Ee)=>I===Ee?!oe:oe))}function ie(I){K.current?.timer?K.current.jump(I):M(I)}function Qe(I){E({row:I.row,col:I.col}),W(I),V.current?.setFocus(I)}function ke(I){ut(Qt=>({...Qt,[H.key]:{...Qt[H.key],...I}}))}function nn(I,Qt){const oe=qx(h,H.row,H.pattern);it(Ee=>{const It=Ee[oe]??kx(h,H.row,H.pattern);return{...Ee,[oe]:It.map((Ie,te)=>te===I?Qt:Ie)}})}async function fn(){const I=++U.current;try{const Qt=await ue();U.current===I&&ct.current?.open&&Qt.preview(H.row,bt,J,h)}catch{U.current===I&&P("Не удалось воспроизвести фрагмент.")}}function mn(){U.current++,K.current?.stopPreview(),W(null),V.current?.setFocus(null)}return Ve.useEffect(()=>{const I=Qt=>{Z.current?.open||ct.current?.open||Qt.repeat||Qt.metaKey||Qt.ctrlKey||Qt.altKey||["INPUT","BUTTON","SELECT"].includes(Qt.target.tagName)||(Qt.code==="Space"&&(Qt.preventDefault(),Be()),/^[1-3]$/.test(Qt.key)&&ie(Number(Qt.key)-1),Qt.code==="KeyZ"&&V.current?.undo(),Qt.key==="?"&&Z.current?.showModal())};return window.addEventListener("keydown",I),()=>window.removeEventListener("keydown",I)},[]),Et.createElement("main",{"data-mode":h},Et.createElement("section",{className:"studio","aria-label":"Куб и партитура","data-turning":l},Et.createElement("section",{className:"viewport","aria-label":"Интерактивная 3D-сцена"},Et.createElement("div",{className:"rooms","aria-hidden":"true"},Yp.map(I=>Et.createElement("div",{className:"room room--"+I,key:I,"data-active":h===I}))),Et.createElement("div",{className:"stage-label"},Et.createElement("h1",null,Qn[h].name),Et.createElement("p",null,P2[h])),Et.createElement("div",{ref:q,className:"scene",tabIndex:"0",role:"group","aria-label":"Куб. Свайп двумя пальцами по тачпаду или стрелки меняют грань, Shift и стрелка поворачивают слой, Enter открывает партию",onKeyDown:I=>{const Qt={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"}[I.key];I.key==="Enter"&&(I.preventDefault(),Qe(o[O.row][O.col])),Qt&&(I.preventDefault(),I.shiftKey?V.current?.moveScreen(O.row,O.col,Qt):V.current?.rotate(Qt))}},Et.createElement("div",{className:"row-bands","aria-hidden":"true"},Il.map((I,Qt)=>Et.createElement("i",{key:I,className:"r"+Qt})))),Et.createElement("div",{className:"face-controls","aria-label":"Поворот всего куба"},Object.entries(L2).map(([I,Qt])=>Et.createElement("button",{key:I,className:"face-arrow "+I,type:"button","aria-label":"Повернуть куб "+Qt.toLowerCase(),title:Qt,"aria-disabled":l||!N,onClick:()=>V.current?.rotate(I)},Et.createElement(ki,{name:I,size:22})))),!N&&!L&&Et.createElement("div",{className:"loading"},"Собираем куб…"),Et.createElement("div",{className:"scene-bottom"},Et.createElement("div",{className:"edits"},Et.createElement("button",{className:"icon-action",onClick:()=>Z.current.showModal(),"aria-label":"Как играть",title:"Как играть"},Et.createElement(ki,{name:"help",size:16})),Et.createElement("button",{className:"icon-action",disabled:l||i===0,onClick:()=>V.current?.undo(),"aria-label":"Отменить поворот",title:"Отменить поворот · Z"},Et.createElement(ki,{name:"undo",size:16})),Et.createElement("button",{disabled:l,onClick:()=>V.current?.shuffle(),"aria-label":"Перемешать",title:"Перемешать"},Et.createElement(ki,{name:"shuffle",size:16}),Et.createElement("span",null,"Перемешать")))))),Et.createElement("footer",null,Et.createElement("div",{className:"transport"},Et.createElement("div",{className:"transport-controls"},Et.createElement("button",{className:"start "+(T?"playing":""),onClick:Be},Et.createElement(ki,{name:T?"stop":"play",size:18}),T?"Стоп":"Играть"),Et.createElement("div",{className:"tempo"},Et.createElement("button",{className:"tempo-auto","aria-pressed":m==null,"aria-label":"Авто — темп станции",title:"Темп станции. Кнопки − и + задают свой темп.",onClick:()=>p(m==null?J:null)},"Авто"),Et.createElement("div",null,Et.createElement("button",{"aria-label":"Уменьшить темп",disabled:J<=50,onClick:()=>Ne(J-1)},Et.createElement(ki,{name:"minus",size:13})),Et.createElement("output",null,J,Et.createElement("small",null," BPM")),Et.createElement("button",{"aria-label":"Увеличить темп",disabled:J>=180,onClick:()=>Ne(J+1)},Et.createElement(ki,{name:"plus",size:13}))))),Et.createElement("div",{className:"tuning"},Et.createElement("div",{className:"playback-options",role:"group","aria-label":"Режим воспроизведения"},Object.entries(VS).map(([I,Qt])=>Et.createElement("button",{type:"button",key:I,"aria-pressed":I===v,onClick:()=>g(I)},Qt))),Et.createElement("div",{className:"station",role:"status","data-on-air":T},Et.createElement("span",{className:"station-dot","aria-hidden":"true"}),Et.createElement("span",null,Ft,Tt&&Et.createElement("span",{className:"station-next"}," → ",ge))))),Et.createElement("div",{className:"sequence","aria-label":"Партитура видимой грани"},Et.createElement("div",{className:"track-labels"},Il.map((I,Qt)=>Et.createElement("button",{key:I,type:"button",className:"track r"+Qt+(S[Qt]?" muted":""),"aria-pressed":!S[Qt],"aria-label":(S[Qt]?"Включить: ":"Заглушить: ")+I,onClick:()=>Te(Qt)},Et.createElement("i",null),I))),[0,1,2].map(I=>Et.createElement("button",{key:I,"aria-pressed":I===x,"aria-label":(T?"Выбрать фразу ":"Начать с фразы ")+(I+1),className:"phrase "+(I===x?"active":""),onClick:()=>ie(I)},Et.createElement("span",{className:"ph-name"},Et.createElement("i",null),"Фраза ",Wx(I)),Et.createElement("span",{className:"mini-score"},Il.map((Qt,oe)=>Et.createElement("span",{key:Qt,className:"r"+oe+(S[oe]?" muted":""),"data-sticker":o[oe][I].key},Et.createElement(Xx,{pattern:o[oe][I].pattern}),Et.createElement(U2,{row:oe,part:St[oe][I],step:I===x?At:-1})))))))),L&&Et.createElement("div",{className:"error",role:"alert"},L,Et.createElement("button",{onClick:()=>P(""),"aria-label":"Закрыть"},Et.createElement(ki,{name:"close"}))),Et.createElement(I2,{dialog:ct,cell:H,part:bt,change:ke,changeStep:nn,preview:fn,onClose:mn}),Et.createElement("dialog",{ref:Z,onClick:I=>{I.target===Z.current&&Z.current.close()},"aria-labelledby":"guide"},Et.createElement("article",null,Et.createElement("div",{className:"guide-title"},Et.createElement("h2",{id:"guide"},"Как играть"),Et.createElement("button",{onClick:()=>Z.current.close(),"aria-label":"Закрыть"},Et.createElement(ki,{name:"close"}))),Et.createElement("p",null,"В режиме «Радио» куб развивает мотивы передней грани, добавляет аккорды и второй слой ударных. В режиме «Партитура» три фразы звучат по очереди так, как вы их записали."),Et.createElement("p",null,"Поворот и выбор фразы вступают в силу на границе такта. С включённым «Авто» темп следует за жанром. Выбранная фраза становится главным мотивом эфира."),Et.createElement("dl",null,Et.createElement("dt",null,"Сменить грань"),Et.createElement("dd",null,"Проведите двумя пальцами по тачпаду над кубом или нажмите стрелку вокруг куба. У каждой станции свои мелодии, бас, ритм и оформление."),Et.createElement("dt",null,"Повернуть слой"),Et.createElement("dd",null,"Проведите по блоку горизонтально или вертикально. Ряд или столбец повернётся на четверть оборота."),Et.createElement("dt",null,"Настроить партию"),Et.createElement("dd",null,"Нажмите блок. Правка шагов меняет рисунок этого знака в текущей дорожке станции. Громкость и октава закреплены за отдельной наклейкой."),Et.createElement("dt",null,"Клавиатура"),Et.createElement("dd",null,"Пробел запускает музыку, 1–3 выбирают фразу, Z отменяет поворот слоя. В фокусе на кубе стрелки меняют грань, Shift со стрелкой поворачивает выбранный слой, Enter открывает партию.")))))}LE.createRoot(document.getElementById("root")).render(Et.createElement(z2,null));
