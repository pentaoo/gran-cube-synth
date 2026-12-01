(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();function dE(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var xd={exports:{}},de={};var _v;function pE(){if(_v)return de;_v=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),E=Symbol.iterator;function b(D){return D===null||typeof D!="object"?null:(D=E&&D[E]||D["@@iterator"],typeof D=="function"?D:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,M={};function N(D,j,vt){this.props=D,this.context=j,this.refs=M,this.updater=vt||w}N.prototype.isReactComponent={},N.prototype.setState=function(D,j){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,j,"setState")},N.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function z(){}z.prototype=N.prototype;function L(D,j,vt){this.props=D,this.context=j,this.refs=M,this.updater=vt||w}var P=L.prototype=new z;P.constructor=L,x(P,N.prototype),P.isPureReactComponent=!0;var O=Array.isArray;function y(){}var C={H:null,A:null,T:null,S:null},tt=Object.prototype.hasOwnProperty;function X(D,j,vt){var Et=vt.ref;return{$$typeof:o,type:D,key:j,ref:Et!==void 0?Et:null,props:vt}}function Y(D,j){return X(D.type,j,D.props)}function at(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function ft(D){var j={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(vt){return j[vt]})}var k=/\/+/g;function W(D,j){return typeof D=="object"&&D!==null&&D.key!=null?ft(""+D.key):j.toString(36)}function F(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(y,y):(D.status="pending",D.then(function(j){D.status==="pending"&&(D.status="fulfilled",D.value=j)},function(j){D.status==="pending"&&(D.status="rejected",D.reason=j)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function H(D,j,vt,Et,Tt){var Ht=typeof D;(Ht==="undefined"||Ht==="boolean")&&(D=null);var ne=!1;if(D===null)ne=!0;else switch(Ht){case"bigint":case"string":case"number":ne=!0;break;case"object":switch(D.$$typeof){case o:case e:ne=!0;break;case v:return ne=D._init,H(ne(D._payload),j,vt,Et,Tt)}}if(ne)return Tt=Tt(D),ne=Et===""?"."+W(D,0):Et,O(Tt)?(vt="",ne!=null&&(vt=ne.replace(k,"$&/")+"/"),H(Tt,j,vt,"",function(xe){return xe})):Tt!=null&&(at(Tt)&&(Tt=Y(Tt,vt+(Tt.key==null||D&&D.key===Tt.key?"":(""+Tt.key).replace(k,"$&/")+"/")+ne)),j.push(Tt)),1;ne=0;var yt=Et===""?".":Et+":";if(O(D))for(var Gt=0;Gt<D.length;Gt++)Et=D[Gt],Ht=yt+W(Et,Gt),ne+=H(Et,j,vt,Ht,Tt);else if(Gt=b(D),typeof Gt=="function")for(D=Gt.call(D),Gt=0;!(Et=D.next()).done;)Et=Et.value,Ht=yt+W(Et,Gt++),ne+=H(Et,j,vt,Ht,Tt);else if(Ht==="object"){if(typeof D.then=="function")return H(F(D),j,vt,Et,Tt);throw j=String(D),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return ne}function ct(D,j,vt){if(D==null)return D;var Et=[],Tt=0;return H(D,Et,"","",function(Ht){return j.call(vt,Ht,Tt++)}),Et}function et(D){if(D._status===-1){var j=D._result,vt=j();vt.then(function(Et){(D._status===0||D._status===-1)&&(D._status=1,D._result=Et,vt.status===void 0&&(vt.status="fulfilled",vt.value=Et))},function(Et){(D._status===0||D._status===-1)&&(D._status=2,D._result=Et,vt.status===void 0&&(vt.status="rejected",vt.reason=Et))}),D._status===-1&&(D._status=0,D._result=vt)}if(D._status===1)return D._result.default;throw D._result}var ut=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function St(D){var j=C.T,vt={};vt.types=j!==null?j.types:null,C.T=vt;try{var Et=D(),Tt=C.S;Tt!==null&&Tt(vt,Et),typeof Et=="object"&&Et!==null&&typeof Et.then=="function"&&Et.then(y,ut)}catch(Ht){ut(Ht)}finally{j!==null&&vt.types!==null&&(j.types=vt.types),C.T=j}}function Wt(D){var j=C.T;if(j!==null){var vt=j.types;vt===null?j.types=[D]:vt.indexOf(D)===-1&&vt.push(D)}else St(Wt.bind(null,D))}var ae={map:ct,forEach:function(D,j,vt){ct(D,function(){j.apply(this,arguments)},vt)},count:function(D){var j=0;return ct(D,function(){j++}),j},toArray:function(D){return ct(D,function(j){return j})||[]},only:function(D){if(!at(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return de.Activity=_,de.Children=ae,de.Component=N,de.Fragment=i,de.Profiler=u,de.PureComponent=L,de.StrictMode=r,de.Suspense=m,de.ViewTransition=S,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,de.__COMPILER_RUNTIME={__proto__:null,c:function(D){return C.H.useMemoCache(D)}},de.addTransitionType=Wt,de.cache=function(D){return function(){return D.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(D,j,vt){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var Et=x({},D.props),Tt=D.key;if(j!=null)for(Ht in j.key!==void 0&&(Tt=""+j.key),j)!tt.call(j,Ht)||Ht==="key"||Ht==="__self"||Ht==="__source"||Ht==="ref"&&j.ref===void 0||(Et[Ht]=j[Ht]);var Ht=arguments.length-2;if(Ht===1)Et.children=vt;else if(1<Ht){for(var ne=Array(Ht),yt=0;yt<Ht;yt++)ne[yt]=arguments[yt+2];Et.children=ne}return X(D.type,Tt,Et)},de.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},de.createElement=function(D,j,vt){var Et,Tt={},Ht=null;if(j!=null)for(Et in j.key!==void 0&&(Ht=""+j.key),j)tt.call(j,Et)&&Et!=="key"&&Et!=="__self"&&Et!=="__source"&&(Tt[Et]=j[Et]);var ne=arguments.length-2;if(ne===1)Tt.children=vt;else if(1<ne){for(var yt=Array(ne),Gt=0;Gt<ne;Gt++)yt[Gt]=arguments[Gt+2];Tt.children=yt}if(D&&D.defaultProps)for(Et in ne=D.defaultProps,ne)Tt[Et]===void 0&&(Tt[Et]=ne[Et]);return X(D,Ht,Tt)},de.createRef=function(){return{current:null}},de.forwardRef=function(D){return{$$typeof:d,render:D}},de.isValidElement=at,de.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:et}},de.memo=function(D,j){return{$$typeof:p,type:D,compare:j===void 0?null:j}},de.startTransition=St,de.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},de.use=function(D){return C.H.use(D)},de.useActionState=function(D,j,vt){return C.H.useActionState(D,j,vt)},de.useCallback=function(D,j){return C.H.useCallback(D,j)},de.useContext=function(D){return C.H.useContext(D)},de.useDebugValue=function(){},de.useDeferredValue=function(D,j){return C.H.useDeferredValue(D,j)},de.useEffect=function(D,j){return C.H.useEffect(D,j)},de.useEffectEvent=function(D){return C.H.useEffectEvent(D)},de.useId=function(){return C.H.useId()},de.useImperativeHandle=function(D,j,vt){return C.H.useImperativeHandle(D,j,vt)},de.useInsertionEffect=function(D,j){return C.H.useInsertionEffect(D,j)},de.useLayoutEffect=function(D,j){return C.H.useLayoutEffect(D,j)},de.useMemo=function(D,j){return C.H.useMemo(D,j)},de.useOptimistic=function(D,j){return C.H.useOptimistic(D,j)},de.useReducer=function(D,j,vt){return C.H.useReducer(D,j,vt)},de.useRef=function(D){return C.H.useRef(D)},de.useState=function(D){return C.H.useState(D)},de.useSyncExternalStore=function(D,j,vt){return C.H.useSyncExternalStore(D,j,vt)},de.useTransition=function(){return C.H.useTransition()},de.version="19.3.1",de}var vv;function Wp(){return vv||(vv=1,xd.exports=pE()),xd.exports}var Ke=Wp();const wt=dE(Ke);var Md={exports:{}},_l={},yd={exports:{}},Ed={};var Sv;function mE(){return Sv||(Sv=1,(function(o){function e(F,H){var ct=F.length;F.push(H);t:for(;0<ct;){var et=ct-1>>>1,ut=F[et];if(0<u(ut,H))F[et]=H,F[ct]=ut,ct=et;else break t}}function i(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var H=F[0],ct=F.pop();if(ct!==H){F[0]=ct;t:for(var et=0,ut=F.length,St=ut>>>1;et<St;){var Wt=2*(et+1)-1,ae=F[Wt],D=Wt+1,j=F[D];if(0>u(ae,ct))D<ut&&0>u(j,ae)?(F[et]=j,F[D]=ct,et=D):(F[et]=ae,F[Wt]=ct,et=Wt);else if(D<ut&&0>u(j,ct))F[et]=j,F[D]=ct,et=D;else break t}}return H}function u(F,H){var ct=F.sortIndex-H.sortIndex;return ct!==0?ct:F.id-H.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],v=1,_=null,S=3,E=!1,b=!1,w=!1,x=!1,M=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function L(F){for(var H=i(p);H!==null;){if(H.callback===null)r(p);else if(H.startTime<=F)r(p),H.sortIndex=H.expirationTime,e(m,H);else break;H=i(p)}}function P(F){if(w=!1,L(F),!b)if(i(m)!==null)b=!0,O||(O=!0,at());else{var H=i(p);H!==null&&W(P,H.startTime-F)}}var O=!1,y=-1,C=5,tt=-1;function X(){return x?!0:!(o.unstable_now()-tt<C)}function Y(){if(x=!1,O){var F=o.unstable_now();tt=F;var H=!0;try{t:{b=!1,w&&(w=!1,N(y),y=-1),E=!0;var ct=S;try{e:{for(L(F),_=i(m);_!==null&&!(_.expirationTime>F&&X());){var et=_.callback;if(typeof et=="function"){_.callback=null,S=_.priorityLevel;var ut=et(_.expirationTime<=F);if(F=o.unstable_now(),typeof ut=="function"){_.callback=ut,L(F),H=!0;break e}_===i(m)&&r(m),L(F)}else r(m);_=i(m)}if(_!==null)H=!0;else{var St=i(p);St!==null&&W(P,St.startTime-F),H=!1}}break t}finally{_=null,S=ct,E=!1}H=void 0}}finally{H?at():O=!1}}}var at;if(typeof z=="function")at=function(){z(Y)};else if(typeof MessageChannel<"u"){var ft=new MessageChannel,k=ft.port2;ft.port1.onmessage=Y,at=function(){k.postMessage(null)}}else at=function(){M(Y,0)};function W(F,H){y=M(function(){F(o.unstable_now())},H)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(F){F.callback=null},o.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<F?Math.floor(1e3/F):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(F){switch(S){case 1:case 2:case 3:var H=3;break;default:H=S}var ct=S;S=H;try{return F()}finally{S=ct}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(F,H){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var ct=S;S=F;try{return H()}finally{S=ct}},o.unstable_scheduleCallback=function(F,H,ct){var et=o.unstable_now();switch(typeof ct=="object"&&ct!==null?(ct=ct.delay,ct=typeof ct=="number"&&0<ct?et+ct:et):ct=et,F){case 1:var ut=-1;break;case 2:ut=250;break;case 5:ut=1073741823;break;case 4:ut=1e4;break;default:ut=5e3}return ut=ct+ut,F={id:v++,callback:H,priorityLevel:F,startTime:ct,expirationTime:ut,sortIndex:-1},ct>et?(F.sortIndex=ct,e(p,F),i(m)===null&&F===i(p)&&(w?(N(y),y=-1):w=!0,W(P,ct-et))):(F.sortIndex=ut,e(m,F),b||E||(b=!0,O||(O=!0,at()))),F},o.unstable_shouldYield=X,o.unstable_wrapCallback=function(F){var H=S;return function(){var ct=S;S=H;try{return F.apply(this,arguments)}finally{S=ct}}}})(Ed)),Ed}var xv;function gE(){return xv||(xv=1,yd.exports=mE()),yd.exports}var Td={exports:{}},Fn={};var Mv;function _E(){if(Mv)return Fn;Mv=1;var o=Wp();function e(v){var _="https://react.dev/errors/"+v;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)_+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,_,S){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:E==null?null:E===h?h:""+E,children:v,containerInfo:_,implementation:S}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,_){if(v==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Fn.browser=function(v){return{$$typeof:f,_reason:v}},Fn.createPortal=function(v,_){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return d(v,_,null,S)},Fn.flushSync=function(v){var _=m.T,S=r.p;try{if(m.T=null,r.p=2,v)return v()}finally{m.T=_,r.p=S,r.d.f()}},Fn.preconnect=function(v,_){typeof v=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,r.d.C(v,_))},Fn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Fn.preinit=function(v,_){if(typeof v=="string"&&_&&typeof _.as=="string"){var S=_.as,E=p(S,_.crossOrigin),b=typeof _.integrity=="string"?_.integrity:void 0,w=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;S==="style"?r.d.S(v,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:E,integrity:b,fetchPriority:w}):S==="script"&&r.d.X(v,{crossOrigin:E,integrity:b,fetchPriority:w,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Fn.preinitModule=function(v,_){if(typeof v=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var S=p(_.as,_.crossOrigin);r.d.M(v,{crossOrigin:S,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&r.d.M(v)},Fn.preload=function(v,_){if(typeof v=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var S=_.as,E=p(S,_.crossOrigin);r.d.L(v,S,{crossOrigin:E,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Fn.preloadModule=function(v,_){if(typeof v=="string")if(_){var S=p(_.as,_.crossOrigin);r.d.m(v,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:S,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else r.d.m(v)},Fn.requestFormReset=function(v){r.d.r(v)},Fn.unstable_batchedUpdates=function(v,_){return v(_)},Fn.useFormState=function(v,_,S){return m.H.useFormState(v,_,S)},Fn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Fn.version="19.3.1",Fn}var yv;function vE(){if(yv)return Td.exports;yv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Td.exports=_E(),Td.exports}var Ev;function SE(){if(Ev)return _l;Ev=1;var o=gE(),e=Wp(),i=vE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return m(l),t;if(c===s)return m(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var g=!1,A=l.child;A;){if(A===a){g=!0,a=l,s=c;break}if(A===s){g=!0,s=l,a=c;break}A=A.sibling}if(!g){for(A=c.child;A;){if(A===a){g=!0,a=c,s=l;break}if(A===s){g=!0,s=c,a=l;break}A=A.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=S(t);return a===null||w(n,t,a.child,{foundSelf:!1}),n}function w(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&w(t,n,a.child,s))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var M=null,N=null;function z(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function L(t,n,a){return t===a?(N=t,!1):t===n?(N!==null&&(M=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var y=Object.assign,C=Symbol.for("react.element"),tt=Symbol.for("react.transitional.element"),X=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),at=Symbol.for("react.strict_mode"),ft=Symbol.for("react.profiler"),k=Symbol.for("react.consumer"),W=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),ct=Symbol.for("react.suspense_list"),et=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),St=Symbol.for("react.activity"),Wt=Symbol.for("react.legacy_hidden"),ae=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),vt=Symbol.iterator;function Et(t){return t===null||typeof t!="object"?null:(t=vt&&t[vt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Ht(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Y:return"Fragment";case ft:return"Profiler";case at:return"StrictMode";case H:return"Suspense";case ct:return"SuspenseList";case St:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case X:return"Portal";case W:return t.displayName||"Context";case k:return(t._context.displayName||"Context")+".Consumer";case F:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case et:return n=t.displayName||null,n!==null?n:Ht(t.type)||"Memo";case ut:n=t._payload,t=t._init;try{return Ht(t(n))}catch{}}return null}var ne=Array.isArray,yt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe={pending:!1,data:null,method:null,action:null},Rt=[],Zt=-1;function oe(t){return{current:t}}function he(t){0>Zt||(t.current=Rt[Zt],Rt[Zt]=null,Zt--)}function ie(t,n){Zt++,Rt[Zt]=t.current,t.current=n}var je=oe(null),Ye=oe(null),nn=oe(null),Sn=oe(null);function xn(t,n){switch(ie(nn,n),ie(Ye,t),ie(je,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?A_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=A_(n),t=R_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}he(je),ie(je,t)}function q(){he(je),he(Ye),he(nn)}function bn(t){var n=t.memoizedState;n!==null&&(Ws._currentValue=n.memoizedState,ie(Sn,t)),n=je.current;var a=R_(n,t.type);n!==a&&(ie(Ye,t),ie(je,a))}function Pe(t){Ye.current===t&&(he(je),he(Ye)),Sn.current===t&&(he(Sn),Ws._currentValue=xe)}var ze,J;function Ut(t){if(ze===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ze=n&&n[1]||"",J=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ze+t+J}var Dt=!1;function At(t,n){if(!t||Dt)return"";Dt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var Mt=function(){throw Error()};if(Object.defineProperty(Mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Mt,[])}catch(kt){var Z=kt}Reflect.construct(t,[],Mt)}else{try{Mt.call()}catch(kt){Z=kt}Mt=!1;try{var st=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Mt=!0,new t}finally{Mt&&(st!==void 0?Object.defineProperty(t.prototype,"props",st):delete t.prototype.props)}}}else{try{throw Error()}catch(kt){Z=kt}(Mt=t())&&typeof Mt.catch=="function"&&Mt.catch(function(){})}}catch(kt){if(kt&&Z&&typeof kt.stack=="string")return[kt.stack,Z.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),g=c[0],A=c[1];if(g&&A){var I=g.split(`
`),Q=A.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<Q.length&&!Q[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===Q.length)for(s=I.length-1,l=Q.length-1;1<=s&&0<=l&&I[s]!==Q[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==Q[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==Q[l]){var lt=`
`+I[s].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=s&&0<=l);break}}}finally{Dt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ut(a):""}function U(t,n){switch(t.tag){case 26:case 27:case 5:return Ut(t.type);case 16:return Ut("Lazy");case 13:return t.child!==n&&n!==null?Ut("Suspense Fallback"):Ut("Suspense");case 19:return Ut("SuspenseList");case 0:case 15:return At(t.type,!1);case 11:return At(t.type.render,!1);case 1:return At(t.type,!0);case 31:return Ut("Activity");case 30:return Ut("ViewTransition");default:return""}}function T(t){try{var n="",a=null;do n+=U(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var $=Object.prototype.hasOwnProperty,bt=o.unstable_scheduleCallback,gt=o.unstable_cancelCallback,Nt=o.unstable_shouldYield,Pt=o.unstable_requestPaint,dt=o.unstable_now,mt=o.unstable_getCurrentPriorityLevel,Ot=o.unstable_ImmediatePriority,B=o.unstable_UserBlockingPriority,_t=o.unstable_NormalPriority,pt=o.unstable_LowPriority,Bt=o.unstable_IdlePriority,Lt=o.log,Ft=o.unstable_setDisableYieldValue,ee=null,se=null;function Ct(t){if(typeof Lt=="function"&&Ft(t),se&&typeof se.setStrictMode=="function")try{se.setStrictMode(ee,t)}catch{}}var Qt=Math.clz32?Math.clz32:Be,me=Math.log,qt=Math.LN2;function Be(t){return t>>>=0,t===0?32:31-(me(t)/qt|0)|0}var rn=256,ai=262144,Er=4194304;function Ni(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function as(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var A=s&134217727;return A!==0?(s=A&~c,s!==0?l=Ni(s):(g&=A,g!==0?l=Ni(g):a||(a=A&~t,a!==0&&(l=Ni(a))))):(A=s&~c,A!==0?l=Ni(A):g!==0?l=Ni(g):a||(a=s&~t,a!==0&&(l=Ni(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function za(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function To(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Qt(a),l=1<<s;n|=t[s],a&=~l}return n}function ca(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rs(){var t=Er;return Er<<=1,(Er&62914560)===0&&(Er=4194304),t}function ss(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ba(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function os(t,n,a,s,l,c){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=g&~a;0<a;){var lt=31-Qt(a),Mt=1<<lt;A[lt]=0,I[lt]=-1;var Z=Q[lt];if(Z!==null)for(Q[lt]=null,lt=0;lt<Z.length;lt++){var st=Z[lt];st!==null&&(st.lane&=-536870913)}a&=~Mt}s!==0&&bo(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function bo(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Qt(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Ao(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Qt(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function Fa(t,n){var a=n&-n;return a=(a&42)!==0?1:Ro(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ro(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ls(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Co(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:cv(t.type))}function ql(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Ui=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Ui,Ln="__reactProps$"+Ui,R="__reactContainer$"+Ui,G="__reactEvents$"+Ui,ht="__reactListeners$"+Ui,it="__reactHandles$"+Ui,rt="__reactResources$"+Ui,It="__reactMarker$"+Ui,Kt="__reactLoad$"+Ui;function zt(t){delete t[Mn],delete t[Ln],delete t[ht],delete t[it]}function Xt(t){var n;if(n=t[Mn])return n;for(var a=t.parentNode;a;){if(n=a[R]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=k_(t);t!==null;){if(a=t[Mn])return a;t=k_(t)}return n}t=a,a=t.parentNode}return null}function jt(t){if(t=t[Mn]||t[R]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function le(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ge(t){var n=t[rt];return n||(n=t[rt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Vt(t){t[It]=!0}function Ee(t){t[Kt]=void 0}var sn=new Set,Ve={};function Ne(t,n){on(t,n),on(t+"Capture",n)}function on(t,n){for(Ve[t]=n,t=0;t<n.length;t++)sn.add(n[t])}var $t=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},Le={};function fa(t){return $.call(Le,t)?!0:$.call(An,t)?!1:$t.test(t)?Le[t]=!0:(An[t]=!0,!1)}var ce=!1;function Tr(){var t=ce;return ce=!1,t}function ri(t,n,a){if(fa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function _i(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function _e(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function Fe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function en(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function cn(t){if(!t._valueTracker){var n=Jn(t)?"checked":"value";t._valueTracker=en(t,n,""+t[n])}}function vi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Jn(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Yl=/[\n"\\]/g;function Si(t){return t.replace(Yl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Qc(t,n,a,s,l,c,g,A){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Fe(n)):t.value!==""+Fe(n)&&(t.value=""+Fe(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Jc(t,Fe(t.value)):Jc(t,Fe(n)):a!=null?Jc(t,Fe(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+Fe(A):t.removeAttribute("name")}function mm(t,n,a,s,l,c,g,A){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){cn(t);return}a=a!=null?""+Fe(a):"",n=n!=null?""+Fe(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=A?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),cn(t)}function Jc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function us(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+Fe(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function gm(t,n,a){if(n!=null&&(n=""+Fe(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Fe(a):""}function _m(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(ne(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=Fe(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),cn(t)}function cs(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Px=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Px.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Sm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ce=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(vm(t,l,s),ce=!0)}else for(var c in n)n.hasOwnProperty(c)&&vm(t,c,n[c])}function jc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ix=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zl(t){return zx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Wi(){}var $c=null;function tf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var fs=null,hs=null;function xm(t){var n=jt(t);if(n&&(t=n.stateNode)){var a=t[Ln]||null;t:switch(t=n.stateNode,n.type){case"input":if(Qc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Si(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Ln]||null;if(!l)throw Error(r(90));Qc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&vi(s)}break t;case"textarea":gm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&us(t,!!a.multiple,n,!1)}}}var ef=!1;function Mm(t,n,a){if(ef)return t(n,a);ef=!0;try{var s=t(n);return s}finally{if(ef=!1,(fs!==null||hs!==null)&&(Zu(),fs&&(n=fs,t=hs,hs=fs=null,xm(n),t)))for(n=0;n<t.length;n++)xm(t[n])}}function wo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ln]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nf=!1;if(ha)try{var Do={};Object.defineProperty(Do,"passive",{get:function(){nf=!0}}),window.addEventListener("test",Do,Do),window.removeEventListener("test",Do,Do)}catch{nf=!1}var Ha=null,af=null,Kl=null;function ym(){if(Kl)return Kl;var t,n=af,a=n.length,s,l="value"in Ha?Ha.value:Ha.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===l[c-s];s++);return Kl=l.slice(t,1<s?1-s:void 0)}function Ql(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Jl(){return!0}function Em(){return!1}function Wn(t){function n(a,s,l,c,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(c):c[A]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Jl:Em,this.isPropagationStopped=Em,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),n}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jl=Wn(Ga),No=y({},Ga,{view:0,detail:0}),Bx=Wn(No),rf,sf,Uo,$l=y({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Uo&&(Uo&&t.type==="mousemove"?(rf=t.screenX-Uo.screenX,sf=t.screenY-Uo.screenY):sf=rf=0,Uo=t),rf)},movementY:function(t){return"movementY"in t?t.movementY:sf}}),Tm=Wn($l),Fx=y({},$l,{dataTransfer:0}),Hx=Wn(Fx),Gx=y({},No,{relatedTarget:0}),of=Wn(Gx),Vx=y({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),Xx=Wn(Vx),kx=y({},Ga,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Wx=Wn(kx),qx=y({},Ga,{data:0}),bm=Wn(qx),Yx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Kx[t])?!!n[t]:!1}function lf(){return Qx}var Jx=y({},No,{key:function(t){if(t.key){var n=Yx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Zx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lf,charCode:function(t){return t.type==="keypress"?Ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),jx=Wn(Jx),$x=y({},$l,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Am=Wn($x),tM=y({},Ga,{submitter:0}),eM=Wn(tM),nM=y({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lf}),iM=Wn(nM),aM=y({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),rM=Wn(aM),sM=y({},$l,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),oM=Wn(sM),lM=y({},Ga,{newState:0,oldState:0,source:0}),uM=Wn(lM),cM=[9,13,27,32],uf=ha&&"CompositionEvent"in window,Lo=null;ha&&"documentMode"in document&&(Lo=document.documentMode);var fM=ha&&"TextEvent"in window&&!Lo,Rm=ha&&(!uf||Lo&&8<Lo&&11>=Lo),Cm=" ",wm=!1;function Dm(t,n){switch(t){case"keyup":return cM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ds=!1;function hM(t,n){switch(t){case"compositionend":return Nm(n);case"keypress":return n.which!==32?null:(wm=!0,Cm);case"textInput":return t=n.data,t===Cm&&wm?null:t;default:return null}}function dM(t,n){if(ds)return t==="compositionend"||!uf&&Dm(t,n)?(t=ym(),Kl=af=Ha=null,ds=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Rm&&n.locale!=="ko"?null:n.data;default:return null}}var pM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Um(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!pM[t.type]:n==="textarea"}function Lm(t,n,a,s){fs?hs?hs.push(s):hs=[s]:fs=s,n=tc(n,"onChange"),0<n.length&&(a=new jl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Oo=null,Po=null;function mM(t){x_(t,0)}function tu(t){var n=le(t);if(vi(n))return t}function Om(t,n){if(t==="change")return n}var Pm=!1;if(ha){var cf;if(ha){var ff="oninput"in document;if(!ff){var Im=document.createElement("div");Im.setAttribute("oninput","return;"),ff=typeof Im.oninput=="function"}cf=ff}else cf=!1;Pm=cf&&(!document.documentMode||9<document.documentMode)}function zm(){Oo&&(Oo.detachEvent("onpropertychange",Bm),Po=Oo=null)}function Bm(t){if(t.propertyName==="value"&&tu(Po)){var n=[];Lm(n,Po,t,tf(t)),Mm(mM,n)}}function gM(t,n,a){t==="focusin"?(zm(),Oo=n,Po=a,Oo.attachEvent("onpropertychange",Bm)):t==="focusout"&&zm()}function _M(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return tu(Po)}function vM(t,n){if(t==="click")return tu(n)}function SM(t,n){if(t==="input"||t==="change")return tu(n)}function xM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var si=typeof Object.is=="function"?Object.is:xM;function Io(t,n){if(si(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!$.call(n,l)||!si(t[l],n[l]))return!1}return!0}function hf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Fm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Hm(t,n){var a=Fm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Fm(a)}}function Gm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Gm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Vm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=hf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=hf(t.document)}return n}function df(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var MM=ha&&"documentMode"in document&&11>=document.documentMode,ps=null,pf=null,zo=null,mf=!1;function Xm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;mf||ps==null||ps!==hf(s)||(s=ps,"selectionStart"in s&&df(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),zo&&Io(zo,s)||(zo=s,s=tc(pf,"onSelect"),0<s.length&&(n=new jl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ps)))}function br(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ms={animationend:br("Animation","AnimationEnd"),animationiteration:br("Animation","AnimationIteration"),animationstart:br("Animation","AnimationStart"),transitionrun:br("Transition","TransitionRun"),transitionstart:br("Transition","TransitionStart"),transitioncancel:br("Transition","TransitionCancel"),transitionend:br("Transition","TransitionEnd")},gf={},km={};ha&&(km=document.createElement("div").style,"AnimationEvent"in window||(delete ms.animationend.animation,delete ms.animationiteration.animation,delete ms.animationstart.animation),"TransitionEvent"in window||delete ms.transitionend.transition);function Ar(t){if(gf[t])return gf[t];if(!ms[t])return t;var n=ms[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in km)return gf[t]=n[a];return t}var Wm=Ar("animationend"),qm=Ar("animationiteration"),Ym=Ar("animationstart"),yM=Ar("transitionrun"),EM=Ar("transitionstart"),TM=Ar("transitioncancel"),Zm=Ar("transitionend"),Km=new Map,_f="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_f.push("scrollEnd");function Li(t,n){Km.set(t,n),Ne(n,[t])}var bM=0;function da(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=zi.identifierPrefix;var a=bM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Qm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ps;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function pa(t,n){return t=Qm(t),n=Qm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var eu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},xi=[],gs=0,vf=0;function nu(){for(var t=gs,n=vf=gs=0;n<t;){var a=xi[n];xi[n++]=null;var s=xi[n];xi[n++]=null;var l=xi[n];xi[n++]=null;var c=xi[n];if(xi[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}c!==0&&Jm(a,l,c)}}function iu(t,n,a,s){xi[gs++]=t,xi[gs++]=n,xi[gs++]=a,xi[gs++]=s,vf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Sf(t,n,a,s){return iu(t,n,a,s),au(t)}function Rr(t,n){return iu(t,null,null,n),au(t)}function Jm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Qt(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function au(t){if(50<rl)throw rl=0,Yu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var _s={};function AM(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,s){return new AM(t,n,a,s)}function xf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ma(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function jm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function ru(t,n,a,s,l,c){var g=0;if(s=t,typeof s=="function")xf(s)&&(g=1);else if(typeof s=="string")g=tE(t,a,je.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case St:return t=jn(31,a,n,l),t.elementType=St,t.lanes=c,t;case Y:return Cr(a.children,l,c,n);case at:g=8,l|=24;break;case ft:return t=jn(12,a,n,l|2),t.elementType=ft,t.lanes=c,t;case H:return t=jn(13,a,n,l),t.elementType=H,t.lanes=c,t;case ct:return t=jn(19,a,n,l),t.elementType=ct,t.lanes=c,t;case Wt:case D:return t=l|32,t=jn(30,a,n,t),t.elementType=D,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case W:g=10;break t;case k:g=9;break t;case F:g=11;break t;case et:g=14;break t;case ut:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=jn(g,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function Cr(t,n,a,s){return t=jn(7,t,s,n),t.lanes=a,t}function Mf(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function $m(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function yf(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var tg=new WeakMap;function Mi(t,n){if(typeof t=="object"&&t!==null){var a=tg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:T(n)},tg.set(t,n),n)}return{value:t,source:n,stack:T(n)}}var vs=[],Ss=0,su=null,Bo=0,yi=[],Ei=0,Va=null,qi=1,Yi="";function ga(t,n){vs[Ss++]=Bo,vs[Ss++]=su,su=t,Bo=n}function eg(t,n,a){yi[Ei++]=qi,yi[Ei++]=Yi,yi[Ei++]=Va,Va=t;var s=qi;t=Yi;var l=32-Qt(s)-1;s&=~(1<<l),a+=1;var c=32-Qt(n)+l;if(30<c){var g=l-l%5;c=(s&(1<<g)-1).toString(32),s>>=g,l-=g,qi=1<<32-Qt(n)+l|a<<l|s,Yi=c+t}else qi=1<<c|a<<l|s,Yi=t}function ou(t){t.return!==null&&(ga(t,1),eg(t,1,0))}function Ef(t){for(;t===su;)su=vs[--Ss],vs[Ss]=null,Bo=vs[--Ss],vs[Ss]=null;for(;t===Va;)Va=yi[--Ei],yi[Ei]=null,Yi=yi[--Ei],yi[Ei]=null,qi=yi[--Ei],yi[Ei]=null}function ng(t,n){yi[Ei++]=qi,yi[Ei++]=Yi,yi[Ei++]=Va,qi=n.id,Yi=n.overflow,Va=t}var Rn=null,$e=null,Te=!1,Xa=null,Ti=!1,Tf=Error(r(519));function ka(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fo(Mi(n,t)),Tf}function ig(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Mn]=t,n[Ln]=s,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<ol.length;a++)Ae(ol[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),mm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),_m(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||T_(n.textContent,a)?(s.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),s.onScroll!=null&&Ae("scroll",n),s.onScrollEnd!=null&&Ae("scrollend",n),s.onClick!=null&&(n.onclick=Wi),n=!0):n=!1,n||ka(t,!0)}function lu(t){for(Rn=t.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:Rn=Rn.return}}function xs(t){if(t!==Rn)return!1;if(!Te)return lu(t),Te=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||td(t.type,t.memoizedProps)),a=!a),a&&$e&&ka(t),lu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));$e=X_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));$e=X_(t)}else n===27?(n=$e,sr(t.type)?(t=ud,ud=null,$e=t):$e=n):$e=Rn?Ai(t.stateNode.nextSibling):null;return!0}function wr(){$e=Rn=null,Te=!1}function bf(){var t=Xa;return t!==null&&(ei===null?ei=t:ei.push.apply(ei,t),Xa=null),t}function Fo(t){Xa===null?Xa=[t]:Xa.push(t)}var Af=oe(null),Dr=null,_a=null;function Wa(t,n,a){ie(Af,n._currentValue),n._currentValue=a}function va(t){t._currentValue=Af.current,he(Af)}function uu(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Rf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var A=c;c=l;for(var I=0;I<n.length;I++)if(A.context===n[I]){c.lanes|=a,A=c.alternate,A!==null&&(A.lanes|=a),uu(c.return,a,t),s||(g=null);break t}c=A.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),uu(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),uu(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Nr(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var A=l.type;si(l.pendingProps.value,g.value)||(t!==null?t.push(A):t=[A])}}else if(l===Sn.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ws):t=[Ws])}l=l.return}return t!==null&&Rf(n,t,a,s),n.flags|=262144,t!==null}function cu(t){for(t=t.firstContext;t!==null;){if(!si(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ur(t){Dr=t,_a=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function On(t){return ag(Dr,t)}function fu(t,n){return Dr===null&&Ur(t),ag(t,n)}function ag(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},_a===null){if(t===null)throw Error(r(308));_a=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else _a=_a.next=n;return a}var RM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},CM=o.unstable_scheduleCallback,wM=o.unstable_NormalPriority,pn={$$typeof:W,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Cf(){return{controller:new RM,data:new Map,refCount:0}}function Ho(t){t.refCount--,t.refCount===0&&CM(wM,function(){t.controller.abort()})}function rg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Go=null;function DM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Vo=null,wf=0,Lr=0,Ms=null;function NM(t,n){if(Vo===null){var a=Vo=[];wf=0,Lr=Wh(),Ms={status:"pending",value:void 0,then:function(s){a.push(s)}}}return wf++,n.then(sg,sg),n}function sg(){if(--wf===0&&(Go=null,Vo!==null)){Ms!==null&&(Ms.status="fulfilled");var t=Vo;Vo=null,Lr=0,Ms=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function UM(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var og=yt.S;yt.S=function(t,n){if($0=dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&NM(t,n),Go!==null)for(var a=Fs;a!==null;)rg(a,Go),a=a.next;if(a=t.types,a!==null){for(var s=Fs;s!==null;)rg(s,a),s=s.next;if(Lr!==0){s=Go,s===null&&(s=Go=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}og!==null&&og(t,n)};var Or=oe(null);function Df(){var t=Or.current;return t!==null?t:Qe.pooledCache}function hu(t,n){n===null?ie(Or,Or.current):ie(Or,n.pool)}function lg(){var t=Df();return t===null?null:{parent:pn._currentValue,pool:t}}var ys=Error(r(460)),Nf=Error(r(474)),du=Error(r(542)),pu={then:function(){}};function ug(t){return t=t.status,t==="fulfilled"||t==="rejected"}function cg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Wi,Wi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,hg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Wi,Wi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,hg(t),t}throw Ir=n,ys}}function Pr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ir=a,ys):a}}var Ir=null;function fg(){if(Ir===null)throw Error(r(459));var t=Ir;return Ir=null,t}function hg(t){if(t===ys||t===du)throw Error(r(483))}var Es=null,Xo=0;function mu(t){var n=Xo;return Xo+=1,Es===null&&(Es=[]),cg(Es,t,n)}function qa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function gu(t,n){throw n.$$typeof===C?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function dg(t){function n(K,V){if(t){var nt=K.deletions;nt===null?(K.deletions=[V],K.flags|=16):nt.push(V)}}function a(K,V){if(!t)return null;for(;V!==null;)n(K,V),V=V.sibling;return null}function s(K){for(var V=new Map;K!==null;)K.key===null?V.set(K.index,K):V.set(K.key,K),K=K.sibling;return V}function l(K,V){return K=ma(K,V),K.index=0,K.sibling=null,K}function c(K,V,nt){return K.index=nt,t?(nt=K.alternate,nt!==null?(nt=nt.index,nt<V?(K.flags|=2,V):nt):(K.flags|=134217730,V)):(K.flags|=1048576,V)}function g(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function A(K,V,nt,xt){return V===null||V.tag!==6?(V=Mf(nt,K.mode,xt),V.return=K,V):(V=l(V,nt),V.return=K,V)}function I(K,V,nt,xt){var Jt=nt.type;return Jt===Y?(K=lt(K,V,nt.props.children,xt,nt.key),qa(K,nt),K):V!==null&&(V.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===ut&&Pr(Jt)===V.type)?(V=l(V,nt.props),qa(V,nt),V.return=K,V):(V=ru(nt.type,nt.key,nt.props,null,K.mode,xt),qa(V,nt),V.return=K,V)}function Q(K,V,nt,xt){return V===null||V.tag!==4||V.stateNode.containerInfo!==nt.containerInfo||V.stateNode.implementation!==nt.implementation?(V=yf(nt,K.mode,xt),V.return=K,V):(V=l(V,nt.children||[]),V.return=K,V)}function lt(K,V,nt,xt,Jt){return V===null||V.tag!==7?(V=Cr(nt,K.mode,xt,Jt),V.return=K,V):(V=l(V,nt),V.return=K,V)}function Mt(K,V,nt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Mf(""+V,K.mode,nt),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case tt:return nt=ru(V.type,V.key,V.props,null,K.mode,nt),qa(nt,V),nt.return=K,nt;case X:return V=yf(V,K.mode,nt),V.return=K,V;case ut:return V=Pr(V),Mt(K,V,nt)}if(ne(V)||Et(V))return V=Cr(V,K.mode,nt,null),V.return=K,V;if(typeof V.then=="function")return Mt(K,mu(V),nt);if(V.$$typeof===W)return Mt(K,fu(K,V),nt);gu(K,V)}return null}function Z(K,V,nt,xt){var Jt=V!==null?V.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Jt!==null?null:A(K,V,""+nt,xt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case tt:return nt.key===Jt?I(K,V,nt,xt):null;case X:return nt.key===Jt?Q(K,V,nt,xt):null;case ut:return nt=Pr(nt),Z(K,V,nt,xt)}if(ne(nt)||Et(nt))return Jt!==null?null:lt(K,V,nt,xt,null);if(typeof nt.then=="function")return Z(K,V,mu(nt),xt);if(nt.$$typeof===W)return Z(K,V,fu(K,nt),xt);gu(K,nt)}return null}function st(K,V,nt,xt,Jt){if(typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint")return K=K.get(nt)||null,A(V,K,""+xt,Jt);if(typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case tt:return K=K.get(xt.key===null?nt:xt.key)||null,I(V,K,xt,Jt);case X:return K=K.get(xt.key===null?nt:xt.key)||null,Q(V,K,xt,Jt);case ut:return xt=Pr(xt),st(K,V,nt,xt,Jt)}if(ne(xt)||Et(xt))return K=K.get(nt)||null,lt(V,K,xt,Jt,null);if(typeof xt.then=="function")return st(K,V,nt,mu(xt),Jt);if(xt.$$typeof===W)return st(K,V,nt,fu(V,xt),Jt);gu(V,xt)}return null}function kt(K,V,nt,xt){for(var Jt=null,De=null,re=V,ue=V=0,_n=null;re!==null&&ue<nt.length;ue++){re.index>ue?(_n=re,re=null):_n=re.sibling;var Oe=Z(K,re,nt[ue],xt);if(Oe===null){re===null&&(re=_n);break}t&&re&&Oe.alternate===null&&n(K,re),V=c(Oe,V,ue),De===null?Jt=Oe:De.sibling=Oe,De=Oe,re=_n}if(ue===nt.length)return a(K,re),Te&&ga(K,ue),Jt;if(re===null){for(;ue<nt.length;ue++)re=Mt(K,nt[ue],xt),re!==null&&(V=c(re,V,ue),De===null?Jt=re:De.sibling=re,De=re);return Te&&ga(K,ue),Jt}for(re=s(re);ue<nt.length;ue++)_n=st(re,K,ue,nt[ue],xt),_n!==null&&(t&&(Oe=_n.alternate,Oe!==null&&re.delete(Oe.key===null?ue:Oe.key)),V=c(_n,V,ue),De===null?Jt=_n:De.sibling=_n,De=_n);return t&&re.forEach(function(fr){return n(K,fr)}),Te&&ga(K,ue),Jt}function te(K,V,nt,xt){if(nt==null)throw Error(r(151));for(var Jt=null,De=null,re=V,ue=V=0,_n=null,Oe=nt.next();re!==null&&!Oe.done;ue++,Oe=nt.next()){re.index>ue?(_n=re,re=null):_n=re.sibling;var fr=Z(K,re,Oe.value,xt);if(fr===null){re===null&&(re=_n);break}t&&re&&fr.alternate===null&&n(K,re),V=c(fr,V,ue),De===null?Jt=fr:De.sibling=fr,De=fr,re=_n}if(Oe.done)return a(K,re),Te&&ga(K,ue),Jt;if(re===null){for(;!Oe.done;ue++,Oe=nt.next())Oe=Mt(K,Oe.value,xt),Oe!==null&&(V=c(Oe,V,ue),De===null?Jt=Oe:De.sibling=Oe,De=Oe);return Te&&ga(K,ue),Jt}for(re=s(re);!Oe.done;ue++,Oe=nt.next())Oe=st(re,K,ue,Oe.value,xt),Oe!==null&&(t&&(_n=Oe.alternate,_n!==null&&re.delete(_n.key===null?ue:_n.key)),V=c(Oe,V,ue),De===null?Jt=Oe:De.sibling=Oe,De=Oe);return t&&re.forEach(function(hE){return n(K,hE)}),Te&&ga(K,ue),Jt}function Se(K,V,nt,xt){if(typeof nt=="object"&&nt!==null&&nt.type===Y&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case tt:t:{for(var Jt=nt.key;V!==null;){if(V.key===Jt){if(Jt=nt.type,Jt===Y){if(V.tag===7){a(K,V.sibling),xt=l(V,nt.props.children),qa(xt,nt),xt.return=K,K=xt;break t}}else if(V.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===ut&&Pr(Jt)===V.type){a(K,V.sibling),xt=l(V,nt.props),qa(xt,nt),xt.return=K,K=xt;break t}a(K,V);break}else n(K,V);V=V.sibling}nt.type===Y?(xt=Cr(nt.props.children,K.mode,xt,nt.key),qa(xt,nt),xt.return=K,K=xt):(xt=ru(nt.type,nt.key,nt.props,null,K.mode,xt),qa(xt,nt),xt.return=K,K=xt)}return g(K);case X:t:{for(Jt=nt.key;V!==null;){if(V.key===Jt)if(V.tag===4&&V.stateNode.containerInfo===nt.containerInfo&&V.stateNode.implementation===nt.implementation){a(K,V.sibling),xt=l(V,nt.children||[]),xt.return=K,K=xt;break t}else{a(K,V);break}else n(K,V);V=V.sibling}xt=yf(nt,K.mode,xt),xt.return=K,K=xt}return g(K);case ut:return nt=Pr(nt),Se(K,V,nt,xt)}if(ne(nt))return kt(K,V,nt,xt);if(Et(nt)){if(Jt=Et(nt),typeof Jt!="function")throw Error(r(150));return nt=Jt.call(nt),te(K,V,nt,xt)}if(typeof nt.then=="function")return Se(K,V,mu(nt),xt);if(nt.$$typeof===W)return Se(K,V,fu(K,nt),xt);gu(K,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,V!==null&&V.tag===6?(a(K,V.sibling),xt=l(V,nt),xt.return=K,K=xt):(a(K,V),xt=Mf(nt,K.mode,xt),xt.return=K,K=xt),g(K)):a(K,V)}return function(K,V,nt,xt){try{Xo=0;var Jt=Se(K,V,nt,xt);return Es=null,Jt}catch(re){if(re===ys||re===du)throw re;var De=jn(29,re,null,K.mode);return De.lanes=xt,De.return=K,De}}}var zr=dg(!0),pg=dg(!1),Ya=!1;function Uf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ka(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(He&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=au(t),Jm(t,null,a),n}return iu(t,s,n,a),au(t)}function ko(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ao(t,a)}}function Of(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Pf=!1;function Wo(){if(Pf){var t=Ms;if(t!==null)throw t}}function qo(t,n,a,s){Pf=!1;var l=t.updateQueue;Ya=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,A=l.shared.pending;if(A!==null){l.shared.pending=null;var I=A,Q=I.next;I.next=null,g===null?c=Q:g.next=Q,g=I;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,A=lt.lastBaseUpdate,A!==g&&(A===null?lt.firstBaseUpdate=Q:A.next=Q,lt.lastBaseUpdate=I))}if(c!==null){var Mt=l.baseState;g=0,lt=Q=I=null,A=c;do{var Z=A.lane&-536870913,st=Z!==A.lane;if(st?(we&Z)===Z:(s&Z)===Z){Z!==0&&Z===Lr&&(Pf=!0),lt!==null&&(lt=lt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var kt=t,te=A;Z=n;var Se=a;switch(te.tag){case 1:if(kt=te.payload,typeof kt=="function"){Mt=kt.call(Se,Mt,Z);break t}Mt=kt;break t;case 3:kt.flags=kt.flags&-65537|128;case 0:if(kt=te.payload,Z=typeof kt=="function"?kt.call(Se,Mt,Z):kt,Z==null)break t;Mt=y({},Mt,Z);break t;case 2:Ya=!0}}Z=A.callback,Z!==null&&(t.flags|=64,st&&(t.flags|=8192),st=l.callbacks,st===null?l.callbacks=[Z]:st.push(Z))}else st={lane:Z,tag:A.tag,payload:A.payload,callback:A.callback,next:null},lt===null?(Q=lt=st,I=Mt):lt=lt.next=st,g|=Z;if(A=A.next,A===null){if(A=l.shared.pending,A===null)break;st=A,A=st.next,st.next=null,l.lastBaseUpdate=st,l.shared.pending=null}}while(!0);lt===null&&(I=Mt),l.baseState=I,l.firstBaseUpdate=Q,l.lastBaseUpdate=lt,c===null&&(l.shared.lanes=0),nr|=g,t.lanes=g,t.memoizedState=Mt}}function mg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function gg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)mg(a[t],n)}var Qa=oe(null),_u=oe(0);function _g(t,n){t=Ea,ie(_u,t),ie(Qa,n),Ea=t|n.baseLanes}function If(){ie(_u,Ea),ie(Qa,Qa.current)}function zf(){Ea=_u.current,he(Qa),he(_u)}var Pn=oe(null),Gn=null;function Ja(t){var n=t.alternate;ie(In,In.current&1),ie(Pn,t),Gn===null&&(n===null||Qa.current!==null||n.memoizedState!==null)&&(Gn=t)}function Bf(t){ie(In,In.current),ie(Pn,t),Gn===null&&(Gn=t)}function vg(t){t.tag===22?(ie(In,In.current),ie(Pn,t),Gn===null&&(Gn=t)):ja()}function ja(){ie(In,In.current),ie(Pn,Pn.current)}function oi(t){he(Pn),Gn===t&&(Gn=null),he(In)}var In=oe(0);function Yo(t,n){ie(Pn,Pn.current),ie(In,n)}function Ff(t){he(In),he(Pn),Gn===t&&(Gn=null)}function vu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||od(a)||ld(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Sa=0,ve=null,Ze=null,mn=null,Su=!1,Ts=!1,Br=!1,xu=0,Zo=0,bs=null,LM=0;function fn(){throw Error(r(321))}function Hf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!si(t[a],n[a]))return!1;return!0}function Gf(t,n,a,s,l,c){return Sa=c,ve=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=t===null||t.memoizedState===null?e0:n0,Br=!1,c=a(s,l),Br=!1,Ts&&(c=xg(n,a,s,l)),Sg(t),c}function Sg(t){yt.H=Ru;var n=Ze!==null&&Ze.next!==null;if(Sa=0,mn=Ze=ve=null,Su=!1,Zo=0,bs=null,n)throw Error(r(300));t===null||gn||(t=t.dependencies,t!==null&&cu(t)&&(gn=!0))}function xg(t,n,a,s){ve=t;var l=0;do{if(Ts&&(bs=null),Zo=0,Ts=!1,25<=l)throw Error(r(301));if(l+=1,mn=Ze=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}yt.H=GM,c=n(a,s)}while(Ts);return c}function OM(){var t=yt.H,n=t.useState()[0];return n=typeof n.then=="function"?Ko(n):n,t=t.useState()[0],(Ze!==null?Ze.memoizedState:null)!==t&&(ve.flags|=1024),n}function Vf(){var t=xu!==0;return xu=0,t}function Xf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function kf(t){if(Su){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Su=!1}Sa=0,mn=Ze=ve=null,Ts=!1,Zo=xu=0,bs=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?ve.memoizedState=mn=t:mn=mn.next=t,mn}function dn(){if(Ze===null){var t=ve.alternate;t=t!==null?t.memoizedState:null}else t=Ze.next;var n=mn===null?ve.memoizedState:mn.next;if(n!==null)mn=n,Ze=t;else{if(t===null)throw ve.alternate===null?Error(r(467)):Error(r(310));Ze=t,t={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},mn===null?ve.memoizedState=mn=t:mn=mn.next=t}return mn}function Mu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ko(t){var n=Zo;return Zo+=1,bs===null&&(bs=[]),t=cg(bs,t,n),n=ve,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?e0:n0),t}function yu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ko(t);if(t.$$typeof===j)return;if(t.$$typeof===W)return On(t)}throw Error(r(438,String(t)))}function Wf(t){var n=null,a=ve.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ve.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Mu(),ve.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ae;return n.index++,a}function xa(t,n){return typeof n=="function"?n(t):n}function Eu(t){var n=dn();return qf(n,Ze,t)}function qf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var A=g=null,I=null,Q=n,lt=!1;do{var Mt=Q.lane&-536870913;if(Mt!==Q.lane?(we&Mt)===Mt:(Sa&Mt)===Mt){var Z=Q.revertLane;if(Z===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),Mt===Lr&&(lt=!0);else if((Sa&Z)===Z){Q=Q.next,Z===Lr&&(lt=!0);continue}else Mt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(A=I=Mt,g=c):I=I.next=Mt,ve.lanes|=Z,nr|=Z;Mt=Q.action,Br&&a(c,Mt),c=Q.hasEagerState?Q.eagerState:a(c,Mt)}else Z={lane:Mt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(A=I=Z,g=c):I=I.next=Z,ve.lanes|=Mt,nr|=Mt;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?g=c:I.next=A,!si(c,t.memoizedState)&&(gn=!0,lt&&(a=Ms,a!==null)))throw a;t.memoizedState=c,t.baseState=g,t.baseQueue=I,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Yf(t){var n=dn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);si(c,n.memoizedState)||(gn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function Mg(t,n,a){var s=ve,l=dn(),c=Te;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!si((Ze||l).memoizedState,a);if(g&&(l.memoizedState=a,gn=!0),l=l.queue,Qf(Tg.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||mn!==null&&(mn.memoizedState.tag&1)!==0,As(t?9:8,{destroy:void 0},Eg.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));c||(Sa&127)!==0||yg(s,n,a)}return a}function yg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ve.updateQueue,n===null?(n=Mu(),ve.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Eg(t,n,a,s){n.value=a,n.getSnapshot=s,bg(n)&&Ag(t)}function Tg(t,n,a){return a(function(){bg(n)&&Ag(t)})}function bg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!si(t,a)}catch{return!0}}function Ag(t){var n=Rr(t,2);n!==null&&ni(n,t,2)}function Zf(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Br){Ct(!0);try{a()}finally{Ct(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:t},n}function Rg(t,n,a,s){return t.baseState=a,qf(t,Ze,typeof s=="function"?s:xa)}function PM(t,n,a,s,l){if(Au(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};yt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,Cg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Cg(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=yt.T,g={};g.types=c!==null?c.types:null,yt.T=g;try{var A=a(l,s),I=yt.S;I!==null&&I(g,A),wg(t,n,A)}catch(Q){Kf(t,n,Q)}finally{c!==null&&g.types!==null&&(c.types=g.types),yt.T=c}}else try{c=a(l,s),wg(t,n,c)}catch(Q){Kf(t,n,Q)}}function wg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Dg(t,n,s)},function(s){return Kf(t,n,s)}):Dg(t,n,a)}function Dg(t,n,a){n.status="fulfilled",n.value=a,Ng(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Cg(t,a)))}function Kf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Ng(n),n=n.next;while(n!==s)}t.action=null}function Ng(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Ug(t,n){return n}function Lg(t,n){if(Te){var a=Qe.formState;if(a!==null){t:{var s=ve;if(Te){if($e){e:{for(var l=$e,c=Ti;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ai(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){$e=Ai(l.nextSibling),s=l.data==="F!";break t}}ka(s)}s=!1}s&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ug,lastRenderedState:n},a.queue=s,a=jg.bind(null,ve,s),s.dispatch=a,s=Zf(!1),c=eh.bind(null,ve,!1,s.queue),s=qn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=PM.bind(null,ve,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function Og(t){var n=dn();return Pg(n,Ze,t)}function Pg(t,n,a){if(n=qf(t,n,Ug)[0],t=Eu(xa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Ko(n)}catch(g){throw g===ys?du:g}else s=n;n=dn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(ve.flags|=2048,As(9,{destroy:void 0},IM.bind(null,l,a),null)),[s,c,t]}function IM(t,n){t.action=n}function Ig(t){var n=dn(),a=Ze;if(a!==null)return Pg(n,a,t);dn(),n=n.memoizedState,a=dn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function As(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ve.updateQueue,n===null&&(n=Mu(),ve.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function zg(){return dn().memoizedState}function Tu(t,n,a,s){var l=qn();ve.flags|=t,l.memoizedState=As(1|n,{destroy:void 0},a,s===void 0?null:s)}function bu(t,n,a,s){var l=dn();s=s===void 0?null:s;var c=l.memoizedState.inst;Ze!==null&&s!==null&&Hf(s,Ze.memoizedState.deps)?l.memoizedState=As(n,c,a,s):(ve.flags|=t,l.memoizedState=As(1|n,c,a,s))}function Bg(t,n){Tu(8390656,8,t,n)}function Qf(t,n){bu(2048,8,t,n)}function zM(t){ve.flags|=4;var n=ve.updateQueue;if(n===null)n=Mu(),ve.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Fg(t){var n=dn().memoizedState;return zM({ref:n,nextImpl:t}),function(){if((He&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Hg(t,n){return bu(4,2,t,n)}function Gg(t,n){return bu(4,4,t,n)}function Vg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Xg(t,n,a){a=a!=null?a.concat([t]):null,bu(4,4,Vg.bind(null,n,t),a)}function Jf(){}function kg(t,n){var a=dn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Hf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Wg(t,n){var a=dn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Hf(n,s[1]))return s[0];if(s=t(),Br){Ct(!0);try{t()}finally{Ct(!1)}}return a.memoizedState=[s,n],s}function jf(t,n,a){return a===void 0||(Sa&1073741824)!==0&&(we&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=e_(),ve.lanes|=t,nr|=t,a)}function qg(t,n,a,s){return si(a,n)?a:Qa.current!==null?(t=jf(t,a,s),si(t,n)||(gn=!0),t):(Sa&106)===0||(Sa&1073741824)!==0&&(we&261930)===0?(gn=!0,t.memoizedState=a):(t=e_(),ve.lanes|=t,nr|=t,n)}function Yg(t,n,a,s,l){var c=Gt.p;Gt.p=c!==0&&8>c?c:8;var g=yt.T,A={};A.types=g!==null?g.types:null,yt.T=A,eh(t,!1,n,a);try{var I=l(),Q=yt.S;if(Q!==null&&Q(A,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var lt=UM(I,s);Qo(t,n,lt,fi(t))}else Qo(t,n,s,fi(t))}catch(Mt){Qo(t,n,{then:function(){},status:"rejected",reason:Mt},fi())}finally{Gt.p=c,g!==null&&A.types!==null&&(g.types=A.types),yt.T=g}}function BM(){}function $f(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=Zg(t).queue;Yg(t,l,n,xe,a===null?BM:function(){return Kg(t),a(s)})}function Zg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:xe,baseState:xe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:xe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Kg(t){var n=Zg(t);n.next===null&&(n=t.alternate.memoizedState),Qo(t,n.next.queue,{},fi())}function th(){return On(Ws)}function Qg(){return dn().memoizedState}function Jg(){return dn().memoizedState}function FM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=fi();t=Za(a);var s=Ka(n,t,a);s!==null&&(ni(s,n,a),ko(s,n,a)),n={cache:Cf()},t.payload=n;return}n=n.return}}function HM(t,n,a){var s=fi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Au(t)?$g(n,a):(a=Sf(t,n,a,s),a!==null&&(ni(a,t,s),t0(a,n,s)))}function jg(t,n,a){var s=fi();Qo(t,n,a,s)}function Qo(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Au(t))$g(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,A=c(g,a);if(l.hasEagerState=!0,l.eagerState=A,si(A,g))return iu(t,n,l,0),Qe===null&&nu(),!1}catch{}if(a=Sf(t,n,l,s),a!==null)return ni(a,t,s),t0(a,n,s),!0}return!1}function eh(t,n,a,s){if(s={lane:2,revertLane:Wh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Au(t)){if(n)throw Error(r(479))}else n=Sf(t,a,s,2),n!==null&&ni(n,t,2)}function Au(t){var n=t.alternate;return t===ve||n!==null&&n===ve}function $g(t,n){Ts=Su=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function t0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ao(t,a)}}var Ru={readContext:On,use:yu,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useLayoutEffect:fn,useInsertionEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useSyncExternalStore:fn,useId:fn,useHostTransitionStatus:fn,useFormState:fn,useActionState:fn,useOptimistic:fn,useMemoCache:fn,useCacheRefresh:fn,useEffectEvent:fn},e0={readContext:On,use:yu,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:On,useEffect:Bg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Tu(4194308,4,Vg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Tu(4194308,4,t,n)},useInsertionEffect:function(t,n){Tu(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var s=t();if(Br){Ct(!0);try{t()}finally{Ct(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=qn();if(a!==void 0){var l=a(n);if(Br){Ct(!0);try{a(n)}finally{Ct(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=HM.bind(null,ve,t),[s.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=Zf(t);var n=t.queue,a=jg.bind(null,ve,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Jf,useDeferredValue:function(t,n){var a=qn();return jf(a,t,n)},useTransition:function(){var t=Zf(!1);return t=Yg.bind(null,ve,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ve,l=qn();if(Te){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(we&127)!==0||yg(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,Bg(Tg.bind(null,s,c,t),[t]),s.flags|=2048,As(9,{destroy:void 0},Eg.bind(null,s,c,a,n),null),a},useId:function(){var t=qn(),n=Qe.identifierPrefix;if(Te){var a=Yi,s=qi;a=(s&~(1<<32-Qt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=xu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=LM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:th,useFormState:Lg,useActionState:Lg,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=eh.bind(null,ve,!0,a),a.dispatch=n,[t,n]},useMemoCache:Wf,useCacheRefresh:function(){return qn().memoizedState=FM.bind(null,ve)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((He&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},n0={readContext:On,use:yu,useCallback:kg,useContext:On,useEffect:Qf,useImperativeHandle:Xg,useInsertionEffect:Hg,useLayoutEffect:Gg,useMemo:Wg,useReducer:Eu,useRef:zg,useState:function(){return Eu(xa)},useDebugValue:Jf,useDeferredValue:function(t,n){var a=dn();return qg(a,Ze.memoizedState,t,n)},useTransition:function(){var t=Eu(xa)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Ko(t),n]},useSyncExternalStore:Mg,useId:Qg,useHostTransitionStatus:th,useFormState:Og,useActionState:Og,useOptimistic:function(t,n){var a=dn();return Rg(a,Ze,t,n)},useMemoCache:Wf,useCacheRefresh:Jg,useEffectEvent:Fg},GM={readContext:On,use:yu,useCallback:kg,useContext:On,useEffect:Qf,useImperativeHandle:Xg,useInsertionEffect:Hg,useLayoutEffect:Gg,useMemo:Wg,useReducer:Yf,useRef:zg,useState:function(){return Yf(xa)},useDebugValue:Jf,useDeferredValue:function(t,n){var a=dn();return Ze===null?jf(a,t,n):qg(a,Ze.memoizedState,t,n)},useTransition:function(){var t=Yf(xa)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Ko(t),n]},useSyncExternalStore:Mg,useId:Qg,useHostTransitionStatus:th,useFormState:Ig,useActionState:Ig,useOptimistic:function(t,n){var a=dn();return Ze!==null?Rg(a,Ze,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Wf,useCacheRefresh:Jg,useEffectEvent:Fg};function nh(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:y({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ih={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=fi(),l=Za(s);l.payload=n,a!=null&&(l.callback=a),n=Ka(t,l,s),n!==null&&(ni(n,t,s),ko(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=fi(),l=Za(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ka(t,l,s),n!==null&&(ni(n,t,s),ko(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=fi(),s=Za(a);s.tag=2,n!=null&&(s.callback=n),n=Ka(t,s,a),n!==null&&(ni(n,t,a),ko(n,t,a))}};function i0(t,n,a,s,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,g):n.prototype&&n.prototype.isPureReactComponent?!Io(a,s)||!Io(l,c):!0}function a0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&ih.enqueueReplaceState(n,n.state,null)}function Fr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=y({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function r0(t){eu(t)}function s0(t){console.error(t)}function o0(t){eu(t)}function Cu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function l0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function ah(t,n,a){return a=Za(a),a.tag=3,a.payload={element:null},a.callback=function(){Cu(t,n)},a}function u0(t){return t=Za(t),t.tag=3,t}function c0(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){l0(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){l0(n,a,s),typeof l!="function"&&(ir===null?ir=new Set([this]):ir.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function VM(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Nr(n,a,l,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Ku():a.alternate===null&&hn===0&&(hn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===pu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Vh(t,s,l)),!1;case 22:return a.flags|=65536,s===pu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Vh(t,s,l)),!1}throw Error(r(435,a.tag))}return Vh(t,s,l),Ku(),!1}if(Te)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==Tf&&(t=Error(r(422),{cause:s}),Fo(Mi(t,a)))):(s!==Tf&&(n=Error(r(423),{cause:s}),Fo(Mi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=Mi(s,a),l=ah(t.stateNode,s,l),Of(t,l),hn!==4&&(hn=2)),!1;var c=Error(r(520),{cause:s});if(c=Mi(c,a),al===null?al=[c]:al.push(c),hn!==4&&(hn=2),n===null)return!0;s=Mi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=ah(a.stateNode,s,t),Of(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ir===null||!ir.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=u0(l),c0(l,t,a,s),Of(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var rh=Error(r(461)),gn=!1;function yn(t,n,a,s){n.child=t===null?pg(n,null,a,s):zr(n,t.child,a,s)}function f0(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var g={};for(var A in s)A!=="ref"&&(g[A]=s[A])}else g=s;return Ur(n),s=Gf(t,n,a,g,c,l),A=Vf(),t!==null&&!gn?(Xf(t,n,l),Ma(t,n,l)):(Te&&A&&ou(n),n.flags|=1,yn(t,n,s,l),n.child)}function h0(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!xf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,d0(t,n,c,s,l)):(t=ru(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!dh(t,l)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:Io,a(g,s)&&t.ref===n.ref)return Ma(t,n,l)}return n.flags|=1,t=ma(c,s),t.ref=n.ref,t.return=n,n.child=t}function d0(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(Io(c,s)&&t.ref===n.ref)if(gn=!1,n.pendingProps=s=c,dh(t,l))(t.flags&131072)!==0&&(gn=!0);else return n.lanes=t.lanes,Ma(t,n,l)}return sh(t,n,a,s,l)}function p0(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return m0(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&hu(n,c!==null?c.cachePool:null),c!==null?_g(n,c):If(),vg(n);else return s=n.lanes=536870912,m0(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(hu(n,c.cachePool),_g(n,c),ja(),n.memoizedState=null):(t!==null&&hu(n,null),If(),ja());return yn(t,n,l,a),n.child}function Jo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function m0(t,n,a,s,l){var c=Df();return c=c===null?null:{parent:pn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&hu(n,null),If(),vg(n),t!==null&&Nr(t,n,s,!0),n.childLanes=l,null}function wu(t,n){return n=Du({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function g0(t,n,a){return zr(n,t.child,null,a),t=wu(n,n.pendingProps),t.flags|=2,oi(n),n.memoizedState=null,t}function XM(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Te){if(s.mode==="hidden")return t=wu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Jo(null,t);if(Bf(n),(t=$e)?(t=V_(t,Ti),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Va!==null?{id:qi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=$m(t),a.return=n,n.child=a,Rn=n,$e=null)):t=null,t===null)throw ka(n);return n.lanes=536870912,null}return wu(n,s)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(Bf(n),l)if(n.flags&256)n.flags&=-257,n=g0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(gn||Nr(t,n,a,!1),l=(a&t.childLanes)!==0,gn||l){if(Qa.current===null){if(s=Qe,s!==null&&(g=Fa(s,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Rr(t,g),ni(s,t,g),rh;Ku()}n=g0(t,n,a)}else t=c.treeContext,$e=Ai(g.nextSibling),Rn=n,Te=!0,Xa=null,Ti=!1,t!==null&&ng(n,t),n=wu(n,s),n.flags|=134221824;return n}return t=ma(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Rs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function sh(t,n,a,s,l){return Ur(n),a=Gf(t,n,a,s,void 0,l),s=Vf(),t!==null&&!gn?(Xf(t,n,l),Ma(t,n,l)):(Te&&s&&ou(n),n.flags|=1,yn(t,n,a,l),n.child)}function _0(t,n,a,s,l,c){return Ur(n),n.updateQueue=null,a=xg(n,s,a,l),Sg(t),s=Vf(),t!==null&&!gn?(Xf(t,n,c),Ma(t,n,c)):(Te&&s&&ou(n),n.flags|=1,yn(t,n,a,c),n.child)}function v0(t,n,a,s,l){if(Ur(n),n.stateNode===null){var c=_s,g=a.contextType;typeof g=="object"&&g!==null&&(c=On(g)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=ih,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},Uf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?On(g):_s,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(nh(n,a,g,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&ih.enqueueReplaceState(c,c.state,null),qo(n,s,c,l),Wo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var A=n.memoizedProps,I=Fr(a,A);c.props=I;var Q=c.context,lt=a.contextType;g=_s,typeof lt=="object"&&lt!==null&&(g=On(lt));var Mt=a.getDerivedStateFromProps;lt=typeof Mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,lt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(A||Q!==g)&&a0(n,c,s,g),Ya=!1;var Z=n.memoizedState;c.state=Z,qo(n,s,c,l),Wo(),Q=n.memoizedState,A||Z!==Q||Ya?(typeof Mt=="function"&&(nh(n,a,Mt,s),Q=n.memoizedState),(I=Ya||i0(n,a,I,s,Z,Q,g))?(lt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Q),c.props=s,c.state=Q,c.context=g,s=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Lf(t,n),g=n.memoizedProps,lt=Fr(a,g),c.props=lt,Mt=n.pendingProps,Z=c.context,Q=a.contextType,I=_s,typeof Q=="object"&&Q!==null&&(I=On(Q)),A=a.getDerivedStateFromProps,(Q=typeof A=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==Mt||Z!==I)&&a0(n,c,s,I),Ya=!1,Z=n.memoizedState,c.state=Z,qo(n,s,c,l),Wo();var st=n.memoizedState;g!==Mt||Z!==st||Ya||t!==null&&t.dependencies!==null&&cu(t.dependencies)?(typeof A=="function"&&(nh(n,a,A,s),st=n.memoizedState),(lt=Ya||i0(n,a,lt,s,Z,st,I)||t!==null&&t.dependencies!==null&&cu(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,st,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,st,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=st),c.props=s,c.state=st,c.context=I,s=lt):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,Rs(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=zr(n,t.child,null,l),n.child=zr(n,null,a,l)):yn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=Ma(t,n,l),t}function S0(t,n,a,s){return wr(),n.flags|=256,yn(t,n,a,s),n.child}var oh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function lh(t){return{baseLanes:t,cachePool:lg()}}function uh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ci),t}function x0(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(In.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Te){if(l?Ja(n):ja(),(t=$e)?(t=V_(t,Ti),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Va!==null?{id:qi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=$m(t),a.return=n,n.child=a,Rn=n,$e=null)):t=null,t===null)throw ka(n);return ld(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(ja(),l=n.mode,c=Du({mode:"hidden",children:c},l),s=Cr(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=lh(a),s.childLanes=uh(t,g,a),n.memoizedState=oh,Jo(null,s)):(Ja(n),ch(n,c))}var A=t.memoizedState;if(A!==null){var I=A.dehydrated;if(I!==null)return kM(t,n,c,g,s,I,A,a)}return l?(ja(),l=s.fallback,c=n.mode,A=t.child,I=A.sibling,s=ma(A,{mode:"hidden",children:s.children}),s.subtreeFlags=A.subtreeFlags&1206910976,I!==null?l=ma(I,l):(l=Cr(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Jo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=lh(a):(c=l.cachePool,c!==null?(A=pn._currentValue,c=c.parent!==A?{parent:A,pool:A}:c):c=lg(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=uh(t,g,a),n.memoizedState=oh,Jo(t.child,s)):(Ja(n),a=t.child,t=a.sibling,a=ma(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function ch(t,n){return n=Du({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Du(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function Nu(t,n,a){return zr(n,t.child,null,a),t=ch(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function kM(t,n,a,s,l,c,g,A){if(a)return n.flags&256?(Ja(n),n.flags&=-257,Nu(t,n,A)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,null):(ja(),c=l.fallback,g=n.mode,l=Du({mode:"visible",children:l.children},g),c=Cr(c,g,A,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,zr(n,t.child,null,A),l=n.child,l.memoizedState=lh(A),l.childLanes=uh(t,s,A),n.memoizedState=oh,Jo(null,l));if(Ja(n),ld(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Fo({value:l,source:null,stack:null})),Nu(t,n,A)}if(gn||Nr(t,n,A,!1),s=(A&t.childLanes)!==0,gn||s){if(Qa.current!==null)return Nu(t,n,A);if(s=Qe,s!==null&&(l=Fa(s,A),l!==0&&l!==g.retryLane))throw g.retryLane=l,Rr(t,l),ni(s,t,l),rh;return od(c)||Ku(),Nu(t,n,A)}return od(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,$e=Ai(c.nextSibling),Rn=n,Te=!0,Xa=null,Ti=!1,t!==null&&ng(n,t),n=ch(n,l.children),n.flags|=134221824,n)}function M0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),uu(t.return,n,a)}function y0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&vu(a)===null&&(n=t),t=t.sibling}return n}function Uu(t,n,a,s,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=c)}function fh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function hh(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var g=In.current;if(n.flags&128)return Yo(n,g),null;var A=(g&2)!==0;if(A?(g=g&1|2,n.flags|=128):g&=1,Yo(n,g),l==="backwards"&&t!==null?(fh(t),yn(t,n,s,a),fh(t)):yn(t,n,s,a),s=Te?Bo:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&M0(t,a,n);else if(t.tag===19)M0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=y0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,fh(n)),Uu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&vu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Uu(n,!0,a,null,c,s);break;case"together":Uu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=y0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),Uu(n,!1,l,a,c,s)}return n.child}function E0(t,n,a){var s=n.pendingProps;return Wa(n,n.type,s.value),yn(t,n,s.children,a),n.child}function Ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),nr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Nr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ma(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ma(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function dh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&cu(t)))}function WM(t,n,a){switch(n.tag){case 3:xn(n,n.stateNode.containerInfo),Wa(n,pn,t.memoizedState.cache),wr();break;case 27:case 5:bn(n);break;case 4:xn(n,n.stateNode.containerInfo);break;case 10:Wa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Bf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ja(n),n.flags|=128,null;s=Nr(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?x0(t,n,a):(Ja(n),t=Ma(t,n,a),t!==null?t.sibling:null)}Ja(n);break;case 19:if(n.flags&128)return hh(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Nr(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return hh(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Yo(n,In.current),s)break;return null;case 22:return n.lanes=0,p0(t,n,a,n.pendingProps);case 24:Wa(n,pn,t.memoizedState.cache)}return Ma(t,n,a)}function T0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)gn=!0;else{if(!dh(t,a)&&(n.flags&128)===0)return gn=!1,WM(t,n,a);gn=(t.flags&131072)!==0}else gn=!1,Te&&(n.flags&1048576)!==0&&eg(n,Bo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Pr(n.elementType),n.type=t,typeof t=="function")xf(t)?(s=Fr(t,s),n.tag=1,n=v0(null,n,t,s,a)):(n.tag=0,n=sh(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===F){n.tag=11,n=f0(null,n,t,s,a);break t}else if(l===et){n.tag=14,n=h0(null,n,t,s,a);break t}else if(l===W){n.tag=10,n.type=t,n=E0(null,n,a);break t}}throw n=Ht(t)||t,Error(r(306,n,""))}}return n;case 0:return sh(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Fr(s,n.pendingProps),v0(t,n,s,l,a);case 3:t:{if(xn(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,Lf(t,n),qo(n,s,null,a);var g=n.memoizedState;if(s=g.cache,Wa(n,pn,s),s!==c.cache&&Rf(n,[pn],a,!0),Wo(),s=g.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=S0(t,n,s,a);break t}else if(s!==l){l=Mi(Error(r(424)),n),Fo(l),n=S0(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,$e=Ai(t.firstChild),Rn=n,Te=!0,Xa=null,Ti=!0,a=pg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(wr(),s===l){n=Ma(t,n,a);break t}yn(t,n,s,a)}n=n.child}return n;case 26:return Rs(t,n),t===null?(a=K_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Te||(n.stateNode=C_(n.type,n.pendingProps,nn.current,n)):n.memoizedState=K_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return bn(n),t===null&&Te&&(s=n.stateNode=W_(n.type,n.pendingProps,nn.current),Rn=n,Ti=!0,l=$e,sr(n.type)?(ud=l,$e=Ai(s.firstChild)):$e=l),yn(t,n,n.pendingProps.children,a),Rs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Te&&((l=s=$e)&&(s=Fy(s,n.type,n.pendingProps,Ti),s!==null?(n.stateNode=s,Rn=n,$e=Ai(s.firstChild),Ti=!1,l=!0):l=!1),l||ka(n)),bn(n),l=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,s=c.children,td(l,c)?s=null:g!==null&&td(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Gf(t,n,OM,null,null,a),Ws._currentValue=l),Rs(t,n),yn(t,n,s,a),n.child;case 6:return t===null&&Te&&((t=a=$e)&&(a=Hy(a,n.pendingProps,Ti),a!==null?(n.stateNode=a,Rn=n,$e=null,t=!0):t=!1),t||ka(n)),null;case 13:return x0(t,n,a);case 4:return xn(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=zr(n,null,s,a):yn(t,n,s,a),n.child;case 11:return f0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Rs(t,n),yn(t,n,s,a),n.child;case 8:return yn(t,n,n.pendingProps.children,a),n.child;case 12:return yn(t,n,n.pendingProps.children,a),n.child;case 10:return E0(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Ur(n),l=On(l),s=s(l),n.flags|=1,yn(t,n,s,a),n.child;case 14:return h0(t,n,n.type,n.pendingProps,a);case 15:return d0(t,n,n.type,n.pendingProps,a);case 19:return hh(t,n,a);case 31:return XM(t,n,a);case 22:return p0(t,n,a,n.pendingProps);case 24:return Ur(n),s=On(pn),t===null?(l=Df(),l===null&&(l=Qe,c=Cf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},Uf(n),Wa(n,pn,l)):((t.lanes&a)!==0&&(Lf(t,n),qo(n,null,null,a),Wo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Wa(n,pn,s)):(s=c.cache,Wa(n,pn,s),s!==l.cache&&Rf(n,[pn],a,!0))),yn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Te&&ou(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Rs(t,n),yn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ya(t){t.flags|=4}function ph(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?$_(n,s):$_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(r_())t.flags|=8192;else throw Ir=pu,Nf}else t.flags&=-16777217}function b0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!tv(n))if(r_())t.flags|=8192;else throw Ir=pu,Nf}function Lu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?rs():536870912,t.lanes|=n,Us|=n)}function jo(t,n){if(!Te)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function tn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function qM(t,n,a){var s=n.pendingProps;switch(Ef(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(n),null;case 1:return tn(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),va(pn),q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(xs(n)?ya(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,bf())),tn(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(ya(n),c!==null?(tn(n),b0(n,c)):(tn(n),ph(n,l,null,s,a))):c?c!==t.memoizedState?(ya(n),tn(n),b0(n,c)):(tn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ya(n),tn(n),ph(n,l,t,s,a)),null;case 27:if(Pe(n),a=nn.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ya(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return tn(n),n.subtreeFlags&=-33554433,null}t=je.current,xs(n)?ig(n):(t=W_(l,s,a),n.stateNode=t,ya(n))}return tn(n),n.subtreeFlags&=-33554433,null;case 5:if(Pe(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ya(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return tn(n),n.subtreeFlags&=-33554433,null}if(c=je.current,xs(n))ig(n);else{var g=ul(nn.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}c[Mn]=n,c[Ln]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(Bn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ya(n)}}return tn(n),n.subtreeFlags&=-33554433,ph(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ya(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=nn.current,xs(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Rn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Mn]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||T_(t.nodeValue,a)),t||ka(n,!0)}else t=ul(t).createTextNode(s),t[Mn]=n,n.stateNode=t}return tn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=xs(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Mn]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),t=!1}else a=bf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(oi(n),n):(oi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return tn(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=xs(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Mn]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),l=!1}else l=bf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(oi(n),n):(oi(n),null)}return oi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Lu(n,n.updateQueue),tn(n),null);case 4:return q(),t===null&&Kh(n.stateNode.containerInfo),n.flags|=67108864,tn(n),null;case 10:return va(n.type),tn(n),null;case 19:if(Ff(n),s=n.memoizedState,s===null)return tn(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)jo(s,!1);else{if(hn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=vu(t),c!==null){for(n.flags|=128,jo(s,!1),t=c.updateQueue,n.updateQueue=t,Lu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)jm(a,t),a=a.sibling;return Yo(n,In.current&1|2),Te&&ga(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&dt()>Wu&&(n.flags|=128,l=!0,jo(s,!1),n.lanes=4194304)}else{if(!l)if(t=vu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Lu(n,t),jo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!Te)return tn(n),null}else 2*dt()-s.renderingStartTime>Wu&&a!==536870912&&(n.flags|=128,l=!0,jo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=dt(),t.sibling=null,c=In.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Te?Yo(n,c):(a=c,ie(Pn,n),ie(In,a),Gn===null&&(Gn=n)),Te&&ga(n,s.treeForkCount),t}return tn(n),null;case 22:case 23:return oi(n),zf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(tn(n),n.subtreeFlags&6&&(n.flags|=8192)):tn(n),a=n.updateQueue,a!==null&&Lu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&he(Or),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),va(pn),tn(n),null;case 25:return null;case 30:return n.flags|=33554432,tn(n),null}throw Error(r(156,n.tag))}function YM(t,n){switch(Ef(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return va(pn),q(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Pe(n),null;case 31:if(n.memoizedState!==null){if(oi(n),n.alternate===null)throw Error(r(340));wr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(oi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));wr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Ff(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return q(),null;case 10:return va(n.type),null;case 22:case 23:return oi(n),zf(),t!==null&&he(Or),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return va(pn),null;case 25:return null;default:return null}}function A0(t,n){switch(Ef(n),n.tag){case 3:va(pn),q();break;case 26:case 27:case 5:Pe(n);break;case 4:q();break;case 31:n.memoizedState!==null&&oi(n);break;case 13:oi(n);break;case 19:Ff(n);break;case 10:va(n.type);break;case 22:case 23:oi(n),zf(),t!==null&&he(Or);break;case 24:va(pn)}}function $o(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,g=a.inst;s=c(),g.destroy=s}a=a.next}while(a!==l)}}catch(A){ke(n,n.return,A)}}function $a(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var g=s.inst,A=g.destroy;if(A!==void 0){g.destroy=void 0,l=n;var I=a,Q=A;try{Q()}catch(lt){ke(l,I,lt)}}}s=s.next}while(s!==c)}}catch(lt){ke(n,n.return,lt)}}function R0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{gg(n,a)}catch(s){ke(t,t.return,s)}}}function C0(t,n,a){a.props=Fr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){ke(t,n,s)}}function Zi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=da(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=P_(c)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new hi(t);_(t.child,!1,zy,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(A){ke(t,n,A)}}function zn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){ke(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){ke(t,n,l)}else a.current=null}function Ou(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)G_(t.stateNode,n[a])}function w0(t){for(var n=t.return;n!==null&&(gh(n)&&G_(t.stateNode,n.stateNode),!mh(n));)n=n.return}function tl(t){for(var n=t.return;n!==null&&(gh(n)&&By(t.stateNode,n.stateNode),!mh(n));)n=n.return}function mh(t){return t.tag===5||t.tag===3||t.tag===27}function gh(t){return t&&t.tag===7&&t.stateNode!==null}function _h(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){ke(t,t.return,l)}}function vh(t,n,a){try{var s=t.stateNode;Sy(s,t.type,a,n),s[Ln]=n}catch(l){ke(t,t.return,l)}}function D0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&sr(t.type)||t.tag===4}function Sh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||D0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&sr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function xh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Wi)),Ou(t,s),ce=!0;else if(l!==4&&(l===27&&(Ou(t,s),s=null,sr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(xh(t,n,a,s),t=t.sibling;t!==null;)xh(t,n,a,s),t=t.sibling}function Pu(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),Ou(t,s),ce=!0;else if(l!==4&&(l===27&&(Ou(t,s),s=null,sr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Pu(t,n,a,s),t=t.sibling;t!==null;)Pu(t,n,a,s),t=t.sibling}function N0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Bn(n,s,a),n[Mn]=t,n[Ln]=a}catch(c){ke(t,t.return,c)}}var Iu=!1,li=null;function U0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Iu=!0)}var Ki=null;function L0(){var t=Ki;return Ki=null,t}var $n=0;function Cs(t,n,a,s,l){return $n=0,O0(t.child,n,a,s,l)}function O0(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var A=id(g);s.push(A),A.view&&(c=!0)}else c||id(g).view&&(c=!0);Iu=!0,L_(g,$n===0?n:n+"_"+$n,a),$n++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||O0(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function Qi(t,n){for(;t!==null;)t.tag===5?O_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Qi(t.child,n)),t=t.sibling}function zu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(zu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=pa(n.default,n.share),n!=="none"&&(Cs(t,a,n,null,!1)||Qi(t.child,!1))}t=t.sibling}}function Mh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=da(s,a),c=pa(s.default,a.paired?s.share:s.enter);c!=="none"?Cs(t,l,c,null,!1)?(zu(t),a.paired||n||Is(t,s.onEnter)):Qi(t.child,!1):zu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mh(t,n),t=t.sibling;else zu(t)}function yh(t){if(li!==null&&li.size!==0){var n=li;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=pa(a.default,a.share);if(c!=="none"&&(Cs(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Is(t,a.onShare)):Qi(t.child,!1)),n.delete(s),n.size===0)break}}}yh(t)}t=t.sibling}}}function Eh(t){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode),s=li!==null?li.get(a):void 0,l=pa(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Cs(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,li.delete(a),Is(t,n.onShare)):Is(t,n.onExit):Qi(t.child,!1)),li!==null&&yh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Eh(t),t=t.sibling;else li!==null&&yh(t)}function P0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode);n=pa(n.default,n.update),t.flags&=-5,n!=="none"&&Cs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&P0(t);t=t.sibling}}function Th(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Qi(t.child,!1))}Th(t)}t=t.sibling}}function Bu(t){if(t.tag===30)t.stateNode.paired=null,Qi(t.child,!1),Th(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Bu(t),t=t.sibling;else Th(t)}function I0(t){for(t=t.child;t!==null;)t.tag===30?Qi(t.child,!1):(t.subtreeFlags&33554432)!==0&&I0(t),t=t.sibling}function bh(t,n,a,s,l,c,g){for(var A=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&$n<c.length){var Q=c[$n],lt=id(I);(Q.view||lt.view)&&(A=!0);var Mt;if(Mt=(t.flags&4)===0)if(lt.clip)Mt=!0;else{Mt=Q.rect;var Z=lt.rect;Mt=Mt.y!==Z.y||Mt.x!==Z.x||Mt.height!==Z.height||Mt.width!==Z.width}Mt&&(t.flags|=4),lt.abs?lt=!Q.abs:(Q=Q.rect,lt=lt.rect,lt=Q.height!==lt.height||Q.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&L_(I,$n===0?a:a+"_"+$n,l),A&&(t.flags&4)!==0||(Ki===null&&(Ki=[]),Ki.push(I,$n===0?s:s+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:bh(t,n.child,a,s,l,c,g)&&(A=!0));n=n.sibling}return A}function z0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=da(a,s),c=pa(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var A=t.child;$n=0,l=bh(s,A,l,l,c,g,!1),(t.flags&4)!==0&&l&&Is(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&z0(t);t=t.sibling}}var Cn=!1,Ge=!1,Ji=!1,Ah=!1,B0=typeof WeakSet=="function"?WeakSet:Set,wn=null,ji=!1,el=!1,Fu=!1,Rh=!1;function ZM(t,n,a){if(t=t.containerInfo,jh=qs,t=Vm(t),df(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var A=0,I=-1,Q=-1,lt=0,Mt=0,Z=t,st=null;e:for(;;){for(var kt;Z!==s||c!==0&&Z.nodeType!==3||(I=A+c),Z!==g||l!==0&&Z.nodeType!==3||(Q=A+l),Z.nodeType===3&&(A+=Z.nodeValue.length),(kt=Z.firstChild)!==null;)st=Z,Z=kt;for(;;){if(Z===t)break e;if(st===s&&++lt===c&&(I=A),st===g&&++Mt===l&&(Q=A),(kt=Z.nextSibling)!==null)break;Z=st,st=Z.parentNode}Z=kt}s=I===-1||Q===-1?null:{start:I,end:Q}}else s=null}s=s||{start:0,end:0}}else s=null;for($h={focusedElem:t,selectionRange:s},qs=!1,a=(a&335544064)===a,wn=n,n=a?9270:1024;wn!==null;){if(t=wn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&Eh(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&U0(t),Hu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Eh(s),Hu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&U0(t),Hu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,wn=s):(a&&P0(t),Hu(a))}}li=null}function Hu(t){for(;wn!==null;){var n=wn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var g=Fr(n.type,l);a=c.getSnapshotBeforeUpdate(g,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(A){ke(n,n.return,A)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)sd(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":sd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=da(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=pa(l.default,l.update),l!=="none"&&Cs(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,wn=s;break}wn=n.return}}function F0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:$i(t,a),s&4&&$o(5,a);break;case 1:if($i(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){ke(a,a.return,g)}else{var l=Fr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){ke(a,a.return,g)}}s&64&&R0(a),s&512&&Zi(a,a.return);break;case 3:if($i(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{gg(t,n)}catch(g){ke(a,a.return,g)}}break;case 27:n===null&&s&4&&N0(a);case 26:case 5:$i(t,a),n===null&&s&4&&_h(a),s&512&&Zi(a,a.return);break;case 12:$i(t,a);break;case 31:$i(t,a),s&4&&X0(t,a);break;case 13:$i(t,a),s&4&&k0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=sy.bind(null,a),Gy(t,a))));break;case 22:if(s=a.memoizedState!==null||Cn,!s){var c=n!==null&&n.memoizedState!==null||Ge;n=Cn,l=Ge,Cn=s,(Ge=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ii(t,a,s)):$i(t,a),Cn=n,Ge=l}break;case 30:$i(t,a),s&512&&Zi(a,a.return);break;case 7:s&512&&Zi(a,a.return);default:$i(t,a)}}function Ch(t,n){for(t=t.child;t!==null;)H0(t,n),t=t.sibling}function H0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){ke(t,t.return,I)}wh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ce=!0}catch(I){ke(t,t.return,I)}break;case 18:try{var A=t.stateNode;n?U_(A,!0):U_(t.stateNode,!1)}catch(I){ke(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Ch(t,n);break;default:Ch(t,n)}}function wh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:H0(a,s);break t;case 22:a.memoizedState===null&&wh(a,s);break t;default:wh(a,s)}}t=t.sibling}}function G0(t){var n=t.alternate;n!==null&&(t.alternate=null,G0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&zt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var an=null,ti=!1;function Oi(t,n,a){for(a=a.child;a!==null;)V0(t,n,a),a=a.sibling}function V0(t,n,a){if(se&&typeof se.onCommitFiberUnmount=="function")try{se.onCommitFiberUnmount(ee,a)}catch{}switch(a.tag){case 26:Ge||zn(a,n),Oi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ge&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ge||zn(a,n),tl(a);var s=an,l=ti;sr(a.type)&&(an=a.stateNode,ti=!1),Oi(t,n,a),q_(a.stateNode,a.type,a.memoizedProps),an=s,ti=l;break;case 5:Ge||zn(a,n),tl(a);case 6:if(a.tag===6&&tl(a),s=an,l=ti,an=null,Oi(t,n,a),an=s,ti=l,an!==null)if(ti)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(a.stateNode),ce=!0}catch(c){ke(a,n,c)}else try{an.removeChild(a.stateNode),ce=!0}catch(c){ke(a,n,c)}break;case 18:an!==null&&(ti?(t=an,N_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ys(t)):N_(an,a.stateNode));break;case 4:s=an,l=ti,an=a.stateNode.containerInfo,ti=!0,Oi(t,n,a),an=s,ti=l;break;case 0:case 11:case 14:case 15:$a(2,a,n),Ge||$a(4,a,n),Oi(t,n,a);break;case 1:Ge||(zn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&C0(a,n,s)),Oi(t,n,a);break;case 21:Oi(t,n,a);break;case 22:Ge=(s=Ge)||a.memoizedState!==null,Oi(t,n,a),Ge=s;break;case 30:zn(a,n),Oi(t,n,a);break;case 7:Ge||zn(a,n),Oi(t,n,a);break;default:Oi(t,n,a)}}function X0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ys(t)}catch(a){ke(n,n.return,a)}}}function k0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ys(t)}catch(a){ke(n,n.return,a)}}function KM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new B0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new B0),n;default:throw Error(r(435,t.tag))}}function Gu(t,n){var a=KM(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=oy.bind(null,t,s);s.then(l,l)}})}function Yn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],g=t,A=n,I=A;t:for(;I!==null;){switch(I.tag){case 27:if(sr(I.type)){an=I.stateNode,ti=!1;break t}break;case 5:an=I.stateNode,ti=!1;break t;case 3:case 4:an=I.stateNode.containerInfo,ti=!0;break t}I=I.return}if(an===null)throw Error(r(160));V0(g,A,c),an=null,ti=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)W0(n,t,a),n=n.sibling}var Pi=null;function W0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var g=s[c];g.ref.impl=g.nextImpl}Yn(n,t,a),Zn(t),l&4&&($a(3,t,t.return),$o(3,t),$a(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),l&512&&(Ge||s===null||zn(s,s.return)),l&64&&Cn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Pi,Yn(n,t,a),Zn(t),l&512&&(Ge||s===null||zn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Cn)t.stateNode=C_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[It]||s[Mn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Bn(s,n,a),s[Mn]=t,Vt(s),n=s;break t;case"link":if(c=j_("link","href",l).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break e}}s=l.createElement(n),Bn(s,n,a),l.head.appendChild(s);break;case"meta":if(c=j_("meta","content",l).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break e}}s=l.createElement(n),Bn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Mn]=t,Vt(s),n=s}t.stateNode=n}else Cn||dd(c,t.type,t.stateNode);else t.stateNode=J_(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Ge||n.parentNode.removeChild(n)):l.count--,a===null?Cn||dd(c,t.type,t.stateNode):J_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&vh(t,t.memoizedProps,s.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),l&512&&(Ge||s===null||zn(s,s.return)),s!==null&&l&4&&vh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=Ji,Ji=!1,Yn(n,t,a),Ji=c,Zn(t),l&512&&(Ge||s===null||zn(s,s.return)),t.flags&32){n=t.stateNode;try{cs(n,""),ce=!0}catch(lt){ke(t,t.return,lt)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,vh(t,n,s!==null?s.memoizedProps:n)),l&1024&&(Ah=!0);break;case 6:if(Yn(n,t,a),Zn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ce=!0}catch(lt){ke(t,t.return,lt)}}break;case 3:if(ce=!1,nc=null,c=Pi,Pi=cl(n.containerInfo),Yn(n,t,a),Pi=c,Zn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Ys(n.containerInfo)}catch(lt){ke(t,t.return,lt)}Ah&&(Ah=!1,q0(t)),ce=!1;break;case 4:l=Ji,Ji=Cn,s=Tr(),c=Pi,Pi=cl(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),Pi=c,ce&&el&&(Fu=!0),ce=s,Ji=l;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gu(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(ku=dt()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gu(t,n)));break;case 22:c=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var A=Cn,I=Ge,Q=Ji;Cn=A||c,Ji=Q||c,Ge=I||g,Yn(n,t,a),Ge=I,Ji=Q,Cn=A,Zn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||g||Cn||Ge||(n=g||Ge,a=Cn,s=Ge,Cn=c||Cn,Ge=n,tr(t,2),Cn=a,Ge=s),!c&&Ji||Ch(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Gu(t,a))));break;case 19:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gu(t,n)));break;case 30:l&512&&(Ge||s===null||zn(s,s.return)),l=Tr(),c=el,g=(a&335544064)===a,A=t.memoizedProps,el=g&&pa(A.default,A.update)!=="none",Yn(n,t,a),Zn(t),g&&s!==null&&ce&&(t.flags|=4),el=c,ce=l;break;case 21:break;case 7:l&512&&(Ge||s===null||zn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(D0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(gh(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(mh(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var A=a.stateNode,I=Sh(t);Pu(t,I,A,g);break;case 5:var Q=a.stateNode;a.flags&32&&(cs(Q,""),a.flags&=-33);var lt=Sh(t);Pu(t,lt,Q,g);break;case 3:case 4:var Mt=a.stateNode.containerInfo,Z=Sh(t);xh(t,Z,Mt,g);break;default:throw Error(r(161))}}catch(st){ke(t,t.return,st)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function q0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;q0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,qs=!0,n.reset(),qs=!1),t=t.sibling}}function ws(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Y0(n,t),n=n.sibling;else z0(n)}function Y0(t,n){var a=t.alternate;if(a===null)Mh(t,!1);else switch(t.tag){case 3:if(Rh=ji=!1,L0(),ws(n,t),!ji&&!Fu){if(t=Ki,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];O_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Rh=!0}Ki=null;break;case 5:ws(n,t);break;case 4:s=ji,ji=!1,ws(n,t),ji&&(Fu=!0),ji=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Mh(t,!1):ws(n,t));break;case 30:s=ji,l=L0(),ji=!1,ws(n,t),ji&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=da(c,g),g=da(a.memoizedProps,g);var A=pa(c.default,c.update);A==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,$n=0,n=bh(t,a,n,g,A,c,!0),$n!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Is(t,t.memoizedProps.onUpdate),Ki=l):l!==null&&(l.push.apply(l,Ki),Ki=l),ji=(t.flags&32)!==0?!0:s;break;default:ws(n,t)}}function $i(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)F0(t,n.alternate,n),n=n.sibling}function tr(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:$a(4,a,a.return),tr(a,s);break;case 1:zn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&C0(a,a.return,l),tr(a,s);break;case 27:(s&2)!==0&&q_(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||tl(a),tr(a,s);break;case 6:tl(a);break;case 26:zn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Ge||l.parentNode.removeChild(l),tr(a,s);break;case 22:a.memoizedState===null&&tr(a,s);break;case 30:zn(a,a.return),tr(a,s);break;case 7:zn(a,a.return);default:tr(a,s)}t=t.sibling}}function Ii(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,g=c.flags,A=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ii(l,c,a),$o(4,c);break;case 1:if(Ii(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(lt){ke(s,s.return,lt)}if(s=c,l=s.updateQueue,l!==null){var I=s.stateNode;try{var Q=l.shared.hiddenCallbacks;if(Q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Q.length;l++)mg(Q[l],I)}catch(lt){ke(s,s.return,lt)}}A&&g&64&&R0(c),Zi(c,c.return);break;case 27:(a&2)!==0&&N0(c);case 5:c.tag!==5&&c.tag!==27||w0(c),Ii(l,c,a),A&&s===null&&g&4&&_h(c),Zi(c,c.return);break;case 6:w0(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||Cn||dd(cl(I.ownerDocument),c.type,I),Ii(l,c,a),A&&s===null&&g&4&&_h(c),Zi(c,c.return);break;case 12:Ii(l,c,a);break;case 31:Ii(l,c,a),A&&g&4&&X0(l,c);break;case 13:Ii(l,c,a),A&&g&4&&k0(l,c);break;case 22:c.memoizedState===null&&Ii(l,c,a),Zi(c,c.return);break;case 30:Ii(l,c,a),Zi(c,c.return);break;case 7:Zi(c,c.return);default:Ii(l,c,a)}n=n.sibling}}function Dh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ho(a))}function Nh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ho(t))}function bi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Z0(t,n,a,s),n=n.sibling;else l&&I0(n)}function Z0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Bu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:bi(t,n,a,s),c&2048&&$o(9,n);break;case 1:bi(t,n,a,s);break;case 3:bi(t,n,a,s),l&&Rh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Ho(c)));break;case 12:if(c&2048){bi(t,n,a,s),c=n.stateNode;try{var g=n.memoizedProps,A=g.id,I=g.onPostCommit;typeof I=="function"&&I(A,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){ke(n,n.return,Q)}}else bi(t,n,a,s);break;case 31:bi(t,n,a,s);break;case 13:bi(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,A=n.alternate,n.memoizedState!==null?(l&&A!==null&&A.memoizedState===null&&Bu(A),g._visibility&2?bi(t,n,a,s):nl(t,n)):(l&&A!==null&&A.memoizedState!==null&&Bu(n),g._visibility&2?bi(t,n,a,s):(g._visibility|=2,Ds(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Dh(A,n);break;case 24:bi(t,n,a,s),c&2048&&Nh(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Qi(c.child,!0),Qi(n.child,!0))),bi(t,n,a,s);break;default:bi(t,n,a,s)}}function Ds(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,A=a,I=s,Q=g.flags;switch(g.tag){case 0:case 11:case 15:Ds(c,g,A,I,l),$o(8,g);break;case 23:break;case 22:var lt=g.stateNode;g.memoizedState!==null?lt._visibility&2?Ds(c,g,A,I,l):nl(c,g):(lt._visibility|=2,Ds(c,g,A,I,l)),l&&Q&2048&&Dh(g.alternate,g);break;case 24:Ds(c,g,A,I,l),l&&Q&2048&&Nh(g.alternate,g);break;default:Ds(c,g,A,I,l)}n=n.sibling}}function nl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:nl(a,s),l&2048&&Dh(s.alternate,s);break;case 24:nl(a,s),l&2048&&Nh(s.alternate,s);break;default:nl(a,s)}n=n.sibling}}var Hr=8192;function Gr(t,n,a){if(t.subtreeFlags&Hr)for(t=t.child;t!==null;)K0(t,n,a),t=t.sibling}function K0(t,n,a){switch(t.tag){case 26:Gr(t,n,a),t.flags&Hr&&(t.memoizedState!==null?eE(a,Pi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&nv(a,t)));break;case 5:Gr(t,n,a),t.flags&Hr&&(t=t.stateNode,(n&335544128)===n&&nv(a,t));break;case 3:case 4:var s=Pi;Pi=cl(t.stateNode.containerInfo),Gr(t,n,a),Pi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Hr,Hr=16777216,Gr(t,n,a),Hr=s):Gr(t,n,a));break;case 30:if((t.flags&Hr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,li===null&&(li=new Map),li.set(s,l)}Gr(t,n,a);break;default:Gr(t,n,a)}}function Q0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function il(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];wn=s,j0(s,t)}Q0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)J0(t),t=t.sibling}function J0(t){switch(t.tag){case 0:case 11:case 15:il(t),t.flags&2048&&$a(9,t,t.return);break;case 3:il(t);break;case 12:il(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Vu(t)):il(t);break;default:il(t)}}function Vu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];wn=s,j0(s,t)}Q0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:$a(8,n,n.return),Vu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Vu(n));break;default:Vu(n)}t=t.sibling}}function j0(t,n){for(;wn!==null;){var a=wn;switch(a.tag){case 0:case 11:case 15:$a(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Ho(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,wn=s;else t:for(a=t;wn!==null;){s=wn;var l=s.sibling,c=s.return;if(G0(s),s===a){wn=null;break t}if(l!==null){l.return=c,wn=l;break t}wn=c}}}var QM={getCacheForType:function(t){var n=On(pn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return On(pn).controller.signal}},JM=typeof WeakMap=="function"?WeakMap:Map,He=0,Qe=null,be=null,we=0,Xe=0,ui=null,er=!1,Ns=!1,Uh=!1,Ea=0,hn=0,nr=0,Vr=0,Xu=0,ci=0,Us=0,al=null,ei=null,Lh=!1,ku=0,$0=0,Wu=1/0,qu=null,ir=null,ln=0,zi=null,Xr=null,ta=0,Oh=0,Ph=null,t_=null,Ls=null,Os=null,Ps=null,rl=0,Yu=null;function fi(){return(He&2)!==0&&we!==0?we&-we:yt.T!==null?Wh():Co()}function e_(){if(ci===0)if((we&536870912)===0||Te){var t=ai;ai<<=1,(ai&3932160)===0&&(ai=262144),ci=t}else ci=536870912;return t=Pn.current,t!==null&&(t.flags|=32),ci}function Is(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=P_(da(t.memoizedProps,a))),Os===null&&(Os=[]),Os.push(n.bind(null,s))}}function ni(t,n,a){(t===Qe&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)&&(zs(t,0),ar(t,we,ci,!1)),Ba(t,a),((He&2)===0||t!==Qe)&&(t===Qe&&((He&2)===0&&(Vr|=a),hn===4&&ar(t,we,ci,!1)),ea(t))}function n_(t,n,a){if((He&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||za(t,n),l=s?ty(t,n):zh(t,n,!0),c=s;do{if(l===0){Ns&&!s&&ar(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!jM(a)){l=zh(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var A=t;l=al;var I=A.current.memoizedState.isDehydrated;if(I&&(zs(A,g).flags|=256),g=zh(A,g,!1),g!==2&&g!==6){if(Uh&&!I){A.errorRecoveryDisabledLanes|=c,Vr|=c,l=4;break t}c=ei,ei=l,c!==null&&(ei===null?ei=c:ei.push.apply(ei,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){zs(t,0),ar(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ar(s,n,ci,!er);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=ku+300-dt(),10<l)){if(ar(s,n,ci,!er),as(s,0,!0)!==0)break t;ta=n,s.timeoutHandle=nd(i_.bind(null,s,a,ei,qu,Lh,n,ci,Vr,Us,er,c,"Throttled",-0,0),l);break t}i_(s,a,ei,qu,Lh,n,ci,Vr,Us,er,c,null,-0,0)}}break}while(!0);ea(t)}function i_(t,n,a,s,l,c,g,A,I,Q,lt,Mt,Z,st){t.timeoutHandle=-1;var kt=n.subtreeFlags,te=(c&335544064)===c;if(Mt=null,(te||kt&8192||(kt&16785408)===16785408)&&(Mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Wi},li=null,K0(n,c,Mt),te&&(kt=Mt,te=t.containerInfo,te=(te.nodeType===9?te:te.ownerDocument).__reactViewTransition,te!=null&&(kt.count++,kt.waitingForViewTransition=!0,kt=dl.bind(kt),te.finished.then(kt,kt))),kt=(c&62914560)===c?ku-dt():(c&4194048)===c?$0-dt():0,kt=nE(Mt,kt),kt!==null)){ta=c,t.cancelPendingCommit=kt(f_.bind(null,t,n,c,a,s,l,g,A,I,Q,lt,Mt,null,Z,st)),ar(t,c,g,!Q);return}f_(t,n,c,a,s,l,g,A,I,Q,lt,Mt)}function jM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!si(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ar(t,n,a,s){n=To(t,n),n&=~Xu,n&=~Vr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-Qt(l),g=1<<c;s[c]=-1,l&=~g}a!==0&&bo(t,a,n)}function Zu(){return(He&6)===0?(sl(0),!1):!0}function Ih(){if(be!==null){if(Xe===0)var t=be.return;else t=be,_a=Dr=null,kf(t),Es=null,Xo=0,t=be;for(;t!==null;)A0(t.alternate,t),t=t.return;be=null}}function zs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,yy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ta=0,Ih(),Qe=t,be=a=ma(t.current,null),we=n,Xe=0,ui=null,er=!1,Ns=za(t,n),Uh=!1,Us=ci=Xu=Vr=nr=hn=0,ei=al=null,Lh=!1,Ea=To(t,n),nu(),a}function a_(t,n){ve=null,yt.H=Ru,n===ys||n===du?(n=fg(),Xe=3):n===Nf?(n=fg(),Xe=4):Xe=n===rh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ui=n,be===null&&(hn=1,Cu(t,Mi(n,t.current)))}function r_(){var t=Pn.current;return t===null?!0:(we&4194048)===we?Gn===null:(we&62914560)===we||(we&536870912)!==0?t===Gn:!1}function s_(){var t=yt.H;return yt.H=Ru,t===null?Ru:t}function o_(){var t=yt.A;return yt.A=QM,t}function Ku(){hn=4,er||(we&4194048)!==we&&Pn.current!==null||(Ns=!0),(nr&134217727)===0&&(Vr&134217727)===0||Qe===null||ar(Qe,we,ci,!1)}function zh(t,n,a){var s=He;He|=2;var l=s_(),c=o_();(Qe!==t||we!==n)&&(qu=null,zs(t,n)),n=!1;var g=hn;t:do try{if(Xe!==0&&be!==null){var A=be,I=ui;switch(Xe){case 8:Ih(),g=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var Q=Xe;if(Xe=0,ui=null,Bs(t,A,I,Q),a&&Ns){g=0;break t}break;default:Q=Xe,Xe=0,ui=null,Bs(t,A,I,Q)}}$M(),g=hn;break}catch(lt){a_(t,lt)}while(!0);return n&&t.shellSuspendCounter++,_a=Dr=null,He=s,yt.H=l,yt.A=c,be===null&&(Qe=null,we=0,nu()),g}function $M(){for(;be!==null;)l_(be)}function ty(t,n){var a=He;He|=2;var s=s_(),l=o_();Qe!==t||we!==n?(qu=null,Wu=dt()+500,zs(t,n)):Ns=za(t,n);t:do try{if(Xe!==0&&be!==null){n=be;var c=ui;e:switch(Xe){case 1:Xe=0,ui=null,Bs(t,n,c,1);break;case 2:case 9:if(ug(c)){Xe=0,ui=null,u_(n);break}n=function(){Xe!==2&&Xe!==9||Qe!==t||(Xe=7),ea(t)},c.then(n,n);break t;case 3:Xe=7;break t;case 4:Xe=5;break t;case 7:ug(c)?(Xe=0,ui=null,u_(n)):(Xe=0,ui=null,Bs(t,n,c,7));break;case 5:var g=null;switch(be.tag){case 26:g=be.memoizedState;case 5:case 27:var A=be;if(g?tv(g):A.stateNode.complete){Xe=0,ui=null;var I=A.sibling;if(I!==null)be=I;else{var Q=A.return;Q!==null?(be=Q,Qu(Q)):be=null}break e}}Xe=0,ui=null,Bs(t,n,c,5);break;case 6:Xe=0,ui=null,Bs(t,n,c,6);break;case 8:Ih(),hn=6;break t;default:throw Error(r(462))}}ey();break}catch(lt){a_(t,lt)}while(!0);return _a=Dr=null,yt.H=s,yt.A=l,He=a,be!==null?0:(Qe=null,we=0,nu(),hn)}function ey(){for(;be!==null&&!Nt();)l_(be)}function l_(t){var n=T0(t.alternate,t,Ea);t.memoizedProps=t.pendingProps,n===null?Qu(t):be=n}function u_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=_0(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=_0(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:kf(n);var s=n;s===Rn&&(Te?(lu(s),s.tag===5&&s.stateNode!=null&&($e=s.stateNode)):(lu(s),Te=!0));default:A0(a,n),n=be=jm(n,Ea),n=T0(a,n,Ea)}t.memoizedProps=t.pendingProps,n===null?Qu(t):be=n}function Bs(t,n,a,s){_a=Dr=null,kf(n),Es=null,Xo=0;var l=n.return;try{if(VM(t,l,n,a,we)){hn=1,Cu(t,Mi(a,t.current)),be=null;return}}catch(c){if(l!==null)throw be=l,c;hn=1,Cu(t,Mi(a,t.current)),be=null;return}n.flags&32768?(Te||s===1?t=!0:Ns||(we&536870912)!==0?t=!1:(er=t=!0,(s===2||s===9||s===3||s===6)&&(s=Pn.current,s!==null&&s.tag===13&&(s.flags|=16384))),c_(n,t)):Qu(n)}function Qu(t){var n=t;do{if((n.flags&32768)!==0){c_(n,er);return}t=n.return;var a=qM(n.alternate,n,Ea);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);hn===0&&(hn=5)}function c_(t,n){do{var a=YM(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);hn=6,be=null}function f_(t,n,a,s,l,c,g,A,I,Q,lt,Mt){t.cancelPendingCommit=null;do Ju();while(ln!==0);if((He&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(be=Qe=null,we=0),Xr=n,zi=t,ta=a,Ph=l,t_=s,ny(t,n,a,g,A,I,Mt)}}function ny(t,n,a,s,l,c,g){var A=n.lanes|n.childLanes;if(Oh=A,A|=vf,os(t,a,A,s,l,c),Os=null,(a&335544064)===a?(Ps=DM(t),s=10262):(Ps=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,ly(_t,function(){return Gh(),null})):(t.callbackNode=null,t.callbackPriority=0),Iu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=yt.T,yt.T=null,l=Gt.p,Gt.p=2,c=He,He|=4;try{ZM(t,n,a)}finally{He=c,Gt.p=l,yt.T=s}}ln=1,Iu?Ls=Cy(g,t.containerInfo,Ps,Bh,Fh,ay,Hh,Gh,iy):(Bh(),Fh(),Hh())}function iy(t){if(ln!==0){var n=zi.onRecoverableError;n(t,{componentStack:null})}}function ay(){ln===3&&(ln=0,Y0(Xr,zi),ln=4)}function Bh(){if(ln===1){ln=0;var t=zi,n=Xr,a=ta,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=yt.T,yt.T=null;var l=Gt.p;Gt.p=2;var c=He;He|=4;try{el=Fu=!1,W0(n,t,a),a=$h;var g=Vm(t.containerInfo),A=a.focusedElem,I=a.selectionRange;if(g!==A&&A&&A.ownerDocument&&Gm(A.ownerDocument.documentElement,A)){if(I!==null&&df(A)){var Q=I.start,lt=I.end;if(lt===void 0&&(lt=Q),"selectionStart"in A)A.selectionStart=Q,A.selectionEnd=Math.min(lt,A.value.length);else{var Mt=A.ownerDocument||document,Z=Mt&&Mt.defaultView||window;if(Z.getSelection){var st=Z.getSelection(),kt=A.textContent.length,te=Math.min(I.start,kt),Se=I.end===void 0?te:Math.min(I.end,kt);!st.extend&&te>Se&&(g=Se,Se=te,te=g);var K=Hm(A,te),V=Hm(A,Se);if(K&&V&&(st.rangeCount!==1||st.anchorNode!==K.node||st.anchorOffset!==K.offset||st.focusNode!==V.node||st.focusOffset!==V.offset)){var nt=Mt.createRange();nt.setStart(K.node,K.offset),st.removeAllRanges(),te>Se?(st.addRange(nt),st.extend(V.node,V.offset)):(nt.setEnd(V.node,V.offset),st.addRange(nt))}}}}for(Mt=[],st=A;st=st.parentNode;)st.nodeType===1&&Mt.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<Mt.length;A++){var xt=Mt[A];xt.element.scrollLeft=xt.left,xt.element.scrollTop=xt.top}}qs=!!jh,$h=jh=null}finally{He=c,Gt.p=l,yt.T=s}}t.current=n,ln=2}}function Fh(){if(ln===2){ln=0;var t=zi,n=Xr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var s=Gt.p;Gt.p=2;var l=He;He|=4;try{F0(t,n.alternate,n)}finally{He=l,Gt.p=s,yt.T=a}}ln=3}}function Hh(){if(ln===4||ln===3){ln=0;var t=Ls;Ls=null,Pt();var n=zi,a=Xr,s=ta,l=t_,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?ln=5:(ln=0,Xr=zi=null,h_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ir=null),ls(s),a=a.stateNode,se&&typeof se.onCommitFiberRoot=="function")try{se.onCommitFiberRoot(ee,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=yt.T,c=Gt.p,Gt.p=2,yt.T=null;try{for(var g=n.onRecoverableError,A=0;A<l.length;A++){var I=l[A];g(I.value,{componentStack:I.stack})}}finally{yt.T=a,Gt.p=c}}if(l=Os,g=Ps,Ps=null,l!==null&&(Os=null,g===null&&(g=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(g),a!==void 0&&t.finished.finally(a);(ta&3)!==0&&Ju(),ea(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Yu?rl++:(rl=0,Yu=n):(rl=0,Yu=null),sl(0)}}function h_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ho(n)))}function Ju(){return Ls!==null&&(Ls.skipTransition(),Ls=null),Bh(),Fh(),Hh(),Gh()}function Gh(){if(ln!==5)return!1;var t=zi,n=Oh;Oh=0;var a=ls(ta),s=yt.T,l=Gt.p;try{Gt.p=32>a?32:a,yt.T=null,a=Ph,Ph=null;var c=zi,g=ta;if(ln=0,Xr=zi=null,ta=0,(He&6)!==0)throw Error(r(331));var A=He;if(He|=4,J0(c.current),Z0(c,c.current,g,a),He=A,sl(0,!1),se&&typeof se.onPostCommitFiberRoot=="function")try{se.onPostCommitFiberRoot(ee,c)}catch{}return!0}finally{Gt.p=l,yt.T=s,h_(t,n)}}function d_(t,n,a){n=Mi(a,n),n=ah(t.stateNode,n,2),t=Ka(t,n,2),t!==null&&(Ba(t,2),ea(t))}function ke(t,n,a){if(t.tag===3)d_(t,t,a);else for(;n!==null;){if(n.tag===3){d_(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ir===null||!ir.has(s))){t=Mi(a,t),a=u0(2),s=Ka(n,a,2),s!==null&&(c0(a,s,n,t),Ba(s,2),ea(s));break}}n=n.return}}function Vh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new JM;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Uh=!0,l.add(a),t=ry.bind(null,t,n,a),n.then(t,t))}function ry(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(we&a)===a&&((hn===4||hn===3&&(we&62914560)===we&&300>dt()-ku)&&(He&2)===0?zs(t,0):Xu|=a,Us===we&&(Us=0)),ea(t)}function p_(t,n){n===0&&(n=rs()),t=Rr(t,n),t!==null&&(Ba(t,n),ea(t))}function sy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),p_(t,a)}function oy(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),p_(t,a)}function ly(t,n){return bt(t,n)}var Fs=null,Hs=null,Xh=!1,ju=!1,kh=!1,rr=0;function ea(t){t!==Hs&&t.next===null&&(Hs===null?Fs=Hs=t:Hs=Hs.next=t),ju=!0,Xh||(Xh=!0,cy())}function sl(t,n){if(!kh&&ju){kh=!0;do for(var a=!1,s=Fs;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var g=s.suspendedLanes,A=s.pingedLanes;c=(1<<31-Qt(42|t)+1)-1,c&=l&~(g&~A),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,v_(s,c))}else c=we,c=as(s,s===Qe?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||za(s,c)||(a=!0,v_(s,c));s=s.next}while(a);kh=!1}}function uy(){m_()}function m_(){ju=Xh=!1;var t=0;rr!==0&&My()&&(t=rr);for(var n=dt(),a=null,s=Fs;s!==null;){var l=s.next,c=g_(s,n);c===0?(s.next=null,a===null?Fs=l:a.next=l,l===null&&(Hs=a)):(a=s,(t!==0||(c&3)!==0)&&(ju=!0)),s=l}ln!==0&&ln!==5||sl(t),rr!==0&&(rr=0)}function g_(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-Qt(c),A=1<<g,I=l[g];I===-1?((A&a)===0||(A&s)!==0)&&(l[g]=ca(A,n)):I<=n&&(t.expiredLanes|=A),c&=~A}if(n=Qe,a=we,a=as(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&gt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||za(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&gt(s),ls(a)){case 2:case 8:a=B;break;case 32:a=_t;break;case 268435456:a=Bt;break;default:a=_t}return s=__.bind(null,t),a=bt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&gt(s),t.callbackPriority=2,t.callbackNode=null,2}function __(t,n){if(ln!==0&&ln!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ju()&&t.callbackNode!==a)return null;var s=we;return s=as(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(n_(t,s,n),g_(t,dt()),t.callbackNode!=null&&t.callbackNode===a?__.bind(null,t):null)}function v_(t,n){if(Ju())return null;n_(t,n,!0)}function cy(){Ey(function(){(He&6)!==0?bt(Ot,uy):m_()})}function Wh(){if(rr===0){var t=Lr;t===0&&(t=rn,rn<<=1,(rn&261888)===0&&(rn=256)),rr=t}return rr}function S_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Zl(t)}function fy(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=S_((l[Ln]||null).action),g=s.submitter;g&&(n=(n=g[Ln]||null)?S_(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var A=new jl("action","action",null,s,l);t.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(rr!==0){var I=new FormData(l,g);$f(a,{pending:!0,data:I,method:l.method,action:c},null,I)}}else typeof c=="function"&&(A.preventDefault(),I=new FormData(l,g),$f(a,{pending:!0,data:I,method:l.method,action:c},c,I))},currentTarget:l}]})}}for(var qh=0;qh<_f.length;qh++){var Yh=_f[qh],hy=Yh.toLowerCase(),dy=Yh[0].toUpperCase()+Yh.slice(1);Li(hy,"on"+dy)}Li(Wm,"onAnimationEnd"),Li(qm,"onAnimationIteration"),Li(Ym,"onAnimationStart"),Li("dblclick","onDoubleClick"),Li("focusin","onFocus"),Li("focusout","onBlur"),Li(yM,"onTransitionRun"),Li(EM,"onTransitionStart"),Li(TM,"onTransitionCancel"),Li(Zm,"onTransitionEnd"),on("onMouseEnter",["mouseout","mouseover"]),on("onMouseLeave",["mouseout","mouseover"]),on("onPointerEnter",["pointerout","pointerover"]),on("onPointerLeave",["pointerout","pointerover"]),Ne("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ne("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ne("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ne("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ne("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ne("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ol="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),py=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ol));function x_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var g=s.length-1;0<=g;g--){var A=s[g],I=A.instance,Q=A.currentTarget;if(A=A.listener,I!==c&&l.isPropagationStopped())break t;c=A,l.currentTarget=Q;try{c(l)}catch(lt){eu(lt)}l.currentTarget=null,c=I}else for(g=0;g<s.length;g++){if(A=s[g],I=A.instance,Q=A.currentTarget,A=A.listener,I!==c&&l.isPropagationStopped())break t;c=A,l.currentTarget=Q;try{c(l)}catch(lt){eu(lt)}l.currentTarget=null,c=I}}}}function Ae(t,n){var a=n[G];a===void 0&&(a=n[G]=new Set);var s=t+"__bubble";a.has(s)||(M_(n,t,2,!1),a.add(s))}function Zh(t,n,a){var s=0;n&&(s|=4),M_(a,t,s,n)}var $u="_reactListening"+Math.random().toString(36).slice(2);function Kh(t){if(!t[$u]){t[$u]=!0,sn.forEach(function(a){a!=="selectionchange"&&(py.has(a)||Zh(a,!1,t),Zh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[$u]||(n[$u]=!0,Zh("selectionchange",!1,n))}}function M_(t,n,a,s){switch(cv(n)){case 2:var l=sE;break;case 8:l=oE;break;default:l=md}a=l.bind(null,n,a,t),l=void 0,!nf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Qh(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var A=s.stateNode.containerInfo;if(A===l)break;if(g===4)for(g=s.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;A!==null;){if(g=Xt(A),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){s=c=g;continue t}A=A.parentNode}}s=s.return}Mm(function(){var Q=c,lt=tf(a),Mt=[];t:{var Z=Km.get(t);if(Z!==void 0){var st=jl,kt=t;switch(t){case"keypress":if(Ql(a)===0)break t;case"keydown":case"keyup":st=jx;break;case"focusin":kt="focus",st=of;break;case"focusout":kt="blur",st=of;break;case"beforeblur":case"afterblur":st=of;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=Tm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=Hx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=iM;break;case Wm:case qm:case Ym:st=Xx;break;case Zm:st=rM;break;case"scroll":case"scrollend":st=Bx;break;case"wheel":st=oM;break;case"copy":case"cut":case"paste":st=Wx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=Am;break;case"submit":st=eM;break;case"toggle":case"beforetoggle":st=uM}var te=(n&4)!==0,Se=!te&&(t==="scroll"||t==="scrollend"),K=te?Z!==null?Z+"Capture":null:Z;te=[];for(var V=Q,nt;V!==null;){var xt=V;if(nt=xt.stateNode,xt=xt.tag,xt!==5&&xt!==26&&xt!==27||nt===null||K===null||(xt=wo(V,K),xt!=null&&te.push(ll(V,xt,nt))),Se)break;V=V.return}0<te.length&&(Z=new st(Z,kt,null,a,lt),Mt.push({event:Z,listeners:te}))}}if((n&7)===0){t:{if(st=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",st&&a!==$c&&(kt=a.relatedTarget||a.fromElement)&&(Xt(kt)||kt[R]))break t;(Z||st)&&(kt=lt.window===lt?lt:(st=lt.ownerDocument)?st.defaultView||st.parentWindow:window,Z?(st=a.relatedTarget||a.toElement,Z=Q,st=st?Xt(st):null,st!==null&&(Se=f(st),te=st.tag,st!==Se||te!==5&&te!==27&&te!==6)&&(st=null)):(Z=null,st=Q),Z!==st&&(te=Tm,xt="onMouseLeave",K="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(te=Am,xt="onPointerLeave",K="onPointerEnter",V="pointer"),Se=Z==null?kt:le(Z),nt=st==null?kt:le(st),kt=new te(xt,V+"leave",Z,a,lt),kt.target=Se,kt.relatedTarget=nt,xt=null,Xt(lt)===Q&&(te=new te(K,V+"enter",st,a,lt),te.target=nt,te.relatedTarget=Se,xt=te),Se=xt,te=Z&&st?O(Z,st,my):null,Z!==null&&y_(Mt,kt,Z,te,!1),st!==null&&Se!==null&&y_(Mt,Se,st,te,!0)))}t:{if(Z=Q?le(Q):window,st=Z.nodeName&&Z.nodeName.toLowerCase(),st==="select"||st==="input"&&Z.type==="file")var Jt=Om;else if(Um(Z))if(Pm)Jt=SM;else{Jt=_M;var De=gM}else st=Z.nodeName,!st||st.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&jc(Q.elementType)&&(Jt=Om):Jt=vM;if(Jt&&(Jt=Jt(t,Q))){Lm(Mt,Jt,a,lt);break t}De&&De(t,Z,Q)}switch(De=Q?le(Q):window,t){case"focusin":(Um(De)||De.contentEditable==="true")&&(ps=De,pf=Q,zo=null);break;case"focusout":zo=pf=ps=null;break;case"mousedown":mf=!0;break;case"contextmenu":case"mouseup":case"dragend":mf=!1,Xm(Mt,a,lt);break;case"selectionchange":if(MM)break;case"keydown":case"keyup":Xm(Mt,a,lt)}var re;if(uf)t:{switch(t){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else ds?Dm(t,a)&&(ue="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ue="onCompositionStart");ue&&(Rm&&a.locale!=="ko"&&(ds||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&ds&&(re=ym()):(Ha=lt,af="value"in Ha?Ha.value:Ha.textContent,ds=!0)),De=tc(Q,ue),0<De.length&&(ue=new bm(ue,t,null,a,lt),Mt.push({event:ue,listeners:De}),re?ue.data=re:(re=Nm(a),re!==null&&(ue.data=re)))),(re=fM?hM(t,a):dM(t,a))&&(ue=tc(Q,"onBeforeInput"),0<ue.length&&(De=new bm("onBeforeInput","beforeinput",null,a,lt),Mt.push({event:De,listeners:ue}),De.data=re)),fy(Mt,t,Q,a,lt)}x_(Mt,n)})}function ll(t,n,a){return{instance:t,listener:n,currentTarget:a}}function tc(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=wo(t,a),l!=null&&s.unshift(ll(t,l,c)),l=wo(t,n),l!=null&&s.push(ll(t,l,c))),t.tag===3)return s;t=t.return}return[]}function my(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function y_(t,n,a,s,l){for(var c=n._reactName,g=[];a!==null&&a!==s;){var A=a,I=A.alternate,Q=A.stateNode;if(A=A.tag,I!==null&&I===s)break;A!==5&&A!==26&&A!==27||Q===null||(I=Q,l?(Q=wo(a,c),Q!=null&&g.unshift(ll(a,Q,I))):l||(Q=wo(a,c),Q!=null&&g.push(ll(a,Q,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var gy=/\r\n?/g,_y=/\u0000|\uFFFD/g;function E_(t){return(typeof t=="string"?t:""+t).replace(gy,`
`).replace(_y,"")}function T_(t,n){return n=E_(n),E_(t)===n}function We(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||cs(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&cs(t,""+s);else return;break;case"className":_i(t,"class",s);break;case"tabIndex":_i(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":_i(t,a,s);break;case"style":Sm(t,s,c);return;case"data":if(n!=="object"){_i(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Zl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&We(t,n,"name",l.name,l,null),We(t,n,"formEncType",l.formEncType,l,null),We(t,n,"formMethod",l.formMethod,l,null),We(t,n,"formTarget",l.formTarget,l,null)):(We(t,n,"encType",l.encType,l,null),We(t,n,"method",l.method,l,null),We(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Zl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Wi);return;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Zl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),ri(t,"popover",s);break;case"xlinkActuate":_e(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":_e(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":_e(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":_e(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":_e(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":_e(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":_e(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":_e(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":_e(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ri(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ix.get(a)||a,ri(t,a,s);else return}ce=!0}function Jh(t,n,a,s,l,c){switch(a){case"style":Sm(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")cs(t,s);else if(typeof s=="number"||typeof s=="bigint")cs(t,""+s);else return;break;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Wi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ln]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}ce=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):ri(t,a,s)}return}ce=!0}function Bn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:We(t,n,c,g,a,null)}}l&&We(t,n,"srcSet",a.srcSet,a,null),s&&We(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var A=c=g=l=null,I=null,Q=null;for(s in a)if(a.hasOwnProperty(s)){var lt=a[s];if(lt!=null)switch(s){case"name":l=lt;break;case"type":g=lt;break;case"checked":I=lt;break;case"defaultChecked":Q=lt;break;case"value":c=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:We(t,n,s,lt,a,null)}}mm(t,c,A,I,Q,g,l,!1);return;case"select":Ae("invalid",t),s=g=c=null;for(l in a)if(a.hasOwnProperty(l)&&(A=a[l],A!=null))switch(l){case"value":c=A;break;case"defaultValue":g=A;break;case"multiple":s=A;default:We(t,n,l,A,a,null)}n=c,a=g,t.multiple=!!s,n!=null?us(t,!!s,n,!1):a!=null&&us(t,!!s,a,!0);return;case"textarea":Ae("invalid",t),c=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(A=a[g],A!=null))switch(g){case"value":s=A;break;case"defaultValue":l=A;break;case"children":c=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:We(t,n,g,A,a,null)}_m(t,s,l,c);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":We(t,n,I,s,a,null));return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(s=0;s<ol.length;s++)Ae(ol[s],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(s=a[Q],s!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:We(t,n,Q,s,a,null)}return;default:if(jc(n)){for(lt in a)a.hasOwnProperty(lt)&&(s=a[lt],s!==void 0&&Jh(t,n,lt,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&We(t,n,A,s,a,null))}var vy={};function Sy(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,A=null,I=null,Q=null,lt=null;for(st in a){var Mt=a[st];if(a.hasOwnProperty(st)&&Mt!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":I=Mt;default:s.hasOwnProperty(st)||We(t,n,st,null,s,Mt)}}for(var Z in s){var st=s[Z];if(Mt=a[Z],s.hasOwnProperty(Z)&&(st!=null||Mt!=null))switch(Z){case"type":st!==Mt&&(ce=!0),c=st;break;case"name":st!==Mt&&(ce=!0),l=st;break;case"checked":st!==Mt&&(ce=!0),Q=st;break;case"defaultChecked":st!==Mt&&(ce=!0),lt=st;break;case"value":st!==Mt&&(ce=!0),g=st;break;case"defaultValue":st!==Mt&&(ce=!0),A=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:st!==Mt&&We(t,n,Z,st,s,Mt)}}Qc(t,g,A,I,Q,lt,c,l);return;case"select":st=g=A=Z=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":st=I;default:s.hasOwnProperty(c)||We(t,n,c,null,s,I)}for(l in s)if(c=s[l],I=a[l],s.hasOwnProperty(l)&&(c!=null||I!=null))switch(l){case"value":c!==I&&(ce=!0),Z=c;break;case"defaultValue":c!==I&&(ce=!0),A=c;break;case"multiple":c!==I&&(ce=!0),g=c;default:c!==I&&We(t,n,l,c,s,I)}n=A,a=g,s=st,Z!=null?us(t,!!a,Z,!1):!!s!=!!a&&(n!=null?us(t,!!a,n,!0):us(t,!!a,a?[]:"",!1));return;case"textarea":st=Z=null;for(A in a)if(l=a[A],a.hasOwnProperty(A)&&l!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:We(t,n,A,null,s,l)}for(g in s)if(l=s[g],c=a[g],s.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(ce=!0),Z=l;break;case"defaultValue":l!==c&&(ce=!0),st=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&We(t,n,g,l,s,c)}gm(t,Z,st);return;case"option":for(var kt in a)Z=a[kt],a.hasOwnProperty(kt)&&Z!=null&&!s.hasOwnProperty(kt)&&(kt==="selected"?t.selected=!1:We(t,n,kt,null,s,Z));for(I in s)Z=s[I],st=a[I],s.hasOwnProperty(I)&&Z!==st&&(Z!=null||st!=null)&&(I==="selected"?(Z!==st&&(ce=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):We(t,n,I,Z,s,st));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var te in a)Z=a[te],a.hasOwnProperty(te)&&Z!=null&&!s.hasOwnProperty(te)&&We(t,n,te,null,s,Z);for(Q in s)if(Z=s[Q],st=a[Q],s.hasOwnProperty(Q)&&Z!==st&&(Z!=null||st!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(r(137,n));break;default:We(t,n,Q,Z,s,st)}return;default:if(jc(n)){for(var Se in a)Z=a[Se],a.hasOwnProperty(Se)&&Z!==void 0&&!s.hasOwnProperty(Se)&&Jh(t,n,Se,void 0,s,Z);for(lt in s)Z=s[lt],st=a[lt],!s.hasOwnProperty(lt)||Z===st||Z===void 0&&st===void 0||Jh(t,n,lt,Z,s,st);return}}for(var K in a)Z=a[K],a.hasOwnProperty(K)&&Z!=null&&!s.hasOwnProperty(K)&&We(t,n,K,null,s,Z);for(Mt in s)Z=s[Mt],st=a[Mt],!s.hasOwnProperty(Mt)||Z===st||Z==null&&st==null||We(t,n,Mt,Z,s,st)}function b_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,g=l.initiatorType,A=l.duration;if(c&&A&&b_(g)){for(g=0,A=l.responseEnd,s+=1;s<a.length;s++){var I=a[s],Q=I.startTime;if(Q>A)break;var lt=I.transferSize,Mt=I.initiatorType;lt&&b_(Mt)&&(I=I.responseEnd,g+=lt*(I<A?1:(A-Q)/(I-Q)))}if(--s,n+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var jh=null,$h=null;function ul(t){return t.nodeType===9?t:t.ownerDocument}function A_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function R_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function C_(t,n,a,s){return a=ul(a).createElement(t),a[Mn]=s,a[Ln]=n,Bn(a,t,n),Vt(a),a}function td(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ed=null;function My(){var t=window.event;return t&&t.type==="popstate"?t===ed?!1:(ed=t,!0):(ed=null,!1)}var nd=typeof setTimeout=="function"?setTimeout:void 0,yy=typeof clearTimeout=="function"?clearTimeout:void 0,w_=typeof Promise=="function"?Promise:void 0,D_=typeof requestAnimationFrame=="function"?requestAnimationFrame:nd,Ey=typeof queueMicrotask=="function"?queueMicrotask:typeof w_<"u"?function(t){return w_.resolve(null).then(t).catch(Ty)}:nd;function Ty(t){setTimeout(function(){throw t})}function sr(t){return t==="head"}function N_(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Ys(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")cd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,cd(a);for(var c=a.firstChild;c;){var g=c.nextSibling,A=c.nodeName;c[It]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&cd(t.ownerDocument.body);a=l}while(a);Ys(n)}function U_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function L_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function O_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function by(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function id(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return by(n,a,t)}function Ay(t){return t.documentElement.clientHeight}function Ry(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Cy(t,n,a,s,l,c,g,A,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var lt=Q.startViewTransition({update:function(){var Z=Q.defaultView,st=Z.navigation&&Z.navigation.transition,kt=Q.fonts.status;s();var te=[];if(kt==="loaded"&&(Ay(Q),Q.fonts.status==="loading"&&te.push(Q.fonts.ready)),kt=te.length,t!==null)for(var Se=t.suspenseyImages,K=0,V=0;V<Se.length;V++){var nt=Se[V];if(!nt.complete){var xt=nt.getBoundingClientRect();if(0<xt.bottom&&0<xt.right&&xt.top<Z.innerHeight&&xt.left<Z.innerWidth){if(K+=ev(nt),K>ic){te.length=kt;break}nt=new Promise(Ry.bind(nt)),te.push(nt)}}}if(0<te.length)return Z=Promise.race([Promise.all(te),new Promise(function(Jt){return setTimeout(Jt,500)})]).then(l,l),(st?Promise.allSettled([st.finished,Z]):Z).then(c,c);if(l(),st)return st.finished.then(c,c);c()},types:a});Q.__reactViewTransition=lt;var Mt=[];return lt.ready.then(function(){for(var Z=Q.documentElement.getAnimations({subtree:!0}),st=0;st<Z.length;st++){var kt=Z[st],te=kt.effect,Se=te.pseudoElement;if(Se!=null&&Se.startsWith("::view-transition")){Mt.push(kt),kt=te.getKeyframes();for(var K=Se=void 0,V=!0,nt=0;nt<kt.length;nt++){var xt=kt[nt],Jt=xt.width;if(Se===void 0)Se=Jt;else if(Se!==Jt){V=!1;break}if(Jt=xt.height,K===void 0)K=Jt;else if(K!==Jt){V=!1;break}delete xt.width,delete xt.height,xt.transform==="none"&&delete xt.transform}V&&Se!==void 0&&K!==void 0&&(te.setKeyframes(kt),V=getComputedStyle(te.target,te.pseudoElement),V.width!==Se||V.height!==K)&&(V=kt[0],V.width=Se,V.height=K,V=kt[kt.length-1],V.width=Se,V.height=K,te.setKeyframes(kt))}}g()},function(Z){Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&I(Z)}finally{s(),l(),g()}}),lt.finished.finally(function(){for(var Z=0;Z<Mt.length;Z++)Mt[Z].cancel();Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null),A()}),lt}catch{return s(),l(),g(),null}}function kr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}kr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},kr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},kr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function P_(t){return{name:t,group:new kr("group",t),imagePair:new kr("image-pair",t),old:new kr("old",t),new:new kr("new",t)}}function hi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}hi.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(z_(c,t,n,a)===-1){var g=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Gs(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:l}),_(this._fragmentFiber.child,!1,wy,t,A,s)}this._eventListeners=c}};function wy(t,n,a,s){return x(t).addEventListener(n,a,s),!1}hi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=z_(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=Gs(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,Dy,t,a,l),s.splice(n,1),c!==null&&c()}};function Dy(t,n,a,s){return x(t).removeEventListener(n,a,s),!1}function Gs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function I_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function z_(t,n,a,s){if(t.length===0)return-1;s=I_(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&I_(c.optionsOrUseCapture)===s)return l}return-1}hi.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,Gs(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,Gs(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},hi.prototype.focus=function(t){_(this._fragmentFiber.child,!0,B_,t,void 0,void 0)};function B_(t,n){return t.tag===6?!1:(t=x(t),Vy(t,n))}hi.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,ad,n,void 0,void 0);for(var a=n.length-1;0<=a&&!B_(n[a],t);a--);};function ad(t,n){return n.push(t),!1}hi.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=x(t),t=ul(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,Ny,t,void 0,void 0))};function Ny(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}hi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,Uy,t,void 0,void 0)};function Uy(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}hi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,Ly,t,void 0,void 0);for(var a=n=0;a<Bi.length;a++){var s=Bi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Bi[n++]=s}Bi.length=n}};function Ly(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var Bi=[],rd=!1;function Oy(t,n,a){Bi.push({fragmentInstance:t,observer:n,instance:a}),rd||(rd=!0,Xy(function(){rd=!1;var s=Bi;Bi=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}hi.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,Py,t,void 0,void 0),t};function Py(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}hi.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},hi.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,ad,a,void 0,void 0);var s=x(n);if(a.length===0){if(a=s,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),l=x(a[a.length-1]);var c=E(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),A=l.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=s&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||I||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Iy(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Iy(t,n,a,s,l){var c=Xt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=O(a,c,P),n===null?n=!1:(_(n,!0,z,c,a),c=M,M=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=O(s,c,P),n===null?n=!1:(_(n,!0,L,c,s),c=M,N=M=null,n=c!==null)),n):!1}function F_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}hi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];_(this._fragmentFiber.child,!1,ad,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=b(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=x(s),F_(t,a);return}if(s=x(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=x(l),F_(l,a)):x(l).scrollIntoView(t),s+=a?-1:1}};function zy(t,n){return t=x(t),H_(t,n),!1}function H_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function G_(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,Gs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,A=0;A<Bi.length;A++){var I=Bi[A];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(Bi[g++]=I)}Bi.length=g,c.observe(t)}),H_(t,n))}function By(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,Gs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?Oy(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function sd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":sd(a),zt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Fy(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[It])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ai(t.nextSibling),t===null)break}return null}function Hy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ai(t.nextSibling),t===null))return null;return t}function V_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ai(t.nextSibling),t===null))return null;return t}function od(t){return t.data==="$?"||t.data==="$~"}function ld(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Gy(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ai(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ud=null;function X_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ai(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function k_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Vy(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function Xy(t){D_(function(){D_(function(n){return t(n)})})}function W_(t,n,a){switch(n=ul(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function q_(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&We(t,n,s,null,vy,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Wi&&(t.onclick=null),zt(t)}function cd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);zt(t)}var Ri=new Map,Y_=new Set;function cl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ta=Gt.d;Gt.d={f:ky,r:Wy,D:qy,C:Yy,L:Zy,m:Ky,X:Jy,S:Qy,M:jy};function ky(){var t=Ta.f(),n=Zu();return t||n}function Wy(t){var n=jt(t);n!==null&&n.tag===5&&n.type==="form"?Kg(n):Ta.r(t)}var Vs=typeof document>"u"?null:document;function Z_(t,n,a){var s=Vs;if(s&&typeof n=="string"&&n){var l=Si(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Y_.has(l)||(Y_.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Bn(n,"link",t),Vt(n),s.head.appendChild(n)))}}function qy(t){Ta.D(t),Z_("dns-prefetch",t,null)}function Yy(t,n){Ta.C(t,n),Z_("preconnect",t,n)}function Zy(t,n,a){Ta.L(t,n,a);var s=Vs;if(s&&t&&n){var l='link[rel="preload"][as="'+Si(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Si(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Si(a.imageSizes)+'"]')):l+='[href="'+Si(t)+'"]';var c=l;switch(n){case"style":c=Xs(t);break;case"script":c=ks(t)}if(!(Ri.has(c)||(t=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ri.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(fl(c))||n==="script"&&s.querySelector(hl(c))))){var g=s.createElement("link");Bn(g,"link",t),n==="style"&&(g[Kt]=!0,g.onload=g.onerror=function(){Ee(g)}),Vt(g),s.head.appendChild(g)}}}function Ky(t,n){Ta.m(t,n);var a=Vs;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+Si(s)+'"][href="'+Si(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=ks(t)}if(!Ri.has(c)&&(t=y({rel:"modulepreload",href:t},n),Ri.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(hl(c)))return}s=a.createElement("link"),Bn(s,"link",t),Vt(s),a.head.appendChild(s)}}}function Qy(t,n,a){Ta.S(t,n,a);var s=Vs;if(s&&t){var l=ge(s).hoistableStyles,c=Xs(t);n=n||"default";var g=l.get(c);if(!g){var A={loading:0,preload:null};if(g=s.querySelector(fl(c)))A.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ri.get(c))&&fd(t,a);var I=g=s.createElement("link");Vt(I),Bn(I,"link",t),I._p=new Promise(function(Q,lt){I.onload=Q,I.onerror=lt}),I.addEventListener("load",function(){A.loading|=1}),I.addEventListener("error",function(){A.loading|=2}),A.loading|=4,ec(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:A},l.set(c,g)}}}function Jy(t,n){Ta.X(t,n);var a=Vs;if(a&&t){var s=ge(a).hoistableScripts,l=ks(t),c=s.get(l);c||(c=a.querySelector(hl(l)),c||(t=y({src:t,async:!0},n),(n=Ri.get(l))&&hd(t,n),c=a.createElement("script"),Vt(c),Bn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function jy(t,n){Ta.M(t,n);var a=Vs;if(a&&t){var s=ge(a).hoistableScripts,l=ks(t),c=s.get(l);c||(c=a.querySelector(hl(l)),c||(t=y({src:t,async:!0,type:"module"},n),(n=Ri.get(l))&&hd(t,n),c=a.createElement("script"),Vt(c),Bn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function K_(t,n,a,s){var l=(l=nn.current)?cl(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Xs(a.href),n=ge(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Xs(a.href);var c=ge(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(fl(t)))?c._p||(g.instance=c,g.state.loading=5):(c=Ri.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ri.set(t,c)),$y(l,t,c,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=ks(a),n=ge(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Xs(t){return'href="'+Si(t)+'"'}function fl(t){return'link[rel="stylesheet"]['+t+"]"}function Q_(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function $y(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Kt]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Kt]=!0,n.onload=n.onerror=Ee.bind(null,n),Bn(n,"link",a),Vt(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function ks(t){return'[src="'+Si(t)+'"]'}function hl(t){return"script[async]"+t}function J_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+Si(a.href)+'"]');if(s)return n.instance=s,Vt(s),s;var l=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Vt(s),Bn(s,"style",l),ec(s,a.precedence,t),n.instance=s;case"stylesheet":l=Xs(a.href);var c=t.querySelector(fl(l));if(c)return n.state.loading|=4,n.instance=c,Vt(c),c;s=Q_(a),(l=Ri.get(l))&&fd(s,l),c=(t.ownerDocument||t).createElement("link"),Vt(c);var g=c;return g._p=new Promise(function(A,I){g.onload=A,g.onerror=I}),Bn(c,"link",s),n.state.loading|=4,ec(c,a.precedence,t),n.instance=c;case"script":return c=ks(a.src),(l=t.querySelector(hl(c)))?(n.instance=l,Vt(l),l):(s=a,(l=Ri.get(c))&&(s=y({},a),hd(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Vt(l),Bn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,ec(s,a.precedence,t));return n.instance}function ec(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,g=0;g<s.length;g++){var A=s[g];if(A.dataset.precedence===n)c=A;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function fd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function hd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var nc=null;function j_(t,n,a){if(nc===null){var s=new Map,l=nc=new Map;l.set(a,s)}else l=nc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[It]||c[Mn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var A=s.get(g);A?A.push(c):s.set(g,[c])}}return s}function dd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function tE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function $_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function tv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ev(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function nv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=ev(n),t.suspenseyImages.push(n)),t=iE.bind(t),n.decode().then(t,t))}function eE(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Xs(s.href),c=n.querySelector(fl(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=dl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Vt(c);return}c=n.ownerDocument||n,s=Q_(s),(l=Ri.get(l))&&fd(s,l),c=c.createElement("link"),Vt(c);var g=c;g._p=new Promise(function(A,I){g.onload=A,g.onerror=I}),Bn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=dl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ic=0;function nE(t,n){return t.stylesheets&&t.count===0&&rc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&rc(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&ic===0&&(ic=62500*xy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&rc(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>ic?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function iv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)rc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function dl(){this.count--,iv(this)}function iE(){this.imgCount--,iv(this)}var ac=null;function rc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ac=new Map,n.forEach(aE,t),ac=null,dl.call(t))}function aE(t,n){if(!(n.state.loading&4)){var a=ac.get(t);if(a)var s=a.get(null);else{a=new Map,ac.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),c=a.get(g)||s,c===s&&a.set(null,l),a.set(g,l),this.count++,s=dl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Ws={$$typeof:W,Provider:null,Consumer:null,_currentValue:xe,_currentValue2:xe,_threadCount:0};function rE(t,n,a,s,l,c,g,A,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ss(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ss(0),this.hiddenUpdates=ss(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function av(t,n,a,s,l,c,g,A,I,Q,lt,Mt){return t=new rE(t,n,a,g,I,Q,lt,Mt,A),n=1,c===!0&&(n|=24),c=jn(3,null,null,n),t.current=c,c.stateNode=t,n=Cf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},Uf(c),t}function rv(t){return t?(t=_s,t):_s}function sv(t,n,a,s,l,c){l=rv(l),s.context===null?s.context=l:s.pendingContext=l,s=Za(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Ka(t,s,n),a!==null&&(ni(a,t,n),ko(a,t,n))}function ov(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function pd(t,n){ov(t,n),(t=t.alternate)&&ov(t,n)}function lv(t){if(t.tag===13||t.tag===31){var n=Rr(t,67108864);n!==null&&ni(n,t,67108864),pd(t,67108864)}}function uv(t){if(t.tag===13||t.tag===31){var n=fi();n=Ro(n);var a=Rr(t,n);a!==null&&ni(a,t,n),pd(t,n)}}var qs=!0;function sE(t,n,a,s){var l=yt.T;yt.T=null;var c=Gt.p;try{Gt.p=2,md(t,n,a,s)}finally{Gt.p=c,yt.T=l}}function oE(t,n,a,s){var l=yt.T;yt.T=null;var c=Gt.p;try{Gt.p=8,md(t,n,a,s)}finally{Gt.p=c,yt.T=l}}function md(t,n,a,s){if(qs){var l=gd(s);if(l===null)Qh(t,n,s,sc,a),fv(t,s);else if(uE(l,t,n,a,s))s.stopPropagation();else if(fv(t,s),n&4&&-1<lE.indexOf(t)){for(;l!==null;){var c=jt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Ni(c.pendingLanes);if(g!==0){var A=c;for(A.pendingLanes|=2,A.entangledLanes|=2;g;){var I=1<<31-Qt(g);A.entanglements[1]|=I,g&=~I}ea(c),(He&6)===0&&(Wu=dt()+500,sl(0))}}break;case 31:case 13:A=Rr(c,2),A!==null&&ni(A,c,2),Zu(),pd(c,2)}if(c=gd(s),c===null&&Qh(t,n,s,sc,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else Qh(t,n,s,null,a)}}function gd(t){return t=tf(t),_d(t)}var sc=null;function _d(t){if(sc=null,t=Xt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return sc=t,null}function cv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mt()){case Ot:return 2;case B:return 8;case _t:case pt:return 32;case Bt:return 268435456;default:return 32}default:return 32}}var vd=!1,or=null,lr=null,ur=null,pl=new Map,ml=new Map,cr=[],lE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fv(t,n){switch(t){case"focusin":case"focusout":or=null;break;case"dragenter":case"dragleave":lr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":pl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ml.delete(n.pointerId)}}function gl(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=jt(n),n!==null&&lv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function uE(t,n,a,s,l){switch(n){case"focusin":return or=gl(or,t,n,a,s,l),!0;case"dragenter":return lr=gl(lr,t,n,a,s,l),!0;case"mouseover":return ur=gl(ur,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return pl.set(c,gl(pl.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,ml.set(c,gl(ml.get(c)||null,t,n,a,s,l)),!0}return!1}function hv(t){var n=Xt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,ql(t.priority,function(){uv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,ql(t.priority,function(){uv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function oc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=gd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);$c=s,a.target.dispatchEvent(s),$c=null}else return n=jt(a),n!==null&&lv(n),t.blockedOn=a,!1;n.shift()}return!0}function dv(t,n,a){oc(t)&&a.delete(n)}function cE(){vd=!1,or!==null&&oc(or)&&(or=null),lr!==null&&oc(lr)&&(lr=null),ur!==null&&oc(ur)&&(ur=null),pl.forEach(dv),ml.forEach(dv)}function lc(t,n){t.blockedOn===n&&(t.blockedOn=null,vd||(vd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,cE)))}var uc=null;function pv(t){uc!==t&&(uc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){uc===t&&(uc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(_d(s||a)===null)continue;break}var c=jt(a);c!==null&&(t.splice(n,3),n-=3,$f(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Ys(t){function n(I){return lc(I,t)}or!==null&&lc(or,t),lr!==null&&lc(lr,t),ur!==null&&lc(ur,t),pl.forEach(n),ml.forEach(n);for(var a=0;a<cr.length;a++){var s=cr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<cr.length&&(a=cr[0],a.blockedOn===null);)hv(a),a.blockedOn===null&&cr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],g=l[Ln]||null;if(typeof c=="function")g||pv(a);else if(g){var A=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[Ln]||null)A=g.formAction;else if(_d(l)!==null)continue}else A=g.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),pv(a)}}}function mv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function Sd(t){this._internalRoot=t}cc.prototype.render=Sd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=fi();sv(a,s,t,n,null,null)},cc.prototype.unmount=Sd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;sv(t.current,2,null,t,null,null),Zu(),n[R]=null}};function cc(t){this._internalRoot=t}cc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Co();t={blockedOn:null,target:t,priority:n};for(var a=0;a<cr.length&&n!==0&&n<cr[a].priority;a++);cr.splice(a,0,t),a===0&&hv(t)}};var gv=e.version;if(gv!=="19.3.1")throw Error(r(527,gv,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var fE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fc.isDisabled&&fc.supportsFiber)try{ee=fc.inject(fE),se=fc}catch{}}return _l.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=r0,c=s0,g=o0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=av(t,1,!1,null,null,a,s,null,l,c,g,mv),t[R]=n.current,Kh(t),new Sd(n)},_l.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=r0,g=s0,A=o0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=av(t,1,!0,n,a??null,s,l,I,c,g,A,mv),n.context=rv(null),a=n.current,s=fi(),s=Ro(s),l=Za(s),l.callback=null,Ka(a,l,s),a=s,n.current.lanes=a,Ba(n,a),ea(n),t[R]=n.current,Kh(t),new cc(n)},_l.version="19.3.1",_l}var Tv;function xE(){if(Tv)return Md.exports;Tv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Md.exports=SE(),Md.exports}var ME=xE();const qp="187",yE=0,bv=1,EE=2,Dl=1,TE=2,Cl=3,Jr=0,Qn=1,Da=2,po=0,Nl=1,Av=2,Rv=3,Cv=4,bE=5,fo=100,AE=101,RE=102,CE=103,wE=104,DE=200,NE=201,UE=202,LE=203,PS=204,IS=205,OE=206,PE=207,IE=208,zE=209,BE=210,FE=211,HE=212,GE=213,VE=214,jd=0,$d=1,tp=2,Il=3,ep=4,np=5,ip=6,ap=7,Yp=0,XE=1,kE=2,Ua=0,zS=1,BS=2,FS=3,Zp=4,HS=5,GS=6,VS=7,XS=300,_o=301,zl=302,bd=303,Ad=304,rp=1e3,Na=1001,sp=1002,Hn=1003,WE=1004,hc=1005,ii=1006,Rd=1007,Sr=1008,gi=1009,kS=1010,WS=1011,Bl=1012,Kp=1013,la=1014,Xi=1015,ua=1016,Qp=1017,Jp=1018,vo=1020,qS=35902,YS=35899,ZS=1021,KS=1022,sa=1023,yr=1026,xr=1027,jp=1028,$p=1029,jr=1030,tm=1031,em=1033,Ic=33776,zc=33777,Bc=33778,Fc=33779,op=35840,lp=35841,up=35842,cp=35843,fp=36196,hp=37492,dp=37496,pp=37488,mp=37489,Gc=37490,gp=37491,_p=37808,vp=37809,Sp=37810,xp=37811,Mp=37812,yp=37813,Ep=37814,Tp=37815,bp=37816,Ap=37817,Rp=37818,Cp=37819,wp=37820,Dp=37821,Np=36492,Up=36494,Lp=36495,Op=36283,Pp=36284,Vc=36285,Ip=36286,qE=3200,Xc=0,YE=1,vr="",mi="srgb",kc="srgb-linear",Wc="linear",qe="srgb",Cd=7680,ZE=519,KE=512,QE=513,JE=514,QS=515,jE=516,$E=517,JS=518,jS=519,tT=35044,wv="300 es",ki=2e3,Fl=2001;function eT(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function qc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function nT(){const o=qc("canvas");return o.style.display="block",o}const Dv={};function Nv(...o){const e="THREE."+o.shift();console.log(e,...o)}function $S(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function fe(...o){o=$S(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Ie(...o){o=$S(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function mo(...o){const e=o.join(" ");e in Dv||(Dv[e]=!0,fe(...o))}function iT(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const aT={[jd]:jd,[tp]:ip,[ep]:ep,[Il]:np,[$d]:$d,[ip]:tp,[ap]:ap,[np]:Il};class ts{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uv=1234567;const Ul=Math.PI/180,Hl=180/Math.PI;function Mo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[r&255]+Vn[r>>8&255]+Vn[r>>16&255]+Vn[r>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function nm(o,e){return(o%e+e)%e}function rT(o,e,i,r,u){return r+(o-e)*(u-r)/(i-e)}function sT(o,e,i){return o!==e?(i-o)/(e-o):0}function Ll(o,e,i){return(1-i)*o+i*e}function oT(o,e,i,r){return Ll(o,e,1-Math.exp(-i*r))}function lT(o,e=1){return e-Math.abs(nm(o,e*2)-e)}function uT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function cT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function fT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function hT(o,e){return o+Math.random()*(e-o)}function dT(o){return o*(.5-Math.random())}function pT(o){o!==void 0&&(Uv=o);let e=Uv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mT(o){return o*Ul}function gT(o){return o*Hl}function _T(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function vT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function tx(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function ST(o,e,i,r,u){const f=Math.cos,h=Math.sin,d=f(i/2),m=h(i/2),p=f((e+r)/2),v=h((e+r)/2),_=f((e-r)/2),S=h((e-r)/2),E=f((r-e)/2),b=h((r-e)/2);switch(u){case"XYX":o.set(d*v,m*_,m*S,d*p);break;case"YZY":o.set(m*S,d*v,m*_,d*p);break;case"ZXZ":o.set(m*_,m*S,d*v,d*p);break;case"XZX":o.set(d*v,m*b,m*E,d*p);break;case"YXY":o.set(m*E,d*v,m*b,d*p);break;case"ZYZ":o.set(m*b,m*E,d*v,d*p);break;default:fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function im(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ex(o,e){if(e.constructor===Float32Array)return o;const i=im(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function nx(o,e){if(e.constructor===Float32Array)return o;const i=im(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Zs={DEG2RAD:Ul,RAD2DEG:Hl,generateUUID:Mo,clamp:Re,euclideanModulo:nm,mapLinear:rT,inverseLerp:sT,lerp:Ll,damp:oT,pingpong:lT,smoothstep:uT,smootherstep:cT,randInt:fT,randFloat:hT,randFloatSpread:dT,seededRandom:pT,degToRad:mT,radToDeg:gT,isPowerOfTwo:_T,ceilPowerOfTwo:vT,floorPowerOfTwo:tx,setQuaternionFromProperEuler:ST,normalize:nx,denormalize:ex},fm=class fm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*u+e.x,this.y=f*u+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fm.prototype.isVector2=!0;let Ce=fm;class Pa{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,h,d){let m=r[u+0],p=r[u+1],v=r[u+2],_=r[u+3],S=f[h+0],E=f[h+1],b=f[h+2],w=f[h+3];if(_!==w||m!==S||p!==E||v!==b){let x=m*S+p*E+v*b+_*w;x<0&&(S=-S,E=-E,b=-b,w=-w,x=-x);let M=1-d;if(x<.9995){const N=Math.acos(x),z=Math.sin(N);M=Math.sin(M*N)/z,d=Math.sin(d*N)/z,m=m*M+S*d,p=p*M+E*d,v=v*M+b*d,_=_*M+w*d}else{m=m*M+S*d,p=p*M+E*d,v=v*M+b*d,_=_*M+w*d;const N=1/Math.sqrt(m*m+p*p+v*v+_*_);m*=N,p*=N,v*=N,_*=N}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,u,f,h){const d=r[u],m=r[u+1],p=r[u+2],v=r[u+3],_=f[h],S=f[h+1],E=f[h+2],b=f[h+3];return e[i]=d*b+v*_+m*E-p*S,e[i+1]=m*b+v*S+p*_-d*E,e[i+2]=p*b+v*E+d*S-m*_,e[i+3]=v*b-d*_-m*S-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(r/2),v=d(u/2),_=d(f/2),S=m(r/2),E=m(u/2),b=m(f/2);switch(h){case"XYZ":this._x=S*v*_+p*E*b,this._y=p*E*_-S*v*b,this._z=p*v*b+S*E*_,this._w=p*v*_-S*E*b;break;case"YXZ":this._x=S*v*_+p*E*b,this._y=p*E*_-S*v*b,this._z=p*v*b-S*E*_,this._w=p*v*_+S*E*b;break;case"ZXY":this._x=S*v*_-p*E*b,this._y=p*E*_+S*v*b,this._z=p*v*b+S*E*_,this._w=p*v*_-S*E*b;break;case"ZYX":this._x=S*v*_-p*E*b,this._y=p*E*_+S*v*b,this._z=p*v*b-S*E*_,this._w=p*v*_+S*E*b;break;case"YZX":this._x=S*v*_+p*E*b,this._y=p*E*_+S*v*b,this._z=p*v*b-S*E*_,this._w=p*v*_-S*E*b;break;case"XZY":this._x=S*v*_-p*E*b,this._y=p*E*_-S*v*b,this._z=p*v*b+S*E*_,this._w=p*v*_+S*E*b;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],h=i[1],d=i[5],m=i[9],p=i[2],v=i[6],_=i[10],S=r+d+_;if(S>0){const E=.5/Math.sqrt(S+1);this._w=.25/E,this._x=(v-m)*E,this._y=(f-p)*E,this._z=(h-u)*E}else if(r>d&&r>_){const E=2*Math.sqrt(1+r-d-_);this._w=(v-m)/E,this._x=.25*E,this._y=(u+h)/E,this._z=(f+p)/E}else if(d>_){const E=2*Math.sqrt(1+d-r-_);this._w=(f-p)/E,this._x=(u+h)/E,this._y=.25*E,this._z=(m+v)/E}else{const E=2*Math.sqrt(1+_-r-d);this._w=(h-u)/E,this._x=(f+p)/E,this._y=(m+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,h=e._w,d=i._x,m=i._y,p=i._z,v=i._w;return this._x=r*v+h*d+u*p-f*m,this._y=u*v+h*m+f*d-r*p,this._z=f*v+h*p+r*m-u*d,this._w=h*v-r*d-u*m-f*p,this._onChangeCallback(),this}slerp(e,i){let r=e._x,u=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,u=-u,f=-f,h=-h,d=-d);let m=1-i;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);m=Math.sin(m*p)/v,i=Math.sin(i*p)/v,this._x=this._x*m+r*i,this._y=this._y*m+u*i,this._z=this._z*m+f*i,this._w=this._w*m+h*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+u*i,this._z=this._z*m+f*i,this._w=this._w*m+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hm=class hm{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Lv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Lv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*u-d*r),v=2*(d*i-f*u),_=2*(f*r-h*i);return this.x=i+m*p+h*_-d*v,this.y=r+m*v+d*p-f*_,this.z=u+m*_+f*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,h=i.x,d=i.y,m=i.z;return this.x=u*m-f*d,this.y=f*h-r*m,this.z=r*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return wd.copy(this).projectOnVector(e),this.sub(wd)}reflect(e){return this.sub(wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hm.prototype.isVector3=!0;let ot=hm;const wd=new ot,Lv=new Pa,dm=class dm{constructor(e,i,r,u,f,h,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,m,p)}set(e,i,r,u,f,h,d,m,p){const v=this.elements;return v[0]=e,v[1]=u,v[2]=d,v[3]=i,v[4]=f,v[5]=m,v[6]=r,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[3],m=r[6],p=r[1],v=r[4],_=r[7],S=r[2],E=r[5],b=r[8],w=u[0],x=u[3],M=u[6],N=u[1],z=u[4],L=u[7],P=u[2],O=u[5],y=u[8];return f[0]=h*w+d*N+m*P,f[3]=h*x+d*z+m*O,f[6]=h*M+d*L+m*y,f[1]=p*w+v*N+_*P,f[4]=p*x+v*z+_*O,f[7]=p*M+v*L+_*y,f[2]=S*w+E*N+b*P,f[5]=S*x+E*z+b*O,f[8]=S*M+E*L+b*y,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-r*f*v+r*d*m+u*f*p-u*h*m}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8],_=v*h-d*p,S=d*m-v*f,E=p*f-h*m,b=i*_+r*S+u*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=_*w,e[1]=(u*p-v*r)*w,e[2]=(d*r-u*h)*w,e[3]=S*w,e[4]=(v*i-u*m)*w,e[5]=(u*f-d*i)*w,e[6]=E*w,e[7]=(r*m-p*i)*w,e[8]=(h*i-r*f)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,h,d){const m=Math.cos(f),p=Math.sin(f);return this.set(r*m,r*p,-r*(m*h+p*d)+h+e,-u*p,u*m,-u*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return mo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dd.makeScale(e,i)),this}rotate(e){return mo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dd.makeRotation(-e)),this}translate(e,i){return mo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dm.prototype.isMatrix3=!0;let pe=dm;const Dd=new pe,Ov=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pv=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xT(){const o={enabled:!0,workingColorSpace:kc,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===qe&&(u.r=La(u.r),u.g=La(u.g),u.b=La(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===qe&&(u.r=go(u.r),u.g=go(u.g),u.b=go(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===vr?Wc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[h].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[kc]:{primaries:e,whitePoint:r,transfer:Wc,toXYZ:Ov,fromXYZ:Pv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:e,whitePoint:r,transfer:qe,toXYZ:Ov,fromXYZ:Pv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),o}const Ue=xT();function La(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function go(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ks;class MT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ks===void 0&&(Ks=qc("canvas")),Ks.width=e.width,Ks.height=e.height;const u=Ks.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=Ks}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=qc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=La(f[h]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(La(i[r]/255)*255):i[r]=La(i[r]);return{data:i,width:e.width,height:e.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yT=0;class am{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=Mo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(Nd(u[h].image)):f.push(Nd(u[h]))}else f=Nd(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function Nd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?MT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let ET=0;const Ud=new ot;class kn extends ts{constructor(e=kn.DEFAULT_IMAGE,i=kn.DEFAULT_MAPPING,r=Na,u=Na,f=ii,h=Sr,d=sa,m=gi,p=kn.DEFAULT_ANISOTROPY,v=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ET++}),this.uuid=Mo(),this.name="",this.source=new am(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ud).x}get height(){return this.source.getSize(Ud).y}get depth(){return this.source.getSize(Ud).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){fe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){fe(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==XS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rp:e.x=e.x-Math.floor(e.x);break;case Na:e.x=e.x<0?0:1;break;case sp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rp:e.y=e.y-Math.floor(e.y);break;case Na:e.y=e.y<0?0:1;break;case sp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=XS;kn.DEFAULT_ANISOTROPY=1;const pm=class pm{constructor(e=0,i=0,r=0,u=1){this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const m=e.elements,p=m[0],v=m[4],_=m[8],S=m[1],E=m[5],b=m[9],w=m[2],x=m[6],M=m[10];if(Math.abs(v-S)<.01&&Math.abs(_-w)<.01&&Math.abs(b-x)<.01){if(Math.abs(v+S)<.1&&Math.abs(_+w)<.1&&Math.abs(b+x)<.1&&Math.abs(p+E+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(p+1)/2,L=(E+1)/2,P=(M+1)/2,O=(v+S)/4,y=(_+w)/4,C=(b+x)/4;return z>L&&z>P?z<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(z),u=O/r,f=y/r):L>P?L<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(L),r=O/u,f=C/u):P<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(P),r=y/f,u=C/f),this.set(r,u,f,i),this}let N=Math.sqrt((x-b)*(x-b)+(_-w)*(_-w)+(S-v)*(S-v));return Math.abs(N)<.001&&(N=1),this.x=(x-b)/N,this.y=(_-w)/N,this.z=(S-v)/N,this.w=Math.acos((p+E+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pm.prototype.isVector4=!0;let un=pm;class TT extends ts{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new un(0,0,e,i),this.scissorTest=!1,this.viewport=new un(0,0,e,i),this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=new kn({width:e,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new am(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oa extends TT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class ix extends kn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bT extends kn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Yc=class Yc{constructor(e,i,r,u,f,h,d,m,p,v,_,S,E,b,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,m,p,v,_,S,E,b,w,x)}set(e,i,r,u,f,h,d,m,p,v,_,S,E,b,w,x){const M=this.elements;return M[0]=e,M[4]=i,M[8]=r,M[12]=u,M[1]=f,M[5]=h,M[9]=d,M[13]=m,M[2]=p,M[6]=v,M[10]=_,M[14]=S,M[3]=E,M[7]=b,M[11]=w,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yc().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,r=e.elements,u=1/Qs.setFromMatrixColumn(e,0).length(),f=1/Qs.setFromMatrixColumn(e,1).length(),h=1/Qs.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),m=Math.cos(u),p=Math.sin(u),v=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const S=h*v,E=h*_,b=d*v,w=d*_;i[0]=m*v,i[4]=-m*_,i[8]=p,i[1]=E+b*p,i[5]=S-w*p,i[9]=-d*m,i[2]=w-S*p,i[6]=b+E*p,i[10]=h*m}else if(e.order==="YXZ"){const S=m*v,E=m*_,b=p*v,w=p*_;i[0]=S+w*d,i[4]=b*d-E,i[8]=h*p,i[1]=h*_,i[5]=h*v,i[9]=-d,i[2]=E*d-b,i[6]=w+S*d,i[10]=h*m}else if(e.order==="ZXY"){const S=m*v,E=m*_,b=p*v,w=p*_;i[0]=S-w*d,i[4]=-h*_,i[8]=b+E*d,i[1]=E+b*d,i[5]=h*v,i[9]=w-S*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const S=h*v,E=h*_,b=d*v,w=d*_;i[0]=m*v,i[4]=b*p-E,i[8]=S*p+w,i[1]=m*_,i[5]=w*p+S,i[9]=E*p-b,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const S=h*m,E=h*p,b=d*m,w=d*p;i[0]=m*v,i[4]=w-S*_,i[8]=b*_+E,i[1]=_,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=E*_+b,i[10]=S-w*_}else if(e.order==="XZY"){const S=h*m,E=h*p,b=d*m,w=d*p;i[0]=m*v,i[4]=-_,i[8]=p*v,i[1]=S*_+w,i[5]=h*v,i[9]=E*_-b,i[2]=b*_-E,i[6]=d*v,i[10]=w*_+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(AT,e,RT)}lookAt(e,i,r){const u=this.elements;return di.subVectors(e,i),di.lengthSq()===0&&(di.z=1),di.normalize(),hr.crossVectors(r,di),hr.lengthSq()===0&&(Math.abs(r.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),hr.crossVectors(r,di)),hr.normalize(),dc.crossVectors(di,hr),u[0]=hr.x,u[4]=dc.x,u[8]=di.x,u[1]=hr.y,u[5]=dc.y,u[9]=di.y,u[2]=hr.z,u[6]=dc.z,u[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[4],m=r[8],p=r[12],v=r[1],_=r[5],S=r[9],E=r[13],b=r[2],w=r[6],x=r[10],M=r[14],N=r[3],z=r[7],L=r[11],P=r[15],O=u[0],y=u[4],C=u[8],tt=u[12],X=u[1],Y=u[5],at=u[9],ft=u[13],k=u[2],W=u[6],F=u[10],H=u[14],ct=u[3],et=u[7],ut=u[11],St=u[15];return f[0]=h*O+d*X+m*k+p*ct,f[4]=h*y+d*Y+m*W+p*et,f[8]=h*C+d*at+m*F+p*ut,f[12]=h*tt+d*ft+m*H+p*St,f[1]=v*O+_*X+S*k+E*ct,f[5]=v*y+_*Y+S*W+E*et,f[9]=v*C+_*at+S*F+E*ut,f[13]=v*tt+_*ft+S*H+E*St,f[2]=b*O+w*X+x*k+M*ct,f[6]=b*y+w*Y+x*W+M*et,f[10]=b*C+w*at+x*F+M*ut,f[14]=b*tt+w*ft+x*H+M*St,f[3]=N*O+z*X+L*k+P*ct,f[7]=N*y+z*Y+L*W+P*et,f[11]=N*C+z*at+L*F+P*ut,f[15]=N*tt+z*ft+L*H+P*St,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],h=e[1],d=e[5],m=e[9],p=e[13],v=e[2],_=e[6],S=e[10],E=e[14],b=e[3],w=e[7],x=e[11],M=e[15],N=m*E-p*S,z=d*E-p*_,L=d*S-m*_,P=h*E-p*v,O=h*S-m*v,y=h*_-d*v;return i*(w*N-x*z+M*L)-r*(b*N-x*P+M*O)+u*(b*z-w*P+M*y)-f*(b*L-w*O+x*y)}determinantAffine(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[1],h=e[5],d=e[9],m=e[2],p=e[6],v=e[10];return i*(h*v-d*p)-r*(f*v-d*m)+u*(f*p-h*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],m=e[6],p=e[7],v=e[8],_=e[9],S=e[10],E=e[11],b=e[12],w=e[13],x=e[14],M=e[15],N=i*d-r*h,z=i*m-u*h,L=i*p-f*h,P=r*m-u*d,O=r*p-f*d,y=u*p-f*m,C=v*w-_*b,tt=v*x-S*b,X=v*M-E*b,Y=_*x-S*w,at=_*M-E*w,ft=S*M-E*x,k=N*ft-z*at+L*Y+P*X-O*tt+y*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/k;return e[0]=(d*ft-m*at+p*Y)*W,e[1]=(u*at-r*ft-f*Y)*W,e[2]=(w*y-x*O+M*P)*W,e[3]=(S*O-_*y-E*P)*W,e[4]=(m*X-h*ft-p*tt)*W,e[5]=(i*ft-u*X+f*tt)*W,e[6]=(x*L-b*y-M*z)*W,e[7]=(v*y-S*L+E*z)*W,e[8]=(h*at-d*X+p*C)*W,e[9]=(r*X-i*at-f*C)*W,e[10]=(b*O-w*L+M*N)*W,e[11]=(_*L-v*O-E*N)*W,e[12]=(d*tt-h*Y-m*C)*W,e[13]=(i*Y-r*tt+u*C)*W,e[14]=(w*z-b*P-x*N)*W,e[15]=(v*P-_*z+S*N)*W,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,h=e.x,d=e.y,m=e.z,p=f*h,v=f*d;return this.set(p*h+r,p*d-u*m,p*m+u*d,0,p*d+u*m,v*d+r,v*m-u*h,0,p*m-u*d,v*m+u*h,f*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,h){return this.set(1,r,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,h=i._y,d=i._z,m=i._w,p=f+f,v=h+h,_=d+d,S=f*p,E=f*v,b=f*_,w=h*v,x=h*_,M=d*_,N=m*p,z=m*v,L=m*_,P=r.x,O=r.y,y=r.z;return u[0]=(1-(w+M))*P,u[1]=(E+L)*P,u[2]=(b-z)*P,u[3]=0,u[4]=(E-L)*O,u[5]=(1-(S+M))*O,u[6]=(x+N)*O,u[7]=0,u[8]=(b+z)*y,u[9]=(x-N)*y,u[10]=(1-(S+w))*y,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let h=Qs.set(u[0],u[1],u[2]).length();const d=Qs.set(u[4],u[5],u[6]).length(),m=Qs.set(u[8],u[9],u[10]).length();f<0&&(h=-h),Fi.copy(this);const p=1/h,v=1/d,_=1/m;return Fi.elements[0]*=p,Fi.elements[1]*=p,Fi.elements[2]*=p,Fi.elements[4]*=v,Fi.elements[5]*=v,Fi.elements[6]*=v,Fi.elements[8]*=_,Fi.elements[9]*=_,Fi.elements[10]*=_,i.setFromRotationMatrix(Fi),r.x=h,r.y=d,r.z=m,this}makePerspective(e,i,r,u,f,h,d=ki,m=!1){const p=this.elements,v=2*f/(i-e),_=2*f/(r-u),S=(i+e)/(i-e),E=(r+u)/(r-u);let b,w;if(m)b=f/(h-f),w=h*f/(h-f);else if(d===ki)b=-(h+f)/(h-f),w=-2*h*f/(h-f);else if(d===Fl)b=-h/(h-f),w=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=_,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,u,f,h,d=ki,m=!1){const p=this.elements,v=2/(i-e),_=2/(r-u),S=-(i+e)/(i-e),E=-(r+u)/(r-u);let b,w;if(m)b=1/(h-f),w=h/(h-f);else if(d===ki)b=-2/(h-f),w=-(h+f)/(h-f);else if(d===Fl)b=-1/(h-f),w=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=_,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=b,p[14]=w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Yc.prototype.isMatrix4=!0;let Je=Yc;const Qs=new ot,Fi=new Je,AT=new ot(0,0,0),RT=new ot(1,1,1),hr=new ot,dc=new ot,di=new ot,Iv=new Je,zv=new Pa;class Ia{constructor(e=0,i=0,r=0,u=Ia.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],m=u[1],p=u[5],v=u[9],_=u[2],S=u[6],E=u[10];switch(i){case"XYZ":this._y=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Re(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-Re(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(S,E),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,E),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Iv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return zv.setFromEuler(this),this.setFromQuaternion(zv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ia.DEFAULT_ORDER="XYZ";class rm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let CT=0;const Bv=new ot,Js=new Pa,ba=new Je,pc=new ot,vl=new ot,wT=new ot,DT=new Pa,Fv=new ot(1,0,0),Hv=new ot(0,1,0),Gv=new ot(0,0,1),Vv={type:"added"},NT={type:"removed"},js={type:"childadded",child:null},Ld={type:"childremoved",child:null};class Un extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=Mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Un.DEFAULT_UP.clone();const e=new ot,i=new Ia,r=new Pa,u=new ot(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new Je},normalMatrix:{value:new pe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Js.setFromAxisAngle(e,i),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,i){return Js.setFromAxisAngle(e,i),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(Fv,e)}rotateY(e){return this.rotateOnAxis(Hv,e)}rotateZ(e){return this.rotateOnAxis(Gv,e)}translateOnAxis(e,i){return Bv.copy(e).applyQuaternion(this.quaternion),this.position.add(Bv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Fv,e)}translateY(e){return this.translateOnAxis(Hv,e)}translateZ(e){return this.translateOnAxis(Gv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ba.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?pc.copy(e):pc.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ba.lookAt(vl,pc,this.up):ba.lookAt(pc,vl,this.up),this.quaternion.setFromRotationMatrix(ba),u&&(ba.extractRotation(u.matrixWorld),Js.setFromRotationMatrix(ba),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vv),js.child=e,this.dispatchEvent(js),js.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(NT),Ld.child=e,this.dispatchEvent(Ld),Ld.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ba.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ba.multiply(e.parent.matrixWorld)),e.applyMatrix4(ba),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vv),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,e,wT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,DT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,u=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*u,f[13]+=r-f[1]*i-f[5]*r-f[9]*u,f[14]+=u-f[2]*i-f[6]*r-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let h=0,d=f.length;h<d;h++)f[h].updateWorldMatrix(!1,!0,r)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const _=m[p];f(e.shapes,_)}else f(e.shapes,m)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(f(e.materials,this.material[m]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];u.animations.push(f(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),v=h(e.images),_=h(e.shapes),S=h(e.skeletons),E=h(e.animations),b=h(e.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),S.length>0&&(r.skeletons=S),E.length>0&&(r.animations=E),b.length>0&&(r.nodes=b)}return r.object=u,r;function h(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Un.DEFAULT_UP=new ot(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ho extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const UT={type:"move"};class Od{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ho,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ho,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ho,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const w of e.hand.values()){const x=i.getJointPose(w,r),M=this._getHandJoint(p,w);x!==null&&(M.matrix.fromArray(x.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=x.radius),M.visible=x!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],S=v.position.distanceTo(_.position),E=.02,b=.005;p.inputState.pinching&&S>E+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=E-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(UT)))}return d!==null&&(d.visible=u!==null),m!==null&&(m.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ho;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Pd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ye{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ue.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=Ue.workingColorSpace){if(e=nm(e,1),i=Re(i,0,1),r=Re(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Pd(h,f,e+1/3),this.g=Pd(h,f,e),this.b=Pd(h,f,e-1/3)}return Ue.colorSpaceToWorking(this,u),this}setStyle(e,i=mi){function r(f){f!==void 0&&parseFloat(f)<1&&fe("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:fe("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=mi){const r=ax[e.toLowerCase()];return r!==void 0?this.setHex(r,i):fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mi){return Ue.workingToColorSpace(Xn.copy(this),e),Math.round(Re(Xn.r*255,0,255))*65536+Math.round(Re(Xn.g*255,0,255))*256+Math.round(Re(Xn.b*255,0,255))}getHexString(e=mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.workingToColorSpace(Xn.copy(this),i);const r=Xn.r,u=Xn.g,f=Xn.b,h=Math.max(r,u,f),d=Math.min(r,u,f);let m,p;const v=(d+h)/2;if(d===h)m=0,p=0;else{const _=h-d;switch(p=v<=.5?_/(h+d):_/(2-h-d),h){case r:m=(u-f)/_+(u<f?6:0);break;case u:m=(f-r)/_+2;break;case f:m=(r-u)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=Ue.workingColorSpace){return Ue.workingToColorSpace(Xn.copy(this),i),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=mi){Ue.workingToColorSpace(Xn.copy(this),e);const i=Xn.r,r=Xn.g,u=Xn.b;return e!==mi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+i,dr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(dr),e.getHSL(mc);const r=Ll(dr.h,mc.h,i),u=Ll(dr.s,mc.s,i),f=Ll(dr.l,mc.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new ye;ye.NAMES=ax;class rx extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ia,this.environmentIntensity=1,this.environmentRotation=new Ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Hi=new ot,Aa=new ot,Id=new ot,Ra=new ot,$s=new ot,to=new ot,Xv=new ot,zd=new ot,Bd=new ot,Fd=new ot,Hd=new un,Gd=new un,Vd=new un;class Vi{constructor(e=new ot,i=new ot,r=new ot){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),Hi.subVectors(e,i),u.cross(Hi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){Hi.subVectors(u,i),Aa.subVectors(r,i),Id.subVectors(e,i);const h=Hi.dot(Hi),d=Hi.dot(Aa),m=Hi.dot(Id),p=Aa.dot(Aa),v=Aa.dot(Id),_=h*p-d*d;if(_===0)return f.set(0,0,0),null;const S=1/_,E=(p*m-d*v)*S,b=(h*v-d*m)*S;return f.set(1-E-b,b,E)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,Ra)===null?!1:Ra.x>=0&&Ra.y>=0&&Ra.x+Ra.y<=1}static getInterpolation(e,i,r,u,f,h,d,m){return this.getBarycoord(e,i,r,u,Ra)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,Ra.x),m.addScaledVector(h,Ra.y),m.addScaledVector(d,Ra.z),m)}static getInterpolatedAttribute(e,i,r,u,f,h){return Hd.setScalar(0),Gd.setScalar(0),Vd.setScalar(0),Hd.fromBufferAttribute(e,i),Gd.fromBufferAttribute(e,r),Vd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(Hd,f.x),h.addScaledVector(Gd,f.y),h.addScaledVector(Vd,f.z),h}static isFrontFacing(e,i,r,u){return Hi.subVectors(r,i),Aa.subVectors(e,i),Hi.cross(Aa).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Aa.subVectors(this.a,this.b),Hi.cross(Aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Vi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Vi.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let h,d;$s.subVectors(u,r),to.subVectors(f,r),zd.subVectors(e,r);const m=$s.dot(zd),p=to.dot(zd);if(m<=0&&p<=0)return i.copy(r);Bd.subVectors(e,u);const v=$s.dot(Bd),_=to.dot(Bd);if(v>=0&&_<=v)return i.copy(u);const S=m*_-v*p;if(S<=0&&m>=0&&v<=0&&m-v>0)return h=m/(m-v),i.copy(r).addScaledVector($s,h);Fd.subVectors(e,f);const E=$s.dot(Fd),b=to.dot(Fd);if(b>=0&&E<=b)return i.copy(f);const w=E*p-m*b;if(w<=0&&p>=0&&b<=0)return d=p/(p-b),i.copy(r).addScaledVector(to,d);const x=v*b-E*_;if(x<=0&&_-v>=0&&E-b>=0)return Xv.subVectors(f,u),d=(_-v)/(_-v+(E-b)),i.copy(u).addScaledVector(Xv,d);const M=1/(x+w+S);return h=w*M,d=S*M,i.copy(r).addScaledVector($s,h).addScaledVector(to,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class es{constructor(e=new ot(1/0,1/0,1/0),i=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Gi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Gi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Gi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Gi):Gi.fromBufferAttribute(f,h),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),gc.copy(r.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),_c.subVectors(this.max,Sl),eo.subVectors(e.a,Sl),no.subVectors(e.b,Sl),io.subVectors(e.c,Sl),pr.subVectors(no,eo),mr.subVectors(io,no),Wr.subVectors(eo,io);let i=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Wr.z,Wr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Wr.z,0,-Wr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Wr.y,Wr.x,0];return!Xd(i,eo,no,io,_c)||(i=[1,0,0,0,1,0,0,0,1],!Xd(i,eo,no,io,_c))?!1:(vc.crossVectors(pr,mr),i=[vc.x,vc.y,vc.z],Xd(i,eo,no,io,_c))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ca),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ca=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Gi=new ot,gc=new es,eo=new ot,no=new ot,io=new ot,pr=new ot,mr=new ot,Wr=new ot,Sl=new ot,_c=new ot,vc=new ot,qr=new ot;function Xd(o,e,i,r,u){for(let f=0,h=o.length-3;f<=h;f+=3){qr.fromArray(o,f);const d=u.x*Math.abs(qr.x)+u.y*Math.abs(qr.y)+u.z*Math.abs(qr.z),m=e.dot(qr),p=i.dot(qr),v=r.dot(qr);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const vn=new ot,Sc=new Ce;let LT=0;class Mr extends ts{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:LT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=tT,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=e!==void 0?im(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Sc.fromBufferAttribute(this,i),Sc.applyMatrix3(e),this.setXY(i,Sc.x,Sc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,i,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):ex(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):nx(e,this.array)}}class sx extends Mr{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class ox extends Mr{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Oa extends Mr{constructor(e,i,r){super(new Float32Array(e),i,r)}}const OT=new es,xl=new ot,kd=new ot;class Xl{constructor(e=new ot,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):OT.setFromPoints(e).getCenter(r);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xl.subVectors(e,this.center);const i=xl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(xl,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xl.copy(e.center).add(kd)),this.expandByPoint(xl.copy(e.center).sub(kd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let PT=0;const Ci=new Je,Wd=new Un,ao=new ot,pi=new es,Ml=new es,Dn=new ot;class ns extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PT++}),this.uuid=Mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eT(e)?ox:sx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new pe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,i,r){return Ci.makeTranslation(e,i,r),this.applyMatrix4(Ci),this}scale(e,i,r){return Ci.makeScale(e,i,r),this.applyMatrix4(Ci),this}lookAt(e){return Wd.lookAt(e),Wd.updateMatrix(),this.applyMatrix4(Wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Oa(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];pi.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(e){const r=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];Ml.setFromBufferAttribute(d),this.morphTargetsRelative?(Dn.addVectors(pi.min,Ml.min),pi.expandByPoint(Dn),Dn.addVectors(pi.max,Ml.max),pi.expandByPoint(Dn)):(pi.expandByPoint(Ml.min),pi.expandByPoint(Ml.max))}pi.getCenter(r);let u=0;for(let f=0,h=e.count;f<h;f++)Dn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(Dn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Dn.fromBufferAttribute(d,p),m&&(ao.fromBufferAttribute(e,p),Dn.add(ao)),u=Math.max(u,r.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==r.count)&&(h=new Mr(new Float32Array(4*r.count),4),this.setAttribute("tangent",h));const d=[],m=[],p=new Uint8Array(r.count);for(let tt=0;tt<r.count;tt++)d[tt]=new ot,m[tt]=new ot;const v=new ot,_=new ot,S=new ot,E=new Ce,b=new Ce,w=new Ce,x=new ot,M=new ot;function N(tt,X,Y){p[tt]=p[X]=p[Y]=1,v.fromBufferAttribute(r,tt),_.fromBufferAttribute(r,X),S.fromBufferAttribute(r,Y),E.fromBufferAttribute(f,tt),b.fromBufferAttribute(f,X),w.fromBufferAttribute(f,Y),_.sub(v),S.sub(v),b.sub(E),w.sub(E);const at=1/(b.x*w.y-w.x*b.y);isFinite(at)&&(x.copy(_).multiplyScalar(w.y).addScaledVector(S,-b.y).multiplyScalar(at),M.copy(S).multiplyScalar(b.x).addScaledVector(_,-w.x).multiplyScalar(at),d[tt].add(x),d[X].add(x),d[Y].add(x),m[tt].add(M),m[X].add(M),m[Y].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let tt=0,X=z.length;tt<X;++tt){const Y=z[tt],at=Y.start,ft=Y.count;for(let k=at,W=at+ft;k<W;k+=3)N(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const L=new ot,P=new ot,O=new ot,y=new ot;function C(tt){O.fromBufferAttribute(u,tt),y.copy(O);const X=d[tt];L.copy(X),L.sub(O.multiplyScalar(O.dot(X))).normalize(),P.crossVectors(y,X);const at=P.dot(m[tt])<0?-1:1;h.setXYZW(tt,L.x,L.y,L.z,at)}for(let tt=0,X=r.count;tt<X;++tt)p[tt]&&C(tt);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Mr(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,E=r.count;S<E;S++)r.setXYZ(S,0,0,0);const u=new ot,f=new ot,h=new ot,d=new ot,m=new ot,p=new ot,v=new ot,_=new ot;if(e)for(let S=0,E=e.count;S<E;S+=3){const b=e.getX(S+0),w=e.getX(S+1),x=e.getX(S+2);u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,x),v.subVectors(h,f),_.subVectors(u,f),v.cross(_),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),p.fromBufferAttribute(r,x),d.add(v),m.add(v),p.add(v),r.setXYZ(b,d.x,d.y,d.z),r.setXYZ(w,m.x,m.y,m.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let S=0,E=i.count;S<E;S+=3)u.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),_.subVectors(u,f),v.cross(_),r.setXYZ(S+0,v.x,v.y,v.z),r.setXYZ(S+1,v.x,v.y,v.z),r.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Dn.fromBufferAttribute(e,i),Dn.normalize(),e.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(d,m){const p=d.array,v=d.itemSize,_=d.normalized,S=new p.constructor(m.length*v);let E=0,b=0;for(let w=0,x=m.length;w<x;w++){d.isInterleavedBufferAttribute?E=m[w]*d.data.stride+d.offset:E=m[w]*v;for(let M=0;M<v;M++)S[b++]=p[E++]}return new Mr(S,v,_)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ns,r=this.index.array,u=this.attributes;for(const d in u){const m=u[d],p=e(m,r);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const m=[],p=f[d];for(let v=0,_=p.length;v<_;v++){const S=p[v],E=e(S,r);m.push(E)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const u={};let f=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let _=0,S=p.length;_<S;_++){const E=p[_];v.push(E.toJSON(e.data))}v.length>0&&(u[m]=v,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const p in u){const v=u[p];this.setAttribute(p,v.clone(i))}const f=e.morphAttributes;for(const p in f){const v=[],_=f[p];for(let S=0,E=_.length;S<E;S++)v.push(_[S].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const _=h[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qd=new ot,IT=new ot,zT=new pe;class _r{constructor(e=new ot(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=qd.subVectors(r,i).cross(IT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const u=e.delta(qd),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const h=-(e.start.dot(this.normal)+this.constant)/f;return r===!0&&(h<0||h>1)?null:i.copy(e.start).addScaledVector(u,h)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||zT.getNormalMatrix(e),u=this.coplanarPoint(qd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let BT=0;class yo extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BT++}),this.uuid=Mo(),this.name="",this.type="Material",this.blending=Nl,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=PS,this.blendDst=IS,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Il,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ZE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cd,this.stencilZFail=Cd,this.stencilZPass=Cd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){fe(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){fe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector2&&r&&r.isVector2||u&&u.isEuler&&r&&r.isEuler||u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const h=[];for(const d in f){const m=f[d];delete m.metadata,h.push(m)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new _r().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ce().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const wa=new ot,Yd=new ot,xc=new ot,Mc=new ot;class lx{constructor(e=new ot,i=new ot(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=wa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(wa.copy(this.origin).addScaledVector(this.direction,i),wa.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){Yd.copy(e).add(i).multiplyScalar(.5),xc.copy(i).sub(e).normalize(),Mc.copy(this.origin).sub(Yd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(xc),d=Mc.dot(this.direction),m=-Mc.dot(xc),p=Mc.lengthSq(),v=Math.abs(1-h*h);let _,S,E,b;if(v>0)if(_=h*m-d,S=h*d-m,b=f*v,_>=0)if(S>=-b)if(S<=b){const w=1/v;_*=w,S*=w,E=_*(_+h*S+2*d)+S*(h*_+S+2*m)+p}else S=f,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*m)+p;else S=-f,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*m)+p;else S<=-b?(_=Math.max(0,-(-h*f+d)),S=_>0?-f:Math.min(Math.max(-f,-m),f),E=-_*_+S*(S+2*m)+p):S<=b?(_=0,S=Math.min(Math.max(-f,-m),f),E=S*(S+2*m)+p):(_=Math.max(0,-(h*f+d)),S=_>0?f:Math.min(Math.max(-f,-m),f),E=-_*_+S*(S+2*m)+p);else S=h>0?-f:f,_=Math.max(0,-(h*S+d)),E=-_*_+S*(S+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),u&&u.copy(Yd).addScaledVector(xc,S),E}intersectSphere(e,i){if(e.radius<0)return null;wa.subVectors(e.center,this.origin);const r=wa.dot(this.direction),u=wa.dot(wa)-r*r,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=r-h,m=r+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,h,d,m;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,S=this.origin;return p>=0?(r=(e.min.x-S.x)*p,u=(e.max.x-S.x)*p):(r=(e.max.x-S.x)*p,u=(e.min.x-S.x)*p),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),r>h||f>u||((f>r||isNaN(r))&&(r=f),(h<u||isNaN(u))&&(u=h),_>=0?(d=(e.min.z-S.z)*_,m=(e.max.z-S.z)*_):(d=(e.max.z-S.z)*_,m=(e.min.z-S.z)*_),r>m||d>u)||((d>r||r!==r)&&(r=d),(m<u||u!==u)&&(u=m),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,wa)!==null}intersectTriangle(e,i,r,u,f){const h=this.origin,d=this.direction,m=d.x,p=d.y,v=d.z,_=e.x-h.x,S=e.y-h.y,E=e.z-h.z,b=i.x-h.x,w=i.y-h.y,x=i.z-h.z,M=r.x-h.x,N=r.y-h.y,z=r.z-h.z,L=Math.abs(m),P=Math.abs(p),O=Math.abs(v);let y,C,tt,X,Y,at,ft,k,W,F,H,ct;if(L>=P&&L>=O?(tt=m,at=_,W=b,ct=M,m>=0?(y=p,C=v,X=S,Y=E,ft=w,k=x,F=N,H=z):(y=v,C=p,X=E,Y=S,ft=x,k=w,F=z,H=N)):P>=O?(tt=p,at=S,W=w,ct=N,p>=0?(y=v,C=m,X=E,Y=_,ft=x,k=b,F=z,H=M):(y=m,C=v,X=_,Y=E,ft=b,k=x,F=M,H=z)):(tt=v,at=E,W=x,ct=z,v>=0?(y=m,C=p,X=_,Y=S,ft=b,k=w,F=M,H=N):(y=p,C=m,X=S,Y=_,ft=w,k=b,F=N,H=M)),tt===0)return null;const et=y/tt,ut=C/tt,St=1/tt,Wt=X-et*at,ae=Y-ut*at,D=ft-et*W,j=k-ut*W,vt=F-et*ct,Et=H-ut*ct,Tt=vt*j-Et*D,Ht=Wt*Et-ae*vt,ne=D*ae-j*Wt;if(u){if(Tt<0||Ht<0||ne<0)return null}else if((Tt<0||Ht<0||ne<0)&&(Tt>0||Ht>0||ne>0))return null;const yt=Tt+Ht+ne;if(yt===0)return null;const Gt=St*(Tt*at+Ht*W+ne*ct);return(yt>0?Gt<0:Gt>0)?null:this.at(Gt/yt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ux extends yo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ia,this.combine=Yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kv=new Je,Yr=new lx,yc=new Xl,Wv=new ot,Ec=new ot,Tc=new ot,bc=new ot,Zd=new ot,Ac=new ot,qv=new ot,Rc=new ot;class Nn extends Un{constructor(e=new ns,i=new ux){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){Ac.set(0,0,0);for(let m=0,p=f.length;m<p;m++){const v=d[m],_=f[m];v!==0&&(Zd.fromBufferAttribute(_,e),h?Ac.addScaledVector(Zd,v):Ac.addScaledVector(Zd.sub(i),v))}i.add(Ac)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),yc.copy(r.boundingSphere),yc.applyMatrix4(f),Yr.copy(e.ray).recast(e.near),!(yc.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(yc,Wv)===null||Yr.origin.distanceToSquared(Wv)>(e.far-e.near)**2))&&(kv.copy(f).invert(),Yr.copy(e.ray).applyMatrix4(kv),!(r.boundingBox!==null&&Yr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Yr)))}_computeIntersections(e,i,r){let u;const f=this.geometry,h=this.material,d=f.index,m=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,_=f.attributes.normal,S=f.groups,E=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,w=S.length;b<w;b++){const x=S[b],M=h[x.materialIndex],N=Math.max(x.start,E.start),z=Math.min(d.count,Math.min(x.start+x.count,E.start+E.count));for(let L=N,P=z;L<P;L+=3){const O=d.getX(L),y=d.getX(L+1),C=d.getX(L+2);u=Cc(this,M,e,r,p,v,_,O,y,C),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=x.materialIndex,i.push(u))}}else{const b=Math.max(0,E.start),w=Math.min(d.count,E.start+E.count);for(let x=b,M=w;x<M;x+=3){const N=d.getX(x),z=d.getX(x+1),L=d.getX(x+2);u=Cc(this,h,e,r,p,v,_,N,z,L),u&&(u.faceIndex=Math.floor(x/3),i.push(u))}}else if(m!==void 0)if(Array.isArray(h))for(let b=0,w=S.length;b<w;b++){const x=S[b],M=h[x.materialIndex],N=Math.max(x.start,E.start),z=Math.min(m.count,Math.min(x.start+x.count,E.start+E.count));for(let L=N,P=z;L<P;L+=3){const O=L,y=L+1,C=L+2;u=Cc(this,M,e,r,p,v,_,O,y,C),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=x.materialIndex,i.push(u))}}else{const b=Math.max(0,E.start),w=Math.min(m.count,E.start+E.count);for(let x=b,M=w;x<M;x+=3){const N=x,z=x+1,L=x+2;u=Cc(this,h,e,r,p,v,_,N,z,L),u&&(u.faceIndex=Math.floor(x/3),i.push(u))}}}}function FT(o,e,i,r,u,f,h,d){let m;if(e.side===Qn?m=r.intersectTriangle(h,f,u,!0,d):m=r.intersectTriangle(u,f,h,e.side===Jr,d),m===null)return null;Rc.copy(d),Rc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Rc);return p<i.near||p>i.far?null:{distance:p,point:Rc.clone(),object:o}}function Cc(o,e,i,r,u,f,h,d,m,p){o.getVertexPosition(d,Ec),o.getVertexPosition(m,Tc),o.getVertexPosition(p,bc);const v=FT(o,e,i,r,Ec,Tc,bc,qv);if(v){const _=new ot;Vi.getBarycoord(qv,Ec,Tc,bc,_),u&&(v.uv=Vi.getInterpolatedAttribute(u,d,m,p,_,new Ce)),f&&(v.uv1=Vi.getInterpolatedAttribute(f,d,m,p,_,new Ce)),h&&(v.normal=Vi.getInterpolatedAttribute(h,d,m,p,_,new ot),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:m,c:p,normal:new ot,materialIndex:0};Vi.getNormal(Ec,Tc,bc,S.normal),v.face=S,v.barycoord=_}return v}class cx extends kn{constructor(e=null,i=1,r=1,u,f,h,d,m,p=Hn,v=Hn,_,S){super(null,h,d,m,p,v,u,f,_,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yv extends Mr{constructor(e,i,r,u=1){super(e,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=u}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ro=new Je,Zv=new Je,wc=[],Kv=new es,HT=new Je,yl=new Nn,El=new Xl;class GT extends Nn{constructor(e,i,r){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new Yv(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let u=0;u<r;u++)this.setMatrixAt(u,HT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,ro),Kv.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(Kv)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,ro),El.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(El)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){return i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const r=i.morphTargetInfluences,u=this.morphTexture.source.data.data,f=r.length+1,h=e*f+1;for(let d=0;d<r.length;d++)r[d]=u[h+d]}raycast(e,i){const r=this.matrixWorld,u=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(r),e.ray.intersectsSphere(El)!==!1))for(let f=0;f<u;f++){this.getMatrixAt(f,ro),Zv.multiplyMatrices(r,ro),yl.matrixWorld=Zv,yl.raycast(e,wc);for(let h=0,d=wc.length;h<d;h++){const m=wc[h];m.instanceId=f,m.object=this,i.push(m)}wc.length=0}}setColorAt(e,i){return this.instanceColor===null&&(this.instanceColor=new Yv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,i){return i.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,i){const r=i.morphTargetInfluences,u=r.length+1;this.morphTexture===null&&(this.morphTexture=new cx(new Float32Array(u*this.count),u,this.count,jp,Xi));const f=this.morphTexture.source.data.data;let h=0;for(let p=0;p<r.length;p++)h+=r[p];const d=this.geometry.morphTargetsRelative?1:1-h,m=u*e;return f[m]=d,f.set(r,m+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zr=new Xl,VT=new Ce(.5,.5),Dc=new ot;class Gl{constructor(e=new _r,i=new _r,r=new _r,u=new _r,f=new _r,h=new _r){this.planes=[e,i,r,u,f,h]}set(e,i,r,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ki,r=!1){const u=this.planes,f=e.elements,h=f[0],d=f[1],m=f[2],p=f[3],v=f[4],_=f[5],S=f[6],E=f[7],b=f[8],w=f[9],x=f[10],M=f[11],N=f[12],z=f[13],L=f[14],P=f[15];if(u[0].setComponents(p-h,E-v,M-b,P-N).normalize(),u[1].setComponents(p+h,E+v,M+b,P+N).normalize(),u[2].setComponents(p+d,E+_,M+w,P+z).normalize(),u[3].setComponents(p-d,E-_,M-w,P-z).normalize(),r)u[4].setComponents(m,S,x,L).normalize(),u[5].setComponents(p-m,E-S,M-x,P-L).normalize();else if(u[4].setComponents(p-m,E-S,M-x,P-L).normalize(),i===ki)u[5].setComponents(p+m,E+S,M+x,P+L).normalize();else if(i===Fl)u[5].setComponents(m,S,x,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);const i=VT.distanceTo(e.center);return Zr.radius=.7071067811865476+i,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(Dc.x=u.normal.x>0?e.max.x:e.min.x,Dc.y=u.normal.y>0?e.max.y:e.min.y,Dc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Qv=new Je;class sm{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,r=this._frustums;for(let u=0;u<i.length;u++){const f=i[u];Qv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[u]===void 0&&(r[u]=new Gl),r[u].setFromProjectionMatrix(Qv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,r=e._frustums;for(let u=0;u<e._count;u++)i[u]===void 0&&(i[u]=new Gl),i[u].copy(r[u]);return this._count=e._count,this}clone(){return new sm().copy(this)}}class fx extends kn{constructor(e=[],i=_o,r,u,f,h,d,m,p,v){super(e,i,r,u,f,h,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hx extends kn{constructor(e,i,r,u,f,h,d,m,p){super(e,i,r,u,f,h,d,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class So extends kn{constructor(e,i,r=la,u,f,h,d=Hn,m=Hn,p,v=yr,_=1){if(v!==yr&&v!==xr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:_};super(S,u,f,h,d,m,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new am(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class dx extends So{constructor(e,i=la,r=_o,u,f,h=Hn,d=Hn,m,p=yr){const v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,i,r,u,f,h,d,m,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class px extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class is extends ns{constructor(e=1,i=1,r=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const m=[],p=[],v=[],_=[];let S=0,E=0;b("z","y","x",-1,-1,r,i,e,h,f,0),b("z","y","x",1,-1,r,i,-e,h,f,1),b("x","z","y",1,1,e,r,i,u,h,2),b("x","z","y",1,-1,e,r,-i,u,h,3),b("x","y","z",1,-1,e,i,r,u,f,4),b("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(m),this.setAttribute("position",new Oa(p,3)),this.setAttribute("normal",new Oa(v,3)),this.setAttribute("uv",new Oa(_,2));function b(w,x,M,N,z,L,P,O,y,C,tt){const X=L/y,Y=P/C,at=L/2,ft=P/2,k=O/2,W=y+1,F=C+1;let H=0,ct=0;const et=new ot;for(let ut=0;ut<F;ut++){const St=ut*Y-ft;for(let Wt=0;Wt<W;Wt++){const ae=Wt*X-at;et[w]=ae*N,et[x]=St*z,et[M]=k,p.push(et.x,et.y,et.z),et[w]=0,et[x]=0,et[M]=O>0?1:-1,v.push(et.x,et.y,et.z),_.push(Wt/y),_.push(1-ut/C),H+=1}}for(let ut=0;ut<C;ut++)for(let St=0;St<y;St++){const Wt=S+St+W*ut,ae=S+St+W*(ut+1),D=S+(St+1)+W*(ut+1),j=S+(St+1)+W*ut;m.push(Wt,ae,j),m.push(ae,D,j),ct+=6}d.addGroup(E,ct,tt),E+=ct,S+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class kl extends ns{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(r),m=Math.floor(u),p=d+1,v=m+1,_=e/d,S=i/m,E=[],b=[],w=[],x=[];for(let M=0;M<v;M++){const N=M*S-h;for(let z=0;z<p;z++){const L=z*_-f;b.push(L,-N,0),w.push(0,0,1),x.push(z/d),x.push(1-M/m)}}for(let M=0;M<m;M++)for(let N=0;N<d;N++){const z=N+p*M,L=N+p*(M+1),P=N+1+p*(M+1),O=N+1+p*M;E.push(z,L,O),E.push(L,P,O)}this.setIndex(E),this.setAttribute("position",new Oa(b,3)),this.setAttribute("normal",new Oa(w,3)),this.setAttribute("uv",new Oa(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.width,e.height,e.widthSegments,e.heightSegments)}}function xo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];if(Jv(u))u.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone();else if(Array.isArray(u))if(Jv(u[0])){const f=[];for(let h=0,d=u.length;h<d;h++)f[h]=u[h].clone();e[i][r]=f}else e[i][r]=u.slice();else e[i][r]=u}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const r=xo(o[i]);for(const u in r)e[u]=r[u]}return e}function Jv(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function XT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function mx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const kT={clone:xo,merge:Kn};var WT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $r extends yo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=WT,this.fragmentShader=qT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=XT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const r in e.uniforms){const u=e.uniforms[r];switch(this.uniforms[r]={},u.type){case"t":this.uniforms[r].value=i[u.value]||null;break;case"c":this.uniforms[r].value=new ye().setHex(u.value);break;case"v2":this.uniforms[r].value=new Ce().fromArray(u.value);break;case"v3":this.uniforms[r].value=new ot().fromArray(u.value);break;case"v4":this.uniforms[r].value=new un().fromArray(u.value);break;case"m3":this.uniforms[r].value=new pe().fromArray(u.value);break;case"m4":this.uniforms[r].value=new Je().fromArray(u.value);break;default:this.uniforms[r].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class YT extends $r{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zp extends yo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ia,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jv extends zp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ZT extends yo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ia,this.combine=Yp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class KT extends yo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class QT extends yo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class om extends Un{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class JT extends om{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const Kd=new Je,$v=new ot,tS=new ot;class gx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gl,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;$v.setFromMatrixPosition(e.matrixWorld),i.position.copy($v),tS.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(tS),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,r,u){Kd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Kd,e.coordinateSystem,e.reversedDepth);const f=this._frameExtents,h=u?u.z/f.x:1,d=u?u.w/f.y:1,m=u?u.x/f.x:0,p=u?u.y/f.y:0;e.coordinateSystem===Fl||e.reversedDepth?i.set(.5*h,0,0,.5*h+m,0,.5*d,0,.5*d+p,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+m,0,.5*d,0,.5*d+p,0,0,.5,.5,0,0,0,1),i.multiply(Kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Nc=new ot,Uc=new Pa,na=new ot;class _x extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nc,Uc,na),na.x===1&&na.y===1&&na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Uc,na.set(1,1,1)).invert()}updateWorldMatrix(e,i,r=!1){super.updateWorldMatrix(e,i,r),this.matrixWorld.decompose(Nc,Uc,na),na.x===1&&na.y===1&&na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Uc,na.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gr=new ot,eS=new Ce,nS=new Ce;class Di extends _x{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Hl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ul*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hl*2*Math.atan(Math.tan(Ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,i){return this.getViewBounds(e,eS,nS),i.subVectors(nS,eS)}setViewOffset(e,i,r,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ul*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;f+=h.offsetX*u/m,i-=h.offsetY*r/p,u*=h.width/m,r*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class jT extends gx{constructor(){super(new Di(90,1,.5,500)),this.isPointLightShadow=!0}}class $T extends om{constructor(e,i,r=0,u=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=u,this.shadow=new jT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class vx extends _x{constructor(e=-1,i=1,r=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=u+i,m=u-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class t1 extends gx{constructor(){super(new vx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class e1 extends om{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new t1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const so=-90,oo=1;class Bp extends Un{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Di(so,oo,e,i);u.layers=this.layers,this.add(u);const f=new Di(so,oo,e,i);f.layers=this.layers,this.add(f);const h=new Di(so,oo,e,i);h.layers=this.layers,this.add(h);const d=new Di(so,oo,e,i);d.layers=this.layers,this.add(d);const m=new Di(so,oo,e,i);m.layers=this.layers,this.add(m);const p=new Di(so,oo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,h,d,m]=i;for(const p of i)this.remove(p);if(e===ki)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Fl)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,m,p,v]=this.children,_=e.getRenderTarget(),S=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,1,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(r,2,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,3,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(r,4,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),r.texture.mipmapsAutoUpdate=w,e.setRenderTarget(r,5,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(_,S,E),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class n1 extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const iS=new Je;class i1{constructor(e,i,r=0,u=1/0){this.ray=new lx(e,i),this.near=r,this.far=u,this.camera=null,this.layers=new rm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Ie("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return iS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iS),this}intersectObject(e,i=!0,r=[]){return Fp(e,this,r,i),r.sort(aS),r}intersectObjects(e,i=!0,r=[]){for(let u=0,f=e.length;u<f;u++)Fp(e[u],this,r,i);return r.sort(aS),r}}function aS(o,e){return o.distance-e.distance}function Fp(o,e,i,r){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&r===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)Fp(f[h],e,i,!0)}}function rS(o,e,i,r){const u=a1(r);switch(i){case ZS:return o*e;case jp:return o*e/u.components*u.byteLength;case $p:return o*e/u.components*u.byteLength;case jr:return o*e*2/u.components*u.byteLength;case tm:return o*e*2/u.components*u.byteLength;case KS:return o*e*3/u.components*u.byteLength;case sa:return o*e*4/u.components*u.byteLength;case em:return o*e*4/u.components*u.byteLength;case Ic:case zc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Bc:case Fc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case lp:case cp:return Math.max(o,16)*Math.max(e,8)/4;case op:case up:return Math.max(o,8)*Math.max(e,8)/2;case fp:case hp:case pp:case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case dp:case Gc:case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case xp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case yp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Np:case Up:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Vc:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function a1(o){switch(o){case gi:case kS:return{byteLength:1,components:1};case Bl:case WS:case ua:return{byteLength:2,components:1};case Qp:case Jp:return{byteLength:2,components:4};case la:case Kp:case Xi:return{byteLength:4,components:1};case qS:case YS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qp}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qp);function Sx(){let o=null,e=!1,i=null,r=null;function u(f,h){r=o.requestAnimationFrame(u),i(f,h)}return{start:function(){e!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function r1(o){const e=new WeakMap;function i(d,m){const p=d.array,v=d.usage,_=p.byteLength,S=o.createBuffer();o.bindBuffer(m,S),o.bufferData(m,p,v),d.onUploadCallback();let E;if(p instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=o.SHORT;else if(p instanceof Uint32Array)E=o.UNSIGNED_INT;else if(p instanceof Int32Array)E=o.INT;else if(p instanceof Int8Array)E=o.BYTE;else if(p instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,m,p){const v=m.array,_=m.updateRanges;if(o.bindBuffer(p,d),_.length===0)o.bufferSubData(p,0,v);else{_.sort((E,b)=>E.start-b.start);let S=0;for(let E=1;E<_.length;E++){const b=_[S],w=_[E];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++S,_[S]=w)}_.length=S+1;for(let E=0,b=_.length;E<b;E++){const w=_[E];o.bufferSubData(p,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}m.clearUpdateRanges()}m.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,m),p.version=d.version}}return{get:u,remove:f,update:h}}var s1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o1=`#ifdef USE_ALPHAHASH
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
#endif`,l1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h1=`#ifdef USE_AOMAP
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
#endif`,d1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p1=`#ifdef USE_BATCHING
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
#endif`,m1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S1=`#ifdef USE_IRIDESCENCE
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
#endif`,x1=`#ifdef USE_BUMPMAP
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
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w1=`#define PI 3.141592653589793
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
} // validated`,D1=`vec3 transformedNormal = objectNormal;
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
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q1=`#ifdef USE_GRADIENTMAP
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
}`,Y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,J1=`#ifdef USE_ENVMAP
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
#endif`,j1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nb=`PhysicalMaterial material;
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
#endif`,ib=`uniform sampler2D dfgLUT;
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
}`,ab=`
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
#endif`,rb=`#if defined( RE_IndirectDiffuse )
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ob=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,db=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mb=`#if defined( USE_POINTS_UV )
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
#endif`,gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sb=`#if defined( USE_MORPHCOLORS )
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
#endif`,xb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mb=`#ifdef USE_MORPHTARGETS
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
#endif`,yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cb=`#ifdef USE_NORMALMAP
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
#endif`,wb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Db=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ob=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ib=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kb=`float getShadowMask() {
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
}`,Wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zb=`#ifdef USE_SKINNING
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
#endif`,Kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$b=`#ifdef USE_TRANSMISSION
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
#endif`,tA=`#ifdef USE_TRANSMISSION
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
#endif`,eA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sA=`uniform sampler2D t2D;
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
}`,oA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lA=`uniform float backgroundBlurriness;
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
}`,uA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fA=`#include <common>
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
}`,hA=`#if DEPTH_PACKING == 3200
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
}`,dA=`#define DISTANCE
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
}`,pA=`#define DISTANCE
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
}`,mA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_A=`uniform float scale;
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
}`,vA=`uniform vec3 diffuse;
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
}`,SA=`#include <common>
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
}`,xA=`uniform vec3 diffuse;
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
}`,MA=`#define LAMBERT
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
}`,yA=`#define LAMBERT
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
}`,EA=`#define MATCAP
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
}`,TA=`#define MATCAP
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
}`,bA=`#define NORMAL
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
}`,AA=`#define NORMAL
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
}`,RA=`#define PHONG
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
}`,CA=`#define PHONG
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
}`,wA=`#define STANDARD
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
}`,DA=`#define STANDARD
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
}`,NA=`#define TOON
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
}`,UA=`#define TOON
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
}`,LA=`uniform float size;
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
}`,OA=`uniform vec3 diffuse;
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
}`,PA=`#include <common>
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
}`,IA=`uniform vec3 color;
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
}`,zA=`uniform float rotation;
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
}`,BA=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:s1,alphahash_pars_fragment:o1,alphamap_fragment:l1,alphamap_pars_fragment:u1,alphatest_fragment:c1,alphatest_pars_fragment:f1,aomap_fragment:h1,aomap_pars_fragment:d1,batching_pars_vertex:p1,batching_vertex:m1,begin_vertex:g1,beginnormal_vertex:_1,bsdfs:v1,iridescence_fragment:S1,bumpmap_pars_fragment:x1,clipping_planes_fragment:M1,clipping_planes_pars_fragment:y1,clipping_planes_pars_vertex:E1,clipping_planes_vertex:T1,color_fragment:b1,color_pars_fragment:A1,color_pars_vertex:R1,color_vertex:C1,common:w1,defaultnormal_vertex:D1,displacementmap_pars_vertex:N1,displacementmap_vertex:U1,emissivemap_fragment:L1,emissivemap_pars_fragment:O1,colorspace_fragment:P1,colorspace_pars_fragment:I1,envmap_fragment:z1,envmap_common_pars_fragment:B1,envmap_pars_fragment:F1,envmap_pars_vertex:H1,envmap_physical_pars_fragment:J1,envmap_vertex:G1,fog_vertex:V1,fog_pars_vertex:X1,fog_fragment:k1,fog_pars_fragment:W1,gradientmap_pars_fragment:q1,lightmap_pars_fragment:Y1,lights_lambert_fragment:Z1,lights_lambert_pars_fragment:K1,lights_pars_begin:Q1,lights_toon_fragment:j1,lights_toon_pars_fragment:$1,lights_phong_fragment:tb,lights_phong_pars_fragment:eb,lights_physical_fragment:nb,lights_physical_pars_fragment:ib,lights_fragment_begin:ab,lights_fragment_maps:rb,lights_fragment_end:sb,lightprobes_pars_fragment:ob,logdepthbuf_fragment:lb,logdepthbuf_pars_fragment:ub,logdepthbuf_pars_vertex:cb,logdepthbuf_vertex:fb,map_fragment:hb,map_pars_fragment:db,map_particle_fragment:pb,map_particle_pars_fragment:mb,metalnessmap_fragment:gb,metalnessmap_pars_fragment:_b,morphinstance_vertex:vb,morphcolor_vertex:Sb,morphnormal_vertex:xb,morphtarget_pars_vertex:Mb,morphtarget_vertex:yb,normal_fragment_begin:Eb,normal_fragment_maps:Tb,normal_pars_fragment:bb,normal_pars_vertex:Ab,normal_vertex:Rb,normalmap_pars_fragment:Cb,clearcoat_normal_fragment_begin:wb,clearcoat_normal_fragment_maps:Db,clearcoat_pars_fragment:Nb,iridescence_pars_fragment:Ub,opaque_fragment:Lb,packing:Ob,premultiplied_alpha_fragment:Pb,project_vertex:Ib,dithering_fragment:zb,dithering_pars_fragment:Bb,roughnessmap_fragment:Fb,roughnessmap_pars_fragment:Hb,shadowmap_pars_fragment:Gb,shadowmap_pars_vertex:Vb,shadowmap_vertex:Xb,shadowmask_pars_fragment:kb,skinbase_vertex:Wb,skinning_pars_vertex:qb,skinning_vertex:Yb,skinnormal_vertex:Zb,specularmap_fragment:Kb,specularmap_pars_fragment:Qb,tonemapping_fragment:Jb,tonemapping_pars_fragment:jb,transmission_fragment:$b,transmission_pars_fragment:tA,uv_pars_fragment:eA,uv_pars_vertex:nA,uv_vertex:iA,worldpos_vertex:aA,background_vert:rA,background_frag:sA,backgroundCube_vert:oA,backgroundCube_frag:lA,cube_vert:uA,cube_frag:cA,depth_vert:fA,depth_frag:hA,distance_vert:dA,distance_frag:pA,equirect_vert:mA,equirect_frag:gA,linedashed_vert:_A,linedashed_frag:vA,meshbasic_vert:SA,meshbasic_frag:xA,meshlambert_vert:MA,meshlambert_frag:yA,meshmatcap_vert:EA,meshmatcap_frag:TA,meshnormal_vert:bA,meshnormal_frag:AA,meshphong_vert:RA,meshphong_frag:CA,meshphysical_vert:wA,meshphysical_frag:DA,meshtoon_vert:NA,meshtoon_frag:UA,points_vert:LA,points_frag:OA,shadow_vert:PA,shadow_frag:IA,sprite_vert:zA,sprite_frag:BA},Yt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},ra={basic:{uniforms:Kn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Kn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Kn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Kn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Kn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Kn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Kn([Yt.points,Yt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Kn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Kn([Yt.common,Yt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Kn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Kn([Yt.sprite,Yt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Kn([Yt.common,Yt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Kn([Yt.lights,Yt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};ra.physical={uniforms:Kn([ra.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Lc={r:0,b:0,g:0},FA=new Je,xx=new pe;xx.set(-1,0,0,0,1,0,0,0,1);function HA(o,e,i,r,u,f){const h=new ye(0);let d=u===!0?0:1,m,p,v=null,_=0,S=null;function E(N){let z=N.isScene===!0?N.background:null;if(z&&z.isTexture){const L=N.backgroundBlurriness>0;z=e.get(z,L)}return z}function b(N){let z=!1;const L=E(N);L===null?x(h,d):L&&L.isColor&&(x(L,1),z=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,f):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||z)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function w(N,z){const L=E(z);L&&L.isCubeTexture?(p===void 0&&(p=new Nn(new is(1,1,1),new $r({name:"BackgroundCubeMaterial",uniforms:xo(ra.backgroundCube.uniforms),vertexShader:ra.backgroundCube.vertexShader,fragmentShader:ra.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(P,O,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=L,p.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(FA.makeRotationFromEuler(z.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(xx),p.material.toneMapped=Ue.getTransfer(L.colorSpace)!==qe,(v!==L||_!==L.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,v=L,_=L.version,S=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null)):L&&L.isTexture&&(m===void 0&&(m=new Nn(new kl(2,2),new $r({name:"BackgroundMaterial",uniforms:xo(ra.background.uniforms),vertexShader:ra.background.vertexShader,fragmentShader:ra.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=L,m.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,m.material.toneMapped=Ue.getTransfer(L.colorSpace)!==qe,L.matrixAutoUpdate===!0&&L.updateMatrix(),m.material.uniforms.uvTransform.value.copy(L.matrix),(v!==L||_!==L.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,v=L,_=L.version,S=o.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function x(N,z){N.getRGB(Lc,mx(o)),i.buffers.color.setClear(Lc.r,Lc.g,Lc.b,z,f)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(N,z=1){h.set(N),d=z,x(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(N){d=N,x(h,d)},render:b,addToRenderList:w,dispose:M}}function GA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=S(null);let f=u,h=!1;function d(Y,at,ft,k,W){let F=!1;const H=_(Y,k,ft,at);f!==H&&(f=H,p(f.object)),F=E(Y,k,ft,W),F&&b(Y,k,ft,W),W!==null&&e.update(W,o.ELEMENT_ARRAY_BUFFER),(F||h)&&(h=!1,L(Y,at,ft,k),W!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function m(){return o.createVertexArray()}function p(Y){return o.bindVertexArray(Y)}function v(Y){return o.deleteVertexArray(Y)}function _(Y,at,ft,k){const W=k.wireframe===!0;let F=r[at.id];F===void 0&&(F={},r[at.id]=F);const H=Y.isInstancedMesh===!0?Y.id:0;let ct=F[H];ct===void 0&&(ct={},F[H]=ct);let et=ct[ft.id];et===void 0&&(et={},ct[ft.id]=et);let ut=et[W];return ut===void 0&&(ut=S(m()),et[W]=ut),ut}function S(Y){const at=[],ft=[],k=[];for(let W=0;W<i;W++)at[W]=0,ft[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:at,enabledAttributes:ft,attributeDivisors:k,object:Y,attributes:{},index:null}}function E(Y,at,ft,k){const W=f.attributes,F=at.attributes;let H=0;const ct=ft.getAttributes();for(const et in ct)if(ct[et].location>=0){const St=W[et];let Wt=F[et];if(Wt===void 0&&(et==="instanceMatrix"&&Y.instanceMatrix&&(Wt=Y.instanceMatrix),et==="instanceColor"&&Y.instanceColor&&(Wt=Y.instanceColor)),St===void 0||St.attribute!==Wt||Wt&&St.data!==Wt.data)return!0;H++}return f.attributesNum!==H||f.index!==k}function b(Y,at,ft,k){const W={},F=at.attributes;let H=0;const ct=ft.getAttributes();for(const et in ct)if(ct[et].location>=0){let St=F[et];St===void 0&&(et==="instanceMatrix"&&Y.instanceMatrix&&(St=Y.instanceMatrix),et==="instanceColor"&&Y.instanceColor&&(St=Y.instanceColor));const Wt={};Wt.attribute=St,St&&St.data&&(Wt.data=St.data),W[et]=Wt,H++}f.attributes=W,f.attributesNum=H,f.index=k}function w(){const Y=f.newAttributes;for(let at=0,ft=Y.length;at<ft;at++)Y[at]=0}function x(Y){M(Y,0)}function M(Y,at){const ft=f.newAttributes,k=f.enabledAttributes,W=f.attributeDivisors;ft[Y]=1,k[Y]===0&&(o.enableVertexAttribArray(Y),k[Y]=1),W[Y]!==at&&(o.vertexAttribDivisor(Y,at),W[Y]=at)}function N(){const Y=f.newAttributes,at=f.enabledAttributes;for(let ft=0,k=at.length;ft<k;ft++)at[ft]!==Y[ft]&&(o.disableVertexAttribArray(ft),at[ft]=0)}function z(Y,at,ft,k,W,F,H){H===!0?o.vertexAttribIPointer(Y,at,ft,W,F):o.vertexAttribPointer(Y,at,ft,k,W,F)}function L(Y,at,ft,k){w();const W=k.attributes,F=ft.getAttributes(),H=at.defaultAttributeValues;for(const ct in F){const et=F[ct];if(et.location>=0){let ut=W[ct];if(ut===void 0&&(ct==="instanceMatrix"&&Y.instanceMatrix&&(ut=Y.instanceMatrix),ct==="instanceColor"&&Y.instanceColor&&(ut=Y.instanceColor)),ut!==void 0){const St=ut.normalized,Wt=ut.itemSize,ae=e.get(ut);if(ae===void 0)continue;const D=ae.buffer,j=ae.type,vt=ae.bytesPerElement,Et=j===o.INT||j===o.UNSIGNED_INT||ut.gpuType===Kp;if(ut.isInterleavedBufferAttribute){const Tt=ut.data,Ht=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,ne=ut.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let yt=0;yt<et.locationSize;yt++)M(et.location+yt,Tt.meshPerAttribute);Y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let yt=0;yt<et.locationSize;yt++)x(et.location+yt);o.bindBuffer(o.ARRAY_BUFFER,D);for(let yt=0;yt<et.locationSize;yt++)z(et.location+yt,Wt/et.locationSize,j,St,Ht*vt,(ne+Wt/et.locationSize*yt)*vt,Et)}else{if(ut.isInstancedBufferAttribute){for(let Tt=0;Tt<et.locationSize;Tt++)M(et.location+Tt,ut.meshPerAttribute);Y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Tt=0;Tt<et.locationSize;Tt++)x(et.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,D);for(let Tt=0;Tt<et.locationSize;Tt++)z(et.location+Tt,Wt/et.locationSize,j,St,Wt*vt,Wt/et.locationSize*Tt*vt,Et)}}else if(H!==void 0){const St=H[ct];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(et.location,St);break;case 3:o.vertexAttrib3fv(et.location,St);break;case 4:o.vertexAttrib4fv(et.location,St);break;default:o.vertexAttrib1fv(et.location,St)}}}}N()}function P(){tt();for(const Y in r){const at=r[Y];for(const ft in at){const k=at[ft];for(const W in k){const F=k[W];for(const H in F)v(F[H].object),delete F[H];delete k[W]}}delete r[Y]}}function O(Y){if(r[Y.id]===void 0)return;const at=r[Y.id];for(const ft in at){const k=at[ft];for(const W in k){const F=k[W];for(const H in F)v(F[H].object),delete F[H];delete k[W]}}delete r[Y.id]}function y(Y){for(const at in r){const ft=r[at];for(const k in ft){const W=ft[k];if(W[Y.id]===void 0)continue;const F=W[Y.id];for(const H in F)v(F[H].object),delete F[H];delete W[Y.id]}}}function C(Y){for(const at in r){const ft=r[at],k=Y.isInstancedMesh===!0?Y.id:0,W=ft[k];if(W!==void 0){for(const F in W){const H=W[F];for(const ct in H)v(H[ct].object),delete H[ct];delete W[F]}delete ft[k],Object.keys(ft).length===0&&delete r[at]}}}function tt(){X(),h=!0,f!==u&&(f=u,p(f.object))}function X(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:tt,resetDefaultState:X,dispose:P,releaseStatesOfGeometry:O,releaseStatesOfObject:C,releaseStatesOfProgram:y,initAttributes:w,enableAttribute:x,disableUnusedAttributes:N}}function VA(o,e,i){let r;function u(m){r=m}function f(m,p){o.drawArrays(r,m,p),i.update(p,r,1)}function h(m,p,v){v!==0&&(o.drawArraysInstanced(r,m,p,v),i.update(p,r,v))}function d(m,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,v);let S=0;for(let E=0;E<v;E++)S+=p[E];i.update(S,r,1)}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d}function XA(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(y){return!(y!==sa&&r.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(y){const C=y===ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==gi&&y!==Xi&&!C&&r.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(fe("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:S,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:N,maxVaryings:z,maxFragmentUniforms:L,maxSamples:P,samples:O}}function kA(o){const e=this;let i=null,r=0,u=!1,f=!1;const h=new _r,d=new pe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const E=_.length!==0||S||r!==0||u;return u=S,r=_.length,E},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,S){i=v(_,S,0)},this.setState=function(_,S,E){const b=_.clippingPlanes,w=_.clipIntersection,x=_.clipShadows,M=o.get(_);if(!u||b===null||b.length===0||f&&!x)f?v(null):p();else{const N=f?0:r,z=N*4;let L=M.clippingState||null;m.value=L,L=v(b,S,z,E);for(let P=0;P!==z;++P)L[P]=i[P];M.clippingState=L,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=N}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,S,E,b){const w=_!==null?_.length:0;let x=null;if(w!==0){if(x=m.value,b!==!0||x===null){const M=E+w*4,N=S.matrixWorldInverse;d.getNormalMatrix(N),(x===null||x.length<M)&&(x=new Float32Array(M));for(let z=0,L=E;z!==w;++z,L+=4)h.copy(_[z]).applyMatrix4(N,d),h.normal.toArray(x,L),x[L+3]=h.constant}m.value=x,m.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}class lm extends oa{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new fx(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new is(5,5,5),f=new $r({name:"CubemapFromEquirect",uniforms:xo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Qn,blending:po});f.uniforms.tEquirect.value=i;const h=new Nn(u,f),d=i.minFilter;return i.minFilter===Sr&&(i.minFilter=ii),new Bp(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,u);e.setRenderTarget(f)}}const sS=256,WA=3,qA=20,Mx=256,yx=16,YA=3,ZA=new ot,KA=new ye;class Vl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bp(1,10,null),this._boxMesh=new Nn(new is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,r=.1,u=100,f={}){const{size:h=256,position:d=ZA}=f,m=this._renderer;this._setSize(h);const p=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const _=m.autoClear,S=m.autoClearColor,E=m.autoClearDepth,b=m.autoClearStencil,w=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,w===null&&(e.background=m.getClearColor(KA));const x=new Bp(r,u,v);return x.position.copy(d),x.update(m,e),m.autoClear=_,m.autoClearColor=S,m.autoClearDepth=E,m.autoClearStencil=b,e.background=w,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(sS,tx(e))}_fromTexture(e,i){e.mapping===_o||e.mapping===zl?this._setSize(e.image.length===0?sS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,i=oS(e,!1,!1),r=Math.log2(e)-WA;for(let u=0;u<=r;u++)i.texture.mipmaps.push({width:e>>u,height:e>>u});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=oS(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,r){const u=this._boxMesh,f=this._cubeCamera;u.material=r,f.renderTarget=e,f.activeMipmapLevel=i;const h=e.width>>i;e.viewport.set(0,0,h,h),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===_o||e.mapping===zl?(this._cubemapMaterial===null&&(this._cubemapMaterial=uS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lS()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=QA(),this._integrationMaterial=JA());const i=this._cubeSize,r=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/yx);for(let h=0;h<=r;h++){const d=Vl.lodToRoughness(h,r);if(h>r-YA)f.roughness.value=d,this._renderCube(e,h,this._integrationMaterial);else{const m=d>0?Math.log2(i)+.5*Math.log2(6/(Mx*Math.pow(d,4)))+.5:0;u.roughness.value=d,u.lodBias.value=m,this._renderCube(e,h,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=jA());const r=this._blurMaterial,u=r.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._renderCube(e,0,r),u.envMap.value=e.texture,this._renderCube(f,0,r)}}function oS(o,e,i){return new lm(o,{minFilter:Sr,generateMipmaps:e,type:ua,colorSpace:kc,depthBuffer:i})}function Wl(o,e,i){return new $r({name:o,uniforms:e,vertexShader:Me.cube_vert,fragmentShader:i,side:Qn,blending:po,depthTest:!1,depthWrite:!1})}function QA(){return Wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mx}u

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
	`)}function JA(){return Wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yx}},`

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
	`)}function jA(){return Wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qA}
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
	`)}function lS(){return Wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uS(){return Wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $A(o){let e=new WeakMap,i=new WeakMap,r=null;function u(S,E=!1){return S==null?null:E?h(S):f(S)}function f(S){if(S&&S.isTexture){const E=S.mapping;if(E===bd||E===Ad)if(e.has(S)){const b=e.get(S).texture;return d(b,S.mapping)}else{const b=S.image;if(b&&b.height>0){const w=new lm(b.height);return w.fromEquirectangularTexture(o,S),e.set(S,w),S.addEventListener("dispose",p),d(w.texture,S.mapping)}else return null}}return S}function h(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const E=S.mapping,b=E===bd||E===Ad,w=E===_o||E===zl;if(b||w){let x=i.get(S);const M=x!==void 0?x.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==M)return r===null&&(r=new Vl(o)),x=b?r.fromEquirectangular(S,x):r.fromCubemap(S,x),x.texture.pmremVersion=S.pmremVersion,i.set(S,x),x.texture;if(x!==void 0)return x.texture;{const N=S.image;return b&&N&&N.height>0||w&&N&&m(N)?(r===null&&(r=new Vl(o)),x=b?r.fromEquirectangular(S):r.fromCubemap(S),x.texture.pmremVersion=S.pmremVersion,i.set(S,x),S.addEventListener("dispose",v),x.texture):null}}}return S}function d(S,E){return E===bd?S.mapping=_o:E===Ad&&(S.mapping=zl),S}function m(S){let E=0;const b=6;for(let w=0;w<b;w++)S[w]!==void 0&&E++;return E===b}function p(S){const E=S.target;E.removeEventListener("dispose",p);const b=e.get(E);b!==void 0&&(e.delete(E),b.dispose())}function v(S){const E=S.target;E.removeEventListener("dispose",v);const b=i.get(E);b!==void 0&&(i.delete(E),b.dispose())}function _(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:u,dispose:_}}function tR(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const u=o.getExtension(r);return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&mo("WebGLRenderer: "+r+" extension not supported."),u}}}function eR(o,e,i,r){const u={},f=new WeakMap,h=new FinalizationRegistry(b=>delete u[b]);function d(b){m(b.target)}function m(b){b.index!==null&&e.remove(b.index);for(const x in b.attributes)e.remove(b.attributes[x]);b.removeEventListener("dispose",d),delete u[b.id],h.unregister(b);const w=f.get(b);w&&(e.remove(w),f.delete(b)),r.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function p(b,w){return u[w.id]!==void 0||(w.addEventListener("dispose",d),u[w.id]=new WeakRef(w),h.register(w,w.id,w),i.memory.geometries++),w}function v(b){const w=b.attributes;for(const x in w)e.update(w[x],o.ARRAY_BUFFER)}function _(b){const w=b.index,x=b.attributes.position;let M=0;if(x===void 0)return;const N=w!==null?w.array.length:x.array.length/3-1,z=x.count>=65535?ox:sx,L=new z(Math.ceil(N/3)*6,1),P=L.array;if(w!==null){const y=w.array;M=w.version;for(let C=0,tt=0;C<N;C+=3){const X=y[C+0],Y=y[C+1],at=y[C+2];P[tt++]=X,P[tt++]=Y,P[tt++]=Y,P[tt++]=at,P[tt++]=at,P[tt++]=X}}else{M=x.version;for(let y=0,C=0;y<N;y+=3){const tt=y+0,X=y+1,Y=y+2;P[C++]=tt,P[C++]=X,P[C++]=X,P[C++]=Y,P[C++]=Y,P[C++]=tt}}L.version=M;const O=f.get(b);O&&e.remove(O),f.set(b,L)}function S(b){const w=f.get(b);if(w){const x=b.index;x!==null&&w.version<x.version&&_(b)}else _(b);return f.get(b)}function E(){for(const b in u){const w=u[b].deref();w!==void 0&&m(w)}}return{get:p,update:v,getWireframeAttribute:S,dispose:E}}function nR(o,e,i){let r;function u(_){r=_}let f,h;function d(_){f=_.type,h=_.bytesPerElement}function m(_,S){o.drawElements(r,S,f,_*h),i.update(S,r,1)}function p(_,S,E){E!==0&&(o.drawElementsInstanced(r,S,f,_*h,E),i.update(S,r,E))}function v(_,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,f,_,0,E);let w=0;for(let x=0;x<E;x++)w+=S[x];i.update(w,r,1)}this.setMode=u,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=v}function iR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:Ie("WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function aR(o,e,i){const r=new WeakMap,u=new un;function f(h,d,m){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let S=r.get(d);if(S===void 0||S.count!==_){let X=function(){C.dispose(),r.delete(d),d.removeEventListener("dispose",X)};var E=X;S!==void 0&&S.texture.dispose();const b=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],z=d.morphAttributes.color||[];let L=0;b===!0&&(L=1),w===!0&&(L=2),x===!0&&(L=3);let P=d.attributes.position.count*L,O=1;P>e.maxTextureSize&&(O=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const y=new Float32Array(P*O*4*_),C=new ix(y,P,O,_);C.type=Xi,C.needsUpdate=!0;const tt=L*4;for(let Y=0;Y<_;Y++){const at=M[Y],ft=N[Y],k=z[Y],W=P*O*4*Y;for(let F=0;F<at.count;F++){const H=F*tt;b===!0&&(u.fromBufferAttribute(at,F),y[W+H+0]=u.x,y[W+H+1]=u.y,y[W+H+2]=u.z,y[W+H+3]=0),w===!0&&(u.fromBufferAttribute(ft,F),y[W+H+4]=u.x,y[W+H+5]=u.y,y[W+H+6]=u.z,y[W+H+7]=0),x===!0&&(u.fromBufferAttribute(k,F),y[W+H+8]=u.x,y[W+H+9]=u.y,y[W+H+10]=u.z,y[W+H+11]=k.itemSize===4?u.w:1)}}S={count:_,texture:C,size:new Ce(P,O)},r.set(d,S),d.addEventListener("dispose",X)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let x=0;x<p.length;x++)b+=p[x];const w=d.morphTargetsRelative?1:1-b;m.getUniforms().setValue(o,"morphTargetBaseInfluence",w),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function rR(o,e,i,r,u){let f=new WeakMap;function h(p){const v=u.render.frame,_=p.geometry,S=e.get(p,_);if(f.get(S)!==v&&(e.update(S),f.set(S,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),f.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,v))),p.isSkinnedMesh){const E=p.skeleton;f.get(E)!==v&&(E.update(),f.set(E,v))}return S}function d(){f=new WeakMap}function m(p){const v=p.target;v.removeEventListener("dispose",m),r.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:d}}const sR={[zS]:"LINEAR_TONE_MAPPING",[BS]:"REINHARD_TONE_MAPPING",[FS]:"CINEON_TONE_MAPPING",[Zp]:"ACES_FILMIC_TONE_MAPPING",[GS]:"AGX_TONE_MAPPING",[VS]:"NEUTRAL_TONE_MAPPING",[HS]:"CUSTOM_TONE_MAPPING"};function oR(o,e,i,r,u,f){const h=new oa(e,i,{type:o,depthBuffer:u,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,m=null,p=null;const v=new ns;v.setAttribute("position",new Oa([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Oa([0,2,0,0,2,0],2));const _=new YT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new Nn(v,_),E=new vx(-1,1,1,-1,0,1);let b=null,w=null,x=!1,M,N=null,z=[],L=!1;this.setSize=function(P,O){h.setSize(P,O),d!==null&&d.setSize(P,O),m!==null&&m.setSize(P,O);for(let y=0;y<z.length;y++){const C=z[y];C.setSize&&C.setSize(P,O)}},this.setEffects=function(P){z=P,L=z.length>0&&z[0].isRenderPass===!0;const O=h.width,y=h.height;z.length>0&&d===null&&(d=new oa(O,y,{type:ua,depthBuffer:!1,stencilBuffer:!1}),m=new oa(O,y,{type:ua,depthBuffer:!1,stencilBuffer:!1}));const C=u===!0&&z.some(tt=>tt.needsDepthTexture===!0);C!==(h.depthTexture!==null)&&(C===!0&&p===null&&(p=new So(O,y),f===!0&&(p.format=xr,p.type=vo)),h.dispose(),h.depthTexture=C?p:null,h.resolveDepthBuffer=C,h.storeMultisampledDepthBuffer=C);for(let tt=0;tt<z.length;tt++){const X=z[tt];X.setSize&&X.setSize(O,y),C&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(p)}},this.begin=function(P,O){if(x||P.toneMapping===Ua&&z.length===0)return!1;if(N=O,O!==null){const y=O.width,C=O.height;(h.width!==y||h.height!==C)&&this.setSize(y,C)}return L===!1&&P.setRenderTarget(h),M=P.toneMapping,P.toneMapping=Ua,!0},this.hasRenderPass=function(){return L},this.end=function(P,O){P.toneMapping=M,x=!0;let y=h,C=d;for(let tt=0;tt<z.length;tt++){const X=z[tt];X.enabled!==!1&&(X.render(P,C,y,O),X.needsSwap!==!1&&(y=C,C=C===d?m:d))}if(b!==P.outputColorSpace||w!==P.toneMapping){b=P.outputColorSpace,w=P.toneMapping,_.defines={},Ue.getTransfer(b)===qe&&(_.defines.SRGB_TRANSFER="");const tt=sR[w];tt&&(_.defines[tt]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=y.texture,P.setRenderTarget(N),P.render(S,E),N=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),m!==null&&m.dispose(),v.dispose(),_.dispose()}}const Ex=new kn,Tx=new So(1,1),bx=new dx(1),Ax=new ix,Rx=new bT,Cx=new fx,cS=[],fS=[],hS=new Float32Array(16),dS=new Float32Array(9),pS=new Float32Array(4);function Eo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=cS[u];if(f===void 0&&(f=new Float32Array(u),cS[u]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function En(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Tn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Zc(o,e){let i=fS[e];i===void 0&&(i=new Int32Array(e),fS[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function lR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function uR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2fv(this.addr,e),Tn(i,e)}}function cR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(En(i,e))return;o.uniform3fv(this.addr,e),Tn(i,e)}}function fR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4fv(this.addr,e),Tn(i,e)}}function hR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,r))return;pS.set(r),o.uniformMatrix2fv(this.addr,!1,pS),Tn(i,r)}}function dR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,r))return;dS.set(r),o.uniformMatrix3fv(this.addr,!1,dS),Tn(i,r)}}function pR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Tn(i,e)}else{if(En(i,r))return;hS.set(r),o.uniformMatrix4fv(this.addr,!1,hS),Tn(i,r)}}function mR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function gR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2iv(this.addr,e),Tn(i,e)}}function _R(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;o.uniform3iv(this.addr,e),Tn(i,e)}}function vR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4iv(this.addr,e),Tn(i,e)}}function SR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function xR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;o.uniform2uiv(this.addr,e),Tn(i,e)}}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;o.uniform3uiv(this.addr,e),Tn(i,e)}}function yR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;o.uniform4uiv(this.addr,e),Tn(i,e)}}function Kc(o){return o.version===0&&(o.compareFunction=jS,o.needsUpdate=!0),o}function ER(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=Kc(Tx):f=Ex,i.setTexture2D(e||f,u)}function TR(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||Rx,u)}function bR(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Kc(bx):f=Cx,i.setTextureCube(e||f,u)}function AR(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||Ax,u)}function RR(o){switch(o){case 5126:return lR;case 35664:return uR;case 35665:return cR;case 35666:return fR;case 35674:return hR;case 35675:return dR;case 35676:return pR;case 5124:case 35670:return mR;case 35667:case 35671:return gR;case 35668:case 35672:return _R;case 35669:case 35673:return vR;case 5125:return SR;case 36294:return xR;case 36295:return MR;case 36296:return yR;case 35678:case 36198:case 36298:case 36306:case 35682:return ER;case 35679:case 36299:case 36307:return TR;case 35680:case 36300:case 36308:case 36293:return bR;case 36289:case 36303:case 36311:case 36292:return AR}}function CR(o,e){o.uniform1fv(this.addr,e)}function wR(o,e){const i=Eo(e,this.size,2);o.uniform2fv(this.addr,i)}function DR(o,e){const i=Eo(e,this.size,3);o.uniform3fv(this.addr,i)}function NR(o,e){const i=Eo(e,this.size,4);o.uniform4fv(this.addr,i)}function UR(o,e){const i=Eo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function LR(o,e){const i=Eo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function OR(o,e){const i=Eo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function PR(o,e){o.uniform1iv(this.addr,e)}function IR(o,e){o.uniform2iv(this.addr,e)}function zR(o,e){o.uniform3iv(this.addr,e)}function BR(o,e){o.uniform4iv(this.addr,e)}function FR(o,e){o.uniform1uiv(this.addr,e)}function HR(o,e){o.uniform2uiv(this.addr,e)}function GR(o,e){o.uniform3uiv(this.addr,e)}function VR(o,e){o.uniform4uiv(this.addr,e)}function XR(o,e,i){const r=this.cache,u=e.length,f=Zc(i,u);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));let h;this.type===o.SAMPLER_2D_SHADOW?h=Kc(Tx):h=Ex;for(let d=0;d!==u;++d)i.setTexture2D(e[d]||h,f[d])}function kR(o,e,i){const r=this.cache,u=e.length,f=Zc(i,u);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||Rx,f[h])}function WR(o,e,i){const r=this.cache,u=e.length,f=Zc(i,u);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=Kc(bx):h=Cx;for(let d=0;d!==u;++d)i.setTextureCube(e[d]||h,f[d])}function qR(o,e,i){const r=this.cache,u=e.length,f=Zc(i,u);En(r,f)||(o.uniform1iv(this.addr,f),Tn(r,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||Ax,f[h])}function YR(o){switch(o){case 5126:return CR;case 35664:return wR;case 35665:return DR;case 35666:return NR;case 35674:return UR;case 35675:return LR;case 35676:return OR;case 5124:case 35670:return PR;case 35667:case 35671:return IR;case 35668:case 35672:return zR;case 35669:case 35673:return BR;case 5125:return FR;case 36294:return HR;case 36295:return GR;case 36296:return VR;case 35678:case 36198:case 36298:case 36306:case 35682:return XR;case 35679:case 36299:case 36307:return kR;case 35680:case 36300:case 36308:case 36293:return WR;case 36289:case 36303:case 36311:case 36292:return qR}}class ZR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=RR(i.type)}}class KR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=YR(i.type)}}class QR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],r)}}}const Qd=/(\w+)(\])?(\[|\.)?/g;function mS(o,e){o.seq.push(e),o.map[e.id]=e}function JR(o,e,i){const r=o.name,u=r.length;for(Qd.lastIndex=0;;){const f=Qd.exec(r),h=Qd.lastIndex;let d=f[1];const m=f[2]==="]",p=f[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===u){mS(i,p===void 0?new ZR(d,o,e):new KR(d,o,e));break}else{let _=i.map[d];_===void 0&&(_=new QR(d),mS(i,_)),i=_}}}class Hc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let h=0;h<r;++h){const d=e.getActiveUniform(i,h),m=e.getUniformLocation(i,d.name);JR(d,m,this)}const u=[],f=[];for(const h of this.seq)h.type===e.SAMPLER_2D_SHADOW||h.type===e.SAMPLER_CUBE_SHADOW||h.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(h):f.push(h);u.length>0&&(this.seq=u.concat(f))}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],m=r[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&r.push(h)}return r}}function gS(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const jR=37297;let $R=0;function t3(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const _S=new pe;function e3(o){Ue._getMatrix(_S,Ue.workingColorSpace,o);const e=`mat3( ${_S.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Wc:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function vS(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+t3(o.getShaderSource(e),d)}else return f}function n3(o,e){const i=e3(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const i3={[zS]:"Linear",[BS]:"Reinhard",[FS]:"Cineon",[Zp]:"ACESFilmic",[GS]:"AgX",[VS]:"Neutral",[HS]:"Custom"};function a3(o,e){const i=i3[e];return i===void 0?(fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Oc=new ot;function r3(){Ue.getLuminanceCoefficients(Oc);const o=Oc.x.toFixed(4),e=Oc.y.toFixed(4),i=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function o3(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function l3(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function wl(o){return o!==""}function SS(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xS(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hp(o){return o.replace(u3,c3)}function c3(o,e){const i=Me[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hp(i)}const f3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function MS(o){return o.replace(f3,h3)}function h3(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function yS(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const d3={[Dl]:"SHADOWMAP_TYPE_PCF",[Cl]:"SHADOWMAP_TYPE_VSM"};function p3(o){return d3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const m3={[zl]:"ENVMAP_MODE_REFRACTION"};function g3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":m3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _3={[Yp]:"ENVMAP_BLENDING_MULTIPLY",[XE]:"ENVMAP_BLENDING_MIX",[kE]:"ENVMAP_BLENDING_ADD"};function v3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":_3[o.combine]||"ENVMAP_BLENDING_NONE"}function S3(o,e,i,r){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=p3(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=g3(i),_=v3(i),S=s3(i),E=o3(f),b=u.createProgram();let w,x,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(w=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(wl).join(`
`),w.length>0&&(w+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(wl).join(`
`),x.length>0&&(x+=`
`)):(w=[yS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),x=[yS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ua?"#define TONE_MAPPING":"",i.toneMapping!==Ua?Me.tonemapping_pars_fragment:"",i.toneMapping!==Ua?a3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,n3("linearToOutputTexel",i.outputColorSpace),r3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(wl).join(`
`)),h=Hp(h),h=SS(h,i),h=xS(h,i),d=Hp(d),d=SS(d,i),d=xS(d,i),h=MS(h),d=MS(d),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,w=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,x=["#define varying in",i.glslVersion===wv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===wv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const N=M+w+h,z=M+x+d,L=gS(u,u.VERTEX_SHADER,N),P=gS(u,u.FRAGMENT_SHADER,z);u.attachShader(b,L),u.attachShader(b,P),i.index0AttributeName!==void 0?u.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&u.bindAttribLocation(b,0,"position"),u.linkProgram(b);function O(X){if(o.debug.checkShaderErrors){const Y=u.getProgramInfoLog(b)||"",at=u.getShaderInfoLog(L)||"",ft=u.getShaderInfoLog(P)||"",k=Y.trim(),W=at.trim(),F=ft.trim();let H=!0,ct=!0;if(u.getProgramParameter(b,u.LINK_STATUS)===!1)if(H=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,b,L,P);else{const et=vS(u,L,"vertex"),ut=vS(u,P,"fragment");Ie("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(b,u.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+k+`
`+et+`
`+ut)}else k!==""?fe("WebGLProgram: Program Info Log:",k):(W===""||F==="")&&(ct=!1);ct&&(X.diagnostics={runnable:H,programLog:k,vertexShader:{log:W,prefix:w},fragmentShader:{log:F,prefix:x}})}u.deleteShader(L),u.deleteShader(P),y=new Hc(u,b),C=l3(u,b)}let y;this.getUniforms=function(){return y===void 0&&O(this),y};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let tt=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return tt===!1&&(tt=u.getProgramParameter(b,jR)),tt},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=$R++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=P,this}let x3=0;class M3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,r){const u=this._getShaderCacheForMaterial(e);return u.has(i)===!1&&(u.add(i),i.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new y3(e),i.set(e,r)),r}}class y3{constructor(e){this.id=x3++,this.code=e,this.usedTimes=0}}function E3(o){return o===jr||o===Gc||o===Vc}function T3(o,e,i,r,u,f){const h=new rm,d=new M3,m=new Set,p=[],v=new Map,_=r.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return m.add(y),y===0?"uv":`uv${y}`}function b(y,C,tt,X,Y,at){const ft=X.fog,k=Y.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?X.environment:null,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=e.get(y.envMap||W,F),ct=S[y.type];let et=r.precision;y.precision!==null&&(et=r.getMaxPrecision(y.precision),et!==y.precision&&fe("WebGLProgram.getParameters:",y.precision,"not supported, using",et,"instead."));const ut=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,St=ut!==void 0?ut.length:0;let Wt=0;k.morphAttributes.position!==void 0&&(Wt=1),k.morphAttributes.normal!==void 0&&(Wt=2),k.morphAttributes.color!==void 0&&(Wt=3);let ae,D,j,vt;if(ct){const qt=ra[ct];ae=qt.vertexShader,D=qt.fragmentShader}else{ae=y.vertexShader,D=y.fragmentShader;const qt=d.getVertexShaderStage(y),Be=d.getFragmentShaderStage(y);d.update(y,qt,Be),j=qt.id,vt=Be.id}const Et=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Ht=Y.isInstancedMesh===!0,ne=Y.isBatchedMesh===!0,yt=!!y.map,Gt=!!y.matcap,xe=!!H,Rt=xe&&H.isPMREMTexture===!0,Zt=!!y.aoMap,oe=!!y.lightMap,he=!!y.bumpMap&&y.wireframe===!1,ie=!!y.normalMap,je=!!y.displacementMap,Ye=!!y.emissiveMap,nn=!!y.metalnessMap,Sn=!!y.roughnessMap,xn=y.anisotropy>0,q=y.clearcoat>0,bn=y.diffuseRoughness>0,Pe=y.dispersion>0,ze=y.retroreflectivity>0,J=y.iridescence>0,Ut=y.sheen>0,Dt=y.transmission>0,At=xn&&!!y.anisotropyMap,U=q&&!!y.clearcoatMap,T=q&&!!y.clearcoatNormalMap,$=q&&!!y.clearcoatRoughnessMap,bt=bn&&!!y.diffuseRoughnessMap,gt=J&&!!y.iridescenceMap,Nt=J&&!!y.iridescenceThicknessMap,Pt=Ut&&!!y.sheenColorMap,dt=Ut&&!!y.sheenRoughnessMap,mt=!!y.specularMap,Ot=!!y.specularColorMap,B=!!y.specularIntensityMap,_t=Dt&&!!y.transmissionMap,pt=Dt&&!!y.thicknessMap,Bt=!!y.gradientMap,Lt=!!y.alphaMap,Ft=y.alphaTest>0,ee=!!y.alphaHash,se=!!y.extensions;let Ct=Ua;y.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Ct=o.toneMapping);const Qt=Rt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,me={shaderID:ct,shaderType:y.type,shaderName:y.name,vertexShader:ae,fragmentShader:D,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:vt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:et,batching:ne,batchingColor:ne&&Y._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&Y.instanceColor!==null,instancingMorph:Ht&&Y.morphTexture!==null,outputColorSpace:Et===null?o.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:yt,matcap:Gt,envMap:xe,envMapMode:xe&&H.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?Qt.length-1:null,envMapSize:Rt?Qt[0].width:null,aoMap:Zt,lightMap:oe,bumpMap:he,normalMap:ie,displacementMap:je,emissiveMap:Ye,normalMapObjectSpace:ie&&y.normalMapType===YE,normalMapTangentSpace:ie&&y.normalMapType===Xc,packedNormalMap:ie&&y.normalMapType===Xc&&E3(y.normalMap.format),metalnessMap:nn,roughnessMap:Sn,anisotropy:xn,anisotropyMap:At,clearcoat:q,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:bn,diffuseRoughnessMap:bt,dispersion:Pe,retroreflection:ze,iridescence:J,iridescenceMap:gt,iridescenceThicknessMap:Nt,sheen:Ut,sheenColorMap:Pt,sheenRoughnessMap:dt,specularMap:mt,specularColorMap:Ot,specularIntensityMap:B,transmission:Dt,transmissionMap:_t,thicknessMap:pt,gradientMap:Bt,opaque:y.transparent===!1&&y.blending===Nl&&y.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Ft,alphaHash:ee,combine:y.combine,mapUv:yt&&E(y.map.channel),aoMapUv:Zt&&E(y.aoMap.channel),lightMapUv:oe&&E(y.lightMap.channel),bumpMapUv:he&&E(y.bumpMap.channel),normalMapUv:ie&&E(y.normalMap.channel),displacementMapUv:je&&E(y.displacementMap.channel),emissiveMapUv:Ye&&E(y.emissiveMap.channel),metalnessMapUv:nn&&E(y.metalnessMap.channel),roughnessMapUv:Sn&&E(y.roughnessMap.channel),anisotropyMapUv:At&&E(y.anisotropyMap.channel),clearcoatMapUv:U&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:dt&&E(y.sheenRoughnessMap.channel),specularMapUv:mt&&E(y.specularMap.channel),specularColorMapUv:Ot&&E(y.specularColorMap.channel),specularIntensityMapUv:B&&E(y.specularIntensityMap.channel),transmissionMapUv:_t&&E(y.transmissionMap.channel),thicknessMapUv:pt&&E(y.thicknessMap.channel),alphaMapUv:Lt&&E(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ie||xn),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!k.attributes.uv&&(yt||Lt),fog:!!ft,useFog:y.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&ie===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Tt,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Wt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:at.filter(qt=>qt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&tt.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ct,decodeVideoTexture:yt&&y.map.isVideoTexture===!0&&Ue.getTransfer(y.map.colorSpace)===qe,decodeVideoTextureEmissive:Ye&&y.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(y.emissiveMap.colorSpace)===qe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Da,flipSided:y.side===Qn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:se&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&y.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return me.vertexUv1s=m.has(1),me.vertexUv2s=m.has(2),me.vertexUv3s=m.has(3),m.clear(),me}function w(y){const C=[];if(y.shaderID?C.push(y.shaderID):(C.push(y.customVertexShaderID),C.push(y.customFragmentShaderID)),y.defines!==void 0)for(const tt in y.defines)C.push(tt),C.push(y.defines[tt]);return y.isRawShaderMaterial===!1&&(x(C,y),M(C,y),C.push(o.outputColorSpace)),C.push(y.customProgramCacheKey),C.join()}function x(y,C){y.push(C.precision),y.push(C.outputColorSpace),y.push(C.envMapMode),y.push(C.envMapPMREM),y.push(C.envMapMaxLod),y.push(C.envMapSize),y.push(C.mapUv),y.push(C.alphaMapUv),y.push(C.lightMapUv),y.push(C.aoMapUv),y.push(C.bumpMapUv),y.push(C.normalMapUv),y.push(C.displacementMapUv),y.push(C.emissiveMapUv),y.push(C.metalnessMapUv),y.push(C.roughnessMapUv),y.push(C.anisotropyMapUv),y.push(C.clearcoatMapUv),y.push(C.clearcoatNormalMapUv),y.push(C.clearcoatRoughnessMapUv),y.push(C.diffuseRoughnessMapUv),y.push(C.iridescenceMapUv),y.push(C.iridescenceThicknessMapUv),y.push(C.sheenColorMapUv),y.push(C.sheenRoughnessMapUv),y.push(C.specularMapUv),y.push(C.specularColorMapUv),y.push(C.specularIntensityMapUv),y.push(C.transmissionMapUv),y.push(C.thicknessMapUv),y.push(C.combine),y.push(C.fogExp2),y.push(C.sizeAttenuation),y.push(C.morphTargetsCount),y.push(C.numSunLights),y.push(C.numDirLights),y.push(C.numPointLights),y.push(C.numSpotLights),y.push(C.numSpotLightMaps),y.push(C.numHemiLights),y.push(C.numRectAreaLights),y.push(C.numSunLightShadows),y.push(C.numDirLightShadows),y.push(C.numPointLightShadows),y.push(C.numSpotLightShadows),y.push(C.numSpotLightShadowsWithMaps),y.push(C.numLightProbes),y.push(C.numLightProbeGrids),y.push(C.shadowMapType),y.push(C.toneMapping),y.push(C.numClippingPlanes),y.push(C.numClipIntersection),y.push(C.depthPacking)}function M(y,C){h.disableAll(),C.instancing&&h.enable(0),C.instancingColor&&h.enable(1),C.instancingMorph&&h.enable(2),C.matcap&&h.enable(3),C.envMap&&h.enable(4),C.normalMapObjectSpace&&h.enable(5),C.normalMapTangentSpace&&h.enable(6),C.clearcoat&&h.enable(7),C.iridescence&&h.enable(8),C.alphaTest&&h.enable(9),C.vertexColors&&h.enable(10),C.vertexAlphas&&h.enable(11),C.vertexUv1s&&h.enable(12),C.vertexUv2s&&h.enable(13),C.vertexUv3s&&h.enable(14),C.vertexTangents&&h.enable(15),C.anisotropy&&h.enable(16),C.alphaHash&&h.enable(17),C.batching&&h.enable(18),C.dispersion&&h.enable(19),C.retroreflection&&h.enable(24),C.diffuseRoughness&&h.enable(25),C.batchingColor&&h.enable(20),C.gradientMap&&h.enable(21),C.packedNormalMap&&h.enable(22),C.vertexNormals&&h.enable(23),y.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),C.numLightProbeGrids>0&&h.enable(22),C.hasPositionAttribute&&h.enable(23),y.push(h.mask)}function N(y){const C=S[y.type];let tt;if(C){const X=ra[C];tt=kT.clone(X.uniforms)}else tt=y.uniforms;return tt}function z(y,C){let tt=v.get(C);return tt!==void 0?++tt.usedTimes:(tt=new S3(o,C,y,u),p.push(tt),v.set(C,tt)),tt}function L(y){if(--y.usedTimes===0){const C=p.indexOf(y);p[C]=p[p.length-1],p.pop(),v.delete(y.cacheKey),y.destroy()}}function P(y){d.remove(y)}function O(){d.dispose()}return{getParameters:b,getProgramCacheKey:w,getUniforms:N,acquireProgram:z,releaseProgram:L,releaseShaderCache:P,programs:p,dispose:O}}function b3(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function u(h,d,m){o.get(h)[d]=m}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function A3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function ES(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function TS(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function h(S){let E=0;return S.isInstancedMesh&&(E+=2),S.isSkinnedMesh&&(E+=1),E}function d(S,E,b,w,x,M){let N=o[e];return N===void 0?(N={id:S.id,object:S,geometry:E,material:b,materialVariant:h(S),groupOrder:w,renderOrder:S.renderOrder,z:x,group:M},o[e]=N):(N.id=S.id,N.object=S,N.geometry=E,N.material=b,N.materialVariant=h(S),N.groupOrder=w,N.renderOrder=S.renderOrder,N.z=x,N.group=M),e++,N}function m(S,E,b,w,x,M,N){N.reversedDepth===!0&&(x=-x);const z=d(S,E,b,w,x,M);b.transmission>0?r.push(z):b.transparent===!0?u.push(z):i.push(z)}function p(S,E,b,w,x,M){const N=d(S,E,b,w,x,M);b.transmission>0?r.unshift(N):b.transparent===!0?u.unshift(N):i.unshift(N)}function v(S,E){i.length>1&&i.sort(S||A3),r.length>1&&r.sort(E||ES),u.length>1&&u.sort(E||ES)}function _(){for(let S=e,E=o.length;S<E;S++){const b=o[S];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:m,unshift:p,finish:_,sort:v}}function R3(){let o=new WeakMap;function e(r,u){const f=o.get(r);let h;return f===void 0?(h=new TS,o.set(r,[h])):u>=f.length?(h=new TS,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function C3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new ot,color:new ye};break;case"SpotLight":i={position:new ot,direction:new ot,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ot,color:new ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ot,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":i={color:new ye,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return o[e.id]=i,i}}}function w3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let D3=0;function N3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function U3(o){const e=new C3,i=w3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new ot);const u=new ot,f=new Je,h=new Je;function d(p){let v=0,_=0,S=0;for(let at=0;at<9;at++)r.probe[at].set(0,0,0);let E=0,b=0,w=0,x=0,M=0,N=0,z=0,L=0,P=0,O=0,y=0,C=0,tt=0,X=0;p.sort(N3);for(let at=0,ft=p.length;at<ft;at++){const k=p[at],W=k.color,F=k.intensity,H=k.distance;let ct=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===jr?ct=k.shadow.map.texture:ct=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)v+=W.r*F,_+=W.g*F,S+=W.b*F;else if(k.isLightProbe){for(let et=0;et<9;et++)r.probe[et].addScaledVector(k.sh.coefficients[et],F);X++}else if(k.isSunLight){const et=e.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ut=k.shadow,St=i.get(k);St.shadowIntensity=ut.intensity,St.shadowBias=ut.bias,St.shadowNormalBias=ut.normalBias,St.shadowRadius=ut.radius,St.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),r.sunShadow[b]=St,r.sunShadowMap[b]=ct;const Wt=ut.getViewportCount();for(let ae=0;ae<Wt;ae++)r.sunShadowMatrix[w+ae]=ut.getMatrix(ae),r.sunShadowCascade[w+ae]=ut._cascadeData[ae];w+=Wt,b++}r.sun[E]=et,E++}else if(k.isDirectionalLight){const et=e.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ut=k.shadow,St=i.get(k);St.shadowIntensity=ut.intensity,St.shadowBias=ut.bias,St.shadowNormalBias=ut.normalBias,St.shadowRadius=ut.radius,St.shadowMapSize=ut.mapSize,r.directionalShadow[x]=St,r.directionalShadowMap[x]=ct,r.directionalShadowMatrix[x]=k.shadow.matrix,P++}r.directional[x]=et,x++}else if(k.isSpotLight){const et=e.get(k);et.position.setFromMatrixPosition(k.matrixWorld),et.color.copy(W).multiplyScalar(F),et.distance=H,et.coneCos=Math.cos(k.angle),et.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),et.decay=k.decay,r.spot[N]=et;const ut=k.shadow;if(k.map&&(r.spotLightMap[C]=k.map,C++,ut.updateMatrices(k),k.castShadow&&tt++),r.spotLightMatrix[N]=ut.matrix,k.castShadow){const St=i.get(k);St.shadowIntensity=ut.intensity,St.shadowBias=ut.bias,St.shadowNormalBias=ut.normalBias,St.shadowRadius=ut.radius,St.shadowMapSize=ut.mapSize,r.spotShadow[N]=St,r.spotShadowMap[N]=ct,y++}N++}else if(k.isRectAreaLight){const et=e.get(k);et.color.copy(W).multiplyScalar(F),et.halfWidth.set(k.width*.5,0,0),et.halfHeight.set(0,k.height*.5,0),r.rectArea[z]=et,z++}else if(k.isPointLight){const et=e.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),et.distance=k.distance,et.decay=k.decay,k.castShadow){const ut=k.shadow,St=i.get(k);St.shadowIntensity=ut.intensity,St.shadowBias=ut.bias,St.shadowNormalBias=ut.normalBias,St.shadowRadius=ut.radius,St.shadowMapSize=ut.mapSize,St.shadowCameraNear=ut.camera.near,St.shadowCameraFar=ut.camera.far,r.pointShadow[M]=St,r.pointShadowMap[M]=ct,r.pointShadowMatrix[M]=k.shadow.matrix,O++}r.point[M]=et,M++}else if(k.isHemisphereLight){const et=e.get(k);et.skyColor.copy(k.color).multiplyScalar(F),et.groundColor.copy(k.groundColor).multiplyScalar(F),r.hemi[L]=et,L++}}z>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Yt.LTC_FLOAT_1,r.rectAreaLTC2=Yt.LTC_FLOAT_2):(r.rectAreaLTC1=Yt.LTC_HALF_1,r.rectAreaLTC2=Yt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=S;const Y=r.hash;(Y.sunLength!==E||Y.directionalLength!==x||Y.pointLength!==M||Y.spotLength!==N||Y.rectAreaLength!==z||Y.hemiLength!==L||Y.numSunShadows!==b||Y.numDirectionalShadows!==P||Y.numPointShadows!==O||Y.numSpotShadows!==y||Y.numSpotMaps!==C||Y.numLightProbes!==X)&&(r.sun.length=E,r.directional.length=x,r.spot.length=N,r.rectArea.length=z,r.point.length=M,r.hemi.length=L,r.sunShadow.length=b,r.sunShadowMap.length=b,r.sunShadowMatrix.length=w,r.sunShadowCascade.length=w,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.directionalShadowMatrix.length=P,r.pointShadow.length=O,r.pointShadowMap.length=O,r.pointShadowMatrix.length=O,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+C-tt,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=tt,r.numLightProbes=X,Y.sunLength=E,Y.directionalLength=x,Y.pointLength=M,Y.spotLength=N,Y.rectAreaLength=z,Y.hemiLength=L,Y.numSunShadows=b,Y.numDirectionalShadows=P,Y.numPointShadows=O,Y.numSpotShadows=y,Y.numSpotMaps=C,Y.numLightProbes=X,r.version=D3++)}function m(p,v){let _=0,S=0,E=0,b=0,w=0,x=0;const M=v.matrixWorldInverse;for(let N=0,z=p.length;N<z;N++){const L=p[N];if(L.isSunLight){const P=r.sun[_];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(M),_++}else if(L.isDirectionalLight){const P=r.directional[S];P.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(u),P.direction.transformDirection(M),S++}else if(L.isSpotLight){const P=r.spot[b];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(M),P.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(u),P.direction.transformDirection(M),b++}else if(L.isRectAreaLight){const P=r.rectArea[w];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(M),h.identity(),f.copy(L.matrixWorld),f.premultiply(M),h.extractRotation(f),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),P.halfWidth.applyMatrix4(h),P.halfHeight.applyMatrix4(h),w++}else if(L.isPointLight){const P=r.point[E];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(M),E++}else if(L.isHemisphereLight){const P=r.hemi[x];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(M),x++}}}return{setup:d,setupView:m,state:r}}function bS(o){const e=new U3(o),i=[],r=[],u=[];function f(_){v.camera=_,i.length=0,r.length=0,u.length=0}function h(_){_.isLightProbeGrid?u.push(_):i.push(_)}function d(_){r.push(_)}function m(){e.setup(i),u.sort((_,S)=>_.priority-S.priority||_.id-S.id)}function p(_){e.setupView(i,_)}const v={lightsArray:i,shadowsArray:r,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:v,setupLights:m,setupLightsView:p,pushLight:h,pushShadow:d}}function L3(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new bS(o),e.set(u,[d])):f>=h.length?(d=new bS(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const O3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P3=`uniform sampler2D shadow_pass;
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
}`,I3=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],z3=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],AS=new Je,Tl=new ot,Jd=new ot;function B3(o,e,i){let r=new Gl;const u=new Ce,f=new Ce,h=new un,d=new KT,m=new QT,p={},v=i.maxTextureSize,_={[Jr]:Qn,[Qn]:Jr,[Da]:Da},S=new $r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:O3,fragmentShader:P3}),E=S.clone();E.defines.HORIZONTAL_PASS=1;const b=new ns;b.setAttribute("position",new Mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Nn(b,S),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let M=this.type;this.render=function(O,y,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||O.length===0)return;this.type===TE&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dl);const tt=o.getRenderTarget(),X=o.getActiveCubeFace(),Y=o.getActiveMipmapLevel(),at=o.state;at.setBlending(po),at.buffers.depth.getReversed()===!0?at.buffers.color.setClear(0,0,0,0):at.buffers.color.setClear(1,1,1,1),at.buffers.depth.setTest(!0),at.setScissorTest(!1);const ft=M!==this.type;ft&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=O.length;k<W;k++){const F=O[k],H=F.shadow;if(H===void 0){fe("WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;u.copy(H.mapSize);const ct=H.getFrameExtents();u.multiply(ct),f.copy(H.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/ct.x),u.x=f.x*ct.x,H.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/ct.y),u.y=f.y*ct.y,H.mapSize.y=f.y));const et=o.state.buffers.depth.getReversed();if(H.camera._reversedDepth=et,H.map===null||ft===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Cl){if(F.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new oa(u.x,u.y,{format:jr,type:ua,minFilter:ii,magFilter:ii,generateMipmaps:!1}),H.map.texture.name=F.name+".shadowMap",H.map.depthTexture=new So(u.x,u.y,Xi),H.map.depthTexture.name=F.name+".shadowMapDepth",H.map.depthTexture.format=yr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Hn,H.map.depthTexture.magFilter=Hn}else F.isPointLight?(H.map=new lm(u.x),H.map.depthTexture=new dx(u.x,la)):(H.map=new oa(u.x,u.y),H.map.depthTexture=new So(u.x,u.y,la)),H.map.depthTexture.name=F.name+".shadowMap",H.map.depthTexture.format=yr,this.type===Dl?(H.map.depthTexture.compareFunction=et?JS:QS,H.map.depthTexture.minFilter=ii,H.map.depthTexture.magFilter=ii):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Hn,H.map.depthTexture.magFilter=Hn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==u.x||H.map.height!==u.y)&&H.map.setSize(u.x,u.y);const ut=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();F.isPointLight!==!0&&H.updateMatrices(F,C);const St=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:C.layers;for(let Wt=0;Wt<ut;Wt++){const ae=H.getCamera(Wt);if(F.isPointLight){const D=H.camera,j=H.matrix,vt=F.distance||D.far;vt!==D.far&&(D.far=vt,D.updateProjectionMatrix()),Tl.setFromMatrixPosition(F.matrixWorld),D.position.copy(Tl),Jd.copy(D.position),Jd.add(I3[Wt]),D.up.copy(z3[Wt]),D.lookAt(Jd),D.updateMatrixWorld(),j.makeTranslation(-Tl.x,-Tl.y,-Tl.z),AS.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),H._frustum.setFromProjectionMatrix(AS,D.coordinateSystem,D.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)o.setRenderTarget(H.map,Wt),o.clear();else{Wt===0&&(o.setRenderTarget(H.map),o.clear());const D=H.getViewport(Wt);h.set(f.x*D.x,f.y*D.y,f.x*D.z,f.y*D.w),at.viewport(h)}r=H.getFrustum(Wt),L(y,C,ae,F,St,this.type)}H.isPointLightShadow!==!0&&this.type===Cl&&N(H,C),H.needsUpdate=!1}M=this.type,x.needsUpdate=!1,o.setRenderTarget(tt,X,Y)};function N(O,y){const C=e.update(w);S.defines.VSM_SAMPLES!==O.blurSamples&&(S.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,S.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null?O.mapPass=new oa(u.x,u.y,{format:jr,type:ua}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),S.uniforms.shadow_pass.value=O.map.depthTexture,S.uniforms.resolution.value.set(O.map.width,O.map.height),S.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(y,null,C,S,w,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value.set(O.map.width,O.map.height),E.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(y,null,C,E,w,null)}function z(O,y,C,tt){let X=null;const Y=C.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(Y!==void 0)X=Y;else if(X=C.isPointLight===!0?m:d,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const at=X.uuid,ft=y.uuid;let k=p[at];k===void 0&&(k={},p[at]=k);let W=k[ft];W===void 0&&(W=X.clone(),k[ft]=W,y.addEventListener("dispose",P)),X=W}if(X.visible=y.visible,X.wireframe=y.wireframe,tt===Cl?X.side=y.shadowSide!==null?y.shadowSide:y.side:X.side=y.shadowSide!==null?y.shadowSide:_[y.side],X.alphaMap=y.alphaMap,X.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,X.map=y.map,X.clipShadows=y.clipShadows,X.clippingPlanes=y.clippingPlanes,X.clipIntersection=y.clipIntersection,X.displacementMap=y.displacementMap,X.displacementScale=y.displacementScale,X.displacementBias=y.displacementBias,X.wireframeLinewidth=y.wireframeLinewidth,X.linewidth=y.linewidth,C.isPointLight===!0&&X.isMeshDistanceMaterial===!0){const at=o.properties.get(X);at.light=C}return X}function L(O,y,C,tt,X,Y){if(O.visible===!1)return;if(O.layers.test(X)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&Y===Cl)&&(!O.frustumCulled||O.intersectsFrustum(r))){O.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,O.matrixWorld);const k=e.update(O),W=O.material;if(Array.isArray(W)){const F=k.groups;for(let H=0,ct=F.length;H<ct;H++){const et=F[H],ut=W[et.materialIndex];if(ut&&ut.visible){const St=z(O,ut,tt,Y);O.onBeforeShadow(o,O,y,C,k,St,et),o.renderBufferDirect(C,null,k,St,O,et),O.onAfterShadow(o,O,y,C,k,St,et)}}}else if(W.visible){const F=z(O,W,tt,Y);O.onBeforeShadow(o,O,y,C,k,F,null),o.renderBufferDirect(C,null,k,F,O,null),O.onAfterShadow(o,O,y,C,k,F,null)}}const ft=O.children;for(let k=0,W=ft.length;k<W;k++)L(ft[k],y,C,tt,X,Y)}function P(O){O.target.removeEventListener("dispose",P);for(const C in p){const tt=p[C],X=O.target.uuid;X in tt&&(tt[X].dispose(),delete tt[X])}}}function F3(o,e){function i(){let B=!1;const _t=new un;let pt=null;const Bt=new un(0,0,0,0);return{setMask:function(Lt){pt!==Lt&&!B&&(o.colorMask(Lt,Lt,Lt,Lt),pt=Lt)},setLocked:function(Lt){B=Lt},setClear:function(Lt,Ft,ee,se,Ct){Ct===!0&&(Lt*=se,Ft*=se,ee*=se),_t.set(Lt,Ft,ee,se),Bt.equals(_t)===!1&&(o.clearColor(Lt,Ft,ee,se),Bt.copy(_t))},reset:function(){B=!1,pt=null,Bt.set(-1,0,0,0)}}}function r(){let B=!1,_t=!1,pt=null,Bt=null,Lt=null;return{setReversed:function(Ft){if(_t!==Ft){const ee=e.get("EXT_clip_control");Ft?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),_t=Ft;const se=Lt;Lt=null,this.setClear(se)}},getReversed:function(){return _t},setTest:function(Ft){Ft?Tt(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(Ft){pt!==Ft&&!B&&(o.depthMask(Ft),pt=Ft)},setFunc:function(Ft){if(_t&&(Ft=aT[Ft]),Bt!==Ft){switch(Ft){case jd:o.depthFunc(o.NEVER);break;case $d:o.depthFunc(o.ALWAYS);break;case tp:o.depthFunc(o.LESS);break;case Il:o.depthFunc(o.LEQUAL);break;case ep:o.depthFunc(o.EQUAL);break;case np:o.depthFunc(o.GEQUAL);break;case ip:o.depthFunc(o.GREATER);break;case ap:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Bt=Ft}},setLocked:function(Ft){B=Ft},setClear:function(Ft){Lt!==Ft&&(Lt=Ft,_t&&(Ft=1-Ft),o.clearDepth(Ft))},reset:function(){B=!1,pt=null,Bt=null,Lt=null,_t=!1}}}function u(){let B=!1,_t=null,pt=null,Bt=null,Lt=null,Ft=null,ee=null,se=null,Ct=null;return{setTest:function(Qt){B||(Qt?Tt(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(Qt){_t!==Qt&&!B&&(o.stencilMask(Qt),_t=Qt)},setFunc:function(Qt,me,qt){(pt!==Qt||Bt!==me||Lt!==qt)&&(o.stencilFunc(Qt,me,qt),pt=Qt,Bt=me,Lt=qt)},setOp:function(Qt,me,qt){(Ft!==Qt||ee!==me||se!==qt)&&(o.stencilOp(Qt,me,qt),Ft=Qt,ee=me,se=qt)},setLocked:function(Qt){B=Qt},setClear:function(Qt){Ct!==Qt&&(o.clearStencil(Qt),Ct=Qt)},reset:function(){B=!1,_t=null,pt=null,Bt=null,Lt=null,Ft=null,ee=null,se=null,Ct=null}}}const f=new i,h=new r,d=new u;let m={};const p=new WeakMap;let v={},_={},S={},E=new WeakMap,b=[],w=null,x=!1,M=null,N=null,z=null,L=null,P=null,O=null,y=null,C=new ye(0,0,0),tt=0,X=!1,Y=null,at=null,ft=null,k=null,W=null;const F=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ct=0;const et=o.getParameter(o.VERSION);et.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(et)[1]),H=ct>=1):et.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),H=ct>=2);let ut=null,St={};const Wt=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),D=new un().fromArray(Wt),j=new un().fromArray(ae);function vt(B,_t,pt,Bt){const Lt=new Uint8Array(4),Ft=o.createTexture();o.bindTexture(B,Ft),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ee=0;ee<pt;ee++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(_t,0,o.RGBA,1,1,Bt,0,o.RGBA,o.UNSIGNED_BYTE,Lt):o.texImage2D(_t+ee,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Lt);return Ft}const Et={};Et[o.TEXTURE_2D]=vt(o.TEXTURE_2D,o.TEXTURE_2D,1),Et[o.TEXTURE_CUBE_MAP]=vt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[o.TEXTURE_2D_ARRAY]=vt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Et[o.TEXTURE_3D]=vt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Tt(o.DEPTH_TEST),h.setFunc(Il),he(!1),ie(bv),Tt(o.CULL_FACE),Zt(po);function Tt(B){v[B]!==!0&&(o.enable(B),v[B]=!0)}function Ht(B){v[B]!==!1&&(o.disable(B),v[B]=!1)}function ne(B,_t){return S[B]!==_t?(o.bindFramebuffer(B,_t),S[B]=_t,B===o.DRAW_FRAMEBUFFER&&(S[o.FRAMEBUFFER]=_t),B===o.FRAMEBUFFER&&(S[o.DRAW_FRAMEBUFFER]=_t),!0):!1}function yt(B,_t){let pt=b,Bt=!1;if(B){pt=E.get(_t),pt===void 0&&(pt=[],E.set(_t,pt));const Lt=B.textures;if(pt.length!==Lt.length||pt[0]!==o.COLOR_ATTACHMENT0){for(let Ft=0,ee=Lt.length;Ft<ee;Ft++)pt[Ft]=o.COLOR_ATTACHMENT0+Ft;pt.length=Lt.length,Bt=!0}}else pt[0]!==o.BACK&&(pt[0]=o.BACK,Bt=!0);Bt&&o.drawBuffers(pt)}function Gt(B){return w!==B?(o.useProgram(B),w=B,!0):!1}const xe={[fo]:o.FUNC_ADD,[AE]:o.FUNC_SUBTRACT,[RE]:o.FUNC_REVERSE_SUBTRACT};xe[CE]=o.MIN,xe[wE]=o.MAX;const Rt={[DE]:o.ZERO,[NE]:o.ONE,[UE]:o.SRC_COLOR,[PS]:o.SRC_ALPHA,[BE]:o.SRC_ALPHA_SATURATE,[IE]:o.DST_COLOR,[OE]:o.DST_ALPHA,[LE]:o.ONE_MINUS_SRC_COLOR,[IS]:o.ONE_MINUS_SRC_ALPHA,[zE]:o.ONE_MINUS_DST_COLOR,[PE]:o.ONE_MINUS_DST_ALPHA,[FE]:o.CONSTANT_COLOR,[HE]:o.ONE_MINUS_CONSTANT_COLOR,[GE]:o.CONSTANT_ALPHA,[VE]:o.ONE_MINUS_CONSTANT_ALPHA};function Zt(B,_t,pt,Bt,Lt,Ft,ee,se,Ct,Qt){if(B===po){x===!0&&(Ht(o.BLEND),x=!1);return}if(x===!1&&(Tt(o.BLEND),x=!0),B!==bE){if(B!==M||Qt!==X){if((N!==fo||P!==fo)&&(o.blendEquation(o.FUNC_ADD),N=fo,P=fo),Qt)switch(B){case Nl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Av:o.blendFunc(o.ONE,o.ONE);break;case Rv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Cv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Ie("WebGLState: Invalid blending: ",B);break}else switch(B){case Nl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Av:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Rv:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cv:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",B);break}z=null,L=null,O=null,y=null,C.set(0,0,0),tt=0,M=B,X=Qt}return}Lt=Lt||_t,Ft=Ft||pt,ee=ee||Bt,(_t!==N||Lt!==P)&&(o.blendEquationSeparate(xe[_t],xe[Lt]),N=_t,P=Lt),(pt!==z||Bt!==L||Ft!==O||ee!==y)&&(o.blendFuncSeparate(Rt[pt],Rt[Bt],Rt[Ft],Rt[ee]),z=pt,L=Bt,O=Ft,y=ee),(se.equals(C)===!1||Ct!==tt)&&(o.blendColor(se.r,se.g,se.b,Ct),C.copy(se),tt=Ct),M=B,X=!1}function oe(B,_t){B.side===Da?Ht(o.CULL_FACE):Tt(o.CULL_FACE);let pt=B.side===Qn;_t&&(pt=!pt),he(pt),B.blending===Nl&&B.transparent===!1?Zt(po):Zt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),h.setFunc(B.depthFunc),h.setTest(B.depthTest),h.setMask(B.depthWrite),f.setMask(B.colorWrite);const Bt=B.stencilWrite;d.setTest(Bt),Bt&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ye(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Tt(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function he(B){Y!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),Y=B)}function ie(B){B!==yE?(Tt(o.CULL_FACE),B!==at&&(B===bv?o.cullFace(o.BACK):B===EE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),at=B}function je(B){B!==ft&&(H&&o.lineWidth(B),ft=B)}function Ye(B,_t,pt){B?(Tt(o.POLYGON_OFFSET_FILL),(k!==_t||W!==pt)&&(k=_t,W=pt,h.getReversed()&&(_t=-_t,pt=-pt),o.polygonOffset(_t,pt))):Ht(o.POLYGON_OFFSET_FILL)}function nn(B){B?Tt(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function Sn(B){B===void 0&&(B=o.TEXTURE0+F-1),ut!==B&&(o.activeTexture(B),ut=B)}function xn(B,_t,pt){pt===void 0&&(ut===null?pt=o.TEXTURE0+F-1:pt=ut);let Bt=St[pt];Bt===void 0&&(Bt={type:void 0,texture:void 0},St[pt]=Bt),(Bt.type!==B||Bt.texture!==_t)&&(ut!==pt&&(o.activeTexture(pt),ut=pt),o.bindTexture(B,_t||Et[B]),Bt.type=B,Bt.texture=_t)}function q(){const B=St[ut];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function bn(){try{o.compressedTexImage2D(...arguments)}catch(B){Ie("WebGLState:",B)}}function Pe(){try{o.compressedTexImage3D(...arguments)}catch(B){Ie("WebGLState:",B)}}function ze(){try{o.texSubImage2D(...arguments)}catch(B){Ie("WebGLState:",B)}}function J(){try{o.texSubImage3D(...arguments)}catch(B){Ie("WebGLState:",B)}}function Ut(){try{o.compressedTexSubImage2D(...arguments)}catch(B){Ie("WebGLState:",B)}}function Dt(){try{o.compressedTexSubImage3D(...arguments)}catch(B){Ie("WebGLState:",B)}}function At(){try{o.texStorage2D(...arguments)}catch(B){Ie("WebGLState:",B)}}function U(){try{o.texStorage3D(...arguments)}catch(B){Ie("WebGLState:",B)}}function T(){try{o.texImage2D(...arguments)}catch(B){Ie("WebGLState:",B)}}function $(){try{o.texImage3D(...arguments)}catch(B){Ie("WebGLState:",B)}}function bt(B){return _[B]!==void 0?_[B]:o.getParameter(B)}function gt(B,_t){_[B]!==_t&&(o.pixelStorei(B,_t),_[B]=_t)}function Nt(B){D.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),D.copy(B))}function Pt(B){j.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),j.copy(B))}function dt(B,_t){let pt=p.get(_t);pt===void 0&&(pt=new WeakMap,p.set(_t,pt));let Bt=pt.get(B);Bt===void 0&&(Bt=o.getUniformBlockIndex(_t,B.name),o.uniformBlockBinding(_t,Bt,Bt),pt.set(B,Bt))}function mt(B,_t,pt){const Lt=p.get(_t).get(B);m[Lt]!==pt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Lt,pt),m[Lt]=pt)}function Ot(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},_={},ut=null,St={},S={},m={},E=new WeakMap,b=[],w=null,x=!1,M=null,N=null,z=null,L=null,P=null,O=null,y=null,C=new ye(0,0,0),tt=0,X=!1,Y=null,at=null,ft=null,k=null,W=null,D.set(0,0,o.canvas.width,o.canvas.height),j.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:Tt,disable:Ht,bindFramebuffer:ne,drawBuffers:yt,useProgram:Gt,setBlending:Zt,setMaterial:oe,setFlipSided:he,setCullFace:ie,setLineWidth:je,setPolygonOffset:Ye,setScissorTest:nn,activeTexture:Sn,bindTexture:xn,unbindTexture:q,compressedTexImage2D:bn,compressedTexImage3D:Pe,texImage2D:T,texImage3D:$,pixelStorei:gt,getParameter:bt,updateUBOMapping:dt,uniformBlockBinding:mt,texStorage2D:At,texStorage3D:U,texSubImage2D:ze,texSubImage3D:J,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Dt,scissor:Nt,viewport:Pt,reset:Ot}}function H3(o,e,i,r,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ce,v=new WeakMap,_=new Set;let S;const E=new WeakMap,b=new Set,w=new FinalizationRegistry(U=>b.delete(U));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(U,T){return x?new OffscreenCanvas(U,T):qc("canvas")}function N(U,T,$){let bt=1;const gt=At(U);if((gt.width>$||gt.height>$)&&(bt=$/Math.max(gt.width,gt.height)),bt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Nt=Math.floor(bt*gt.width),Pt=Math.floor(bt*gt.height);S===void 0&&(S=M(Nt,Pt));const dt=T?M(Nt,Pt):S;return dt.width=Nt,dt.height=Pt,dt.getContext("2d").drawImage(U,0,0,Nt,Pt),fe("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Nt+"x"+Pt+")."),dt}else return"data"in U&&fe("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),U;return U}function z(U){return U.generateMipmaps}function L(U){o.generateMipmap(U)}function P(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(U,T,$,bt,gt,Nt=!1){if(U!==null){if(o[U]!==void 0)return o[U];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Pt;bt&&(Pt=e.get("EXT_texture_norm16"),Pt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=T;if(T===o.RED&&($===o.FLOAT&&(dt=o.R32F),$===o.HALF_FLOAT&&(dt=o.R16F),$===o.UNSIGNED_BYTE&&(dt=o.R8),$===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.R16_EXT),$===o.SHORT&&Pt&&(dt=Pt.R16_SNORM_EXT)),T===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(dt=o.R8UI),$===o.UNSIGNED_SHORT&&(dt=o.R16UI),$===o.UNSIGNED_INT&&(dt=o.R32UI),$===o.BYTE&&(dt=o.R8I),$===o.SHORT&&(dt=o.R16I),$===o.INT&&(dt=o.R32I)),T===o.RG&&($===o.FLOAT&&(dt=o.RG32F),$===o.HALF_FLOAT&&(dt=o.RG16F),$===o.UNSIGNED_BYTE&&(dt=o.RG8),$===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.RG16_EXT),$===o.SHORT&&Pt&&(dt=Pt.RG16_SNORM_EXT)),T===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(dt=o.RG8UI),$===o.UNSIGNED_SHORT&&(dt=o.RG16UI),$===o.UNSIGNED_INT&&(dt=o.RG32UI),$===o.BYTE&&(dt=o.RG8I),$===o.SHORT&&(dt=o.RG16I),$===o.INT&&(dt=o.RG32I)),T===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),$===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),$===o.UNSIGNED_INT&&(dt=o.RGB32UI),$===o.BYTE&&(dt=o.RGB8I),$===o.SHORT&&(dt=o.RGB16I),$===o.INT&&(dt=o.RGB32I)),T===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),$===o.UNSIGNED_INT&&(dt=o.RGBA32UI),$===o.BYTE&&(dt=o.RGBA8I),$===o.SHORT&&(dt=o.RGBA16I),$===o.INT&&(dt=o.RGBA32I)),T===o.RGB&&($===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.RGB16_EXT),$===o.SHORT&&Pt&&(dt=Pt.RGB16_SNORM_EXT),$===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),$===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),T===o.RGBA){const mt=Nt?Wc:Ue.getTransfer(gt);$===o.FLOAT&&(dt=o.RGBA32F),$===o.HALF_FLOAT&&(dt=o.RGBA16F),$===o.UNSIGNED_BYTE&&(dt=mt===qe?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.RGBA16_EXT),$===o.SHORT&&Pt&&(dt=Pt.RGBA16_SNORM_EXT),$===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function y(U,T){let $;return U?T===null||T===la||T===vo?$=o.DEPTH24_STENCIL8:T===Xi?$=o.DEPTH32F_STENCIL8:T===Bl&&($=o.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===la||T===vo?$=o.DEPTH_COMPONENT24:T===Xi?$=o.DEPTH_COMPONENT32F:T===Bl&&($=o.DEPTH_COMPONENT16),$}function C(U,T){return z(U)===!0||U.isFramebufferTexture&&U.minFilter!==Hn&&U.minFilter!==ii?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function tt(U){const T=new WeakRef(U);r.get(U).__ref=T,b.add(T),w.register(U,T,T)}function X(U){const T=r.get(U).__ref;T!==void 0&&(b.delete(T),w.unregister(T))}function Y(U){ft(U.target)}function at(U){k(U.target)}function ft(U){U.removeEventListener("dispose",Y),X(U),F(U),U.isVideoTexture&&v.delete(U),U.isHTMLTexture&&_.delete(U)}function k(U){U.removeEventListener("dispose",at),X(U),ct(U)}function W(){for(const U of b){const T=U.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):ft(T))}b.clear(),_.clear()}function F(U){const T=r.get(U);if(T.__webglInit===void 0)return;const $=U.source,bt=E.get($);if(bt){const gt=bt[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&H(U),Object.keys(bt).length===0&&E.delete($)}r.remove(U)}function H(U){const T=r.get(U);o.deleteTexture(T.__webglTexture);const $=U.source,bt=E.get($);delete bt[T.__cacheKey],h.memory.textures--}function ct(U){const T=r.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();const $=U.depthTexture;if($&&$.renderTarget===U&&ft($),U.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Nt=0;Nt<T.__webglFramebuffer[gt].length;Nt++)o.deleteFramebuffer(T.__webglFramebuffer[gt][Nt]);else o.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)o.deleteFramebuffer(T.__webglFramebuffer[gt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const bt=U.textures;for(let gt=0,Nt=bt.length;gt<Nt;gt++){const Pt=r.get(bt[gt]);Pt.__webglTexture&&(o.deleteTexture(Pt.__webglTexture),h.memory.textures--),r.remove(bt[gt])}r.remove(U)}let et=0;function ut(){et=0}function St(){return et}function Wt(U){et=U}function ae(){const U=et;return U>=u.maxTextures&&fe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+u.maxTextures),et+=1,U}function D(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function j(U,T){const $=r.get(U);if(U.isVideoTexture&&Ut(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){const bt=U.image;if(bt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{oe($,U,T);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+T)}function vt(U,T){const $=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){oe($,U,T);return}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+T)}function Et(U,T){const $=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){oe($,U,T);return}i.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+T)}function Tt(U,T){const $=r.get(U);if(U.version>0&&$.__version!==U.version){he($,U,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+T)}const Ht={[rp]:o.REPEAT,[Na]:o.CLAMP_TO_EDGE,[sp]:o.MIRRORED_REPEAT},ne={[Hn]:o.NEAREST,[WE]:o.NEAREST_MIPMAP_NEAREST,[hc]:o.NEAREST_MIPMAP_LINEAR,[ii]:o.LINEAR,[Rd]:o.LINEAR_MIPMAP_NEAREST,[Sr]:o.LINEAR_MIPMAP_LINEAR},yt={[KE]:o.NEVER,[jS]:o.ALWAYS,[QE]:o.LESS,[QS]:o.LEQUAL,[JE]:o.EQUAL,[JS]:o.GEQUAL,[jE]:o.GREATER,[$E]:o.NOTEQUAL};function Gt(U,T){if(T.type===Xi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ii||T.magFilter===Rd||T.magFilter===hc||T.magFilter===Sr||T.minFilter===ii||T.minFilter===Rd||T.minFilter===hc||T.minFilter===Sr)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,Ht[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,Ht[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,Ht[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,ne[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,ne[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Hn||T.minFilter!==hc&&T.minFilter!==Sr||T.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function xe(U,T){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",Y),tt(T));const bt=T.source;let gt=E.get(bt);gt===void 0&&(gt={},E.set(bt,gt));const Nt=D(T);if(Nt!==U.__cacheKey){gt[Nt]===void 0&&(gt[Nt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,$=!0),gt[Nt].usedTimes++;const Pt=gt[U.__cacheKey];Pt!==void 0&&(gt[U.__cacheKey].usedTimes--,Pt.usedTimes===0&&H(T)),U.__cacheKey=Nt,U.__webglTexture=gt[Nt].texture}return $}function Rt(U,T,$){return Math.floor(Math.floor(U/$)/T)}function Zt(U,T,$,bt){const Nt=U.updateRanges;if(Nt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,$,bt,T.data);else{Nt.sort((B,_t)=>B.start-_t.start);let Pt=0;for(let B=1;B<Nt.length;B++){const _t=Nt[Pt],pt=Nt[B],Bt=_t.start+_t.count,Lt=Rt(pt.start,T.width,4),Ft=Rt(_t.start,T.width,4);pt.start<=Bt+1&&Lt===Ft&&Rt(pt.start+pt.count-1,T.width,4)===Lt?_t.count=Math.max(_t.count,pt.start+pt.count-_t.start):(++Pt,Nt[Pt]=pt)}Nt.length=Pt+1;const dt=i.getParameter(o.UNPACK_ROW_LENGTH),mt=i.getParameter(o.UNPACK_SKIP_PIXELS),Ot=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let B=0,_t=Nt.length;B<_t;B++){const pt=Nt[B],Bt=Math.floor(pt.start/4),Lt=Math.ceil(pt.count/4),Ft=Bt%T.width,ee=Math.floor(Bt/T.width),se=Lt,Ct=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(o.UNPACK_SKIP_ROWS,ee),i.texSubImage2D(o.TEXTURE_2D,0,Ft,ee,se,Ct,$,bt,T.data)}U.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,dt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,mt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ot)}}function oe(U,T,$){let bt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(bt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(bt=o.TEXTURE_3D);const gt=xe(U,T),Nt=T.source;i.bindTexture(bt,U.__webglTexture,o.TEXTURE0+$);const Pt=r.get(Nt);if(Nt.version!==Pt.__version||gt===!0){if(i.activeTexture(o.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Ct=Ue.getPrimaries(Ue.workingColorSpace),Qt=T.colorSpace===vr?null:Ue.getPrimaries(T.colorSpace),me=T.colorSpace===vr||Ct===Qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let mt=N(T.image,!1,u.maxTextureSize);mt=Dt(T,mt);const Ot=f.convert(T.format,T.colorSpace),B=f.convert(T.type);let _t=O(T.internalFormat,Ot,B,T.normalized,T.colorSpace,T.isVideoTexture);Gt(bt,T);let pt;const Bt=T.mipmaps,Lt=T.isVideoTexture!==!0,Ft=Pt.__version===void 0||gt===!0,ee=Nt.dataReady,se=C(T,mt);if(T.isDepthTexture)_t=y(T.format===xr,T.type),Ft&&(Lt?i.texStorage2D(o.TEXTURE_2D,1,_t,mt.width,mt.height):i.texImage2D(o.TEXTURE_2D,0,_t,mt.width,mt.height,0,Ot,B,null));else if(T.isDataTexture)if(Bt.length>0){Lt&&Ft&&i.texStorage2D(o.TEXTURE_2D,se,_t,Bt[0].width,Bt[0].height);for(let Ct=0,Qt=Bt.length;Ct<Qt;Ct++)pt=Bt[Ct],Lt?ee&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,pt.width,pt.height,Ot,B,pt.data):i.texImage2D(o.TEXTURE_2D,Ct,_t,pt.width,pt.height,0,Ot,B,pt.data);T.generateMipmaps=!1}else Lt?(Ft&&i.texStorage2D(o.TEXTURE_2D,se,_t,mt.width,mt.height),ee&&Zt(T,mt,Ot,B)):i.texImage2D(o.TEXTURE_2D,0,_t,mt.width,mt.height,0,Ot,B,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Lt&&Ft&&i.texStorage3D(o.TEXTURE_2D_ARRAY,se,_t,Bt[0].width,Bt[0].height,mt.depth);for(let Ct=0,Qt=Bt.length;Ct<Qt;Ct++)if(pt=Bt[Ct],T.format!==sa)if(Ot!==null)if(Lt){if(ee)if(T.layerUpdates.size>0){const me=rS(pt.width,pt.height,T.format,T.type);for(const qt of T.layerUpdates){const Be=pt.data.subarray(qt*me/pt.data.BYTES_PER_ELEMENT,(qt+1)*me/pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,qt,pt.width,pt.height,1,Ot,Be)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,pt.width,pt.height,mt.depth,Ot,pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ct,_t,pt.width,pt.height,mt.depth,0,pt.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?ee&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,pt.width,pt.height,mt.depth,Ot,B,pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ct,_t,pt.width,pt.height,mt.depth,0,Ot,B,pt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Lt&&Ft&&i.texStorage2D(o.TEXTURE_2D,se,_t,Bt[0].width,Bt[0].height);for(let Ct=0,Qt=Bt.length;Ct<Qt;Ct++)pt=Bt[Ct],T.format!==sa?Ot!==null?Lt?ee&&i.compressedTexSubImage2D(o.TEXTURE_2D,Ct,0,0,pt.width,pt.height,Ot,pt.data):i.compressedTexImage2D(o.TEXTURE_2D,Ct,_t,pt.width,pt.height,0,pt.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?ee&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,pt.width,pt.height,Ot,B,pt.data):i.texImage2D(o.TEXTURE_2D,Ct,_t,pt.width,pt.height,0,Ot,B,pt.data)}else if(T.isDataArrayTexture)if(Lt){if(Ft&&i.texStorage3D(o.TEXTURE_2D_ARRAY,se,_t,mt.width,mt.height,mt.depth),ee)if(T.layerUpdates.size>0){const Ct=rS(mt.width,mt.height,T.format,T.type);for(const Qt of T.layerUpdates){const me=mt.data.subarray(Qt*Ct/mt.data.BYTES_PER_ELEMENT,(Qt+1)*Ct/mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Qt,mt.width,mt.height,1,Ot,B,me)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Ot,B,mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,_t,mt.width,mt.height,mt.depth,0,Ot,B,mt.data);else if(T.isData3DTexture)Lt?(Ft&&i.texStorage3D(o.TEXTURE_3D,se,_t,mt.width,mt.height,mt.depth),ee&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Ot,B,mt.data)):i.texImage3D(o.TEXTURE_3D,0,_t,mt.width,mt.height,mt.depth,0,Ot,B,mt.data);else if(T.isFramebufferTexture){if(Ft)if(Lt)i.texStorage2D(o.TEXTURE_2D,se,_t,mt.width,mt.height);else{let Ct=mt.width,Qt=mt.height;for(let me=0;me<se;me++)i.texImage2D(o.TEXTURE_2D,me,_t,Ct,Qt,0,Ot,B,null),Ct>>=1,Qt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const Ct=o.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),mt.parentNode!==Ct){Ct.appendChild(mt),_.add(T),Ct.onpaint=Qt=>{const me=Qt.changedElements;for(const qt of _)me.includes(qt.image)&&(qt.needsUpdate=!0)},Ct.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,mt);else{const me=o.RGBA,qt=o.RGBA,Be=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,me,qt,Be,mt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Lt&&Ft){const Ct=At(Bt[0]);i.texStorage2D(o.TEXTURE_2D,se,_t,Ct.width,Ct.height)}for(let Ct=0,Qt=Bt.length;Ct<Qt;Ct++)pt=Bt[Ct],Lt?ee&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,Ot,B,pt):i.texImage2D(o.TEXTURE_2D,Ct,_t,Ot,B,pt);T.generateMipmaps=!1}else if(Lt){if(Ft){const Ct=At(mt);i.texStorage2D(o.TEXTURE_2D,se,_t,Ct.width,Ct.height)}ee&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ot,B,mt)}else i.texImage2D(o.TEXTURE_2D,0,_t,Ot,B,mt);z(T)&&T.mipmapsAutoUpdate===!0&&L(bt),Pt.__version=Nt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function he(U,T,$){if(T.image.length!==6)return;const bt=xe(U,T),gt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+$);const Nt=r.get(gt);if(gt.version!==Nt.__version||bt===!0){i.activeTexture(o.TEXTURE0+$);const Pt=Ue.getPrimaries(Ue.workingColorSpace),dt=T.colorSpace===vr?null:Ue.getPrimaries(T.colorSpace),mt=T.colorSpace===vr||Pt===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Ot=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,_t=[];for(let qt=0;qt<6;qt++)!Ot&&!B?_t[qt]=N(T.image[qt],!0,u.maxCubemapSize):_t[qt]=B?T.image[qt].image:T.image[qt],_t[qt]=Dt(T,_t[qt]);const pt=_t[0],Bt=f.convert(T.format,T.colorSpace),Lt=f.convert(T.type);let Ft=O(T.internalFormat,Bt,Lt,T.normalized,T.colorSpace);const ee=T.isVideoTexture!==!0,se=Nt.__version===void 0||bt===!0,Ct=gt.dataReady;let Qt=C(T,pt);Gt(o.TEXTURE_CUBE_MAP,T);let me;if(T.isDepthTexture){if(Ft=y(T.format===xr,T.type),se)if(ee)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ft,pt.width,pt.height);else for(let qt=0;qt<6;qt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ft,pt.width,pt.height,0,Bt,Lt,null)}else if(Ot){ee&&se&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Qt,Ft,pt.width,pt.height);for(let qt=0;qt<6;qt++){me=_t[qt].mipmaps;for(let Be=0;Be<me.length;Be++){const rn=me[Be];T.format!==sa?Bt!==null?ee?Ct&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be,0,0,rn.width,rn.height,Bt,rn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be,Ft,rn.width,rn.height,0,rn.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be,0,0,rn.width,rn.height,Bt,Lt,rn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be,Ft,rn.width,rn.height,0,Bt,Lt,rn.data)}}}else{if(me=T.mipmaps,ee&&se){me.length>0&&Qt++;const qt=At(_t[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Qt,Ft,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(B){ee?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,_t[qt].width,_t[qt].height,Bt,Lt,_t[qt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ft,_t[qt].width,_t[qt].height,0,Bt,Lt,_t[qt].data);for(let Be=0;Be<me.length;Be++){const ai=me[Be].image[qt].image;ee?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be+1,0,0,ai.width,ai.height,Bt,Lt,ai.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be+1,Ft,ai.width,ai.height,0,Bt,Lt,ai.data)}}else{ee?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,Bt,Lt,_t[qt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ft,Bt,Lt,_t[qt]);for(let Be=0;Be<me.length;Be++){const rn=me[Be];ee?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be+1,0,0,Bt,Lt,rn.image[qt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be+1,Ft,Bt,Lt,rn.image[qt])}}}z(T)&&T.mipmapsAutoUpdate===!0&&L(o.TEXTURE_CUBE_MAP),Nt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ie(U,T,$,bt,gt,Nt){const Pt=f.convert($.format,$.colorSpace),dt=f.convert($.type),mt=O($.internalFormat,Pt,dt,$.normalized,$.colorSpace),Ot=r.get(T),B=r.get($);if(B.__renderTarget=T,!Ot.__hasExternalTextures){const _t=Math.max(1,T.width>>Nt),pt=Math.max(1,T.height>>Nt);gt===o.TEXTURE_3D||gt===o.TEXTURE_2D_ARRAY?i.texImage3D(gt,Nt,mt,_t,pt,T.depth,0,Pt,dt,null):i.texImage2D(gt,Nt,mt,_t,pt,0,Pt,dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),J(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,bt,gt,B.__webglTexture,0,ze(T)):(gt===o.TEXTURE_2D||gt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,bt,gt,B.__webglTexture,Nt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function je(U,T,$){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const bt=T.depthTexture,gt=bt&&bt.isDepthTexture?bt.type:null,Nt=y(T.stencilBuffer,gt),Pt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;J(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ze(T),Nt,T.width,T.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,ze(T),Nt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Nt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Pt,o.RENDERBUFFER,U)}else{const bt=T.textures;for(let gt=0;gt<bt.length;gt++){const Nt=bt[gt],Pt=f.convert(Nt.format,Nt.colorSpace),dt=f.convert(Nt.type),mt=O(Nt.internalFormat,Pt,dt,Nt.normalized,Nt.colorSpace);J(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ze(T),mt,T.width,T.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,ze(T),mt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,mt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ye(U,T,$){const bt=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const gt=r.get(T.depthTexture);gt.__renderTarget=T;const Nt=bt?T.depthTexture.image[0]:T.depthTexture.image;(!gt.__webglTexture||Nt.width!==T.width||Nt.height!==T.height)&&(Nt.width=T.width,Nt.height=T.height,T.depthTexture.needsUpdate=!0),bt?Tt(T.depthTexture,0):j(T.depthTexture,0);const Pt=gt.__webglTexture,dt=ze(T),mt=bt?o.TEXTURE_CUBE_MAP_POSITIVE_X+$:o.TEXTURE_2D,Ot=T.depthTexture.format===xr?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===yr)J(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ot,mt,Pt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Ot,mt,Pt,0);else if(T.depthTexture.format===xr)J(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ot,mt,Pt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Ot,mt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(U){const T=r.get(U),$=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const bt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),bt){const gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,bt.removeEventListener("dispose",gt)};bt.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=bt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let bt=0;bt<6;bt++)Ye(T.__webglFramebuffer[bt],U,bt);else U.texture.mipmaps.length>0?Ye(T.__webglFramebuffer[0],U,0):Ye(T.__webglFramebuffer,U,0);else if($){T.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[bt]),T.__webglDepthbuffer[bt]===void 0)T.__webglDepthbuffer[bt]=o.createRenderbuffer(),je(T.__webglDepthbuffer[bt],U,!1);else{const gt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer[bt];o.bindRenderbuffer(o.RENDERBUFFER,Nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,Nt)}}else if(U.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),je(T.__webglDepthbuffer,U,!1);else{const gt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,Nt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Sn(U,T,$){const bt=r.get(U);T!==void 0&&ie(bt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&nn(U)}function xn(U){const T=U.texture,$=r.get(U),bt=r.get(T);U.addEventListener("dispose",at),tt(U);const gt=U.textures,Nt=U.isWebGLCubeRenderTarget===!0,Pt=gt.length>1;if(Pt||(bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture()),bt.__version=T.version,h.memory.textures++),Nt){$.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0){$.__webglFramebuffer[dt]=[];for(let mt=0;mt<T.mipmaps.length;mt++)$.__webglFramebuffer[dt][mt]=o.createFramebuffer()}else $.__webglFramebuffer[dt]=o.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)$.__webglFramebuffer[dt]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(Pt)for(let dt=0,mt=gt.length;dt<mt;dt++){const Ot=r.get(gt[dt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&J(U)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let dt=0;dt<gt.length;dt++){const mt=gt[dt];$.__webglColorRenderbuffer[dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[dt]);const Ot=f.convert(mt.format,mt.colorSpace),B=f.convert(mt.type),_t=O(mt.internalFormat,Ot,B,mt.normalized,mt.colorSpace,U.isXRRenderTarget===!0),pt=ze(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,pt,_t,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,$.__webglColorRenderbuffer[dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),je($.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Nt){i.bindTexture(o.TEXTURE_CUBE_MAP,bt.__webglTexture),Gt(o.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)ie($.__webglFramebuffer[dt][mt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt);else ie($.__webglFramebuffer[dt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);z(T)?L(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Pt){for(let dt=0,mt=gt.length;dt<mt;dt++){const Ot=gt[dt],B=r.get(Ot);let _t=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(_t=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(_t,B.__webglTexture),Gt(_t,Ot),ie($.__webglFramebuffer,U,Ot,o.COLOR_ATTACHMENT0+dt,_t,0),z(Ot)&&L(_t)}i.unbindTexture()}else{let dt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(dt,bt.__webglTexture),Gt(dt,T),T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)ie($.__webglFramebuffer[mt],U,T,o.COLOR_ATTACHMENT0,dt,mt);else ie($.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,dt,0);z(T)?L(dt):T.mipmaps.length>0&&o.texParameteri(dt,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}U.depthBuffer&&nn(U)}function q(U){const T=U.textures;for(let $=0,bt=T.length;$<bt;$++){const gt=T[$];if(z(gt)&&gt.mipmapsAutoUpdate===!0){const Nt=P(U),Pt=r.get(gt).__webglTexture;i.bindTexture(Nt,Pt),L(Nt),i.unbindTexture()}}}const bn=[];function Pe(U){if(U.samples>0){if(J(U)===!1){const T=U.textures,$=U.width,bt=U.height;let gt=o.COLOR_BUFFER_BIT;const Nt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=r.get(U),dt=T.length>1;if(dt)for(let Ot=0;Ot<T.length;Ot++)i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ot=0;Ot<T.length;Ot++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(gt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(gt|=o.STENCIL_BUFFER_BIT)),dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ot]);const B=r.get(T[Ot]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,B,0)}o.blitFramebuffer(0,0,$,bt,0,0,$,bt,gt,o.NEAREST),m===!0&&(bn.length=0,bn.push(o.COLOR_ATTACHMENT0+Ot),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&bn.push(Nt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,bn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),dt)for(let Ot=0;Ot<T.length;Ot++){i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ot]);const B=r.get(T[Ot]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,B,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&m){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ze(U){return Math.min(u.maxSamples,U.samples)}function J(U){const T=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(U){const T=h.render.frame;v.get(U)!==T&&(v.set(U,T),U.update())}function Dt(U,T){const $=U.colorSpace,bt=U.format,gt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==kc&&$!==vr&&(Ue.getTransfer($)===qe?(bt!==sa||gt!==gi)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",$)),T}function At(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=ae,this.resetTextureUnits=ut,this.getTextureUnits=St,this.setTextureUnits=Wt,this.setTexture2D=j,this.setTexture2DArray=vt,this.setTexture3D=Et,this.setTextureCube=Tt,this.rebindTextures=Sn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=J,this.dispose=W}function G3(o,e){function i(r,u=vr){let f;const h=Ue.getTransfer(u);if(r===gi)return o.UNSIGNED_BYTE;if(r===Qp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Jp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===qS)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===YS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===kS)return o.BYTE;if(r===WS)return o.SHORT;if(r===Bl)return o.UNSIGNED_SHORT;if(r===Kp)return o.INT;if(r===la)return o.UNSIGNED_INT;if(r===Xi)return o.FLOAT;if(r===ua)return o.HALF_FLOAT;if(r===ZS)return o.ALPHA;if(r===KS)return o.RGB;if(r===sa)return o.RGBA;if(r===yr)return o.DEPTH_COMPONENT;if(r===xr)return o.DEPTH_STENCIL;if(r===jp)return o.RED;if(r===$p)return o.RED_INTEGER;if(r===jr)return o.RG;if(r===tm)return o.RG_INTEGER;if(r===em)return o.RGBA_INTEGER;if(r===Ic||r===zc||r===Bc||r===Fc)if(h===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Ic)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===zc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Fc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Ic)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===zc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Bc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Fc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===op||r===lp||r===up||r===cp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===op)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===lp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===up)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===cp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fp||r===hp||r===dp||r===pp||r===mp||r===Gc||r===gp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===fp||r===hp)return h===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===dp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===pp)return f.COMPRESSED_R11_EAC;if(r===mp)return f.COMPRESSED_SIGNED_R11_EAC;if(r===Gc)return f.COMPRESSED_RG11_EAC;if(r===gp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===_p||r===vp||r===Sp||r===xp||r===Mp||r===yp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===_p)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===vp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Sp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ep)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Tp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ap)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Np||r===Up||r===Lp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Np)return h===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Up)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Op||r===Pp||r===Vc||r===Ip)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Op)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Pp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Vc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ip)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const V3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X3=`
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

}`;class k3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new px(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new $r({vertexShader:V3,fragmentShader:X3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Nn(new kl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W3 extends ts{constructor(e,i){super();const r=this;let u=null,f=1,h=null,d="local-floor",m=1,p=null,v=null,_=null,S=null,E=null,b=null;const w=typeof XRWebGLBinding<"u",x=new k3,M={},N=i.getContextAttributes();let z=null,L=null;const P=[],O=[],y=new Ce;let C=null,tt=null;const X=new Di;X.viewport=new un;const Y=new Di;Y.viewport=new un;const at=[X,Y],ft=new n1;let k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let j=P[D];return j===void 0&&(j=new Od,P[D]=j),j.getTargetRaySpace()},this.getControllerGrip=function(D){let j=P[D];return j===void 0&&(j=new Od,P[D]=j),j.getGripSpace()},this.getHand=function(D){let j=P[D];return j===void 0&&(j=new Od,P[D]=j),j.getHandSpace()};function F(D){const j=O.indexOf(D.inputSource);if(j===-1)return;const vt=P[j];vt!==void 0&&(vt.update(D.inputSource,D.frame,p||h),vt.dispatchEvent({type:D.type,data:D.inputSource}))}function H(){u.removeEventListener("select",F),u.removeEventListener("selectstart",F),u.removeEventListener("selectend",F),u.removeEventListener("squeeze",F),u.removeEventListener("squeezestart",F),u.removeEventListener("squeezeend",F),u.removeEventListener("end",H),u.removeEventListener("inputsourceschange",ct);for(let D=0;D<P.length;D++){const j=O[D];j!==null&&(O[D]=null,P[D].disconnect(j))}k=null,W=null,x.reset();for(const D in M)delete M[D];if(e.setRenderTarget(z),E=null,S=null,_=null,u=null,L=null,ae.stop(),r.isPresenting=!1,e.setPixelRatio(C),e.setSize(y.width,y.height,!1),tt!==null){const D=tt.camera;D.fov=tt.fov,D.zoom=tt.zoom,D.updateProjectionMatrix(),tt=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,r.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){d=D,r.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(D){p=D},this.getBaseLayer=function(){return S!==null?S:E},this.getBinding=function(){return _===null&&w&&(_=new XRWebGLBinding(u,i)),_},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(D){if(u=D,u!==null){if(z=e.getRenderTarget(),u.addEventListener("select",F),u.addEventListener("selectstart",F),u.addEventListener("selectend",F),u.addEventListener("squeeze",F),u.addEventListener("squeezestart",F),u.addEventListener("squeezeend",F),u.addEventListener("end",H),u.addEventListener("inputsourceschange",ct),N.xrCompatible!==!0&&await i.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(y),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Et=null,Tt=null;N.depth&&(Tt=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,vt=N.stencil?xr:yr,Et=N.stencil?vo:la);const Ht={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:f};_=this.getBinding(),S=_.createProjectionLayer(Ht),u.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),L=new oa(S.textureWidth,S.textureHeight,{format:sa,type:gi,depthTexture:new So(S.textureWidth,S.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const vt={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(u,i,vt),u.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new oa(E.framebufferWidth,E.framebufferHeight,{format:sa,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await u.requestReferenceSpace(d),ae.setContext(u),ae.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ct(D){for(let j=0;j<D.removed.length;j++){const vt=D.removed[j],Et=O.indexOf(vt);Et>=0&&(O[Et]=null,P[Et].disconnect(vt))}for(let j=0;j<D.added.length;j++){const vt=D.added[j];let Et=O.indexOf(vt);if(Et===-1){for(let Ht=0;Ht<P.length;Ht++)if(Ht>=O.length){O.push(vt),Et=Ht;break}else if(O[Ht]===null){O[Ht]=vt,Et=Ht;break}if(Et===-1)break}const Tt=P[Et];Tt&&Tt.connect(vt)}}function et(D,j){j===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(j.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(u===null)return;let j=D.near,vt=D.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),ft.near=Y.near=X.near=j,ft.far=Y.far=X.far=vt,(k!==ft.near||W!==ft.far)&&(u.updateRenderState({depthNear:ft.near,depthFar:ft.far}),k=ft.near,W=ft.far),ft.layers.mask=D.layers.mask|6,X.layers.mask=ft.layers.mask&-5,Y.layers.mask=ft.layers.mask&-3;const Et=D.parent,Tt=ft.cameras;et(ft,Et);for(let Ht=0;Ht<Tt.length;Ht++)et(Tt[Ht],Et);ft.projectionMatrix.copy(X.projectionMatrix),ft.projectionMatrixInverse.copy(X.projectionMatrixInverse),tt===null&&D.isPerspectiveCamera&&(tt={camera:D,fov:D.fov,zoom:D.zoom}),ut(D,ft,Et)};function ut(D,j,vt){vt===null?D.matrix.copy(j.matrixWorld):(D.matrix.copy(vt.matrixWorld),D.matrix.invert(),D.matrix.multiply(j.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(j.projectionMatrix),D.projectionMatrixInverse.copy(j.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Hl*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return ft},this.getFoveation=function(){if(!(S===null&&E===null))return m},this.setFoveation=function(D){m=D,S!==null&&(S.fixedFoveation=D),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=D)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ft)},this.getCameraTexture=function(D){return M[D]};let St=null;function Wt(D,j){if(v=j.getViewerPose(p||h),b=j,v!==null){const vt=v.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let Et=!1;vt.length!==ft.cameras.length&&(ft.cameras.length=0,Et=!0);for(let yt=0;yt<vt.length;yt++){const Gt=vt[yt];let xe=null;if(E!==null)xe=E.getViewport(Gt);else{const Zt=_.getViewSubImage(S,Gt);xe=Zt.viewport,yt===0&&(e.setRenderTargetTextures(L,Zt.colorTexture,Zt.depthStencilTexture),e.setRenderTarget(L))}let Rt=at[yt];Rt===void 0&&(Rt=new Di,Rt.layers.enable(yt),Rt.viewport=new un,at[yt]=Rt),Rt.matrix.fromArray(Gt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Gt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(xe.x,xe.y,xe.width,xe.height),yt===0&&(ft.matrix.copy(Rt.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale)),Et===!0&&ft.cameras.push(Rt)}const Tt=u.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&w){_=r.getBinding();const yt=_.getDepthInformation(vt[0]);yt&&yt.isValid&&yt.texture&&x.init(yt,u.renderState)}if(Tt&&Tt.includes("camera-access")&&w){e.state.unbindTexture(),_=r.getBinding();for(let yt=0;yt<vt.length;yt++){const Gt=vt[yt].camera;if(Gt){let xe=M[Gt];xe||(xe=new px,M[Gt]=xe);const Rt=_.getCameraImage(Gt);xe.sourceTexture=Rt}}}}for(let vt=0;vt<P.length;vt++){const Et=O[vt],Tt=P[vt];Et!==null&&Tt!==void 0&&Tt.update(Et,j,p||h)}St&&St(D,j),j.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:j}),b=null}const ae=new Sx;ae.setAnimationLoop(Wt),this.setAnimationLoop=function(D){St=D},this.dispose=function(){}}}const q3=new Je,wx=new pe;wx.set(-1,0,0,0,1,0,0,0,1);function Y3(o,e){function i(x,M){x.matrixAutoUpdate===!0&&x.updateMatrix(),M.value.copy(x.matrix)}function r(x,M){M.color.getRGB(x.fogColor.value,mx(o)),M.isFog?(x.fogNear.value=M.near,x.fogFar.value=M.far):M.isFogExp2&&(x.fogDensity.value=M.density)}function u(x,M,N,z,L){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?f(x,M):M.isMeshLambertMaterial?(f(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(f(x,M),_(x,M)):M.isMeshPhongMaterial?(f(x,M),v(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(f(x,M),S(x,M),M.isMeshPhysicalMaterial&&E(x,M,L)):M.isMeshMatcapMaterial?(f(x,M),b(x,M)):M.isMeshDepthMaterial?f(x,M):M.isMeshDistanceMaterial?(f(x,M),w(x,M)):M.isMeshNormalMaterial?f(x,M):M.isLineBasicMaterial?(h(x,M),M.isLineDashedMaterial&&d(x,M)):M.isPointsMaterial?m(x,M,N,z):M.isSpriteMaterial?p(x,M):M.isShadowMaterial?(x.color.value.copy(M.color),x.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function f(x,M){x.opacity.value=M.opacity,M.color&&x.diffuse.value.copy(M.color),M.emissive&&x.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.bumpMap&&(x.bumpMap.value=M.bumpMap,i(M.bumpMap,x.bumpMapTransform),x.bumpScale.value=M.bumpScale,M.side===Qn&&(x.bumpScale.value*=-1)),M.normalMap&&(x.normalMap.value=M.normalMap,i(M.normalMap,x.normalMapTransform),x.normalScale.value.copy(M.normalScale),M.side===Qn&&x.normalScale.value.negate()),M.displacementMap&&(x.displacementMap.value=M.displacementMap,i(M.displacementMap,x.displacementMapTransform),x.displacementScale.value=M.displacementScale,x.displacementBias.value=M.displacementBias),M.emissiveMap&&(x.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,x.emissiveMapTransform)),M.specularMap&&(x.specularMap.value=M.specularMap,i(M.specularMap,x.specularMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest);const N=e.get(M),z=N.envMap,L=N.envMapRotation;z&&(x.envMap.value=z,x.envMapRotation.value.setFromMatrix4(q3.makeRotationFromEuler(L)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(wx),x.reflectivity.value=M.reflectivity,x.ior.value=M.ior,x.refractionRatio.value=M.refractionRatio),M.lightMap&&(x.lightMap.value=M.lightMap,x.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,x.lightMapTransform)),M.aoMap&&(x.aoMap.value=M.aoMap,x.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,x.aoMapTransform))}function h(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform))}function d(x,M){x.dashSize.value=M.dashSize,x.totalSize.value=M.dashSize+M.gapSize,x.scale.value=M.scale}function m(x,M,N,z){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.size.value=M.size*N,x.scale.value=z*.5,M.map&&(x.map.value=M.map,i(M.map,x.uvTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function p(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.rotation.value=M.rotation,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function v(x,M){x.specular.value.copy(M.specular),x.shininess.value=Math.max(M.shininess,1e-4)}function _(x,M){M.gradientMap&&(x.gradientMap.value=M.gradientMap)}function S(x,M){x.metalness.value=M.metalness,M.metalnessMap&&(x.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,x.metalnessMapTransform)),x.roughness.value=M.roughness,M.roughnessMap&&(x.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,x.roughnessMapTransform)),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)}function E(x,M,N){x.ior.value=M.ior,M.diffuseRoughness>0&&(x.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),M.sheen>0&&(x.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),x.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(x.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,x.sheenColorMapTransform)),M.sheenRoughnessMap&&(x.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,x.sheenRoughnessMapTransform))),M.clearcoat>0&&(x.clearcoat.value=M.clearcoat,x.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(x.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,x.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(x.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===Qn&&x.clearcoatNormalScale.value.negate())),M.dispersion>0&&(x.dispersion.value=M.dispersion),M.retroreflectivity>0&&(x.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(x.iridescence.value=M.iridescence,x.iridescenceIOR.value=M.iridescenceIOR,x.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(x.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,x.iridescenceMapTransform)),M.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),M.transmission>0&&(x.transmission.value=M.transmission,x.transmissionSamplerMap.value=N.texture,x.transmissionSamplerSize.value.set(N.width,N.height),M.transmissionMap&&(x.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,x.transmissionMapTransform)),x.thickness.value=M.thickness,M.thicknessMap&&(x.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=M.attenuationDistance,x.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(x.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(x.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=M.specularIntensity,x.specularColor.value.copy(M.specularColor),M.specularColorMap&&(x.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,x.specularColorMapTransform)),M.specularIntensityMap&&(x.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,x.specularIntensityMapTransform))}function b(x,M){M.matcap&&(x.matcap.value=M.matcap)}function w(x,M){const N=e.get(M).light;x.referencePosition.value.setFromMatrixPosition(N.matrixWorld),x.nearDistance.value=N.shadow.camera.near,x.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function Z3(o,e,i,r){let u={},f={};function h(N,z){const L=z.program;r.uniformBlockBinding(N,L,u[N.id])}function d(N,z){let L=u[N.id];L===void 0&&(b(N),L=m(N),u[N.id]=L,N.addEventListener("dispose",x));const P=z.program;r.updateUBOMapping(N,P);const O=e.render.frame;f[N.id]!==O&&(p(N),f[N.id]=O)}function m(N){const z=o.createBuffer(),L=N.__size,P=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,L,P),o.bindBuffer(o.UNIFORM_BUFFER,null),z}function p(N){const z=u[N.id],L=N.uniforms,P=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let O=0,y=L.length;O<y;O++){const C=L[O];if(Array.isArray(C))for(let tt=0,X=C.length;tt<X;tt++)v(C[tt],O,tt,P);else v(C,O,0,P)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function v(N,z,L,P){if(S(N,z,L,P)===!0){const O=N.__offset,y=N.value;if(Array.isArray(y)){let C=0;for(let tt=0;tt<y.length;tt++){const X=y[tt],Y=w(X,!0);_(X,N.__data,C),C+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else _(y,N.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,N.__data)}}function _(N,z,L){typeof N=="number"||typeof N=="boolean"?z[L]=N:N.isMatrix3?(z[L]=N.elements[0],z[L+1]=N.elements[1],z[L+2]=N.elements[2],z[L+3]=0,z[L+4]=N.elements[3],z[L+5]=N.elements[4],z[L+6]=N.elements[5],z[L+7]=0,z[L+8]=N.elements[6],z[L+9]=N.elements[7],z[L+10]=N.elements[8],z[L+11]=0):ArrayBuffer.isView(N)?z.set(N.subarray(0,z.length-L),L):N.toArray(z,L)}function S(N,z,L,P){const O=N.value,y=z+"_"+L;if(Array.isArray(O)){P[y]===void 0&&(P[y]=[]);const C=P[y];let tt=!1;for(let X=0;X<O.length;X++)E(O[X],C,X)===!0&&(tt=!0);return tt}return E(O,P,y)}function E(N,z,L){if(z[L]===void 0)return typeof N=="number"||typeof N=="boolean"?z[L]=N:ArrayBuffer.isView(N)?z[L]=N.slice():z[L]=N.clone(),!0;{const P=z[L];if(typeof N=="number"||typeof N=="boolean"){if(P!==N)return z[L]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(P.equals(N)===!1)return P.copy(N),!0}}return!1}function b(N){const z=N.uniforms;let L=0;const P=16;for(let y=0,C=z.length;y<C;y++){const tt=Array.isArray(z[y])?z[y]:[z[y]];for(let X=0,Y=tt.length;X<Y;X++){const at=tt[X],ft=Array.isArray(at.value)?at.value:[at.value],k=Array.isArray(z[y])||Array.isArray(at.value);let W=L;for(let H=0,ct=ft.length;H<ct;H++){const et=ft[H],ut=w(et,k),St=L%P,Wt=St%ut.boundary,ae=St+Wt;L+=Wt,ae!==0&&P-ae<ut.storage&&(L+=P-ae),H===0&&(W=L),L+=ut.storage}const F=at.type==="int"?Int32Array:at.type==="uint"?Uint32Array:Float32Array;at.__data=new F((L-W)/Float32Array.BYTES_PER_ELEMENT),at.__offset=W}}const O=L%P;return O>0&&(L+=P-O),N.__size=L,N.__cache={},this}function w(N,z){const L={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(L.boundary=4,L.storage=4):N.isVector2?(L.boundary=8,L.storage=8):N.isVector3||N.isColor?(L.boundary=16,L.storage=12):N.isVector4?(L.boundary=16,L.storage=16):N.isMatrix3?(L.boundary=16,L.storage=48):N.isMatrix4?(L.boundary=16,L.storage=64):N.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(L.boundary=16,L.storage=N.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",N),z===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function x(N){const z=N.target;z.removeEventListener("dispose",x),o.deleteBuffer(u[z.id]),delete u[z.id],delete f[z.id]}function M(){for(const N in u)o.deleteBuffer(u[N]);u={},f={}}return{bind:h,update:d,dispose:M}}const K3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ia=null;function Q3(){return ia===null&&(ia=new cx(K3,16,16,jr,ua),ia.name="DFG_LUT",ia.minFilter=ii,ia.magFilter=ii,ia.wrapS=Na,ia.wrapT=Na,ia.generateMipmaps=!1,ia.needsUpdate=!0),ia}class J3{constructor(e={}){const{canvas:i=nT(),context:r=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:S=!1,outputBufferType:E=gi}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=h;const w=E,x=new Set([em,tm,$p]),M=new Set([gi,la,Bl,vo,Qp,Jp]),N=new Uint32Array(4),z=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let P=null,O=null;const y=[],C=[];let tt=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ua,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const X=this;let Y=!1,at=null,ft=null,k=null,W=null;this._outputColorSpace=mi;let F=0,H=0,ct=null,et=-1,ut=null;const St=new un,Wt=new un;let ae=null;const D=new ye(0);let j=0,vt=i.width,Et=i.height,Tt=1,Ht=null,ne=null;const yt=new un(0,0,vt,Et),Gt=new un(0,0,vt,Et);let xe=!1;const Rt=new Gl,Zt=new sm;let oe=!1,he=!1;const ie=new Je,je=new ot,Ye=new un,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Sn=!1;function xn(){return ct===null?Tt:1}let q=r;function bn(R,G){return i.getContext(R,G)}let Pe,ze,J,Ut,Dt,At,U,T,$,bt,gt,Nt,Pt,dt,mt,Ot,B,_t,pt,Bt,Lt,Ft,ee;try{const R={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${qp}`),i.addEventListener("webglcontextlost",Qt,!1),i.addEventListener("webglcontextrestored",me,!1),i.addEventListener("webglcontextcreationerror",qt,!1),q===null){const G="webgl2";if(q=bn(G,R),q===null)throw bn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(R){throw i.removeEventListener("webglcontextlost",Qt,!1),i.removeEventListener("webglcontextrestored",me,!1),i.removeEventListener("webglcontextcreationerror",qt,!1),Ie("WebGLRenderer: "+R.message),R}function se(){Pe=new tR(q),Pe.init(),Lt=new G3(q,Pe),ze=new XA(q,Pe,e,Lt),J=new F3(q,Pe),ze.reversedDepthBuffer&&S&&J.buffers.depth.setReversed(!0),ft=q.createFramebuffer(),k=q.createFramebuffer(),W=q.createFramebuffer(),Ut=new iR(q),Dt=new b3,At=new H3(q,Pe,J,Dt,ze,Lt,Ut),U=new $A(X),T=new r1(q),Ft=new GA(q,T),$=new eR(q,T,Ut,Ft),bt=new rR(q,$,T,Ft,Ut),_t=new aR(q,ze,At),mt=new kA(Dt),gt=new T3(X,U,Pe,ze,Ft,mt),Nt=new Y3(X,Dt),Pt=new R3,dt=new L3(Pe),B=new HA(X,U,J,bt,b,m),Ot=new B3(X,bt,ze),ee=new Z3(q,Ut,ze,J),pt=new VA(q,Pe,Ut),Bt=new nR(q,Pe,Ut),Ut.programs=gt.programs,X.capabilities=ze,X.extensions=Pe,X.properties=Dt,X.renderLists=Pt,X.shadowMap=Ot,X.state=J,X.info=Ut}w!==gi&&(tt=new oR(w,i.width,i.height,d,u,f));const Ct=new W3(X,q);this.xr=Ct,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const R=Pe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Pe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(R){R!==void 0&&(Tt=R,this.setSize(vt,Et,!1))},this.getSize=function(R){return R.set(vt,Et)},this.setSize=function(R,G,ht=!0){if(Ct.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=R,Et=G,i.width=Math.floor(R*Tt),i.height=Math.floor(G*Tt),ht===!0&&(i.style.width=R+"px",i.style.height=G+"px"),tt!==null&&tt.setSize(i.width,i.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(vt*Tt,Et*Tt).floor()},this.setDrawingBufferSize=function(R,G,ht){vt=R,Et=G,Tt=ht,i.width=Math.floor(R*ht),i.height=Math.floor(G*ht),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(w===gi){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}tt.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(St)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,G,ht,it){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,G,ht,it),J.viewport(St.copy(yt).multiplyScalar(xn()).round())},this.getScissor=function(R){return R.copy(Gt)},this.setScissor=function(R,G,ht,it){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,G,ht,it),J.scissor(Wt.copy(Gt).multiplyScalar(xn()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(R){J.setScissorTest(xe=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){ne=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,ht=!0){let it=0;if(R){let rt=!1;if(ct!==null){const It=ct.texture.format;rt=x.has(It)}if(rt){const It=ct.texture.type,Kt=M.has(It),zt=B.getClearColor(),Xt=B.getClearAlpha(),jt=zt.r,le=zt.g,ge=zt.b;Kt?(N[0]=jt,N[1]=le,N[2]=ge,N[3]=Xt,q.clearBufferuiv(q.COLOR,0,N)):(z[0]=jt,z[1]=le,z[2]=ge,z[3]=Xt,q.clearBufferiv(q.COLOR,0,z))}else it|=q.COLOR_BUFFER_BIT}G&&(it|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(it|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&q.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),at=R},this.dispose=function(){i.removeEventListener("webglcontextlost",Qt,!1),i.removeEventListener("webglcontextrestored",me,!1),i.removeEventListener("webglcontextcreationerror",qt,!1),B.dispose(),Pt.dispose(),dt.dispose(),At.dispose(),Dt.dispose(),U.dispose(),bt.dispose(),$.dispose(),Ft.dispose(),ee.dispose(),gt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",za),Ct.removeEventListener("sessionend",To),ca.stop()};function Qt(R){R.preventDefault(),Nv("WebGLRenderer: Context Lost."),Y=!0}function me(){Nv("WebGLRenderer: Context Restored."),Y=!1;const R=Ut.autoReset,G=Ot.enabled,ht=Ot.autoUpdate,it=Ot.needsUpdate,rt=Ot.type;se(),Ut.autoReset=R,Ot.enabled=G,Ot.autoUpdate=ht,Ot.needsUpdate=it,Ot.type=rt}function qt(R){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Be(R){const G=R.target;G.removeEventListener("dispose",Be),rn(G)}function rn(R){ai(R),Dt.remove(R)}function ai(R){const G=Dt.get(R).programs;G!==void 0&&(G.forEach(function(ht){gt.releaseProgram(ht)}),R.isShaderMaterial&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ht,it,rt,It){G===null&&(G=nn);const Kt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,zt=ql(R,G,ht,it,rt);J.setMaterial(it,Kt);let Xt=ht.index,jt=1;if(it.wireframe===!0){if(Xt=$.getWireframeAttribute(ht),Xt===void 0)return;jt=2}const le=ht.drawRange,ge=ht.attributes.position;let Vt=le.start*jt,Ee=(le.start+le.count)*jt;It!==null&&(Vt=Math.max(Vt,It.start*jt),Ee=Math.min(Ee,(It.start+It.count)*jt)),Xt!==null?(Vt=Math.max(Vt,0),Ee=Math.min(Ee,Xt.count)):ge!=null&&(Vt=Math.max(Vt,0),Ee=Math.min(Ee,ge.count));const sn=Ee-Vt;if(sn<0||sn===1/0)return;Ft.setup(rt,it,zt,ht,Xt);let Ve,Ne=pt;if(Xt!==null&&(Ve=T.get(Xt),Ne=Bt,Ne.setIndex(Ve)),rt.isMesh)it.wireframe===!0?(J.setLineWidth(it.wireframeLinewidth*xn()),Ne.setMode(q.LINES)):Ne.setMode(q.TRIANGLES);else if(rt.isLine){let on=it.linewidth;on===void 0&&(on=1),J.setLineWidth(on*xn()),rt.isLineSegments?Ne.setMode(q.LINES):rt.isLineLoop?Ne.setMode(q.LINE_LOOP):Ne.setMode(q.LINE_STRIP)}else rt.isPoints?Ne.setMode(q.POINTS):rt.isSprite&&Ne.setMode(q.TRIANGLES);if(rt.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Ne.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const on=rt._multiDrawStarts,$t=rt._multiDrawCounts,An=rt._multiDrawCount,Le=Xt?T.get(Xt).bytesPerElement:1,fa=Dt.get(it).currentProgram.getUniforms();for(let ce=0;ce<An;ce++)fa.setValue(q,"_gl_DrawID",ce),Ne.render(on[ce]/Le,$t[ce])}else if(rt.isInstancedMesh)Ne.renderInstances(Vt,sn,rt.count);else if(ht.isInstancedBufferGeometry){const on=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,$t=Math.min(ht.instanceCount,on);Ne.renderInstances(Vt,sn,$t)}else Ne.render(Vt,sn)};function Er(R,G,ht,it){at!==null&&R.isNodeMaterial&&at.setObject(it,R),oe===!0&&mt.setState(R,ht,!1),R.transparent===!0&&R.side===Da&&R.forceSinglePass===!1?(R.side=Qn,R.needsUpdate=!0,Fa(R,G,it),R.side=Jr,R.needsUpdate=!0,Fa(R,G,it),R.side=Da):Fa(R,G,it)}this.compile=function(R,G,ht=null){ht===null&&(ht=R),at!==null&&at.renderStart(R,G,ht),O=dt.get(ht),O.init(G),C.push(O),ht.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(O.pushLight(rt),rt.castShadow&&O.pushShadow(rt))}),R!==ht&&R.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(O.pushLight(rt),rt.castShadow&&O.pushShadow(rt))}),O.setupLights(),at!==null&&at.updateLights(O.state.lightsArray),he=this.localClippingEnabled,oe=mt.init(this.clippingPlanes,he),oe===!0&&mt.setGlobalState(this.clippingPlanes,G),at!==null&&Ot.render(O.state.shadowsArray,ht,G);const it=new Set;return R.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const It=rt.material;if(It)if(Array.isArray(It))for(let Kt=0;Kt<It.length;Kt++){const zt=It[Kt];Er(zt,ht,G,rt),it.add(zt)}else Er(It,ht,G,rt),it.add(It)}),O=C.pop(),at!==null&&at.renderEnd(),it},this.compileAsync=function(R,G,ht=null){const it=this.compile(R,G,ht);return new Promise(rt=>{function It(){if(it.forEach(function(Kt){const Xt=Dt.get(Kt).currentProgram;(Xt===void 0||Xt.isReady())&&it.delete(Kt)}),it.size===0){rt(R);return}setTimeout(It,10)}Pe.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ni=null;function as(R){Ni&&Ni(R)}function za(){ca.stop()}function To(){ca.start()}const ca=new Sx;ca.setAnimationLoop(as),typeof self<"u"&&ca.setContext(self),this.setAnimationLoop=function(R){Ni=R,Ct.setAnimationLoop(R),R===null?ca.stop():ca.start()},Ct.addEventListener("sessionstart",za),Ct.addEventListener("sessionend",To),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;at!==null&&at.renderStart(R,G);const ht=Ct.enabled===!0&&Ct.isPresenting===!0,it=tt!==null&&(ct===null||ht)&&tt.begin(X,ct);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(tt===null||tt.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(G),G=Ct.getCamera()),R.isScene===!0&&R.onBeforeRender(X,R,G,ct),O=dt.get(R,C.length),O.init(G),O.state.textureUnits=At.getTextureUnits(),C.push(O),ie.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Zt.setFromArrayCamera(G):Rt.setFromProjectionMatrix(ie,ki,G.reversedDepth),he=this.localClippingEnabled,oe=mt.init(this.clippingPlanes,he),P=Pt.get(R,y.length),P.init(),y.push(P),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){const Kt=X.xr.getDepthSensingMesh();Kt!==null&&rs(Kt,G,-1/0,X.sortObjects)}rs(R,G,0,X.sortObjects),P.finish(),at!==null&&at.updateLights(O.state.lightsArray),X.sortObjects===!0&&P.sort(Ht,ne),Sn=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Sn&&B.addToRenderList(P,R),this.info.autoReset===!0&&this.info.reset(),oe===!0&&mt.beginShadows();const rt=O.state.shadowsArray;if(Ot.render(rt,R,G),oe===!0&&mt.endShadows(),(it&&tt.hasRenderPass())===!1){const Kt=P.opaque,zt=P.transmissive;if(O.setupLights(),G.isArrayCamera){const Xt=G.cameras;if(zt.length>0)for(let jt=0,le=Xt.length;jt<le;jt++){const ge=Xt[jt];Ba(Kt,zt,R,ge)}Sn&&B.render(R);for(let jt=0,le=Xt.length;jt<le;jt++){const ge=Xt[jt];ss(P,R,ge,ge.viewport)}}else zt.length>0&&Ba(Kt,zt,R,G),Sn&&B.render(R),ss(P,R,G)}ct!==null&&H===0&&(At.updateMultisampleRenderTarget(ct),At.updateRenderTargetMipmap(ct)),it&&tt.end(X),R.isScene===!0&&R.onAfterRender(X,R,G),Ft.resetDefaultState(),et=-1,ut=null,C.pop(),C.length>0?(O=C[C.length-1],At.setTextureUnits(O.state.textureUnits),oe===!0&&mt.setGlobalState(X.clippingPlanes,O.state.camera)):O=null,y.pop(),y.length>0?P=y[y.length-1]:P=null,at!==null&&at.renderEnd()};function rs(R,G,ht,it){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ht=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)O.pushLight(R),R.castShadow&&O.pushShadow(R);else if(R.isSprite){const Kt=G.isArrayCamera?Zt:Rt;if(!R.frustumCulled||R.intersectsFrustum(Kt)){it&&Ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ie);const zt=bt.update(R),Xt=R.material;Xt.visible&&P.push(R,zt,Xt,ht,Ye.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){const Kt=G.isArrayCamera?Zt:Rt;if(!R.frustumCulled||R.intersectsFrustum(Kt)){const zt=bt.update(R),Xt=R.material;if(it&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ye.copy(R.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Ye.copy(zt.boundingSphere.center)),Ye.applyMatrix4(R.matrixWorld).applyMatrix4(ie)),Array.isArray(Xt)){const jt=zt.groups;for(let le=0,ge=jt.length;le<ge;le++){const Vt=jt[le],Ee=Xt[Vt.materialIndex];Ee&&Ee.visible&&P.push(R,zt,Ee,ht,Ye.z,Vt,G)}}else Xt.visible&&P.push(R,zt,Xt,ht,Ye.z,null,G)}}}const It=R.children;for(let Kt=0,zt=It.length;Kt<zt;Kt++)rs(It[Kt],G,ht,it)}function ss(R,G,ht,it){const{opaque:rt,transmissive:It,transparent:Kt}=R;O.setupLightsView(ht),oe===!0&&mt.setGlobalState(X.clippingPlanes,ht),it&&J.viewport(St.copy(it)),rt.length>0&&os(rt,G,ht),It.length>0&&os(It,G,ht),Kt.length>0&&os(Kt,G,ht),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Ba(R,G,ht,it){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[it.id]===void 0){const Vt=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[it.id]=new oa(1,1,{generateMipmaps:!0,type:Vt?ua:gi,minFilter:Sr,samples:Math.max(4,ze.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}const It=O.state.transmissionRenderTarget[it.id],Kt=it.viewport||St;It.setSize(Kt.z*X.transmissionResolutionScale,Kt.w*X.transmissionResolutionScale);const zt=X.getRenderTarget(),Xt=X.getActiveCubeFace(),jt=X.getActiveMipmapLevel();X.setRenderTarget(It),X.getClearColor(D),j=X.getClearAlpha(),j<1&&X.setClearColor(16777215,.5),X.clear(),Sn&&B.render(ht);const le=X.toneMapping;X.toneMapping=Ua;const ge=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),O.setupLightsView(it),oe===!0&&mt.setGlobalState(X.clippingPlanes,it),os(R,ht,it),At.updateMultisampleRenderTarget(It),At.updateRenderTargetMipmap(It),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Ee=0,sn=G.length;Ee<sn;Ee++){const Ve=G[Ee],{object:Ne,geometry:on,material:$t,group:An}=Ve;if($t.side===Da&&Ne.layers.test(it.layers)){const Le=$t.side;$t.side=Qn,$t.needsUpdate=!0,bo(Ne,ht,it,on,$t,An),$t.side=Le,$t.needsUpdate=!0,Vt=!0}}Vt===!0&&(At.updateMultisampleRenderTarget(It),At.updateRenderTargetMipmap(It))}X.setRenderTarget(zt,Xt,jt),X.setClearColor(D,j),ge!==void 0&&(it.viewport=ge),X.toneMapping=le}function os(R,G,ht){const it=G.isScene===!0?G.overrideMaterial:null;for(let rt=0,It=R.length;rt<It;rt++){const Kt=R[rt],{object:zt,geometry:Xt,group:jt}=Kt;let le=Kt.material;le.allowOverride===!0&&it!==null&&(le=it),zt.layers.test(ht.layers)&&bo(zt,G,ht,Xt,le,jt)}}function bo(R,G,ht,it,rt,It){at!==null&&rt.isNodeMaterial&&at.setObject(R,rt),R.onBeforeRender(X,G,ht,it,rt,It),R.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),rt.onBeforeRender(X,G,ht,it,R,It),rt.transparent===!0&&rt.side===Da&&rt.forceSinglePass===!1?(rt.side=Qn,rt.needsUpdate=!0,X.renderBufferDirect(ht,G,it,rt,R,It),rt.side=Jr,rt.needsUpdate=!0,X.renderBufferDirect(ht,G,it,rt,R,It),rt.side=Da):X.renderBufferDirect(ht,G,it,rt,R,It),R.onAfterRender(X,G,ht,it,rt,It)}function Ao(R){let G=0;for(const ht of R)ht.texture!==null&&G++;return G}function Fa(R,G,ht){G.isScene!==!0&&(G=nn);const it=Dt.get(R),rt=O.state.lights,It=O.state.shadowsArray,Kt=rt.state.version,zt=gt.getParameters(R,rt.state,It,G,ht,O.state.lightProbeGridArray),Xt=gt.getProgramCacheKey(zt);let jt=it.programs;it.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,it.fog=G.fog;const le=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;it.envMap=U.get(R.envMap||it.environment,le),it.envMapRotation=it.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",Be),jt=new Map,it.programs=jt,it.programVariants=new Map);let ge=jt.get(Xt);if(ge!==void 0){if(it.currentProgram===ge&&it.lightsStateVersion===Kt)return Co(R,zt),ge}else zt.uniforms=gt.getUniforms(R),at!==null&&R.isNodeMaterial&&at.build(R,ht,zt),R.onBeforeCompile(zt,X),ge=gt.acquireProgram(zt,Xt),jt.set(Xt,ge),it.uniforms=zt.uniforms;const Vt=it.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=mt.uniform),Co(R,zt),it.needsLights=Mn(R),it.lightsStateVersion=Kt,it.needsLights&&(Vt.ambientLightColor.value=rt.state.ambient,Vt.lightProbe.value=rt.state.probe,Vt.sunLights.value=rt.state.sun,Vt.sunLightShadows.value=rt.state.sunShadow,Vt.directionalLights.value=rt.state.directional,Vt.directionalLightShadows.value=rt.state.directionalShadow,Vt.spotLights.value=rt.state.spot,Vt.spotLightShadows.value=rt.state.spotShadow,Vt.rectAreaLights.value=rt.state.rectArea,Vt.ltc_1.value=rt.state.rectAreaLTC1,Vt.ltc_2.value=rt.state.rectAreaLTC2,Vt.pointLights.value=rt.state.point,Vt.pointLightShadows.value=rt.state.pointShadow,Vt.hemisphereLights.value=rt.state.hemi,Vt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Vt.sunShadowCascade.value=rt.state.sunShadowCascade,Vt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Vt.spotLightMatrix.value=rt.state.spotLightMatrix,Vt.spotLightMap.value=rt.state.spotLightMap,Vt.pointShadowMatrix.value=rt.state.pointShadowMatrix),it.numLightProbeGrids=Ao(O.state.lightProbeGridArray),it.currentProgram=ge,it.uniformsList=null,ge}function Ro(R,G,ht,it,rt){const It=Dt.get(R),Kt=It.currentProgram.id+","+it+","+rt;let zt=It.programVariants.get(Kt);return zt===void 0?(zt=Fa(R,G,ht),It.programVariants.set(Kt,zt)):(It.currentProgram=zt,It.uniformsList=null,It.outputColorSpace=it,It.toneMapping=rt),zt}function ls(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=Hc.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Co(R,G){const ht=Dt.get(R);ht.outputColorSpace=G.outputColorSpace,ht.batching=G.batching,ht.batchingColor=G.batchingColor,ht.instancing=G.instancing,ht.instancingColor=G.instancingColor,ht.instancingMorph=G.instancingMorph,ht.skinning=G.skinning,ht.morphTargets=G.morphTargets,ht.morphNormals=G.morphNormals,ht.morphColors=G.morphColors,ht.morphTargetsCount=G.morphTargetsCount,ht.numClippingPlanes=G.numClippingPlanes,ht.numIntersection=G.numClipIntersection,ht.vertexAlphas=G.vertexAlphas,ht.vertexTangents=G.vertexTangents,ht.toneMapping=G.toneMapping}function ql(R,G,ht,it,rt){G.isScene!==!0&&(G=nn),At.resetTextureUnits();const It=G.fog,Kt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?G.environment:null,zt=ct===null?X.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ue.workingColorSpace,Xt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,jt=U.get(it.envMap||Kt,Xt),le=it.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,ge=!!ht.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Vt=!!ht.morphAttributes.position,Ee=!!ht.morphAttributes.normal,sn=!!ht.morphAttributes.color;let Ve=Ua;it.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ve=X.toneMapping);const Ne=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,on=Ne!==void 0?Ne.length:0,$t=Dt.get(it),An=O.state.lights;if(oe===!0&&(he===!0||R!==ut)){const en=R===ut&&it.id===et;mt.setState(it,R,en)}let Le=!1,fa=!1;it.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==An.state.version||rt.isBatchedMesh&&$t.batching===!1||!rt.isBatchedMesh&&$t.batching===!0||rt.isBatchedMesh&&$t.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&$t.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&$t.instancing===!1||!rt.isInstancedMesh&&$t.instancing===!0||rt.isSkinnedMesh&&$t.skinning===!1||!rt.isSkinnedMesh&&$t.skinning===!0||rt.isInstancedMesh&&$t.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&$t.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&$t.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&$t.instancingMorph===!1&&rt.morphTexture!==null||$t.envMap!==jt||it.fog===!0&&$t.fog!==It||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==mt.numPlanes||$t.numIntersection!==mt.numIntersection)||$t.vertexAlphas!==le||$t.vertexTangents!==ge||$t.morphTargets!==Vt||$t.morphNormals!==Ee||$t.morphColors!==sn||$t.morphTargetsCount!==on||$t.numLightProbeGrids!==Ao(O.state.lightProbeGridArray)?Le=!0:($t.outputColorSpace!==zt||$t.toneMapping!==Ve)&&(fa=!0):(Le=!0,$t.__version=it.version);let ce=$t.currentProgram;(Le===!0||fa===!0)&&(ce=fa===!0?Ro(it,G,rt,zt,Ve):Fa(it,G,rt),at&&it.isNodeMaterial&&at.onUpdateProgram(it,ce,$t));let Tr=!1,ri=!1,_i=!1;const _e=ce.getUniforms(),Fe=$t.uniforms;if(J.useProgram(ce.program)&&(Tr=!0,ri=!0,_i=!0),it.id!==et&&(et=it.id,ri=!0),Tr||ut!==R){J.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(q,"projectionMatrix",R.projectionMatrix),_e.setValue(q,"viewMatrix",R.matrixWorldInverse);const cn=_e.map.cameraPosition;cn!==void 0&&cn.setValue(q,je.setFromMatrixPosition(R.matrixWorld)),ze.logarithmicDepthBuffer&&_e.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&_e.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),ut!==R&&(ut=R,ri=!0,_i=!0)}if($t.needsLights&&(An.state.sunShadowMap.length>0&&_e.setValue(q,"sunShadowMap",An.state.sunShadowMap,At),An.state.directionalShadowMap.length>0&&_e.setValue(q,"directionalShadowMap",An.state.directionalShadowMap,At),An.state.spotShadowMap.length>0&&_e.setValue(q,"spotShadowMap",An.state.spotShadowMap,At),An.state.pointShadowMap.length>0&&_e.setValue(q,"pointShadowMap",An.state.pointShadowMap,At)),rt.isSkinnedMesh){_e.setOptional(q,rt,"bindMatrix"),_e.setOptional(q,rt,"bindMatrixInverse");const en=rt.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),_e.setValue(q,"boneTexture",en.boneTexture,At))}rt.isBatchedMesh&&(_e.setOptional(q,rt,"batchingTexture"),_e.setValue(q,"batchingTexture",rt._matricesTexture,At),_e.setOptional(q,rt,"batchingIdTexture"),_e.setValue(q,"batchingIdTexture",rt._indirectTexture,At),_e.setOptional(q,rt,"batchingColorTexture"),rt._colorsTexture!==null&&_e.setValue(q,"batchingColorTexture",rt._colorsTexture,At));const Jn=ht.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&_t.update(rt,ht,ce),(ri||$t.receiveShadow!==rt.receiveShadow)&&($t.receiveShadow=rt.receiveShadow,_e.setValue(q,"receiveShadow",rt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&G.environment!==null&&(Fe.envMapIntensity.value=G.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=Q3()),ri){if(_e.setValue(q,"toneMappingExposure",X.toneMappingExposure),$t.needsLights&&Ui(Fe,_i),It&&it.fog===!0&&Nt.refreshFogUniforms(Fe,It),Nt.refreshMaterialUniforms(Fe,it,Tt,Et,O.state.transmissionRenderTarget[R.id]),$t.needsLights&&$t.numLightProbeGrids>0){const en=L;let cn=0;for(const vi of O.state.lightProbeGridArray)vi.texture!==null&&(en.textures[cn]=vi.texture,en.min[cn]=vi.boundingBox.min,en.max[cn]=vi.boundingBox.max,en.resolution[cn]=vi.resolution,cn++);for(const vi in en)en[vi].length=cn;Fe.probesSH.value=en.textures,Fe.probesMin.value=en.min,Fe.probesMax.value=en.max,Fe.probesResolution.value=en.resolution}Hc.upload(q,ls($t),Fe,At)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Hc.upload(q,ls($t),Fe,At),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&_e.setValue(q,"center",rt.center),_e.setValue(q,"modelViewMatrix",rt.modelViewMatrix),_e.setValue(q,"normalMatrix",rt.normalMatrix),_e.setValue(q,"modelMatrix",rt.matrixWorld),it.uniformsGroups!==void 0){const en=it.uniformsGroups;for(let cn=0,vi=en.length;cn<vi;cn++){const Yl=en[cn];ee.update(Yl,ce),ee.bind(Yl,ce)}}return ce}function Ui(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Mn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(R,G,ht){const it=Dt.get(R);it.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Dt.get(R.texture).__webglTexture=G,Dt.get(R.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ht,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const ht=Dt.get(R);ht.__webglFramebuffer=G,ht.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,ht=0){ct=R,F=G,H=ht;let it=null,rt=!1,It=!1;if(R){const zt=Dt.get(R);if(zt.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(q.FRAMEBUFFER,zt.__webglFramebuffer),St.copy(R.viewport),Wt.copy(R.scissor),ae=R.scissorTest,J.viewport(St),J.scissor(Wt),J.setScissorTest(ae),et=-1;return}else if(zt.__webglFramebuffer===void 0)At.setupRenderTarget(R);else if(zt.__hasExternalTextures)At.rebindTextures(R,Dt.get(R.texture).__webglTexture,Dt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const le=R.depthTexture;if(zt.__boundDepthTexture!==le){if(le!==null&&Dt.has(le)&&(R.width!==le.image.width||R.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(R)}}const Xt=R.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);const jt=Dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(jt[G])?it=jt[G][ht]:it=jt[G],rt=!0):R.samples>0&&At.useMultisampledRTT(R)===!1?it=Dt.get(R).__webglMultisampledFramebuffer:Array.isArray(jt)?it=jt[ht]:it=jt,St.copy(R.viewport),Wt.copy(R.scissor),ae=R.scissorTest}else St.copy(yt).multiplyScalar(Tt).floor(),Wt.copy(Gt).multiplyScalar(Tt).floor(),ae=xe;if(ht!==0&&(it=ft),J.bindFramebuffer(q.FRAMEBUFFER,it)&&J.drawBuffers(R,it),J.viewport(St),J.scissor(Wt),J.setScissorTest(ae),rt){const zt=Dt.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+G,zt.__webglTexture,ht)}else if(It){const zt=G;for(let Xt=0;Xt<R.textures.length;Xt++){const jt=Dt.get(R.textures[Xt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Xt,jt.__webglTexture,ht,zt)}}else if(R!==null&&ht!==0){const zt=Dt.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,zt.__webglTexture,ht)}et=-1};function Ln(R){const G=Dt.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=ze.textureFormatReadable(R.format),G.__typeReadable=ze.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,ht,it,rt,It,Kt,zt=0){if(!(R&&R.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt){J.bindFramebuffer(q.FRAMEBUFFER,Xt);try{const jt=R.textures[zt],le=jt.format,ge=jt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+zt);const Vt=Ln(jt);if(Vt.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-it&&ht>=0&&ht<=R.height-rt&&q.readPixels(G,ht,it,rt,Lt.convert(le),Lt.convert(ge),It)}finally{const jt=ct!==null?Dt.get(ct).__webglFramebuffer:null;J.bindFramebuffer(q.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(R,G,ht,it,rt,It,Kt,zt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt)if(G>=0&&G<=R.width-it&&ht>=0&&ht<=R.height-rt){J.bindFramebuffer(q.FRAMEBUFFER,Xt);const jt=R.textures[zt],le=jt.format,ge=jt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+zt);const Vt=Ln(jt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ee),q.bufferData(q.PIXEL_PACK_BUFFER,It.byteLength,q.STREAM_READ),q.readPixels(G,ht,it,rt,Lt.convert(le),Lt.convert(ge),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const sn=ct!==null?Dt.get(ct).__webglFramebuffer:null;J.bindFramebuffer(q.FRAMEBUFFER,sn);const Ve=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await iT(q,Ve,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ee),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,It),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ee),q.deleteSync(Ve),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,ht=0){const it=Math.pow(2,-ht),rt=Math.floor(R.image.width*it),It=Math.floor(R.image.height*it),Kt=G!==null?G.x:0,zt=G!==null?G.y:0;At.setTexture2D(R,0),q.copyTexSubImage2D(q.TEXTURE_2D,ht,0,0,Kt,zt,rt,It),J.unbindTexture()},this.copyTextureToTexture=function(R,G,ht=null,it=null,rt=0,It=0){let Kt,zt,Xt,jt,le,ge,Vt,Ee,sn;const Ve=R.isCompressedTexture?R.mipmaps[It]:R.image;if(ht!==null)Kt=ht.max.x-ht.min.x,zt=ht.max.y-ht.min.y,Xt=ht.isBox3?ht.max.z-ht.min.z:1,jt=ht.min.x,le=ht.min.y,ge=ht.isBox3?ht.min.z:0;else{const _e=Math.pow(2,-rt);Kt=Math.floor(Ve.width*_e),zt=Math.floor(Ve.height*_e),R.isDataArrayTexture?Xt=Ve.depth:R.isData3DTexture?Xt=Math.floor(Ve.depth*_e):Xt=1,jt=0,le=0,ge=0}it!==null?(Vt=it.x,Ee=it.y,sn=it.z):(Vt=0,Ee=0,sn=0);const Ne=Lt.convert(G.format),on=Lt.convert(G.type);let $t;G.isData3DTexture?(At.setTexture3D(G,0),$t=q.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(At.setTexture2DArray(G,0),$t=q.TEXTURE_2D_ARRAY):(At.setTexture2D(G,0),$t=q.TEXTURE_2D),J.activeTexture(q.TEXTURE0),J.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,G.flipY),J.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),J.pixelStorei(q.UNPACK_ALIGNMENT,G.unpackAlignment);const An=J.getParameter(q.UNPACK_ROW_LENGTH),Le=J.getParameter(q.UNPACK_IMAGE_HEIGHT),fa=J.getParameter(q.UNPACK_SKIP_PIXELS),ce=J.getParameter(q.UNPACK_SKIP_ROWS),Tr=J.getParameter(q.UNPACK_SKIP_IMAGES);J.pixelStorei(q.UNPACK_ROW_LENGTH,Ve.width),J.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ve.height),J.pixelStorei(q.UNPACK_SKIP_PIXELS,jt),J.pixelStorei(q.UNPACK_SKIP_ROWS,le),J.pixelStorei(q.UNPACK_SKIP_IMAGES,ge);const ri=R.isDataArrayTexture||R.isData3DTexture,_i=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const _e=Dt.get(R),Fe=Dt.get(G),Jn=Dt.get(_e.__renderTarget),en=Dt.get(Fe.__renderTarget);J.bindFramebuffer(q.READ_FRAMEBUFFER,Jn.__webglFramebuffer),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let cn=0;cn<Xt;cn++)ri&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Dt.get(R).__webglTexture,rt,ge+cn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Dt.get(G).__webglTexture,It,sn+cn)),q.blitFramebuffer(jt,le,jt+Kt,le+zt,Vt,Ee,Vt+Kt,Ee+zt,q.DEPTH_BUFFER_BIT,q.NEAREST);J.bindFramebuffer(q.READ_FRAMEBUFFER,null),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(rt!==0||R.isRenderTargetTexture||Dt.has(R)){const _e=Dt.get(R),Fe=Dt.get(G);J.bindFramebuffer(q.READ_FRAMEBUFFER,k),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,W);for(let Jn=0;Jn<Xt;Jn++)ri?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,_e.__webglTexture,rt,ge+Jn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_e.__webglTexture,rt),_i?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Fe.__webglTexture,It,sn+Jn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Fe.__webglTexture,It),rt!==0?q.blitFramebuffer(jt,le,jt+Kt,le+zt,Vt,Ee,Vt+Kt,Ee+zt,q.COLOR_BUFFER_BIT,q.NEAREST):_i?q.copyTexSubImage3D($t,It,Vt,Ee,sn+Jn,jt,le,Kt,zt):q.copyTexSubImage2D($t,It,Vt,Ee,jt,le,Kt,zt);J.bindFramebuffer(q.READ_FRAMEBUFFER,null),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else _i?R.isDataTexture||R.isData3DTexture?q.texSubImage3D($t,It,Vt,Ee,sn,Kt,zt,Xt,Ne,on,Ve.data):G.isCompressedArrayTexture?q.compressedTexSubImage3D($t,It,Vt,Ee,sn,Kt,zt,Xt,Ne,Ve.data):q.texSubImage3D($t,It,Vt,Ee,sn,Kt,zt,Xt,Ne,on,Ve):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,It,Vt,Ee,Kt,zt,Ne,on,Ve.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,It,Vt,Ee,Ve.width,Ve.height,Ne,Ve.data):q.texSubImage2D(q.TEXTURE_2D,It,Vt,Ee,Kt,zt,Ne,on,Ve);J.pixelStorei(q.UNPACK_ROW_LENGTH,An),J.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Le),J.pixelStorei(q.UNPACK_SKIP_PIXELS,fa),J.pixelStorei(q.UNPACK_SKIP_ROWS,ce),J.pixelStorei(q.UNPACK_SKIP_IMAGES,Tr),It===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&q.generateMipmap($t),J.unbindTexture()},this.initRenderTarget=function(R){Dt.get(R).__webglFramebuffer===void 0&&At.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?At.setTextureCube(R,0):R.isData3DTexture?At.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?At.setTexture2DArray(R,0):At.setTexture2D(R,0),J.unbindTexture()},this.resetState=function(){F=0,H=0,ct=null,J.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const bl=new ot;function wi(o,e,i,r,u,f){const h=2*Math.PI*u/4,d=Math.max(f-2*u,0),m=Math.PI/4;bl.copy(e),bl[r]=0,bl.normalize();const p=.5*h/(h+d),v=1-bl.angleTo(o)/m;return Math.sign(bl[i])===1?v*p:d/(h+d)+p+p*(1-v)}class um extends is{constructor(e=1,i=1,r=1,u=2,f=.1){const h=u*2+1;if(f=Math.min(e/2,i/2,r/2,f),super(1,1,1,h,h,h),this.type="RoundedBoxGeometry",this.parameters={width:e,height:i,depth:r,segments:u,radius:f},h===1)return;const d=this.toNonIndexed();this.index=null,this.attributes.position=d.attributes.position,this.attributes.normal=d.attributes.normal,this.attributes.uv=d.attributes.uv;const m=new ot,p=new ot,v=new ot(e,i,r).divideScalar(2).subScalar(f),_=this.attributes.position.array,S=this.attributes.normal.array,E=this.attributes.uv.array,b=_.length/6,w=new ot,x=.5/h;for(let M=0,N=0;M<_.length;M+=3,N+=2)switch(m.fromArray(_,M),p.copy(m),p.x-=Math.sign(p.x)*x,p.y-=Math.sign(p.y)*x,p.z-=Math.sign(p.z)*x,p.normalize(),_[M+0]=v.x*Math.sign(m.x)+p.x*f,_[M+1]=v.y*Math.sign(m.y)+p.y*f,_[M+2]=v.z*Math.sign(m.z)+p.z*f,S[M+0]=p.x,S[M+1]=p.y,S[M+2]=p.z,Math.floor(M/b)){case 0:w.set(1,0,0),E[N+0]=wi(w,p,"z","y",f,r),E[N+1]=1-wi(w,p,"y","z",f,i);break;case 1:w.set(-1,0,0),E[N+0]=1-wi(w,p,"z","y",f,r),E[N+1]=1-wi(w,p,"y","z",f,i);break;case 2:w.set(0,1,0),E[N+0]=1-wi(w,p,"x","z",f,e),E[N+1]=wi(w,p,"z","x",f,r);break;case 3:w.set(0,-1,0),E[N+0]=1-wi(w,p,"x","z",f,e),E[N+1]=1-wi(w,p,"z","x",f,r);break;case 4:w.set(0,0,1),E[N+0]=1-wi(w,p,"x","y",f,e),E[N+1]=1-wi(w,p,"y","x",f,i);break;case 5:w.set(0,0,-1),E[N+0]=wi(w,p,"x","y",f,e),E[N+1]=1-wi(w,p,"y","x",f,i);break}}static fromJSON(e){return new um(e.width,e.height,e.depth,e.segments,e.radius)}}class j3 extends rx{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new is;e.deleteAttribute("uv");const i=new zp({side:Qn}),r=new zp,u=new $T(16777215,900,28,2);u.position.set(.418,16.199,.3),this.add(u);const f=new Nn(e,i);f.position.set(-.757,13.219,.717),f.scale.set(31.713,28.305,28.591),this.add(f);const h=new GT(e,r,6),d=new Un;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),h.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),h.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),h.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),h.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),h.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),h.setMatrixAt(5,d.matrix),this.add(h);const m=new Nn(e,lo(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const p=new Nn(e,lo(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const v=new Nn(e,lo(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const _=new Nn(e,lo(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const S=new Nn(e,lo(20));S.position.set(3.235,11.486,-12.541),S.scale.set(2.5,2,.1),this.add(S);const E=new Nn(e,lo(100));E.position.set(0,20,0),E.scale.set(1,.1,1),this.add(E)}dispose(){const e=new Set;this.traverse(i=>{i.isMesh&&(e.add(i.geometry),e.add(i.material))});for(const i of e)i.dispose()}}function lo(o){return new ZT({color:0,emissive:16777215,emissiveIntensity:o})}function RS(o,e){o.beginPath();for(let r=0;r<4;r++){const u=e[(r+3)%4],f=e[r],h=e[(r+1)%4],d=f[0]+.042*(u[0]-f[0]),m=f[1]+.042*(u[1]-f[1]);r===0?o.moveTo(d,m):o.lineTo(d,m),o.quadraticCurveTo(f[0],f[1],f[0]+.042*(h[0]-f[0]),f[1]+.042*(h[1]-f[1]))}o.closePath()}function $3(o,e,i){const[r,u,,f]=i;function h(p,v){const _=(1-p-v)*r[3],S=p*u[3],E=v*f[3],b=_+S+E;return[(_*r[0]+S*u[0]+E*f[0])/b,(_*r[1]+S*u[1]+E*f[1])/b]}const d=Array.from({length:3},(p,v)=>[0,.5,1].map(_=>h(_,v/2))),m=e.width/2;for(let p=0;p<2;p++)for(let v=0;v<2;v++){const _=d[p][v],S=d[p][v+1],E=d[p+1][v],b=d[p+1][v+1];for(const w of[!1,!0]){const x=w?b:_,M=w?E:S,N=w?S:E;o.save(),o.beginPath(),o.moveTo(...x),o.lineTo(...M),o.lineTo(...N),o.closePath(),o.clip(),o.transform(M[0]-x[0],M[1]-x[1],N[0]-x[0],N[1]-x[1],x[0],x[1]),w&&(o.translate(1,1),o.scale(-1,-1)),o.drawImage(e,v*m,p*m,m,m,0,0,1,1),o.restore()}}}function tC(o){const e=o.getContext("2d"),i=new ot(-.4,1,.65).normalize(),r=.465,u=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]].map(p=>p.map(v=>new ot(...v)));let f,h,d;function m(p,v){p.applyMatrix4(v.matrixWorldInverse);const _=-p.z,S=p.applyMatrix4(v.projectionMatrix);return[(S.x+1)*f/2,(1-S.y)*h/2,S.z,_]}return{domElement:o,setSize(p,v){f=p,h=v,d=Math.min(1.5,devicePixelRatio),o.width=f*d,o.height=h*d},render(p,v){e.setTransform(d,0,0,d,0,0),e.clearRect(0,0,f,h),p.updateMatrixWorld(!0);const _=m(new ot(.12,-2.25,0),v);e.save(),e.translate(_[0],_[1]),e.scale(h*.32,h*.065);const S=e.createRadialGradient(0,0,0,0,0,1);S.addColorStop(0,"#33352f3d"),S.addColorStop(1,"#33352f00"),e.fillStyle=S,e.fillRect(-1,-1,2,2),e.restore();const E=[];p.traverse(b=>{b.userData.block&&u.forEach(([w,x,M],N)=>{const z=w.clone().multiplyScalar(r),L=z.clone().applyMatrix4(b.matrixWorld),P=w.clone().transformDirection(b.matrixWorld);if(P.dot(v.position.clone().sub(L))<=0)return;const O=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([y,C])=>m(z.clone().addScaledVector(x,y*r).addScaledVector(M,C*r).applyMatrix4(b.matrixWorld),v));E.push({pts:O,z:m(L,v)[2],mat:b.material[N],base:b.material[0].color,shade:Math.max(0,.26-.24*P.dot(i))})})}),E.sort((b,w)=>w.z-b.z);for(const{pts:b,mat:w,base:x,shade:M}of E)e.save(),RS(e,b),e.clip(),e.fillStyle="#"+x.getHexString(),e.fill(),w.map&&$3(e,w.map.image,b),RS(e,b),e.fillStyle="rgba(30,36,44,"+M+")",e.fill(),e.strokeStyle="rgba(255,255,255,.32)",e.lineWidth=1,e.stroke(),e.restore()},dispose(){}}}const Dx=(o,e,i)=>`M${o-i} ${e}a${i} ${i} 0 1 1 ${i*2} 0a${i} ${i} 0 1 1 ${-i*2} 0Z`,Al=o=>Dx(24,24,o),Nx=[{stroke:Al(17),fill:Al(3)},{stroke:"M24 7 41 24 24 41 7 24Z"},{stroke:"M13 24h22 M24 13v22"},{stroke:Al(17)+" "+Al(7)},{fill:[[24,14],[34,24],[24,34],[14,24]].map(([o,e])=>Dx(o,e,2.4)).join(" ")},{stroke:"M11 8H37Q40 8 40 11V37Q40 40 37 40H11Q8 40 8 37V11Q8 8 11 8Z",fill:Al(3)}],CS={roughness:.48,metalness:.025,clearcoat:.14,clearcoatRoughness:.35,envMapIntensity:.48},Rl=128;function wS(o,e,i){const r=document.createElement("canvas");r.width=r.height=Rl;const u=r.getContext("2d");u.fillStyle=e,u.fillRect(0,0,Rl,Rl),u.translate(Rl/2,Rl/2),u.scale(1.16,1.16),u.translate(-24,-24),u.strokeStyle=u.fillStyle=i,u.lineWidth=2.2,u.lineCap=u.lineJoin="round",o.stroke&&u.stroke(new Path2D(o.stroke)),o.fill&&u.fill(new Path2D(o.fill));const f=new hx(r);return f.anisotropy=4,f}function eC(){const o=new jv({...CS,color:"#ddd9d1"}),e=new Map;function i(r){if(!e.has(r)){const u=Nx[r],f=wS(u,"#e9e5dc","#625d54");f.colorSpace=mi;const h=wS(u,"#bdbdbd","#555555"),d=new jv({...CS,name:String(r),map:f,bumpMap:h,bumpScale:.012});e.set(r,d)}return e.get(r)}return{shell:o,engraving:i,dispose(){o.dispose();for(const r of e.values())r.map.dispose(),r.bumpMap.dispose(),r.dispose()}}}const Ol=["Мелодия","Бас","Барабаны"],Qr=8,Gp=3,Vp=[[1,0,3,0,4,0,2,0],[0,3,0,1,0,4,0,2],[4,3,0,0,1,0,0,2],[1,3,0,3,2,0,3,0],[1,0,3,0,2,3,0,3],[0,1,3,0,2,0,3,3]],nC=[0,1,2,1,2,0,3,4,5],Ux=Array.from({length:Vp.length},(o,e)=>nC.map(i=>(i+e)%Vp.length)),iC=Ux[0].reduce((o,e,i)=>{const r=Math.floor(i/Gp);return(o[r]??=[]).push({row:r,col:i%Gp,key:"initial-"+i,pattern:e}),o},[]);function DS(o,e){return{level:e?.level??100,octave:e?.octave??0,steps:o}}function cm(o){return o?(o-1)%3+1:0}function aC(o){return o.map((e,i)=>({x:(i+.5)/Qr,y:e?.75-(e-1)*.1:.81,note:e}))}const Pl={disco:{name:"Диско",color:"#eaa0ee",wave:"sawtooth",scale:[0,3,5,7,10,12],cut:1750,attack:.008,tail:.5,echo:.1,space:.18,octave:12,layer:.14},noir:{name:"Джаз-нуар",color:"#e5b67f",wave:"triangle",scale:[0,3,5,6,7,10],cut:1300,attack:.015,tail:1.32,echo:.14,space:.23,octave:7,layer:.21,swing:.17},floral:{name:"Флоральный эмбиент",color:"#f5e0f4",wave:"sine",scale:[0,2,4,7,9,12],cut:2800,attack:.19,tail:2.45,echo:.37,space:.39,octave:12,layer:.28},electro:{name:"Электро",color:"#79e9fc",wave:"square",scale:[0,2,3,7,8,12],cut:1950,attack:.003,tail:.29,echo:.1,space:.115,octave:12,layer:.12},dub:{name:"Даб",color:"#f9cc91",wave:"triangle",scale:[0,2,3,7,10,12],cut:940,attack:.012,tail:.58,echo:.48,space:.46,octave:12,layer:.16,swing:.09},lunar:{name:"Лунная соната",color:"#bbccff",wave:"sine",scale:[0,2,3,7,8,12],cut:3600,attack:.025,tail:1.72,echo:.25,space:.34,octave:19,layer:.3}};function rC(o){let e=-1/0,i=0,r=0,u=0,f=0,h=0,d=!1,m=!1,p=null;return function(_,S,E){const b=Math.max(Math.abs(_),Math.abs(S));if(!b)return;const w=Math.abs(_)>=Math.abs(S)?_>0?"left":"right":S>0?"up":"down",x=E-e,M=["left","right"].includes(w)===["left","right"].includes(p),N=d&&w!==p&&b>=6&&(M||Math.min(Math.abs(_),Math.abs(S))<b*.65),z=d&&m&&b>=6&&b>h*1.6&&b-h>3;if((x>140||N||z)&&(r=0,u=0,f=0,d=!1,m=!1,i=E,p=w),d&&E-i>80&&b<f*.65&&(m=!0),f=Math.max(f,b),h=b,e=E,d)return;r+=_,u+=S;const L=Math.max(Math.abs(r),Math.abs(u));if(L<48)return;d=!0,p=Math.abs(r)>=Math.abs(u)?r>0?"left":"right":u>0?"up":"down";const P=L/Math.max(16,E-i+16),O=Math.round(Math.max(150,530/(1+P*.55)));o(p,O)}}const Xp=["x","y","z"],uo={x:new ot(1,0,0),y:new ot(0,1,0),z:new ot(0,0,1)},co=Math.PI/2,NS=[{axis:"x",sign:1,face:3,row:o=>1-o.y,col:o=>1-o.z},{axis:"x",sign:-1,face:1,row:o=>1-o.y,col:o=>1+o.z},{axis:"y",sign:1,face:4,row:o=>1+o.z,col:o=>1+o.x},{axis:"y",sign:-1,face:5,row:o=>1-o.z,col:o=>1+o.x},{axis:"z",sign:1,face:0,row:o=>1-o.y,col:o=>1+o.x},{axis:"z",sign:-1,face:2,row:o=>1-o.y,col:o=>1-o.x}],kp=o=>o*o*(3-2*o),sC={z1:"disco",x1:"noir",y1:"floral","x-1":"electro","y-1":"dub","z-1":"lunar"},oC=new Pa,US={left:["y",-1],right:["y",1],up:["x",1],down:["x",-1]};function lC(o){return o<=.79?kp(o/.79)*1.037:1+.037*(1-kp((o-.79)/.21))}function uC(o){const e=o-1;return 1+2.02*e**3+1.02*e**2}const LS=104,cC=2.2,Kr=.93;function OS(o,e,i,r){const u=new e1(e,i);return u.position.set(...r),o.add(u),u}function Pc(o){return Xp.reduce((e,i)=>Math.abs(o[i])>Math.abs(o[e])?i:e,"x")}function fC(o,e){const i=document.createElement("canvas"),r=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}),u=r?new J3({canvas:i,context:r,alpha:!0,antialias:!0}):tC(i);r&&(u.setPixelRatio(Math.min(devicePixelRatio,1.7)),u.shadowMap.enabled=!0,u.shadowMap.type=Dl,u.toneMapping=Zp,u.toneMappingExposure=.91);const f=u.domElement;f.setAttribute("aria-label","Куб из 27 парящих блоков"),o.appendChild(f);const h=new rx,d=new ho;h.add(d);let m;if(r){const J=new j3,Ut=new Vl(u);m=Ut.fromScene(J,.04),h.environment=m.texture,Ut.dispose(),J.dispose()}const p=new Di(LS,1,.06,80),v=OS(h,16774372,2.35,[-4.5,8,4.5]);v.castShadow=!0,v.shadow.mapSize.set(1024,1024),Object.assign(v.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:22}),v.shadow.normalBias=.026,v.shadow.bias=-3e-4;const _=OS(h,13621759,.8,[5,2,-4]);h.add(new JT(16775923,11052206,.34));const S=document.createElement("canvas");S.width=S.height=256;const E=S.getContext("2d"),b=E.createRadialGradient(128,128,2,128,128,124);b.addColorStop(0,"rgba(41,40,56,.32)"),b.addColorStop(.45,"rgba(49,47,58,.17)"),b.addColorStop(1,"rgba(54,55,65,0)"),E.fillStyle=b,E.fillRect(0,0,256,256);const w=new hx(S),x=new Nn(new kl(5.2,4.15),new ux({map:w,transparent:!0,depthWrite:!1}));x.rotation.x=-co,x.position.set(.18,-2.18,.04),h.add(x);const M=new um(Kr,Kr,Kr,4,.061),N=eC(),z=[];for(let J=1;J>=-1;J--)for(let Ut=1;Ut>=-1;Ut--)for(let Dt=-1;Dt<=1;Dt++){const At=new ot(Dt,J,Ut),U=z.length,T=new Nn(M,NS.map(()=>N.shell)),$=NS.map(({axis:bt,sign:gt,face:Nt,row:Pt,col:dt},mt)=>{if(At[bt]!==gt)return null;const Ot=Ux[Nt][Pt(At)*3+dt(At)],B=U+":"+bt+gt;return T.material[mt]=N.engraving(Ot),{key:B,pattern:Ot}});T.userData.block=!0,T.castShadow=T.receiveShadow=!0,d.add(T),z.push({mesh:T,grid:At,sides:$,index:U})}const L=matchMedia("(prefers-reduced-motion: reduce)").matches;let P=oC.clone(),O=null,y=null,C;const tt=uo.z.clone(),X=new ot,Y=new Pa,at=new ye(Pl.disco.color);let ft=1.17,k=1.17,W=null,F=null,H=0,ct=0,et=null;const ut=[],St=[],Wt=new Pa,ae=new i1,D=new Ce;function j(){const J=(ft+Kr/2)*cC;p.position.set(0,0,J),p.lookAt(0,0,0),p.updateMatrixWorld()}const vt=o.parentElement.style;let Et;function Tt(){Et=ft;const J=ft+Kr/2,Ut=o.clientHeight*p.projectionMatrix.elements[5]/(2*(p.position.z-J));vt.setProperty("--face-width",(2*ft+Kr)*Ut+"px"),vt.setProperty("--face-row",ft*Ut+"px"),vt.setProperty("--row-height",Kr*Ut+"px")}function Ht(){const J=o.clientWidth,Ut=o.clientHeight;if(!J||!Ut)return;p.aspect=J/Ut,p.zoom=J<570?.84:.94;const Dt=Zs.degToRad(LS/2);p.fov=Zs.radToDeg(2*Math.atan(Math.tan(Dt)/Math.min(1,p.aspect))),p.updateProjectionMatrix(),u.setSize(J,Ut,!1),j(),Tt()}const ne=new ResizeObserver(Ht);ne.observe(o),Ht();function yt(){Y.copy(P).invert(),tt.copy(uo.z).applyQuaternion(Y).round();const J=Pc(tt),Ut=sC[J+tt[J]],Dt=Array.from({length:3},()=>Array(3));C=new Map;for(const At of z){const U=At.grid.clone().applyQuaternion(P).round();if(U.z!==1)continue;const T=tt.clone().applyQuaternion(At.mesh.quaternion.clone().invert()).round(),$=Pc(T),bt=At.sides[Xp.indexOf($)*2+(T[$]<0?1:0)],gt=1-U.y,Nt=U.x+1,Pt={...bt,row:gt,col:Nt};C.set(At.mesh,Pt),Dt[gt][Nt]=Pt}at.set(Pl[Ut].color),e.onScore(Dt,ut.length,Ut)}function Gt(J,Ut=530){if(W||O||F||St.length)return;const[Dt,At]=US[J];O={from:P.clone(),axis:Dt,angle:(Dt==="x"?-At:At)*co,start:performance.now(),duration:Ut},e.onBusy(!0)}const xe=rC((J,Ut)=>{W||F||St.length||(O?y={direction:J,duration:Ut}:Gt(J,Ut))});function Rt(J){if(J.ctrlKey||J.metaKey||!J.deltaX&&!J.deltaY)return;J.preventDefault();const Ut=J.deltaMode===1?16:J.deltaMode===2?o.clientHeight:1;xe(J.deltaX*Ut,J.deltaY*Ut,performance.now())}o.addEventListener("wheel",Rt,{passive:!1});function Zt(J,Ut,Dt){const[At,U]=US[Dt];X.copy(uo[At]).applyQuaternion(Y).round();const T=Pc(X),$=X[T]*(At==="x"?Ut-1:1-J);return je(T,$,U*X[T])}function oe(J){const Ut=new ho;d.add(Ut);const Dt=z.filter(At=>At.grid[J.axis]===J.layer);for(const At of Dt)At.mesh.position.copy(At.grid).multiplyScalar(ft),Ut.attach(At.mesh);W={...J,pivot:Ut,group:Dt,angle:0,from:0,to:null,start:0,duration:0}}function he(J,Ut=!0){W.from=W.angle,W.to=J,W.start=performance.now(),W.duration=L?45:Math.max(185,Math.abs(J-W.angle)*236),W.remember=Ut}function ie(){const J=W,Ut=J.to;J.pivot.rotation[J.axis]=Ut,J.pivot.updateMatrixWorld(!0);for(const Dt of J.group)d.attach(Dt.mesh),Dt.grid.applyAxisAngle(uo[J.axis],Ut).round(),Dt.mesh.quaternion.normalize(),Dt.mesh.position.copy(Dt.grid).multiplyScalar(ft);d.remove(J.pivot),Ut&&J.remember&&ut.push({axis:J.axis,layer:J.layer,dir:Math.sign(Ut)}),W=null,Ut&&yt(),e.onBusy(St.length>0)}function je(J,Ut,Dt,At=!0){return O||W||F||St.length?!1:(oe({axis:J,layer:Ut}),e.onBusy(!0),he(Dt*co,At),!0)}function Ye(){if(O||W||F||St.length)return;let J;for(let Ut=0;Ut<4;Ut++){const Dt=Xp.filter(U=>U!==J),At=Dt[Math.floor(Math.random()*Dt.length)];St.push({axis:At,layer:Math.floor(Math.random()*3)-1,dir:Math.random()<.5?1:-1}),J=At}e.onBusy(!0)}function nn(J){const Ut=f.getBoundingClientRect();D.set((J.clientX-Ut.left)/Ut.width*2-1,1-(J.clientY-Ut.top)/Ut.height*2),ae.setFromCamera(D,p);const Dt=ae.intersectObjects(z.map(At=>At.mesh),!1)[0];return C.get(Dt?.object)}function Sn(J){if(O||F||W||St.length||J.button!==0)return;const Ut=nn(J);Ut&&(F={id:J.pointerId,x:J.clientX,y:J.clientY,cell:Ut,moved:!1},f.setPointerCapture(J.pointerId))}function xn(J){if(!F){f.style.cursor=!O&&nn(J)?"grab":"default";return}if(F.id!==J.pointerId)return;const Ut=J.clientX-F.x,Dt=J.clientY-F.y;if(Math.hypot(Ut,Dt)<6&&!F.moved)return;if(F.moved=!0,!W){F.horizontal=Math.abs(Ut)>=Math.abs(Dt);const U=F.horizontal?"y":"x";X.copy(uo[U]).applyQuaternion(Y).round();const T=Pc(X);F.sign=X[T];const $=F.sign*(F.horizontal?1-F.cell.row:F.cell.col-1);oe({axis:T,layer:$}),e.onBusy(!0),o.classList.add("dragging")}const At=F.horizontal?Ut:Dt;W.angle=Zs.clamp(At/(Math.min(f.clientWidth,f.clientHeight)*.29),-1,1)*co*F.sign,W.pivot.rotation[W.axis]=W.angle}function q(J,Ut=!1){if(!F||J.pointerId!==F.id)return;const{cell:Dt,moved:At}=F;W&&he(Ut||Math.abs(W.angle)<.14?0:Math.sign(W.angle)*co),F=null,o.classList.remove("dragging"),f.hasPointerCapture(J.pointerId)&&f.releasePointerCapture(J.pointerId),!At&&!Ut&&e.onSelect(Dt)}const bn=J=>q(J),Pe=J=>q(J,!0);f.addEventListener("pointerdown",Sn),f.addEventListener("pointermove",xn),f.addEventListener("pointerup",bn),f.addEventListener("pointercancel",Pe),f.addEventListener("lostpointercapture",Pe);function ze(J){if(ct=requestAnimationFrame(ze),document.hidden)return;const Ut=Math.min(.06,(J-H)/1e3);H=J;const Dt=1-Math.exp(-Ut*12);if(ft+=(k-ft)*Dt,O){const At=Zs.clamp((J-O.start)/(L?60:O.duration),0,1),U=O.angle*(L?At:lC(At));if(Wt.setFromAxisAngle(uo[O.axis],U),d.quaternion.copy(O.from).premultiply(Wt),At===1)if(P.copy(d.quaternion).normalize(),O=null,yt(),y){const T=y;y=null,Gt(T.direction,T.duration)}else e.onBusy(!1)}if(j(),Math.abs(ft-Et)>5e-4&&Tt(),_.color.lerp(at,Dt*.3),!W&&St.length){const At=St.shift();oe(At),he(At.dir*co)}if(W&&W.to!==null){const At=Math.min(1,(J-W.start)/W.duration),U=Math.max(0,At),T=L||!W.to?kp(U):uC(U);W.angle=Zs.lerp(W.from,W.to,T),W.pivot.rotation[W.axis]=W.angle,At>=1&&ie()}for(const At of z){if(At.mesh.parent!==d)continue;At.mesh.position.copy(At.grid).multiplyScalar(ft),L||(At.mesh.position.y+=Math.sin(J*86e-5+At.index*1.78)*.019,At.mesh.position.x+=Math.sin(J*6e-4+At.index*1.42)*.008);const U=C.get(At.mesh),$=et&&U&&et.row===U.row&&et.col===U.col?1.065:1;At.mesh.scale.setScalar(Zs.lerp(At.mesh.scale.x,$,Dt))}L||(d.position.y=Math.sin(J*7e-4)*.032),u.render(h,p)}return yt(),ct=requestAnimationFrame(ze),{rotate:Gt,moveScreen:Zt,shuffle:Ye,setFocus(J){et=J},undo(){if(O||W||F||St.length||!ut.length)return;const J=ut.pop();je(J.axis,J.layer,-J.dir,!1)},setSpread(J){k=1.02+J*.0043},dispose(){cancelAnimationFrame(ct),ne.disconnect(),o.removeEventListener("wheel",Rt),f.remove(),M.dispose(),N.dispose(),w.dispose(),x.material.dispose(),x.geometry.dispose(),v.shadow.map?.dispose(),m?.dispose(),u.dispose()}}}class hC{constructor(){const e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.gain.value=.54,this.master.connect(e.createDynamicsCompressor()).connect(e.destination),this.echo=e.createDelay(),this.wet=e.createGain(),this.echo.connect(this.wet).connect(this.master),this.noise=e.createBuffer(1,Math.ceil(e.sampleRate*.25),e.sampleRate);const i=this.noise.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;this.lanes=Array.from({length:3},()=>{const r=e.createGain();return r.connect(this.master),r}),this.lanes[0].connect(this.echo),this.timer=null,this.frames=new Set,this.sequenceNotes=new Set,this.setMode("disco")}async wake(){await this.ctx.resume()}mute(e){this.lanes.forEach((i,r)=>i.gain.setTargetAtTime(e[r]?0:1,this.ctx.currentTime,.015))}setMode(e,i=this.ctx.currentTime){if(this.mode===e)return;this.mode=e;const r=Pl[e];this.echo.delayTime.setTargetAtTime(r.space,i,.095),this.wet.gain.setTargetAtTime(r.echo,i,.09)}note(e,i,r,u,f,h,d=!1){if(!i)return;const m=this.ctx,p=Pl[h],v=m.createGain(),_=[],S=[v],E=f.level/100;if(!E)return;let b=.008,w,x;const M=(L,P,O)=>{const y=m.createOscillator();return y.type=L,y.frequency.value=P,y.connect(O),_.push(y),y};if(e===2){const L=cm(i);if(w=[0,.18,.055,.14][L],x=[0,.43,.1,.18][L],L===1){const P=M("sine",142,v);P.frequency.setValueAtTime(142,r),P.frequency.exponentialRampToValueAtTime(46,r+.13)}else{const P=m.createBufferSource(),O=m.createBiquadFilter();P.buffer=this.noise,O.type="highpass",O.frequency.value=L===2?6900:1650,P.connect(O).connect(v),_.push(P),S.push(O)}}else{const L=(e===0?261.626:65.406)*2**((p.scale[i-1]+f.octave*12)/12);if(e===0){const P=m.createBiquadFilter(),O=m.createGain();P.type="lowpass",P.frequency.setValueAtTime(p.cut,r),P.frequency.setTargetAtTime(p.cut*.54,r+Math.min(.075,p.attack),.075),P.Q.value=h==="disco"?2.25:.6,P.connect(v),O.gain.value=p.layer,O.connect(P),M(p.wave,L,P),M("sine",L*2**(p.octave/12),O).detune.value=5,S.push(P,O),w=Math.max(p.attack+.09,u*p.tail),b=p.attack,x=h==="electro"?.18:.27}else M("triangle",L,v),w=u*.88,x=.31}v.gain.setValueAtTime(1e-4,r),v.gain.exponentialRampToValueAtTime(Math.max(2e-4,x*E),r+b),v.gain.exponentialRampToValueAtTime(1e-4,r+w),v.connect(this.lanes[e]);const N=()=>{v.disconnect(),_.forEach(L=>L.stop())};d&&this.sequenceNotes.add(N);let z=_.length;for(const L of _)L.onended=()=>{L.disconnect(),--z===0&&(S.forEach(P=>P.disconnect()),this.sequenceNotes.delete(N))},L.start(r),L.stop(r+w+.012)}preview(e,i,r,u){this.timer||this.setMode(u);const f=30/r,h=this.ctx.currentTime+.012;i.steps.forEach((d,m)=>this.note(e,d,h+m*f,f,i,u))}start(e,i){this.stop();let r=this.ctx.currentTime+.045;this.next=e().phrase*Qr;let u;const f=()=>{const h=this.ctx.currentTime;for(r<h-.095&&(r=h+.025);r<h+(this.next%Qr===0?.036:.095);){const d=e(),m=this.next%Qr;m===0&&(this.requestedPhrase!=null&&(this.next=this.requestedPhrase*Qr),this.requestedPhrase=null,u={score:d.score,mode:d.mode,phrase:Math.floor(this.next/Qr)},this.setMode(u.mode,r));const{score:p,mode:v,phrase:_}=u,S=30/d.tempo,E=S*(Pl[v].swing||0)*(m%2),b=r+E;for(let x=0;x<3;x++){const M=p[x][_];d.muted[x]||this.note(x,M.steps[m],b,S,M,v,!0)}const w=setTimeout(()=>{this.frames.delete(w),i(_,m,p)},Math.max(0,(b-this.ctx.currentTime)*1e3));this.frames.add(w),r+=S,this.next=(this.next+1)%(Gp*Qr)}};f(),this.timer=setInterval(f,16)}jump(e){this.requestedPhrase=e}stop(){clearInterval(this.timer),this.timer=null,this.requestedPhrase=null,this.frames.forEach(clearTimeout),this.frames.clear(),this.sequenceNotes.forEach(e=>e()),this.sequenceNotes.clear()}dispose(){this.stop(),this.ctx.close()}}const dC={shuffle:"M3 6h3c5 0 6 12 11 12h4m-4-4 4 4-4 4 M3 18h3c2.5 0 4-3.2 5-5 M13 8c1-1.4 2-2 4-2h4m-4-4 4 4-4 4",undo:"M9 4 4 9l5 5 M5 9h9a6 6 0 0 1 0 12",play:"m8 5 11 7-11 7z",stop:"M6 6h12v12H6z",plus:"M5 12h14 M12 5v14",minus:"M5 12h14",close:"m6 6 12 12m0-12L6 18",sound:"m3 10 4 0 5-5v14l-5-5H3z M16 8a6 6 0 0 1 0 8",mute:"M5 5l14 14 M3 10h4l5-5v8 M12 16v3l-5-5H3z",left:"m14 6-6 6 6 6",right:"m10 6 6 6-6 6",up:"m6 14 6-6 6 6",down:"m6 10 6 6 6-6"};function aa({name:o,size:e=18}){return wt.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:["play","stop"].includes(o)?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.55",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},wt.createElement("path",{d:dC[o]}))}function Lx({pattern:o}){const{stroke:e,fill:i}=Nx[o];return wt.createElement("svg",{className:"engraving-symbol",viewBox:"0 0 48 48","aria-hidden":"true"},e&&wt.createElement("path",{d:e,fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"}),i&&wt.createElement("path",{d:i,fill:"currentColor"}))}function pC({part:o,row:e,step:i}){const r=e===2?["пауза","бочка","хэт","малый барабан"]:["пауза","I","II","III","IV","V","VI"],u=o.steps.map(f=>r[e===2?cm(f):f]).join(", ");return wt.createElement("svg",{className:"part-glyph",viewBox:"0 0 96 18",role:"img","aria-label":Ol[e]+". "+u,"data-steps":o.steps.join(",")},wt.createElement("path",{d:"M4 14.6H92",fill:"none",stroke:"currentColor",opacity:".2"}),i>=0&&wt.createElement("rect",{className:"step-cursor",x:i*12+1,y:"1",width:"10",height:"16",rx:"3"}),aC(o.steps).map(({x:f,y:h,note:d},m)=>wt.createElement("rect",{key:m,x:96*f-2,y:18*h-2,width:"4",height:"4",rx:"1",fill:"currentColor",opacity:d?1:.22})))}const Ox=o=>String(o+1).padStart(2,"0"),mC={up:"Вверх",left:"Влево",right:"Вправо",down:"Вниз"};function gC({dialog:o,cell:e,part:i,change:r,changeStep:u,preview:f,onClose:h}){const d=i?.steps.map(m=>e.row===2?cm(m):m);return wt.createElement("dialog",{ref:o,className:"part-editor","aria-labelledby":"part-name",onClose:h,onClick:m=>{m.target===o.current&&o.current.close()}},e&&wt.createElement("article",null,wt.createElement("div",{className:"guide-title"},wt.createElement("h2",{id:"part-name"},Ol[e.row]," ",wt.createElement("small",null,"· Фраза ",Ox(e.col))),wt.createElement("button",{onClick:()=>o.current.close(),"aria-label":"Закрыть редактор"},wt.createElement(aa,{name:"close"}))),wt.createElement("p",{className:"editor-pattern"},wt.createElement(Lx,{pattern:e.pattern}),"Правка шагов действует на все грани с этим знаком."),wt.createElement("fieldset",null,wt.createElement("legend",null,"Восемь шагов"),wt.createElement("div",{className:"editor-steps"},d.map((m,p)=>wt.createElement("label",{key:p},wt.createElement("span",null,p+1),wt.createElement("select",{value:m,"aria-label":"Шаг "+(p+1),onChange:v=>u(p,Number(v.target.value))},wt.createElement("option",{value:0},"—"),(e.row===2?["Бочка","Хэт","Малый"]:["I","II","III","IV","V","VI"]).map((v,_)=>wt.createElement("option",{key:v,value:_+1},v))))))),wt.createElement("div",{className:"editor-level"},wt.createElement("label",{htmlFor:"part-level"},"Громкость"),wt.createElement("output",{htmlFor:"part-level"},i.level,"%"),wt.createElement("input",{id:"part-level",type:"range",min:"0",max:"100",value:i.level,onChange:m=>r({level:+m.target.value})})),e.row!==2&&wt.createElement("label",{className:"editor-field"},"Октава",wt.createElement("select",{value:i.octave,onChange:m=>r({octave:+m.target.value})},wt.createElement("option",{value:-1},"Ниже"),wt.createElement("option",{value:0},"Исходная"),wt.createElement("option",{value:1},"Выше"))),wt.createElement("div",{className:"editor-actions"},wt.createElement("button",{className:"preview-part",onClick:f},wt.createElement(aa,{name:"play",size:15}),"Прослушать"),wt.createElement("button",{className:"start",onClick:()=>o.current.close()},"Готово"))))}function _C(){const[o,e]=Ke.useState(iC),[i,r]=Ke.useState(0),[u,f]=Ke.useState(!1),[h,d]=Ke.useState("disco"),[m,p]=Ke.useState(96),[v,_]=Ke.useState([!1,!1,!1]),[S,E]=Ke.useState(!1),[b,w]=Ke.useState(0),[x,M]=Ke.useState(null),[N,z]=Ke.useState(""),[L,P]=Ke.useState({row:0,col:0}),[O,y]=Ke.useState(!1),[C,tt]=Ke.useState(null),[X,Y]=Ke.useState({}),[at,ft]=Ke.useState(Vp),k=Ke.useRef(null),W=Ke.useRef(null),F=Ke.useRef(null),H=Ke.useRef(null),ct=Ke.useRef(null),et=Ke.useRef({}),ut=Ke.useRef(!1),St=Ke.useRef(0),Wt=Ke.useMemo(()=>o.map(Rt=>Rt.map(Zt=>DS(at[Zt.pattern],X[Zt.key]))),[o,X,at]),ae=x?.score===Wt?x.step:-1,D=C&&DS(at[C.pattern],X[C.key]);et.current={score:Wt,tempo:m,muted:v,phrase:b,mode:h},Ke.useEffect(()=>{C&&!ct.current.open&&ct.current.showModal()},[C]),Ke.useEffect(()=>{try{const Rt=fC(k.current,{onScore:(Zt,oe,he)=>{e(Zt),r(oe),d(he)},onBusy:f,onSelect:ne});W.current=Rt,Rt.setSpread(38),y(!0)}catch(Rt){console.error(Rt),z("Не удалось открыть 3D-сцену. Попробуйте обновить страницу.")}return()=>{W.current?.dispose(),F.current?.dispose()}},[]);async function j(){return F.current??=new hC,await F.current.wake(),F.current.mute(et.current.muted),F.current}async function vt(){const Rt=++St.current;if(ut.current){ut.current=!1,F.current?.stop(),E(!1),M(null);return}ut.current=!0;try{const Zt=await j();if(St.current!==Rt)return;E(!0),Zt.start(()=>et.current,(oe,he,ie)=>{w(oe),M({step:he,score:ie})})}catch{ut.current=!1,E(!1),z("Браузеру не удалось включить звук.")}}function Et(Rt){p(Math.max(50,Math.min(180,Rt)))}function Tt(Rt){_(Zt=>{const oe=Zt.map((he,ie)=>Rt===ie?!he:he);return F.current?.mute(oe),oe})}function Ht(Rt){F.current?.timer?F.current.jump(Rt):w(Rt)}function ne(Rt){P({row:Rt.row,col:Rt.col}),tt(Rt),W.current?.setFocus(Rt)}function yt(Rt){Y(Zt=>({...Zt,[C.key]:{...Zt[C.key],...Rt}}))}function Gt(Rt,Zt){ft(oe=>oe.map((he,ie)=>ie===C.pattern?he.map((je,Ye)=>Ye===Rt?Zt:je):he))}async function xe(){try{(await j()).preview(C.row,D,m,h)}catch{z("Не удалось воспроизвести фрагмент.")}}return Ke.useEffect(()=>{const Rt=Zt=>{H.current?.open||ct.current?.open||Zt.repeat||Zt.metaKey||Zt.ctrlKey||Zt.altKey||["INPUT","BUTTON","SELECT"].includes(Zt.target.tagName)||(Zt.code==="Space"&&(Zt.preventDefault(),vt()),/^[1-3]$/.test(Zt.key)&&Ht(Number(Zt.key)-1),Zt.code==="KeyZ"&&W.current?.undo(),Zt.key==="?"&&H.current?.showModal())};return window.addEventListener("keydown",Rt),()=>window.removeEventListener("keydown",Rt)},[]),wt.createElement("main",{"data-mode":h},wt.createElement("section",{className:"studio","aria-label":"Куб и партитура","data-turning":u},wt.createElement("section",{className:"viewport","aria-label":"Интерактивная 3D-сцена"},wt.createElement("div",{ref:k,className:"scene",tabIndex:"0",role:"group","aria-label":"Куб. Свайп двумя пальцами по тачпаду или стрелки меняют грань, Shift и стрелка поворачивают слой, Enter открывает партию",onKeyDown:Rt=>{const Zt={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"}[Rt.key];Rt.key==="Enter"&&(Rt.preventDefault(),ne(o[L.row][L.col])),Zt&&(Rt.preventDefault(),Rt.shiftKey?W.current?.moveScreen(L.row,L.col,Zt):W.current?.rotate(Zt))}},wt.createElement("div",{className:"row-bands","aria-hidden":"true"},Ol.map((Rt,Zt)=>wt.createElement("i",{key:Rt,className:"r"+Zt})))),wt.createElement("div",{className:"face-controls","aria-label":"Поворот всего куба"},Object.entries(mC).map(([Rt,Zt])=>wt.createElement("button",{key:Rt,className:"face-arrow "+Rt,type:"button","aria-label":"Повернуть куб "+Zt.toLowerCase(),title:Zt,"aria-disabled":u||!O,onClick:()=>W.current?.rotate(Rt)},wt.createElement(aa,{name:Rt,size:22})))),!O&&!N&&wt.createElement("div",{className:"loading"},"Собираем куб…"),wt.createElement("div",{className:"scene-bottom"},wt.createElement("div",{className:"edits"},wt.createElement("button",{className:"undo",disabled:u||i===0,onClick:()=>W.current?.undo(),"aria-label":"Отменить поворот",title:"Отменить поворот · Z"},wt.createElement(aa,{name:"undo",size:16})),wt.createElement("button",{disabled:u,onClick:()=>W.current?.shuffle(),"aria-label":"Перемешать",title:"Перемешать"},wt.createElement(aa,{name:"shuffle",size:16}),wt.createElement("span",null,"Перемешать")))))),wt.createElement("footer",null,wt.createElement("div",{className:"transport"},wt.createElement("button",{className:"start "+(S?"playing":""),onClick:vt},wt.createElement(aa,{name:S?"stop":"play",size:18}),S?"Стоп":"Играть"),wt.createElement("div",{className:"tempo"},wt.createElement("span",{className:"caption"},"Темп"),wt.createElement("div",null,wt.createElement("button",{"aria-label":"Уменьшить темп",disabled:m<=50,onClick:()=>Et(m-1)},wt.createElement(aa,{name:"minus",size:13})),wt.createElement("output",null,m,wt.createElement("small",null," BPM")),wt.createElement("button",{"aria-label":"Увеличить темп",disabled:m>=180,onClick:()=>Et(m+1)},wt.createElement(aa,{name:"plus",size:13}))))),wt.createElement("div",{className:"sequence","aria-label":"Партитура видимой грани"},wt.createElement("div",{className:"track-labels"},Ol.map((Rt,Zt)=>wt.createElement("button",{key:Rt,type:"button",className:"track r"+Zt+(v[Zt]?" muted":""),"aria-pressed":!v[Zt],"aria-label":(v[Zt]?"Включить: ":"Заглушить: ")+Rt,onClick:()=>Tt(Zt)},wt.createElement("i",null),Rt))),[0,1,2].map(Rt=>wt.createElement("button",{key:Rt,"aria-pressed":Rt===b,"aria-label":"Начать с фразы "+(Rt+1),className:"phrase "+(Rt===b?"active":""),onClick:()=>Ht(Rt)},wt.createElement("span",{className:"ph-name"},wt.createElement("i",null),"Фраза ",Ox(Rt)),wt.createElement("span",{className:"mini-score"},Ol.map((Zt,oe)=>wt.createElement("span",{key:Zt,className:"r"+oe+(v[oe]?" muted":""),"data-sticker":o[oe][Rt].key},wt.createElement(Lx,{pattern:o[oe][Rt].pattern}),wt.createElement(pC,{row:oe,part:Wt[oe][Rt],step:Rt===b?ae:-1})))))))),N&&wt.createElement("div",{className:"error",role:"alert"},N,wt.createElement("button",{onClick:()=>z(""),"aria-label":"Закрыть"},wt.createElement(aa,{name:"close"}))),wt.createElement(gC,{dialog:ct,cell:C,part:D,change:yt,changeStep:Gt,preview:xe,onClose:()=>{tt(null),W.current?.setFocus(null)}}),wt.createElement("dialog",{ref:H,onClick:Rt=>{Rt.target===H.current&&H.current.close()},"aria-labelledby":"guide"},wt.createElement("article",null,wt.createElement("div",{className:"guide-title"},wt.createElement("h2",{id:"guide"},"Как играть"),wt.createElement("button",{onClick:()=>H.current.close(),"aria-label":"Закрыть"},wt.createElement(aa,{name:"close"}))),wt.createElement("p",null,"Передняя грань — ваша партитура. Три столбца звучат по очереди. В каждом одновременно играют мелодия, бас и барабаны. Поворот меняет партии со следующего такта."),wt.createElement("dl",null,wt.createElement("dt",null,"Сменить грань"),wt.createElement("dd",null,"Проведите двумя пальцами по тачпаду над кубом — влево, вправо, вверх или вниз. Один свайп поворачивает куб на четверть оборота. Чем быстрее жест, тем быстрее поворот. Также можно нажать стрелки вокруг куба. У каждой грани свой набор партий и тембр мелодии."),wt.createElement("dt",null,"Повернуть слой"),wt.createElement("dd",null,"Проведите по блоку горизонтально или вертикально. Ряд или столбец повернётся на четверть оборота."),wt.createElement("dt",null,"Настроить партию"),wt.createElement("dd",null,"Нажмите блок. Шесть рисунков повторяются на гранях. Правка шагов действует на все грани с тем же знаком. Громкость и октава задаются для каждой грани отдельно."),wt.createElement("dt",null,"Клавиатура"),wt.createElement("dd",null,"Пробел запускает музыку, 1–3 выбирают фразу, Z отменяет поворот слоя. В фокусе на кубе стрелки меняют грань, Shift со стрелкой поворачивает выбранный слой, Enter открывает партию.")))))}ME.createRoot(document.getElementById("root")).render(wt.createElement(_C,null));
