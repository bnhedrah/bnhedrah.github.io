var U={exports:{}},s={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q;function vt(){if(Q)return s;Q=1;var u=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),g=Symbol.for("react.consumer"),R=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),M=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),N=Symbol.for("react.view_transition"),C=Symbol.iterator;function p(t){return t===null||typeof t!="object"?null:(t=C&&t[C]||t["@@iterator"],typeof t=="function"?t:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m=Object.assign,x={};function _(t,e,o){this.props=t,this.context=e,this.refs=x,this.updater=o||E}_.prototype.isReactComponent={},_.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")},_.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function O(){}O.prototype=_.prototype;function j(t,e,o){this.props=t,this.context=e,this.refs=x,this.updater=o||E}var P=j.prototype=new O;P.constructor=j,m(P,_.prototype),P.isPureReactComponent=!0;var I=Array.isArray;function H(){}var a={H:null,A:null,T:null,S:null},K=Object.prototype.hasOwnProperty;function L(t,e,o){var r=o.ref;return{$$typeof:u,type:t,key:e,ref:r!==void 0?r:null,props:o}}function lt(t,e){return L(t.type,e,t.props)}function Y(t){return typeof t=="object"&&t!==null&&t.$$typeof===u}function dt(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(o){return e[o]})}var V=/\/+/g;function W(t,e){return typeof t=="object"&&t!==null&&t.key!=null?dt(""+t.key):e.toString(36)}function pt(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(H,H):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function $(t,e,o,r,i){var f=typeof t;(f==="undefined"||f==="boolean")&&(t=null);var l=!1;if(t===null)l=!0;else switch(f){case"bigint":case"string":case"number":l=!0;break;case"object":switch(t.$$typeof){case u:case n:l=!0;break;case z:return l=t._init,$(l(t._payload),e,o,r,i)}}if(l)return i=i(t),l=r===""?"."+W(t,0):r,I(i)?(o="",l!=null&&(o=l.replace(V,"$&/")+"/"),$(i,e,o,"",function(_t){return _t})):i!=null&&(Y(i)&&(i=lt(i,o+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(V,"$&/")+"/")+l)),e.push(i)),1;l=0;var v=r===""?".":r+":";if(I(t))for(var h=0;h<t.length;h++)r=t[h],f=v+W(r,h),l+=$(r,e,o,f,i);else if(h=p(t),typeof h=="function")for(t=h.call(t),h=0;!(r=t.next()).done;)r=r.value,f=v+W(r,h++),l+=$(r,e,o,f,i);else if(f==="object"){if(typeof t.then=="function")return $(pt(t),e,o,r,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return l}function D(t,e,o){if(t==null)return t;var r=[],i=0;return $(t,r,"","",function(f){return e.call(o,f,i++)}),r}function ht(t){if(t._status===-1){var e=t._result,o=e();o.then(function(r){(t._status===0||t._status===-1)&&(t._status=1,t._result=r,o.status===void 0&&(o.status="fulfilled",o.value=r))},function(r){(t._status===0||t._status===-1)&&(t._status=2,t._result=r,o.status===void 0&&(o.status="rejected",o.reason=r))}),t._status===-1&&(t._status=0,t._result=o)}if(t._status===1)return t._result.default;throw t._result}var G=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function X(t){var e=a.T,o={};o.types=e!==null?e.types:null,a.T=o;try{var r=t(),i=a.S;i!==null&&i(o,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(H,G)}catch(f){G(f)}finally{e!==null&&o.types!==null&&(e.types=o.types),a.T=e}}function Z(t){var e=a.T;if(e!==null){var o=e.types;o===null?e.types=[t]:o.indexOf(t)===-1&&o.push(t)}else X(Z.bind(null,t))}var yt={map:D,forEach:function(t,e,o){D(t,function(){e.apply(this,arguments)},o)},count:function(t){var e=0;return D(t,function(){e++}),e},toArray:function(t){return D(t,function(e){return e})||[]},only:function(t){if(!Y(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};return s.Activity=b,s.Children=yt,s.Component=_,s.Fragment=d,s.Profiler=w,s.PureComponent=j,s.StrictMode=c,s.Suspense=k,s.ViewTransition=N,s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,s.__COMPILER_RUNTIME={__proto__:null,c:function(t){return a.H.useMemoCache(t)}},s.addTransitionType=Z,s.cache=function(t){return function(){return t.apply(null,arguments)}},s.cacheSignal=function(){return null},s.cloneElement=function(t,e,o){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var r=m({},t.props),i=t.key;if(e!=null)for(f in e.key!==void 0&&(i=""+e.key),e)!K.call(e,f)||f==="key"||f==="__self"||f==="__source"||f==="ref"&&e.ref===void 0||(r[f]=e[f]);var f=arguments.length-2;if(f===1)r.children=o;else if(1<f){for(var l=Array(f),v=0;v<f;v++)l[v]=arguments[v+2];r.children=l}return L(t.type,i,r)},s.createContext=function(t){return t={$$typeof:R,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:g,_context:t},t},s.createElement=function(t,e,o){var r,i={},f=null;if(e!=null)for(r in e.key!==void 0&&(f=""+e.key),e)K.call(e,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(i[r]=e[r]);var l=arguments.length-2;if(l===1)i.children=o;else if(1<l){for(var v=Array(l),h=0;h<l;h++)v[h]=arguments[h+2];i.children=v}if(t&&t.defaultProps)for(r in l=t.defaultProps,l)i[r]===void 0&&(i[r]=l[r]);return L(t,f,i)},s.createRef=function(){return{current:null}},s.forwardRef=function(t){return{$$typeof:T,render:t}},s.isValidElement=Y,s.lazy=function(t){return{$$typeof:z,_payload:{_status:-1,_result:t},_init:ht}},s.memo=function(t,e){return{$$typeof:M,type:t,compare:e===void 0?null:e}},s.startTransition=X,s.unstable_useCacheRefresh=function(){return a.H.useCacheRefresh()},s.use=function(t){return a.H.use(t)},s.useActionState=function(t,e,o){return a.H.useActionState(t,e,o)},s.useCallback=function(t,e){return a.H.useCallback(t,e)},s.useContext=function(t){return a.H.useContext(t)},s.useDebugValue=function(){},s.useDeferredValue=function(t,e){return a.H.useDeferredValue(t,e)},s.useEffect=function(t,e){return a.H.useEffect(t,e)},s.useEffectEvent=function(t){return a.H.useEffectEvent(t)},s.useId=function(){return a.H.useId()},s.useImperativeHandle=function(t,e,o){return a.H.useImperativeHandle(t,e,o)},s.useInsertionEffect=function(t,e){return a.H.useInsertionEffect(t,e)},s.useLayoutEffect=function(t,e){return a.H.useLayoutEffect(t,e)},s.useMemo=function(t,e){return a.H.useMemo(t,e)},s.useOptimistic=function(t,e){return a.H.useOptimistic(t,e)},s.useReducer=function(t,e,o){return a.H.useReducer(t,e,o)},s.useRef=function(t){return a.H.useRef(t)},s.useState=function(t){return a.H.useState(t)},s.useSyncExternalStore=function(t,e,o){return a.H.useSyncExternalStore(t,e,o)},s.useTransition=function(){return a.H.useTransition()},s.version="19.3.0",s}var J;function kt(){return J||(J=1,U.exports=vt()),U.exports}var S=kt();/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Et=u=>u==null?void 0:u.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function mt(u,n,d=[]){if(n==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Et(u),size:24,node:n,...d.length>0?{aliases:d}:{}}}/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wt=u=>{let n="",d=!1;for(const c of u){if(c==="-"||c==="_"||c<=" "){d=n.length>0;continue}n.length===0?n+=c.toLowerCase():n+=d?c.toUpperCase():c,d=!1}return n};/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=u=>{const n=wt(u);return n.charAt(0).toUpperCase()+n.slice(1)};/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=(...u)=>u.filter((n,d,c)=>!!n&&n.trim()!==""&&c.indexOf(n)===d).join(" ").trim();/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function q(u){return u!=null}function gt(u,n={}){var N,C;const d=n.attributeNames??{},c=p=>d[p]??p,w=u.size??u.width??A.width,g=u.size??u.height??A.height,R=((N=u.aliases)==null?void 0:N.filter(p=>typeof p=="string"&&p.trim()!=="").map(p=>`lucide-${p}`))??[],T=[...u.name?[`lucide-${u.name}`]:[],...R],k=((C=n.className)==null?void 0:C.split(" ").filter(Boolean))??[],M=n.includeDefaultClasses===!1?B(...k):B("lucide",...T,...k),z=n.absoluteStrokeWidth?Number(n.strokeWidth??A["stroke-width"])*Number(u.size??u.width??A.width)/Number(n.size??n.width??A.width):n.strokeWidth??A["stroke-width"];return["svg",{...Object.entries(A).reduce((p,[E,m])=>(p[c(E)]=m,p),{}),..."color"in n&&n.color&&{[c("stroke")]:n.color},..."size"in n&&q(n.size)&&{[c("width")]:n.size,[c("height")]:n.size},..."width"in n&&q(n.width)&&{[c("width")]:n.width},..."height"in n&&q(n.height)&&{[c("height")]:n.height},[c("stroke-width")]:z,...M&&{[c("class")]:M},[c("viewBox")]:`0 0 ${w} ${g}`,...n.hasA11yProp===!1?{[c("aria-hidden")]:"true"}:{},..."attributes"in n&&n.attributes},u.node.map(p=>{const[E,m,x]=p,_=n.nonScalingStroke?{[c("vector-effect")]:"non-scaling-stroke",...m}:m;return x?[E,_,x]:[E,_]})]}/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Rt(u,n={}){return gt(u,{...n,attributeNames:{...n.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tt=u=>{for(const n in u)if(n.startsWith("aria-")||n==="role"||n==="title")return!0;return!1},xt=S.createContext({}),At=()=>S.useContext(xt),St=S.forwardRef(({color:u,size:n,width:d,height:c,strokeWidth:w,absoluteStrokeWidth:g,nonScalingStroke:R,className:T="",children:k,iconNode:M=[],icon:z={node:M,aliases:[],size:24},...b},N)=>{const{size:C=24,strokeWidth:p=2,absoluteStrokeWidth:E=!1,nonScalingStroke:m=!1,color:x="currentColor",className:_=""}=At()??{},O=!!k||Tt(b),[j,P,I=[]]=Rt(z,{color:u??x,width:d??n??C,height:c??n??C,strokeWidth:w??p,absoluteStrokeWidth:g??E,nonScalingStroke:R??m,className:B(_,T),hasA11yProp:O,attributes:b});return S.createElement(j,{ref:N,...P},[...I.map(([H,a])=>S.createElement(H,a)),...Array.isArray(k)?k:[k]])});/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function y(u,n=[],d=[]){const c=typeof u=="string"?mt(u,n,d):u,w=S.forwardRef(({className:g,...R},T)=>S.createElement(St,{ref:T,icon:c,className:g,...R}));return c.name&&(w.displayName=Ct(c.name)),w}/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};F.node;const Mt=y(F);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};tt.node;const zt=y(tt);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const et={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};et.node;const Nt=y(et);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};nt.node;const $t=y(nt);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot={name:"circle-alert",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],aliases:["alert-circle"]};ot.node;const bt=y(ot);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};rt.node;const jt=y(rt);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st={name:"cpu",size:24,node:[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]]};st.node;const Pt=y(st);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};ut.node;const Ht=y(ut);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};it.node;const Ot=y(it);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct={name:"printer",size:24,node:[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]};ct.node;const It=y(ct);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};at.node;const Dt=y(at);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ft={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};ft.node;const Lt=y(ft);export{Mt as A,$t as C,Ht as F,Ot as M,It as P,Dt as S,Lt as X,S as a,bt as b,Pt as c,Nt as d,jt as e,zt as f,kt as r};
