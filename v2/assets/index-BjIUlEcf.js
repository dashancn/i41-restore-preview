var d0=Object.defineProperty;var p0=(e,t,r)=>t in e?d0(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var cu=(e,t,r)=>p0(e,typeof t!="symbol"?t+"":t,r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function r(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=r(n);fetch(n.href,i)}})();/*!
 * ONNX Runtime Web v1.21.0
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Sn=Object.defineProperty,c0=Object.getOwnPropertyDescriptor,h0=Object.getOwnPropertyNames,f0=Object.prototype.hasOwnProperty,m0=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),V=(e,t)=>()=>(e&&(t=e(e=0)),t),jr=(e,t)=>{for(var r in t)Sn(e,r,{get:t[r],enumerable:!0})},g0=(e,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of h0(t))!f0.call(e,n)&&n!==r&&Sn(e,n,{get:()=>t[n],enumerable:!(a=c0(t,n))||a.enumerable});return e},xi=e=>g0(Sn({},"__esModule",{value:!0}),e),Cr,Ct,pr,hu,tc,rc=V(()=>{Cr=new Map,Ct=[],pr=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let a=Cr.get(e);if(a===void 0)Cr.set(e,{backend:t,priority:r});else{if(a.priority>r)return;if(a.priority===r&&a.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let n=Ct.indexOf(e);n!==-1&&Ct.splice(n,1);for(let i=0;i<Ct.length;i++)if(Cr.get(Ct[i]).priority<=r){Ct.splice(i,0,e);return}Ct.push(e)}return}throw new TypeError("not a valid backend")},hu=async e=>{let t=Cr.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(a){return r||(t.error=`${a}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},tc=async e=>{let t=e.executionProviders||[],r=t.map(d=>typeof d=="string"?d:d.name),a=r.length===0?Ct:r,n,i=[],o=new Set;for(let d of a){let p=await hu(d);typeof p=="string"?i.push({name:d,err:p}):(n||(n=p),n===p&&o.add(d))}if(!n)throw new Error(`no available backend found. ERR: ${i.map(d=>`[${d.name}] ${d.err}`).join(", ")}`);for(let{name:d,err:p}of i)r.includes(d)&&console.warn(`removing requested execution provider "${d}" from session options because it is not available: ${p}`);let u=t.filter(d=>o.has(typeof d=="string"?d:d.name));return[n,new Proxy(e,{get:(d,p)=>p==="executionProviders"?u:Reflect.get(d,p)})]}}),y0=V(()=>{rc()}),ic,_0=V(()=>{ic="1.21.0"}),aa,Ye,ac=V(()=>{_0(),aa="warning",Ye={wasm:{},webgl:{},webgpu:{},versions:{common:ic},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);aa=e}},get logLevel(){return aa}},Object.defineProperty(Ye,"logLevel",{enumerable:!0})}),be,w0=V(()=>{ac(),be=Ye}),nc,sc,b0=V(()=>{nc=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let a=r.getContext("2d");if(a!=null){let n,i;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],i=e.dims[3]):(n=e.dims[3],i=e.dims[2]);let o=(t==null?void 0:t.format)!==void 0?t.format:"RGB",u=t==null?void 0:t.norm,d,p;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],0],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?p=[0,0,0,0]:typeof u.bias=="number"?p=[u.bias,u.bias,u.bias,u.bias]:(p=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(p[3]=u.bias[3]));let f=i*n,m=0,g=f,_=f*2,w=-1;o==="RGBA"?(m=0,g=f,_=f*2,w=f*3):o==="RGB"?(m=0,g=f,_=f*2):o==="RBG"&&(m=0,_=f,g=f*2);for(let b=0;b<i;b++)for(let x=0;x<n;x++){let $=(e.data[m++]-p[0])*d[0],v=(e.data[g++]-p[1])*d[1],T=(e.data[_++]-p[2])*d[2],k=w===-1?255:(e.data[w++]-p[3])*d[3];a.fillStyle="rgba("+$+","+v+","+T+","+k+")",a.fillRect(x,b,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},sc=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),a;if(r!=null){let n,i,o;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],i=e.dims[1],o=e.dims[3]):(n=e.dims[3],i=e.dims[2],o=e.dims[1]);let u=t!==void 0&&t.format!==void 0?t.format:"RGB",d=t==null?void 0:t.norm,p,f;d===void 0||d.mean===void 0?p=[255,255,255,255]:typeof d.mean=="number"?p=[d.mean,d.mean,d.mean,d.mean]:(p=[d.mean[0],d.mean[1],d.mean[2],255],d.mean[3]!==void 0&&(p[3]=d.mean[3])),d===void 0||d.bias===void 0?f=[0,0,0,0]:typeof d.bias=="number"?f=[d.bias,d.bias,d.bias,d.bias]:(f=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(f[3]=d.bias[3]));let m=i*n;if(t!==void 0&&(t.format!==void 0&&o===4&&t.format!=="RGBA"||o===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,_=0,w=1,b=2,x=3,$=0,v=m,T=m*2,k=-1;u==="RGBA"?($=0,v=m,T=m*2,k=m*3):u==="RGB"?($=0,v=m,T=m*2):u==="RBG"&&($=0,T=m,v=m*2),a=r.createImageData(n,i);for(let C=0;C<i*n;_+=g,w+=g,b+=g,x+=g,C++)a.data[_]=(e.data[$++]-f[0])*p[0],a.data[w]=(e.data[v++]-f[1])*p[1],a.data[b]=(e.data[T++]-f[2])*p[2],a.data[x]=k===-1?255:(e.data[k++]-f[3])*p[3]}else throw new Error("Can not access image data");return a}}),ni,oc,uc,lc,dc,pc,$0=V(()=>{kn(),ni=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:a}=t,n=t.norm??{mean:255,bias:0},i,o;typeof n.mean=="number"?i=[n.mean,n.mean,n.mean,n.mean]:i=[n.mean[0],n.mean[1],n.mean[2],n.mean[3]??255],typeof n.bias=="number"?o=[n.bias,n.bias,n.bias,n.bias]:o=[n.bias[0],n.bias[1],n.bias[2],n.bias[3]??0];let u=t.format!==void 0?t.format:"RGBA",d=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",p=r*a,f=d==="RGBA"?new Float32Array(p*4):new Float32Array(p*3),m=4,g=0,_=1,w=2,b=3,x=0,$=p,v=p*2,T=-1;u==="RGB"&&(m=3,g=0,_=1,w=2,b=-1),d==="RGBA"?T=p*3:d==="RBG"?(x=0,v=p,$=p*2):d==="BGR"&&(v=0,$=p,x=p*2);for(let k=0;k<p;k++,g+=m,w+=m,_+=m,b+=m)f[x++]=(e[g]+o[0])/i[0],f[$++]=(e[_]+o[1])/i[1],f[v++]=(e[w]+o[2])/i[2],T!==-1&&b!==-1&&(f[T++]=(e[b]+o[3])/i[3]);return d==="RGBA"?new je("float32",f,[1,4,r,a]):new je("float32",f,[1,3,r,a])},oc=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,a=typeof ImageData<"u"&&e instanceof ImageData,n=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,i=typeof e=="string",o,u=t??{},d=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},p=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=d();f.width=e.width,f.height=e.height;let m=p(f);if(m!=null){let g=e.height,_=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,_=t.resizedWidth),t!==void 0){if(u=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");u.tensorFormat="RGBA",u.height=g,u.width=_}else u.tensorFormat="RGBA",u.height=g,u.width=_;m.drawImage(e,0,0),o=m.getImageData(0,0,_,g).data}else throw new Error("Can not access image data")}else if(a){let f,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,m=t.resizedWidth):(f=e.height,m=e.width),t!==void 0&&(u=t),u.format="RGBA",u.height=f,u.width=m,t!==void 0){let g=d();g.width=m,g.height=f;let _=p(g);if(_!=null)_.putImageData(e,0,0),o=_.getImageData(0,0,m,f).data;else throw new Error("Can not access image data")}else o=e.data}else if(n){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=d();f.width=e.width,f.height=e.height;let m=p(f);if(m!=null){let g=e.height,_=e.width;return m.drawImage(e,0,0,_,g),o=m.getImageData(0,0,_,g).data,u.height=g,u.width=_,ni(o,u)}else throw new Error("Can not access image data")}else{if(i)return new Promise((f,m)=>{let g=d(),_=p(g);if(!e||!_)return m();let w=new Image;w.crossOrigin="Anonymous",w.src=e,w.onload=()=>{g.width=w.width,g.height=w.height,_.drawImage(w,0,0,g.width,g.height);let b=_.getImageData(0,0,g.width,g.height);u.height=g.height,u.width=g.width,f(ni(b.data,u))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(o!==void 0)return ni(o,u);throw new Error("Input data provided is not supported - aborted tensor creation")},uc=(e,t)=>{let{width:r,height:a,download:n,dispose:i}=t,o=[1,a,r,4];return new je({location:"texture",type:"float32",texture:e,dims:o,download:n,dispose:i})},lc=(e,t)=>{let{dataType:r,dims:a,download:n,dispose:i}=t;return new je({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:a,download:n,dispose:i})},dc=(e,t)=>{let{dataType:r,dims:a,download:n,dispose:i}=t;return new je({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:a,download:n,dispose:i})},pc=(e,t,r)=>new je({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),jt,Dr,na,cc,v0=V(()=>{jt=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Dr=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),na=!1,cc=()=>{if(!na){na=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,a=typeof r<"u"&&r.from;e&&(jt.set("int64",BigInt64Array),Dr.set(BigInt64Array,"int64")),t&&(jt.set("uint64",BigUint64Array),Dr.set(BigUint64Array,"uint64")),a?(jt.set("float16",r),Dr.set(r,"float16")):jt.set("float16",Uint16Array)}}}),hc,fc,x0=V(()=>{kn(),hc=e=>{let t=1;for(let r=0;r<e.length;r++){let a=e[r];if(typeof a!="number"||!Number.isSafeInteger(a))throw new TypeError(`dims[${r}] must be an integer, got: ${a}`);if(a<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${a}`);t*=a}return t},fc=(e,t)=>{switch(e.location){case"cpu":return new je(e.type,e.data,t);case"cpu-pinned":return new je({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new je({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new je({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new je({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),je,kn=V(()=>{b0(),$0(),v0(),x0(),je=class{constructor(e,t,r){cc();let a,n;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,a=e.type,n=e.dims,e.location){case"cpu-pinned":{let o=jt.get(a);if(!o)throw new TypeError(`unsupported type "${a}" to create tensor from pinned buffer`);if(!(e.data instanceof o))throw new TypeError(`buffer should be of type ${o.name}`);this.cpuData=e.data;break}case"texture":{if(a!=="float32")throw new TypeError(`unsupported type "${a}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint64"&&a!=="int8"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let o,u;if(typeof e=="string")if(a=e,u=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");o=t}else{let d=jt.get(e);if(d===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&d===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${d.name} as data.`);e==="uint64"||e==="int64"?o=d.from(t,BigInt):o=d.from(t)}else if(t instanceof d)o=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")o=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&d!==Uint16Array)o=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${a} tensor's data must be type of ${d}`)}else if(u=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let d=typeof e[0];if(d==="string")a="string",o=e;else if(d==="boolean")a="bool",o=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${d}.`)}else if(e instanceof Uint8ClampedArray)a="uint8",o=Uint8Array.from(e);else{let d=Dr.get(e.constructor);if(d===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);a=d,o=e}if(u===void 0)u=[o.length];else if(!Array.isArray(u))throw new TypeError("A tensor's dims must be a number array");n=u,this.cpuData=o,this.dataLocation="cpu"}let i=hc(n);if(this.cpuData&&i!==this.cpuData.length&&!((a==="uint4"||a==="int4")&&Math.ceil(i/2)===this.cpuData.length))throw new Error(`Tensor's size(${i}) does not match data length(${this.cpuData.length}).`);this.type=a,this.dims=n,this.size=i}static async fromImage(e,t){return oc(e,t)}static fromTexture(e,t){return uc(e,t)}static fromGpuBuffer(e,t){return lc(e,t)}static fromMLTensor(e,t){return dc(e,t)}static fromPinnedBuffer(e,t,r){return pc(e,t,r)}toDataURL(e){return nc(this,e)}toImageData(e){return sc(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return fc(this,e)}}}),Le,mc=V(()=>{kn(),Le=je}),Si,sa,ct,st,gc=V(()=>{ac(),Si=(e,t)=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||console.timeStamp(`${e}::ORT::${t}`)},sa=(e,t)=>{var n;let r=((n=new Error().stack)==null?void 0:n.split(/\r\n|\r|\n/g))||[],a=!1;for(let i=0;i<r.length;i++){if(a&&!r[i].includes("TRACE_FUNC")){let o=`FUNC_${e}::${r[i].trim().split(" ")[1]}`;t&&(o+=`::${t}`),Si("CPU",o);return}r[i].includes("TRACE_FUNC")&&(a=!0)}},ct=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||sa("BEGIN",e)},st=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||sa("END",e)}}),yc,S0=V(()=>{rc(),mc(),gc(),yc=class _c{constructor(t){this.handler=t}async run(t,r,a){ct();let n={},i={};if(typeof t!="object"||t===null||t instanceof Le||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let o=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof Le)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");o=!1;for(let p of r){if(typeof p!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(p)===-1)throw new RangeError(`'fetches' contains invalid output name: ${p}.`);n[p]=null}if(typeof a=="object"&&a!==null)i=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else{let p=!1,f=Object.getOwnPropertyNames(r);for(let m of this.outputNames)if(f.indexOf(m)!==-1){let g=r[m];(g===null||g instanceof Le)&&(p=!0,o=!1,n[m]=g)}if(p){if(typeof a=="object"&&a!==null)i=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else i=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let p of this.inputNames)if(typeof t[p]>"u")throw new Error(`input '${p}' is missing in 'feeds'.`);if(o)for(let p of this.outputNames)n[p]=null;let u=await this.handler.run(t,n,i),d={};for(let p in u)if(Object.hasOwnProperty.call(u,p)){let f=u[p];f instanceof Le?d[p]=f:d[p]=new Le(f.type,f.data,f.dims)}return st(),d}async release(){return this.handler.dispose()}static async create(t,r,a,n){ct();let i,o={};if(typeof t=="string"){if(i=t,typeof r=="object"&&r!==null)o=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(i=t,typeof r=="object"&&r!==null)o=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,m=0,g=t.byteLength;if(typeof r=="object"&&r!==null)o=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(g=t.byteLength-m,typeof a=="number"){if(g=a,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||m+g>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-m}].`);if(typeof n=="object"&&n!==null)o=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(typeof a<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");i=new Uint8Array(f,m,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[u,d]=await tc(o),p=await u.createInferenceSessionHandler(i,d);return st(),new _c(p)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}}}),Tn,k0=V(()=>{S0(),Tn=yc}),T0=V(()=>{}),C0=V(()=>{}),I0=V(()=>{}),E0=V(()=>{}),z0={};jr(z0,{InferenceSession:()=>Tn,TRACE:()=>Si,TRACE_FUNC_BEGIN:()=>ct,TRACE_FUNC_END:()=>st,Tensor:()=>Le,env:()=>be,registerBackend:()=>pr});var ot=V(()=>{y0(),w0(),k0(),mc(),T0(),C0(),gc(),I0(),E0()}),Cn=V(()=>{}),wc={};jr(wc,{default:()=>bc});var oa,ua,bc,A0=V(()=>{var e;Sm(),ir(),In(),oa="ort-wasm-proxy-worker",ua=((e=globalThis.self)==null?void 0:e.name)===oa,ua&&(self.onmessage=t=>{let{type:r,in:a}=t.data;try{switch(r){case"init-wasm":En(a.wasm).then(()=>{jn(a).then(()=>{postMessage({type:r})},n=>{postMessage({type:r,err:n})})},n=>{postMessage({type:r,err:n})});break;case"init-ep":{let{epName:n,env:i}=a;Kn(i,n).then(()=>{postMessage({type:r})},o=>{postMessage({type:r,err:o})});break}case"copy-from":{let{buffer:n}=a,i=zi(n);postMessage({type:r,out:i});break}case"create":{let{model:n,options:i}=a;Qn(n,i).then(o=>{postMessage({type:r,out:o})},o=>{postMessage({type:r,err:o})});break}case"release":Zn(a),postMessage({type:r});break;case"run":{let{sessionId:n,inputIndices:i,inputs:o,outputIndices:u,options:d}=a;Xn(n,i,o,u,new Array(u.length).fill(null),d).then(p=>{p.some(f=>f[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:p},Jn([...o,...p]))},p=>{postMessage({type:r,err:p})});break}case"end-profiling":Yn(a),postMessage({type:r});break;default:}}catch(n){postMessage({type:r,err:n})}}),bc=ua?null:t=>new Worker(t??He,{type:"module",name:oa})}),$c={};jr($c,{default:()=>vc});var la,da,vc,fu,O0=V(()=>{var e,t;da=(la=import.meta.url,async function(r={}){var pu;var a,n,i=r,o=new Promise((s,l)=>{a=s,n=l}),u=typeof window=="object",d=typeof WorkerGlobalScope<"u",p=d&&((pu=self.name)==null?void 0:pu.startsWith("em-pthread"));i.mountExternalData=(s,l)=>{s.startsWith("./")&&(s=s.substring(2)),(i.Bd||(i.Bd=new Map)).set(s,l)},i.unmountExternalData=()=>{delete i.Bd};var f=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let m=()=>{let s=(c,h,y)=>(...S)=>{let I=lt,A=h==null?void 0:h();S=c(...S);let R=h==null?void 0:h();return A!==R&&(c=R,y(A),h=y=null),lt!=I?new Promise((L,H)=>{Zi={resolve:L,reject:H}}):S},l=c=>async(...h)=>{var y;try{if(i.Cd)throw Error("Session already started");let S=i.Cd={be:h[0],errors:[]},I=await c(...h);if(i.Cd!==S)throw Error("Session mismatch");(y=i.Dd)==null||y.flush();let A=S.errors;if(0<A.length){let R=await Promise.all(A);if(R=R.filter(L=>L),0<R.length)throw Error(R.join(`
`))}return I}finally{i.Cd=null}};i._OrtCreateSession=s(i._OrtCreateSession,()=>i._OrtCreateSession,c=>i._OrtCreateSession=c),i._OrtRun=l(s(i._OrtRun,()=>i._OrtRun,c=>i._OrtRun=c)),i._OrtRunWithBinding=l(s(i._OrtRunWithBinding,()=>i._OrtRunWithBinding,c=>i._OrtRunWithBinding=c)),i._OrtBindInput=s(i._OrtBindInput,()=>i._OrtBindInput,c=>i._OrtBindInput=c),m=void 0};i.jsepInit=(s,l)=>{if(m==null||m(),s==="webgpu"){[i.Dd,i.Rd,i.Vd,i.Hd,i.Ud,i.hc,i.Wd,i.Zd,i.Sd,i.Td,i.Xd]=l;let c=i.Dd;i.jsepRegisterBuffer=(h,y,S,I)=>c.registerBuffer(h,y,S,I),i.jsepGetBuffer=h=>c.getBuffer(h),i.jsepCreateDownloader=(h,y,S)=>c.createDownloader(h,y,S),i.jsepOnCreateSession=h=>{c.onCreateSession(h)},i.jsepOnReleaseSession=h=>{c.onReleaseSession(h)},i.jsepOnRunStart=h=>c.onRunStart(h),i.$d=(h,y)=>{c.upload(h,y)}}else if(s==="webnn"){[i.Dd,i.Yd,i.Id,i.jsepEnsureTensor,i.Jd,i.jsepDownloadTensor]=l,i.jsepReleaseTensorId=i.Id,i.jsepUploadTensor=i.Jd;let c=i.Dd;i.jsepOnRunStart=h=>c.onRunStart(h),i.jsepOnRunEnd=c.onRunEnd.bind(c),i.jsepRegisterMLContext=(h,y)=>{c.registerMLContext(h,y)},i.jsepOnReleaseSession=h=>{c.onReleaseSession(h)},i.jsepCreateMLTensorDownloader=(h,y)=>c.createMLTensorDownloader(h,y),i.jsepRegisterMLTensor=(h,y,S,I)=>c.registerMLTensor(h,y,S,I),i.jsepCreateMLContext=h=>c.createMLContext(h),i.jsepRegisterMLConstant=(h,y,S,I,A)=>c.registerMLConstant(h,y,S,I,A,i.Bd),i.jsepRegisterGraphInput=c.registerGraphInput.bind(c),i.jsepIsGraphInput=c.isGraphInput.bind(c),i.jsepCreateTemporaryTensor=c.createTemporaryTensor.bind(c)}};var g,_,w=Object.assign({},i),b=(s,l)=>{throw l},x="";(u||d)&&(d?x=self.location.href:typeof document<"u"&&document.currentScript&&(x=document.currentScript.src),la&&(x=la),x=x.startsWith("blob:")?"":x.slice(0,x.replace(/[?#].*/,"").lastIndexOf("/")+1),d&&(_=s=>{var l=new XMLHttpRequest;return l.open("GET",s,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),g=async s=>{if(me(s))return new Promise((c,h)=>{var y=new XMLHttpRequest;y.open("GET",s,!0),y.responseType="arraybuffer",y.onload=()=>{y.status==200||y.status==0&&y.response?c(y.response):h(y.status)},y.onerror=h,y.send(null)});var l=await fetch(s,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw Error(l.status+" : "+l.url)});var $=console.log.bind(console),v=console.error.bind(console),T=$,k=v;Object.assign(i,w),w=null;var C,E,z,M,U,F,ee,re,J,ie,Y,G,se,he=i.wasmBinary,j=!1,me=s=>s.startsWith("file://");function B(){return C.buffer!=M.buffer&&$e(),M}function q(){return C.buffer!=M.buffer&&$e(),U}function fe(){return C.buffer!=M.buffer&&$e(),F}function Se(){return C.buffer!=M.buffer&&$e(),ee}function D(){return C.buffer!=M.buffer&&$e(),re}function ye(){return C.buffer!=M.buffer&&$e(),J}function Qe(){return C.buffer!=M.buffer&&$e(),ie}function qe(){return C.buffer!=M.buffer&&$e(),se}if(p){let s=function(l){try{var c=l.data,h=c.yd;if(h==="load"){let y=[];self.onmessage=S=>y.push(S),self.startWorker=()=>{postMessage({yd:"loaded"});for(let S of y)s(S);self.onmessage=s};for(let S of c.Od)i[S]&&!i[S].proxy||(i[S]=(...I)=>{postMessage({yd:"callHandler",Nd:S,args:I})},S=="print"&&(T=i[S]),S=="printErr"&&(k=i[S]));C=c.he,$e(),Ut(c.ie)}else if(h==="run"){Zm(c.xd),ea(c.xd,0,0,1,0,0),ps(),Ki(c.xd),Ae||(no(),Ae=!0);try{Xm(c.de,c.Fd)}catch(y){if(y!="unwind")throw y}}else c.target!=="setimmediate"&&(h==="checkMailbox"?Ae&&Qr():h&&(k(`worker: received unknown command ${h}`),k(c)))}catch(y){throw so(),y}};var Ut,Ae=!1;k=function(...l){l=l.join(" "),console.error(l)},self.alert=function(...l){postMessage({yd:"alert",text:l.join(" "),fe:ii()})},self.onunhandledrejection=l=>{throw l.reason||l},self.onmessage=s}function $e(){var s=C.buffer;i.HEAP8=M=new Int8Array(s),i.HEAP16=F=new Int16Array(s),i.HEAPU8=U=new Uint8Array(s),i.HEAPU16=ee=new Uint16Array(s),i.HEAP32=re=new Int32Array(s),i.HEAPU32=J=new Uint32Array(s),i.HEAPF32=ie=new Float32Array(s),i.HEAPF64=se=new Float64Array(s),i.HEAP64=Y=new BigInt64Array(s),i.HEAPU64=G=new BigUint64Array(s)}function $t(){p?startWorker(i):P.Bb()}p||(C=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),$e());var br,Pt=0,$r=null;function as(){if(--Pt==0&&$r){var s=$r;$r=null,s()}}function ht(s){throw k(s="Aborted("+s+")"),j=!0,s=new WebAssembly.RuntimeError(s+". Build with -sASSERTIONS for more info."),n(s),s}function ns(){return{a:{Ta:Qm,Va:Km,W:Ym,la:Jm,b:tg,u:rg,R:ig,Za:ag,d:ng,pb:ms,g:eg,T:_s,Ga:ws,lb:$s,nb:vs,Ha:xs,Ea:Ss,wb:ks,Da:Ts,pa:Cs,mb:Is,jb:Es,Fa:zs,kb:As,Ma:sg,za:og,eb:ug,cb:dg,ya:cg,V:hg,N:fg,db:mg,ma:vg,fb:xg,zb:Sg,hb:kg,qb:Tg,ab:Cg,Aa:Ig,yb:Ki,Ja:Eg,S:zg,Wa:Ag,$:Rg,G:Bg,E:Dg,m:Fi,H:Ug,B:Lg,X:qg,J:Vg,v:Gg,O:Fg,D:Hg,t:jg,A:Kg,z:Qg,w:Zg,r:Xg,tb:Yg,ub:Jg,vb:ey,rb:Fs,sb:Hs,bb:js,Oa:ry,La:ay,y:ny,ja:sy,Ba:oy,Ka:iy,qa:uy,Ia:ly,ib:dy,U:ty,fa:py,Sa:cy,gb:hy,Qa:fy,Pa:my,Ab:Xs,Ca:Ys,ob:Pi,aa:Js,oa:eo,xb:to,na:ro,$a:qy,ia:t0,sa:s0,ga:Wy,da:Ky,ua:a0,p:Uy,e:vy,c:by,ea:Hy,f:xy,n:ky,k:Ry,Y:Cy,ka:By,j:Py,wa:Fy,Ra:l0,ca:Jy,Ua:u0,P:jy,K:Ey,_:Yy,Q:Ly,Z:r0,x:Iy,l:$y,va:Xy,i:wy,h:Ty,ra:o0,ta:n0,o:Sy,q:zy,s:Oy,I:My,C:Dy,L:Ny,xa:Gy,_a:Vy,F:e0,Ya:Qy,ba:i0,M:Ay,Xa:Zy,ha:yy,a:C,Na:Ui}}}var Bi={1319426:()=>typeof wasmOffsetConverter<"u",1319483:(s,l,c,h,y)=>{if(i===void 0||!i.Bd)return 1;if((s=ze(Number(s>>>0))).startsWith("./")&&(s=s.substring(2)),!(s=i.Bd.get(s)))return 2;if(l=Number(l>>>0),c=Number(c>>>0),h=Number(h>>>0),l+c>s.byteLength)return 3;try{let S=s.subarray(l,l+c);switch(y){case 0:q().set(S,h>>>0);break;case 1:i.$d(h,S);break;default:return 4}return 0}catch{return 4}},1320198:(s,l,c)=>{i.Jd(s,q().subarray(l>>>0,l+c>>>0))},1320261:()=>i.Yd(),1320302:s=>{i.Id(s)},1320338:()=>{i.Sd()},1320369:()=>{i.Td()},1320398:()=>{i.Xd()},1320423:s=>i.Rd(s),1320456:s=>i.Vd(s),1320488:(s,l,c)=>{i.Hd(Number(s),Number(l),Number(c),!0)},1320551:(s,l,c)=>{i.Hd(Number(s),Number(l),Number(c))},1320608:s=>{i.hc("Abs",s,void 0)},1320659:s=>{i.hc("Neg",s,void 0)},1320710:s=>{i.hc("Floor",s,void 0)},1320763:s=>{i.hc("Ceil",s,void 0)},1320815:s=>{i.hc("Reciprocal",s,void 0)},1320873:s=>{i.hc("Sqrt",s,void 0)},1320925:s=>{i.hc("Exp",s,void 0)},1320976:s=>{i.hc("Erf",s,void 0)},1321027:s=>{i.hc("Sigmoid",s,void 0)},1321082:(s,l,c)=>{i.hc("HardSigmoid",s,{alpha:l,beta:c})},1321161:s=>{i.hc("Log",s,void 0)},1321212:s=>{i.hc("Sin",s,void 0)},1321263:s=>{i.hc("Cos",s,void 0)},1321314:s=>{i.hc("Tan",s,void 0)},1321365:s=>{i.hc("Asin",s,void 0)},1321417:s=>{i.hc("Acos",s,void 0)},1321469:s=>{i.hc("Atan",s,void 0)},1321521:s=>{i.hc("Sinh",s,void 0)},1321573:s=>{i.hc("Cosh",s,void 0)},1321625:s=>{i.hc("Asinh",s,void 0)},1321678:s=>{i.hc("Acosh",s,void 0)},1321731:s=>{i.hc("Atanh",s,void 0)},1321784:s=>{i.hc("Tanh",s,void 0)},1321836:s=>{i.hc("Not",s,void 0)},1321887:(s,l,c)=>{i.hc("Clip",s,{min:l,max:c})},1321956:s=>{i.hc("Clip",s,void 0)},1322008:(s,l)=>{i.hc("Elu",s,{alpha:l})},1322066:s=>{i.hc("Gelu",s,void 0)},1322118:s=>{i.hc("Relu",s,void 0)},1322170:(s,l)=>{i.hc("LeakyRelu",s,{alpha:l})},1322234:(s,l)=>{i.hc("ThresholdedRelu",s,{alpha:l})},1322304:(s,l)=>{i.hc("Cast",s,{to:l})},1322362:s=>{i.hc("Add",s,void 0)},1322413:s=>{i.hc("Sub",s,void 0)},1322464:s=>{i.hc("Mul",s,void 0)},1322515:s=>{i.hc("Div",s,void 0)},1322566:s=>{i.hc("Pow",s,void 0)},1322617:s=>{i.hc("Equal",s,void 0)},1322670:s=>{i.hc("Greater",s,void 0)},1322725:s=>{i.hc("GreaterOrEqual",s,void 0)},1322787:s=>{i.hc("Less",s,void 0)},1322839:s=>{i.hc("LessOrEqual",s,void 0)},1322898:(s,l,c,h,y)=>{i.hc("ReduceMean",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323073:(s,l,c,h,y)=>{i.hc("ReduceMax",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323247:(s,l,c,h,y)=>{i.hc("ReduceMin",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323421:(s,l,c,h,y)=>{i.hc("ReduceProd",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323596:(s,l,c,h,y)=>{i.hc("ReduceSum",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323770:(s,l,c,h,y)=>{i.hc("ReduceL1",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323943:(s,l,c,h,y)=>{i.hc("ReduceL2",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1324116:(s,l,c,h,y)=>{i.hc("ReduceLogSum",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1324293:(s,l,c,h,y)=>{i.hc("ReduceSumSquare",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1324473:(s,l,c,h,y)=>{i.hc("ReduceLogSumExp",s,{keepDims:!!l,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1324653:s=>{i.hc("Where",s,void 0)},1324706:(s,l,c)=>{i.hc("Transpose",s,{perm:l?Array.from(D().subarray(Number(l)>>>0,Number(c)>>>0)):[]})},1324830:(s,l,c,h)=>{i.hc("DepthToSpace",s,{blocksize:l,mode:ze(c),format:h?"NHWC":"NCHW"})},1324963:(s,l,c,h)=>{i.hc("DepthToSpace",s,{blocksize:l,mode:ze(c),format:h?"NHWC":"NCHW"})},1325096:(s,l,c,h,y,S,I,A,R,L,H,te,de,xe,Xe)=>{i.hc("ConvTranspose",s,{format:R?"NHWC":"NCHW",autoPad:l,dilations:[c],group:h,kernelShape:[y],pads:[S,I],strides:[A],wIsConst:()=>!!B()[L>>>0],outputPadding:H?Array.from(D().subarray(Number(H)>>>0,Number(te)>>>0)):[],outputShape:de?Array.from(D().subarray(Number(de)>>>0,Number(xe)>>>0)):[],activation:ze(Xe)})},1325529:(s,l,c,h,y,S,I,A,R,L,H,te,de,xe)=>{i.hc("ConvTranspose",s,{format:A?"NHWC":"NCHW",autoPad:l,dilations:Array.from(D().subarray(Number(c)>>>0,2+(Number(c)>>>0)>>>0)),group:h,kernelShape:Array.from(D().subarray(Number(y)>>>0,2+(Number(y)>>>0)>>>0)),pads:Array.from(D().subarray(Number(S)>>>0,4+(Number(S)>>>0)>>>0)),strides:Array.from(D().subarray(Number(I)>>>0,2+(Number(I)>>>0)>>>0)),wIsConst:()=>!!B()[R>>>0],outputPadding:L?Array.from(D().subarray(Number(L)>>>0,Number(H)>>>0)):[],outputShape:te?Array.from(D().subarray(Number(te)>>>0,Number(de)>>>0)):[],activation:ze(xe)})},1326190:(s,l,c,h,y,S,I,A,R,L,H,te,de,xe,Xe)=>{i.hc("ConvTranspose",s,{format:R?"NHWC":"NCHW",autoPad:l,dilations:[c],group:h,kernelShape:[y],pads:[S,I],strides:[A],wIsConst:()=>!!B()[L>>>0],outputPadding:H?Array.from(D().subarray(Number(H)>>>0,Number(te)>>>0)):[],outputShape:de?Array.from(D().subarray(Number(de)>>>0,Number(xe)>>>0)):[],activation:ze(Xe)})},1326623:(s,l,c,h,y,S,I,A,R,L,H,te,de,xe)=>{i.hc("ConvTranspose",s,{format:A?"NHWC":"NCHW",autoPad:l,dilations:Array.from(D().subarray(Number(c)>>>0,2+(Number(c)>>>0)>>>0)),group:h,kernelShape:Array.from(D().subarray(Number(y)>>>0,2+(Number(y)>>>0)>>>0)),pads:Array.from(D().subarray(Number(S)>>>0,4+(Number(S)>>>0)>>>0)),strides:Array.from(D().subarray(Number(I)>>>0,2+(Number(I)>>>0)>>>0)),wIsConst:()=>!!B()[R>>>0],outputPadding:L?Array.from(D().subarray(Number(L)>>>0,Number(H)>>>0)):[],outputShape:te?Array.from(D().subarray(Number(te)>>>0,Number(de)>>>0)):[],activation:ze(xe)})},1327284:(s,l)=>{i.hc("GlobalAveragePool",s,{format:l?"NHWC":"NCHW"})},1327375:(s,l,c,h,y,S,I,A,R,L,H,te,de,xe)=>{i.hc("AveragePool",s,{format:xe?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:h,storage_order:y,dilations:S?Array.from(D().subarray(Number(S)>>>0,Number(I)>>>0)):[],kernel_shape:A?Array.from(D().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:L?Array.from(D().subarray(Number(L)>>>0,Number(H)>>>0)):[],strides:te?Array.from(D().subarray(Number(te)>>>0,Number(de)>>>0)):[]})},1327854:(s,l)=>{i.hc("GlobalAveragePool",s,{format:l?"NHWC":"NCHW"})},1327945:(s,l,c,h,y,S,I,A,R,L,H,te,de,xe)=>{i.hc("AveragePool",s,{format:xe?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:h,storage_order:y,dilations:S?Array.from(D().subarray(Number(S)>>>0,Number(I)>>>0)):[],kernel_shape:A?Array.from(D().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:L?Array.from(D().subarray(Number(L)>>>0,Number(H)>>>0)):[],strides:te?Array.from(D().subarray(Number(te)>>>0,Number(de)>>>0)):[]})},1328424:(s,l)=>{i.hc("GlobalMaxPool",s,{format:l?"NHWC":"NCHW"})},1328511:(s,l,c,h,y,S,I,A,R,L,H,te,de,xe)=>{i.hc("MaxPool",s,{format:xe?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:h,storage_order:y,dilations:S?Array.from(D().subarray(Number(S)>>>0,Number(I)>>>0)):[],kernel_shape:A?Array.from(D().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:L?Array.from(D().subarray(Number(L)>>>0,Number(H)>>>0)):[],strides:te?Array.from(D().subarray(Number(te)>>>0,Number(de)>>>0)):[]})},1328986:(s,l)=>{i.hc("GlobalMaxPool",s,{format:l?"NHWC":"NCHW"})},1329073:(s,l,c,h,y,S,I,A,R,L,H,te,de,xe)=>{i.hc("MaxPool",s,{format:xe?"NHWC":"NCHW",auto_pad:l,ceil_mode:c,count_include_pad:h,storage_order:y,dilations:S?Array.from(D().subarray(Number(S)>>>0,Number(I)>>>0)):[],kernel_shape:A?Array.from(D().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:L?Array.from(D().subarray(Number(L)>>>0,Number(H)>>>0)):[],strides:te?Array.from(D().subarray(Number(te)>>>0,Number(de)>>>0)):[]})},1329548:(s,l,c,h,y)=>{i.hc("Gemm",s,{alpha:l,beta:c,transA:h,transB:y})},1329652:s=>{i.hc("MatMul",s,void 0)},1329706:(s,l,c,h)=>{i.hc("ArgMax",s,{keepDims:!!l,selectLastIndex:!!c,axis:h})},1329814:(s,l,c,h)=>{i.hc("ArgMin",s,{keepDims:!!l,selectLastIndex:!!c,axis:h})},1329922:(s,l)=>{i.hc("Softmax",s,{axis:l})},1329985:(s,l)=>{i.hc("Concat",s,{axis:l})},1330045:(s,l,c,h,y)=>{i.hc("Split",s,{axis:l,numOutputs:c,splitSizes:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1330201:s=>{i.hc("Expand",s,void 0)},1330255:(s,l)=>{i.hc("Gather",s,{axis:Number(l)})},1330326:(s,l)=>{i.hc("GatherElements",s,{axis:Number(l)})},1330405:(s,l)=>{i.hc("GatherND",s,{batch_dims:Number(l)})},1330484:(s,l,c,h,y,S,I,A,R,L,H)=>{i.hc("Resize",s,{antialias:l,axes:c?Array.from(D().subarray(Number(c)>>>0,Number(h)>>>0)):[],coordinateTransformMode:ze(y),cubicCoeffA:S,excludeOutside:I,extrapolationValue:A,keepAspectRatioPolicy:ze(R),mode:ze(L),nearestMode:ze(H)})},1330846:(s,l,c,h,y,S,I)=>{i.hc("Slice",s,{starts:l?Array.from(D().subarray(Number(l)>>>0,Number(c)>>>0)):[],ends:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[],axes:S?Array.from(D().subarray(Number(S)>>>0,Number(I)>>>0)):[]})},1331110:s=>{i.hc("Tile",s,void 0)},1331162:(s,l,c)=>{i.hc("InstanceNormalization",s,{epsilon:l,format:c?"NHWC":"NCHW"})},1331276:(s,l,c)=>{i.hc("InstanceNormalization",s,{epsilon:l,format:c?"NHWC":"NCHW"})},1331390:s=>{i.hc("Range",s,void 0)},1331443:(s,l)=>{i.hc("Einsum",s,{equation:ze(l)})},1331524:(s,l,c,h,y)=>{i.hc("Pad",s,{mode:l,value:c,pads:h?Array.from(D().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1331667:(s,l,c,h,y,S)=>{i.hc("BatchNormalization",s,{epsilon:l,momentum:c,spatial:!!y,trainingMode:!!h,format:S?"NHWC":"NCHW"})},1331836:(s,l,c,h,y,S)=>{i.hc("BatchNormalization",s,{epsilon:l,momentum:c,spatial:!!y,trainingMode:!!h,format:S?"NHWC":"NCHW"})},1332005:(s,l,c)=>{i.hc("CumSum",s,{exclusive:Number(l),reverse:Number(c)})},1332102:(s,l,c)=>{i.hc("DequantizeLinear",s,{axis:l,blockSize:c})},1332192:(s,l,c,h,y)=>{i.hc("GridSample",s,{align_corners:l,mode:ze(c),padding_mode:ze(h),format:y?"NHWC":"NCHW"})},1332362:(s,l,c,h,y)=>{i.hc("GridSample",s,{align_corners:l,mode:ze(c),padding_mode:ze(h),format:y?"NHWC":"NCHW"})},1332532:(s,l)=>{i.hc("ScatterND",s,{reduction:ze(l)})},1332617:(s,l,c,h,y,S,I,A,R)=>{i.hc("Attention",s,{numHeads:l,isUnidirectional:c,maskFilterValue:h,scale:y,doRotary:S,qkvHiddenSizes:I?Array.from(D().subarray(Number(A)>>>0,Number(A)+I>>>0)):[],pastPresentShareBuffer:!!R})},1332889:s=>{i.hc("BiasAdd",s,void 0)},1332944:s=>{i.hc("BiasSplitGelu",s,void 0)},1333005:s=>{i.hc("FastGelu",s,void 0)},1333061:(s,l,c,h,y,S,I,A,R,L,H,te,de,xe,Xe,Tr)=>{i.hc("Conv",s,{format:te?"NHWC":"NCHW",auto_pad:l,dilations:c?Array.from(D().subarray(Number(c)>>>0,Number(h)>>>0)):[],group:y,kernel_shape:S?Array.from(D().subarray(Number(S)>>>0,Number(I)>>>0)):[],pads:A?Array.from(D().subarray(Number(A)>>>0,Number(R)>>>0)):[],strides:L?Array.from(D().subarray(Number(L)>>>0,Number(H)>>>0)):[],w_is_const:()=>!!B()[Number(de)>>>0],activation:ze(xe),activation_params:Xe?Array.from(Qe().subarray(Number(Xe)>>>0,Number(Tr)>>>0)):[]})},1333645:s=>{i.hc("Gelu",s,void 0)},1333697:(s,l,c,h,y,S,I,A,R)=>{i.hc("GroupQueryAttention",s,{numHeads:l,kvNumHeads:c,scale:h,softcap:y,doRotary:S,rotaryInterleaved:I,smoothSoftmax:A,localWindowSize:R})},1333914:(s,l,c,h)=>{i.hc("LayerNormalization",s,{axis:l,epsilon:c,simplified:!!h})},1334025:(s,l,c,h)=>{i.hc("LayerNormalization",s,{axis:l,epsilon:c,simplified:!!h})},1334136:(s,l,c,h,y,S)=>{i.hc("MatMulNBits",s,{k:l,n:c,accuracyLevel:h,bits:y,blockSize:S})},1334263:(s,l,c,h,y,S)=>{i.hc("MultiHeadAttention",s,{numHeads:l,isUnidirectional:c,maskFilterValue:h,scale:y,doRotary:S})},1334422:(s,l)=>{i.hc("QuickGelu",s,{alpha:l})},1334486:(s,l,c,h,y)=>{i.hc("RotaryEmbedding",s,{interleaved:!!l,numHeads:c,rotaryEmbeddingDim:h,scale:y})},1334625:(s,l,c)=>{i.hc("SkipLayerNormalization",s,{epsilon:l,simplified:!!c})},1334727:(s,l,c)=>{i.hc("SkipLayerNormalization",s,{epsilon:l,simplified:!!c})},1334829:(s,l,c,h)=>{i.hc("GatherBlockQuantized",s,{gatherAxis:l,quantizeAxis:c,blockSize:h})},1334950:s=>{i.Wd(s)},1334984:(s,l)=>i.Zd(Number(s),Number(l),i.Cd.be,i.Cd.errors)};function Km(s,l,c){return Ps(async()=>{await i.Ud(Number(s),Number(l),Number(c))})}function Qm(){return typeof wasmOffsetConverter<"u"}class Ni{constructor(l){cu(this,"name","ExitStatus");this.message=`Program terminated with exit(${l})`,this.status=l}}var ss=s=>{s.terminate(),s.onmessage=()=>{}},Di=[],os=s=>{xt.length==0&&(hs(),cs(xt[0]));var l=xt.pop();if(!l)return 6;vr.push(l),Wt[s.xd]=l,l.xd=s.xd;var c={yd:"run",de:s.ce,Fd:s.Fd,xd:s.xd};return l.postMessage(c,s.Ld),0},vt=0,ke=(s,l,...c)=>{for(var h=2*c.length,y=ue(),S=ra(8*h),I=S>>>3,A=0;A<c.length;A++){var R=c[A];typeof R=="bigint"?(Y[I+2*A]=1n,Y[I+2*A+1]=R):(Y[I+2*A]=0n,qe()[I+2*A+1>>>0]=R)}return s=oo(s,0,h,S,l),oe(y),s};function Ui(s){if(p)return ke(0,1,s);if(z=s,!(0<vt)){for(var l of vr)ss(l);for(l of xt)ss(l);xt=[],vr=[],Wt={},j=!0}b(0,new Ni(s))}function us(s){if(p)return ke(1,0,s);Pi(s)}var Pi=s=>{if(z=s,p)throw us(s),"unwind";Ui(s)},xt=[],vr=[],ls=[],Wt={},ds=s=>{var l=s.xd;delete Wt[l],xt.push(s),vr.splice(vr.indexOf(s),1),s.xd=0,uo(l)};function ps(){ls.forEach(s=>s())}var cs=s=>new Promise(l=>{s.onmessage=y=>{var S=(y=y.data).yd;if(y.Ed&&y.Ed!=ii()){var I=Wt[y.Ed];I?I.postMessage(y,y.Ld):k(`Internal error! Worker sent a message "${S}" to target pthread ${y.Ed}, but that thread no longer exists!`)}else S==="checkMailbox"?Qr():S==="spawnThread"?os(y):S==="cleanupThread"?ds(Wt[y.ee]):S==="loaded"?(s.loaded=!0,l(s)):S==="alert"?alert(`Thread ${y.fe}: ${y.text}`):y.target==="setimmediate"?s.postMessage(y):S==="callHandler"?i[y.Nd](...y.args):S&&k(`worker sent an unknown command ${S}`)},s.onerror=y=>{throw k(`worker sent an error! ${y.filename}:${y.lineno}: ${y.message}`),y};var c,h=[];for(c of[])i.propertyIsEnumerable(c)&&h.push(c);s.postMessage({yd:"load",Od:h,he:C,ie:E})});function hs(){var s=new Worker(import.meta.url.startsWith("file:")?new URL(""+new URL("ort.webgpu.bundle.min-CEayb2S6.mjs",import.meta.url).href,import.meta.url):new URL(import.meta.url),{type:"module",workerData:"em-pthread",name:"em-pthread"});xt.push(s)}var Zm=s=>{$e();var l=ye()[s+52>>>2>>>0];s=ye()[s+56>>>2>>>0],co(l,l-s),oe(l)},Xm=(s,l)=>{vt=0,s=ia(s,l),0<vt?z=s:ta(s)},Kr=[];function Ym(s){var l=new Wi(s>>>=0);if(B()[l.wd+12>>>0]==0){var c=1;B()[l.wd+12>>>0]=c}return c=0,B()[l.wd+13>>>0]=c,Kr.push(l),fo(s),go(s)}var sr=0,Jm=()=>{le(0,0);var s=Kr.pop();ho(s.Gd),sr=0};class Wi{constructor(l){this.Gd=l,this.wd=l-24}}function eg(s){throw sr||(sr=s>>>0),sr}var Li=s=>{var l=sr;if(!l)return kr(0),0;var c=new Wi(l);ye()[c.wd+16>>>2>>>0]=l;var h=ye()[c.wd+4>>>2>>>0];if(!h)return kr(0),l;for(var y of s){if(y===0||y===h)break;if(mo(y,h,c.wd+16))return kr(y),l}return kr(h),l};function tg(){return Li([])}function rg(s){return Li([s>>>0])}function ig(s,l){return Li([s>>>0,l>>>0])}var ag=()=>{var s=Kr.pop();s||ht("no exception to throw");var l=s.Gd;if(B()[s.wd+13>>>0]==0){Kr.push(s);var c=1;B()[s.wd+13>>>0]=c,c=0,B()[s.wd+12>>>0]=c}throw sr=l};function ng(s,l,c){var h=new Wi(s>>>=0);throw l>>>=0,c>>>=0,ye()[h.wd+16>>>2>>>0]=0,ye()[h.wd+4>>>2>>>0]=l,ye()[h.wd+8>>>2>>>0]=c,sr=s}function fs(s,l,c,h){return p?ke(2,1,s,l,c,h):ms(s,l,c,h)}function ms(s,l,c,h){if(s>>>=0,c>>>=0,h>>>=0,f===void 0)return 6;var y=[];return p&&y.length===0?fs(s,l>>>=0,c,h):(s={ce:c,xd:s,Fd:h,Ld:y},p?(s.yd="spawnThread",postMessage(s,y),0):os(s))}var gs=typeof TextDecoder<"u"?new TextDecoder:void 0,ys=(s,l=0,c=NaN)=>{var h=(l>>>=0)+c;for(c=l;s[c]&&!(c>=h);)++c;if(16<c-l&&s.buffer&&gs)return gs.decode(s.buffer instanceof ArrayBuffer?s.subarray(l,c):s.slice(l,c));for(h="";l<c;){var y=s[l++];if(128&y){var S=63&s[l++];if((224&y)==192)h+=String.fromCharCode((31&y)<<6|S);else{var I=63&s[l++];65536>(y=(240&y)==224?(15&y)<<12|S<<6|I:(7&y)<<18|S<<12|I<<6|63&s[l++])?h+=String.fromCharCode(y):(y-=65536,h+=String.fromCharCode(55296|y>>10,56320|1023&y))}}else h+=String.fromCharCode(y)}return h},ze=(s,l)=>(s>>>=0)?ys(q(),s,l):"";function _s(s,l,c){return p?ke(3,1,s,l,c):0}function ws(s,l){if(p)return ke(4,1,s,l)}var bs=s=>{for(var l=0,c=0;c<s.length;++c){var h=s.charCodeAt(c);127>=h?l++:2047>=h?l+=2:55296<=h&&57343>=h?(l+=4,++c):l+=3}return l},or=(s,l,c)=>{var h=q();if(l>>>=0,0<c){var y=l;c=l+c-1;for(var S=0;S<s.length;++S){var I=s.charCodeAt(S);if(55296<=I&&57343>=I&&(I=65536+((1023&I)<<10)|1023&s.charCodeAt(++S)),127>=I){if(l>=c)break;h[l++>>>0]=I}else{if(2047>=I){if(l+1>=c)break;h[l++>>>0]=192|I>>6}else{if(65535>=I){if(l+2>=c)break;h[l++>>>0]=224|I>>12}else{if(l+3>=c)break;h[l++>>>0]=240|I>>18,h[l++>>>0]=128|I>>12&63}h[l++>>>0]=128|I>>6&63}h[l++>>>0]=128|63&I}}h[l>>>0]=0,s=l-y}else s=0;return s};function $s(s,l){if(p)return ke(5,1,s,l)}function vs(s,l,c){if(p)return ke(6,1,s,l,c)}function xs(s,l,c){return p?ke(7,1,s,l,c):0}function Ss(s,l){if(p)return ke(8,1,s,l)}function ks(s,l,c){if(p)return ke(9,1,s,l,c)}function Ts(s,l,c,h){if(p)return ke(10,1,s,l,c,h)}function Cs(s,l,c,h){if(p)return ke(11,1,s,l,c,h)}function Is(s,l,c,h){if(p)return ke(12,1,s,l,c,h)}function Es(s){if(p)return ke(13,1,s)}function zs(s,l){if(p)return ke(14,1,s,l)}function As(s,l,c){if(p)return ke(15,1,s,l,c)}var Os,St,sg=()=>ht(""),ut=s=>{for(var l="";q()[s>>>0];)l+=Os[q()[s++>>>0]];return l},qi={},Vi={};function ft(s,l,c={}){return(function(h,y,S={}){var I=y.name;if(!h)throw new St(`type "${I}" must have a positive integer typeid pointer`);if(Vi.hasOwnProperty(h)){if(S.Pd)return;throw new St(`Cannot register type '${I}' twice`)}Vi[h]=y,qi.hasOwnProperty(h)&&(y=qi[h],delete qi[h],y.forEach(A=>A()))})(s,l,c)}var Ms=(s,l,c)=>{switch(l){case 1:return c?h=>B()[h>>>0]:h=>q()[h>>>0];case 2:return c?h=>fe()[h>>>1>>>0]:h=>Se()[h>>>1>>>0];case 4:return c?h=>D()[h>>>2>>>0]:h=>ye()[h>>>2>>>0];case 8:return c?h=>Y[h>>>3]:h=>G[h>>>3];default:throw new TypeError(`invalid integer width (${l}): ${s}`)}};function og(s,l,c){c>>>=0,ft(s>>>=0,{name:l=ut(l>>>0),fromWireType:h=>h,toWireType:function(h,y){if(typeof y!="bigint"&&typeof y!="number")throw y=y===null?"null":(h=typeof y)=="object"||h==="array"||h==="function"?y.toString():""+y,new TypeError(`Cannot convert "${y}" to ${this.name}`);return typeof y=="number"&&(y=BigInt(y)),y},zd:kt,readValueFromPointer:Ms(l,c,l.indexOf("u")==-1),Ad:null})}var kt=8;function ug(s,l,c,h){ft(s>>>=0,{name:l=ut(l>>>0),fromWireType:function(y){return!!y},toWireType:function(y,S){return S?c:h},zd:kt,readValueFromPointer:function(y){return this.fromWireType(q()[y>>>0])},Ad:null})}var Gi=[],mt=[];function Fi(s){9<(s>>>=0)&&--mt[s+1]==0&&(mt[s]=void 0,Gi.push(s))}var Fe=s=>{if(!s)throw new St("Cannot use deleted val. handle = "+s);return mt[s]},Ze=s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let l=Gi.pop()||mt.length;return mt[l]=s,mt[l+1]=1,l}};function Hi(s){return this.fromWireType(ye()[s>>>2>>>0])}var lg={name:"emscripten::val",fromWireType:s=>{var l=Fe(s);return Fi(s),l},toWireType:(s,l)=>Ze(l),zd:kt,readValueFromPointer:Hi,Ad:null};function dg(s){return ft(s>>>0,lg)}var pg=(s,l)=>{switch(l){case 4:return function(c){return this.fromWireType(Qe()[c>>>2>>>0])};case 8:return function(c){return this.fromWireType(qe()[c>>>3>>>0])};default:throw new TypeError(`invalid float width (${l}): ${s}`)}};function cg(s,l,c){c>>>=0,ft(s>>>=0,{name:l=ut(l>>>0),fromWireType:h=>h,toWireType:(h,y)=>y,zd:kt,readValueFromPointer:pg(l,c),Ad:null})}function hg(s,l,c,h,y){if(s>>>=0,c>>>=0,l=ut(l>>>0),y===-1&&(y=4294967295),y=A=>A,h===0){var S=32-8*c;y=A=>A<<S>>>S}var I=l.includes("unsigned")?function(A,R){return R>>>0}:function(A,R){return R};ft(s,{name:l,fromWireType:y,toWireType:I,zd:kt,readValueFromPointer:Ms(l,c,h!==0),Ad:null})}function fg(s,l,c){function h(S){var I=ye()[S>>>2>>>0];return S=ye()[S+4>>>2>>>0],new y(B().buffer,S,I)}var y=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][l];ft(s>>>=0,{name:c=ut(c>>>0),fromWireType:h,zd:kt,readValueFromPointer:h},{Pd:!0})}function mg(s,l){ft(s>>>=0,{name:l=ut(l>>>0),fromWireType:function(c){for(var h,y=ye()[c>>>2>>>0],S=c+4,I=S,A=0;A<=y;++A){var R=S+A;A!=y&&q()[R>>>0]!=0||(I=ze(I,R-I),h===void 0?h=I:(h+="\0",h+=I),I=R+1)}return dt(c),h},toWireType:function(c,h){h instanceof ArrayBuffer&&(h=new Uint8Array(h));var y=typeof h=="string";if(!(y||h instanceof Uint8Array||h instanceof Uint8ClampedArray||h instanceof Int8Array))throw new St("Cannot pass non-string to std::string");var S=y?bs(h):h.length,I=ai(4+S+1),A=I+4;if(ye()[I>>>2>>>0]=S,y)or(h,A,S+1);else if(y)for(y=0;y<S;++y){var R=h.charCodeAt(y);if(255<R)throw dt(I),new St("String has UTF-16 code units that do not fit in 8 bits");q()[A+y>>>0]=R}else for(y=0;y<S;++y)q()[A+y>>>0]=h[y];return c!==null&&c.push(dt,I),I},zd:kt,readValueFromPointer:Hi,Ad(c){dt(c)}})}var Rs=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,gg=(s,l)=>{for(var c=s>>1,h=c+l/2;!(c>=h)&&Se()[c>>>0];)++c;if(32<(c<<=1)-s&&Rs)return Rs.decode(q().slice(s,c));for(c="",h=0;!(h>=l/2);++h){var y=fe()[s+2*h>>>1>>>0];if(y==0)break;c+=String.fromCharCode(y)}return c},yg=(s,l,c)=>{if(c??(c=2147483647),2>c)return 0;var h=l;c=(c-=2)<2*s.length?c/2:s.length;for(var y=0;y<c;++y){var S=s.charCodeAt(y);fe()[l>>>1>>>0]=S,l+=2}return fe()[l>>>1>>>0]=0,l-h},_g=s=>2*s.length,wg=(s,l)=>{for(var c=0,h="";!(c>=l/4);){var y=D()[s+4*c>>>2>>>0];if(y==0)break;++c,65536<=y?(y-=65536,h+=String.fromCharCode(55296|y>>10,56320|1023&y)):h+=String.fromCharCode(y)}return h},bg=(s,l,c)=>{if(l>>>=0,c??(c=2147483647),4>c)return 0;var h=l;c=h+c-4;for(var y=0;y<s.length;++y){var S=s.charCodeAt(y);if(55296<=S&&57343>=S&&(S=65536+((1023&S)<<10)|1023&s.charCodeAt(++y)),D()[l>>>2>>>0]=S,(l+=4)+4>c)break}return D()[l>>>2>>>0]=0,l-h},$g=s=>{for(var l=0,c=0;c<s.length;++c){var h=s.charCodeAt(c);55296<=h&&57343>=h&&++c,l+=4}return l};function vg(s,l,c){if(s>>>=0,l>>>=0,c=ut(c>>>=0),l===2)var h=gg,y=yg,S=_g,I=A=>Se()[A>>>1>>>0];else l===4&&(h=wg,y=bg,S=$g,I=A=>ye()[A>>>2>>>0]);ft(s,{name:c,fromWireType:A=>{for(var R,L=ye()[A>>>2>>>0],H=A+4,te=0;te<=L;++te){var de=A+4+te*l;te!=L&&I(de)!=0||(H=h(H,de-H),R===void 0?R=H:(R+="\0",R+=H),H=de+l)}return dt(A),R},toWireType:(A,R)=>{if(typeof R!="string")throw new St(`Cannot pass non-string to C++ string type ${c}`);var L=S(R),H=ai(4+L+l);return ye()[H>>>2>>>0]=L/l,y(R,H+4,L+l),A!==null&&A.push(dt,H),H},zd:kt,readValueFromPointer:Hi,Ad(A){dt(A)}})}function xg(s,l){ft(s>>>=0,{Qd:!0,name:l=ut(l>>>0),zd:0,fromWireType:()=>{},toWireType:()=>{}})}function Sg(s){ea(s>>>0,!d,1,!u,131072,!1),ps()}var ji=s=>{if(!j)try{if(s(),!(0<vt))try{p?ta(z):Pi(z)}catch(l){l instanceof Ni||l=="unwind"||b(0,l)}}catch(l){l instanceof Ni||l=="unwind"||b(0,l)}};function Ki(s){s>>>=0,typeof Atomics.ge=="function"&&(Atomics.ge(D(),s>>>2,s).value.then(Qr),s+=128,Atomics.store(D(),s>>>2,1))}var Qr=()=>{var s=ii();s&&(Ki(s),ji(po))};function kg(s,l){(s>>>=0)==l>>>0?setTimeout(Qr):p?postMessage({Ed:s,yd:"checkMailbox"}):(s=Wt[s])&&s.postMessage({yd:"checkMailbox"})}var Qi=[];function Tg(s,l,c,h,y){for(l>>>=0,h/=2,Qi.length=h,c=y>>>0>>>3,y=0;y<h;y++)Qi[y]=Y[c+2*y]?Y[c+2*y+1]:qe()[c+2*y+1>>>0];return(l?Bi[l]:_y[s])(...Qi)}var Cg=()=>{vt=0};function Ig(s){s>>>=0,p?postMessage({yd:"cleanupThread",ee:s}):ds(Wt[s])}function Eg(s){}var Zr=(s,l)=>{var c=Vi[s];if(c===void 0)throw s=ao(s),c=ut(s),dt(s),new St(`${l} has unknown type ${c}`);return c},Bs=(s,l,c)=>{var h=[];return s=s.toWireType(h,c),h.length&&(ye()[l>>>2>>>0]=Ze(h)),s};function zg(s,l,c){return l>>>=0,c>>>=0,s=Fe(s>>>0),l=Zr(l,"emval::as"),Bs(l,c,s)}function Ag(s,l){return l>>>=0,s=Fe(s>>>0),(l=Zr(l,"emval::as")).toWireType(null,s)}var Xr=s=>{try{s()}catch(l){ht(l)}},Tt=0,lt=null,Ns=0,Yr=[],Ds={},Us={},Og=0,Zi=null,Mg=[];function Ps(s){return(function(l){if(!j){if(Tt===0){var c=!1,h=!1;l((y=0)=>{if(!j&&(Ns=y,c=!0,h)){Tt=2,Xr(()=>lu(lt)),typeof MainLoop<"u"&&MainLoop.Md&&MainLoop.resume(),y=!1;try{var S=(function(){var R=D()[lt+8>>>2>>>0];return R=P[Us[R]],--vt,R()})()}catch(R){S=R,y=!0}var I=!1;if(!lt){var A=Zi;A&&(Zi=null,(y?A.reject:A.resolve)(S),I=!0)}if(y&&!I)throw S}}),h=!0,c||(Tt=1,lt=(function(){var y=ai(65548),S=y+12;ye()[y>>>2>>>0]=S,ye()[y+4>>>2>>>0]=S+65536,S=Yr[0];var I=Ds[S];return I===void 0&&(I=Og++,Ds[S]=I,Us[I]=S),S=I,D()[y+8>>>2>>>0]=S,y})(),typeof MainLoop<"u"&&MainLoop.Md&&MainLoop.pause(),Xr(()=>ou(lt)))}else Tt===2?(Tt=0,Xr(du),dt(lt),lt=null,Mg.forEach(ji)):ht(`invalid state: ${Tt}`);return Ns}})(l=>{s().then(l)})}function Rg(s){return s>>>=0,Ps(async()=>{var l=await Fe(s);return Ze(l)})}var Jr=[];function Bg(s,l,c,h){return c>>>=0,h>>>=0,(s=Jr[s>>>0])(null,l=Fe(l>>>0),c,h)}var Ng={},ei=s=>{var l=Ng[s];return l===void 0?ut(s):l};function Dg(s,l,c,h,y){return c>>>=0,h>>>=0,y>>>=0,(s=Jr[s>>>0])(l=Fe(l>>>0),l[c=ei(c)],h,y)}var Ws=()=>typeof globalThis=="object"?globalThis:Function("return this")();function Ug(s){return(s>>>=0)==0?Ze(Ws()):(s=ei(s),Ze(Ws()[s]))}var Pg=s=>{var l=Jr.length;return Jr.push(s),l},Wg=(s,l)=>{for(var c=Array(s),h=0;h<s;++h)c[h]=Zr(ye()[l+4*h>>>2>>>0],"parameter "+h);return c},Ls=(s,l)=>Object.defineProperty(l,"name",{value:s});function Lg(s,l,c){var h=(l=Wg(s,l>>>0)).shift();s--;var y=`return function (obj, func, destructorsRef, args) {
`,S=0,I=[];c===0&&I.push("obj");for(var A=["retType"],R=[h],L=0;L<s;++L)I.push("arg"+L),A.push("argType"+L),R.push(l[L]),y+=`  var arg${L} = argType${L}.readValueFromPointer(args${S?"+"+S:""});
`,S+=l[L].zd;return y+=`  var rv = ${c===1?"new func":"func.call"}(${I.join(", ")});
`,h.Qd||(A.push("emval_returnValue"),R.push(Bs),y+=`  return emval_returnValue(retType, destructorsRef, rv);
`),A.push(y+`};
`),s=(function(H){var te=Function;if(!(te instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof te} which is not a function`);var de=Ls(te.name||"unknownFunctionName",function(){});return de.prototype=te.prototype,de=new de,(H=te.apply(de,H))instanceof Object?H:de})(A)(...R),c=`methodCaller<(${l.map(H=>H.name).join(", ")}) => ${h.name}>`,Pg(Ls(c,s))}function qg(s){return s=ei(s>>>0),Ze(i[s])}function Vg(s,l){return l>>>=0,s=Fe(s>>>0),l=Fe(l),Ze(s[l])}function Gg(s){9<(s>>>=0)&&(mt[s+1]+=1)}function Fg(){return Ze([])}function Hg(s){s=Fe(s>>>0);for(var l=Array(s.length),c=0;c<s.length;c++)l[c]=s[c];return Ze(l)}function jg(s){return Ze(ei(s>>>0))}function Kg(){return Ze({})}function Qg(s){for(var l=Fe(s>>>=0);l.length;){var c=l.pop();l.pop()(c)}Fi(s)}function Zg(s,l,c){l>>>=0,c>>>=0,s=Fe(s>>>0),l=Fe(l),c=Fe(c),s[l]=c}function Xg(s,l){return l>>>=0,s=(s=Zr(s>>>0,"_emval_take_value")).readValueFromPointer(l),Ze(s)}function Yg(s,l){s=-9007199254740992>s||9007199254740992<s?NaN:Number(s),l>>>=0,s=new Date(1e3*s),D()[l>>>2>>>0]=s.getUTCSeconds(),D()[l+4>>>2>>>0]=s.getUTCMinutes(),D()[l+8>>>2>>>0]=s.getUTCHours(),D()[l+12>>>2>>>0]=s.getUTCDate(),D()[l+16>>>2>>>0]=s.getUTCMonth(),D()[l+20>>>2>>>0]=s.getUTCFullYear()-1900,D()[l+24>>>2>>>0]=s.getUTCDay(),s=(s.getTime()-Date.UTC(s.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,D()[l+28>>>2>>>0]=s}var qs=s=>s%4==0&&(s%100!=0||s%400==0),Vs=[0,31,60,91,121,152,182,213,244,274,305,335],Gs=[0,31,59,90,120,151,181,212,243,273,304,334];function Jg(s,l){s=-9007199254740992>s||9007199254740992<s?NaN:Number(s),l>>>=0,s=new Date(1e3*s),D()[l>>>2>>>0]=s.getSeconds(),D()[l+4>>>2>>>0]=s.getMinutes(),D()[l+8>>>2>>>0]=s.getHours(),D()[l+12>>>2>>>0]=s.getDate(),D()[l+16>>>2>>>0]=s.getMonth(),D()[l+20>>>2>>>0]=s.getFullYear()-1900,D()[l+24>>>2>>>0]=s.getDay();var c=(qs(s.getFullYear())?Vs:Gs)[s.getMonth()]+s.getDate()-1|0;D()[l+28>>>2>>>0]=c,D()[l+36>>>2>>>0]=-60*s.getTimezoneOffset(),c=new Date(s.getFullYear(),6,1).getTimezoneOffset();var h=new Date(s.getFullYear(),0,1).getTimezoneOffset();s=0|(c!=h&&s.getTimezoneOffset()==Math.min(h,c)),D()[l+32>>>2>>>0]=s}function ey(s){s>>>=0;var l=new Date(D()[s+20>>>2>>>0]+1900,D()[s+16>>>2>>>0],D()[s+12>>>2>>>0],D()[s+8>>>2>>>0],D()[s+4>>>2>>>0],D()[s>>>2>>>0],0),c=D()[s+32>>>2>>>0],h=l.getTimezoneOffset(),y=new Date(l.getFullYear(),6,1).getTimezoneOffset(),S=new Date(l.getFullYear(),0,1).getTimezoneOffset(),I=Math.min(S,y);return 0>c?D()[s+32>>>2>>>0]=+(y!=S&&I==h):0<c!=(I==h)&&(y=Math.max(S,y),l.setTime(l.getTime()+6e4*((0<c?I:y)-h))),D()[s+24>>>2>>>0]=l.getDay(),c=(qs(l.getFullYear())?Vs:Gs)[l.getMonth()]+l.getDate()-1|0,D()[s+28>>>2>>>0]=c,D()[s>>>2>>>0]=l.getSeconds(),D()[s+4>>>2>>>0]=l.getMinutes(),D()[s+8>>>2>>>0]=l.getHours(),D()[s+12>>>2>>>0]=l.getDate(),D()[s+16>>>2>>>0]=l.getMonth(),D()[s+20>>>2>>>0]=l.getYear(),s=l.getTime(),BigInt(isNaN(s)?-1:s/1e3)}function Fs(s,l,c,h,y,S,I){return p?ke(16,1,s,l,c,h,y,S,I):-52}function Hs(s,l,c,h,y,S){if(p)return ke(17,1,s,l,c,h,y,S)}var xr={},ty=()=>performance.timeOrigin+performance.now();function js(s,l){if(p)return ke(18,1,s,l);if(xr[s]&&(clearTimeout(xr[s].id),delete xr[s]),!l)return 0;var c=setTimeout(()=>{delete xr[s],ji(()=>lo(s,performance.timeOrigin+performance.now()))},l);return xr[s]={id:c,ke:l},0}function ry(s,l,c,h){s>>>=0,l>>>=0,c>>>=0,h>>>=0;var y=new Date().getFullYear(),S=new Date(y,0,1).getTimezoneOffset();y=new Date(y,6,1).getTimezoneOffset();var I=Math.max(S,y);ye()[s>>>2>>>0]=60*I,D()[l>>>2>>>0]=+(S!=y),s=(l=A=>{var R=Math.abs(A);return`UTC${0<=A?"-":"+"}${String(Math.floor(R/60)).padStart(2,"0")}${String(R%60).padStart(2,"0")}`})(S),l=l(y),y<S?(or(s,c,17),or(l,h,17)):(or(s,h,17),or(l,c,17))}var iy=()=>Date.now();function ay(s,l,c){return 0<=s&&3>=s?(s===0?s=Date.now():s=performance.timeOrigin+performance.now(),Y[c>>>0>>>3]=BigInt(Math.round(1e6*s)),0):28}var Xi=[],Ks=(s,l)=>{Xi.length=0;for(var c;c=q()[s++>>>0];){var h=c!=105;l+=(h&=c!=112)&&l%8?4:0,Xi.push(c==112?ye()[l>>>2>>>0]:c==106?Y[l>>>3]:c==105?D()[l>>>2>>>0]:qe()[l>>>3>>>0]),l+=h?8:4}return Xi};function ny(s,l,c){return s>>>=0,l=Ks(l>>>0,c>>>0),Bi[s](...l)}function sy(s,l,c){return s>>>=0,l=Ks(l>>>0,c>>>0),Bi[s](...l)}var oy=()=>{};function uy(s,l){return k(ze(s>>>0,l>>>0))}var ly=()=>{throw vt+=1,"unwind"};function dy(){return 4294901760}var py=()=>navigator.hardwareConcurrency;function cy(){return ht("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function hy(s){s>>>=0;var l=q().length;if(s<=l||4294901760<s)return!1;for(var c=1;4>=c;c*=2){var h=l*(1+.2/c);h=Math.min(h,s+100663296);e:{h=(Math.min(4294901760,65536*Math.ceil(Math.max(s,h)/65536))-C.buffer.byteLength+65535)/65536|0;try{C.grow(h),$e();var y=1;break e}catch{}y=void 0}if(y)return!0}return!1}var ti=()=>(ht("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),Sr={},Qs=s=>{s.forEach(l=>{ti()})};function fy(){var s=Error().stack.toString().split(`
`);return s[0]=="Error"&&s.shift(),Qs(s),Sr.Kd=ti(),Sr.ae=s,Sr.Kd}function my(s,l,c){if(s>>>=0,l>>>=0,Sr.Kd==s)var h=Sr.ae;else(h=Error().stack.toString().split(`
`))[0]=="Error"&&h.shift(),Qs(h);for(var y=3;h[y]&&ti()!=s;)++y;for(s=0;s<c&&h[s+y];++s)D()[l+4*s>>>2>>>0]=ti();return s}var Yi,Ji={},Zs=()=>{if(!Yi){var s,l={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(s in Ji)Ji[s]===void 0?delete l[s]:l[s]=Ji[s];var c=[];for(s in l)c.push(`${s}=${l[s]}`);Yi=c}return Yi};function Xs(s,l){if(p)return ke(19,1,s,l);s>>>=0,l>>>=0;var c=0;return Zs().forEach((h,y)=>{var S=l+c;for(y=ye()[s+4*y>>>2>>>0]=S,S=0;S<h.length;++S)B()[y++>>>0]=h.charCodeAt(S);B()[y>>>0]=0,c+=h.length+1}),0}function Ys(s,l){if(p)return ke(20,1,s,l);s>>>=0,l>>>=0;var c=Zs();ye()[s>>>2>>>0]=c.length;var h=0;return c.forEach(y=>h+=y.length+1),ye()[l>>>2>>>0]=h,0}function Js(s){return p?ke(21,1,s):52}function eo(s,l,c,h){return p?ke(22,1,s,l,c,h):52}function to(s,l,c,h){return p?ke(23,1,s,l,c,h):70}var gy=[null,[],[]];function ro(s,l,c,h){if(p)return ke(24,1,s,l,c,h);l>>>=0,c>>>=0,h>>>=0;for(var y=0,S=0;S<c;S++){var I=ye()[l>>>2>>>0],A=ye()[l+4>>>2>>>0];l+=8;for(var R=0;R<A;R++){var L=q()[I+R>>>0],H=gy[s];L===0||L===10?((s===1?T:k)(ys(H)),H.length=0):H.push(L)}y+=A}return ye()[h>>>2>>>0]=y,0}function yy(s){return s>>>0}p||(function(){for(var s=i.numThreads-1;s--;)hs();Di.unshift(()=>{Pt++,(function(l){p?l():Promise.all(xt.map(cs)).then(l)})(()=>as())})})();for(var io=Array(256),ri=0;256>ri;++ri)io[ri]=String.fromCharCode(ri);Os=io,St=i.BindingError=class extends Error{constructor(s){super(s),this.name="BindingError"}},i.InternalError=class extends Error{constructor(s){super(s),this.name="InternalError"}},mt.push(0,1,void 0,1,null,1,!0,1,!1,1),i.count_emval_handles=()=>mt.length/2-5-Gi.length;var P,_y=[Ui,us,fs,_s,ws,$s,vs,xs,Ss,ks,Ts,Cs,Is,Es,zs,As,Fs,Hs,js,Xs,Ys,Js,eo,to,ro];(async function(){function s(h,y){return P=h.exports,P=(function(){var S=P,I={};for(let[A,R]of Object.entries(S))I[A]=typeof R=="function"?(...L)=>{Yr.push(A);try{return R(...L)}finally{j||(Yr.pop(),lt&&Tt===1&&Yr.length===0&&(Tt=0,vt+=1,Xr(uu),typeof Fibers<"u"&&Fibers.le()))}}:R;return I})(),P=(function(){var S=P,I=R=>L=>R(L)>>>0,A=R=>()=>R()>>>0;return(S=Object.assign({},S)).Cb=I(S.Cb),S.fc=A(S.fc),S.ic=I(S.ic),S.vc=I(S.vc),S.wc=A(S.wc),S.Ac=I(S.Ac),S})(),ls.push(P.jc),E=y,as(),P}Pt++;var l=ns();if(i.instantiateWasm)return new Promise(h=>{i.instantiateWasm(l,(y,S)=>{s(y,S),h(y.exports)})});if(p)return new Promise(h=>{Ut=y=>{var S=new WebAssembly.Instance(y,ns());h(s(S,y))}});br??(br=i.locateFile?i.locateFile?i.locateFile("ort-wasm-simd-threaded.jsep.wasm",x):x+"ort-wasm-simd-threaded.jsep.wasm":new URL(""+new URL("ort-wasm-simd-threaded.jsep-D5Jk56-t.wasm",import.meta.url).href,import.meta.url).href);try{var c=await(async function(h){var y=br;if(!he&&typeof WebAssembly.instantiateStreaming=="function"&&!me(y))try{var S=fetch(y,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(S,h)}catch(I){k(`wasm streaming compile failed: ${I}`),k("falling back to ArrayBuffer instantiation")}return(async function(I,A){try{var R=await(async function(L){if(!he)try{var H=await g(L);return new Uint8Array(H)}catch{}if(L==br&&he)L=new Uint8Array(he);else{if(!_)throw"both async and sync fetching of the wasm failed";L=_(L)}return L})(I);return await WebAssembly.instantiate(R,A)}catch(L){k(`failed to asynchronously prepare wasm: ${L}`),ht(L)}})(y,h)})(l);return s(c.instance,c.module)}catch(h){return n(h),Promise.reject(h)}})();var ao=s=>(ao=P.Cb)(s),no=()=>(no=P.Db)();i._OrtInit=(s,l)=>(i._OrtInit=P.Eb)(s,l),i._OrtGetLastError=(s,l)=>(i._OrtGetLastError=P.Fb)(s,l),i._OrtCreateSessionOptions=(s,l,c,h,y,S,I,A,R,L)=>(i._OrtCreateSessionOptions=P.Gb)(s,l,c,h,y,S,I,A,R,L),i._OrtAppendExecutionProvider=(s,l)=>(i._OrtAppendExecutionProvider=P.Hb)(s,l),i._OrtAddFreeDimensionOverride=(s,l,c)=>(i._OrtAddFreeDimensionOverride=P.Ib)(s,l,c),i._OrtAddSessionConfigEntry=(s,l,c)=>(i._OrtAddSessionConfigEntry=P.Jb)(s,l,c),i._OrtReleaseSessionOptions=s=>(i._OrtReleaseSessionOptions=P.Kb)(s),i._OrtCreateSession=(s,l,c)=>(i._OrtCreateSession=P.Lb)(s,l,c),i._OrtReleaseSession=s=>(i._OrtReleaseSession=P.Mb)(s),i._OrtGetInputOutputCount=(s,l,c)=>(i._OrtGetInputOutputCount=P.Nb)(s,l,c),i._OrtGetInputName=(s,l)=>(i._OrtGetInputName=P.Ob)(s,l),i._OrtGetOutputName=(s,l)=>(i._OrtGetOutputName=P.Pb)(s,l),i._OrtFree=s=>(i._OrtFree=P.Qb)(s),i._OrtCreateTensor=(s,l,c,h,y,S)=>(i._OrtCreateTensor=P.Rb)(s,l,c,h,y,S),i._OrtGetTensorData=(s,l,c,h,y)=>(i._OrtGetTensorData=P.Sb)(s,l,c,h,y),i._OrtReleaseTensor=s=>(i._OrtReleaseTensor=P.Tb)(s),i._OrtCreateRunOptions=(s,l,c,h)=>(i._OrtCreateRunOptions=P.Ub)(s,l,c,h),i._OrtAddRunConfigEntry=(s,l,c)=>(i._OrtAddRunConfigEntry=P.Vb)(s,l,c),i._OrtReleaseRunOptions=s=>(i._OrtReleaseRunOptions=P.Wb)(s),i._OrtCreateBinding=s=>(i._OrtCreateBinding=P.Xb)(s),i._OrtBindInput=(s,l,c)=>(i._OrtBindInput=P.Yb)(s,l,c),i._OrtBindOutput=(s,l,c,h)=>(i._OrtBindOutput=P.Zb)(s,l,c,h),i._OrtClearBoundOutputs=s=>(i._OrtClearBoundOutputs=P._b)(s),i._OrtReleaseBinding=s=>(i._OrtReleaseBinding=P.$b)(s),i._OrtRunWithBinding=(s,l,c,h,y)=>(i._OrtRunWithBinding=P.ac)(s,l,c,h,y),i._OrtRun=(s,l,c,h,y,S,I,A)=>(i._OrtRun=P.bc)(s,l,c,h,y,S,I,A),i._OrtEndProfiling=s=>(i._OrtEndProfiling=P.cc)(s),i._JsepOutput=(s,l,c)=>(i._JsepOutput=P.dc)(s,l,c),i._JsepGetNodeName=s=>(i._JsepGetNodeName=P.ec)(s);var ii=()=>(ii=P.fc)(),dt=i._free=s=>(dt=i._free=P.gc)(s),ai=i._malloc=s=>(ai=i._malloc=P.ic)(s),ea=(s,l,c,h,y,S)=>(ea=P.kc)(s,l,c,h,y,S),so=()=>(so=P.lc)(),oo=(s,l,c,h,y)=>(oo=P.mc)(s,l,c,h,y),uo=s=>(uo=P.nc)(s),ta=s=>(ta=P.oc)(s),lo=(s,l)=>(lo=P.pc)(s,l),po=()=>(po=P.qc)(),le=(s,l)=>(le=P.rc)(s,l),kr=s=>(kr=P.sc)(s),co=(s,l)=>(co=P.tc)(s,l),oe=s=>(oe=P.uc)(s),ra=s=>(ra=P.vc)(s),ue=()=>(ue=P.wc)(),ho=s=>(ho=P.xc)(s),fo=s=>(fo=P.yc)(s),mo=(s,l,c)=>(mo=P.zc)(s,l,c),go=s=>(go=P.Ac)(s),yo=i.dynCall_iii=(s,l,c)=>(yo=i.dynCall_iii=P.Bc)(s,l,c),_o=i.dynCall_vi=(s,l)=>(_o=i.dynCall_vi=P.Cc)(s,l),ia=i.dynCall_ii=(s,l)=>(ia=i.dynCall_ii=P.Dc)(s,l),wo=i.dynCall_vii=(s,l,c)=>(wo=i.dynCall_vii=P.Ec)(s,l,c),bo=i.dynCall_iiii=(s,l,c,h)=>(bo=i.dynCall_iiii=P.Fc)(s,l,c,h),$o=i.dynCall_viii=(s,l,c,h)=>($o=i.dynCall_viii=P.Gc)(s,l,c,h),vo=i.dynCall_iiiii=(s,l,c,h,y)=>(vo=i.dynCall_iiiii=P.Hc)(s,l,c,h,y),xo=i.dynCall_viiii=(s,l,c,h,y)=>(xo=i.dynCall_viiii=P.Ic)(s,l,c,h,y),So=i.dynCall_viiiiii=(s,l,c,h,y,S,I)=>(So=i.dynCall_viiiiii=P.Jc)(s,l,c,h,y,S,I),ko=i.dynCall_viiiiiii=(s,l,c,h,y,S,I,A)=>(ko=i.dynCall_viiiiiii=P.Kc)(s,l,c,h,y,S,I,A),To=i.dynCall_ji=(s,l)=>(To=i.dynCall_ji=P.Lc)(s,l),Co=i.dynCall_v=s=>(Co=i.dynCall_v=P.Mc)(s),Io=i.dynCall_viiiii=(s,l,c,h,y,S)=>(Io=i.dynCall_viiiii=P.Nc)(s,l,c,h,y,S),Eo=i.dynCall_i=s=>(Eo=i.dynCall_i=P.Oc)(s),zo=i.dynCall_fii=(s,l,c)=>(zo=i.dynCall_fii=P.Pc)(s,l,c),Ao=i.dynCall_viiiiiiii=(s,l,c,h,y,S,I,A,R)=>(Ao=i.dynCall_viiiiiiii=P.Qc)(s,l,c,h,y,S,I,A,R),Oo=i.dynCall_viiiiiiiiii=(s,l,c,h,y,S,I,A,R,L,H)=>(Oo=i.dynCall_viiiiiiiiii=P.Rc)(s,l,c,h,y,S,I,A,R,L,H),Mo=i.dynCall_jiii=(s,l,c,h)=>(Mo=i.dynCall_jiii=P.Sc)(s,l,c,h),Ro=i.dynCall_dii=(s,l,c)=>(Ro=i.dynCall_dii=P.Tc)(s,l,c),Bo=i.dynCall_viiiiiiiii=(s,l,c,h,y,S,I,A,R,L)=>(Bo=i.dynCall_viiiiiiiii=P.Uc)(s,l,c,h,y,S,I,A,R,L),No=i.dynCall_viiiiiiiiiii=(s,l,c,h,y,S,I,A,R,L,H,te)=>(No=i.dynCall_viiiiiiiiiii=P.Vc)(s,l,c,h,y,S,I,A,R,L,H,te),Do=i.dynCall_iiiiii=(s,l,c,h,y,S)=>(Do=i.dynCall_iiiiii=P.Wc)(s,l,c,h,y,S),Uo=i.dynCall_iij=(s,l,c)=>(Uo=i.dynCall_iij=P.Xc)(s,l,c),Po=i.dynCall_iiiiiiiiii=(s,l,c,h,y,S,I,A,R,L)=>(Po=i.dynCall_iiiiiiiiii=P.Yc)(s,l,c,h,y,S,I,A,R,L),Wo=i.dynCall_iiiiiiiiiii=(s,l,c,h,y,S,I,A,R,L,H)=>(Wo=i.dynCall_iiiiiiiiiii=P.Zc)(s,l,c,h,y,S,I,A,R,L,H),Lo=i.dynCall_vij=(s,l,c)=>(Lo=i.dynCall_vij=P._c)(s,l,c),qo=i.dynCall_iiif=(s,l,c,h)=>(qo=i.dynCall_iiif=P.$c)(s,l,c,h),Vo=i.dynCall_iiij=(s,l,c,h)=>(Vo=i.dynCall_iiij=P.ad)(s,l,c,h),Go=i.dynCall_fiii=(s,l,c,h)=>(Go=i.dynCall_fiii=P.bd)(s,l,c,h),Fo=i.dynCall_viiiiiiiiiiiii=(s,l,c,h,y,S,I,A,R,L,H,te,de,xe)=>(Fo=i.dynCall_viiiiiiiiiiiii=P.cd)(s,l,c,h,y,S,I,A,R,L,H,te,de,xe),Ho=i.dynCall_vjiii=(s,l,c,h,y)=>(Ho=i.dynCall_vjiii=P.dd)(s,l,c,h,y),jo=i.dynCall_vif=(s,l,c)=>(jo=i.dynCall_vif=P.ed)(s,l,c),Ko=i.dynCall_iiiiiii=(s,l,c,h,y,S,I)=>(Ko=i.dynCall_iiiiiii=P.fd)(s,l,c,h,y,S,I),Qo=i.dynCall_iiiij=(s,l,c,h,y)=>(Qo=i.dynCall_iiiij=P.gd)(s,l,c,h,y),Zo=i.dynCall_iiiiiiii=(s,l,c,h,y,S,I,A)=>(Zo=i.dynCall_iiiiiiii=P.hd)(s,l,c,h,y,S,I,A),Xo=i.dynCall_viiiiiiiiiiii=(s,l,c,h,y,S,I,A,R,L,H,te,de)=>(Xo=i.dynCall_viiiiiiiiiiii=P.id)(s,l,c,h,y,S,I,A,R,L,H,te,de),Yo=i.dynCall_diii=(s,l,c,h)=>(Yo=i.dynCall_diii=P.jd)(s,l,c,h),Jo=i.dynCall_jiiii=(s,l,c,h,y)=>(Jo=i.dynCall_jiiii=P.kd)(s,l,c,h,y),eu=i.dynCall_viiij=(s,l,c,h,y)=>(eu=i.dynCall_viiij=P.ld)(s,l,c,h,y),tu=i.dynCall_fiiii=(s,l,c,h,y)=>(tu=i.dynCall_fiiii=P.md)(s,l,c,h,y),ru=i.dynCall_viiif=(s,l,c,h,y)=>(ru=i.dynCall_viiif=P.nd)(s,l,c,h,y),iu=i.dynCall_diiii=(s,l,c,h,y)=>(iu=i.dynCall_diiii=P.od)(s,l,c,h,y),au=i.dynCall_viiid=(s,l,c,h,y)=>(au=i.dynCall_viiid=P.pd)(s,l,c,h,y),nu=i.dynCall_iiiijii=(s,l,c,h,y,S,I)=>(nu=i.dynCall_iiiijii=P.qd)(s,l,c,h,y,S,I),su=i.dynCall_iiiiiij=(s,l,c,h,y,S,I)=>(su=i.dynCall_iiiiiij=P.rd)(s,l,c,h,y,S,I),ou=s=>(ou=P.sd)(s),uu=()=>(uu=P.td)(),lu=s=>(lu=P.ud)(s),du=()=>(du=P.vd)();function wy(s,l,c){var h=ue();try{wo(s,l,c)}catch(y){if(oe(h),y!==y+0)throw y;le(1,0)}}function by(s,l,c){var h=ue();try{return yo(s,l,c)}catch(y){if(oe(h),y!==y+0)throw y;le(1,0)}}function $y(s,l){var c=ue();try{_o(s,l)}catch(h){if(oe(c),h!==h+0)throw h;le(1,0)}}function vy(s,l){var c=ue();try{return ia(s,l)}catch(h){if(oe(c),h!==h+0)throw h;le(1,0)}}function xy(s,l,c,h){var y=ue();try{return bo(s,l,c,h)}catch(S){if(oe(y),S!==S+0)throw S;le(1,0)}}function Sy(s,l,c,h,y){var S=ue();try{xo(s,l,c,h,y)}catch(I){if(oe(S),I!==I+0)throw I;le(1,0)}}function ky(s,l,c,h,y){var S=ue();try{return vo(s,l,c,h,y)}catch(I){if(oe(S),I!==I+0)throw I;le(1,0)}}function Ty(s,l,c,h){var y=ue();try{$o(s,l,c,h)}catch(S){if(oe(y),S!==S+0)throw S;le(1,0)}}function Cy(s,l,c,h,y,S,I){var A=ue();try{return Ko(s,l,c,h,y,S,I)}catch(R){if(oe(A),R!==R+0)throw R;le(1,0)}}function Iy(s){var l=ue();try{Co(s)}catch(c){if(oe(l),c!==c+0)throw c;le(1,0)}}function Ey(s,l,c){var h=ue();try{return Uo(s,l,c)}catch(y){if(oe(h),y!==y+0)throw y;le(1,0)}}function zy(s,l,c,h,y,S){var I=ue();try{Io(s,l,c,h,y,S)}catch(A){if(oe(I),A!==A+0)throw A;le(1,0)}}function Ay(s,l,c){var h=ue();try{Lo(s,l,c)}catch(y){if(oe(h),y!==y+0)throw y;le(1,0)}}function Oy(s,l,c,h,y,S,I){var A=ue();try{So(s,l,c,h,y,S,I)}catch(R){if(oe(A),R!==R+0)throw R;le(1,0)}}function My(s,l,c,h,y,S,I,A){var R=ue();try{ko(s,l,c,h,y,S,I,A)}catch(L){if(oe(R),L!==L+0)throw L;le(1,0)}}function Ry(s,l,c,h,y,S){var I=ue();try{return Do(s,l,c,h,y,S)}catch(A){if(oe(I),A!==A+0)throw A;le(1,0)}}function By(s,l,c,h,y,S,I,A){var R=ue();try{return Zo(s,l,c,h,y,S,I,A)}catch(L){if(oe(R),L!==L+0)throw L;le(1,0)}}function Ny(s,l,c,h,y,S,I,A,R,L){var H=ue();try{Bo(s,l,c,h,y,S,I,A,R,L)}catch(te){if(oe(H),te!==te+0)throw te;le(1,0)}}function Dy(s,l,c,h,y,S,I,A,R){var L=ue();try{Ao(s,l,c,h,y,S,I,A,R)}catch(H){if(oe(L),H!==H+0)throw H;le(1,0)}}function Uy(s){var l=ue();try{return Eo(s)}catch(c){if(oe(l),c!==c+0)throw c;le(1,0)}}function Py(s,l,c,h,y,S,I,A,R,L){var H=ue();try{return Po(s,l,c,h,y,S,I,A,R,L)}catch(te){if(oe(H),te!==te+0)throw te;le(1,0)}}function Wy(s,l,c){var h=ue();try{return zo(s,l,c)}catch(y){if(oe(h),y!==y+0)throw y;le(1,0)}}function Ly(s,l,c,h){var y=ue();try{return Mo(s,l,c,h)}catch(S){if(oe(y),S!==S+0)throw S;return le(1,0),0n}}function qy(s,l,c){var h=ue();try{return Ro(s,l,c)}catch(y){if(oe(h),y!==y+0)throw y;le(1,0)}}function Vy(s,l,c,h,y,S,I,A,R,L,H,te){var de=ue();try{No(s,l,c,h,y,S,I,A,R,L,H,te)}catch(xe){if(oe(de),xe!==xe+0)throw xe;le(1,0)}}function Gy(s,l,c,h,y,S,I,A,R,L,H){var te=ue();try{Oo(s,l,c,h,y,S,I,A,R,L,H)}catch(de){if(oe(te),de!==de+0)throw de;le(1,0)}}function Fy(s,l,c,h,y,S,I,A,R,L,H){var te=ue();try{return Wo(s,l,c,h,y,S,I,A,R,L,H)}catch(de){if(oe(te),de!==de+0)throw de;le(1,0)}}function Hy(s,l,c,h){var y=ue();try{return qo(s,l,c,h)}catch(S){if(oe(y),S!==S+0)throw S;le(1,0)}}function jy(s,l,c,h){var y=ue();try{return Vo(s,l,c,h)}catch(S){if(oe(y),S!==S+0)throw S;le(1,0)}}function Ky(s,l,c,h){var y=ue();try{return Go(s,l,c,h)}catch(S){if(oe(y),S!==S+0)throw S;le(1,0)}}function Qy(s,l,c,h,y,S,I,A,R,L,H,te,de,xe){var Xe=ue();try{Fo(s,l,c,h,y,S,I,A,R,L,H,te,de,xe)}catch(Tr){if(oe(Xe),Tr!==Tr+0)throw Tr;le(1,0)}}function Zy(s,l,c,h,y){var S=ue();try{Ho(s,l,c,h,y)}catch(I){if(oe(S),I!==I+0)throw I;le(1,0)}}function Xy(s,l,c){var h=ue();try{jo(s,l,c)}catch(y){if(oe(h),y!==y+0)throw y;le(1,0)}}function Yy(s,l){var c=ue();try{return To(s,l)}catch(h){if(oe(c),h!==h+0)throw h;return le(1,0),0n}}function Jy(s,l,c,h,y){var S=ue();try{return Qo(s,l,c,h,y)}catch(I){if(oe(S),I!==I+0)throw I;le(1,0)}}function e0(s,l,c,h,y,S,I,A,R,L,H,te,de){var xe=ue();try{Xo(s,l,c,h,y,S,I,A,R,L,H,te,de)}catch(Xe){if(oe(xe),Xe!==Xe+0)throw Xe;le(1,0)}}function t0(s,l,c,h){var y=ue();try{return Yo(s,l,c,h)}catch(S){if(oe(y),S!==S+0)throw S;le(1,0)}}function r0(s,l,c,h,y){var S=ue();try{return Jo(s,l,c,h,y)}catch(I){if(oe(S),I!==I+0)throw I;return le(1,0),0n}}function i0(s,l,c,h,y){var S=ue();try{eu(s,l,c,h,y)}catch(I){if(oe(S),I!==I+0)throw I;le(1,0)}}function a0(s,l,c,h,y){var S=ue();try{return tu(s,l,c,h,y)}catch(I){if(oe(S),I!==I+0)throw I;le(1,0)}}function n0(s,l,c,h,y){var S=ue();try{ru(s,l,c,h,y)}catch(I){if(oe(S),I!==I+0)throw I;le(1,0)}}function s0(s,l,c,h,y){var S=ue();try{return iu(s,l,c,h,y)}catch(I){if(oe(S),I!==I+0)throw I;le(1,0)}}function o0(s,l,c,h,y){var S=ue();try{au(s,l,c,h,y)}catch(I){if(oe(S),I!==I+0)throw I;le(1,0)}}function u0(s,l,c,h,y,S,I){var A=ue();try{return nu(s,l,c,h,y,S,I)}catch(R){if(oe(A),R!==R+0)throw R;le(1,0)}}function l0(s,l,c,h,y,S,I){var A=ue();try{return su(s,l,c,h,y,S,I)}catch(R){if(oe(A),R!==R+0)throw R;le(1,0)}}return i.stackSave=()=>ue(),i.stackRestore=s=>oe(s),i.stackAlloc=s=>ra(s),i.setValue=function(s,l,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":B()[s>>>0]=l;break;case"i16":fe()[s>>>1>>>0]=l;break;case"i32":D()[s>>>2>>>0]=l;break;case"i64":Y[s>>>3]=BigInt(l);break;case"float":Qe()[s>>>2>>>0]=l;break;case"double":qe()[s>>>3>>>0]=l;break;case"*":ye()[s>>>2>>>0]=l;break;default:ht(`invalid type for setValue: ${c}`)}},i.getValue=function(s,l="i8"){switch(l.endsWith("*")&&(l="*"),l){case"i1":case"i8":return B()[s>>>0];case"i16":return fe()[s>>>1>>>0];case"i32":return D()[s>>>2>>>0];case"i64":return Y[s>>>3];case"float":return Qe()[s>>>2>>>0];case"double":return qe()[s>>>3>>>0];case"*":return ye()[s>>>2>>>0];default:ht(`invalid type for getValue: ${l}`)}},i.UTF8ToString=ze,i.stringToUTF8=or,i.lengthBytesUTF8=bs,(function s(){if(0<Pt)$r=s;else if(p)a(i),$t();else{for(;0<Di.length;)Di.shift()(i);0<Pt?$r=s:(i.calledRun=!0,j||($t(),a(i)))}})(),i.PTR_SIZE=4,o}),vc=da,fu=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),fu&&da()}),pa,mu,He,xc,si,gu,yu,ca,_u,ha,Sc,fa,kc,In=V(()=>{Cn(),pa=typeof location>"u"?void 0:location.origin,mu=()=>{var e;return(e=import.meta.url)!=null&&e.startsWith("file:")?new URL(new URL(""+new URL("ort.webgpu.bundle.min-CEayb2S6.mjs",import.meta.url).href,import.meta.url).href,pa).href:import.meta.url},He=mu(),xc=()=>{if(He&&!He.startsWith("blob:"))return He.substring(0,He.lastIndexOf("/")+1)},si=(e,t)=>{try{let r=t??He;return(r?new URL(e,r):new URL(e)).origin===pa}catch{return!1}},gu=(e,t)=>{let r=t??He;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},yu=(e,t)=>`${t??"./"}${e}`,ca=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},_u=async e=>(await import(e)).default,ha=(A0(),xi(wc)).default,Sc=async()=>{if(!He)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(si(He))return[void 0,ha()];let e=await ca(He);return[e,ha(e)]},fa=(O0(),xi($c)).default,kc=async(e,t,r)=>{if(!e&&!t&&fa&&He&&si(He))return[void 0,fa];{let a="ort-wasm-simd-threaded.jsep.mjs",n=e??gu(a,t),i=r&&n&&!si(n,t),o=i?await ca(n):n??yu(a,t);return[i?o:void 0,await _u(o)]}}}),ma,oi,Ir,ga,wu,bu,En,Me,ir=V(()=>{In(),oi=!1,Ir=!1,ga=!1,wu=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},bu=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},En=async e=>{if(oi)return Promise.resolve();if(Ir)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(ga)throw new Error("previous call to 'initializeWebAssembly()' failed.");Ir=!0;let t=e.initTimeout,r=e.numThreads;if(!bu())throw new Error("WebAssembly SIMD is not supported in the current environment.");let a=wu();r>1&&!a&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let n=e.wasmPaths,i=typeof n=="string"?n:void 0,o=n==null?void 0:n.mjs,u=(o==null?void 0:o.href)??o,d=n==null?void 0:n.wasm,p=(d==null?void 0:d.href)??d,f=e.wasmBinary,[m,g]=await kc(u,i,r>1),_=!1,w=[];if(t>0&&w.push(new Promise(b=>{setTimeout(()=>{_=!0,b()},t)})),w.push(new Promise((b,x)=>{let $={numThreads:r};if(f)$.wasmBinary=f;else if(p||i)$.locateFile=v=>p??i+v;else if(u&&u.indexOf("blob:")!==0)$.locateFile=v=>new URL(v,u).href;else if(m){let v=xc();v&&($.locateFile=T=>v+T)}g($).then(v=>{Ir=!1,oi=!0,ma=v,b(),m&&URL.revokeObjectURL(m)},v=>{Ir=!1,ga=!0,x(v)})})),await Promise.race(w),_)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Me=()=>{if(oi&&ma)return ma;throw new Error("WebAssembly is not initialized yet.")}}),De,ki,we,zn=V(()=>{ir(),De=(e,t)=>{let r=Me(),a=r.lengthBytesUTF8(e)+1,n=r._malloc(a);return r.stringToUTF8(e,n,a),t.push(n),n},ki=(e,t,r,a)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([n,i])=>{let o=t?t+n:n;if(typeof i=="object")ki(i,o+".",r,a);else if(typeof i=="string"||typeof i=="number")a(o,i.toString());else if(typeof i=="boolean")a(o,i?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof i}`)})},we=e=>{let t=Me(),r=t.stackSave();try{let a=t.PTR_SIZE,n=t.stackAlloc(2*a);t._OrtGetLastError(n,n+a);let i=Number(t.getValue(n,a===4?"i32":"i64")),o=t.getValue(n+a,"*"),u=o?t.UTF8ToString(o):"";throw new Error(`${e} ERROR_CODE: ${i}, ERROR_MESSAGE: ${u}`)}finally{t.stackRestore(r)}}}),Tc,M0=V(()=>{ir(),zn(),Tc=e=>{let t=Me(),r=0,a=[],n=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)n.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log serverity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)n.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(n.terminate=!1);let i=0;return(e==null?void 0:e.tag)!==void 0&&(i=De(e.tag,a)),r=t._OrtCreateRunOptions(n.logSeverityLevel,n.logVerbosityLevel,!!n.terminate,i),r===0&&we("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&ki(e.extra,"",new WeakSet,(o,u)=>{let d=De(o,a),p=De(u,a);t._OrtAddRunConfigEntry(r,d,p)!==0&&we(`Can't set a run config entry: ${o} - ${u}.`)}),[r,a]}catch(i){throw r!==0&&t._OrtReleaseRunOptions(r),a.forEach(o=>t._free(o)),i}}}),$u,vu,xu,Su,Cc,R0=V(()=>{ir(),zn(),$u=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},vu=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},xu=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Su=(e,t,r)=>{for(let a of t){let n=typeof a=="string"?a:a.name;switch(n){case"webnn":if(n="WEBNN",typeof a!="string"){let o=a==null?void 0:a.deviceType;if(o){let u=De("deviceType",r),d=De(o,r);Me()._OrtAddSessionConfigEntry(e,u,d)!==0&&we(`Can't set a session config entry: 'deviceType' - ${o}.`)}}break;case"webgpu":if(n="JS",typeof a!="string"){let o=a;if(o!=null&&o.preferredLayout){if(o.preferredLayout!=="NCHW"&&o.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${o.preferredLayout}`);let u=De("preferredLayout",r),d=De(o.preferredLayout,r);Me()._OrtAddSessionConfigEntry(e,u,d)!==0&&we(`Can't set a session config entry: 'preferredLayout' - ${o.preferredLayout}.`)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${n}`)}let i=De(n,r);Me()._OrtAppendExecutionProvider(e,i)!==0&&we(`Can't append execution provider: ${n}.`)}},Cc=e=>{let t=Me(),r=0,a=[],n=e||{};xu(n);try{let i=$u(n.graphOptimizationLevel??"all"),o=vu(n.executionMode??"sequential"),u=typeof n.logId=="string"?De(n.logId,a):0,d=n.logSeverityLevel??2;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log serverity level is not valid: ${d}`);let p=n.logVerbosityLevel??0;if(!Number.isInteger(p)||p<0||p>4)throw new Error(`log verbosity level is not valid: ${p}`);let f=typeof n.optimizedModelFilePath=="string"?De(n.optimizedModelFilePath,a):0;if(r=t._OrtCreateSessionOptions(i,!!n.enableCpuMemArena,!!n.enableMemPattern,o,!!n.enableProfiling,0,u,d,p,f),r===0&&we("Can't create session options."),n.executionProviders&&Su(r,n.executionProviders,a),n.enableGraphCapture!==void 0){if(typeof n.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${n.enableGraphCapture}`);let m=De("enableGraphCapture",a),g=De(n.enableGraphCapture.toString(),a);t._OrtAddSessionConfigEntry(r,m,g)!==0&&we(`Can't set a session config entry: 'enableGraphCapture' - ${n.enableGraphCapture}.`)}if(n.freeDimensionOverrides)for(let[m,g]of Object.entries(n.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let _=De(m,a);t._OrtAddFreeDimensionOverride(r,_,g)!==0&&we(`Can't set a free dimension override: ${m} - ${g}.`)}return n.extra!==void 0&&ki(n.extra,"",new WeakSet,(m,g)=>{let _=De(m,a),w=De(g,a);t._OrtAddSessionConfigEntry(r,_,w)!==0&&we(`Can't set a session config entry: ${m} - ${g}.`)}),[r,a]}catch(i){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&we("Can't release session options."),a.forEach(o=>t._free(o)),i}}}),dr,Kt,Qt,An,Ti,On,Mn,rn,ne=V(()=>{dr=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Kt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Qt=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],a=typeof t=="number"?t:t.reduce((n,i)=>n*i,1);return r>0?Math.ceil(a*r):void 0},An=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Ti=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},On=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Mn=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",rn=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Rn,Ic=V(()=>{Cn(),Rn=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),a=r?parseInt(r,10):0;if(a<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),i;try{i=new ArrayBuffer(a)}catch(u){if(u instanceof RangeError){let d=Math.ceil(a/65536);i=new WebAssembly.Memory({initial:d,maximum:d}).buffer}else throw u}let o=0;for(;;){let{done:u,value:d}=await n.read();if(u)break;let p=d.byteLength;new Uint8Array(i,o,p).set(d),o+=p}return new Uint8Array(i,0,a)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),ku,Tu,Cu,Iu,Bn,Eu,ge,bt=V(()=>{ne(),ku=["V","I","W","E","F"],Tu=(e,t)=>{console.log(`[${ku[e]},${new Date().toISOString()}]${t}`)},Bn=(e,t)=>{Cu=e,Iu=t},Eu=(e,t)=>{let r=Ti(e),a=Ti(Cu);r>=a&&Tu(r,typeof t=="function"?t():t)},ge=(...e)=>{Iu&&Eu(...e)}}),Nn,Ec=V(()=>{ne(),Nn=(e,t)=>new(An(t))(e)}),Dn=V(()=>{}),ya,ui,li,zu,Au,_a,an,Ou,zc,B0=V(()=>{bt(),Dn(),ya=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),ui=[],li=e=>Math.ceil(Number(e)/16)*16,zu=e=>{for(let t=0;t<ui.length;t++){let r=ui[t];if(e<=r)return r}return Math.ceil(e/16)*16},Au=1,_a=()=>Au++,an=async(e,t,r,a)=>{let n=li(r),i=e.device.createBuffer({size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let o=e.getCommandEncoder();e.endComputePass(),o.copyBufferToBuffer(t,0,i,0,n),e.flush(),await i.mapAsync(GPUMapMode.READ);let u=i.getMappedRange();if(a){let d=a();return d.set(new Uint8Array(u,0,r)),d}else return new Uint8Array(u.slice(0,r))}finally{i.destroy()}},Ou=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of ya)ui.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,a=t.byteOffset,n=t.byteLength,i=li(n),o=this.storageCache.get(e);if(!o)throw new Error("gpu data for uploading does not exist");if(Number(o.originalSize)!==n)throw new Error(`inconsistent data size. gpu data size=${o.originalSize}, data size=${n}`);let u=this.backend.device.createBuffer({mappedAtCreation:!0,size:i,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),d=u.getMappedRange();new Uint8Array(d).set(new Uint8Array(r,a,n)),u.unmap();let p=this.backend.device.createCommandEncoder();p.copyBufferToBuffer(u,0,o.gpuData.buffer,0,i),this.backend.device.queue.submit([p.finish()]),u.destroy(),ge("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let a=this.storageCache.get(t);if(!a)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==a.originalSize)throw new Error("inconsistent source and destination gpu data size");let n=li(r.originalSize),i=this.backend.getCommandEncoder();this.backend.endComputePass(),i.copyBufferToBuffer(r.gpuData.buffer,0,a.gpuData.buffer,0,n)}registerExternalBuffer(e,t,r){let a;if(r){if(a=r[0],e===r[1])return ge("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, buffer is the same, skip.`),a;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else a=_a();return this.storageCache.set(a,{gpuData:{id:a,type:0,buffer:e},originalSize:t}),ge("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, registered.`),a}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ge("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=zu(e),a,n=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,i=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(n||i){let u=(n?this.freeBuffers:this.freeUniformBuffers).get(r);u?u.length>0?a=u.pop():a=this.backend.device.createBuffer({size:r,usage:t}):a=this.backend.device.createBuffer({size:r,usage:t})}else a=this.backend.device.createBuffer({size:r,usage:t});let o={id:_a(),type:0,buffer:a};return this.storageCache.set(o.id,{gpuData:o,originalSize:Number(e)}),ge("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${o.id}`),o}get(e){var t;return(t=this.storageCache.get(e))==null?void 0:t.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ge("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await an(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=ya.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ge("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},zc=(...e)=>new Ou(...e)}),Mu,ve,Ce=V(()=>{Mu=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},ve=e=>new Mu(e)}),Ru,fr,O,Ci,Ac,Oc,Mc,pe=V(()=>{Ru=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},fr=class{static calcShape(e,t,r=!1){let a=e.length,n=t.length;if(a===0)return t;if(n===0)return e;let i=Math.max(e.length,t.length),o=new Array(i);if(r){if(a<2||n<2)return;let u=Ru.calcMatMulShape([e[a-2],e[a-1]],[t[n-2],t[n-1]]);if(u===void 0)return;[o[i-2],o[i-1]]=u}for(let u=r?3:1;u<=i;u++){let d=a-u<0?1:e[a-u],p=n-u<0?1:t[n-u];if(d!==p&&d>1&&p>1)return;let f=Math.max(d,p);if(d&&p)o[i-u]=Math.max(d,p);else{if(f>1)return;o[i-u]=0}}return o}static isValidBroadcast(e,t){let r=e.length,a=t.length;if(r>a)return!1;for(let n=1;n<=r;n++)if(e[r-n]!==1&&e[r-n]!==t[a-n])return!1;return!0}},O=class $i{static size(t){return $i.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let a=t.length;if(a===0)return[];let n=new Array(a),i=a-1;for(;i>=0;){if(t[i]%r===0){n[i]=t[i]/r;break}if(r%t[i]!==0)throw new Error("cannot convert shape");n[i]=1,r/=t[i],i--}for(i--;i>=0;i--)n[i]=t[i];return n}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return $i.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return $i.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,a){let n=1;for(let i=r;i<a;i++){if(t[i]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");n*=Number(t[i])}return n}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let a=new Array(r);a[r-1]=1,a[r-2]=t[r-1];for(let n=r-3;n>=0;--n)a[n]=a[n+1]*t[n+1];return a}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(a=>this.normalizeAxis(a,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(a=>t[a]):t.slice().reverse()}static padShape(t,r){let a=t.length;return t.map((n,i)=>n+r[i]+r[i+a])}static areEqual(t,r){return t.length!==r.length?!1:t.every((a,n)=>a===r[n])}},Ci=class Ur{static adjustPoolAttributes(t,r,a,n,i,o){if(!t&&a.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let u=0;u<r.length-2;u++)u>=a.length?a.push(r[u+2]):a[u]=r[u+2];for(let u=0;u<a.length;u++)if(u<n.length){if(n[u]<0)throw new Error("strides should be greater than or equal to 1")}else n.push(1);for(let u=0;u<a.length;u++)if(u<i.length){if(i[u]<0)throw new Error("dilations should be greater than or equal to 1")}else i.push(1);for(let u=0;u<a.length*2;u++)if(u<o.length){if(o[u]<0)throw new Error("pad should be greater than or equal to 1")}else o.push(0);for(let u=0;u<a.length;u++){if(a[u]<=0)throw new Error("kernel shapes need to be greater than 0");if(o[u]>=a[u]||o[u+a.length]>=a[u])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,a,n,i,o,u){if(u){if(i.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let d=0;d<t.length-2;d++)Ur.adjustPadAndReturnShape(t[d+(o?1:2)],r[d],a[d],n[d],i,d,d+t.length-2,u)}}static computePoolOutputShape(t,r,a,n,i,o,u){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let d=[r[0],r[1]];return Ur.computeShapeHelper(t,r,d,a,n,i,o,u),d}static computeConvOutputShape(t,r,a,n,i,o,u){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let d=[t[0],r[0]];return Ur.computeShapeHelper(!1,t,d,a,n,i,o,u),d}static computeShapeHelper(t,r,a,n,i,o,u,d){if(t)for(let p=0;p<r.length-2;p++)a.push(1);else for(let p=0;p<r.length-2;p++)a.push(Ur.adjustPadAndReturnShape(r[p+2],n[p],i[p],o[p],u,p,p+r.length-2,d))}static adjustPadAndReturnShape(t,r,a,n,i,o,u,d){let p=a*(n-1)+1;if(d&&d!=="NOTSET")switch(d){case"VALID":return i[o]=0,i[u]=0,Math.floor((t-p)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(a!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=((t+r-1)/r-1)*r+n-t;return i[o]=Math.floor(d==="SAME_LOWER"?(f+1)/2:f/2),i[u]=f-i[o],Math.floor((t+f-n)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+i[o]+i[u]-p)/r+1)}},Ac=class{static getShapeOfGemmResult(e,t,r,a,n){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let i,o,u;t?(i=e[1],o=e[0]):(i=e[0],o=e[1]);let d=-1;if(a?(u=r[0],d=1):(u=r[1],d=0),r[d]!==o)throw new Error("dimension mismatch");if(i<=0||u<=0||o<=0)throw new Error("invalid shape specified");if(n&&!fr.isValidBroadcast(n,[i,u]))throw new Error("gemm: invalid bias shape for broadcast");return[i,u,o]}},Oc=-34028234663852886e22,Mc=34028234663852886e22}),mr,di,Re,Pe,X,Te,nn,cr,Rt,Z,Er,N,Q,Rc,Un,Bu,Bc,ce=V(()=>{ne(),pe(),mr=64,di=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Re=(e,t=1)=>{let r=di(e,t);return typeof r=="string"?r:r[0]},Pe=(e,t=1)=>{let r=di(e,t);return typeof r=="string"?r:r[1]},X=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:O.computeStrides(r)})}),t},Te=e=>e%4===0?4:e%2===0?2:1,nn=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,cr=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Rt=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,Z=(e,t,r,a)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?a==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:a==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Er=(e,t,r,a,n)=>{let i=typeof r=="number",o=i?r:r.length,u=[...new Array(o).keys()],d=o<2?"u32":o<=4?`vec${o}<u32>`:`array<u32, ${o}>`,p=di(t,n),f=typeof p=="string"?p:p[1],m=typeof p=="string"?p:p[0],g={indices:d,value:f,storage:m,tensor:t},_=B=>typeof B=="string"?B:`${B}u`,w={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=i?"uniforms.":"",x=`${b}${e}_shape`,$=`${b}${e}_strides`,v="";for(let B=0;B<o-1;B++)v+=`
    let dim${B} = current / ${Z($,B,o)};
    let rest${B} = current % ${Z($,B,o)};
    indices[${B}] = dim${B};
    current = rest${B};
    `;v+=`indices[${o-1}] = current;`;let T=o<2?"":`
  fn o2i_${e}(offset: u32) -> ${g.indices} {
    var indices: ${g.indices};
    var current = offset;
    ${v}
    return indices;
  }`,k=B=>(w.offsetToIndices=!0,o<2?B:`o2i_${e}(${B})`),C=[];if(o>=2)for(let B=o-1;B>=0;B--)C.push(`${Z($,B,o)} * (indices[${B}])`);let E=o<2?"":`
  fn i2o_${e}(indices: ${g.indices}) -> u32 {
    return ${C.join("+")};
  }`,z=B=>(w.indicesToOffset=!0,o<2?B:`i2o_${e}(${B})`),M=(...B)=>o===0?"0u":`${g.indices}(${B.map(_).join(",")})`,U=(B,q)=>o<2?`${B}`:`${Z(B,q,o)}`,F=(B,q,fe)=>o<2?`${B}=${fe};`:`${Z(B,q,o)}=${fe};`,ee={},re=(B,q)=>{w.broadcastedIndicesToOffset=!0;let fe=`${q.name}broadcastedIndicesTo${e}Offset`;if(fe in ee)return`${fe}(${B})`;let Se=[];for(let D=o-1;D>=0;D--){let ye=q.indicesGet("outputIndices",D+q.rank-o);Se.push(`${U($,D)} * (${ye} % ${U(x,D)})`)}return ee[fe]=`fn ${fe}(outputIndices: ${q.type.indices}) -> u32 {
             return ${Se.length>0?Se.join("+"):"0u"};
           }`,`${fe}(${B})`},J=(B,q)=>(()=>{if(g.storage===g.value)return`${e}[${B}]=${q};`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`${e}[${B}]=vec2<u32>(u32(${q}), select(0u, 0xFFFFFFFFu, ${q} < 0));`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`${e}[${B}]=vec2<u32>(u32(${q}), 0u);`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`${e}[${B}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${q}));`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),ie=B=>(()=>{if(g.storage===g.value)return`${e}[${B}]`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`i32(${e}[${B}].x)`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`u32(${e}[${B}].x)`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${B}] & 0xFFu), bool(${e}[${B}] & 0xFF00u), bool(${e}[${B}] & 0xFF0000u), bool(${e}[${B}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),Y=o<2?"":`
  fn get_${e}ByIndices(indices: ${g.indices}) -> ${f} {
    return ${ie(`i2o_${e}(indices)`)};
  }`,G=o<2?"":(()=>{let B=u.map(fe=>`d${fe}: u32`).join(", "),q=u.map(fe=>`d${fe}`).join(", ");return`
  fn get_${e}(${B}) -> ${f} {
    return get_${e}ByIndices(${M(q)});
  }`})(),se=(...B)=>{if(B.length!==o)throw new Error(`indices length must be ${o}`);let q=B.map(_).join(",");return o===0?ie("0u"):o===1?ie(q[0]):(w.get=!0,w.getByIndices=!0,w.indicesToOffset=!0,`get_${e}(${q})`)},he=B=>o<2?ie(B):(w.getByIndices=!0,w.indicesToOffset=!0,`get_${e}ByIndices(${B})`),j=o<2?"":`
  fn set_${e}ByIndices(indices: ${g.indices}, value: ${f}) {
    ${J(`i2o_${e}(indices)`,"value")}
  }`,me=o<2?"":(()=>{let B=u.map(fe=>`d${fe}: u32`).join(", "),q=u.map(fe=>`d${fe}`).join(", ");return`
  fn set_${e}(${B}, value: ${f}) {
    set_${e}ByIndices(${M(q)}, value);
  }`})();return{impl:()=>{let B=[],q=!1;return w.offsetToIndices&&(B.push(T),q=!0),w.indicesToOffset&&(B.push(E),q=!0),w.broadcastedIndicesToOffset&&(Object.values(ee).forEach(fe=>B.push(fe)),q=!0),w.set&&(B.push(me),q=!0),w.setByIndices&&(B.push(j),q=!0),w.get&&(B.push(G),q=!0),w.getByIndices&&(B.push(Y),q=!0),!i&&q&&B.unshift(`const ${x} = ${g.indices}(${r.join(",")});`,`const ${$} = ${g.indices}(${O.computeStrides(r).join(",")});`),B.join(`
`)},type:g,offsetToIndices:k,indicesToOffset:z,broadcastedIndicesToOffset:re,indices:M,indicesGet:U,indicesSet:F,set:(...B)=>{if(B.length!==o+1)throw new Error(`indices length must be ${o}`);let q=B[o];if(typeof q!="string")throw new Error("value must be string");let fe=B.slice(0,o).map(_).join(",");return o===0?J("0u",q):o===1?J(fe[0],q):(w.set=!0,w.setByIndices=!0,w.indicesToOffset=!0,`set_${e}(${fe}, ${q})`)},setByOffset:J,setByIndices:(B,q)=>o<2?J(B,q):(w.setByIndices=!0,w.indicesToOffset=!0,`set_${e}ByIndices(${B}, ${q});`),get:se,getByOffset:ie,getByIndices:he,usage:a,name:e,strides:$,shape:x,rank:o}},N=(e,t,r,a=1)=>Er(e,t,r,"input",a),Q=(e,t,r,a=1)=>Er(e,t,r,"output",a),Rc=(e,t,r)=>Er(e,t,r,"atomicOutput",1),Un=(e,t,r,a=1)=>Er(e,t,r,"internal",a),Bu=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=mr){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],a=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||a>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*a>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let n=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,i=n?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,o=n?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*a}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${a})
  fn main(${i}) {
    ${o}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",a=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${a}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:a}of this.uniforms)if(a&&a>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(a/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(a/4)}>`);else{let n=a==null||a===1?r:`vec${a}<${r}>`;e.push(`${t}:${n}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Bc=(e,t)=>new Bu(e,t)}),Nu,wa,Du,Uu,Pu,Wu,Ke,Nc,Dc,Nt=V(()=>{ne(),pe(),Ce(),ce(),Nu=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},wa=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Du=(e,t)=>O.sortBasedOnPerm(e,wa(e.length,t)),Uu=(e,t,r,a)=>{let n=`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let i=0;i<t;++i)n+=`a[${e[i]}]=i[${i}];`;return n+="return a;}"},Pu=(e,t)=>{let r=[],a=[];for(let n=0;n<e.length;++n)e[n]!==1&&r.push(e[n]),e[t[n]]!==1&&a.push(t[n]);return{newShape:r,newPerm:a}},Wu=(e,t)=>{let r=0;for(let a=0;a<e.length;++a)if(t[e[a]]!==1){if(e[a]<r)return!1;r=e[a]}return!0},Ke=(e,t)=>{let r=e.dataType,a=e.dims.length,n=wa(a,t),i=Du(e.dims,n),o=e.dims,u=i,d=a<2||Wu(n,e.dims),p;if(d)return p=w=>{let b=N("input",r,o,4),x=Q("output",r,u,4);return`
  ${w.registerUniform("output_size","u32").declareVariables(b,x)}
  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let w=O.size(i);return{outputs:[{dims:i,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(w/64/4)},programUniforms:[{type:12,data:Math.ceil(w/4)}]}},getShaderSource:p};let{newShape:f,newPerm:m}=Pu(e.dims,n),g=O.areEqual(m,[2,3,1]),_=O.areEqual(m,[3,1,2]);if(f.length===2||g||_){o=g?[f[0],f[1]*f[2]]:_?[f[0]*f[1],f[2]]:f,u=[o[1],o[0]];let w=16;return p=b=>{let x=N("a",r,o.length),$=Q("output",r,u.length);return`
  ${b.registerUniform("output_size","u32").declareVariables(x,$)}
  var<workgroup> tile : array<array<${$.type.value}, ${w+1}>, ${w}>;
  ${b.mainStart([w,w,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${w} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${w}u + local_id.x;
    let input_row = workgroup_id_x * ${w}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${x.getByIndices(`${x.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${w}u + local_id.x;
    let output_row = workgroup_id_y * ${w}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${$.setByIndices(`${$.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=O.size(i);return{outputs:[{dims:i,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(u[1]/w),y:Math.ceil(u[0]/w)},programUniforms:[{type:12,data:b},...X(o,u)]}},getShaderSource:p}}return p=w=>{let b=N("a",r,o.length),x=Q("output",r,u.length);return`
  ${w.registerUniform("output_size","u32").declareVariables(b,x)}

  ${Uu(n,a,b,x)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let w=O.size(i);return{outputs:[{dims:i,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:[{type:12,data:w},...X(o,u)]}},getShaderSource:p}},Nc=(e,t)=>{Nu(e.inputs,t.perm),e.compute(Ke(e.inputs[0],t.perm))},Dc=e=>ve({perm:e.perm})}),Lu,qu,Vu,Gu,Fu,Hu,ju,Ku,Qu,Zu,et,Uc,Pc,Wc,Lc,qc,Vc,Gc,Fc,Hc,jc,N0=V(()=>{ne(),pe(),ce(),Pn(),Nt(),Lu={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},qu={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Vu={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Gu={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Fu=(e,t)=>{let r=[];for(let a=t-e;a<t;++a)r.push(a);return r},Hu=(e,t)=>{let r=[],a=e.length;for(let i=0;i<a;i++)t.indexOf(i)===-1&&r.push(e[i]);let n=t.map(i=>e[i]);return[r,n]},ju=(e,t)=>{let r=e.length+t.length,a=[],n=0;for(let i=0;i<r;i++)t.indexOf(i)===-1?a.push(e[n++]):a.push(1);return a},Ku=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Qu=(e,t)=>{let r=[];if(!Ku(e,t)){for(let a=0;a<t;++a)e.indexOf(a)===-1&&r.push(a);e.forEach(a=>r.push(a))}return r},Zu=(e,t,r,a,n,i,o)=>{let u=r[0].dims,d=O.size(i),p=O.size(o),f=N("_A",r[0].dataType,u),m=Q("output",n,i),g=64;d===1&&(g=256);let _=`
          var<workgroup> aBestValues : array<f32, ${g}>;
       `,w=b=>`
        ${b.registerUniform("reduceSize","u32").declareVariables(f,m)}
        ${_}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${b.mainStart(g)}

          let outputIndex = global_idx / ${g};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Vu[a]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${g}) {
           let candidate = f32(${f.getByOffset("offset + k")});
           bestValue = ${Lu[a]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${g}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${qu[a]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${m.setByOffset("outputIndex",`${a==="mean"?`${m.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${m.type.storage}(${Gu[a]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${g}`,inputDependencies:["type"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:i,dataType:n}],dispatchGroup:{x:d},programUniforms:[{type:12,data:p}]})}},et=(e,t,r,a)=>{let n=e.inputs.length===1?r:sn(e.inputs,r),i=n.axes;i.length===0&&!n.noopWithEmptyAxes&&(i=e.inputs[0].dims.map((_,w)=>w));let o=O.normalizeAxes(i,e.inputs[0].dims.length),u=o,d=e.inputs[0],p=Qu(u,e.inputs[0].dims.length);p.length>0&&(d=e.compute(Ke(e.inputs[0],p),{inputs:[0],outputs:[-1]})[0],u=Fu(u.length,d.dims.length));let[f,m]=Hu(d.dims,u),g=f;n.keepDims&&(g=ju(f,o)),e.compute(Zu(t,n.cacheKey,[d],a,e.inputs[0].dataType,g,m),{inputs:[d]})},Uc=(e,t)=>{et(e,"ReduceMeanShared",t,"mean")},Pc=(e,t)=>{et(e,"ReduceL1Shared",t,"l1")},Wc=(e,t)=>{et(e,"ReduceL2Shared",t,"l2")},Lc=(e,t)=>{et(e,"ReduceLogSumExpShared",t,"logSumExp")},qc=(e,t)=>{et(e,"ReduceMaxShared",t,"max")},Vc=(e,t)=>{et(e,"ReduceMinShared",t,"min")},Gc=(e,t)=>{et(e,"ReduceProdShared",t,"prod")},Fc=(e,t)=>{et(e,"ReduceSumShared",t,"sum")},Hc=(e,t)=>{et(e,"ReduceSumSquareShared",t,"sumSquare")},jc=(e,t)=>{et(e,"ReduceLogSumShared",t,"logSum")}}),tt,Xu,Ii,sn,rt,Yu,Ju,el,tl,rl,il,al,nl,sl,ol,it,Kc,Qc,Zc,Xc,Yc,Jc,eh,th,rh,ih,Pn=V(()=>{ne(),pe(),Ce(),ce(),N0(),tt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Xu=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Ii=(e,t,r,a,n,i,o=!1,u=!1)=>{let d=[],p=r[0].dims,f=p.length,m=O.normalizeAxes(n,f),g=!u&&m.length===0;p.forEach((b,x)=>{g||m.indexOf(x)>=0?o&&d.push(1):d.push(b)});let _=d.length,w=O.size(d);return{name:e,shaderCache:t,getShaderSource:b=>{let x=[],$=N("_A",r[0].dataType,f),v=Q("output",i,_),T=a($,v,m),k=T[2];for(let C=0,E=0;C<f;C++)g||m.indexOf(C)>=0?(o&&E++,k=`for(var j${C}: u32 = 0; j${C} < ${p[C]}; j${C}++) {
                  ${T[2].includes("last_index")?`let last_index = j${C};`:""}
                  ${$.indicesSet("input_indices",C,`j${C}`)}
                  ${k}
                }`):(x.push(`${$.indicesSet("input_indices",C,v.indicesGet("output_indices",E))};`),E++);return`

        ${b.registerUniform("output_size","u32").declareVariables($,v)}

        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${$.type.indices};
          let output_indices = ${v.offsetToIndices("global_idx")};

          ${x.join(`
`)}
          ${T[0]}       // init ops for reduce max/min
          ${T[1]}
          ${k}
          ${T[3]}
          ${T.length===4?v.setByOffset("global_idx","value"):T.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:d,dataType:i}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:[{type:12,data:w},...X(p,d)]})}},sn=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),ve({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},rt=(e,t,r,a)=>{let n=e.inputs,i=n.length===1?r:sn(n,r);e.compute(Ii(t,{hint:i.cacheKey,inputDependencies:["rank"]},[n[0]],i.noopWithEmptyAxes&&i.axes.length===0?Xu:a,i.axes,n[0].dataType,i.keepDims,i.noopWithEmptyAxes),{inputs:[0]})},Yu=(e,t)=>{tt(e.inputs),rt(e,"ReduceLogSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},Ju=(e,t)=>{tt(e.inputs),rt(e,"ReduceL1",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},el=(e,t)=>{tt(e.inputs),rt(e,"ReduceL2",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},tl=(e,t)=>{tt(e.inputs),rt(e,"ReduceLogSumExp",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},rl=(e,t)=>{tt(e.inputs),rt(e,"ReduceMax",t,(r,a,n)=>{let i=[];for(let o=0;o<r.rank;o++)(n.indexOf(o)>=0||n.length===0)&&i.push(r.indicesSet("input_indices",o,0));return[`${i.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},il=(e,t)=>{tt(e.inputs),rt(e,"ReduceMean",t,(r,a,n)=>{let i=1;for(let o=0;o<r.rank;o++)(n.indexOf(o)>=0||n.length===0)&&(i*=e.inputs[0].dims[o]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${a.type.value}(sum / ${i});`]})},al=(e,t)=>{tt(e.inputs),rt(e,"ReduceMin",t,(r,a,n)=>{let i=[];for(let o=0;o<r.rank;o++)(n.indexOf(o)>=0||n.length===0)&&i.push(`input_indices[${o}] = 0;`);return[`${i.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},nl=(e,t)=>{tt(e.inputs),rt(e,"ReduceProd",t,(r,a)=>[`var value = ${a.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},sl=(e,t)=>{tt(e.inputs),rt(e,"ReduceSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},ol=(e,t)=>{tt(e.inputs),rt(e,"ReduceSumSquare",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},it=(e,t,r)=>{if(t.length===0)return r;let a=1,n=1;for(let i=0;i<t.length;i++)t.indexOf(i)===-1?a*=e[i]:n*=e[i];return n<32&&a>1024},Kc=(e,t)=>{it(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?il(e,t):Uc(e,t)},Qc=(e,t)=>{it(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ju(e,t):Pc(e,t)},Zc=(e,t)=>{it(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?el(e,t):Wc(e,t)},Xc=(e,t)=>{it(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?tl(e,t):Lc(e,t)},Yc=(e,t)=>{it(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?rl(e,t):qc(e,t)},Jc=(e,t)=>{it(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?al(e,t):Vc(e,t)},eh=(e,t)=>{it(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?nl(e,t):Gc(e,t)},th=(e,t)=>{it(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?sl(e,t):Fc(e,t)},rh=(e,t)=>{it(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ol(e,t):Hc(e,t)},ih=(e,t)=>{it(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Yu(e,t):jc(e,t)}}),ba,ah,nh,on,D0=V(()=>{ne(),Ce(),Pn(),ba=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},ah=(e,t)=>{ba(e.inputs);let r=(a,n,i)=>{let o=[];for(let u=0;u<a.rank;u++)(i.indexOf(u)>=0||i.length===0)&&o.push(`input_indices[${u}] = 0;`);return[`${o.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(Ii("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},nh=(e,t)=>{ba(e.inputs);let r=(a,n,i)=>{let o=[];for(let u=0;u<a.rank;u++)(i.indexOf(u)>=0||i.length===0)&&o.push(`input_indices[${u}] = 0;`);return[`${o.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(Ii("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},on=e=>ve(e)}),ul,pi,ll,dl,pl,Fr,cl,sh,Wn=V(()=>{ne(),pe(),Dn(),ce(),ul=(e,t)=>{let r=e[0],a=e[1],n=e[2],i=e[3],o=e[4],u=e[5];if(o&&u)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let d=r.dims[0],p=r.dims[1],f=r.dims[2];if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(a.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(a.dims[0]!==f)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(n.dims[0]!==a.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let m=n.dims[0]/3,g=m,_=g;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let T of t.qkvHiddenSizes)if(T%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");m=t.qkvHiddenSizes[0],g=t.qkvHiddenSizes[1],_=t.qkvHiddenSizes[2]}let w=p;if(m!==g)throw new Error("qkv_hidden_sizes first element should be same as the second");if(n.dims[0]!==m+g+_)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(o){if(g!==_)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(o.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(o.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(o.dims[1]!==d)throw new Error('Input "past" second dimension must be batch_size');if(o.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(o.dims[4]!==g/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=o.dims[3])}let x=w+b,$=-1,v=0;if(i)throw new Error("Mask not supported");if(o)throw new Error("past is not supported");if(u){if(u.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(u.dims[0]!==d||u.dims[1]!==t.numHeads||u.dims[2]!==p||u.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:d,sequenceLength:p,pastSequenceLength:b,kvSequenceLength:w,totalSequenceLength:x,maxSequenceLength:$,inputHiddenSize:f,hiddenSize:m,vHiddenSize:_,headSize:Math.floor(m/t.numHeads),vHeadSize:Math.floor(_/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:v,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},pi=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e==null?void 0:e.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,ll=(e,t,r,a,n,i,o,u)=>{let d=Te(o?1:i),p=64,f=i/d;f<p&&(p=32);let m=Math.ceil(i/d/p),g=[{type:12,data:t},{type:12,data:r},{type:12,data:a},{type:12,data:n},{type:12,data:f},{type:12,data:m}],_=Re(e.dataType,d),w=Pe(1,d),b=["type"];o&&b.push("type"),u&&b.push("type");let x=$=>{let v=Q("x",e.dataType,e.dims,d),T=[v],k=o?N("seq_lens",o.dataType,o.dims):void 0;k&&T.push(k);let C=u?N("total_sequence_length_input",u.dataType,u.dims):void 0;C&&T.push(C);let E=Pe(e.dataType),z=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${p}>;
  var<workgroup> thread_sum: array<f32, ${p}>;
  ${$.registerUniforms(z).declareVariables(...T)}
  ${$.mainStart([p,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${pi(k,C,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${p}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${o?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${w}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${w}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(d){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${d}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${p}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${w}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${w}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(d){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${d}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${p}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${v.type.value}(${E}(1.0) / ${E}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${w}(x[offset + i]);
        x[offset + i] = ${v.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${o?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${v.type.value}(${E}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${p};${_};${d}`,inputDependencies:b},getShaderSource:x,getRunData:()=>({outputs:[],dispatchGroup:{x:Math.ceil(i/p),y:n,z:t*r},programUniforms:g})}},dl=(e,t,r,a,n,i,o,u,d)=>{let p=o+i.kvSequenceLength,f=[i.batchSize,i.numHeads,i.sequenceLength,p],m=e>1&&a,g=i.kvNumHeads?i.kvNumHeads:i.numHeads,_=m?[i.batchSize,g,p,i.headSize]:void 0,w=i.nReps?i.nReps:1,b=i.scale===0?1/Math.sqrt(i.headSize):i.scale,x=Te(i.headSize),$=i.headSize/x,v=12,T={x:Math.ceil(p/v),y:Math.ceil(i.sequenceLength/v),z:i.batchSize*i.numHeads},k=[{type:12,data:i.sequenceLength},{type:12,data:$},{type:12,data:p},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:1,data:b},{type:12,data:o},{type:12,data:i.kvSequenceLength},{type:12,data:w}],C=m&&a&&O.size(a.dims)>0,E=["type","type"];C&&E.push("type"),n&&E.push("type"),u&&E.push("type"),d&&E.push("type");let z=[{dims:f,dataType:t.dataType,gpuDataType:0}];m&&z.push({dims:_,dataType:t.dataType,gpuDataType:0});let M=U=>{let F=N("q",t.dataType,t.dims,x),ee=N("key",r.dataType,r.dims,x),re=[F,ee];if(C){let j=N("past_key",a.dataType,a.dims,x);re.push(j)}n&&re.push(N("attention_bias",n.dataType,n.dims));let J=u?N("seq_lens",u.dataType,u.dims):void 0;J&&re.push(J);let ie=d?N("total_sequence_length_input",d.dataType,d.dims):void 0;ie&&re.push(ie);let Y=Q("output",t.dataType,f),G=[Y];m&&G.push(Q("present_key",t.dataType,_,x));let se=Pe(1,x),he=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${v}u;

  var<workgroup> tileQ: array<${F.type.storage}, ${v*v}>;
  var<workgroup> tileK: array<${F.type.storage}, ${v*v}>;
  ${U.registerUniforms(he).declareVariables(...re,...G)}
  ${U.mainStart([v,v,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${w===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${w===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${pi(J,ie,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${C&&m?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${m?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${se}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${C&&m?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${m?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${se}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(x){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${x}`)}})()};
        output[outputIdx] = ${Y.type.value} (sum * uniforms.alpha) + ${n?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${x};${n!==void 0};${a!==void 0};${e}`,inputDependencies:E},getRunData:()=>({outputs:z,dispatchGroup:T,programUniforms:k}),getShaderSource:M}},pl=(e,t,r,a,n,i,o=void 0,u=void 0)=>{let d=i+n.kvSequenceLength,p=n.nReps?n.nReps:1,f=n.vHiddenSize*p,m=e>1&&a,g=n.kvNumHeads?n.kvNumHeads:n.numHeads,_=m?[n.batchSize,g,d,n.headSize]:void 0,w=[n.batchSize,n.sequenceLength,f],b=12,x={x:Math.ceil(n.vHeadSize/b),y:Math.ceil(n.sequenceLength/b),z:n.batchSize*n.numHeads},$=[{type:12,data:n.sequenceLength},{type:12,data:d},{type:12,data:n.vHeadSize},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:12,data:f},{type:12,data:i},{type:12,data:n.kvSequenceLength},{type:12,data:p}],v=m&&a&&O.size(a.dims)>0,T=["type","type"];v&&T.push("type"),o&&T.push("type"),u&&T.push("type");let k=[{dims:w,dataType:t.dataType,gpuDataType:0}];m&&k.push({dims:_,dataType:t.dataType,gpuDataType:0});let C=E=>{let z=N("probs",t.dataType,t.dims),M=N("v",r.dataType,r.dims),U=[z,M];v&&U.push(N("past_value",a.dataType,a.dims));let F=o?N("seq_lens",o.dataType,o.dims):void 0;o&&U.push(F);let ee=u?N("total_sequence_length_input",u.dataType,u.dims):void 0;u&&U.push(ee);let re=[Q("output",t.dataType,w)];m&&re.push(Q("present_value",t.dataType,_));let J=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${z.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${z.type.value}, ${b*b}>;
  ${E.registerUniforms(J).declareVariables(...U,...re)}
  ${E.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${p===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${p===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${pi(F,ee,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${v&&m?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${m?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${z.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${v&&m?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${m?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${a!==void 0};${e}`,inputDependencies:T},getRunData:()=>({outputs:k,dispatchGroup:x,programUniforms:$}),getShaderSource:C}},Fr=(e,t,r,a,n,i,o,u,d,p,f=void 0,m=void 0)=>{let g=Math.min(e.outputCount,1+(o?1:0)+(u?1:0)),_=g>1?p.pastSequenceLength:0,w=_+p.kvSequenceLength,b=d&&O.size(d.dims)>0?d:void 0,x=[t,r];g>1&&o&&O.size(o.dims)>0&&x.push(o),b&&x.push(b),f&&x.push(f),m&&x.push(m);let $=e.compute(dl(g,t,r,o,b,p,_,f,m),{inputs:x,outputs:g>1?[-1,1]:[-1]})[0];e.compute(ll($,p.batchSize,p.numHeads,_,p.sequenceLength,w,f,m),{inputs:f&&m?[$,f,m]:[$],outputs:[]});let v=[$,a];g>1&&u&&O.size(u.dims)>0&&v.push(u),f&&v.push(f),m&&v.push(m),e.compute(pl(g,$,a,u,p,_,f,m),{inputs:v,outputs:g>1?[0,2]:[0]})},cl=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],a=t.sequenceLength,n=t.inputHiddenSize,i=t.headSize,o=12,u={x:Math.ceil(t.headSize/o),y:Math.ceil(t.sequenceLength/o),z:t.batchSize*t.numHeads},d=[e.inputs[0],e.inputs[1],e.inputs[2]],p=[{type:12,data:a},{type:12,data:n},{type:12,data:i},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],f=m=>{let g=Q("output_q",d[0].dataType,r),_=Q("output_k",d[0].dataType,r),w=Q("output_v",d[0].dataType,r),b=N("input",d[0].dataType,d[0].dims),x=N("weight",d[1].dataType,d[1].dims),$=N("bias",d[2].dataType,d[2].dims),v=b.type.storage,T=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${o}u;
  var<workgroup> tileInput: array<${v}, ${o*o}>;
  var<workgroup> tileWeightQ: array<${v}, ${o*o}>;
  var<workgroup> tileWeightK: array<${v}, ${o*o}>;
  var<workgroup> tileWeightV: array<${v}, ${o*o}>;
  ${m.registerUniforms(T).declareVariables(b,x,$,g,_,w)}
  ${m.mainStart([o,o,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${v}(0);
    var valueK = ${v}(0);
    var valueV = ${v}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:u,programUniforms:p}),getShaderSource:f},{inputs:d,outputs:[-1,-1,-1]})},sh=(e,t)=>{let r=ul(e.inputs,t),[a,n,i]=cl(e,r);return Fr(e,a,n,i,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),hl,fl,ml,oh,U0=V(()=>{ot(),ne(),pe(),Ce(),ce(),hl=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(a,n,i)=>{let o=n.length;if(o!==a.length)throw new Error(`${i}: num dimensions != ${o}`);n.forEach((u,d)=>{if(u!==a[d])throw new Error(`${i}: dim[${d}] do not match`)})};if(e[0].dims.length>1){let a=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,a,"Invalid input scale"),r(e[2].dims,a,"Invalid input B"),r(e[3].dims,a,"Invalid input mean"),r(e[4].dims,a,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},fl=(e,t)=>{let{epsilon:r,spatial:a,format:n}=t,i=e[0].dims,o=a?Te(i[i.length-1]):1,u=n==="NHWC"&&i.length>1?o:1,d=O.size(i)/o,p=a,f=p?i.length:i,m=N("x",e[0].dataType,e[0].dims,o),g=N("scale",e[1].dataType,e[1].dims,u),_=N("bias",e[2].dataType,e[2].dims,u),w=N("inputMean",e[3].dataType,e[3].dims,u),b=N("inputVar",e[4].dataType,e[4].dims,u),x=Q("y",e[0].dataType,f,o),$=()=>{let T="";if(a)T=`let cOffset = ${i.length===1?"0u":n==="NHWC"?`outputIndices[${i.length-1}] / ${o}`:"outputIndices[1]"};`;else if(n==="NCHW")T=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{T=`var cIndices = ${g.type.indices}(0);
                       cIndices[0] = outputIndices[${i.length-1}];`;for(let k=1;k<g.rank;k++)T+=`cIndices[${k}] = outputIndices[${k}];`;T+=`let cOffset = ${g.indicesToOffset("cIndices")};`}return T},v=T=>`
  const epsilon = ${r};
  ${T.registerUniform("outputSize","u32").declareVariables(m,g,_,w,b,x)}
  ${T.mainStart()}
  ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${x.offsetToIndices(`global_idx * ${o}`)};
    ${$()}
    let scale = ${g.getByOffset("cOffset")};
    let bias = ${_.getByOffset("cOffset")};
    let inputMean = ${w.getByOffset("cOffset")};
    let inputVar = ${b.getByOffset("cOffset")};
    let x = ${m.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${x.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${a}_${o}`,inputDependencies:p?["rank","type","type","type","type"]:void 0},getShaderSource:v,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p?[{type:12,data:d},...X(i)]:[{type:12,data:d}]})}},ml=e=>ve(e),oh=(e,t)=>{let{inputs:r,outputCount:a}=e,n=ml({...t,outputCount:a});if(be.webgpu.validateInputContent&&hl(r,n),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(fl(r,n))}}),gl,yl,uh,P0=V(()=>{pe(),ce(),gl=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},yl=e=>{let t=e[0].dims,r=e[0].dims[2],a=O.size(t)/4,n=e[0].dataType,i=N("input",n,t,4),o=N("bias",n,[r],4),u=N("residual",n,t,4),d=Q("output",n,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:p=>`
  const channels = ${r}u / 4;
  ${p.declareVariables(i,o,u,d)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let value = ${i.getByOffset("global_idx")}
      + ${o.getByOffset("global_idx % channels")} + ${u.getByOffset("global_idx")};
    ${d.setByOffset("global_idx","value")}
  }`}},uh=e=>{gl(e.inputs),e.compute(yl(e.inputs))}}),_l,_e,lh,dh,ph,ch,hh,fh,mh,gh,yh,wl,_h,wh,bh,$h,Pr,vh,vi,xh,Sh,kh,Th,Ch,Ih,Eh,zh,Ah,Oh,Mh,Rh,Bh,Nh,Dh,Uh,$a,Ph,un,ln,Wh,Lh,qh,bl,$l,Vh,Ln=V(()=>{ne(),pe(),Ce(),ce(),_l=(e,t,r,a,n,i,o)=>{let u=Math.ceil(t/4),d="";typeof n=="string"?d=`${n}(a)`:d=n("a");let p=N("inputData",r,[u],4),f=Q("outputData",a,[u],4),m=[{name:"vec_size",type:"u32"}];return o&&m.push(...o),`
      ${e.registerUniforms(m).declareVariables(p,f)}

  ${i??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${p.getByOffset("global_idx")};
    ${f.setByOffset("global_idx",d)}
  }`},_e=(e,t,r,a,n,i=e.dataType,o,u)=>{let d=[{type:12,data:Math.ceil(O.size(e.dims)/4)}];return o&&d.push(...o),{name:t,shaderCache:{hint:n,inputDependencies:["type"]},getShaderSource:p=>_l(p,O.size(e.dims),e.dataType,i,r,a,u),getRunData:p=>({outputs:[{dims:e.dims,dataType:i}],dispatchGroup:{x:Math.ceil(O.size(p[0].dims)/64/4)},programUniforms:d})}},lh=e=>{e.compute(_e(e.inputs[0],"Abs","abs"))},dh=e=>{e.compute(_e(e.inputs[0],"Acos","acos"))},ph=e=>{e.compute(_e(e.inputs[0],"Acosh","acosh"))},ch=e=>{e.compute(_e(e.inputs[0],"Asin","asin"))},hh=e=>{e.compute(_e(e.inputs[0],"Asinh","asinh"))},fh=e=>{e.compute(_e(e.inputs[0],"Atan","atan"))},mh=e=>{e.compute(_e(e.inputs[0],"Atanh","atanh"))},gh=e=>ve(e),yh=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(_e(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},wl=e=>{let t,r,a=e.length>=2&&e[1].data!==0,n=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=a?e[1].getFloat32Array()[0]:-34028234663852886e22,r=n?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=a?e[1].getUint16Array()[0]:64511,r=n?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return ve({min:t,max:r})},_h=(e,t)=>{let r=t||wl(e.inputs),a=Pe(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Clip",n=>`clamp(${n}, vec4<${a}>(uniforms.min), vec4<${a}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:a},{name:"max",type:a}]),{inputs:[0]})},wh=e=>{e.compute(_e(e.inputs[0],"Ceil","ceil"))},bh=e=>{e.compute(_e(e.inputs[0],"Cos","cos"))},$h=e=>{e.compute(_e(e.inputs[0],"Cosh","cosh"))},Pr=e=>ve(e),vh=(e,t)=>{let r=Pe(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Elu",a=>`elu_vf32(${a})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},vi=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,xh=e=>{let t=Pe(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,vi(t)))},Sh=e=>{e.compute(_e(e.inputs[0],"Exp","exp"))},kh=e=>{e.compute(_e(e.inputs[0],"Floor","floor"))},Th=e=>{let t=Pe(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,vi(t)))},Ch=(e,t)=>{let r=Pe(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"LeakyRelu",a=>`select(leaky_relu_alpha_ * ${a}, ${a}, ${a} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},Ih=e=>{e.compute(_e(e.inputs[0],"Not",t=>`!${t}`))},Eh=e=>{e.compute(_e(e.inputs[0],"Neg",t=>`-${t}`))},zh=e=>{e.compute(_e(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Ah=e=>{let t=Pe(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},Oh=e=>{e.compute(_e(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Mh=e=>ve(e),Rh=(e,t)=>{let r=Pe(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"HardSigmoid",a=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${a} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},Bh=e=>{e.compute(_e(e.inputs[0],"Sin","sin"))},Nh=e=>{e.compute(_e(e.inputs[0],"Sinh","sinh"))},Dh=e=>{e.compute(_e(e.inputs[0],"Sqrt","sqrt"))},Uh=e=>{e.compute(_e(e.inputs[0],"Tan","tan"))},$a=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Ph=e=>{e.compute(_e(e.inputs[0],"Tanh",$a))},un=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${$a("v")};
}
`,ln=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Wh=e=>{let t=Pe(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"FastGelu",ln,un(t),void 0,e.inputs[0].dataType))},Lh=(e,t)=>{let r=Pe(e.inputs[0].dataType);return e.compute(_e(e.inputs[0],"ThresholdedRelu",a=>`select(vec4<${r}>(0.0), ${a}, ${a} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},qh=e=>{e.compute(_e(e.inputs[0],"Log","log"))},bl=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,$l=e=>`quick_gelu_impl(${e})`,Vh=(e,t)=>{let r=Pe(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"QuickGelu",$l,bl(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),vl,xl,Gh,W0=V(()=>{pe(),ce(),Ln(),vl=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},xl=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=N("input",e[0].dataType,e[0].dims,4),a=N("bias",e[0].dataType,[e[0].dims[2]],4),n=Q("output",e[0].dataType,t,4),i=O.size(t)/4,o=Re(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:u=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${u.declareVariables(r,a,n)}

  ${vi(o)}

  ${u.mainStart()}
    ${u.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${n.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Gh=e=>{vl(e.inputs),e.compute(xl(e.inputs))}}),Sl,kl,at,Fh,Hh,jh,Kh,Qh,Zh,Xh,Yh,Jh,ef,L0=V(()=>{ne(),pe(),ce(),Sl=(e,t,r,a,n,i,o,u,d,p,f,m)=>{let g,_;typeof u=="string"?g=_=(v,T)=>`${u}((${v}),(${T}))`:typeof u=="function"?g=_=u:(g=u.scalar,_=u.vector);let w=Q("outputData",f,a.length,4),b=N("aData",d,t.length,4),x=N("bData",p,r.length,4),$;if(n)if(i){let v=O.size(t)===1,T=O.size(r)===1,k=t.length>0&&t[t.length-1]%4===0,C=r.length>0&&r[r.length-1]%4===0;v||T?$=w.setByOffset("global_idx",_(v?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),T?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):$=`
            let outputIndices = ${w.offsetToIndices("global_idx * 4u")};
            let offsetA = ${b.broadcastedIndicesToOffset("outputIndices",w)};
            let offsetB = ${x.broadcastedIndicesToOffset("outputIndices",w)};
            ${w.setByOffset("global_idx",_(o||k?b.getByOffset("offsetA / 4u"):`${b.type.value}(${b.getByOffset("offsetA / 4u")}[offsetA % 4u])`,o||C?x.getByOffset("offsetB / 4u"):`${x.type.value}(${x.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else $=w.setByOffset("global_idx",_(b.getByOffset("global_idx"),x.getByOffset("global_idx")));else{if(!i)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let v=(T,k,C="")=>{let E=`aData[indexA${k}][componentA${k}]`,z=`bData[indexB${k}][componentB${k}]`;return`
            let outputIndices${k} = ${w.offsetToIndices(`global_idx * 4u + ${k}u`)};
            let offsetA${k} = ${b.broadcastedIndicesToOffset(`outputIndices${k}`,w)};
            let offsetB${k} = ${x.broadcastedIndicesToOffset(`outputIndices${k}`,w)};
            let indexA${k} = offsetA${k} / 4u;
            let indexB${k} = offsetB${k} / 4u;
            let componentA${k} = offsetA${k} % 4u;
            let componentB${k} = offsetB${k} % 4u;
            ${T}[${k}] = ${C}(${g(E,z)});
          `};f===9?$=`
            var data = vec4<u32>(0);
            ${v("data",0,"u32")}
            ${v("data",1,"u32")}
            ${v("data",2,"u32")}
            ${v("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:$=`
            ${v("outputData[global_idx]",0)}
            ${v("outputData[global_idx]",1)}
            ${v("outputData[global_idx]",2)}
            ${v("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(b,x,w)}

        ${m??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${$}
      }`},kl=(e,t,r,a,n,i,o=r.dataType)=>{let u=r.dims.map(b=>Number(b)??1),d=a.dims.map(b=>Number(b)??1),p=!O.areEqual(u,d),f=u,m=O.size(u),g=!1,_=!1,w=[p];if(p){let b=fr.calcShape(u,d,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");f=b.slice(),m=O.size(f);let x=O.size(u)===1,$=O.size(d)===1,v=u.length>0&&u[u.length-1]%4===0,T=d.length>0&&d[d.length-1]%4===0;w.push(x),w.push($),w.push(v),w.push(T);let k=1;for(let C=1;C<f.length;C++){let E=u[u.length-C],z=d[d.length-C];if(E===z)k*=E;else break}k%4===0?(_=!0,g=!0):(x||$||v||T)&&(g=!0)}else g=!0;return w.push(g),{name:e,shaderCache:{hint:t+w.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>Sl(b,u,d,f,g,p,_,n,r.dataType,a.dataType,o,i),getRunData:()=>({outputs:[{dims:f,dataType:o}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(O.size(f)/4)},...X(u,d,f)]})}},at=(e,t,r,a,n,i)=>{e.compute(kl(t,n??"",e.inputs[0],e.inputs[1],r,a,i))},Fh=e=>{at(e,"Add",(t,r)=>`${t}+${r}`)},Hh=e=>{at(e,"Div",(t,r)=>`${t}/${r}`)},jh=e=>{at(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},Kh=e=>{at(e,"Mul",(t,r)=>`${t}*${r}`)},Qh=e=>{let t=N("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;at(e,"Pow",{scalar:(r,a)=>`pow_custom(${r},${a})`,vector:(r,a)=>`pow_vector_custom(${r},${a})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Zh=e=>{at(e,"Sub",(t,r)=>`${t}-${r}`)},Xh=e=>{at(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Yh=e=>{at(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Jh=e=>{at(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},ef=e=>{at(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),Tl,Cl,Il,El,tf,rf,q0=V(()=>{ne(),pe(),Ce(),ce(),Tl=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,a=e[r],n=a.dataType,i=a.dims.length;e.forEach((o,u)=>{if(u!==r){if(o.dataType!==n)throw new Error("input tensors should be one type");if(o.dims.length!==i)throw new Error("input tensors should have the same shape");o.dims.forEach((d,p)=>{if(p!==t&&d!==a.dims[p])throw new Error("non concat dimensions must match")})}})},Cl=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Il=(e,t)=>{let r=e.length,a=[];for(let n=0;n<r;++n){let i=t.setByOffset("global_idx",e[n].getByIndices("indices"));r===1?a.push(i):n===0?a.push(`if (inputIndex == ${n}u) { ${i} }`):n===r-1?a.push(`else { ${i} }`):a.push(`else if (inputIndex == ${n}) { ${i} }`)}return a.join(`
`)},El=(e,t,r,a)=>{let n=O.size(r),i=new Array(e.length),o=new Array(e.length),u=0,d=[],p=[],f=[{type:12,data:n}];for(let b=0;b<e.length;++b)u+=e[b].dims[t],i[b]=u,p.push(e[b].dims.length),o[b]=N(`input${b}`,a,p[b]),d.push("rank"),f.push({type:12,data:i[b]});for(let b=0;b<e.length;++b)f.push(...X(e[b].dims));f.push(...X(r));let m=Q("output",a,r.length),g=m.indicesGet("indices",t),_=Array.from(Array(i.length).keys()).map(b=>`uniforms.sizeInConcatAxis${b}`).join(","),w=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)b.registerUniform(`sizeInConcatAxis${x}`,"u32");return b.declareVariables(...o,m)})()}

  ${Cl(i.length,_)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${m.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${g});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${i.length}u>(${_});
      ${g} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Il(o,m)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:r,dataType:a}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:f}),getShaderSource:w}},tf=(e,t)=>{let r=e.inputs,a=r[0].dims,n=O.normalizeAxis(t.axis,a.length);Tl(r,n);let i=a.slice();i[n]=r.reduce((u,d)=>u+(d.dims.length>n?d.dims[n]:0),0);let o=r.filter(u=>O.size(u.dims)>0);e.compute(El(o,n,i,r[0].dataType),{inputs:o})},rf=e=>ve({axis:e.axis})}),er,tr,rr,qn,ar=V(()=>{ne(),pe(),er=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},tr=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},rr=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},qn=e=>{let t=(e==null?void 0:e.activation)||"";if(t==="HardSigmoid"){let[r,a]=(e==null?void 0:e.activation_params)||[.2,.5];return{activation:t,alpha:r,beta:a}}else if(t==="Clip"){let[r,a]=(e==null?void 0:e.activation_params)||[Oc,Mc];return{activation:t,clipMax:a,clipMin:r}}else if(t==="LeakyRelu"){let[r]=(e==null?void 0:e.activation_params)||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Ne,af,Vn=V(()=>{Ne=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},af=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),nf,V0=V(()=>{nf=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Vr,Gn,Fn=V(()=>{ne(),pe(),ce(),ar(),Vr=(e,t,r,a,n)=>{let i=a-r;return`
      ${Array.from({length:r}).map((o,u)=>`
      if (${Z(t.shape,u,t.rank)} != 1) {
        ${t.indicesSet(e,u,Z(n,u+i,a))}
      } else {
        ${t.indicesSet(e,u,0)}
      }`).join("")}
`},Gn=(e,t,r,a,n=!1,i)=>{let o=e[0].dims,u=e[1].dims,d=o[o.length-2],p=u[u.length-1],f=o[o.length-1],m=Te(p),g=Te(f),_=Te(d),w=O.size(r)/m/_,b=e.length>2,x=a?a.slice(0,-2):r.slice(0,-2),$=[O.size(x),d,p],v=[{type:12,data:w},{type:12,data:d},{type:12,data:p},{type:12,data:f}];tr(t,v),v.push(...X(x,o,u)),b&&v.push(...X(e[2].dims)),v.push(...X($));let T=k=>{let C=Un("batch_dims",e[0].dataType,x.length),E=N("a",e[0].dataType,o.length,g),z=N("b",e[1].dataType,u.length,m),M=Q("output",e[0].dataType,$.length,m),U=Re(M.type.tensor),F=er(t,M.type.value,U),ee=[E,z],re="";if(b){let Y=n?m:1;ee.push(N("bias",e[2].dataType,e[2].dims.length,Y)),re=`${n?`value += bias[col / ${Y}];`:`value += ${M.type.value}(bias[row + i]);`}`}let J=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];rr(t,J);let ie=()=>{let Y=`var a_data: ${E.type.value};`;for(let G=0;G<g;G++)Y+=`
              let b_data${G} = b[(b_offset + (k + ${G}) * uniforms.N + col) / ${m}];`;for(let G=0;G<_;G++){Y+=`a_data = a[(a_offset + (row + ${G}) * uniforms.K + k) / ${g}];`;for(let se=0;se<g;se++)Y+=`
            values[${G}] = fma(${z.type.value}(a_data${g===1?"":`[${se}]`}), b_data${se}, values[${G}]);
`}return Y};return`
  ${k.registerUniforms(J).registerInternalVariables(C).declareVariables(...ee,M)}
  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${m})) * ${m};
    var index1 = global_idx / (uniforms.N / ${m});
    let stride1 = uniforms.M / ${_};
    let row = (index1 % stride1) * ${_};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${C.offsetToIndices("batch")};`}

    var a_indices: ${E.type.indices};
    ${Vr("a_indices",E,E.rank-2,C.rank,"batch_indices")}
    ${E.indicesSet("a_indices",E.rank-2,0)}
    ${E.indicesSet("a_indices",E.rank-1,0)}
    let a_offset = ${E.indicesToOffset("a_indices")};

    var b_indices: ${z.type.indices};
    ${Vr("b_indices",z,z.rank-2,C.rank,"batch_indices")}
    ${z.indicesSet("b_indices",z.rank-2,0)}
    ${z.indicesSet("b_indices",z.rank-1,0)}
    let b_offset = ${z.indicesToOffset("b_indices")};
    var values: array<${M.type.value}, ${_}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${g}) {
      ${ie()}
    }
    for (var i = 0u; i < ${_}u; i++) {
      var value = values[i];
      ${re}
      ${F}
      let cur_indices = ${M.type.indices}(batch, row + i, col);
      let offset = ${M.indicesToOffset("cur_indices")};
      ${M.setByOffset(`offset / ${m}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${m};${g};${_};${n}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:v}),getShaderSource:T}}}),zl,Al,dn,va,Ol,pn,Ml,Ei,Hn=V(()=>{ne(),pe(),ce(),ar(),Fn(),Vn(),zl=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Al=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,dn=(e,t,r="f32",a,n=!1,i=32,o=!1,u=32)=>{let d=t[1]*e[1],p=t[0]*e[0],f=n?d:i,m=n?i:d,g=f/t[0],_=i/t[1];if(!((n&&g===4&&e[1]===4||!n&&(g===3||g===4))&&f%t[0]===0&&i%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${n} is true, innerElementSize ${g} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${g} must be 3 or 4.
  tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}. tileInner ${i} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${g}<${r}>, ${f/g}>, ${m}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${p/e[0]}>, ${i}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${g};
const tileInner = ${i};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${o?"0":"i32(globalId.z)"};
  ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${d};

  let num_tiles = ${o?`${Math.ceil(u/i)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${o?`i32(globalId.z) * ${u}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${_};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${zl(n,a)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${a?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${g===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Al(n,g)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},va=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Ol=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",pn=(e,t,r="f32",a,n=!1,i=32,o=!1,u=32,d=!1)=>{let p=e[1]*t[1],f=e[0]*t[0],m=n?p:i,g=n?i:p;if(!(g%t[1]===0&&m%t[0]===0&&i%t[1]===0))throw new Error(`tileAHight ${g} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${m} must be divisible by workgroupSize[0]${t[0]}, tileInner ${i} must be divisible by workgroupSize[1]${t[1]}`);let _=g/t[1],w=m/t[0],b=i/t[1],x=d?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${p};
    let globalColStart = i32(workgroupId.x) * ${f};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${g}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${m}; inputCol = inputCol + ${t[0]}) {
          ${va(n,a)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${i}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${a?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${n?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${p};

let tileRowA = i32(localId.y) * ${_};
let tileColA = i32(localId.x) * ${w};
let tileRowB = i32(localId.y) * ${b};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${w}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${va(n,a)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${b}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${a?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Ol(n)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${m}>, ${g}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${f}>, ${i}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${i};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${o?"0":"i32(globalId.z)"};
    ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${o?`${Math.ceil(u/i)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${o?`i32(globalId.z) * ${u}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${x}
  }
`},Ml=(e,t,r,a,n=!1)=>{let[i,o,u,d]=a,p=Re(a[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${i.type.indices}) -> ${Ne(e,p)} {
      var value = ${Ne(e,p)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${o.type.indices};
        ${Vr("aIndices",o,o.rank-2,i.rank,"batchIndices")}
        ${o.indicesSet("aIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("aIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${i.type.indices}) -> ${Ne(e,p)} {
      var value = ${Ne(e,p)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${u.type.indices};
        ${Vr("bIndices",u,u.rank-2,i.rank,"batchIndices")}
        ${u.indicesSet("bIndices",u.rank-2,"u32(row)")}
        ${u.indicesSet("bIndices",u.rank-1,"u32(colIn)")}
        value = ${u.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Ne(e,p)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${n?"bias[colIn]":`${Ne(e,p)}(bias[row])`};`:""}
        ${r}
        ${d.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Ei=(e,t,r,a,n=!1,i)=>{let o=e[0].dims,u=e[1].dims,d=o.slice(0,-2),p=u.slice(0,-2),f=a?a.slice(0,-2):r.slice(0,-2),m=O.size(f),g=o[o.length-2],_=o[o.length-1],w=u[u.length-1],b=_%4===0&&w%4===0,x=g<=8?[4,1,1]:[4,4,1],$=[8,8,1],v=[Math.ceil(w/$[0]/x[0]),Math.ceil(g/$[1]/x[1]),Math.ceil(m/$[2]/x[2])],T=b?4:1,k=[...d,g,_/T],C=k.length,E=[...p,_,w/T],z=E.length,M=[m,g,w/T],U=[{type:6,data:g},{type:6,data:w},{type:6,data:_}];tr(t,U),U.push(...X(f,k,E));let F=["rank","rank"],ee=e.length>2;ee&&(U.push(...X(e[2].dims)),F.push("rank")),U.push(...X(M));let re=J=>{let ie=f.length,Y=Un("batchDims",e[0].dataType,ie,1),G=Re(e[0].dataType),se=N("a",e[0].dataType,C,T),he=N("b",e[1].dataType,z,T),j=Q("result",e[0].dataType,M.length,T),me=[se,he];if(ee){let D=n?T:1;me.push(N("bias",e[2].dataType,e[2].dims.length,D))}let B=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];rr(t,B);let q=Re(j.type.tensor),fe=er(t,j.type.value,q),Se=Ml(T,ee,fe,[Y,se,he,j],n);return`
  ${J.registerUniforms(B).registerInternalVariables(Y).declareVariables(...me,j)}
  ${Se}
  ${b?dn(x,$,G,Y):pn(x,$,G,Y)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${b};${n}`,inputDependencies:F},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:v[0],y:v[1],z:v[2]},programUniforms:U}),getShaderSource:re}}}),Rl,sf,G0=V(()=>{ne(),bt(),ce(),ar(),Vn(),V0(),Hn(),Rl=(e,t,r,a,n=!1,i,o=4,u=4,d=4,p="f32")=>{let f=U=>{switch(U){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${p}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${U} is not supported.`)}},m=U=>{switch(U){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${U} is not supported.`)}},g=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,_=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,w=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",b=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",x=e?"row":"col",$=e?"col":"row",v=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${x} / outWidth;
    let outCol = ${x} % outWidth;

    let WRow = ${$} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${$} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${$} % inChannels;
    var resData = ${Ne(o,p)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${w} && xCol >= 0 && xCol < ${b}) {
      ${g}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${f(o)}
    }
    return resData;`,T=e?t&&a?`
    let col = colIn * ${o};
    ${v}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${v}
    }
    return ${Ne(o,p)}(0.0);`:a&&r?`
    let col = colIn * ${o};
    ${v}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${v}
    }
    return ${Ne(o,p)}(0.0);`,k=e?a&&r?m(u):`
    let col = colIn * ${u};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m(u)}
    }
    return ${Ne(u,p)}(0.0);`:`
    let col = colIn * ${u};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${m(u)}
    }
    return ${Ne(u,p)}(0.0);`,C=Ne(d,p),E=Ne(e?o:u,p),z=Ne(e?u:o,p),M=er(i,C,p);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${E} {
      ${e?T:k}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${z} {
      ${e?k:T}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${C}) {
      let col = colIn * ${d};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${_}
      ${af(n)}
      ${M}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},sf=(e,t,r,a,n,i,o,u,d)=>{let p=t.format==="NHWC",f=p?e[0].dims[3]:e[0].dims[1],m=r[0],g=p?r[2]:r[3],_=p?r[1]:r[2],w=p?r[3]:r[1],b=p&&(f%4===0||f%3===0)&&w%4===0,x=p?w:g*_,$=p?g*_:w,v=[8,8,1],T=a<=8?[4,1,1]:[4,4,1],k=[Math.ceil(x/v[0]/T[0]),Math.ceil($/v[1]/T[1]),Math.ceil(m/v[2]/T[2])];ge("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${k}`);let C=b?p&&f%4!==0?3:4:1,E=v[1]*T[1],z=v[0]*T[0],M=Math.max(v[0]*C,v[1]),U=a%E===0,F=n%z===0,ee=i%M===0,re=b?[C,4,4]:[1,1,1],J=[{type:6,data:a},{type:6,data:n},{type:6,data:i},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];tr(t,J),J.push(...X(e[0].dims,e[1].dims));let ie=["rank","rank"];o&&(J.push(...X(e[2].dims)),ie.push("rank")),J.push(...X(r));let Y=G=>{let se=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];rr(t,se);let he=b?4:1,j=Re(e[0].dataType),me=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${j}>`:j}) {
        result[flatIndex] = ${b?`vec4<${j}>`:j}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${j}>`:j}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,B=N("x",e[0].dataType,e[0].dims.length,C===3?1:C),q=N("w",e[1].dataType,e[1].dims.length,he),fe=[B,q],Se=Q("result",e[0].dataType,r.length,he);if(o){let D=N("bias",e[2].dataType,e[2].dims.length,he);fe.push(D),me+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${j}>`:j} {
          return bias[coords.${p?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${nf("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${G.registerUniforms(se).declareVariables(...fe,Se)}
        ${me}
        ${Rl(p,U,F,ee,o,t,re[0],re[1],re[2],j)}
        ${b?dn(T,v,j,void 0,!p,M):pn(T,v,j,void 0,!p,M,!1,void 0,u)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${C};${b};${U};${F};${ee};${E};${z};${M}`,inputDependencies:ie},getRunData:()=>({outputs:[{dims:d?d(r):r,dataType:e[0].dataType}],dispatchGroup:{x:k[0],y:k[1],z:k[2]},programUniforms:J}),getShaderSource:Y}}}),Bl,xa,zr,Nl,Sa,Dl,of,uf,F0=V(()=>{ne(),bt(),pe(),ce(),ar(),Vn(),Bl=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},xa=e=>typeof e=="number"?[e,e,e]:e,zr=(e,t)=>t<=1?e:e+(e-1)*(t-1),Nl=(e,t,r,a=1)=>{let n=zr(t,a);return Math.floor((e[0]*(r-1)-r+n)/2)},Sa=(e,t,r,a,n)=>{n==null&&(n=Nl(e,t[0],a[0]));let i=[0,0,0,r];for(let o=0;o<3;o++)e[o]+2*n>=t[o]&&(i[o]=Math.trunc((e[o]-t[o]+2*n)/a[o]+1));return i},Dl=(e,t,r,a,n,i,o,u,d,p)=>{let f,m,g,_;if(e==="VALID"&&(e=0),typeof e=="number"){f={top:e,bottom:e,left:e,right:e,front:e,back:e};let w=Sa([t,r,a,1],[u,d,p],1,[n,i,o],e);m=w[0],g=w[1],_=w[2]}else if(Array.isArray(e)){if(!e.every((b,x,$)=>b===$[0]))throw Error(`Unsupported padding parameter: ${e}`);f={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let w=Sa([t,r,a,1],[u,d,p],1,[n,i,o],e[0]);m=w[0],g=w[1],_=w[2]}else if(e==="SAME_UPPER"){m=Math.ceil(t/n),g=Math.ceil(r/i),_=Math.ceil(a/o);let w=(m-1)*n+u-t,b=(g-1)*i+d-r,x=(_-1)*o+p-a,$=Math.floor(w/2),v=w-$,T=Math.floor(b/2),k=b-T,C=Math.floor(x/2),E=x-C;f={top:T,bottom:k,left:C,right:E,front:$,back:v}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:f,outDepth:m,outHeight:g,outWidth:_}},of=(e,t,r,a,n,i=!1,o="channelsLast")=>{let u,d,p,f,m;if(o==="channelsLast")[u,d,p,f,m]=e;else if(o==="channelsFirst")[u,m,d,p,f]=e;else throw new Error(`Unknown dataFormat ${o}`);let[g,,_,w,b]=t,[x,$,v]=xa(r),[T,k,C]=xa(a),E=zr(_,T),z=zr(w,k),M=zr(b,C),{padInfo:U,outDepth:F,outHeight:ee,outWidth:re}=Dl(n,d,p,f,x,$,v,E,z,M),J=i?g*m:g,ie=[0,0,0,0,0];return o==="channelsFirst"?ie=[u,J,F,ee,re]:o==="channelsLast"&&(ie=[u,F,ee,re,J]),{batchSize:u,dataFormat:o,inDepth:d,inHeight:p,inWidth:f,inChannels:m,outDepth:F,outHeight:ee,outWidth:re,outChannels:J,padInfo:U,strideDepth:x,strideHeight:$,strideWidth:v,filterDepth:_,filterHeight:w,filterWidth:b,effectiveFilterDepth:E,effectiveFilterHeight:z,effectiveFilterWidth:M,dilationDepth:T,dilationHeight:k,dilationWidth:C,inShape:e,outShape:ie,filterShape:t}},uf=(e,t,r,a,n,i)=>{let o=i==="channelsLast";o?e[0].dims[3]:e[0].dims[1];let u=[64,1,1],d={x:r.map((x,$)=>$)},p=[Math.ceil(Bl(d.x.map(x=>r[x]))/u[0]),1,1];ge("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${p}`);let f=1,m=O.size(r),g=[{type:12,data:m},{type:12,data:a},{type:12,data:n},{type:12,data:t.strides},{type:12,data:t.dilations}];tr(t,g),g.push(...X(e[0].dims,e[1].dims));let _=["rank","rank"],w=e.length===3;w&&(g.push(...X(e[2].dims)),_.push("rank")),g.push(...X(r));let b=x=>{let $=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:a.length},{name:"pads",type:"u32",length:n.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];rr(t,$);let v=1,T=Re(e[0].dataType),k=N("x",e[0].dataType,e[0].dims.length,f),C=N("W",e[1].dataType,e[1].dims.length,v),E=[k,C],z=Q("result",e[0].dataType,r.length,v),M="";if(w){let ee=N("bias",e[2].dataType,e[2].dims.length,v);E.push(ee),M+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${T} {
          return bias[${o?Z("coords",4,5):Z("coords",1,5)}];
        }`}let U=Ne(f,T),F=er(t,U,T);return`
            ${M}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${k.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${C.getByIndices("aIndices")};
            }
          ${x.registerUniforms($).declareVariables(...E,z)}
          ${x.mainStart()}
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${z.offsetToIndices("global_idx")};
              let batch = ${Z("coords",0,k.rank)};
              let d2 = ${o?Z("coords",k.rank-1,k.rank):Z("coords",1,k.rank)};
              let xFRCCorner = vec3<u32>(${o?Z("coords",1,k.rank):Z("coords",2,k.rank)},
              ${o?Z("coords",2,k.rank):Z("coords",3,k.rank)},
              ${o?Z("coords",3,k.rank):Z("coords",4,k.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${o?Z("uniforms.x_shape",1,k.rank):Z("uniforms.x_shape",2,k.rank)};
              let xShapeZ = ${o?Z("uniforms.x_shape",2,k.rank):Z("uniforms.x_shape",3,k.rank)};
              let xShapeW = ${o?Z("uniforms.x_shape",3,k.rank):Z("uniforms.x_shape",4,k.rank)};
              let xShapeU = ${o?Z("uniforms.x_shape",4,k.rank):Z("uniforms.x_shape",1,k.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${o?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${o?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${o?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${o?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${w?"value = value + getBiasByOutputCoords(coords)":""};
              ${F}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${o};${f};${w}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:p[0],y:p[1],z:p[2]},programUniforms:g}),getShaderSource:b}}}),lf,df,H0=V(()=>{ne(),pe(),ce(),ar(),lf=(e,t,r,a)=>{let n=e.length>2,i=n?"value += b[output_channel];":"",o=e[0].dims,u=e[1].dims,d=t.format==="NHWC",p=d?r[3]:r[1],f=p/t.group,m=d&&f>=4?Te(p):1,g=O.size(r)/m,_=[{type:12,data:g},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:f}];tr(t,_),_.push(...X(o,[u[0],u[1],u[2],u[3]/m]));let w=n?["rank","rank","rank"]:["rank","rank"];_.push(...X([r[0],r[1],r[2],r[3]/m]));let b=x=>{let $=Q("output",e[0].dataType,r.length,m),v=Re($.type.tensor),T=er(t,$.type.value,v),k=N("x",e[0].dataType,o.length),C=N("w",e[1].dataType,u.length,m),E=[k,C];n&&E.push(N("b",e[2].dataType,e[2].dims,m));let z=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];rr(t,z);let M=d?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${k.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${C.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${k.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${C.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${x.registerUniforms(z).declareVariables(...E,$)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${$.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${d?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${d?1:2}], outputIndices[${d?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${m} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${d?2:1}];

    var value: ${$.type.value} = ${$.type.value}(0);
    ${M}
    ${i}
    ${T}
    ${$.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${m}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:_}),getShaderSource:b}},df=(e,t,r,a)=>{let n=e.length>2,i=Te(r[3]),o=Te(r[2]),u=O.size(r)/i/o,d=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/i],p=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/i],f=[r[0],r[1],r[2],r[3]/i],m=[{type:12,data:u},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];tr(t,m),m.push(...X(d,p,f));let g=(o-1)*t.strides[1]+p[1],_=w=>{let b=Q("output",e[0].dataType,f.length,i),x=Re(b.type.tensor),$=er(t,b.type.value,x),v=N("x",e[0].dataType,d.length,i),T=N("w",e[1].dataType,p.length,i),k=[v,T];n&&k.push(N("b",e[2].dataType,e[2].dims,i));let C=n?"value += b[output_channel];":"",E=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return rr(t,E),`
  ${w.registerUniforms(E).declareVariables(...k,b)}
  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${o}u;
    let col = (index1 % width1) * ${o}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${v.type.value}, ${g}>;
    var values: array<${b.type.value}, ${o}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${p[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${g}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${v.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${v.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${p[1]}; w_width++) {
          let w_val = ${T.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${o}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${o}u; i++) {
      var value = values[i];
      ${C}
      ${$}
      ${b.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${i};${o};${g};${p[0]};${p[1]}`,inputDependencies:n?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:m}),getShaderSource:_}}}),Ul,ci,Pl,hi,cn,ka,Wl,Ll,hn,j0=V(()=>{pe(),G0(),F0(),Hn(),H0(),ar(),Fn(),Nt(),Ul=(e,t,r,a,n,i)=>{let o=e[0],u=e.slice(i?1:2,i?3:4),d=u.length,p=t[0],f=t.slice(2).map((g,_)=>g+(g-1)*(r[_]-1)),m=u.map((g,_)=>g+a[_]+a[_+d]).map((g,_)=>Math.floor((g-f[_]+n[_])/n[_]));return m.splice(0,0,o),m.splice(i?3:1,0,p),m},ci=[2,3,1,0],Pl=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[1]*t.group;if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},hi=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let i=2;i<t[1].dims.length;++i)r[i-2]===0&&(r[i-2]=t[1].dims[i]);let a=e.pads.slice();Ci.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,a,e.format==="NHWC",e.autoPad);let n=Object.assign({},e);return Object.assign(n,{kernelShape:r,pads:a}),n},cn=e=>{let t=qn(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],n=e.dilations,i=e.group,o=e.kernel_shape,u=e.pads,d=e.strides,p=e.w_is_const();return{autoPad:a,format:r,dilations:n,group:i,kernelShape:o,pads:u,strides:d,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},ka=(e,t,r,a)=>{let n=r.format==="NHWC",i=Ul(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,n);if(r.group!==1){let E=[t[0]];if(n){let z=e.kernelCustomData.wT??e.compute(Ke(t[1],ci),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=z),E.push(z)}else E.push(t[1]);t.length===3&&E.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&n&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(df(E,r,i,a),{inputs:E}):e.compute(lf(E,r,i,a),{inputs:E});return}let o=t.length===3,u=t[0].dims[n?1:2],d=t[0].dims[n?2:3],p=t[0].dims[n?3:1],f=t[1].dims[2],m=t[1].dims[3],g=i[n?1:2],_=i[n?2:3],w=i[n?3:1],b=n&&f===u&&m===d&&r.pads[0]===0&&r.pads[1]===0;if(b||f===1&&m===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let E=i[0],z,M,U,F=[];if(n){let J=e.kernelCustomData.wT??e.compute(Ke(t[1],ci),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=J),b){let ie=u*d*p;z=t[0].reshape([1,E,ie]),M=J.reshape([1,ie,w]),U=[1,E,w]}else z=t[0].reshape([E,u*d,p]),M=J.reshape([1,p,w]),U=[E,g*_,w];F.push(z),F.push(M)}else z=t[0].reshape([E,p,u*d]),M=t[1].reshape([1,w,p]),U=[E,w,g*_],F.push(M),F.push(z);o&&F.push(t[2]);let ee=U[2],re=F[0].dims[F[0].dims.length-1];ee<8&&re<8?e.compute(Gn(F,r,i,U,n,a),{inputs:F}):e.compute(Ei(F,r,i,U,n,a),{inputs:F});return}let x=!0,$=e.kernelCustomData.wT??e.compute(Ke(t[1],ci),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=$);let v=[t[0],$];o&&v.push(t[2]);let T=n?g*_:w,k=n?w:g*_,C=f*m*p;e.compute(sf(v,r,i,T,k,C,o,x,a),{inputs:v})},Wl=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let n=[0,t.pads[0],0,t.pads[1]],i=[1].concat(t.strides),o=[1].concat(t.dilations),u=[1].concat(t.kernelShape),d=hi({...t,pads:n,strides:i,dilations:o,kernelShape:u},a);ka(e,a,d,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},Ll=(e,t,r)=>{let a=r.format==="NHWC"?"channelsLast":"channelsFirst",n=hi(r,t),i=r.autoPad==="NOTSET"?r.pads:r.autoPad,o=of(t[0].dims,t[1].dims,r.strides,r.dilations,i,!1,a);e.compute(uf(t,n,o.outShape,[o.filterDepth,o.filterHeight,o.filterWidth],[o.padInfo.front,o.padInfo.top,o.padInfo.left],a))},hn=(e,t)=>{if(Pl(e.inputs,t),e.inputs[0].dims.length===3)Wl(e,t);else if(e.inputs[0].dims.length===5)Ll(e,e.inputs,t);else{let r=hi(t,e.inputs);ka(e,e.inputs,r)}}}),pf,K0=V(()=>{ne(),bt(),pe(),ce(),pf=(e,t,r)=>{let a=e.length>2,n=t.outputShape,i=t.format==="NHWC",o=t.group,u=e[1].dims,d=u[2]/o,p=u[3],f=i?Te(d):1,m=i?Te(p):1,g=i?p===1?f:m:1,_=O.size(n)/m,w=[Math.ceil(_/64),1,1];ge("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${w}`);let b=["rank","rank"],x=[t.strides[0],t.strides[1]],$=[t.kernelShape[i?1:2],t.kernelShape[i?2:3]],v=[t.dilations[0],t.dilations[1]],T=[$[0]+(t.dilations[0]<=1?0:(t.kernelShape[i?1:2]-1)*(t.dilations[0]-1)),$[1]+(t.dilations[1]<=1?0:(t.kernelShape[i?2:3]-1)*(t.dilations[1]-1))],k=[T[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),T[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],C=[{type:12,data:_},{type:12,data:x},{type:12,data:$},{type:12,data:v},{type:12,data:T},{type:6,data:k},{type:12,data:d},{type:12,data:p},...X(e[0].dims,e[1].dims)];a&&(C.push(...X(e[2].dims)),b.push("rank")),C.push(...X(n));let E=z=>{let M=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:x.length},{name:"filter_dims",type:"u32",length:$.length},{name:"dilations",type:"u32",length:$.length},{name:"effective_filter_dims",type:"u32",length:T.length},{name:"pads",type:"i32",length:k.length},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],U=Re(e[0].dataType),F=i?1:2,ee=i?2:3,re=i?3:1,J=N("W",e[1].dataType,e[1].dims.length,g),ie=N("Dy",e[0].dataType,e[0].dims.length,f),Y=[ie,J];a&&Y.push(N("bias",e[2].dataType,[n[re]].length,m));let G=Q("result",e[0].dataType,n.length,m),se=()=>{let j="";if(f===1)j+=`
        let w_offset = ${J.indicesToOffset(`${J.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
        let wValue = ${J.getByOffset(`w_offset / ${g}`)};
        dotProd = dotProd + xValue * wValue;`;else if(p===1)j+=`
          let wValue = ${J.getByOffset(`${J.indicesToOffset(`${J.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)} / ${g}`)};
          dotProd = dotProd + dot(xValue, wValue);`;else for(let me=0;me<f;me++)j+=`
            let wValue${me} = ${J.getByOffset(`${J.indicesToOffset(`${J.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${me}, wOutChannel)`)} / ${g}`)};
            dotProd = dotProd + xValue[${me}] * wValue${me};`;return j},he=`
            let outputIndices = ${G.offsetToIndices(`global_idx * ${m}`)};
            let batch = ${G.indicesGet("outputIndices",0)};
            let d1 = ${G.indicesGet("outputIndices",re)};
            let r = ${G.indicesGet("outputIndices",F)};
            let c = ${G.indicesGet("outputIndices",ee)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${G.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${U}(dyRCorner) + ${U}(wR)) / ${U}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${U}(uniforms.Dy_shape[${F}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }

              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${U}(dyCCorner) + ${U}(wC)) / ${U}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${U}(uniforms.Dy_shape[${ee}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group; d2 = d2 + ${f}) {
                  let xValue = ${i?ie.getByOffset(`${ie.indicesToOffset(`${ie.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f}`):ie.get("batch","inputChannel","idyR","idyC")};
                  ${se()}
                  inputChannel = inputChannel + ${f};
                }
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${a?` + bias[d1 / ${m}]`:""};
            ${G.setByOffset("global_idx","value")};
          `;return`
    ${z.registerUniforms(M).declareVariables(...Y,G)}
      ${z.mainStart()}
      ${z.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${he}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${f}${g}${m}${p===1}`,inputDependencies:b},getRunData:()=>({dispatchGroup:{x:w[0],y:w[1],z:w[2]},outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],programUniforms:C}),getShaderSource:E}}}),ql,Vl,Gl,Ta,cf,Fl,Ca,Hl,hf,Q0=V(()=>{K0(),ar(),Nt(),ql=(e,t,r,a,n,i)=>(e-1)*t+r+(a-1)*n+1-i,Vl=(e,t,r,a,n)=>{let i=Math.floor(e/2);t==="SAME_UPPER"?(r[a]=i,r[n]=e-i):t==="SAME_LOWER"&&(r[a]=e-i,r[n]=i)},Gl=(e,t,r,a,n,i,o,u,d,p)=>{let f=e.length-2,m=p.length===0;d.length<f&&d.push(...Array(f-d.length).fill(0));let g=e[0],_=t[u?3:1]*n;for(let w=0,b=e.length-f-(u?1:0);w<f;++w,++b){let x=e[b],$=m?x*o[w]:p[w],v=ql(x,o[w],i[w],t[b],r[w],$);Vl(v,a,i,w,w+f),m&&p.push(o[w]*(x-1)+d[w]+(t[b]-1)*r[w]+1-i[w]-i[w+f])}p.splice(0,0,g),p.splice(u?3:1,0,_)},Ta=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((m,g)=>m*g,1)===0){r.length=0;for(let m=2;m<t[1].dims.length;++m)r.push(t[1].dims[m])}let a=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(a?3:1,0,t[1].dims[1]);let n=e.pads.slice(),i=e.outputShape.slice(),o=e.outputPadding.slice(),u=t[0].dims,d=e.dilations.slice();if(d.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;d=new Array(m).fill(1)}let p=e.strides.slice();if(p.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;p=new Array(m).fill(1)}Gl(u,r,d,e.autoPad,e.group,n,p,a,o,i);let f=Object.assign({},e);return Object.assign(f,{kernelShape:r,pads:n,outputPadding:o,outputShape:i,dilations:d,strides:p}),f},cf=e=>{let t=qn(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],n=e.dilations,i=e.group,o=e.kernelShape,u=e.pads,d=e.strides,p=e.wIsConst(),f=e.outputPadding,m=e.outputShape;return{autoPad:a,format:r,dilations:n,group:i,kernelShape:o,outputPadding:f,outputShape:m,pads:u,strides:d,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},Fl=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[0];if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.reduce((o,u)=>o+u,0)>0&&t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.reduce((o,u)=>o+u,0)>0&&t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.reduce((o,u)=>o+u,0)>0&&t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.outputPadding.length!==i&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${i}D`);if(t.kernelShape.reduce((o,u)=>o+u,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Ca=(e,t,r,a)=>{let n=e.kernelCustomData.wT??e.compute(Ke(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=n);let i=[t[0],n];t.length===3&&i.push(t[2]),e.compute(pf(i,r,a),{inputs:i})},Hl=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let n=t.kernelShape;(n.length===0||n[0]===0)&&(n=[e.inputs[1].dims[2]]);let i=t.dilations;(i.length===0||i[0]===0)&&(i=[1]);let o=t.strides;(o.length===0||o[0]===0)&&(o=[1]);let u=t.pads;u.length===0&&(u=[0,0]),u=[0,u[0],0,u[1]],o=[1].concat(o),i=[1].concat(i),n=[1].concat(n);let d=t.outputPadding;d=[0].concat(d);let p=Ta({...t,pads:u,strides:o,dilations:i,kernelShape:n,outputPadding:d},a);Ca(e,a,p,f=>r?[f[0],f[2],f[3]]:[f[0],f[1],f[3]])},hf=(e,t)=>{if(Fl(e.inputs,t),e.inputs[0].dims.length===3)Hl(e,t);else{let r=Ta(t,e.inputs);Ca(e,e.inputs,r)}}}),jl,ff,mf,Z0=V(()=>{ne(),pe(),Ce(),ce(),jl=(e,t,r,a)=>{let n=O.size(t),i=t.length,o=N("input",e,i),u=Q("output",e,i),d=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),p=O.normalizeAxis(d,i),f=m=>{let g=` i32(${o.indicesGet("inputIndices","uniforms.axis")}) `,_=Z("uniforms.input_shape","uniforms.axis",i),w=a.reverse?g+(a.exclusive?" + 1":""):"0",b=a.reverse?_:g+(a.exclusive?"":" + 1");return`
                ${m.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(o,u)}
                ${m.mainStart()}
                  ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${u.offsetToIndices("global_idx")};
                  var sum = ${u.type.value}(0);
                  let first : i32 = ${w};
                  let last : i32 = ${b};
                  for (var i : i32 = first; i < last; i++) {
                    ${o.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${o.getByIndices("inputIndices")};
                  }
                  ${u.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:a.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},{type:12,data:p},...X(t,t)]}),getShaderSource:f}},ff=(e,t)=>{let r=e.inputs[0].dims,a=e.inputs[0].dataType,n=e.inputs[1];e.compute(jl(a,r,n,t),{inputs:[0]})},mf=e=>{let t=e.exclusive===1,r=e.reverse===1;return ve({exclusive:t,reverse:r})}}),Kl,Ql,Zl,gf,yf,X0=V(()=>{ne(),pe(),Ce(),ce(),Kl=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Ql=(e,t,r,a)=>{let n=[];n.push(`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let i=0;i<t;++i)n.push(r.indicesSet("a",e[i],`i[${i}]`));return n.push("return a;}"),n.join(`
`)},Zl=(e,t)=>{let r,a,n,i,o,u,d=t.format==="NHWC",p=t.blocksize,f=t.mode==="DCR";d?([r,a,n,i]=e.dims,o=f?[r,a,n,p,p,i/p**2]:[r,a,n,i/p**2,p,p],u=f?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,a,n,i]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],o=f?[r,p,p,i/p**2,a,n]:[r,i/p**2,p,p,a,n],u=f?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let m=e.reshape(o),g=m.dims.length,_=e.dataType,w=N("a",_,g),b=Q("output",_,g),x=$=>`
  ${$.registerUniform("output_size","u32").declareVariables(w,b)}

  ${Ql(u,g,w,b)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",w.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:$=>{let v=d?[r,a*p,n*p,i/p**2]:[r,i/p**2,a*p,n*p],T=O.size(v),k=m.dims,C=O.sortBasedOnPerm(k,u);return{outputs:[{dims:v,dataType:$[0].dataType}],dispatchGroup:{x:Math.ceil(T/64)},programUniforms:[{type:12,data:T},...X(k,C)]}},getShaderSource:x}},gf=(e,t)=>{Kl(e.inputs),e.compute(Zl(e.inputs[0],t))},yf=e=>ve({blocksize:e.blocksize,mode:e.mode,format:e.format})}),fi,Ar,Ia,Xl,Yl,Jl,ed,Ea,td,_f,wf,Y0=V(()=>{ne(),pe(),Ce(),ce(),fi="[a-zA-Z]|\\.\\.\\.",Ar="("+fi+")+",Ia="^"+Ar+"$",Xl="("+Ar+",)*"+Ar,Yl="^"+Xl+"$",Jl=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},ed=class{constructor(e,t){var n;this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,a]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(Yl)))throw new Error("Invalid LHS term");if(r.split(",").forEach((i,o)=>{let u=e[o].dims.slice();if(!i.match(RegExp(Ia)))throw new Error("Invalid LHS term");let d=this.processTerm(i,!0,u,o);this.lhs.push(d)}),a==="")a+=[...this.symbolToInfo.entries()].filter(([i,o])=>o.count===1||i==="...").map(([i])=>i).join("");else if(!a.match(RegExp(Ar)))throw new Error("Invalid RHS");(n=a.match(RegExp(fi,"g")))==null||n.forEach(i=>{if(i==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let o=this.symbolToInfo.get(i);if(o===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(o.dimValue)}}),this.rhs=this.processTerm(a,!1,this.outputDims)}addSymbol(e,t,r){let a=this.symbolToInfo.get(e);if(a!==void 0){if(a.dimValue!==t&&a.count!==1)throw new Error("Dimension mismatch");a.count++,a.inputIndices.push(r)}else a={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,a)}processTerm(e,t,r,a=-1){let n=r.length,i=!1,o=[],u=0;if(!e.match(RegExp(Ia))&&!t&&e!=="")throw new Error("Invalid LHS term");let d=e.match(RegExp(fi,"g")),p=new Jl(a);return d==null||d.forEach((f,m)=>{if(f==="..."){if(i)throw new Error("Only one ellipsis is allowed per input term");i=!0;let g=n-d.length+1;if(g<0)throw new Error("Ellipsis out of bounds");if(o=r.slice(u,u+g),this.hasEllipsis){if(this.ellipsisDims.length!==o.length||this.ellipsisDims.toString()!==o.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=o;else throw new Error("Ellipsis must be specified in the LHS");for(let _=0;_<o.length;_++){let w=String.fromCharCode(48+_);p.addSymbol(w,m+_),this.addSymbol(w,r[u++],a)}}else p.addSymbol(f,m+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(f,r[u++],a)}),p}},Ea=e=>e+"_max",td=(e,t,r,a)=>{let n=e.map(p=>p.length).map((p,f)=>N(`input${f}`,t,p)),i=O.size(a),o=Q("output",t,a.length),u=[...r.symbolToInfo.keys()].filter(p=>!r.rhs.symbolToIndices.has(p)),d=p=>{let f=[],m="var prod = 1.0;",g="var sum = 0.0;",_="sum += prod;",w=[],b=[],x=[],$=[],v=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((k,C)=>{var E;if(r.rhs.symbolToIndices.has(C)){let z=(E=r.rhs.symbolToIndices.get(C))==null?void 0:E[0];z!==void 0&&r.lhs.forEach((M,U)=>{if(k.inputIndices.includes(U)){let F=M.symbolToIndices.get(C);if(F===void 0)throw new Error("Invalid symbol error");F.forEach(ee=>{f.push(`${n[U].indicesSet(`input${U}Indices`,ee,o.indicesGet("outputIndices",z))}`)})}})}else r.lhs.forEach((z,M)=>{if(k.inputIndices.includes(M)){let U=z.symbolToIndices.get(C);if(U===void 0)throw new Error("Invalid symbol error");U.forEach(F=>{w.push(`${n[M].indicesSet(`input${M}Indices`,F,`${C}`)}`)}),$.push(`prod *= ${n[M].getByIndices(`input${M}Indices`)};`)}}),b.push(`for(var ${C}: u32 = 0; ${C} < uniforms.${Ea(C)}; ${C}++) {`),x.push("}")});let T=v?[...f,`let sum = ${n.map((k,C)=>k.getByIndices(`input${C}Indices`)).join(" * ")};`]:[...f,g,...b,...w,m,...$,_,...x];return`
            ${p.registerUniforms(u.map(k=>({name:`${Ea(k)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...n,o)}

            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${o.offsetToIndices("global_idx")};
            ${n.map((k,C)=>`var input${C}Indices: ${n[C].type.indices};`).join(`
`)}
            ${T.join(`
`)};
            ${o.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let p=u.filter(m=>r.symbolToInfo.has(m)).map(m=>{var g;return{type:12,data:((g=r.symbolToInfo.get(m))==null?void 0:g.dimValue)||0}});p.push({type:12,data:i});let f=e.map((m,g)=>[...X(m)]).reduce((m,g)=>m.concat(g),p);return f.push(...X(a)),{outputs:[{dims:a,dataType:t}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:f}},getShaderSource:d}},_f=(e,t)=>{let r=new ed(e.inputs,t.equation),a=r.outputDims,n=e.inputs.map((i,o)=>i.dims);e.compute(td(n,e.inputs[0].dataType,r,a))},wf=e=>{let t=e.equation.replace(/\s+/g,"");return ve({equation:t})}}),rd,za,id,ad,bf,J0=V(()=>{ne(),pe(),ce(),rd=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=r.length<t.length?0:r.length-t.length,n=t.length<r.length?0:t.length-r.length;for(;a<r.length&&n<t.length;++a,++n)if(r[a]!==t[n]&&r[a]!==1&&t[n]!==1)throw new Error("Expand requires shape to be broadcastable to input")},za=(e,t)=>{let r=e.length-t.length,a=[];for(let n=0;n<r;++n)a.push(e[n]);for(let n=0;n<t.length;++n)a.push(t[n]===1?e[n+r]:t[n]);return a},id=(e,t)=>e.length>t.length?za(e,t):za(t,e),ad=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=id(t,r),n=e[0].dataType,i=n===9||O.size(t)===1,o=n===9||t.length>0&&t[t.length-1]%4===0?4:1,u=i||a.length>0&&a[a.length-1]%4===0?4:1,d=Math.ceil(O.size(a)/u),p=m=>{let g=N("input",n,t.length,o),_=Q("output",n,a.length,u),w;if(n===9){let b=(x,$,v="")=>`
          let outputIndices${$} = ${_.offsetToIndices(`outputOffset + ${$}u`)};
          let offset${$} = ${g.broadcastedIndicesToOffset(`outputIndices${$}`,_)};
          let index${$} = offset${$} / 4u;
          let component${$} = offset${$} % 4u;
          ${x}[${$}] = ${v}(${g.getByOffset(`index${$}`)}[component${$}]);
        `;w=`
        let outputOffset = global_idx * ${u};
        var data = vec4<u32>(0);
        ${b("data",0,"u32")}
        ${b("data",1,"u32")}
        ${b("data",2,"u32")}
        ${b("data",3,"u32")}
        ${_.setByOffset("global_idx","data")}
      }`}else w=`
        let outputIndices = ${_.offsetToIndices(`global_idx * ${u}`)};
        let inputOffset = ${g.broadcastedIndicesToOffset("outputIndices",_)};
        let data = ${_.type.value}(${g.getByOffset(`inputOffset / ${o}`)});
        ${_.setByOffset("global_idx","data")}
      }`;return`
    ${m.registerUniform("vec_size","u32").declareVariables(g,_)}
    ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${w}`},f=[{type:12,data:d},...X(t,a)];return{name:"Expand",shaderCache:{hint:`${a.length};${o}${u}`,inputDependencies:["rank"]},getShaderSource:p,getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:f})}},bf=e=>{rd(e.inputs),e.compute(ad(e.inputs),{inputs:[0]})}}),nd,$f,e_=V(()=>{ne(),pe(),ce(),Ln(),nd=e=>{let t=e[0].dataType,r=O.size(e[0].dims),a=O.size(e[1].dims),n=a%4===0,i=o=>{let u=N("x",t,[1],4),d=N("bias",t,[1],4),p=Q("y",t,[1],4),f=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],m=_=>`
      let bias${_}_offset: u32 = (global_idx * 4 + ${_}) % uniforms.bias_size;
      let bias${_} = ${d.getByOffset(`bias${_}_offset / 4`)}[bias${_}_offset % 4];`,g=n?`
      let bias = ${d.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${m(0)}${m(1)}${m(2)}${m(3)}
      let bias = ${u.type.value}(bias0, bias1, bias2, bias3);`;return`${o.registerUniforms(f).declareVariables(u,d,p)}

    ${un(Pe(t))}

    ${o.mainStart(mr)}
      ${o.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${u.getByOffset("global_idx")};
      ${g}
      let x_in = x + bias;
      ${p.setByOffset("global_idx",ln("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${n}`,inputDependencies:["type","type"]},getShaderSource:i,getRunData:o=>({outputs:[{dims:o[0].dims,dataType:o[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:a}],dispatchGroup:{x:Math.ceil(r/mr/4)}})}},$f=e=>{e.inputs.length<2||O.size(e.inputs[1].dims)===0?Wh(e):e.compute(nd(e.inputs))}}),sd,od,vf,xf,t_=V(()=>{ne(),pe(),Ce(),ce(),sd=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},od=(e,t)=>{let r=e[0].dims,a=e[1].dims,n=r.length,i=O.normalizeAxis(t.axis,n),o=r.slice(0);o.splice(i,1,...a);let u=r[i],d=e[0].dataType===9?4:1,p=Math.ceil(O.size(o)/d),f=[{type:12,data:p},{type:6,data:u},{type:12,data:i},...X(e[0].dims,e[1].dims,o)],m=g=>{let _=N("data",e[0].dataType,e[0].dims.length,d),w=N("inputIndices",e[1].dataType,e[1].dims.length),b=Q("output",e[0].dataType,o.length,d),x=v=>{let T=a.length,k=`var indicesIndices${v}  = ${w.type.indices}(0);`;for(let C=0;C<T;C++)k+=`${T>1?`indicesIndices${v}[${C}]`:`indicesIndices${v}`} = ${o.length>1?`outputIndices${v}[uniforms.axis + ${C}]`:`outputIndices${v}`};`;k+=`
          var idx${v} = ${w.getByIndices(`indicesIndices${v}`)};
          if (idx${v} < 0) {
            idx${v} = idx${v} + uniforms.axisDimLimit;
          }
          var dataIndices${v} : ${_.type.indices};
        `;for(let C=0,E=0;C<n;C++)C===i?(k+=`${n>1?`dataIndices${v}[${C}]`:`dataIndices${v}`} = u32(idx${v});`,E+=T):(k+=`${n>1?`dataIndices${v}[${C}]`:`dataIndices${v}`} = ${o.length>1?`outputIndices${v}[${E}]`:`outputIndices${v}`};`,E++);return k},$;if(e[0].dataType===9){let v=(T,k,C="")=>`
          let outputIndices${k} = ${b.offsetToIndices(`outputOffset + ${k}u`)};
          ${x(k)};
          let offset${k} = ${_.indicesToOffset(`dataIndices${k}`)};
          let index${k} = offset${k} / 4u;
          let component${k} = offset${k} % 4u;
          ${T}[${k}] = ${C}(${_.getByOffset(`index${k}`)}[component${k}]);
        `;$=`
        let outputOffset = global_idx * ${d};
        var value = vec4<u32>(0);
        ${v("value",0,"u32")}
        ${v("value",1,"u32")}
        ${v("value",2,"u32")}
        ${v("value",3,"u32")}
        ${b.setByOffset("global_idx","value")}
      `}else $=`
      let outputIndices = ${b.offsetToIndices("global_idx")};
      ${x("")};
      let value = ${_.getByIndices("dataIndices")};
      ${b.setByOffset("global_idx","value")};
      `;return`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(_,w,b)}
      ${g.mainStart()}
        ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${$}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:f}),getShaderSource:m}},vf=e=>ve({axis:e.axis}),xf=(e,t)=>{let r=e.inputs;sd(r),e.compute(od(e.inputs,t))}}),ud,Sf,kf,r_=V(()=>{ne(),pe(),ce(),ud=(e,t,r,a,n,i,o,u,d)=>{let p=[{type:12,data:i},{type:12,data:a},{type:12,data:n},{type:12,data:r},{type:12,data:o},{type:12,data:u},{type:12,data:d}],f=[i];p.push(...X(t.dims,f));let m=g=>{let _=N("indices_data",t.dataType,t.dims.length),w=Q("input_slice_offsets_data",12,1,1),b=[_,w],x=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:n.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${g.registerUniforms(x).declareVariables(...b)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${n.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${n.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:p}),getShaderSource:m},{inputs:[t],outputs:[-1]})[0]},Sf=(e,t)=>{let r=e.inputs,a=r[0].dims,n=r[0].dataType,i=r[1].dims,o=i[i.length-1],u=O.sizeToDimension(i,i.length-1),d=O.sizeFromDimension(a,t.batchDims+o),p=O.sizeToDimension(a,t.batchDims),f=O.sizeFromDimension(a,t.batchDims),m=u/p,g=new Array(o),_=d;for(let k=0;k<o;++k)g[o-1-k]=_,_*=a[t.batchDims+o-1-k];let w=ud(e,r[1],g,t.batchDims,a,u,m,f,o),b=t.batchDims+o;if(b>a.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let x=i.slice(0,-1).concat(a.slice(b)),$=O.size(x),v=[{type:12,data:$},{type:12,data:d},...X(r[0].dims,w.dims,x)],T=k=>{let C=N("data",r[0].dataType,r[0].dims.length),E=N("slice_offsets",12,w.dims.length),z=Q("output",r[0].dataType,x.length);return`
          ${k.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(C,E,z)}
            ${k.mainStart()}
            ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:n}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:v}),getShaderSource:T},{inputs:[r[0],w]})},kf=e=>({batchDims:e.batch_dims,cacheKey:""})}),ld,dd,Tf,Cf,i_=V(()=>{ne(),pe(),Ce(),ce(),ld=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=O.normalizeAxis(t.quantizeAxis,e[0].dims.length),a=t.blockSize,n=e[0],i=e[2],o=e.length===4?e[3]:void 0;if(i.dims.length!==n.dims.length||!n.dims.map((u,d)=>d===r?Math.ceil(u/a)===i.dims[d]:u===i.dims[d]).reduce((u,d)=>u&&d,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(o){if(o.dataType!==n.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(o.dims.length!==i.dims.length||!o.dims.map((u,d)=>u===i.dims[d]).reduce((u,d)=>u&&d,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},dd=(e,t)=>{let r=e[0].dims,a=e[1].dims,n=r.length,i=O.normalizeAxis(t.gatherAxis,n),o=O.normalizeAxis(t.quantizeAxis,n),u=r.slice(0);u.splice(i,1,...a);let d=O.size(u),p=e[2].dataType,f=e[0].dataType===22,m=[{type:12,data:d},{type:12,data:o},{type:12,data:i},{type:12,data:t.blockSize},...X(...e.map((_,w)=>_.dims),u)],g=_=>{let w=N("data",e[0].dataType,e[0].dims.length),b=N("inputIndices",e[1].dataType,e[1].dims.length),x=N("scales",e[2].dataType,e[2].dims.length),$=e.length>3?N("zeroPoint",e[3].dataType,e[3].dims.length):void 0,v=Q("output",p,u.length),T=[w,b,x];$&&T.push($);let k=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${_.registerUniforms(k).declareVariables(...T,v)}
        ${_.mainStart()}
        let output_indices = ${v.offsetToIndices("global_idx")};
        var indices_indices = ${b.type.indices}(0);
        ${a.length>1?`
          for (var i: u32 = 0; i < ${a.length}; i++) {
            let index = ${v.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${b.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${v.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${w.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${v.indicesGet("output_indices","i")};
          ${w.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${b.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[i]};
        }
        ${w.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${u.length}; i++) {
          let index = ${v.indicesGet("output_indices",`i + ${a.length} - 1`)};
          ${w.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${w.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${w.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${x.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${x.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${x.getByIndices("scale_indices")};
        ${$?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${$.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${$.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Pe(p)}(quantized_data - zero_point) * scale;
        ${v.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((_,w)=>w!==1).map(_=>_.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(_,w)=>"rank")},getRunData:()=>({outputs:[{dims:u,dataType:p}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:m}),getShaderSource:g}},Tf=(e,t)=>{let r=e.inputs;ld(r,t),e.compute(dd(e.inputs,t))},Cf=e=>ve({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),pd,cd,If,Ef,a_=V(()=>{ne(),pe(),Ce(),ce(),pd=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},cd=(e,t)=>{let r=e[0].dims,a=e[0].dataType,n=r.length,i=e[1].dims,o=e[1].dataType,u=O.normalizeAxis(t.axis,n),d=r[u],p=i.slice(0),f=O.size(p),m=N("input",a,n),g=N("indicesInput",o,i.length),_=Q("output",a,p.length),w=[{type:12,data:f},{type:6,data:d},{type:12,data:u}];return w.push(...X(r,i,p)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:w}),getShaderSource:b=>`
      ${b.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(m,g,_)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${_.offsetToIndices("global_idx")};

      var idx = ${g.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${m.type.indices}(outputIndices);
      ${m.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${m.getByIndices("inputIndices")};

      ${_.setByOffset("global_idx","value")};
  }`}},If=e=>ve({axis:e.axis}),Ef=(e,t)=>{let r=e.inputs;pd(r),e.compute(cd(e.inputs,t))}}),hd,fd,zf,Af,n_=V(()=>{ne(),pe(),ce(),hd=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},fd=(e,t)=>{let r=e[0].dims.slice(),a=e[1].dims.slice(),[n,i,o]=Ac.getShapeOfGemmResult(r,t.transA,a,t.transB,e.length===3?e[2].dims:void 0),u=[n,i];if(!u)throw new Error("Can't use gemm on the given tensors");let d=16,p=Math.ceil(i/d),f=Math.ceil(n/d),m=!0,g=O.size(u),_=[{type:12,data:m?p:g},{type:12,data:n},{type:12,data:i},{type:12,data:o},{type:1,data:t.alpha},{type:1,data:t.beta}],w=["type","type"];e.length===3&&(_.push(...X(e[2].dims)),w.push("rank")),_.push(...X(u));let b=$=>{let v="";t.transA&&t.transB?v="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?v="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?v="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(v="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let T=t.alpha===1?"":"value *= uniforms.alpha;",k=N("a",e[0].dataType,e[0].dims),C=N("b",e[1].dataType,e[1].dims),E=k.type.value,z=null,M=[k,C];e.length===3&&(z=N("c",e[2].dataType,e[2].dims.length),M.push(z));let U=Q("output",e[0].dataType,u.length);M.push(U);let F=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${$.registerUniforms(F).declareVariables(...M)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${E}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${v}
    }

    ${T}
    ${z!=null?`let cOffset = ${z.broadcastedIndicesToOffset("vec2(m, n)",U)}; value += ${E}(uniforms.beta) * ${z.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},x=$=>{let v=N("a",e[0].dataType,e[0].dims),T=N("b",e[1].dataType,e[1].dims),k=null,C=[v,T];e.length===3&&(k=N("c",e[2].dataType,e[2].dims.length),C.push(k));let E=Q("output",e[0].dataType,u.length);C.push(E);let z=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],M="",U="";t.transA&&t.transB?(U=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${v.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,M="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(U=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${v.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,M="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(U=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${v.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,M="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(U=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${v.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,M="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let F=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${$.registerUniforms(z).declareVariables(...C)}
  var<workgroup> tile_a: array<array<${v.type.storage}, ${d}>, ${d}>;
  var<workgroup> tile_b: array<array<${T.type.storage}, ${d}>, ${d}>;
  ${$.mainStart([d,d,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${d};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${d};
    let num_tiles = (uniforms.K - 1) / ${d} + 1;
    var k_start = 0u;
    var value = ${E.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${U}
      k_start = k_start + ${d};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${d}; k++) {
        ${M}
      }
      workgroupBarrier();
    }

    ${F}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${k!=null?`let cOffset = ${k.broadcastedIndicesToOffset("vec2(m, n)",E)}; value += ${E.type.value}(uniforms.beta) * ${k.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return m?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:p*f},programUniforms:_}),getShaderSource:x}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:_}),getShaderSource:b}},zf=e=>{let t=e.transA,r=e.transB,a=e.alpha,n=e.beta;return{transA:t,transB:r,alpha:a,beta:n,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},Af=(e,t)=>{hd(e.inputs),e.compute(fd(e.inputs,t))}}),pt,gt,Lt,qt,md,gd,yd,_d,wd,bd,$d,vd,Of,Mf,s_=V(()=>{ne(),pe(),Ce(),ce(),[pt,gt,Lt,qt]=[0,1,2,3],md=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},gd=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,yd=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,_d=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,wd=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,bd=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${pt}] = batch;
     indices[${gt}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Lt}] = u32(r);
            indices[${qt}] = u32(c);
          }
        `;case"border":return`
          indices[${Lt}] = u32(clamp(r, 0, H - 1));
          indices[${qt}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Lt}] = gs_reflect(r, border[1], border[3]);
          indices[${qt}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,$d=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${pt}], indices[${gt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${pt}], indices[${gt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${pt}], indices[${gt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${pt}], indices[${gt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${pt}], indices[${gt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${pt}], indices[${gt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,vd=(e,t)=>{let r=N("x",e[0].dataType,e[0].dims.length),a=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],n=N("grid",e[1].dataType,a.length,2),i=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(i=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[pt,gt,Lt,qt]=[0,3,1,2]);let o=Q("output",e[0].dataType,i.length),u=r.type.value,d=O.size(i),p=[{type:12,data:d},...X(e[0].dims,a,i)],f=m=>`
  ${m.registerUniform("output_size","u32").declareVariables(r,n,o)}
  ${gd}
  ${yd(u)}
  ${_d(t)}
  ${wd(t)}
  ${bd(r,u,t)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Lt}]);
      let W_in = i32(uniforms.x_shape[${qt}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${o.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${pt}], indices[${Lt}], indices[${qt}]);
      let nxy = ${n.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${$d(o,u,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:m=>{let g=O.size(i);return{outputs:[{dims:i,dataType:m[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:p}},getShaderSource:f}},Of=(e,t)=>{md(e.inputs),e.compute(vd(e.inputs,t))},Mf=e=>ve({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),We,xd,Rf,Aa,Sd,Wr,Bf,Nf=V(()=>{ne(),pe(),Ce(),Dn(),Wn(),ce(),Nt(),We=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,xd=(e,t)=>{let r=e[0],a=We(e,1),n=We(e,2),i=We(e,3),o=We(e,4),u=We(e,5),d=We(e,6),p=We(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let f=r.dims[0],m=r.dims[1],g=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],_=m,w=0,b=0,x=Math.floor(g/t.numHeads);if(d&&p&&O.size(d.dims)&&O.size(p.dims)){if(d.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims[0]!==f||d.dims[1]!==t.numHeads||d.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(p.dims[0]!==f||p.dims[1]!==t.numHeads||p.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[2]!==p.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(p.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');w=d.dims[2],b=d.dims[2]}else if(d&&O.size(d.dims)||p&&O.size(p.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $;if(a&&O.size(a.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(a.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');$=2,_=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');$=5,_=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');$=0,_=a.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}if(i&&O.size(i.dims)>0){if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(a&&a.dims.length===5&&a.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let v=w+_,T=0;if(o&&O.size(o.dims)>0){T=8;let z=o.dims;throw z.length===1?z[0]===f?T=1:z[0]===3*f+2&&(T=3):z.length===2&&z[0]===f&&z[1]===v&&(T=5),T===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let k=!1,C=g;if(n&&O.size(n.dims)>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(_!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');C=n.dims[2]}else{if(_!==n.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');C=n.dims[1]*n.dims[3],k=!0}}let E=!1;if(o&&O.size(o.dims)>0)throw new Error("Key padding mask is not supported");if(u&&O.size(u.dims)>0){if(u.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(u.dims[0]!==f||u.dims[1]!==t.numHeads||u.dims[2]!==m||u.dims[3]!==v)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:f,sequenceLength:m,pastSequenceLength:w,kvSequenceLength:_,totalSequenceLength:v,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:g,vHiddenSize:C,headSize:x,vHeadSize:Math.floor(C/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:T,scale:t.scale,broadcastResPosBias:E,passPastInKv:k,qkvFormat:$}},Rf=e=>ve({...e}),Aa=ve({perm:[0,2,1,3]}),Sd=(e,t,r,a,n,i,o)=>{let u=[a,n,i],d=O.size(u),p=[{type:12,data:d},{type:12,data:o},{type:12,data:i}],f=m=>{let g=Q("qkv_with_bias",t.dataType,u),_=N("qkv",t.dataType,u),w=N("bias",r.dataType,u),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${m.registerUniforms(b).declareVariables(_,w,g)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:u,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:f},{inputs:[t,r],outputs:[-1]})[0]},Wr=(e,t,r,a,n,i,o,u)=>{let d=i;if(o&&O.size(o.dims)>0){if(a===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return d=Sd(e,i,o,t,a,r*n,u),d=d.reshape([t,a,r,n]),r===1||a===1?d:e.compute(Ke(d,Aa.perm),{inputs:[d],outputs:[-1]})[0]}else return i.dims.length===3&&(d=i.reshape([t,a,r,n])),r===1||a===1?d:e.compute(Ke(d,Aa.perm),{inputs:[d],outputs:[-1]})[0]},Bf=(e,t)=>{let r=xd(e.inputs,t),a=e.inputs[0],n=We(e.inputs,1),i=We(e.inputs,2),o=We(e.inputs,3),u=We(e.inputs,4),d=We(e.inputs,5),p=We(e.inputs,6),f=We(e.inputs,7);if(a.dims.length===5)throw new Error("Packed QKV is not implemented");if((n==null?void 0:n.dims.length)===5)throw new Error("Packed KV is not implemented");let m=n&&i&&n.dims.length===4&&i.dims.length===4,g=Wr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,a,o,0);if(m)return Fr(e,g,n,i,u,void 0,p,f,d,r);if(!n||!i)throw new Error("key and value must be provided");let _=Wr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,n,o,r.hiddenSize),w=Wr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,i,o,2*r.hiddenSize);Fr(e,g,_,w,u,void 0,p,f,d,r)}}),kd,Td,Cd,Id,fn,Df,Uf,Pf=V(()=>{ne(),pe(),Ce(),ce(),kd=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Td=(e,t)=>{let r=[],a=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),a=r.length),ve({numOutputs:a,axis:t.axis,splitSizes:r})},Cd=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${Z("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Id=e=>{let t=e.length,r=[];for(let a=0;a<t;++a){let n=e[a].setByIndices("indices","input[global_idx]");t===1?r.push(n):a===0?r.push(`if (output_number == ${a}u) { ${n} }`):a===t-1?r.push(`else { ${n} }`):r.push(`else if (output_number == ${a}) { ${n} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},fn=(e,t)=>{let r=e[0].dims,a=O.size(r),n=e[0].dataType,i=O.normalizeAxis(t.axis,r.length),o=new Array(t.numOutputs),u=N("input",n,r.length),d=new Array(t.numOutputs),p=[],f=[],m=0,g=[{type:12,data:a}];for(let w=0;w<t.numOutputs;w++){m+=t.splitSizes[w],d[w]=m;let b=r.slice();b[i]=t.splitSizes[w],f.push(b),o[w]=Q(`output${w}`,n,b.length),p.push({dims:f[w],dataType:e[0].dataType})}g.push({type:12,data:d},...X(r,...f));let _=w=>`
  ${w.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",d.length).declareVariables(u,...o)}
  ${Cd(d.length)}
  ${Id(o)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${u.offsetToIndices("global_idx")};
    var index = ${u.indicesGet("indices",i)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${Z("uniforms.size_in_split_axis","output_number - 1u",d.length)};
      ${u.indicesSet("indices",i,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:_,getRunData:()=>({outputs:p,dispatchGroup:{x:Math.ceil(a/64)},programUniforms:g})}},Df=(e,t)=>{kd(e.inputs);let r=e.inputs.length===1?t:Td(e.inputs,t);e.compute(fn(e.inputs,r),{inputs:[0]})},Uf=e=>{let t=e.axis,r=e.splitSizes,a=e.numOutputs<0?r.length:e.numOutputs;if(a!==r.length)throw new Error("numOutputs and splitSizes lengh must be equal");return ve({axis:t,numOutputs:a,splitSizes:r})}}),Ed,zd,Oa,Wf,o_=V(()=>{Ce(),Wn(),Nf(),Pf(),Nt(),Ed=(e,t)=>{if(t.doRotary)throw new Error("GroupQuerryAttention do_rotary attribute is not supported");if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],a=e[1],n=e[2],i=e[3],o=e[4];if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let u=!1,d=r.dims[0],p=r.dims[1],f=r.dims.length===3?u?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],m=p,g=0,_=!a||a.dims.length===0,w=Math.floor(_?f/(t.numHeads+2*t.kvNumHeads):f/t.numHeads);_&&(f=w*t.numHeads);let b=i&&i.dims.length!==0,x=o&&o.dims.length!==0;if(b&&i.dims.length===4&&i.dims[0]===d&&i.dims[1]!==t.kvNumHeads&&i.dims[2]===t.kvNumHeads&&i.dims[3]===w)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&x){if(i.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(o.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=i.dims[2]}else if(b||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $=1;if(a&&a.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(r.dims[2]%a.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');m=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==w)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');m=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==w)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');m=a.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}let v=0,T=!1,k=t.kvNumHeads?w*t.kvNumHeads:f;if(n&&n.dims.length>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(m!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');k=n.dims[2]}else{if(m!==n.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');k=n.dims[1]*n.dims[3],T=!0}}let C=e.length>4?e[5]:void 0;if(C&&C.dims.length!==1&&C.dims[0]!==d)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:d,sequenceLength:p,pastSequenceLength:g,kvSequenceLength:m,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:f,vHiddenSize:k,headSize:w,vHeadSize:Math.floor(k/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:v,scale:t.scale,broadcastResPosBias:!1,passPastInKv:T,qkvFormat:$}},zd=ve({perm:[0,2,1,3]}),Oa=(e,t,r)=>{let a=t,n=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(a=t.reshape([r.batchSize,r.kvSequenceLength,n,r.headSize]),a=e.compute(Ke(a,zd.perm),{inputs:[a],outputs:[-1]})[0]),a},Wf=(e,t)=>{var x;let r=Ed(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((x=e.inputs[1])==null?void 0:x.dims.length)===5)throw new Error("Packed KV is not implemented");let a=e.inputs[0],n=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,i=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,o=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,u=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,d=e.inputs.length>4?e.inputs[5]:void 0,p=e.inputs.length>5?e.inputs[6]:void 0,f=r.kvNumHeads?r.kvNumHeads:r.numHeads,m=ve({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,f*r.headSize,f*r.headSize]}),[g,_,w]=!n&&!i?e.compute(fn([a],m),{inputs:[a],outputs:[-1,-1,-1]}):[a,n,i],b=Wr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,g,void 0,0);Fr(e,b,Oa(e,_,r),Oa(e,w,r),void 0,void 0,o,u,void 0,r,d,p)}}),Ma,Ad,Od,Lf,u_=V(()=>{ne(),pe(),Nt(),ce(),Ma=(e,t,r,a,n,i,o,u)=>{let d=Te(i),p=d===1?"f32":`vec${d}f`,f=d===1?"vec2f":`mat2x${d}f`,m=n*o,g=64;m===1&&(g=256);let _=[n,o,i/d],w=[n,o,2],b=["rank","type","type"],x=[];x.push(...X(_,w));let $=v=>{let T=N("x",t.dataType,3,d),k=N("scale",r.dataType,r.dims),C=N("bias",a.dataType,a.dims),E=Q("output",1,3,2),z=[T,k,C,E];return`
  var<workgroup> workgroup_shared : array<${f}, ${g}>;
  const workgroup_size = ${g}u;
  ${v.declareVariables(...z)}
  ${v.mainStart(g)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${p}(0);
    var squared_sum = ${p}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${p}(${T.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${f}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Rt("workgroup_shared[0][0]",d)} / f32(hight * ${d});
      let squared_sum_final = ${Rt("workgroup_shared[0][1]",d)} / f32(hight * ${d});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${u}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${d};${u};${g}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:w,dataType:1}],dispatchGroup:{x:m},programUniforms:x}),getShaderSource:$},{inputs:[t,r,a],outputs:[-1]})[0]},Ad=(e,t,r)=>{let a=t[0].dims,n=a,i=2,o=a[0],u=a[1],d=O.sizeFromDimension(a,i),p=Te(d),f=O.size(n)/p,m=Ma(e,t[0],t[1],t[2],o,d,u,r.epsilon),g=[o,u,d/p],_=[o,u],w=["type","none"],b=x=>{let $=N("x",t[0].dataType,g.length,p),v=N("scale_shift",1,_.length,2),T=Q("output",t[0].dataType,g.length,p),k=[$,v,T];return`
  ${x.registerUniform("output_size","u32").declareVariables(...k)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${T.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${v.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${$.getByOffset("global_idx")} * ${T.type.value}(scale_shift.x) + ${T.type.value}(scale_shift.y);
      ${T.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${p}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...X(g,_,g)]}),getShaderSource:b},{inputs:[t[0],m]})},Od=(e,t,r)=>{let a=t[0].dims,n=a,i=a[0],o=a[a.length-1],u=O.sizeFromDimension(a,1)/o,d=Te(o),p=O.size(n)/d,f=[{type:12,data:u},{type:12,data:Math.floor(o/d)}],m=["type","type"],g=!1,_=[0,a.length-1];for(let $=0;$<a.length-2;$++)g=g||a[$+1]!==1,_.push($+1);g=g&&a[a.length-1]!==1;let w=g?e.compute(Ke(e.inputs[0],_),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:a.length},($,v)=>a[_[v]])),b=Ma(e,w,t[1],t[2],i,u,o,r.epsilon),x=$=>{let v=Re(t[0].dataType),T=d===1?"vec2f":`mat${d}x2f`,k=z=>{let M=z===0?"x":"y",U=d===1?"f32":`vec${d}f`;switch(d){case 1:return`${v}(${U}(scale.${M}))`;case 2:return`vec2<${v}>(${U}(scale[0].${M}, scale[1].${M}))`;case 4:return`vec4<${v}>(${U}(scale[0].${M}, scale[1].${M}, scale[2].${M}, scale[3].${M}))`;default:throw new Error(`Not supported compoents ${d}`)}},C=N("input",t[0].dataType,t[0].dims,d),E=Q("output",t[0].dataType,n,d);return`
  @group(0) @binding(0) var<storage, read> input : array<${C.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${T}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${E.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${$.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${k(0)}, ${k(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${d}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:f}),getShaderSource:x},{inputs:[t[0],b]})},Lf=(e,t)=>{t.format==="NHWC"?Od(e,e.inputs,t):Ad(e,e.inputs,t)}}),Md,Rd,qf,l_=V(()=>{ne(),pe(),ce(),Md=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Rd=(e,t,r)=>{let a=t.simplified,n=e[0].dims,i=e[1],o=!a&&e[2],u=n,d=O.normalizeAxis(t.axis,n.length),p=O.sizeToDimension(n,d),f=O.sizeFromDimension(n,d),m=O.size(i.dims),g=o?O.size(o.dims):0;if(m!==f||o&&g!==f)throw new Error(`Size of X.shape()[axis:] == ${f}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${m} and bias size of ${g}`);let _=[];for(let C=0;C<n.length;++C)C<d?_.push(n[C]):_.push(1);let w=Te(f),b=["type","type"],x=[{type:12,data:p},{type:1,data:f},{type:12,data:Math.floor(f/w)},{type:1,data:t.epsilon}];o&&b.push("type");let $=r>1,v=r>2,T=C=>{let E=Re(e[0].dataType),z=[N("x",e[0].dataType,e[0].dims,w),N("scale",i.dataType,i.dims,w)];o&&z.push(N("bias",o.dataType,o.dims,w)),z.push(Q("output",e[0].dataType,u,w)),$&&z.push(Q("mean_data_output",1,_)),v&&z.push(Q("inv_std_output",1,_));let M=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${C.registerUniforms(M).declareVariables(...z)}
  ${C.mainStart()}
    ${C.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${nn("f32",w)};
    var mean_square_vector = ${nn("f32",w)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${cr(E,w,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Rt("mean_vector",w)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Rt("mean_square_vector",w)} / uniforms.norm_size ${a?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${cr(E,w,"x[j + offset]")};
      let f32scale = ${cr(E,w,"scale[j]")};
      output[j + offset] = ${z[0].type.value}((f32input ${a?"":"- mean"}) * inv_std_dev * f32scale
        ${o?`+ ${cr(E,w,"bias[j]")}`:""}
      );
    }

    ${$?"mean_data_output[global_idx] = mean":""};
    ${v?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},k=[{dims:u,dataType:e[0].dataType}];return $&&k.push({dims:_,dataType:1}),v&&k.push({dims:_,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${w};${r};${a}`,inputDependencies:b},getRunData:()=>({outputs:k,dispatchGroup:{x:Math.ceil(p/64)},programUniforms:x}),getShaderSource:T}},qf=(e,t)=>{Md(e.inputs),e.compute(Rd(e.inputs,t,e.outputCount))}}),Bd,Vf,d_=V(()=>{pe(),Fn(),Hn(),Bd=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Vf=e=>{Bd(e.inputs);let t=fr.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],a=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&a<8)e.compute(Gn(e.inputs,{activation:""},t));else{let n=t[t.length-2],i=O.size(e.inputs[0].dims.slice(0,-2)),o=O.size(e.inputs[1].dims.slice(0,-2));if(i!==1&&n===1&&o===1){let u=e.inputs[0].reshape([1,i,a]),d=e.inputs[1].reshape([1,a,r]),p=[1,i,r],f=[u,d];e.compute(Ei(f,{activation:""},t,p),{inputs:f})}else e.compute(Ei(e.inputs,{activation:""},t))}}}),Nd,Dd,Ud,Gf,Ff,p_=V(()=>{ne(),pe(),Ce(),ce(),Nd=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],a=r.dims.length;if(r.dims[a-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let n=Math.floor((t.k+t.blockSize-1)/t.blockSize),i=t.blockSize/8*t.bits,o=e[1];if(!O.areEqual(o.dims,[t.n,n,i]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let u=e[2].dims;if(O.size(u)!==t.n*n)throw new Error("scales input size error.");if(e.length===4){let d=e[3].dims,p=t.bits>4?t.n*n:t.n*Math.floor((n+1)/2);if(O.size(d)!==p)throw new Error("zeroPoints input size error.")}},Dd=(e,t)=>{let r=e[0].dims,a=r.length,n=r[a-2],i=t.k,o=t.n,u=r.slice(0,a-2),d=O.size(u),p=e[1].dims[2]/4,f=e[0].dataType,m=Te(t.k),g=Te(p),_=Te(o),w=u.concat([n,o]),b=n>1&&o/_%2===0?2:1,x=O.size(w)/_/b,$=64,v=[],T=[d,n,i/m],k=O.convertShape(e[1].dims).slice();k.splice(-1,1,p/g),v.push(...X(T)),v.push(...X(k)),v.push(...X(e[2].dims)),e.length===4&&v.push(...X(O.convertShape(e[3].dims)));let C=[d,n,o/_];v.push(...X(C));let E=z=>{let M=T.length,U=N("a",e[0].dataType,M,m),F=N("b",12,k.length,g),ee=N("scales",e[2].dataType,e[2].dims.length),re=[U,F,ee],J=e.length===4?N("zero_points",12,e[3].dims.length):void 0;J&&re.push(J);let ie=C.length,Y=Q("output",e[0].dataType,ie,_),G=Re(e[0].dataType),se=(()=>{switch(m){case 1:return`array<${G}, 8>`;case 2:return`mat4x2<${G}>`;case 4:return`mat2x4<${G}>`;default:throw new Error(`${m}-component is not supported.`)}})(),he=()=>{let B=`
          // reuse a data
            var input_offset = ${U.indicesToOffset(`${U.type.indices}(batch, row, word_offset)`)};
            var a_data: ${se};
            for (var j: u32 = 0; j < ${8/m}; j++) {
              a_data[j] = ${U.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let q=0;q<_*b;q++)B+=`
            b_value = ${g===1?`b${q}_data`:`b${q}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${se}(${Array.from({length:4},(fe,Se)=>`${G}(b_value_lower[${Se}]), ${G}(b_value_upper[${Se}])`).join(", ")});
            b_dequantized_values = ${m===1?`${se}(${Array.from({length:8},(fe,Se)=>`(b_quantized_values[${Se}] - ${J?`zero_point${q}`:"zero_point"}) * scale${q}`).join(", ")});`:`(b_quantized_values - ${se}(${Array(8).fill(`${J?`zero_point${q}`:"zero_point"}`).join(",")})) * scale${q};`};
            workgroup_shared[local_id.x * ${b} + ${Math.floor(q/_)}]${_>1?`[${q%_}]`:""} += ${Array.from({length:8/m},(fe,Se)=>`${m===1?`a_data[${Se}] * b_dequantized_values[${Se}]`:`dot(a_data[${Se}], b_dequantized_values[${Se}])`}`).join(" + ")};
          `;return B},j=()=>{let B=`
            var col_index = col * ${_};
            ${J?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${G}(8);`}
            `;for(let q=0;q<_*b;q++)B+=`
            let scale${q} = ${ee.getByOffset("col_index * nBlocksPerCol + block")};
            ${J?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${J.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${q} = ${G}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return B},me=()=>{let B=`col_index = col * ${_};`;for(let q=0;q<_*b;q++)B+=`
            let b${q}_data = ${F.getByIndices(`${F.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return B+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${se};
            var b_dequantized_values: ${se};`,B};return`
        var<workgroup> workgroup_shared: array<${Y.type.value}, ${b*$}>;
        ${z.declareVariables(...re,Y)}
        ${z.mainStart([$,1,1])}
          let output_indices = ${Y.offsetToIndices(`(global_idx / ${$}) * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${$}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/m};
            ${j()}
            for (var word: u32 = 0; word < ${p}; word += ${g}) {
              ${me()}
              for (var i: u32 = 0; i < ${g}; i++) {
                ${he()}
                word_offset += ${8/m};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${b}) {
            var output_value: ${Y.type.value} = ${Y.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${$}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${b};
            }
            ${Y.setByIndices(`${Y.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${m};${g};${_};${b};${$}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:w,dataType:f}],dispatchGroup:{x},programUniforms:v}),getShaderSource:E}},Ud=(e,t)=>{let r=e[0].dims,a=r.length,n=r[a-2],i=t.k,o=t.n,u=r.slice(0,a-2),d=O.size(u),p=e[1].dims[2]/4,f=e[0].dataType,m=Te(t.k),g=Te(p),_=u.concat([n,o]),w=128,b=o%8===0?8:o%4===0?4:1,x=w/b,$=x*g*8,v=$/m,T=$/t.blockSize,k=O.size(_)/b,C=[],E=[d,n,i/m],z=O.convertShape(e[1].dims).slice();z.splice(-1,1,p/g),C.push(...X(E)),C.push(...X(z)),C.push(...X(e[2].dims)),e.length===4&&C.push(...X(O.convertShape(e[3].dims)));let M=[d,n,o];C.push(...X(M));let U=F=>{let ee=E.length,re=N("a",e[0].dataType,ee,m),J=N("b",12,z.length,g),ie=N("scales",e[2].dataType,e[2].dims.length),Y=[re,J,ie],G=e.length===4?N("zero_points",12,e[3].dims.length):void 0;G&&Y.push(G);let se=M.length,he=Q("output",e[0].dataType,se),j=Re(e[0].dataType),me=()=>{switch(m){case 1:return`
          let a_data0 = vec4<${j}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${j}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${j}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${j}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${m}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${re.type.value}, ${v}>;
        var<workgroup> inter_results: array<array<${he.type.value}, ${x}>, ${b}>;
        ${F.declareVariables(...Y,he)}
        ${F.mainStart([x,b,1])}
          let output_indices = ${he.offsetToIndices(`workgroup_index * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${T} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${v};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${v}; a_offset += ${w})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${re.getByIndices(`${re.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${re.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${T} + local_id.x;
            ${G?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${G.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${j}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${j}(8);`}
            let scale = ${ie.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${J.getByIndices(`${J.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/m};
            for (var i: u32 = 0; i < ${g}; i++) {
              ${me()}
              let b_value = ${g===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${j}>(${Array.from({length:4},(B,q)=>`${j}(b_value_lower[${q}]), ${j}(b_value_upper[${q}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${j}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(B,q)=>`${`dot(a_data${q}, b_dequantized_values[${q}])`}`).join(" + ")};
              word_offset += ${8/m};
            }
            workgroupBarrier();
          }

          if (local_idx < ${b}) {
            var output_value: ${he.type.value} = ${he.type.value}(0);
            for (var b = 0u; b < ${x}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${he.setByIndices(`${he.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${m};${g};${x};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:f}],dispatchGroup:{x:k},programUniforms:C}),getShaderSource:U}},Gf=(e,t)=>{Nd(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Ud(e.inputs,t)):e.compute(Dd(e.inputs,t))},Ff=e=>ve(e)}),Pd,Wd,Ld,qd,Vd,Gd,Fd,Hd,Hf,c_=V(()=>{ne(),pe(),ce(),Pd=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Wd=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
            k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${Z("uniforms.x_shape",n,t)})) {
              break;
            }
            offset += k * i32(${Z("uniforms.x_strides",n,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${a}
            value = x[offset];
          }
      `},Ld=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${Z("uniforms.x_shape",n,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${Z("uniforms.x_shape",n,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${Z("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},qd=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${Z("uniforms.x_shape",n,t)})) {
                  k = i32(${Z("uniforms.x_shape",n,t)}) - 1;
                }
                offset += k * i32(${Z("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},Vd=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,r)};
                if (k < 0)  {
                  k += i32(${Z("uniforms.x_shape",n,t)}]);
                }
                if (k >= i32(${Z("uniforms.x_shape",n,t)})) {
                  k -= i32(${Z("uniforms.x_shape",n,t)});
                }
                offset += k * i32(${Z("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},Gd=(e,t,r)=>{switch(r.mode){case 0:return Wd(e,t,r.pads.length);case 1:return Ld(e,t,r.pads.length);case 2:return qd(e,t,r.pads.length);case 3:return Vd(e,t,r.pads.length);default:throw new Error("Invalid mode")}},Fd=(e,t)=>{let r=O.padShape(e[0].dims.slice(),t.pads),a=e[0].dims,n=O.size(r),i=[{type:12,data:n},{type:6,data:t.pads}],o=e.length>=3&&e[2].data;t.mode===0&&i.push({type:o?e[2].dataType:1,data:t.value}),i.push(...X(e[0].dims,r));let u=["rank"],d=p=>{let f=Q("output",e[0].dataType,r.length),m=N("x",e[0].dataType,a.length),g=m.type.value,_=Gd(f,a.length,t),w=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&w.push({name:"constant_value",type:o?g:"f32"}),`
            ${p.registerUniforms(w).declareVariables(m,f)}
            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${f.offsetToIndices("global_idx")};

            var value = ${g}(0);
            ${_}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${o}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(r)/64)},programUniforms:i}),getShaderSource:d}},Hd=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),a=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,n=e[0].dims.length,i=new Int32Array(2*n).fill(0);if(e.length>=4){let u=e[3].getBigInt64Array();for(let d=0;d<u.length;d++)i[Number(u[d])]=Number(r[d]),i[Number(u[d])+n]=Number(r[d+u.length])}else r.forEach((u,d)=>i[Number(d)]=Number(u));let o=[];return i.forEach(u=>o.push(u)),{mode:t.mode,value:a,pads:o}}else return t},Hf=(e,t)=>{Pd(e.inputs);let r=Hd(e.inputs,t);e.compute(Fd(e.inputs,r),{inputs:[0]})}}),Or,Ra,Ba,Na,Da,jd,Kd,Ua,Pa,jf,Kf,Wa,Qf,Zf,La,Xf,Yf,Jf,em,h_=V(()=>{ot(),ne(),pe(),ce(),Or=e=>{if(be.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Ra=(e,t,r)=>{let a=t.format==="NHWC",n=e.dims.slice();a&&n.splice(1,0,n.pop());let i=Object.hasOwnProperty.call(t,"dilations"),o=t.kernelShape.slice(),u=t.strides.slice(),d=i?t.dilations.slice():[],p=t.pads.slice();Ci.adjustPoolAttributes(r,n,o,u,d,p);let f=Ci.computePoolOutputShape(r,n,u,d,o,p,t.autoPad),m=Object.assign({},t);i?Object.assign(m,{kernelShape:o,strides:u,pads:p,dilations:d,cacheKey:t.cacheKey}):Object.assign(m,{kernelShape:o,strides:u,pads:p,cacheKey:t.cacheKey});let g=f.slice();return g.push(g.splice(1,1)[0]),[m,a?g:f]},Ba=(e,t)=>{let r=t.format==="NHWC",a=O.size(e),n=O.size(t.kernelShape),i=[{type:12,data:a},{type:12,data:n}],o=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let u=t.kernelShape[t.kernelShape.length-1],d=t.strides[t.strides.length-1],p=t.pads[t.pads.length/2-1],f=t.pads[t.pads.length-1],m=!!(p+f);i.push({type:12,data:u},{type:12,data:d},{type:12,data:p},{type:12,data:f}),o.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let g=!1;if(t.kernelShape.length===2){let _=t.kernelShape[t.kernelShape.length-2],w=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];g=!!(b+x),i.push({type:12,data:_},{type:12,data:w},{type:12,data:b},{type:12,data:x}),o.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[i,o,!0,m,g]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let u=O.computeStrides(t.kernelShape);i.push({type:12,data:u},{type:12,data:t.pads},{type:12,data:t.strides}),o.push({name:"kernelStrides",type:"u32",length:u.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let d=t.pads.reduce((p,f)=>p+f);return[i,o,!!d,!1,!1]}},Na=(e,t,r,a,n,i,o,u,d,p,f,m)=>{let g=n.format==="NHWC",_=t.type.value,w=Q("output",t.type.tensor,a);if(n.kernelShape.length<=2){let b="",x="",$="",v=r-(g?2:1);if(f?b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${v}] = indices[${v}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${v}] < 0 || xIndices[${v}]
                      >= uniforms.x_shape[${v}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${i}
                }`:b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${v}] = indices[${v}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${i}
                }`,n.kernelShape.length===2){let T=r-(g?3:2);m?x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${T}] < 0 || xIndices[${T}] >= uniforms.x_shape[${T}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                `,$=`
              }
            `}return`
            ${e.registerUniforms(d).declareVariables(t,w)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${w.offsetToIndices("global_idx")};
              var xIndices = ${w.offsetToIndices("global_idx")};

              var value = ${_}(${u});
              var pad = 0;
              ${x}
              ${b}
              ${$}
              ${o}

              output[global_idx] = value;
            }`}else{if(g)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let b=n.kernelShape.length,x=n.pads.length,$="";return p?$=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${i}
              }`:$=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${i}
            `,`
            ${e.registerUniforms(d).declareVariables(t,w)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${w.offsetToIndices("global_idx")};
              var xIndices = ${w.offsetToIndices("global_idx")};

              var offsets: array<u32, ${b}>;

              var value = ${_}(${u});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${b-1}u; j++) {
                  offsets[j] = offset / ${Z("uniforms.kernelStrides","j",b)};
                  offset -= offsets[j] * ${Z("uniforms.kernelStrides","j",b)};
                }
                offsets[${b-1}] = offset;

                isPad = false;
                for (var j = ${r-b}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${Z("uniforms.strides",`j - ${r-b}u`,b)}
                    + offsets[j - ${r-b}u] - ${Z("uniforms.pads","j - 2u",x)};
                  ${$}
              }
              ${o}

              output[global_idx] = value;
            }`}},Da=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,jd=e=>`${Da(e)};${e.countIncludePad}`,Kd=e=>`${Da(e)};${e.storageOrder};${e.dilations}`,Ua=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Pa=(e,t,r,a)=>{let[n,i]=Ra(t,a,r),o=N("x",t.dataType,t.dims.length),u=o.type.value,d="value += x_val;",p="";n.countIncludePad?p+=`value /= ${u}(uniforms.kernelSize);`:p+=`value /= ${u}(i32(uniforms.kernelSize) - pad);`;let[f,m,g,_,w]=Ba(i,n);f.push(...X(t.dims,i));let b=["rank"];return{name:e,shaderCache:{hint:`${a.cacheKey};${g};${_};${w}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:i,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(i)/64)},programUniforms:f}),getShaderSource:x=>Na(x,o,t.dims.length,i.length,n,d,p,0,m,g,_,w)}},jf=e=>{let t=e.count_include_pad!==0,r=Ua(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let a={countIncludePad:t,...r,cacheKey:""};return{...a,cacheKey:jd(a)}},Kf=(e,t)=>{Or(e.inputs),e.compute(Pa("AveragePool",e.inputs[0],!1,t))},Wa={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Qf=e=>{let t=e.format;return{format:t,...Wa,cacheKey:t}},Zf=(e,t)=>{Or(e.inputs),e.compute(Pa("GlobalAveragePool",e.inputs[0],!0,t))},La=(e,t,r,a)=>{let[n,i]=Ra(t,a,r),o=`
      value = max(x_val, value);
    `,u="",d=N("x",t.dataType,t.dims.length),p=["rank"],[f,m,g,_,w]=Ba(i,n);return f.push(...X(t.dims,i)),{name:e,shaderCache:{hint:`${a.cacheKey};${g};${_};${w}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:i,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(i)/64)},programUniforms:f}),getShaderSource:b=>Na(b,d,t.dims.length,i.length,n,o,u,t.dataType===10?-65504:-1e5,m,g,_,w)}},Xf=(e,t)=>{Or(e.inputs),e.compute(La("MaxPool",e.inputs[0],!1,t))},Yf=e=>{let t=e.storage_order,r=e.dilations,a=Ua(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(a.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let n={storageOrder:t,dilations:r,...a,cacheKey:""};return{...n,cacheKey:Kd(n)}},Jf=e=>{let t=e.format;return{format:t,...Wa,cacheKey:t}},em=(e,t)=>{Or(e.inputs),e.compute(La("GlobalMaxPool",e.inputs[0],!0,t))}}),Qd,Zd,tm,rm,f_=V(()=>{ne(),pe(),Ce(),ce(),Qd=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,a)=>r===e[2].dims[a]).reduce((r,a)=>r&&a,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((n,i)=>i===t.axis||n===e[0].dims[i]).reduce((n,i)=>n&&i,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],a=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/a)||t.blockSize>Math.ceil(r/(a-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Zd=(e,t)=>{let r=O.normalizeAxis(t.axis,e[0].dims.length),a=e[0].dataType,n=a===3,i=e[0].dims,o=e[1].dataType,u=O.size(i),d=a===3||a===2,p=d?[Math.ceil(O.size(e[0].dims)/4)]:e[0].dims,f=e[1].dims,m=e.length>2?e[2]:void 0,g=m?d?[Math.ceil(O.size(m.dims)/4)]:m.dims:void 0,_=f.length===0||f.length===1&&f[0]===1,w=_===!1&&f.length===1,b=Te(u),x=_&&(!d||b===4),$=x?b:1,v=x&&!d?b:1,T=N("input",d?12:a,p.length,v),k=N("scale",o,f.length),C=m?N("zero_point",d?12:a,g.length):void 0,E=Q("output",o,i.length,$),z=[T,k];C&&z.push(C);let M=[p,f];m&&M.push(g);let U=[{type:12,data:u/$},{type:12,data:r},{type:12,data:t.blockSize},...X(...M,i)],F=ee=>{let re=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${ee.registerUniforms(re).declareVariables(...z,E)}
      ${ee.mainStart()}
          ${ee.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${E.offsetToIndices("global_idx")};

          // Set input x
          ${d?`
            let input = ${T.getByOffset("global_idx / 4")};
            let x_vec = ${n?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${$===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${T.getByOffset("global_idx")};`};

          // Set scale input
          ${_?`let scale_value= ${k.getByOffset("0")}`:w?`
            let scale_index = ${E.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${k.getByOffset("scale_index")};`:`
            var scale_indices: ${k.type.indices} = output_indices;
            let index = ${k.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${k.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${k.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${C?_?d?`
                let zero_point_input = ${C.getByOffset("0")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${C.getByOffset("0")}`:w?d?`
                let zero_point_index = ${E.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${C.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${E.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${C.getByOffset("zero_point_index")};`:d?`
                let zero_point_offset = ${k.indicesToOffset("scale_indices")};
                let zero_point_input = ${C.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${C.getByIndices("scale_indices")};`:`let zero_point_value = ${d?n?"i32":"u32":T.type.value}(0);`};
      // Compute and write output
      ${E.setByOffset("global_idx",`${E.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:C?["rank","rank","rank"]:["rank","rank"]},getShaderSource:F,getRunData:()=>({outputs:[{dims:i,dataType:o}],dispatchGroup:{x:Math.ceil(u/$/64),y:1,z:1},programUniforms:U})}},tm=(e,t)=>{Qd(e.inputs,t),e.compute(Zd(e.inputs,t))},rm=e=>ve({axis:e.axis,blockSize:e.blockSize})}),Xd,Yd,im,m_=V(()=>{ot(),ne(),ce(),Xd=(e,t,r)=>{let a=e===t,n=e<t&&r<0,i=e>t&&r>0;if(a||n||i)throw new Error("Range these inputs' contents are invalid.")},Yd=(e,t,r,a)=>{let n=Math.abs(Math.ceil((t-e)/r)),i=[n],o=n,u=[{type:12,data:o},{type:a,data:e},{type:a,data:r},...X(i)],d=p=>{let f=Q("output",a,i.length),m=f.type.value,g=[{name:"outputSize",type:"u32"},{name:"start",type:m},{name:"delta",type:m}];return`
        ${p.registerUniforms(g).declareVariables(f)}
        ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${m}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${a}`},getShaderSource:d,getRunData:()=>({outputs:[{dims:i,dataType:a}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u})}},im=e=>{let t=0,r=0,a=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],a=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],a=e.inputs[2].getFloat32Array()[0]),be.webgpu.validateInputContent&&Xd(t,r,a),e.compute(Yd(t,r,a,e.inputs[0].dataType),{inputs:[]})}}),Jd,ep,am,nm,g_=V(()=>{ne(),pe(),Ce(),ce(),Jd=(e,t,r,a)=>{if(e!=="none"&&a!=="i32"&&a!=="u32"&&a!=="f32")throw new Error(`Input ${a} is not supported with reduction ${e}.`);let n=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,i=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return a==="i32"||a==="u32"?`atomicAdd(&${t}, bitcast<${a}>(${r}));`:`
              ${n}bitcast<${a}>(oldValue) + (${r})${i}`;case"max":return a==="i32"||a==="u32"?`atomicMax(&${t}, bitcast<${a}>(${r}));`:`
                ${n}max(bitcast<f32>(oldValue), (${r}))${i}`;case"min":return a==="i32"||a==="u32"?`atomicMin(&${t}, bitcast<${a}>(${r}));`:`${n}min(bitcast<${a}>(oldValue), (${r}))${i}`;case"mul":return`${n}(bitcast<${a}>(oldValue) * (${r}))${i}`;default:throw new Error(`Reduction ${e} is not supported.`)}},ep=(e,t)=>{let r=e[0].dims,a=e[1].dims,n=r,i=1,o=Math.ceil(O.size(a)/i),u=a[a.length-1],d=O.sizeFromDimension(r,u),p=[{type:12,data:o},{type:12,data:u},{type:12,data:d},...X(e[1].dims,e[2].dims,n)],f=m=>{let g=N("indices",e[1].dataType,e[1].dims.length),_=N("updates",e[2].dataType,e[2].dims.length,i),w=t.reduction!=="none"&&t.reduction!==""?Rc("output",e[0].dataType,n.length):Q("output",e[0].dataType,n.length,i);return`
      ${m.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(g,_,w)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var hasDuplicates = false;
  if (${t.reduction==="none"}) {
    let n = ${O.size(a)};
    for (var i = 0; i < n; i = i + 1) {
      for (var j = i + 1; j < n; j = j + 1) {
        var index_i = i32(indices[i].x);
        var index_j = i32(indices[j].x);
        if (index_i == index_j) {
          hasDuplicates = true;
          break;
        }
      }
      if (hasDuplicates) {
        break;
      }
    }
  }

  var data_offset = 0u;
  var indices_start = uniforms.last_index_dimension * global_idx;
  if (${t.reduction==="none"} && hasDuplicates) {
    if (global_idx != 0u) {
      return;
    }
    indices_start = 0u;
  }
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start + uniforms.last_index_dimension];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Jd(t.reduction,"output[data_offset + i]","value",w.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:p}),getShaderSource:f}},am=e=>ve({reduction:e.reduction}),nm=(e,t)=>{e.compute(ep(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),tp,rp,ip,qa,ap,np,sp,op,up,lp,dp,pp,Va,cp,hp,fp,mp,gp,sm,om,y_=V(()=>{ne(),pe(),Ce(),ce(),tp=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},rp=(e,t,r)=>{t.every(n=>n>=0&&n<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let a=new Array(r).fill(1);return t.forEach((n,i)=>a[n]=e[i]),a},ip=(e,t,r,a,n,i)=>{let[o,u,d]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],p=e[0].dims.length;if(o>0&&e.length>o&&e[o].dims.length>0)e[o].getFloat32Array().forEach(f=>i.push(f));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0){if(e[u].getFloat32Array().forEach(f=>a.push(f)),a.length!==0&&a.length!==p&&r>=18&&a.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");tp(a,t),t.axes.length>0&&rp(a,t.axes,p).forEach((f,m)=>a[m]=f)}if(d>0&&e.length>d&&e[d].dims.length===1&&e[d].dims[0]>0&&(e[d].getBigInt64Array().forEach(f=>n.push(Number(f))),n.length!==0&&n.length!==p&&r>=18&&n.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof a<"u"&&typeof n<"u"&&a.length>0&&n.length>p)throw new Error("Resize requires only of scales or sizes to be specified")},qa=(e,t,r,a)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${a}(big / (${r}));
  let fract = ${a}(big % (${r})) / ${a}(${r});
  return whole + fract;
`,ap=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${qa("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${qa("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",np=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",sp=(e,t,r)=>{let a=new Array(r).fill(0).concat(new Array(r).fill(1)),n=e.length===0?a:e.slice();return t.length>0?(t.forEach((i,o)=>{a[i]=n[o],a[o+r]=n[t.length+o]}),a):n},op=(e,t,r,a)=>{let n=[];if(r.length>0)if(a.length>0){if(e.forEach(i=>n.push(i)),Math.max(...a)>e.length)throw new Error("axes is out of bound");a.forEach((i,o)=>n[i]=r[o])}else r.forEach(i=>n.push(i));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");n=e.map((i,o)=>Math.round(i*t[o]))}return n},up=(e,t,r)=>{let a=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(i=>t[i]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(i=>t[i]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let n=e.slice();return r.axes.length>0?(r.axes.forEach(i=>t[i]=a),r.axes.forEach(i=>n[i]=Math.round(e[i]*t[i]))):(t.fill(a,0,t.length),n.forEach((i,o)=>n[o]=Math.round(i*t[o]))),n},lp=(e,t,r,a,n)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${Z("uniforms.scales","i",a)};
        var roi_low = ${Z("uniforms.roi","i",n)};
        var roi_hi = ${Z("uniforms.roi",`i + ${t.length}`,n)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${Z("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${Z("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,dp=(e,t,r,a,n,i,o)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${a.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${Z("uniforms.scales","i",n)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${Z("uniforms.roi","i",i)};
          var roi_hi = ${Z("uniforms.roi",`i + ${r.length}`,i)};
          var input_shape_i = ${Z("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${Z("uniforms.output_shape","i",a.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${o} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,pp=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${Z("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Va=(e,t,r,a)=>e.rank>a?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",cp=(e,t,r,a,n)=>{let[i,o,u,d]=r.length===2?[-1,0,1,-1]:[0,2,3,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",o,`max(0, min(row, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(col, ${r[u]} - 1))`)};
      ${Va(e,d,i,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${p} = originalIndices[${o}];
      var col:${p} = originalIndices[${u}];
      ${a?`if (row < 0 || row > (${r[o]} - 1) || col < 0 || col > (${r[u]} - 1)) {
        return ${n};
      }`:""};
      row = max(0, min(row, ${r[o]} - 1));
      col = max(0, min(col, ${r[u]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${i}])`:"0"};
      var x11: ${p} = getInputValue(batch, channel, row1, col1);
      var x12: ${p} = getInputValue(batch, channel, row1, col2);
      var x21: ${p} = getInputValue(batch, channel, row2, col1);
      var x22: ${p} = getInputValue(batch, channel, row2, col2);
      var dx1: ${p} = abs(row - ${p}(row1));
      var dx2: ${p} = abs(${p}(row2) - row);
      var dy1: ${p} = abs(col - ${p}(col1));
      var dy2: ${p} = abs(${p}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},hp=(e,t,r,a,n,i,o,u,d,p)=>{let f=r.length===2,[m,g]=f?[0,1]:[2,3],_=e.type.value,w=b=>{let x=b===m?"row":"col";return`
      fn ${x}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${_} {
        var output_index = ${t.indicesGet("output_indices",b)};
        var originalIdx: ${_} = getOriginalCoordinateFromResizedCoordinate(output_index, ${n[b]},
        ${a[b]}, ${r[b]}, ${i[b]}, ${i[b]} + ${r.length});
        var fractOriginalIdx: ${_} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${u} && (originalIdx < 0 || originalIdx > (${r[b]} - 1))) {
          return ${d};
        }
        var data: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${x}: ${_} = originalIdx + ${_}(i);
          if (${x} < 0 || ${x} >= ${r[b]}) {
            ${p?`coefs[i + 1] = 0.0;
                        continue;`:u?`return ${d};`:`${x} = max(0, min(${x}, ${r[b]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",b,`u32(${x})`)};
          data[i + 1] = ${b===m?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${w(m)};
    ${w(g)};
  fn getCubicInterpolationCoefs(s: ${_}) -> array<${_}, 4> {
    var absS = abs(s);
    var coeffs: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${_} = 1.0 - absS;
    var twoMinusAbsS: ${_} = 2.0 - absS;
    var onePlusAbsS: ${_} = 1.0 + absS;
    coeffs[0] = ((${o} * onePlusAbsS - 5 * ${o}) * onePlusAbsS + 8 * ${o}) * onePlusAbsS - 4 * ${o};
    coeffs[1] = ((${o} + 2) * absS - (${o} + 3)) * absS * absS + 1;
    coeffs[2] = ((${o} + 2) * oneMinusAbsS - (${o} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${o} * twoMinusAbsS - 5 * ${o}) * twoMinusAbsS + 8 * ${o}) * twoMinusAbsS - 4 * ${o};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${_}, 4>, coefs: array<${_}, 4>) -> ${_} {
    var coefsSum: ${_} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${_} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},fp=(e,t,r,a,n)=>{let[i,o,u,d,p]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],f=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${f} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",o,`max(0, min(depth, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(height, ${r[u]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(width, ${r[d]} - 1))`)};
      ${Va(e,p,i,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${f} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${f} = originalIndices[${o}];
      var height:${f} = originalIndices[${u}];
      var width:${f} = originalIndices[${d}];
      ${a?`if (depth < 0 || depth > (${r[o]} - 1) || height < 0 || height > (${r[u]} - 1) || width < 0 || (width > ${r[d]} - 1)) {
      return ${n};
        }`:""};

    depth = max(0, min(depth, ${r[o]} - 1));
      height = max(0, min(height, ${r[u]} - 1));
      width = max(0, min(width, ${r[d]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${p}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${i}])`:"0"};

      var x111: ${f} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${f} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${f} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${f} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${f} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${f} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${f} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${f} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${f} = abs(depth - ${f}(depth1));
      var dx2: ${f} = abs(${f}(depth2) - depth);
      var dy1: ${f} = abs(height - ${f}(height1));
      var dy2: ${f} = abs(${f}(height2) - height);
      var dz1: ${f} = abs(width - ${f}(width1));
      var dz2: ${f} = abs(${f}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},mp=(e,t,r,a,n,i)=>{let o=e.dims,u=sp(i,t.axes,o.length),d=op(o,a,n,t.axes),p=a.slice();a.length===0&&(p=o.map((v,T)=>v===0?1:d[T]/v),t.keepAspectRatioPolicy!=="stretch"&&(d=up(o,p,t)));let f=Q("output",e.dataType,d.length),m=N("input",e.dataType,o.length),g=O.size(d),_=o.length===d.length&&o.every((v,T)=>v===d[T]),w=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,x=m.type.value,$=v=>`
      ${_?"":`
      ${ap(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${pp(m,o)};
              ${np(t.nearestMode,r,x)};
              ${dp(m,f,o,d,p.length,u.length,w)};
              `;case"linear":return`
              ${lp(f,o,d,p.length,u.length)};
              ${(()=>{if(o.length===2||o.length===4)return`${cp(m,f,o,w,b)}`;if(o.length===3||o.length===5)return`${fp(m,f,o,w,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(o.length===2||o.length===4)return`${hp(m,f,o,d,p,u,t.cubicCoeffA,w,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${v.registerUniform("output_size","u32").registerUniform("scales","f32",p.length).registerUniform("roi","f32",u.length).declareVariables(m,f)}
      ${v.mainStart()}
        ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${_?"output[global_idx] = input[global_idx];":`
        let output_indices = ${f.offsetToIndices("global_idx")};
        var input_indices: ${m.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${m.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${o.length===2||o.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${p.length>0?t.mode==="cubic"?p:p.length:""}|${n.length>0?n:""}|${u.length>0?u:""}|${_}|${t.mode==="nearest"?o.length:o}`,inputDependencies:["rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:d,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:1,data:p},{type:1,data:u},...X(o,d)]})}},gp=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},sm=(e,t)=>{let r=[],a=[],n=[],i=gp(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");ip(e.inputs,t,i,r,a,n),e.compute(mp(e.inputs[0],t,i,r,a,n),{inputs:[0]})},om=e=>{let t=e.antialias,r=e.axes,a=e.coordinateTransformMode,n=e.cubicCoeffA,i=e.excludeOutside!==0,o=e.extrapolationValue,u=e.keepAspectRatioPolicy,d=e.mode,p=e.nearestMode===""?"simple":e.nearestMode;return ve({antialias:t,axes:r,coordinateTransformMode:a,cubicCoeffA:n,excludeOutside:i,extrapolationValue:o,keepAspectRatioPolicy:u,mode:d,nearestMode:p})}}),yp,_p,um,__=V(()=>{ne(),pe(),Ce(),ce(),yp=(e,t)=>{let[r,a,n,i]=e,{numHeads:o,rotaryEmbeddingDim:u}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!O.areEqual(a.dims,[])&&!O.areEqual(a.dims,[1])&&a.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${a.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(!O.areEqual(n.dims,i.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(u>0&&o===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let d=r.dims[0],p=r.dims[r.dims.length-2],f=n.dims[0],m=O.sizeFromDimension(r.dims,1)/p,g=u===0?n.dims[1]*2:m/o;if(u>g)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(a.dims.length===2){if(d!==a.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${a.dims[0]}`);if(p!==a.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${a.dims[1]}`)}if(g/2!==n.dims[1]&&u/2!==n.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${n.dims[1]}`);if(p>f)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},_p=(e,t)=>{let{interleaved:r,numHeads:a,rotaryEmbeddingDim:n,scale:i}=t,o=e[0].dims[0],u=O.sizeFromDimension(e[0].dims,1),d=e[0].dims[e[0].dims.length-2],p=u/d,f=e[2].dims[1],m=n===0?f*2:p/a,g=new Array(o,d,p/m,m-f),_=O.computeStrides(g),w=[{type:1,data:i},{type:12,data:g},{type:12,data:_},...e[0].dims.length===3?new Array({type:12,data:[u,p,m,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[u,m,d*m,1]}):[],...X(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=x=>{let $=N("input",e[0].dataType,e[0].dims.length),v=N("position_ids",e[1].dataType,e[1].dims.length),T=N("cos_cache",e[2].dataType,e[2].dims.length),k=N("sin_cache",e[3].dataType,e[3].dims.length),C=Q("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:g.length},{name:"global_strides",type:"u32",length:_.length},{name:"input_output_strides",type:"u32",length:_.length}]),`
        ${x.declareVariables($,v,T,k,C)}

        ${x.mainStart(mr)}
          let half_rotary_emb_dim = uniforms.${T.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${v.broadcastedIndicesToOffset("bsnh.xy",Q("",v.type.tensor,2))};
            let position_id =
                u32(${v.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${$.getByOffset("i")} * ${T.get("position_id","bsnh[3]")} -
                ${$.getByOffset("j")} * ${k.get("position_id","bsnh[3]")};
            ${C.setByOffset("i","re")}
            let im = ${$.getByOffset("i")} * ${k.get("position_id","bsnh[3]")} +
                ${$.getByOffset("j")} * ${T.get("position_id","bsnh[3]")};
            ${C.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${C.setByOffset("k",$.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:ve({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(g)/mr)},programUniforms:w})}},um=(e,t)=>{yp(e.inputs,t),e.compute(_p(e.inputs,t))}}),wp,bp,lm,w_=V(()=>{ne(),pe(),ce(),wp=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],a=e[2];if(t.dataType!==r.dataType||t.dataType!==a.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let n=t.dims[t.dims.length-1],i=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==n)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==i)throw new Error("Skip must have the same sequence length as input");if(a.dims.length!==1)throw new Error("Gamma must be 1D");if(a.dims[a.dims.length-1]!==n)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let o=e[3];if(o.dims.length!==1)throw new Error("Beta must be 1D");if(o.dims[o.dims.length-1]!==n)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let o=e[4];if(o.dims.length!==1)throw new Error("Bias must be 1D");if(o.dims[o.dims.length-1]!==n)throw new Error("Bias must have the same hidden size as input")}},bp=(e,t,r,a)=>{let n=t.simplified,i=e[0].dims,o=O.size(i),u=i,d=o,p=i.slice(-1)[0],f=a?i.slice(0,-1).concat(1):[],m=!n&&e.length>3,g=e.length>4,_=a&&r>1,w=a&&r>2,b=r>3,x=64,$=Te(p),v=[{type:12,data:d},{type:12,data:$},{type:12,data:p},{type:1,data:t.epsilon}],T=C=>{let E=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],z=[N("x",e[0].dataType,e[0].dims,$),N("skip",e[1].dataType,e[1].dims,$),N("gamma",e[2].dataType,e[2].dims,$)];m&&z.push(N("beta",e[3].dataType,e[3].dims,$)),g&&z.push(N("bias",e[4].dataType,e[4].dims,$)),z.push(Q("output",e[0].dataType,u,$)),_&&z.push(Q("mean_output",1,f)),w&&z.push(Q("inv_std_output",1,f)),b&&z.push(Q("input_skip_bias_sum",e[0].dataType,u,$));let M=Re(e[0].dataType),U=Re(1,$);return`

      ${C.registerUniforms(E).declareVariables(...z)}
      var<workgroup> sum_shared : array<${U}, ${x}>;
      var<workgroup> sum_squared_shared : array<${U}, ${x}>;

      ${C.mainStart([x,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${x};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${x};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${x-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${g?"bias[offset1d + i]":M+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${b?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${cr(M,$,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${x};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Rt("sum",$)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Rt("square_sum",$)} / f32(uniforms.hidden_size) ${n?"":"- mean * mean"} + uniforms.epsilon);
        ${_?"mean_output[global_idx] = mean;":""}
        ${w?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${n?"":`- ${M}(mean)`}) *
            ${M}(inv_std_dev) * gamma[offset1d + i]
            ${m?"+ beta[offset1d + i]":""};
        }
      }`},k=[{dims:u,dataType:e[0].dataType}];return r>1&&k.push({dims:f,dataType:1}),r>2&&k.push({dims:f,dataType:1}),r>3&&k.push({dims:i,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${$};${_};${w};${b}`,inputDependencies:e.map((C,E)=>"type")},getShaderSource:T,getRunData:()=>({outputs:k,dispatchGroup:{x:Math.ceil(d/p)},programUniforms:v})}},lm=(e,t)=>{wp(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(bp(e.inputs,t,e.outputCount,!1),{outputs:r})}}),$p,Mr,vp,Ga,xp,Sp,dm,pm,b_=V(()=>{ne(),pe(),Ce(),ce(),$p=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,a)=>{if(e[a+1].dataType!==6&&e[a+1].dataType!==7)throw new Error(`Input ${a} must be an array of int32 or int64`)})},Mr=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(a=>r.push(Number(a)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(a=>r.push(Number(a)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},vp=(e,t)=>{if(e.length>1){let r=Mr(e,1),a=Mr(e,2),n=Mr(e,3);return n.length===0&&(n=[...Array(e[0].dims.length).keys()]),ve({starts:r,ends:a,axes:n})}else return t},Ga=(e,t,r,a,n)=>{let i=e;return e<0&&(i+=r[a[t]]),n[t]<0?Math.max(0,Math.min(i,r[a[t]]-1)):Math.max(0,Math.min(i,r[a[t]]))},xp=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length}; i >= 0; i--) {
            let input_shape_i = ${Z("uniforms.input_shape","i",r.length)};
            let steps_i = ${Z("uniforms.steps","i",r.length)};
            let signs_i = ${Z("uniforms.signs","i",r.length)};
            let starts_i = ${Z("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Sp=(e,t)=>{let r=e[0].dims,a=O.size(r),n=t.axes.length>0?O.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],i=Mr(e,4);i.forEach($=>$!==0||(()=>{throw new Error("step cannot be 0")})),i.length===0&&(i=Array(n.length).fill(1));let o=t.starts.map(($,v)=>Ga($,v,r,n,i)),u=t.ends.map(($,v)=>Ga($,v,r,n,i));if(n.length!==o.length||n.length!==u.length)throw new Error("start, ends and axes should have the same number of elements");if(n.length!==r.length)for(let $=0;$<r.length;++$)n.includes($)||(o.splice($,0,0),u.splice($,0,r[$]),i.splice($,0,1));let d=i.map($=>Math.sign($));i.forEach(($,v,T)=>{if($<0){let k=(u[v]-o[v])/$,C=o[v],E=C+k*i[v];o[v]=E,u[v]=C,T[v]=-$}});let p=r.slice(0);n.forEach(($,v)=>{p[$]=Math.ceil((u[$]-o[$])/i[$])});let f={dims:p,dataType:e[0].dataType},m=Q("output",e[0].dataType,p.length),g=N("input",e[0].dataType,e[0].dims.length),_=O.size(p),w=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:o.length},{name:"signs",type:"i32",length:d.length},{name:"steps",type:"u32",length:i.length}],b=[{type:12,data:_},{type:12,data:o},{type:6,data:d},{type:12,data:i},...X(e[0].dims,p)],x=$=>`
      ${$.registerUniforms(w).declareVariables(g,m)}
        ${xp(g,m,r)}
        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${m.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${m.setByOffset("global_idx",g.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${d.length}_${o.length}_${i.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[f],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:b})}},dm=(e,t)=>{$p(e.inputs,t);let r=vp(e.inputs,t);e.compute(Sp(e.inputs,r),{inputs:[0]})},pm=e=>{let t=e.starts,r=e.ends,a=e.axes;return ve({starts:t,ends:r,axes:a})}}),kp,Tp,cm,hm,$_=V(()=>{ne(),pe(),Ce(),Nt(),ce(),kp=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Tp=(e,t)=>{let r=e.inputs[0],a=r.dims,n=O.size(a),i=a.length,o=O.normalizeAxis(t.axis,i),u=o<a.length-1,d,p=[];u?(p=Array.from({length:i},(z,M)=>M),p[o]=i-1,p[i-1]=o,d=e.compute(Ke(r,p),{inputs:[r],outputs:[-1]})[0]):d=r;let f=d.dims,m=f[i-1],g=n/m,_=Te(m),w=m/_,b=64;g===1&&(b=256);let x=(z,M)=>M===4?`max(max(${z}.x, ${z}.y), max(${z}.z, ${z}.w))`:M===2?`max(${z}.x, ${z}.y)`:M===3?`max(max(${z}.x, ${z}.y), ${z}.z)`:z,$=N("x",d.dataType,d.dims,_),v=Q("result",d.dataType,d.dims,_),T=$.type.value,k=Re(d.dataType)==="f32"?`var threadMax = ${T}(-3.402823e+38f);`:`var threadMax = ${T}(-65504.0h);`,C=z=>`
      var<workgroup> rowMaxShared : ${T};
      var<workgroup> rowSumShared : ${T};
      var<workgroup> threadShared : array<${T}, ${b}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${T} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${T}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${z.registerUniform("packedCols","i32").declareVariables($,v)}
      ${z.mainStart(b)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${b};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${k}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${T}(${x("threadShared[0]",_)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${T}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${T}(${Rt("threadShared[0]",_)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          let value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          setValue(row, col, row_stride, value);
        }
      }`,E=e.compute({name:"Softmax",shaderCache:{hint:`${_};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:f,dataType:d.dataType}],dispatchGroup:{x:g},programUniforms:[{type:6,data:w}]}),getShaderSource:C},{inputs:[d],outputs:[u?-1:0]})[0];u&&e.compute(Ke(E,p),{inputs:[E]})},cm=(e,t)=>{kp(e.inputs),Tp(e,t)},hm=e=>ve({axis:e.axis})}),Fa,Cp,Ip,Ep,fm,v_=V(()=>{ne(),pe(),ce(),Fa=e=>Array.from(e.getBigInt64Array(),Number),Cp=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Fa(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Ip=(e,t)=>{let r=[];for(let a=0;a<e.length;++a)r.push(e[a]*t[a]);return r},Ep=(e,t)=>{let r=e[0].dims,a=t??Fa(e[1]),n=Ip(r,a),i=O.size(n),o=e[0].dataType,u=N("input",o,r.length),d=Q("output",o,n.length),p=f=>`
      const inputShape = ${u.indices(...r)};
      ${f.registerUniform("output_size","u32").declareVariables(u,d)}
      ${f.mainStart()}
      ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${d.offsetToIndices("global_idx")};
      var input_indices: ${u.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${u.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${d.indicesGet("output_indices","i")}  % input_dim_i;

        ${u.indicesSet("input_indices","i","input_dim_value")}
      }
      ${d.setByOffset("global_idx",u.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${a}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},...X(e[0].dims,n)]}),getShaderSource:p}},fm=e=>{Cp(e.inputs),e.compute(Ep(e.inputs),{inputs:[0]})}}),zp,Ap,mm,x_=V(()=>{ne(),pe(),ce(),zp=(e,t,r,a,n)=>{let i=Q("output_data",n,r.length,4),o=N("a_data",t[1].dataType,t[1].dims.length,4),u=N("b_data",t[2].dataType,t[2].dims.length,4),d=N("c_data",t[0].dataType,t[0].dims.length,4),p,f=(m,g,_)=>`select(${g}, ${m}, ${_})`;if(!a)p=i.setByOffset("global_idx",f(o.getByOffset("global_idx"),u.getByOffset("global_idx"),d.getByOffset("global_idx")));else{let m=(g,_,w="")=>{let b=`a_data[index_a${_}][component_a${_}]`,x=`b_data[index_b${_}][component_b${_}]`,$=`bool(c_data[index_c${_}] & (0xffu << (component_c${_} * 8)))`;return`
            let output_indices${_} = ${i.offsetToIndices(`global_idx * 4u + ${_}u`)};
            let offset_a${_} = ${o.broadcastedIndicesToOffset(`output_indices${_}`,i)};
            let offset_b${_} = ${u.broadcastedIndicesToOffset(`output_indices${_}`,i)};
            let offset_c${_} = ${d.broadcastedIndicesToOffset(`output_indices${_}`,i)};
            let index_a${_} = offset_a${_} / 4u;
            let index_b${_} = offset_b${_} / 4u;
            let index_c${_} = offset_c${_} / 4u;
            let component_a${_} = offset_a${_} % 4u;
            let component_b${_} = offset_b${_} % 4u;
            let component_c${_} = offset_c${_} % 4u;
            ${g}[${_}] = ${w}(${f(b,x,$)});
          `};n===9?p=`
            var data = vec4<u32>(0);
            ${m("data",0,"u32")}
            ${m("data",1,"u32")}
            ${m("data",2,"u32")}
            ${m("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:p=`
            ${m("output_data[global_idx]",0)}
            ${m("output_data[global_idx]",1)}
            ${m("output_data[global_idx]",2)}
            ${m("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(d,o,u,i)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${p}
      }`},Ap=e=>{let t=e[1].dims,r=e[2].dims,a=e[0].dims,n=e[1].dataType,i=!(O.areEqual(t,r)&&O.areEqual(r,a)),o=t,u=O.size(t);if(i){let p=fr.calcShape(fr.calcShape(t,r,!1),a,!1);if(!p)throw new Error("Can't perform where op on the given tensors");o=p,u=O.size(o)}let d=Math.ceil(u/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:p=>zp(p,e,o,i,n),getRunData:()=>({outputs:[{dims:o,dataType:n}],dispatchGroup:{x:Math.ceil(u/64/4)},programUniforms:[{type:12,data:d},...X(a,t,r,o)]})}},mm=e=>{e.compute(Ap(e.inputs))}}),gm,S_=V(()=>{D0(),Wn(),U0(),P0(),W0(),L0(),q0(),j0(),Q0(),Z0(),X0(),Y0(),J0(),e_(),t_(),r_(),i_(),a_(),n_(),s_(),o_(),u_(),l_(),d_(),p_(),Nf(),c_(),h_(),f_(),m_(),g_(),Pn(),y_(),__(),w_(),b_(),$_(),Pf(),v_(),Nt(),Ln(),x_(),gm=new Map([["Abs",[lh]],["Acos",[dh]],["Acosh",[ph]],["Add",[Fh]],["ArgMax",[nh,on]],["ArgMin",[ah,on]],["Asin",[ch]],["Asinh",[hh]],["Atan",[fh]],["Atanh",[mh]],["Attention",[sh]],["AveragePool",[Kf,jf]],["BatchNormalization",[oh]],["BiasAdd",[uh]],["BiasSplitGelu",[Gh]],["Cast",[yh,gh]],["Ceil",[wh]],["Clip",[_h]],["Concat",[tf,rf]],["Conv",[hn,cn]],["ConvTranspose",[hf,cf]],["Cos",[bh]],["Cosh",[$h]],["CumSum",[ff,mf]],["DepthToSpace",[gf,yf]],["DequantizeLinear",[tm,rm]],["Div",[Hh]],["Einsum",[_f,wf]],["Elu",[vh,Pr]],["Equal",[jh]],["Erf",[xh]],["Exp",[Sh]],["Expand",[bf]],["FastGelu",[$f]],["Floor",[kh]],["FusedConv",[hn,cn]],["Gather",[xf,vf]],["GatherElements",[Ef,If]],["GatherBlockQuantized",[Tf,Cf]],["GatherND",[Sf,kf]],["Gelu",[Th]],["Gemm",[Af,zf]],["GlobalAveragePool",[Zf,Qf]],["GlobalMaxPool",[em,Jf]],["Greater",[Xh]],["GreaterOrEqual",[Jh]],["GridSample",[Of,Mf]],["GroupQueryAttention",[Wf]],["HardSigmoid",[Rh,Mh]],["InstanceNormalization",[Lf]],["LayerNormalization",[qf]],["LeakyRelu",[Ch,Pr]],["Less",[Yh]],["LessOrEqual",[ef]],["Log",[qh]],["MatMul",[Vf]],["MatMulNBits",[Gf,Ff]],["MaxPool",[Xf,Yf]],["Mul",[Kh]],["MultiHeadAttention",[Bf,Rf]],["Neg",[Eh]],["Not",[Ih]],["Pad",[Hf]],["Pow",[Qh]],["QuickGelu",[Vh,Pr]],["Range",[im]],["Reciprocal",[zh]],["ReduceMin",[Jc]],["ReduceMean",[Kc]],["ReduceMax",[Yc]],["ReduceSum",[th]],["ReduceProd",[eh]],["ReduceL1",[Qc]],["ReduceL2",[Zc]],["ReduceLogSum",[ih]],["ReduceLogSumExp",[Xc]],["ReduceSumSquare",[rh]],["Relu",[Ah]],["Resize",[sm,om]],["RotaryEmbedding",[um]],["ScatterND",[nm,am]],["Sigmoid",[Oh]],["Sin",[Bh]],["Sinh",[Nh]],["Slice",[dm,pm]],["SkipLayerNormalization",[lm]],["Split",[Df,Uf]],["Sqrt",[Dh]],["Softmax",[cm,hm]],["Sub",[Zh]],["Tan",[Uh]],["Tanh",[Ph]],["ThresholdedRelu",[Lh,Pr]],["Tile",[fm]],["Transpose",[Nc,Dc]],["Where",[mm]]])}),ym,k_=V(()=>{ot(),bt(),ce(),ym=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,a,n){ct(e.programInfo.name);let i=this.backend.device,o=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let u=[];for(let p of t)u.push({binding:u.length,resource:{buffer:p.buffer}});for(let p of r)u.push({binding:u.length,resource:{buffer:p.buffer}});n&&u.push({binding:u.length,resource:n});let d=i.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:u,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let p={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:d,dispatchGroup:a};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(p)}o.setPipeline(e.computePipeline),o.setBindGroup(0,d),o.dispatchWorkgroups(...a),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),st(e.programInfo.name)}dispose(){}build(e,t){ct(e.name);let r=this.backend.device,a=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"},{feature:"subgroups-f16",extension:"subgroups_f16"}].forEach(p=>{r.features.has(p.feature)&&a.push(`enable ${p.extension};`)});let n=Bc(t,this.backend.device.limits),i=e.getShaderSource(n),o=`${a.join(`
`)}
${n.additionalImplementations}
${i}`,u=r.createShaderModule({code:o,label:e.name});ge("verbose",()=>`[WebGPU] ${e.name} shader code: ${o}`);let d=r.createComputePipeline({compute:{module:u,entryPoint:"main"},layout:"auto",label:e.name});return st(e.name),{programInfo:e,computePipeline:d,uniformVariablesInfo:n.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,a=typeof e=="number"?1:e.z||1,n=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=n&&r<=n&&a<=n)return[t,r,a];let i=t*r*a,o=Math.ceil(Math.sqrt(i));if(o>n){if(o=Math.ceil(Math.cbrt(i)),o>n)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[o,o,o]}else return[o,o,1]}}}),Op,Mp,Rp,Bp,_m,T_=V(()=>{ot(),ne(),bt(),Ec(),B0(),S_(),k_(),Op=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let a=0;a<e.length;++a){let n=e[a].dataType;switch(t[a]){case"none":{r.push("");break}case"type":{r.push(`${n}`);break}case"rank":{let i=e[a].dims.length;r.push(`${n};${i}`);break}case"dims":{let i=e[a].dims.join(",");r.push(`${n};${i}`);break}default:throw new Error(`unsupported input dependency: ${t[a]}`)}}return r.join("|")},Mp=(e,t,r)=>{var n,i;let a=e.name;return(n=e.shaderCache)!=null&&n.hint&&(a+="["+e.shaderCache.hint+"]"),a+=":"+r+`:${Op(t,((i=e.shaderCache)==null?void 0:i.inputDependencies)??new Array(t.length).fill("dims"))}`,a},Rp=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Bp=class{constructor(e){this.subgroupsSupported=e.features.has("subgroups"),this.subgroupsF16Supported=e.features.has("subgroups");let t=e.limits;!this.subgroupsSupported||!t.minSubgroupSize||!t.maxSubgroupSize?this.subgroupSizeRange=void 0:this.subgroupSizeRange=[t.minSubgroupSize,t.maxSubgroupSize]}},_m=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],a={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},n=i=>t.features.has(i)&&r.push(i)&&!0;n("chromium-experimental-timestamp-query-inside-passes")||n("timestamp-query"),n("shader-f16"),n("subgroups")&&n("subgroups-f16"),this.device=await t.requestDevice(a),this.deviceInfo=new Bp(this.device),this.adapterInfo=new Rp(t.info||await t.requestAdapterInfo()),this.gpuDataManager=zc(this),this.programManager=new ym(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Bn(e.logLevel,!!e.debug),this.device.onuncapturederror=i=>{i.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${i.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;ct(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{var a;let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let n=0;n<t.length/2;n++){let i=r[n],o=i.kernelId,u=this.kernels.get(o),d=u.kernelType,p=u.kernelName,f=i.programName,m=i.inputTensorViews,g=i.outputTensorViews,_=t[n*2],w=t[n*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=_);let b=Number(_-this.queryTimeBase),x=Number(w-this.queryTimeBase);if(!Number.isSafeInteger(b)||!Number.isSafeInteger(x))throw new RangeError("incorrect timestamp range");if((a=this.env.webgpu.profiling)!=null&&a.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:m.map($=>({dims:$.dims,dataType:Kt($.dataType)})),outputsMetadata:g.map($=>({dims:$.dims,dataType:Kt($.dataType)})),kernelId:o,kernelType:d,kernelName:p,programName:f,startTime:b,endTime:x});else{let $="";m.forEach((T,k)=>{$+=`input[${k}]: [${T.dims}] | ${Kt(T.dataType)}, `});let v="";g.forEach((T,k)=>{v+=`output[${k}]: [${T.dims}] | ${Kt(T.dataType)}, `}),console.log(`[profiling] kernel "${o}|${d}|${p}|${f}" ${$}${v}execution time: ${x-b} ns`)}Si("GPU",`${f}::${_}::${w}`)}e.unmap(),this.pendingQueries.delete(e)}),st()}run(e,t,r,a,n,i){ct(e.name);let o=[];for(let v=0;v<t.length;++v){let T=t[v].data;if(T===0)continue;let k=this.gpuDataManager.get(T);if(!k)throw new Error(`no GPU data for input: ${T}`);o.push(k)}let{outputs:u,dispatchGroup:d,programUniforms:p}=e.getRunData(t),f=r.length===0?u.map((v,T)=>T):r;if(f.length!==u.length)throw new Error(`Output size ${f.length} must be equal to ${u.length}.`);let m=[],g=[];for(let v=0;v<u.length;++v){if(!Number.isInteger(f[v])||f[v]<-3||f[v]>=i)throw new Error(`Invalid output index: ${f[v]}`);if(f[v]===-3)continue;let T=f[v]===-1,k=f[v]===-2,C=T||k?n(u[v].dataType,u[v].dims):a(f[v],u[v].dataType,u[v].dims);if(m.push(C),C.data===0)continue;let E=this.gpuDataManager.get(C.data);if(!E)throw new Error(`no GPU data for output: ${C.data}`);if(T&&this.temporaryData.push(E),k){let z=this.kernelPersistentData.get(this.currentKernelId);z||(z=[],this.kernelPersistentData.set(this.currentKernelId,z)),z.push(E)}g.push(E)}if(o.length!==t.length||g.length!==m.length){if(g.length===0)return st(e.name),m;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let _;if(p){let v=0,T=[];p.forEach(z=>{let M=typeof z.data=="number"?[z.data]:z.data;if(M.length===0)return;let U=z.type===10?2:4,F,ee;z.type===10?(ee=M.length>4?16:M.length>2?8:M.length*U,F=M.length>4?16:U*M.length):(ee=M.length<=2?M.length*U:16,F=16),v=Math.ceil(v/ee)*ee,T.push(v);let re=z.type===10?8:4;v+=M.length>4?Math.ceil(M.length/re)*F:M.length*U});let k=16;v=Math.ceil(v/k)*k;let C=new ArrayBuffer(v);p.forEach((z,M)=>{let U=T[M],F=typeof z.data=="number"?[z.data]:z.data;if(z.type===6)new Int32Array(C,U,F.length).set(F);else if(z.type===12)new Uint32Array(C,U,F.length).set(F);else if(z.type===10)new Uint16Array(C,U,F.length).set(F);else if(z.type===1)new Float32Array(C,U,F.length).set(F);else throw new Error(`Unsupported uniform type: ${Kt(z.type)}`)});let E=this.gpuDataManager.create(v,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(E.buffer,0,C,0,v),this.gpuDataManager.release(E.id),_={offset:0,size:v,buffer:E.buffer}}let w=this.programManager.normalizeDispatchGroupSize(d),b=w[1]===1&&w[2]===1,x=Mp(e,t,b),$=this.programManager.getArtifact(x);if($||($=this.programManager.build(e,w),this.programManager.setArtifact(x,$),ge("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),p&&$.uniformVariablesInfo){if(p.length!==$.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${$.uniformVariablesInfo.length}, got ${p.length} in program "${$.programInfo.name}".`);for(let v=0;v<p.length;v++){let T=p[v],k=T.type,C=typeof T.data=="number"?1:T.data.length,[E,z]=$.uniformVariablesInfo[v];if(k!==E||C!==z)throw new Error(`Uniform variable ${v} mismatch: expect type ${E} with size ${z}, got type ${k} with size ${C} in program "${$.programInfo.name}".`)}}if(ge("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${w[0]}x${w[1]}x${w[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let v={kernelId:this.currentKernelId,programName:$.programInfo.name,inputTensorViews:t,outputTensorViews:m};this.pendingKernels.push(v),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(v)}return this.programManager.run($,o,g,w,_),st(e.name),m}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,a){let n=gm.get(e);if(!n)throw new Error(`kernel not implemented: ${e}`);let i={kernelType:e,kernelName:a,kernelEntry:n[0],attributes:[n[1],r]};this.kernels.set(t,i)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let a=this.kernels.get(e);if(!a)throw new Error(`kernel not created: ${e}`);let n=a.kernelType,i=a.kernelName,o=a.kernelEntry,u=a.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${n}] ${i}" is not allowed to be called recursively`);this.currentKernelId=e,u[0]&&(u[1]=u[0](u[1]),u[0]=void 0),ge("info",()=>`[WebGPU] Start to run kernel "[${n}] ${i}"...`);let d=this.env.debug;this.temporaryData=[];try{return d&&this.device.pushErrorScope("validation"),o(t,u[1]),0}catch(p){return r.push(Promise.resolve(`[WebGPU] Kernel "[${n}] ${i}" failed. ${p}`)),1}finally{d&&r.push(this.device.popErrorScope().then(p=>p?`GPU validation error for kernel "[${n}] ${i}": ${p.message}`:null));for(let p of this.temporaryData)this.gpuDataManager.release(p.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,a){let n=this.sessionExternalDataMapping.get(e);n||(n=new Map,this.sessionExternalDataMapping.set(e,n));let i=n.get(t),o=this.gpuDataManager.registerExternalBuffer(r,a,i);return n.set(t,[o,r]),o}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let a=await an(this,e,t);return Nn(a.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){var e;this.queryType="none",(((e=this.env.webgpu.profiling)==null?void 0:e.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ge("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ge("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ge("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let a=0;a<r;a++){let n=this.getComputePassEncoder(),i=e[a];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(i.computePipeline),n.setBindGroup(0,i.bindGroup),n.dispatchWorkgroups(...i.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[a]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),Np,Ha,Dp,ja,Ka,Qa,Up,wm,C_=V(()=>{bt(),Np=1,Ha=()=>Np++,Dp=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),ja=(e,t)=>{let r=Dp.get(e);if(!r)throw new Error("Unsupported data type.");return t.length>0?Math.ceil(t.reduce((a,n)=>a*n)*r/8):0},Ka=class{constructor(e){this.sessionId=e.sessionId,this.mlContext=e.context,this.mlTensor=e.tensor,this.dataType=e.dataType,this.tensorShape=e.shape}get tensor(){return this.mlTensor}get type(){return this.dataType}get shape(){return this.tensorShape}get byteLength(){return ja(this.dataType,this.tensorShape)}destroy(){ge("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((a,n)=>a===r[n])}},Qa=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,a){let n=this.tensorManager.getMLContext(e);if(this.wrapper){if(this.wrapper.canReuseTensor(n,t,r))return this.wrapper.tensor;if(a){if(this.wrapper.byteLength!==ja(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let i=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,i,!0,!0),a&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){if(this.wrapper)if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(e);return}else ge("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor();this.activeUpload?this.activeUpload.set(e):this.activeUpload=new Uint8Array(e)}async download(e){if(this.activeUpload)if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(this.activeUpload):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(this.activeUpload);return}else return this.activeUpload.buffer;if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Up=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=Ha();return this.tensorTrackersById.set(e,new Qa(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,a,n){ge("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${a}, copyOld: ${n}}`);let i=this.tensorTrackersById.get(t);if(!i)throw new Error("Tensor not found.");return i.ensureTensor(e,r,a,n)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){ge("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,a){let n=this.getMLContext(e),i=Ha(),o=new Ka({sessionId:e,context:n,tensor:t,dataType:r,shape:a});return this.tensorTrackersById.set(i,new Qa(this,o)),this.externalTensors.add(o),i}async getCachedTensor(e,t,r,a,n,i){let o=this.getMLContext(e);for(let[d,p]of this.freeTensors.entries())if(p.canReuseTensor(o,t,r)){ge("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, shape: ${r}}`);let f=this.freeTensors.splice(d,1)[0];return f.sessionId=e,f}ge("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, shape: ${r}}`);let u=await o.createTensor({dataType:t,shape:r,dimensions:r,usage:a,writable:n,readable:i});return new Ka({sessionId:e,context:o,tensor:u,dataType:t,shape:r})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},wm=(...e)=>new Up(...e)}),mi,Pp,bm,I_=V(()=>{ne(),ir(),Ec(),C_(),bt(),mi=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Pp=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),a=Object.keys(t).sort();return r.length===a.length&&r.every((n,i)=>n===a[i]&&e[n]===t[n])},bm=class{constructor(e){this.tensorManager=wm(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.temporaryGraphInputs=[],this.temporarySessionTensorIds=new Map,Bn(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ge("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ge("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)ge("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(a=>a.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:a}),a}}else if(e===void 0){let r=this.mlContextCache.findIndex(a=>a.options===void 0&&a.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:a}),a}}let t=this.mlContextCache.findIndex(r=>Pp(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let a=this.mlContextCache.findIndex(n=>n.mlContext===t);a!==-1&&this.mlContextCache.splice(a,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ge("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,a,n){let i=mi.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,i,a,n)}async createTemporaryTensor(e,t,r){ge("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let a=mi.get(t);if(!a)throw new Error(`Unsupported ONNX data type: ${t}`);let n=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,n,a,r,!1);let i=this.temporarySessionTensorIds.get(e);return i?i.push(n):this.temporarySessionTensorIds.set(e,[n]),n}uploadTensor(e,t){if(!Me().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ge("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Nn(r,t)}}registerMLTensor(e,t,r,a){let n=mi.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);let i=this.tensorManager.registerTensor(e,t,n,a);return ge("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${n}, dimensions: ${a}} -> {tensorId: ${i}}`),i}registerMLConstant(e,t,r,a,n,i){if(!i)throw new Error("External mounted files are not available.");let o=e;e.startsWith("./")&&(o=e.substring(2));let u=i.get(o);if(!u)throw new Error(`File with name ${o} not found in preloaded files.`);if(t+r>u.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let d=u.slice(t,t+r).buffer,p;switch(n.dataType){case"float32":p=new Float32Array(d);break;case"float16":p=new Uint16Array(d);break;case"int32":p=new Int32Array(d);break;case"uint32":p=new Uint32Array(d);break;case"int64":p=new BigInt64Array(d);break;case"uint64":p=new BigUint64Array(d);break;case"int8":p=new Int8Array(d);break;case"int4":case"uint4":case"uint8":p=new Uint8Array(d);break;default:throw new Error(`Unsupported data type: ${n.dataType} in creating WebNN Constant from external data.`)}return ge("verbose",()=>`[WebNN] registerMLConstant {dataType: ${n.dataType}, shape: ${n.shape}}}`),a.constant(n,p)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}flush(){}}}),$m={};jr($m,{init:()=>vm});var gi,Wp,vm,E_=V(()=>{ne(),T_(),bt(),pe(),I_(),gi=class xm{constructor(t,r,a,n){this.module=t,this.dataType=r,this.data=a,this.dims=n}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(O.size(t)!==O.size(this.dims))throw new Error("Invalid new shape");return new xm(this.module,this.dataType,this.data,t)}},Wp=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceInfo=t.deviceInfo;let a=e.PTR_SIZE,n=r/e.PTR_SIZE,i=a===4?"i32":"i64";this.opKernelContext=Number(e.getValue(a*n++,i));let o=Number(e.getValue(a*n++,i));this.outputCount=Number(e.getValue(a*n++,i)),this.customDataOffset=Number(e.getValue(a*n++,"*")),this.customDataSize=Number(e.getValue(a*n++,i));let u=[];for(let d=0;d<o;d++){let p=Number(e.getValue(a*n++,i)),f=Number(e.getValue(a*n++,"*")),m=Number(e.getValue(a*n++,i)),g=[];for(let _=0;_<m;_++)g.push(Number(e.getValue(a*n++,i)));u.push(new gi(e,p,f,g))}this.inputs=u}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){var o;let r=((o=t==null?void 0:t.inputs)==null?void 0:o.map(u=>typeof u=="number"?this.inputs[u]:u))??this.inputs,a=(t==null?void 0:t.outputs)??[],n=(u,d,p)=>new gi(this.module,d,this.output(u,p),p),i=(u,d)=>{let p=Qt(u,d);if(!p)throw new Error(`Unsupported data type: ${u}`);let f=p>0?this.backend.gpuDataManager.create(p).id:0;return new gi(this.module,u,f,d)};return this.backend.run(e,r,a,n,i,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let a=this.module.PTR_SIZE,n=a===4?"i32":"i64",i=this.module.stackAlloc((1+t.length)*a);this.module.setValue(i,t.length,n);for(let o=0;o<t.length;o++)this.module.setValue(i+a*(o+1),t[o],n);return this.module._JsepOutput(this.opKernelContext,e,i)}catch(a){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${a}`)}finally{this.module.stackRestore(r)}}},vm=async(e,t,r,a)=>{let n=t.jsepInit;if(!n)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let i=new _m;await i.initialize(r,a),n("webgpu",[i,o=>i.alloc(Number(o)),o=>i.free(o),(o,u,d,p=!1)=>{if(p)ge("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(d)}`),i.memcpy(Number(o),Number(u));else{ge("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(d)}`);let f=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));i.upload(Number(u),f)}},async(o,u,d)=>{ge("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${d}`),await i.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+d)>>>0))},(o,u,d)=>i.createKernel(o,Number(u),d,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>i.releaseKernel(o),(o,u,d,p)=>{ge("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${u}`);let f=new Wp(t,i,Number(u));return i.computeKernel(Number(o),f,p)},()=>i.captureBegin(),()=>i.captureEnd(),()=>i.replay()])}else{let i=new bm(r);n("webnn",[i,()=>i.reserveTensorId(),o=>i.releaseTensorId(o),async(o,u,d,p,f)=>i.ensureTensor(o,u,d,p,f),(o,u)=>{i.uploadTensor(o,u)},async(o,u)=>i.downloadTensor(o,u)])}}}),Lp,jn,Kn,It,qp,zi,Qn,Zn,Za,Xn,Yn,Jn,Sm=V(()=>{M0(),R0(),ne(),ir(),zn(),Ic(),Lp=(e,t)=>{Me()._OrtInit(e,t)!==0&&we("Can't initialize onnxruntime.")},jn=async e=>{Lp(e.wasm.numThreads,Ti(e.logLevel))},Kn=async(e,t)=>{{let r=(E_(),xi($m)).init;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");let a=e.webgpu.adapter;if(a){if(typeof a.limits!="object"||typeof a.features!="object"||typeof a.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let n=e.webgpu.powerPreference;if(n!==void 0&&n!=="low-power"&&n!=="high-performance")throw new Error(`Invalid powerPreference setting: "${n}"`);let i=e.webgpu.forceFallbackAdapter;if(i!==void 0&&typeof i!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${i}"`);if(a=await navigator.gpu.requestAdapter({powerPreference:n,forceFallbackAdapter:i}),!a)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}await r("webgpu",Me(),e,a)}if(t==="webnn"){if(typeof navigator>"u"||!navigator.ml)throw new Error("WebNN is not supported in current environment");await r("webnn",Me(),e)}}},It=new Map,qp=e=>{let t=Me(),r=t.stackSave();try{let a=t.PTR_SIZE,n=t.stackAlloc(2*a);t._OrtGetInputOutputCount(e,n,n+a)!==0&&we("Can't get session input/output count.");let i=a===4?"i32":"i64";return[Number(t.getValue(n,i)),Number(t.getValue(n+a,i))]}finally{t.stackRestore(r)}},zi=e=>{let t=Me(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Qn=async(e,t)=>{var m,g,_;let r,a,n=Me();Array.isArray(e)?[r,a]=e:e.buffer===n.HEAPU8.buffer?[r,a]=[e.byteOffset,e.byteLength]:[r,a]=zi(e);let i=0,o=0,u=0,d=[],p=[],f=[];try{if([o,d]=Cc(t),(t==null?void 0:t.externalData)&&n.mountExternalData){let C=[];for(let E of t.externalData){let z=typeof E=="string"?E:E.path;C.push(Rn(typeof E=="string"?E:E.data).then(M=>{n.mountExternalData(z,M)}))}await Promise.all(C)}for(let C of(t==null?void 0:t.executionProviders)??[])if((typeof C=="string"?C:C.name)==="webnn"){if(n.shouldTransferToMLTensor=!1,typeof C!="string"){let E=C,z=E==null?void 0:E.context,M=E==null?void 0:E.gpuDevice,U=E==null?void 0:E.deviceType,F=E==null?void 0:E.powerPreference;z?n.currentContext=z:M?n.currentContext=await n.jsepCreateMLContext(M):n.currentContext=await n.jsepCreateMLContext({deviceType:U,powerPreference:F})}else n.currentContext=await n.jsepCreateMLContext();break}i=await n._OrtCreateSession(r,a,o),i===0&&we("Can't create a session."),(m=n.jsepOnCreateSession)==null||m.call(n),n.currentContext&&(n.jsepRegisterMLContext(i,n.currentContext),n.currentContext=void 0,n.shouldTransferToMLTensor=!0);let[w,b]=qp(i),x=!!(t!=null&&t.enableGraphCapture),$=[],v=[],T=[];for(let C=0;C<w;C++){let E=n._OrtGetInputName(i,C);E===0&&we("Can't get an input name."),p.push(E),$.push(n.UTF8ToString(E))}for(let C=0;C<b;C++){let E=n._OrtGetOutputName(i,C);E===0&&we("Can't get an output name."),f.push(E);let z=n.UTF8ToString(E);v.push(z);{if(x&&(t==null?void 0:t.preferredOutputLocation)===void 0){T.push("gpu-buffer");continue}let M=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((g=t==null?void 0:t.preferredOutputLocation)==null?void 0:g[z])??"cpu";if(M!=="cpu"&&M!=="cpu-pinned"&&M!=="gpu-buffer"&&M!=="ml-tensor")throw new Error(`Not supported preferred output location: ${M}.`);if(x&&M!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${M}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);T.push(M)}}let k=null;return T.some(C=>C==="gpu-buffer"||C==="ml-tensor")&&(u=n._OrtCreateBinding(i),u===0&&we("Can't create IO binding."),k={handle:u,outputPreferredLocations:T,outputPreferredLocationsEncoded:T.map(C=>rn(C))}),It.set(i,[i,p,f,k,x,!1]),[i,$,v]}catch(w){throw p.forEach(b=>n._OrtFree(b)),f.forEach(b=>n._OrtFree(b)),u!==0&&n._OrtReleaseBinding(u)!==0&&we("Can't release IO binding."),i!==0&&n._OrtReleaseSession(i)!==0&&we("Can't release session."),w}finally{n._free(r),o!==0&&n._OrtReleaseSessionOptions(o)!==0&&we("Can't release session options."),d.forEach(w=>n._free(w)),(_=n.unmountExternalData)==null||_.call(n)}},Zn=e=>{var d;let t=Me(),r=It.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[a,n,i,o,u]=r;o&&(u&&t._OrtClearBoundOutputs(o.handle)!==0&&we("Can't clear bound outputs."),t._OrtReleaseBinding(o.handle)!==0&&we("Can't release IO binding.")),(d=t.jsepOnReleaseSession)==null||d.call(t,e),n.forEach(p=>t._OrtFree(p)),i.forEach(p=>t._OrtFree(p)),t._OrtReleaseSession(a)!==0&&we("Can't release session."),It.delete(e)},Za=async(e,t,r,a,n,i=!1)=>{if(!e){t.push(0);return}let o=Me(),u=o.PTR_SIZE,d=e[0],p=e[1],f=e[3],m=f,g,_;if(d==="string"&&(f==="gpu-buffer"||f==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(i&&f!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${n} when enableGraphCapture is true.`);if(f==="gpu-buffer"){let x=e[2].gpuBuffer;_=Qt(dr(d),p);let $=o.jsepRegisterBuffer;if(!$)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');g=$(a,n,x,_)}else if(f==="ml-tensor"){let x=e[2].mlTensor;_=Qt(dr(d),p);let $=o.jsepRegisterMLTensor;if(!$)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');g=$(a,x,dr(d),p)}else{let x=e[2];if(Array.isArray(x)){_=u*x.length,g=o._malloc(_),r.push(g);for(let $=0;$<x.length;$++){if(typeof x[$]!="string")throw new TypeError(`tensor data at index ${$} is not a string`);o.setValue(g+$*u,De(x[$],r),"*")}}else{let $=o.jsepIsGraphInput;if(d!=="string"&&$){let v=o._OrtGetInputName(a,n),T=o.UTF8ToString(v);if($(a,T)){let k=dr(d);_=Qt(k,p),m="ml-tensor";let C=o.jsepCreateTemporaryTensor,E=o.jsepUploadTensor;if(!C||!E)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let z=await C(a,k,p);E(z,new Uint8Array(x.buffer,x.byteOffset,x.byteLength)),g=z}else _=x.byteLength,g=o._malloc(_),r.push(g),o.HEAPU8.set(new Uint8Array(x.buffer,x.byteOffset,_),g)}else _=x.byteLength,g=o._malloc(_),r.push(g),o.HEAPU8.set(new Uint8Array(x.buffer,x.byteOffset,_),g)}}let w=o.stackSave(),b=o.stackAlloc(4*p.length);try{p.forEach(($,v)=>o.setValue(b+v*u,$,u===4?"i32":"i64"));let x=o._OrtCreateTensor(dr(d),g,_,b,p.length,rn(m));x===0&&we(`Can't create tensor for input/output. session=${a}, index=${n}.`),t.push(x)}finally{o.stackRestore(w)}},Xn=async(e,t,r,a,n,i)=>{var ee,re,J;let o=Me(),u=o.PTR_SIZE,d=It.get(e);if(!d)throw new Error(`cannot run inference. invalid session id: ${e}`);let p=d[0],f=d[1],m=d[2],g=d[3],_=d[4],w=d[5],b=t.length,x=a.length,$=0,v=[],T=[],k=[],C=[],E=o.stackSave(),z=o.stackAlloc(b*u),M=o.stackAlloc(b*u),U=o.stackAlloc(x*u),F=o.stackAlloc(x*u);try{[$,v]=Tc(i);for(let G=0;G<b;G++)await Za(r[G],T,C,e,t[G],_);for(let G=0;G<x;G++)await Za(n[G],k,C,e,b+a[G],_);for(let G=0;G<b;G++)o.setValue(z+G*u,T[G],"*"),o.setValue(M+G*u,f[t[G]],"*");for(let G=0;G<x;G++)o.setValue(U+G*u,k[G],"*"),o.setValue(F+G*u,m[a[G]],"*");if(g&&!w){let{handle:G,outputPreferredLocations:se,outputPreferredLocationsEncoded:he}=g;if(f.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${f.length}).`);for(let j=0;j<b;j++){let me=t[j];await o._OrtBindInput(G,f[me],T[j])!==0&&we(`Can't bind input[${j}] for session=${e}.`)}for(let j=0;j<x;j++){let me=a[j];(ee=n[j])!=null&&ee[3]?o._OrtBindOutput(G,m[me],k[j],0)!==0&&we(`Can't bind pre-allocated output[${j}] for session=${e}.`):o._OrtBindOutput(G,m[me],0,he[me])!==0&&we(`Can't bind output[${j}] to ${se[j]} for session=${e}.`)}It.set(e,[p,f,m,g,_,!0])}(re=o.jsepOnRunStart)==null||re.call(o,p);let ie;g?ie=await o._OrtRunWithBinding(p,g.handle,x,U,$):ie=await o._OrtRun(p,M,z,b,F,x,U,$),ie!==0&&we("failed to call OrtRun().");let Y=[];for(let G=0;G<x;G++){let se=Number(o.getValue(U+G*u,"*"));if(se===k[G]){Y.push(n[G]);continue}let he=o.stackSave(),j=o.stackAlloc(4*u),me=!1,B,q=0;try{o._OrtGetTensorData(se,j,j+u,j+2*u,j+3*u)!==0&&we(`Can't access output tensor data on index ${G}.`);let fe=u===4?"i32":"i64",Se=Number(o.getValue(j,fe));q=o.getValue(j+u,"*");let D=o.getValue(j+u*2,"*"),ye=Number(o.getValue(j+u*3,fe)),Qe=[];for(let Ae=0;Ae<ye;Ae++)Qe.push(Number(o.getValue(D+Ae*u,fe)));o._OrtFree(D)!==0&&we("Can't free memory for tensor dims.");let qe=Qe.reduce((Ae,$e)=>Ae*$e,1);B=Kt(Se);let Ut=g==null?void 0:g.outputPreferredLocations[a[G]];if(B==="string"){if(Ut==="gpu-buffer"||Ut==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ae=[];for(let $e=0;$e<qe;$e++){let $t=o.getValue(q+$e*u,"*"),br=o.getValue(q+($e+1)*u,"*"),Pt=$e===qe-1?void 0:br-$t;Ae.push(o.UTF8ToString($t,Pt))}Y.push([B,Qe,Ae,"cpu"])}else if(Ut==="gpu-buffer"&&qe>0){let Ae=o.jsepGetBuffer;if(!Ae)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let $e=Ae(q),$t=Qt(Se,qe);if($t===void 0||!On(B))throw new Error(`Unsupported data type: ${B}`);me=!0,Y.push([B,Qe,{gpuBuffer:$e,download:o.jsepCreateDownloader($e,$t,B),dispose:()=>{o._OrtReleaseTensor(se)!==0&&we("Can't release tensor.")}},"gpu-buffer"])}else if(Ut==="ml-tensor"&&qe>0){let Ae=o.jsepEnsureTensor;if(!Ae)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Qt(Se,qe)===void 0||!Mn(B))throw new Error(`Unsupported data type: ${B}`);let $e=await Ae(e,q,Se,Qe,!1);me=!0,Y.push([B,Qe,{mlTensor:$e,download:o.jsepCreateMLTensorDownloader(q,B),dispose:()=>{o.jsepReleaseTensorId(q),o._OrtReleaseTensor(se)}},"ml-tensor"])}else{let Ae=An(B),$e=new Ae(qe);new Uint8Array($e.buffer,$e.byteOffset,$e.byteLength).set(o.HEAPU8.subarray(q,q+$e.byteLength)),Y.push([B,Qe,$e,"cpu"])}}finally{o.stackRestore(he),B==="string"&&q&&o._free(q),me||o._OrtReleaseTensor(se),(J=o.jsepOnRunEnd)==null||J.call(o,p)}}return g&&!_&&(o._OrtClearBoundOutputs(g.handle)!==0&&we("Can't clear bound outputs."),It.set(e,[p,f,m,g,_,!1])),Y}finally{o.stackRestore(E),T.forEach(ie=>o._OrtReleaseTensor(ie)),k.forEach(ie=>o._OrtReleaseTensor(ie)),C.forEach(ie=>o._free(ie)),$!==0&&o._OrtReleaseRunOptions($),v.forEach(ie=>o._free(ie))}},Yn=e=>{let t=Me(),r=It.get(e);if(!r)throw new Error("invalid session id");let a=r[0],n=t._OrtEndProfiling(a);n===0&&we("Can't get an profile file name."),t._OrtFree(n)},Jn=e=>{let t=[];for(let r of e){let a=r[2];!Array.isArray(a)&&"buffer"in a&&t.push(a.buffer)}return t}}),Et,Ve,ur,Rr,Br,yi,Xa,_i,Vt,Gt,Vp,km,Tm,Cm,Im,Em,zm,Am,Om=V(()=>{ot(),Sm(),ir(),In(),Et=()=>!!be.wasm.proxy&&typeof document<"u",ur=!1,Rr=!1,Br=!1,_i=new Map,Vt=(e,t)=>{let r=_i.get(e);r?r.push(t):_i.set(e,[t])},Gt=()=>{if(ur||!Rr||Br||!Ve)throw new Error("worker not ready")},Vp=e=>{switch(e.data.type){case"init-wasm":ur=!1,e.data.err?(Br=!0,Xa[1](e.data.err)):(Rr=!0,Xa[0]()),yi&&(URL.revokeObjectURL(yi),yi=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=_i.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},km=async()=>{if(!Rr){if(ur)throw new Error("multiple calls to 'initWasm()' detected.");if(Br)throw new Error("previous call to 'initWasm()' failed.");if(ur=!0,Et())return new Promise((e,t)=>{Ve==null||Ve.terminate(),Sc().then(([r,a])=>{var n;try{Ve=a,Ve.onerror=o=>t(o),Ve.onmessage=Vp,Xa=[e,t];let i={type:"init-wasm",in:be};!i.in.wasm.wasmPaths&&(r||(n=import.meta.url)!=null&&n.startsWith("file:"))&&(i.in.wasm.wasmPaths={wasm:new URL(""+new URL("ort-wasm-simd-threaded.jsep-D5Jk56-t.wasm",import.meta.url).href,import.meta.url).href}),Ve.postMessage(i),yi=r}catch(i){t(i)}},t)});try{await En(be.wasm),await jn(be),Rr=!0}catch(e){throw Br=!0,e}finally{ur=!1}}},Tm=async e=>{if(Et())return Gt(),new Promise((t,r)=>{Vt("init-ep",[t,r]);let a={type:"init-ep",in:{epName:e,env:be}};Ve.postMessage(a)});await Kn(be,e)},Cm=async e=>Et()?(Gt(),new Promise((t,r)=>{Vt("copy-from",[t,r]);let a={type:"copy-from",in:{buffer:e}};Ve.postMessage(a,[e.buffer])})):zi(e),Im=async(e,t)=>{if(Et()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Gt(),new Promise((r,a)=>{Vt("create",[r,a]);let n={type:"create",in:{model:e,options:{...t}}},i=[];e instanceof Uint8Array&&i.push(e.buffer),Ve.postMessage(n,i)})}else return Qn(e,t)},Em=async e=>{if(Et())return Gt(),new Promise((t,r)=>{Vt("release",[t,r]);let a={type:"release",in:e};Ve.postMessage(a)});Zn(e)},zm=async(e,t,r,a,n,i)=>{if(Et()){if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(n.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return Gt(),new Promise((o,u)=>{Vt("run",[o,u]);let d=r,p={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:a,options:i}};Ve.postMessage(p,Jn(d))})}else return Xn(e,t,r,a,n,i)},Am=async e=>{if(Et())return Gt(),new Promise((t,r)=>{Vt("end-profiling",[t,r]);let a={type:"end-profiling",in:e};Ve.postMessage(a)});Yn(e)}}),Ya,Gp,Mm,z_=V(()=>{ot(),Om(),ne(),Cn(),Ic(),Ya=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Gp=e=>{switch(e[3]){case"cpu":return new Le(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!On(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:a,dispose:n}=e[2];return Le.fromGpuBuffer(r,{dataType:t,dims:e[1],download:a,dispose:n})}case"ml-tensor":{let t=e[0];if(!Mn(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:a,dispose:n}=e[2];return Le.fromMLTensor(r,{dataType:t,dims:e[1],download:a,dispose:n})}default:throw new Error(`invalid data location: ${e[3]}`)}},Mm=class{async fetchModelAndCopyToWasmMemory(e){return Cm(await Rn(e))}async loadModel(e,t){ct();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames]=await Im(r,t),st()}async dispose(){return Em(this.sessionId)}async run(e,t,r){ct();let a=[],n=[];Object.entries(e).forEach(m=>{let g=m[0],_=m[1],w=this.inputNames.indexOf(g);if(w===-1)throw new Error(`invalid input '${g}'`);a.push(_),n.push(w)});let i=[],o=[];Object.entries(t).forEach(m=>{let g=m[0],_=m[1],w=this.outputNames.indexOf(g);if(w===-1)throw new Error(`invalid output '${g}'`);i.push(_),o.push(w)});let u=a.map((m,g)=>Ya(m,()=>`input "${this.inputNames[n[g]]}"`)),d=i.map((m,g)=>m?Ya(m,()=>`output "${this.outputNames[o[g]]}"`):null),p=await zm(this.sessionId,n,u,o,d,r),f={};for(let m=0;m<p.length;m++)f[this.outputNames[o[m]]]=i[m]??Gp(p[m]);return st(),f}startProfiling(){}endProfiling(){Am(this.sessionId)}}}),Rm={};jr(Rm,{OnnxruntimeWebAssemblyBackend:()=>gn,initializeFlags:()=>mn,wasmBackend:()=>Bm});var mn,gn,Bm,A_=V(()=>{ot(),Om(),z_(),mn=()=>{if((typeof be.wasm.initTimeout!="number"||be.wasm.initTimeout<0)&&(be.wasm.initTimeout=0),be.wasm.simd===!1&&console.warn('Deprecated property "env.wasm.simd" is set to false. non-SIMD build is no longer provided, and this setting will be ignored.'),typeof be.wasm.proxy!="boolean"&&(be.wasm.proxy=!1),typeof be.wasm.trace!="boolean"&&(be.wasm.trace=!1),typeof be.wasm.numThreads!="number"||!Number.isInteger(be.wasm.numThreads)||be.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)be.wasm.numThreads=1;else{let e=typeof navigator>"u"?m0("node:os").cpus().length:navigator.hardwareConcurrency;be.wasm.numThreads=Math.min(4,Math.ceil((e||1)/2))}},gn=class{async init(e){mn(),await km(),await Tm(e)}async createInferenceSessionHandler(e,t){let r=new Mm;return await r.loadModel(e,t),Promise.resolve(r)}},Bm=new gn});ot();ot();ot();var O_="1.21.0";{let e=(A_(),xi(Rm)).wasmBackend;pr("webgpu",e,5),pr("webnn",e,5),pr("cpu",e,10),pr("wasm",e,10)}Object.defineProperty(be.versions,"web",{value:O_,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function M_(e,t){if(!Number.isInteger(e)||!Number.isInteger(t)||e<=0||t<=0)throw new Error("图片尺寸无效");if(e>1e4||t>1e4||e*t>16e6)throw new Error("图片尺寸过大");return{width:e,height:t}}const Ja=e=>Math.max(0,Math.min(255,e)),R_=(e,t)=>77*e[t]+150*e[t+1]+29*e[t+2]>>8,Fp=(e,t,r)=>e>t?t>r?t:e>r?r:e:e>r?e:t>r?r:t;function B_(e,t,r,{enabled:a=!0}={}){if(!Number.isInteger(t)||!Number.isInteger(r)||t<=0||r<=0||(e==null?void 0:e.length)!==t*r*4)throw new Error("图片像素长度与尺寸不一致");const n=new Uint8ClampedArray(e);if(!a||t<7||r<7)return n;const i=new Uint8Array(t*r);for(let d=0;d<i.length;d+=1)i[d]=R_(e,d*4);const o=new Array(8),u=[[1,0],[0,1],[1,1],[1,-1]];for(let d=3;d<r-3;d+=1)for(let p=3;p<t-3;p+=1){let f=0,m=255,g=0,_=255,w=0;for(let G=-1;G<=1;G+=1)for(let se=-1;se<=1;se+=1){const he=i[(d+G)*t+p+se];he<m&&(m=he),he>g&&(g=he),(se||G)&&(o[f++]=he,he<_&&(_=he),he>w&&(w=he))}o.sort((G,se)=>G-se);const b=o[4],x=d*t+p,$=i[x]-b,v=Math.abs($);if(v<14||w-_>48)continue;let T=1/0,k=0,C=0;for(const[G,se]of u){const he=Fp(i[(d-se)*t+p-G],i[(d-2*se)*t+p-2*G],i[(d-3*se)*t+p-3*G]),j=Fp(i[(d+se)*t+p+G],i[(d+2*se)*t+p+2*G],i[(d+3*se)*t+p+3*G]),me=Math.abs(he-j),B=(he+j)/2,q=i[x]-B,fe=15+.35*me;me<=16&&Math.abs(q)>=15&&$*q>0&&Math.min(v,Math.abs(q))>fe&&(C+=1),me<T&&(T=me,k=B)}const E=i[x]-k,z=Math.abs(E);if(C<2||T>16||z<15||$*E<=0)continue;const M=15+.35*T,U=Math.min(v,z);if(U<=M||g-m>60&&U<M+20)continue;const F=Math.min(1,(U-M)/28)*(1-T/28),ee=Math.min(.68,.18+.58*F),re=.55*b+.45*k,ie=(i[x]+Math.max(-32,Math.min(32,re-i[x]))-i[x])*ee,Y=x*4;n[Y]=Ja(Math.round(e[Y]+ie)),n[Y+1]=Ja(Math.round(e[Y+1]+ie)),n[Y+2]=Ja(Math.round(e[Y+2]+ie)),n[Y+3]=e[Y+3]}return n}function N_(e){const t="restoreformer-pp-int8-v1.onnx";return e==="origin"||e==="hybrid"?`https://models.i41.cn/${t}`:`./models/${t}`}const D_=Object.freeze({url:N_("hybrid"),bytes:74375477,sha256:"4b3983dba15b8dd26db1bc94be57558ca4d783424ca6f3715676ab53450bcb6c",encodedTransfer:!0});async function yn(e=D_){var t;try{return await((t=globalThis.caches)==null?void 0:t.open(`i41-restore-model-${e.sha256}`))}catch{return}}async function Hp(e,t,r,{onProgress:a,onPhase:n,onReadEnd:i,signal:o}={}){var b,x;o==null||o.throwIfAborted();const u=t.label??"模型";if(e.status!==200)throw await((b=e.body)==null?void 0:b.cancel().catch(()=>{})),new Error(`请求返回 HTTP ${e.status}`);const d=e.headers.get("Content-Length"),p=e.headers.get("Content-Encoding");if(!t.encodedTransfer&&d!==null&&(!p||p==="identity")&&Number(d)!==t.bytes)throw await((x=e.body)==null?void 0:x.cancel().catch(()=>{})),new Error("文件大小不符");if(!e.body)throw new Error("响应没有内容");const f=new Uint8Array(t.bytes),m=e.body.getReader();let g=0;try{for(;;){o==null||o.throwIfAborted();const{done:$,value:v}=await m.read();if(o==null||o.throwIfAborted(),$)break;if(v.byteLength>f.byteLength-g)throw new Error("文件大小超出预期");f.set(v,g),g+=v.byteLength,a==null||a(g)}}catch($){throw await m.cancel().catch(()=>{}),$}finally{m.releaseLock()}if(i==null||i(),g!==t.bytes)throw new Error("文件大小不符");n==null||n("verify"),o==null||o.throwIfAborted();const _=new Uint8Array(await r.digest("SHA-256",f));if(o==null||o.throwIfAborted(),Array.from(_,$=>$.toString(16).padStart(2,"0")).join("")!==t.sha256)throw new Error(`${u} SHA-256 校验失败`);return f}async function _n(e,t,{cache:r,fetchModel:a=globalThis.fetch,subtle:n=(f=>(f=globalThis.crypto)==null?void 0:f.subtle)(),onProgress:i,onPhase:o,signal:u,idleTimeoutMs:d=45e3,requireCache:p=!1}={}){if(!n)throw new Error("模型校验需要 HTTPS 或本机安全环境");let m;try{m=await(r==null?void 0:r.match(e))}catch{}if(m){o==null||o("cache");try{return{bytes:await Hp(m,t,n,{signal:u}),source:"cache"}}catch($){if(u!=null&&u.aborted)throw u.reason??$;try{await r.delete(e)}catch{}}}const g=new AbortController,_=()=>g.abort(u.reason);u!=null&&u.aborted?_():u==null||u.addEventListener("abort",_,{once:!0});let w;const b=()=>{clearTimeout(w),w=setTimeout(()=>g.abort(new Error("连接长时间没有收到数据")),d)};let x;try{g.signal.throwIfAborted(),o==null||o("connect"),b();const $=await a(e,{credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",cache:m?"reload":"default",signal:g.signal});b(),x=await Hp($,t,n,{onProgress:v=>{b(),i==null||i(v)},onPhase:o,onReadEnd:()=>clearTimeout(w),signal:g.signal}),g.signal.throwIfAborted()}catch($){throw g.signal.aborted?g.signal.reason:$}finally{clearTimeout(w),u==null||u.removeEventListener("abort",_)}u==null||u.throwIfAborted();try{if(!r)throw new Error("Cache Storage 不可用");await r.put(e,new Response(x,{headers:{"Content-Length":String(x.byteLength)}}))}catch($){if(u!=null&&u.aborted)throw u.reason??$;if(p)throw new Error("浏览器无法建立所需的持久缓存，请释放站点存储空间或退出隐私模式后重试",{cause:$})}return u==null||u.throwIfAborted(),{bytes:x,source:"download"}}const Lr=Object.freeze({bytes:23914392,sha256:"0663b902fb3937883a34375926bdfe3e1c86cd4c99cbc04c06a7cdf46c78bdde",encodedTransfer:!0,label:"WASM 运行组件"}),Ft=1e3,U_=85e-5,P_=.012;function W_(e,t=.99){if(!Number.isInteger(e)||e<1||e>Ft)throw new Error("采样步数无效");const r=new Float64Array(Ft),a=Math.sqrt(U_),n=Math.sqrt(P_);for(let f=0;f<Ft;f+=1){const m=a+(n-a)*(f/(Ft-1));r[f]=m*m}const i=new Float64Array(Ft);let o=1;for(let f=0;f<Ft;f+=1)o*=1-r[f],i[f]=o;const u=Math.floor(Ft/e),d=Array.from({length:e},(f,m)=>Math.round(m*u)).reverse(),p=Math.min(Math.floor(e*t),e);return{alphasCumprod:i,timesteps:d.slice(Math.max(e-p,0))}}function L_(e,t,r,a,n){if(e.length!==t.length)throw new Error("DDIM 张量长度不一致");const i=n.alphasCumprod[r],o=a>=0?n.alphasCumprod[a]:1,u=Math.sqrt(i),d=Math.sqrt(1-i),p=Math.sqrt(o),f=Math.sqrt(1-o),m=new Float32Array(t.length);for(let g=0;g<t.length;g+=1){const _=(t[g]-d*e[g])/u;m[g]=p*_+f*e[g]}return m}const K=512,Ie=64;function q_(e,t,r=K){if(![e,t,r].every(o=>Number.isFinite(o)&&o>0))throw new Error("图片尺寸无效");const a=Math.min(r/e,r/t),n=Math.max(1,Math.min(r,Math.round(e*a))),i=Math.max(1,Math.min(r,Math.round(t*a)));return{x:Math.floor((r-n)/2),y:Math.floor((r-i)/2),width:n,height:i}}function V_(e,t){if(![e,t].every(n=>Number.isInteger(n)&&n>0))throw new Error("图片尺寸无效");const r=Math.min(e,t),a=Math.max(e,t);if(r<256)throw new Error("V2 局部生成要求图片短边至少 256 像素");if(a/r>20)throw new Error("V2 局部生成支持的最大长宽比为 20:1")}function G_(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let r=Math.imul(t^t>>>15,1|t);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}function jp(e,t){if(!Number.isInteger(e)||e<0)throw new Error("噪声长度无效");const r=G_(t),a=new Float32Array(e);for(let n=0;n<e;n+=1){let i=0,o=0;for(;i===0;)i=r();for(;o===0;)o=r();a[n]=Math.sqrt(-2*Math.log(i))*Math.cos(2*Math.PI*o)}return a}function Nm(e,t,r,{enabled:a=!0,centerX:n=.5,centerY:i=.46,radiusX:o=.24,radiusY:u=.31}={}){if(!Number.isInteger(t)||!Number.isInteger(r)||t<=0||r<=0||(e==null?void 0:e.length)!==t*r)throw new Error("蒙版长度与尺寸不一致");const d=new Float32Array(e);if(!a)return d;for(let p=0;p<r;p+=1)for(let f=0;f<t;f+=1){const m=(f/Math.max(1,t-1)-n)/o,g=(p/Math.max(1,r-1)-i)/u;m*m+g*g<=1&&(d[p*t+f]=0)}return d}function F_(e,t,r,a=1){if(!e||!t||e.length!==t.length||e.length%4!==0)throw new Error("原图与生成图的像素长度不一致");if((r==null?void 0:r.length)!==e.length/4)throw new Error("蒙版长度与图片像素不一致");if(!Number.isFinite(a)||a<0||a>1)throw new Error("生成融合强度必须在 0 到 1 之间");if(a===0)return new Uint8ClampedArray(e);const n=new Uint8ClampedArray(e.length);for(let i=0;i<r.length;i+=1){const o=Math.max(0,Math.min(1,r[i]))*a,u=i*4;if(o===0){n.set(e.subarray(u,u+4),u);continue}if(o===1){n.set(t.subarray(u,u+4),u);continue}const d=e[u+3]/255,p=t[u+3]/255,f=d*(1-o)+p*o;for(let m=0;m<3;m+=1)n[u+m]=f===0?0:Math.round((e[u+m]*d*(1-o)+t[u+m]*p*o)/f);n[u+3]=Math.round(f*255)}return n}function H_(e,t,r,a,n=1){if(!e||!t||e.length!==t.length||e.length%4!==0)throw new Error("原图与生成图的像素长度不一致");const i=e.length/4;if((r==null?void 0:r.length)!==i||(a==null?void 0:a.length)!==i)throw new Error("ROI 蒙版长度与图片像素不一致");if(!Number.isFinite(n)||n<0||n>1)throw new Error("生成融合强度必须在 0 到 1 之间");const o=new Float32Array(i);for(let u=0;u<i;u+=1)o[u]=r[u]?Math.max(0,Math.min(1,a[u])):0;return F_(e,t,o,n)}function Dm(e){return!e}function j_(e){const{data:t}=e.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,K,K),r=K*K,a=new Float32Array(3*r);for(let n=0;n<r;n+=1)a[n]=t[n*4]/127.5-1,a[r+n]=t[n*4+1]/127.5-1,a[2*r+n]=t[n*4+2]/127.5-1;return a}function Um(e){const{data:t}=e.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,K,K),r=new Float32Array(K*K);for(let a=0;a<r.length;a+=1)r[a]=t[a*4+3]>=128?1:0;return r}function K_(e,t){const r=K*K,a=new Float32Array(e.length);for(let n=0;n<3;n+=1)for(let i=0;i<r;i+=1)a[n*r+i]=e[n*r+i]*(1-t[i]);return a}function Q_(e){if((e==null?void 0:e.length)!==K*K)throw new Error("蒙版尺寸无效");const t=new Float32Array(Ie*Ie),r=K/Ie;for(let n=0;n<Ie;n+=1)for(let i=0;i<Ie;i+=1){let o=0;for(let u=0;u<r&&o===0;u+=1)for(let d=0;d<r;d+=1)if(e[(n*r+u)*K+i*r+d]>=.5){o=1;break}t[n*Ie+i]=o}const a=new Float32Array(t);for(let n=0;n<Ie;n+=1)for(let i=0;i<Ie;i+=1)if(t[n*Ie+i])for(let o=-1;o<=1;o+=1)for(let u=-1;u<=1;u+=1){const d=i+u,p=n+o;d>=0&&d<Ie&&p>=0&&p<Ie&&(a[p*Ie+d]=1)}return a}function Z_(e,t,r,a){if(!e||!t||r<=0||a<=0)throw new Error("ROI 映射参数无效");return{x:t.x+e.x/r*t.width,y:t.y+e.y/a*t.height,width:e.width/r*t.width,height:e.height/a*t.height}}function X_(e,t,r,a){const n=new Uint8Array(e.length),i=new Int32Array(e.length),o=[],u=Math.max(0,Math.floor(a.x)),d=Math.max(0,Math.floor(a.y)),p=Math.min(t-1,Math.ceil(a.x+a.width)-1),f=Math.min(r-1,Math.ceil(a.y+a.height)-1);for(let m=d;m<=f;m+=1)for(let g=u;g<=p;g+=1){const _=m*t+g;if(n[_]||e[_]<.5)continue;let w=0,b=0,x=g,$=g,v=m,T=m,k=0;for(n[_]=1,i[b++]=_;w<b;){const C=i[w++],E=C%t,z=Math.floor(C/t);x=Math.min(x,E),$=Math.max($,E),v=Math.min(v,z),T=Math.max(T,z),k+=1;for(let M=-1;M<=1;M+=1)for(let U=-1;U<=1;U+=1){if(U===0&&M===0)continue;const F=E+U,ee=z+M;if(F<u||F>p||ee<d||ee>f)continue;const re=ee*t+F;!n[re]&&e[re]>=.5&&(n[re]=1,i[b++]=re)}}k>0&&o.push({left:x,right:$+1,top:v,bottom:T+1,pixels:k})}return o}function Y_(e,t,r,a=8){if((e==null?void 0:e.length)!==t*r)throw new Error("蒙版长度与尺寸不一致");if(![t,r].every(d=>Number.isInteger(d)&&d>0))throw new Error("蒙版尺寸无效");if(!Number.isFinite(a)||a<=0)throw new Error("羽化半径无效");const n=new Uint32Array(e.length),i=t+r+1;for(let d=0;d<e.length;d+=1)n[d]=e[d]>=.5?i:0;for(let d=0;d<r;d+=1)for(let p=0;p<t;p+=1){const f=d*t+p;n[f]!==0&&(n[f]=Math.min(n[f],p>0?n[f-1]+1:1,d>0?n[f-t]+1:1))}for(let d=r-1;d>=0;d-=1)for(let p=t-1;p>=0;p-=1){const f=d*t+p;n[f]!==0&&(n[f]=Math.min(n[f],p+1<t?n[f+1]+1:1,d+1<r?n[f+t]+1:1))}const o=new Float32Array(e.length),u=a+1;for(let d=0;d<e.length;d+=1)e[d]>=.5&&(o[d]=Math.min(1,n[d]/u));return o}function J_(e,t,r,a,n,i,{maxRois:o=4,context:u=2.5,minimumSide:d=256,maximumSide:p=2048}={}){if((e==null?void 0:e.length)!==t*r)throw new Error("蒙版长度与视图尺寸不一致");if(![t,r,n,i].every(b=>Number.isInteger(b)&&b>0))throw new Error("图片尺寸无效");if(!a||a.width<=0||a.height<=0)throw new Error("图片显示区域无效");if(!Number.isFinite(p)||p<d)throw new Error("ROI 最大边长配置无效");const f=X_(e,t,r,a),m=Math.min(n,i,Math.floor(p)),g=({left:b,right:x,top:$,bottom:v,pixels:T},k=!0)=>{const C=Math.max(x-b,v-$);if(C>m)throw new Error("单个损伤区域跨越范围过大，请拆分为多次处理");const E=k?C*u:C;if(E>m)throw new Error("损伤区域需要的上下文过大，请拆分为多次处理");const z=Math.min(m,Math.max(d,Math.ceil(E))),M=(b+x)/2,U=($+v)/2,F=Math.round(Math.max(0,Math.min(n-z,M-z/2))),ee=Math.round(Math.max(0,Math.min(i-z,U-z/2)));return{x:F,y:ee,width:z,height:z,pixels:T}},_=f.map(b=>g({left:(b.left-a.x)/a.width*n,right:(b.right-a.x)/a.width*n,top:(b.top-a.y)/a.height*i,bottom:(b.bottom-a.y)/a.height*i,pixels:b.pixels}));let w=!0;for(;w;){w=!1;e:for(let b=0;b<_.length;b+=1)for(let x=b+1;x<_.length;x+=1){const $=_[b],v=_[x];if(!($.x<=v.x+v.width&&v.x<=$.x+$.width&&$.y<=v.y+v.height&&v.y<=$.y+$.height))continue;const k=g({left:Math.min($.x,v.x),right:Math.max($.x+$.width,v.x+v.width),top:Math.min($.y,v.y),bottom:Math.max($.y+$.height,v.y+v.height),pixels:$.pixels+v.pixels},!1);_.splice(x,1),_[b]=k,w=!0;break e}}if(_.length>o)throw new Error(`蒙版分成 ${_.length} 个区域，请合并或分批处理（每次最多 ${o} 个）`);return _}function ew(e){const t=K*K,r=new Uint8ClampedArray(t*4);for(let a=0;a<t;a+=1){for(let n=0;n<3;n+=1){const i=Math.max(0,Math.min(1,(e[n*t+a]+1)/2));r[a*4+n]=Math.round(i*255)}r[a*4+3]=255}return r}const en="https://models.i41.cn/moebius-onnx/v1",wn=Object.freeze([Object.freeze({label:"生成模型",file:"moebius-places2-unet-512-fp32-v1-e3f90f52f723.onnx",role:"unet",url:`${en}/moebius-places2-unet-512-fp32-v1-e3f90f52f723.onnx`,bytes:906698976,sha256:"e3f90f52f72378339b990459fadb29a68d3c7b5c6851545ba42774f489160b08",encodedTransfer:!0}),Object.freeze({label:"图像编码器",file:"moebius-vae-encoder-512-fp32-v1-b8b81d41e757.onnx",role:"encoder",url:`${en}/moebius-vae-encoder-512-fp32-v1-b8b81d41e757.onnx`,bytes:136757093,sha256:"b8b81d41e757222a0707665ba9d826703987855e5bed056036b90b988968042f",encodedTransfer:!0}),Object.freeze({label:"图像解码器",file:"moebius-vae-decoder-512-fp32-v1-d90ef0b7f6c8.onnx",role:"decoder",url:`${en}/moebius-vae-decoder-512-fp32-v1-d90ef0b7f6c8.onnx`,bytes:198078671,sha256:"d90ef0b7f6c8c8b7234459c8b449d70be0033bf1576c842e8b9991baf3934280",encodedTransfer:!0})]),tw=wn.reduce((e,t)=>e+t.bytes,0);async function tn(e,t,{acquire:r,release:a,operate:n,signal:i}){i==null||i.throwIfAborted();const o=await r(e);try{const u=[];for(let d=0;d<t.length;d+=1)i==null||i.throwIfAborted(),u.push(await n(o,t[d],d)),i==null||i.throwIfAborted();return u}finally{await a(o)}}async function rw(e,{acquire:t,release:r,encode:a,denoise:n,decode:i,signal:o}={}){if(!Array.isArray(e)||e.length===0)throw new Error("至少需要一个局部区域");if(![t,r,a,n,i].every(p=>typeof p=="function"))throw new Error("串行推理阶段配置不完整");const u=await tn("encoder",e,{acquire:t,release:r,operate:a,signal:o}),d=await tn("unet",u,{acquire:t,release:r,operate:n,signal:o});return tn("decoder",d,{acquire:t,release:r,operate:i,signal:o})}const Kp=.13025,iw=.0357,Nr=10;class aw{constructor(){this.ready=!1}configFor(t){const r=wn.find(a=>a.role===t);if(!r)throw new Error(`缺少 ${t} 模型配置`);return r}async load({signal:t,onProgress:r}={}){if(!navigator.gpu)throw new Error("完整重制仅支持 WebGPU，当前浏览器未提供可用接口");for(const a of wn){t==null||t.throwIfAborted();let n=await _n(a.url,a,{cache:await yn(a),signal:t,requireCache:!0,onPhase:i=>r==null?void 0:r({config:a,phase:i}),onProgress:i=>r==null?void 0:r({config:a,phase:"download",bytes:i})});t==null||t.throwIfAborted(),r==null||r({config:a,phase:n.source==="cache"?"cached":"ready",bytes:a.bytes}),n=null,await new Promise(i=>setTimeout(i,0)),t==null||t.throwIfAborted()}t==null||t.throwIfAborted(),this.ready=!0}async acquire(t,r,a){if(!this.ready)throw new Error("完整重制模型尚未就绪");const n=this.configFor(t);a==null||a({stage:"prepare",role:t,config:n});let i=await _n(n.url,n,{cache:await yn(n),signal:r,requireCache:!0,onPhase:u=>a==null?void 0:a({stage:"prepare",role:t,config:n,phase:u}),onProgress:u=>a==null?void 0:a({stage:"prepare",role:t,config:n,phase:"read",bytes:u})});r==null||r.throwIfAborted(),a==null||a({stage:"initialize",role:t,config:n}),await new Promise(u=>setTimeout(u,0)),r==null||r.throwIfAborted();const o=await Tn.create(i.bytes,{executionProviders:["webgpu"],graphOptimizationLevel:"all",preferredOutputLocation:"cpu"});return r==null||r.throwIfAborted(),a==null||a({stage:"initialized",role:t,config:n}),i=null,{role:t,session:o}}async releaseSession(t){var r,a,n,i;try{await((i=(n=(a=(r=be.webgpu)==null?void 0:r.device)==null?void 0:a.queue)==null?void 0:n.onSubmittedWorkDone)==null?void 0:i.call(n))}catch{}await t.session.release(),await new Promise(o=>setTimeout(o,0))}async encode(t,r,a,n,i,o){i==null||i.throwIfAborted(),o==null||o({stage:"encode",item:a+1,totalItems:n});const u=j_(r.imageCanvas),d=await t.session.run({image:new Le("float32",K_(u,r.mask),[1,3,K,K])});i==null||i.throwIfAborted();const p=d.moments.data,f=new Float32Array(4*Ie*Ie);for(let m=0;m<f.length;m+=1)f[m]=p[m]*Kp;return{...r,maskedLatent:f,latentMask:Q_(r.mask)}}async predict(t,r,a,n,i,o){const u=Ie*Ie,d=new Float32Array(9*u);d.set(r,0),d.set(a,4*u),d.set(n,5*u);const p=new Float32Array(2*d.length);p.set(d,0),p.set(d,d.length);const f=new BigInt64Array(2*Nr);for(let w=0;w<Nr;w+=1)f[w]=BigInt(Nr+w),f[Nr+w]=BigInt(w);const g=(await t.run({latent:new Le("float32",p,[2,9,Ie,Ie]),timesteps:new Le("int64",new BigInt64Array([BigInt(i),BigInt(i)]),[2]),input_ids:new Le("int64",f,[2,Nr])})).noise.data,_=new Float32Array(4*u);for(let w=0;w<_.length;w+=1)_[w]=g[w]+o*(g[_.length+w]-g[w]);return _}async denoise(t,r,a,{steps:n,guidance:i,seed:o,signal:u,onProgress:d,total:p}){const f=Ie*Ie;let m=jp(4*f,o+a);const g=jp(4,o+a^2654435769);for(let w=0;w<4;w+=1)for(let b=0;b<f;b+=1)m[w*f+b]+=iw*g[w];const _=W_(n);for(let w=0;w<_.timesteps.length;w+=1){u==null||u.throwIfAborted();const b=_.timesteps[w],x=w+1<_.timesteps.length?_.timesteps[w+1]:-1;d==null||d({stage:"denoise",item:a+1,totalItems:p,step:w+1,total:_.timesteps.length});const $=await this.predict(t.session,m,r.latentMask,r.maskedLatent,b,i);u==null||u.throwIfAborted(),m=L_($,m,b,x,_),await new Promise(v=>setTimeout(v,0))}return{...r,latent:m,maskedLatent:void 0,latentMask:void 0}}async decode(t,r,a,n,i,o){i==null||i.throwIfAborted(),o==null||o({stage:"decode",item:a+1,totalItems:n});const u=new Float32Array(r.latent.length);for(let p=0;p<r.latent.length;p+=1)u[p]=r.latent[p]/Kp;const d=await t.session.run({latent:new Le("float32",u,[1,4,Ie,Ie])});return i==null||i.throwIfAborted(),{...r,latent:void 0,generated:ew(d.image.data)}}async runBatch(t,{steps:r=20,guidance:a=2,seed:n=41,signal:i,onProgress:o}={}){if(!this.ready)throw new Error("完整重制模型尚未就绪");if(!Number.isInteger(r)||r<4||r>30)throw new Error("采样步数无效");if(!Number.isFinite(a)||a<1||a>6)throw new Error("引导强度无效");if(!Number.isInteger(n)||n<0||n>2147483647)throw new Error("随机种子无效");return rw(t,{signal:i,acquire:u=>this.acquire(u,i,o),release:u=>this.releaseSession(u),encode:(u,d,p)=>this.encode(u,d,p,t.length,i,o),denoise:(u,d,p)=>this.denoise(u,d,p,{steps:r,guidance:a,seed:n,signal:i,onProgress:o,total:t.length}),decode:(u,d,p)=>this.decode(u,d,p,t.length,i,o)})}async run(t,r,a={}){const[n]=await this.runBatch([{imageCanvas:t,mask:r}],a);return n.generated}async release(){this.ready=!1}}const nw={encoder:"图像编码器",unet:"生成模型",decoder:"图像解码器"},Qp={encoder:[1,9],unet:[16,23],decoder:[90,94]},bn=(e,t,r)=>Math.max(t,Math.min(r,e)),wi=e=>Math.round(e*10)/10,Zp=({item:e=1,totalItems:t=1})=>bn(e/Math.max(1,t),0,1);function sw(e={}){var u;const{stage:t,role:r,phase:a,bytes:n=0,config:i}=e,o=nw[r]||r||"模型";if(t==="prepare"){const[d,p]=Qp[r]||[1,9];if(a==="read"&&(i==null?void 0:i.bytes)>0){const m=bn(n/i.bytes,0,1);return{percent:wi(d+(p-d)*m),text:`正在读取${o}缓存：${(m*100).toFixed(1)}%`}}const f=a==="verify"?`正在校验${o}…`:`正在准备${o}…`;return{percent:d,text:f}}if(t==="initialize")return{percent:((u=Qp[r])==null?void 0:u[1])??9,text:`正在初始化${o} WebGPU 会话；首次编译可能需要较长时间…`};if(t==="initialized")return{percent:r==="encoder"?10:r==="unet"?24:95,text:`${o}已初始化。`};if(t==="encode"){const d=Zp(e);return{percent:wi(10+d*6),text:`区域 ${e.item}/${e.totalItems}：编码输入…`}}if(t==="denoise"){const d=Math.max(1,e.totalItems||1),p=Math.max(1,e.total||1),f=bn(((e.item||1)-1+(e.step||0)/p)/d,0,1);return{percent:wi(24+f*66),text:`区域 ${e.item}/${d}：生成 ${e.step} / ${p}`}}if(t==="decode"){const d=Zp(e);return{percent:wi(95+d*4),text:`区域 ${e.item}/${e.totalItems}：解码生成结果…`}}return{percent:1,text:"生成任务已启动…"}}const W=e=>document.getElementById(e),ow=W("input"),yt=W("mask"),uw=W("output"),lr=ow.getContext("2d",{willReadFrequently:!0}),Be=yt.getContext("2d",{willReadFrequently:!0}),Ht=uw.getContext("2d"),Ee=document.createElement("canvas"),Xp=Ee.getContext("2d",{willReadFrequently:!0}),Je=document.createElement("canvas"),$n=Je.getContext("2d",{willReadFrequently:!0}),Yp="https://models.i41.cn/runtime/ort-1.21.0-0663b902fb39.wasm",lw=Lr.bytes+tw;be.wasm.numThreads=globalThis.crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||1):1;be.wasm.proxy=!1;be.wasm.simd=!0;let Yt=null,Zt=null,ae=null,_t=[],Bt=null,At=null,nt=!1,gr=!1,Ot=null,Mt=[],yr=[],es="paint",Jt=null,zt=0,Xt=0,qr=0,Ai=0,Gr=!1,wt=!1,Hr=!1,Ue=null,Oi=null;const bi=e=>(e/1e6).toFixed(1),Dt=()=>Ee.width>0&&Ee.height>0,Oe=(e,t)=>{W("message").textContent=e,t===null?W("progress").removeAttribute("value"):t!==void 0&&(W("progress").value=t)};function Ge(e,t=!1){W("run-feedback").textContent=e,W("run-feedback").classList.toggle("error",t)}function dw(){return new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0)))}function hr(e){W("cancel").disabled=!e,W("cancel").hidden=!e}function Mi(){return Be.getImageData(0,0,K,K)}function _r(){W("undo-mask").disabled=wt||Mt.length===0,W("redo-mask").disabled=wt||yr.length===0}function ts(e,t=!0){Be.putImageData(e,0,0),t&&nr("蒙版历史已恢复，请重新生成。"),wr()}function Pm(e){Mt.push(e),Mt.length>20&&Mt.shift(),yr=[],_r()}function Wm(){gr&&(gr=!1,Jt=null,Ot&&(Pm(Ot),nr("蒙版已修改，请重新生成。")),Ot=null)}function pw(){gr&&(gr=!1,Jt=null,Ot&&ts(Ot,!1),Ot=null,_r())}function vn(e){wt=e,W("file").disabled=e,W("load").disabled=e||Gr||nt||!Hr,W("run").disabled=e||!nt||!Dt(),W("clear-mask").disabled=e,W("paint").disabled=e,W("erase").disabled=e,W("protect-face").disabled=!0,W("allow-face-generation").disabled=e,W("brush").disabled=e,W("generated-strength").disabled=e,W("damage-suppression").disabled=e,W("steps").disabled=e,W("seed").disabled=e,W("download").disabled=e||!Bt,_r()}async function cw(){if(!navigator.gpu)return W("gpu-status").textContent="不可用",W("load").disabled=!0,Oe("当前浏览器未启用 WebGPU；完整重制模式不能使用 CPU 回退。",0),!1;try{let e=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(e||(e=await navigator.gpu.requestAdapter()),!e)throw new Error("浏览器没有返回适配器");const t=e.info;return W("gpu-status").textContent=[t==null?void 0:t.vendor,t==null?void 0:t.architecture,t==null?void 0:t.device].filter(Boolean).join(" · ")||"可用",W("load").disabled=!1,!0}catch(e){return W("gpu-status").textContent=`不可用：${e.message}`,W("load").disabled=!0,Oe("请检查 Chrome / Edge 硬件加速和显卡驱动。完整重制不会回退到极慢的 CPU。",0),!1}}function hw(e,t){return q_(e,t,K)}function fw(){lr.clearRect(0,0,K,K),lr.fillStyle="#777",lr.fillRect(0,0,K,K),Dt()&&(ae=hw(Ee.width,Ee.height),lr.imageSmoothingEnabled=!0,lr.imageSmoothingQuality="high",lr.drawImage(Ee,ae.x,ae.y,ae.width,ae.height),Fm())}function rs(){Ht.clearRect(0,0,K,K),Ht.fillStyle="#777",Ht.fillRect(0,0,K,K),!(!Dt()||!ae||_t.length===0)&&(Ht.imageSmoothingEnabled=!0,Ht.imageSmoothingQuality="high",Ht.drawImage(Je,ae.x,ae.y,ae.width,ae.height))}function Lm(e){const t=yt.getBoundingClientRect();return{x:(e.clientX-t.left)/t.width*K,y:(e.clientY-t.top)/t.height*K}}function mw(e){return ae&&e.x>=ae.x&&e.x<=ae.x+ae.width&&e.y>=ae.y&&e.y<=ae.y+ae.height}function Jp(e){return{x:Math.max(ae.x,Math.min(ae.x+ae.width,e.x)),y:Math.max(ae.y,Math.min(ae.y+ae.height,e.y))}}function nr(e){_t.length===0&&!Bt||(_t=[],Bt=null,Ai+=1,W("download").disabled=!0,$n.clearRect(0,0,Je.width,Je.height),rs(),e&&Oe(e,0))}function qm(e,t){if(!ae)return;const r=Jp(e),a=Jp(t);Be.save(),Be.beginPath(),Be.rect(ae.x,ae.y,ae.width,ae.height),Be.clip(),Be.lineCap="round",Be.lineJoin="round",Be.lineWidth=Number(W("brush").value),Be.globalCompositeOperation=es==="erase"?"destination-out":"source-over",Be.strokeStyle="rgba(48,137,255,.72)",Be.beginPath(),Be.moveTo(r.x,r.y),Be.lineTo(a.x,a.y),Be.stroke(),Be.restore(),wr()}function Vm(){return Um(yt)}function Gm(){return ae?{enabled:Dm(W("allow-face-generation").checked),centerX:(ae.x+ae.width*.5)/K,centerY:(ae.y+ae.height*.46)/K,radiusX:ae.width*.24/K,radiusY:ae.height*.31/K}:{enabled:!1}}function gw(){return Nm(Vm(),K,K,Gm())}function Fm(){if(!ae)return;const e=W("face-zone");e.style.left=`${(ae.x+ae.width*.26)/K*100}%`,e.style.top=`${(ae.y+ae.height*.15)/K*100}%`,e.style.width=`${ae.width*.48/K*100}%`,e.style.height=`${ae.height*.62/K*100}%`}function Ri(){const e=!!ae&&Dm(W("allow-face-generation").checked);W("face-zone").classList.toggle("hidden",!e),Fm(),wr()}function xn(e){if(!ae)return 0;const t=Math.max(0,Math.floor(ae.x)),r=Math.max(0,Math.floor(ae.y)),a=Math.min(K,Math.ceil(ae.x+ae.width)),n=Math.min(K,Math.ceil(ae.y+ae.height));let i=0,o=0;for(let u=r;u<n;u+=1)for(let d=t;d<a;d+=1)i+=e[u*K+d],o+=1;return o?i/o:0}function wr(){const e=Vm(),t=Nm(e,K,K,Gm()),r=xn(e)*100,a=xn(t)*100;W("mask-status").textContent=r===a?`${a.toFixed(1)}%`:`${a.toFixed(1)}%（保护前 ${r.toFixed(1)}%）`,Dt()?r<.01?Ge("尚未绘制蓝色蒙版：请直接在照片上拖动画笔标出损伤。",!0):a<.01?Ge("蒙版全部位于面部保护区；请标记其他损伤，或明确开启高风险面部生成。",!0):Ge(nt?`已标记 ${a.toFixed(1)}%，可以点击“生成蒙版区域”。`:`已标记 ${a.toFixed(1)}%；请先加载完整重制模型。`):Ge("先选择照片，再用画笔涂出蓝色损伤蒙版。")}function yw(e){return Y_(e,K,K,8)}function Hm(e){const t=document.createElement("canvas");t.width=t.height=K;const r=t.getContext("2d"),a=r.createImageData(K,K);for(let n=0;n<e.length;n+=1){const i=Math.round(e[n]*255);a.data[n*4]=255,a.data[n*4+1]=255,a.data[n*4+2]=255,a.data[n*4+3]=i}return r.putImageData(a,0,0),t}function _w(e,t){const r=document.createElement("canvas");r.width=r.height=K;const a=r.getContext("2d",{willReadFrequently:!0});return a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(e,t.x,t.y,t.width,t.height,0,0,K,K),r}function ww(e,t){const r=Z_(t,ae,Ee.width,Ee.height),a=document.createElement("canvas");a.width=a.height=K;const n=a.getContext("2d",{willReadFrequently:!0});return n.imageSmoothingEnabled=!1,n.drawImage(e,r.x,r.y,r.width,r.height,0,0,K,K),a}function jm(e,t,r,a){const n=document.createElement("canvas");n.width=t,n.height=r;const i=n.getContext("2d",{willReadFrequently:!0});return i.imageSmoothingEnabled=a,i.imageSmoothingQuality=a?"high":"low",i.drawImage(e,0,0,t,r),n}function ec(e,t,r,a,n){const o=jm(Hm(e),t,r,a).getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,r).data,u=n?new Uint8Array(t*r):new Float32Array(t*r);for(let d=0;d<u.length;d+=1)u[d]=n?+(o[d*4+3]>=128):o[d*4+3]/255;return u}function bw(e,t,r){const a=document.createElement("canvas");a.width=a.height=K;const n=a.getContext("2d",{willReadFrequently:!0});let i=t.generated;W("damage-suppression").checked&&(i=B_(i,K,K,{enabled:!0})),n.putImageData(new ImageData(i,K,K),0,0);const u=jm(a,t.roi.width,t.roi.height,!0).getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t.roi.width,t.roi.height).data,d=ec(t.mask,t.roi.width,t.roi.height,!1,!0),p=ec(yw(t.mask),t.roi.width,t.roi.height,!0,!1),f=e.getContext("2d",{willReadFrequently:!0}),m=f.getImageData(t.roi.x,t.roi.y,t.roi.width,t.roi.height),g=H_(m.data,u,d,p,r);f.putImageData(new ImageData(g,t.roi.width,t.roi.height),t.roi.x,t.roi.y)}async function is(){if(!Dt()||_t.length===0)return!1;const e=++Ai;Je.width=Ee.width,Je.height=Ee.height,$n.clearRect(0,0,Je.width,Je.height),$n.drawImage(Ee,0,0);const t=Number(W("generated-strength").value)/100;for(const a of _t)bw(Je,a,t);rs(),W("download").disabled=!0,Bt=null;const r=await new Promise((a,n)=>Je.toBlob(i=>i?a(i):n(new Error("PNG 导出失败")),"image/png"));return e!==Ai?!1:(Bt=r,W("download").disabled=!1,!0)}W("file").addEventListener("change",async()=>{var a;const e=++zt;if(Xt+=1,Ue==null||Ue.abort(new DOMException("图片已更换","AbortError")),Yt=((a=W("file").files)==null?void 0:a[0])||null,Ee.width=0,Ee.height=0,ae=null,_t=[],Bt=null,Ai+=1,W("download").disabled=!0,W("run").disabled=!0,Be.clearRect(0,0,K,K),Mt=[],yr=[],Ot=null,W("allow-face-generation").checked=!1,W("protect-face").checked=!0,_r(),Ht.clearRect(0,0,K,K),wr(),!Yt)return;if(Yt.size>30*1024*1024){Oe("文件超过 30 MiB，请先缩小图片。",0);return}Zt&&URL.revokeObjectURL(Zt);const t=URL.createObjectURL(Yt);Zt=t;const r=new Image;r.src=t;try{if(await r.decode(),e!==zt)return;M_(r.naturalWidth,r.naturalHeight),V_(r.naturalWidth,r.naturalHeight),Ee.width=r.naturalWidth,Ee.height=r.naturalHeight,Xp.clearRect(0,0,Ee.width,Ee.height),Xp.drawImage(r,0,0),Je.width=r.naturalWidth,Je.height=r.naturalHeight,fw(),Ri(),rs(),W("run").disabled=!nt,Oe(`原始尺寸已保留：${r.naturalWidth} × ${r.naturalHeight}。请涂出需要生成修补的损伤区域。`,0)}catch(n){if(e!==zt)return;Oe(`图片读取失败：${n.message}`,0)}finally{URL.revokeObjectURL(t),Zt===t&&(Zt=null)}});yt.addEventListener("pointerdown",e=>{if(!Dt()||wt)return;const t=Lm(e);mw(t)&&(gr=!0,Ot=Mi(),yt.setPointerCapture(e.pointerId),Jt=t,qm(Jt,Jt))});yt.addEventListener("pointermove",e=>{if(!gr)return;const t=Lm(e);qm(Jt,t),Jt=t});yt.addEventListener("pointerup",Wm);yt.addEventListener("pointercancel",pw);yt.addEventListener("lostpointercapture",Wm);W("paint").addEventListener("click",()=>{es="paint",W("paint").classList.add("active"),W("erase").classList.remove("active"),W("paint").setAttribute("aria-pressed","true"),W("erase").setAttribute("aria-pressed","false")});W("erase").addEventListener("click",()=>{es="erase",W("erase").classList.add("active"),W("paint").classList.remove("active"),W("erase").setAttribute("aria-pressed","true"),W("paint").setAttribute("aria-pressed","false")});W("clear-mask").addEventListener("click",()=>{Pm(Mi()),Be.clearRect(0,0,K,K),nr("蒙版已清空，请重新绘制。"),wr()});W("undo-mask").addEventListener("click",()=>{!Mt.length||wt||(yr.push(Mi()),ts(Mt.pop()),_r())});W("redo-mask").addEventListener("click",()=>{!yr.length||wt||(Mt.push(Mi()),ts(yr.pop()),_r())});W("brush").addEventListener("input",()=>W("brush-value").textContent=`${W("brush").value} px`);W("steps").addEventListener("input",()=>{W("steps-value").textContent=`${Math.floor(Number(W("steps").value)*.99)} 次推理`,nr("采样参数已修改，请重新生成。")});W("seed").addEventListener("change",()=>nr("随机种子已修改，请重新生成。"));W("protect-face").addEventListener("change",()=>{nr("面部保护已修改，请重新生成。"),Ri()});W("allow-face-generation").addEventListener("change",()=>{W("protect-face").checked=!W("allow-face-generation").checked,nr("面部生成权限已修改，请重新生成。"),W("allow-face-generation").checked&&Oe("高风险面部生成已开启：结果可能改变身份、年龄、表情和五官。",0),Ri()});W("generated-strength").addEventListener("input",async()=>{W("generated-strength-value").textContent=`${W("generated-strength").value}%`,_t.length&&await is()});W("damage-suppression").addEventListener("change",async()=>{_t.length&&await is()});W("cancel").addEventListener("click",()=>{Ue&&(Ue.abort(new DOMException("用户取消","AbortError")),Ge("正在安全取消；当前 GPU 调用结束后会停止。"),Oe("正在安全取消；当前 GPU 调用结束后会停止。"))});W("load").addEventListener("click",async()=>{var i,o;if(Gr||wt||nt)return;if(!Hr){Oe("没有可用 WebGPU，无法加载完整重制模型。",0);return}Gr=!0;const e=++qr,t=new AbortController,r=new aw;Ue=t,hr(!0),W("load").disabled=!0,W("file").disabled=!0,W("run").disabled=!0,W("model-status").textContent="读取运行组件";const a=new Map,n=()=>{const u=[...a.values()].reduce((d,p)=>d+p,0);W("progress").value=u/lw*100};try{await((o=(i=navigator.storage)==null?void 0:i.persist)==null?void 0:o.call(i).catch(()=>!1));const u=await _n(Yp,{...Lr,url:Yp},{cache:await yn(Lr),signal:t.signal,requireCache:!0,onProgress:p=>{a.set("runtime",p),n(),W("asset-status").textContent=`WASM：${bi(p)} / ${bi(Lr.bytes)} MB`},onPhase:p=>{p==="verify"&&(W("asset-status").textContent="正在校验 WASM SHA-256")}});a.set("runtime",Lr.bytes);const d=u.bytes;if(be.wasm.wasmBinary=d,W("model-status").textContent="读取 3 个模型",await r.load({signal:t.signal,onProgress:({config:p,phase:f,bytes:m=0})=>{(f==="download"||f==="cached"||f==="ready")&&a.set(p.file,m),n();const g={cache:"校验缓存",connect:"等待响应",verify:"校验 SHA-256",initialize:"初始化 WebGPU",cached:"缓存就绪",ready:"读取完成"}[f]||"读取中";W("asset-status").textContent=`${p.label}：${g}${m?` · ${bi(m)} / ${bi(p.bytes)} MB`:""}`}}),t.signal.throwIfAborted(),e!==qr)throw new DOMException("加载任务已失效","AbortError");Oi=d,At=r,nt=!0,W("model-status").textContent="缓存已校验",W("run").disabled=!Dt(),wr(),Oe("模型和运行组件已校验并缓存。开始生成时会逐阶段初始化 WebGPU，并在阶段间释放显存。",100)}catch(u){if(await r.release(),e!==qr)return;At=null,nt=!1,W("model-status").textContent=(u==null?void 0:u.name)==="AbortError"?"已取消":"加载失败",Oe((u==null?void 0:u.name)==="AbortError"?"模型加载已取消。":`模型加载失败：${u.message}`,0)}finally{e===qr&&(nt||(be.wasm.wasmBinary=void 0,Oi=null),Ue===t&&(Ue=null),hr(!1),Gr=!1,W("load").disabled=!Hr||nt,W("file").disabled=!1)}});W("run").addEventListener("click",async()=>{if(!At||!nt||!Dt()||wt)return;const e=++Xt,t=zt,r=gw(),a=xn(r);if(a<1e-4){const p="有效蒙版为空。请直接在照片上拖动画笔涂出蓝色区域；若损伤位于面部，请明确开启高风险面部生成。";Ge(p,!0),Oe(p,0);return}if(a>.35){const p="蒙版超过照片的 35%，整图式生成会显著改变身份和构图。请缩小蒙版并分批处理。";Ge(p,!0),Oe(p,0);return}let n;try{n=J_(r,K,K,ae,Ee.width,Ee.height,{maxRois:4})}catch(p){Ge(p.message,!0),Oe(p.message,0);return}if(!n.length){Ge("没有找到可处理的蒙版区域。",!0),Oe("没有找到可处理的蒙版区域。",0);return}const i=At,o=new AbortController;vn(!0),be.wasm.wasmBinary=Oi,Ue=o,hr(!0),W("model-status").textContent="正在生成",W("run").textContent="正在生成…",Ge("生成任务已启动，请等待当前阶段完成。"),Oe(`已规划 ${n.length} 个原图局部区域，正在准备图像编码器…`,1);const u=performance.now(),d=[];try{await dw(),o.signal.throwIfAborted();const p=Hm(r),f=n.map(_=>{const w=ww(p,_);return{roi:_,imageCanvas:_w(Ee,_),mask:Um(w)}}),m=await i.runBatch(f,{steps:Number(W("steps").value),guidance:2,seed:Number(W("seed").value),signal:o.signal,onProgress:_=>{const w=sw(_);Ge(w.text),Oe(w.text,w.percent)}});if(o.signal.throwIfAborted(),e!==Xt||t!==zt)return;hr(!1),Ue===o&&(Ue=null);for(const _ of m)d.push({roi:_.roi,mask:_.mask,generated:_.generated});if(_t=d,await is(),e!==Xt||t!==zt)return;const g=performance.now()-u;W("timing").textContent=`${(g/1e3).toFixed(1)} 秒`,Ge("局部重制完成；可调整融合强度或下载原始尺寸 PNG。"),Oe(`局部重制完成：保留 ${Ee.width} × ${Ee.height} 原始尺寸，处理 ${n.length} 个区域。`,100)}catch(p){if(e!==Xt||t!==zt)return;const f=(p==null?void 0:p.name)==="AbortError"?"生成已取消，未提交任何部分结果。":`生成失败：${p.message}`;Ge(f,!0),Oe(f,0)}finally{e===Xt&&t===zt&&(Ue===o&&(Ue=null),hr(!1),W("model-status").textContent="缓存可重用（阶段任务已结束）",W("run").textContent="生成蒙版区域",vn(!1))}});W("download").addEventListener("click",()=>{if(!Bt)return;const e=URL.createObjectURL(Bt),t=document.createElement("a");t.href=e,t.download=`${(Yt==null?void 0:Yt.name.replace(/\.[^.]+$/,""))||"old-photo"}-restored-v2.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),3e4)});addEventListener("pagehide",()=>{qr+=1,Xt+=1,Ue==null||Ue.abort(new DOMException("页面已关闭","AbortError")),At==null||At.release(),Zt&&URL.revokeObjectURL(Zt)});addEventListener("pageshow",e=>{e.persisted&&(At=null,nt=!1,Oi=null,be.wasm.wasmBinary=void 0,Gr=!1,wt=!1,Ue=null,vn(!1),hr(!1),W("model-status").textContent="需重新加载",W("asset-status").textContent="缓存仍可复用；请重新加载运行状态",W("load").disabled=!Hr,W("run").disabled=!0,Oe("页面已从浏览器缓存恢复。为避免使用已释放的 GPU 状态，请重新加载模型。",0))});cw().then(e=>{Hr=e});Ri();
