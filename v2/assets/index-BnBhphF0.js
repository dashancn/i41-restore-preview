var Ny=Object.defineProperty;var Dy=(e,t,r)=>t in e?Ny(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Fo=(e,t,r)=>Dy(e,typeof t!="symbol"?t+"":t,r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function r(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=r(n);fetch(n.href,i)}})();/*!
 * ONNX Runtime Web v1.21.0
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var an=Object.defineProperty,Py=Object.getOwnPropertyDescriptor,Uy=Object.getOwnPropertyNames,Wy=Object.prototype.hasOwnProperty,Ly=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),q=(e,t)=>()=>(e&&(t=e(e=0)),t),Rr=(e,t)=>{for(var r in t)an(e,r,{get:t[r],enumerable:!0})},qy=(e,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Uy(t))!Wy.call(e,n)&&n!==r&&an(e,n,{get:()=>t[n],enumerable:!(a=Py(t,n))||a.enumerable});return e},di=e=>qy(an({},"__esModule",{value:!0}),e),_r,vt,ar,Ho,Ep,zp=q(()=>{_r=new Map,vt=[],ar=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let a=_r.get(e);if(a===void 0)_r.set(e,{backend:t,priority:r});else{if(a.priority>r)return;if(a.priority===r&&a.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let n=vt.indexOf(e);n!==-1&&vt.splice(n,1);for(let i=0;i<vt.length;i++)if(_r.get(vt[i]).priority<=r){vt.splice(i,0,e);return}vt.push(e)}return}throw new TypeError("not a valid backend")},Ho=async e=>{let t=_r.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(a){return r||(t.error=`${a}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Ep=async e=>{let t=e.executionProviders||[],r=t.map(d=>typeof d=="string"?d:d.name),a=r.length===0?vt:r,n,i=[],o=new Set;for(let d of a){let p=await Ho(d);typeof p=="string"?i.push({name:d,err:p}):(n||(n=p),n===p&&o.add(d))}if(!n)throw new Error(`no available backend found. ERR: ${i.map(d=>`[${d.name}] ${d.err}`).join(", ")}`);for(let{name:d,err:p}of i)r.includes(d)&&console.warn(`removing requested execution provider "${d}" from session options because it is not available: ${p}`);let l=t.filter(d=>o.has(typeof d=="string"?d:d.name));return[n,new Proxy(e,{get:(d,p)=>p==="executionProviders"?l:Reflect.get(d,p)})]}}),Vy=q(()=>{zp()}),Ap,Gy=q(()=>{Ap="1.21.0"}),Gi,je,Op=q(()=>{Gy(),Gi="warning",je={wasm:{},webgl:{},webgpu:{},versions:{common:Ap},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Gi=e}},get logLevel(){return Gi}},Object.defineProperty(je,"logLevel",{enumerable:!0})}),ve,Fy=q(()=>{Op(),ve=je}),Rp,Mp,Hy=q(()=>{Rp=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let a=r.getContext("2d");if(a!=null){let n,i;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],i=e.dims[3]):(n=e.dims[3],i=e.dims[2]);let o=(t==null?void 0:t.format)!==void 0?t.format:"RGB",l=t==null?void 0:t.norm,d,p;l===void 0||l.mean===void 0?d=[255,255,255,255]:typeof l.mean=="number"?d=[l.mean,l.mean,l.mean,l.mean]:(d=[l.mean[0],l.mean[1],l.mean[2],0],l.mean[3]!==void 0&&(d[3]=l.mean[3])),l===void 0||l.bias===void 0?p=[0,0,0,0]:typeof l.bias=="number"?p=[l.bias,l.bias,l.bias,l.bias]:(p=[l.bias[0],l.bias[1],l.bias[2],0],l.bias[3]!==void 0&&(p[3]=l.bias[3]));let f=i*n,m=0,y=f,_=f*2,w=-1;o==="RGBA"?(m=0,y=f,_=f*2,w=f*3):o==="RGB"?(m=0,y=f,_=f*2):o==="RBG"&&(m=0,_=f,y=f*2);for(let b=0;b<i;b++)for(let S=0;S<n;S++){let v=(e.data[m++]-p[0])*d[0],$=(e.data[y++]-p[1])*d[1],T=(e.data[_++]-p[2])*d[2],k=w===-1?255:(e.data[w++]-p[3])*d[3];a.fillStyle="rgba("+v+","+$+","+T+","+k+")",a.fillRect(S,b,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},Mp=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),a;if(r!=null){let n,i,o;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],i=e.dims[1],o=e.dims[3]):(n=e.dims[3],i=e.dims[2],o=e.dims[1]);let l=t!==void 0&&t.format!==void 0?t.format:"RGB",d=t==null?void 0:t.norm,p,f;d===void 0||d.mean===void 0?p=[255,255,255,255]:typeof d.mean=="number"?p=[d.mean,d.mean,d.mean,d.mean]:(p=[d.mean[0],d.mean[1],d.mean[2],255],d.mean[3]!==void 0&&(p[3]=d.mean[3])),d===void 0||d.bias===void 0?f=[0,0,0,0]:typeof d.bias=="number"?f=[d.bias,d.bias,d.bias,d.bias]:(f=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(f[3]=d.bias[3]));let m=i*n;if(t!==void 0&&(t.format!==void 0&&o===4&&t.format!=="RGBA"||o===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let y=4,_=0,w=1,b=2,S=3,v=0,$=m,T=m*2,k=-1;l==="RGBA"?(v=0,$=m,T=m*2,k=m*3):l==="RGB"?(v=0,$=m,T=m*2):l==="RBG"&&(v=0,T=m,$=m*2),a=r.createImageData(n,i);for(let C=0;C<i*n;_+=y,w+=y,b+=y,S+=y,C++)a.data[_]=(e.data[v++]-f[0])*p[0],a.data[w]=(e.data[$++]-f[1])*p[1],a.data[b]=(e.data[T++]-f[2])*p[2],a.data[S]=k===-1?255:(e.data[k++]-f[3])*p[3]}else throw new Error("Can not access image data");return a}}),jr,Bp,Np,Dp,Pp,Up,jy=q(()=>{nn(),jr=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:a}=t,n=t.norm??{mean:255,bias:0},i,o;typeof n.mean=="number"?i=[n.mean,n.mean,n.mean,n.mean]:i=[n.mean[0],n.mean[1],n.mean[2],n.mean[3]??255],typeof n.bias=="number"?o=[n.bias,n.bias,n.bias,n.bias]:o=[n.bias[0],n.bias[1],n.bias[2],n.bias[3]??0];let l=t.format!==void 0?t.format:"RGBA",d=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",p=r*a,f=d==="RGBA"?new Float32Array(p*4):new Float32Array(p*3),m=4,y=0,_=1,w=2,b=3,S=0,v=p,$=p*2,T=-1;l==="RGB"&&(m=3,y=0,_=1,w=2,b=-1),d==="RGBA"?T=p*3:d==="RBG"?(S=0,$=p,v=p*2):d==="BGR"&&($=0,v=p,S=p*2);for(let k=0;k<p;k++,y+=m,w+=m,_+=m,b+=m)f[S++]=(e[y]+o[0])/i[0],f[v++]=(e[_]+o[1])/i[1],f[$++]=(e[w]+o[2])/i[2],T!==-1&&b!==-1&&(f[T++]=(e[b]+o[3])/i[3]);return d==="RGBA"?new qe("float32",f,[1,4,r,a]):new qe("float32",f,[1,3,r,a])},Bp=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,a=typeof ImageData<"u"&&e instanceof ImageData,n=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,i=typeof e=="string",o,l=t??{},d=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},p=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=d();f.width=e.width,f.height=e.height;let m=p(f);if(m!=null){let y=e.height,_=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(y=t.resizedHeight,_=t.resizedWidth),t!==void 0){if(l=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");l.tensorFormat="RGBA",l.height=y,l.width=_}else l.tensorFormat="RGBA",l.height=y,l.width=_;m.drawImage(e,0,0),o=m.getImageData(0,0,_,y).data}else throw new Error("Can not access image data")}else if(a){let f,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,m=t.resizedWidth):(f=e.height,m=e.width),t!==void 0&&(l=t),l.format="RGBA",l.height=f,l.width=m,t!==void 0){let y=d();y.width=m,y.height=f;let _=p(y);if(_!=null)_.putImageData(e,0,0),o=_.getImageData(0,0,m,f).data;else throw new Error("Can not access image data")}else o=e.data}else if(n){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=d();f.width=e.width,f.height=e.height;let m=p(f);if(m!=null){let y=e.height,_=e.width;return m.drawImage(e,0,0,_,y),o=m.getImageData(0,0,_,y).data,l.height=y,l.width=_,jr(o,l)}else throw new Error("Can not access image data")}else{if(i)return new Promise((f,m)=>{let y=d(),_=p(y);if(!e||!_)return m();let w=new Image;w.crossOrigin="Anonymous",w.src=e,w.onload=()=>{y.width=w.width,y.height=w.height,_.drawImage(w,0,0,y.width,y.height);let b=_.getImageData(0,0,y.width,y.height);l.height=y.height,l.width=y.width,f(jr(b.data,l))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(o!==void 0)return jr(o,l);throw new Error("Input data provided is not supported - aborted tensor creation")},Np=(e,t)=>{let{width:r,height:a,download:n,dispose:i}=t,o=[1,a,r,4];return new qe({location:"texture",type:"float32",texture:e,dims:o,download:n,dispose:i})},Dp=(e,t)=>{let{dataType:r,dims:a,download:n,dispose:i}=t;return new qe({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:a,download:n,dispose:i})},Pp=(e,t)=>{let{dataType:r,dims:a,download:n,dispose:i}=t;return new qe({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:a,download:n,dispose:i})},Up=(e,t,r)=>new qe({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),Wt,Cr,Fi,Wp,Ky=q(()=>{Wt=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Cr=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Fi=!1,Wp=()=>{if(!Fi){Fi=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,a=typeof r<"u"&&r.from;e&&(Wt.set("int64",BigInt64Array),Cr.set(BigInt64Array,"int64")),t&&(Wt.set("uint64",BigUint64Array),Cr.set(BigUint64Array,"uint64")),a?(Wt.set("float16",r),Cr.set(r,"float16")):Wt.set("float16",Uint16Array)}}}),Lp,qp,Qy=q(()=>{nn(),Lp=e=>{let t=1;for(let r=0;r<e.length;r++){let a=e[r];if(typeof a!="number"||!Number.isSafeInteger(a))throw new TypeError(`dims[${r}] must be an integer, got: ${a}`);if(a<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${a}`);t*=a}return t},qp=(e,t)=>{switch(e.location){case"cpu":return new qe(e.type,e.data,t);case"cpu-pinned":return new qe({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new qe({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new qe({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new qe({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),qe,nn=q(()=>{Hy(),jy(),Ky(),Qy(),qe=class{constructor(e,t,r){Wp();let a,n;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,a=e.type,n=e.dims,e.location){case"cpu-pinned":{let o=Wt.get(a);if(!o)throw new TypeError(`unsupported type "${a}" to create tensor from pinned buffer`);if(!(e.data instanceof o))throw new TypeError(`buffer should be of type ${o.name}`);this.cpuData=e.data;break}case"texture":{if(a!=="float32")throw new TypeError(`unsupported type "${a}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint64"&&a!=="int8"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let o,l;if(typeof e=="string")if(a=e,l=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");o=t}else{let d=Wt.get(e);if(d===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&d===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${d.name} as data.`);e==="uint64"||e==="int64"?o=d.from(t,BigInt):o=d.from(t)}else if(t instanceof d)o=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")o=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&d!==Uint16Array)o=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${a} tensor's data must be type of ${d}`)}else if(l=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let d=typeof e[0];if(d==="string")a="string",o=e;else if(d==="boolean")a="bool",o=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${d}.`)}else if(e instanceof Uint8ClampedArray)a="uint8",o=Uint8Array.from(e);else{let d=Cr.get(e.constructor);if(d===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);a=d,o=e}if(l===void 0)l=[o.length];else if(!Array.isArray(l))throw new TypeError("A tensor's dims must be a number array");n=l,this.cpuData=o,this.dataLocation="cpu"}let i=Lp(n);if(this.cpuData&&i!==this.cpuData.length&&!((a==="uint4"||a==="int4")&&Math.ceil(i/2)===this.cpuData.length))throw new Error(`Tensor's size(${i}) does not match data length(${this.cpuData.length}).`);this.type=a,this.dims=n,this.size=i}static async fromImage(e,t){return Bp(e,t)}static fromTexture(e,t){return Np(e,t)}static fromGpuBuffer(e,t){return Dp(e,t)}static fromMLTensor(e,t){return Pp(e,t)}static fromPinnedBuffer(e,t,r){return Up(e,t,r)}toDataURL(e){return Rp(this,e)}toImageData(e){return Mp(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return qp(this,e)}}}),st,Vp=q(()=>{nn(),st=qe}),pi,Hi,ot,et,Gp=q(()=>{Op(),pi=(e,t)=>{(typeof je.trace>"u"?!je.wasm.trace:!je.trace)||console.timeStamp(`${e}::ORT::${t}`)},Hi=(e,t)=>{var n;let r=((n=new Error().stack)==null?void 0:n.split(/\r\n|\r|\n/g))||[],a=!1;for(let i=0;i<r.length;i++){if(a&&!r[i].includes("TRACE_FUNC")){let o=`FUNC_${e}::${r[i].trim().split(" ")[1]}`;t&&(o+=`::${t}`),pi("CPU",o);return}r[i].includes("TRACE_FUNC")&&(a=!0)}},ot=e=>{(typeof je.trace>"u"?!je.wasm.trace:!je.trace)||Hi("BEGIN",e)},et=e=>{(typeof je.trace>"u"?!je.wasm.trace:!je.trace)||Hi("END",e)}}),Fp,Zy=q(()=>{zp(),Vp(),Gp(),Fp=class Hp{constructor(t){this.handler=t}async run(t,r,a){ot();let n={},i={};if(typeof t!="object"||t===null||t instanceof st||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let o=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof st)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");o=!1;for(let p of r){if(typeof p!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(p)===-1)throw new RangeError(`'fetches' contains invalid output name: ${p}.`);n[p]=null}if(typeof a=="object"&&a!==null)i=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else{let p=!1,f=Object.getOwnPropertyNames(r);for(let m of this.outputNames)if(f.indexOf(m)!==-1){let y=r[m];(y===null||y instanceof st)&&(p=!0,o=!1,n[m]=y)}if(p){if(typeof a=="object"&&a!==null)i=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else i=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let p of this.inputNames)if(typeof t[p]>"u")throw new Error(`input '${p}' is missing in 'feeds'.`);if(o)for(let p of this.outputNames)n[p]=null;let l=await this.handler.run(t,n,i),d={};for(let p in l)if(Object.hasOwnProperty.call(l,p)){let f=l[p];f instanceof st?d[p]=f:d[p]=new st(f.type,f.data,f.dims)}return et(),d}async release(){return this.handler.dispose()}static async create(t,r,a,n){ot();let i,o={};if(typeof t=="string"){if(i=t,typeof r=="object"&&r!==null)o=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(i=t,typeof r=="object"&&r!==null)o=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,m=0,y=t.byteLength;if(typeof r=="object"&&r!==null)o=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(y=t.byteLength-m,typeof a=="number"){if(y=a,!Number.isSafeInteger(y))throw new RangeError("'byteLength' must be an integer.");if(y<=0||m+y>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-m}].`);if(typeof n=="object"&&n!==null)o=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(typeof a<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");i=new Uint8Array(f,m,y)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[l,d]=await Ep(o),p=await l.createInferenceSessionHandler(i,d);return et(),new Hp(p)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}}}),jp,Xy=q(()=>{Zy(),jp=Fp}),Yy=q(()=>{}),Jy=q(()=>{}),e0=q(()=>{}),t0=q(()=>{}),r0={};Rr(r0,{InferenceSession:()=>jp,TRACE:()=>pi,TRACE_FUNC_BEGIN:()=>ot,TRACE_FUNC_END:()=>et,Tensor:()=>st,env:()=>ve,registerBackend:()=>ar});var tt=q(()=>{Vy(),Fy(),Xy(),Vp(),Yy(),Jy(),Gp(),e0(),t0()}),sn=q(()=>{}),Kp={};Rr(Kp,{default:()=>Qp});var ji,Ki,Qp,i0=q(()=>{var e;Jf(),Zt(),on(),ji="ort-wasm-proxy-worker",Ki=((e=globalThis.self)==null?void 0:e.name)===ji,Ki&&(self.onmessage=t=>{let{type:r,in:a}=t.data;try{switch(r){case"init-wasm":un(a.wasm).then(()=>{Tn(a).then(()=>{postMessage({type:r})},n=>{postMessage({type:r,err:n})})},n=>{postMessage({type:r,err:n})});break;case"init-ep":{let{epName:n,env:i}=a;Cn(i,n).then(()=>{postMessage({type:r})},o=>{postMessage({type:r,err:o})});break}case"copy-from":{let{buffer:n}=a,i=yi(n);postMessage({type:r,out:i});break}case"create":{let{model:n,options:i}=a;In(n,i).then(o=>{postMessage({type:r,out:o})},o=>{postMessage({type:r,err:o})});break}case"release":En(a),postMessage({type:r});break;case"run":{let{sessionId:n,inputIndices:i,inputs:o,outputIndices:l,options:d}=a;zn(n,i,o,l,new Array(l.length).fill(null),d).then(p=>{p.some(f=>f[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:p},On([...o,...p]))},p=>{postMessage({type:r,err:p})});break}case"end-profiling":An(a),postMessage({type:r});break;default:}}catch(n){postMessage({type:r,err:n})}}),Qp=Ki?null:t=>new Worker(t??Le,{type:"module",name:ji})}),Zp={};Rr(Zp,{default:()=>Xp});var Qi,Zi,Xp,jo,a0=q(()=>{var e,t;Zi=(Qi=import.meta.url,async function(r={}){var Go;var a,n,i=r,o=new Promise((s,u)=>{a=s,n=u}),l=typeof window=="object",d=typeof WorkerGlobalScope<"u",p=d&&((Go=self.name)==null?void 0:Go.startsWith("em-pthread"));i.mountExternalData=(s,u)=>{s.startsWith("./")&&(s=s.substring(2)),(i.Bd||(i.Bd=new Map)).set(s,u)},i.unmountExternalData=()=>{delete i.Bd};var f=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let m=()=>{let s=(c,h,g)=>(...x)=>{let I=it,A=h==null?void 0:h();x=c(...x);let R=h==null?void 0:h();return A!==R&&(c=R,g(A),h=g=null),it!=I?new Promise((W,H)=>{Ni={resolve:W,reject:H}}):x},u=c=>async(...h)=>{var g;try{if(i.Cd)throw Error("Session already started");let x=i.Cd={be:h[0],errors:[]},I=await c(...h);if(i.Cd!==x)throw Error("Session mismatch");(g=i.Dd)==null||g.flush();let A=x.errors;if(0<A.length){let R=await Promise.all(A);if(R=R.filter(W=>W),0<R.length)throw Error(R.join(`
`))}return I}finally{i.Cd=null}};i._OrtCreateSession=s(i._OrtCreateSession,()=>i._OrtCreateSession,c=>i._OrtCreateSession=c),i._OrtRun=u(s(i._OrtRun,()=>i._OrtRun,c=>i._OrtRun=c)),i._OrtRunWithBinding=u(s(i._OrtRunWithBinding,()=>i._OrtRunWithBinding,c=>i._OrtRunWithBinding=c)),i._OrtBindInput=s(i._OrtBindInput,()=>i._OrtBindInput,c=>i._OrtBindInput=c),m=void 0};i.jsepInit=(s,u)=>{if(m==null||m(),s==="webgpu"){[i.Dd,i.Rd,i.Vd,i.Hd,i.Ud,i.hc,i.Wd,i.Zd,i.Sd,i.Td,i.Xd]=u;let c=i.Dd;i.jsepRegisterBuffer=(h,g,x,I)=>c.registerBuffer(h,g,x,I),i.jsepGetBuffer=h=>c.getBuffer(h),i.jsepCreateDownloader=(h,g,x)=>c.createDownloader(h,g,x),i.jsepOnCreateSession=h=>{c.onCreateSession(h)},i.jsepOnReleaseSession=h=>{c.onReleaseSession(h)},i.jsepOnRunStart=h=>c.onRunStart(h),i.$d=(h,g)=>{c.upload(h,g)}}else if(s==="webnn"){[i.Dd,i.Yd,i.Id,i.jsepEnsureTensor,i.Jd,i.jsepDownloadTensor]=u,i.jsepReleaseTensorId=i.Id,i.jsepUploadTensor=i.Jd;let c=i.Dd;i.jsepOnRunStart=h=>c.onRunStart(h),i.jsepOnRunEnd=c.onRunEnd.bind(c),i.jsepRegisterMLContext=(h,g)=>{c.registerMLContext(h,g)},i.jsepOnReleaseSession=h=>{c.onReleaseSession(h)},i.jsepCreateMLTensorDownloader=(h,g)=>c.createMLTensorDownloader(h,g),i.jsepRegisterMLTensor=(h,g,x,I)=>c.registerMLTensor(h,g,x,I),i.jsepCreateMLContext=h=>c.createMLContext(h),i.jsepRegisterMLConstant=(h,g,x,I,A)=>c.registerMLConstant(h,g,x,I,A,i.Bd),i.jsepRegisterGraphInput=c.registerGraphInput.bind(c),i.jsepIsGraphInput=c.isGraphInput.bind(c),i.jsepCreateTemporaryTensor=c.createTemporaryTensor.bind(c)}};var y,_,w=Object.assign({},i),b=(s,u)=>{throw u},S="";(l||d)&&(d?S=self.location.href:typeof document<"u"&&document.currentScript&&(S=document.currentScript.src),Qi&&(S=Qi),S=S.startsWith("blob:")?"":S.slice(0,S.replace(/[?#].*/,"").lastIndexOf("/")+1),d&&(_=s=>{var u=new XMLHttpRequest;return u.open("GET",s,!1),u.responseType="arraybuffer",u.send(null),new Uint8Array(u.response)}),y=async s=>{if(me(s))return new Promise((c,h)=>{var g=new XMLHttpRequest;g.open("GET",s,!0),g.responseType="arraybuffer",g.onload=()=>{g.status==200||g.status==0&&g.response?c(g.response):h(g.status)},g.onerror=h,g.send(null)});var u=await fetch(s,{credentials:"same-origin"});if(u.ok)return u.arrayBuffer();throw Error(u.status+" : "+u.url)});var v=console.log.bind(console),$=console.error.bind(console),T=v,k=$;Object.assign(i,w),w=null;var C,E,z,M,U,F,ee,ne,Y,te,X,V,ie,he=i.wasmBinary,j=!1,me=s=>s.startsWith("file://");function B(){return C.buffer!=M.buffer&&be(),M}function L(){return C.buffer!=M.buffer&&be(),U}function fe(){return C.buffer!=M.buffer&&be(),F}function Se(){return C.buffer!=M.buffer&&be(),ee}function D(){return C.buffer!=M.buffer&&be(),ne}function ye(){return C.buffer!=M.buffer&&be(),Y}function Ge(){return C.buffer!=M.buffer&&be(),te}function Pe(){return C.buffer!=M.buffer&&be(),ie}if(p){let s=function(u){try{var c=u.data,h=c.yd;if(h==="load"){let g=[];self.onmessage=x=>g.push(x),self.startWorker=()=>{postMessage({yd:"loaded"});for(let x of g)s(x);self.onmessage=s};for(let x of c.Od)i[x]&&!i[x].proxy||(i[x]=(...I)=>{postMessage({yd:"callHandler",Nd:x,args:I})},x=="print"&&(T=i[x]),x=="printErr"&&(k=i[x]));C=c.he,be(),Ot(c.ie)}else if(h==="run"){vm(c.xd),Wi(c.xd,0,0,1,0,0),Gn(),Mi(c.xd),Ee||(Ps(),Ee=!0);try{xm(c.de,c.Fd)}catch(g){if(g!="unwind")throw g}}else c.target!=="setimmediate"&&(h==="checkMailbox"?Ee&&Dr():h&&(k(`worker: received unknown command ${h}`),k(c)))}catch(g){throw Us(),g}};var Ot,Ee=!1;k=function(...u){u=u.join(" "),console.error(u)},self.alert=function(...u){postMessage({yd:"alert",text:u.join(" "),fe:Fr()})},self.onunhandledrejection=u=>{throw u.reason||u},self.onmessage=s}function be(){var s=C.buffer;i.HEAP8=M=new Int8Array(s),i.HEAP16=F=new Int16Array(s),i.HEAPU8=U=new Uint8Array(s),i.HEAPU16=ee=new Uint16Array(s),i.HEAP32=ne=new Int32Array(s),i.HEAPU32=Y=new Uint32Array(s),i.HEAPF32=te=new Float32Array(s),i.HEAPF64=ie=new Float64Array(s),i.HEAP64=X=new BigInt64Array(s),i.HEAPU64=V=new BigUint64Array(s)}function gt(){p?startWorker(i):P.Bb()}p||(C=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),be());var pr,Rt=0,cr=null;function Dn(){if(--Rt==0&&cr){var s=cr;cr=null,s()}}function ut(s){throw k(s="Aborted("+s+")"),j=!0,s=new WebAssembly.RuntimeError(s+". Build with -sASSERTIONS for more info."),n(s),s}function Pn(){return{a:{Ta:$m,Va:bm,W:Sm,la:km,b:Cm,u:Im,R:Em,Za:zm,d:Am,pb:Kn,g:Tm,T:Xn,Ga:Yn,lb:es,nb:ts,Ha:rs,Ea:is,wb:as,Da:ns,pa:ss,mb:os,jb:us,Fa:ls,kb:ds,Ma:Om,za:Rm,eb:Mm,cb:Nm,ya:Pm,V:Um,N:Wm,db:Lm,ma:Km,fb:Qm,zb:Zm,hb:Xm,qb:Ym,ab:Jm,Aa:eg,yb:Mi,Ja:tg,S:rg,Wa:ig,$:sg,G:og,E:lg,m:Ai,H:dg,B:hg,X:fg,J:mg,v:gg,O:yg,D:_g,t:wg,A:bg,z:$g,w:vg,r:xg,tb:Sg,ub:kg,vb:Tg,rb:Ss,sb:ks,bb:Ts,Oa:Ig,La:zg,y:Ag,ja:Og,Ba:Rg,Ka:Eg,qa:Mg,Ia:Bg,ib:Ng,U:Cg,fa:Dg,Sa:Pg,gb:Ug,Qa:Wg,Pa:Lg,Ab:zs,Ca:As,ob:ki,aa:Os,oa:Rs,xb:Ms,na:Bs,$a:fy,ia:Cy,sa:Oy,ga:cy,da:by,ua:zy,p:dy,e:Kg,c:Hg,ea:_y,f:Qg,n:Xg,k:sy,Y:Jg,ka:oy,j:py,wa:yy,Ra:By,ca:ky,Ua:My,P:wy,K:ty,_:Sy,Q:hy,Z:Iy,x:ey,l:jg,va:xy,i:Fg,h:Yg,ra:Ry,ta:Ay,o:Zg,q:ry,s:ay,I:ny,C:ly,L:uy,xa:gy,_a:my,F:Ty,Ya:$y,ba:Ey,M:iy,Xa:vy,ha:Vg,a:C,Na:Si}}}var $i={1319426:()=>typeof wasmOffsetConverter<"u",1319483:(s,u,c,h,g)=>{if(i===void 0||!i.Bd)return 1;if((s=Ie(Number(s>>>0))).startsWith("./")&&(s=s.substring(2)),!(s=i.Bd.get(s)))return 2;if(u=Number(u>>>0),c=Number(c>>>0),h=Number(h>>>0),u+c>s.byteLength)return 3;try{let x=s.subarray(u,u+c);switch(g){case 0:L().set(x,h>>>0);break;case 1:i.$d(h,x);break;default:return 4}return 0}catch{return 4}},1320198:(s,u,c)=>{i.Jd(s,L().subarray(u>>>0,u+c>>>0))},1320261:()=>i.Yd(),1320302:s=>{i.Id(s)},1320338:()=>{i.Sd()},1320369:()=>{i.Td()},1320398:()=>{i.Xd()},1320423:s=>i.Rd(s),1320456:s=>i.Vd(s),1320488:(s,u,c)=>{i.Hd(Number(s),Number(u),Number(c),!0)},1320551:(s,u,c)=>{i.Hd(Number(s),Number(u),Number(c))},1320608:s=>{i.hc("Abs",s,void 0)},1320659:s=>{i.hc("Neg",s,void 0)},1320710:s=>{i.hc("Floor",s,void 0)},1320763:s=>{i.hc("Ceil",s,void 0)},1320815:s=>{i.hc("Reciprocal",s,void 0)},1320873:s=>{i.hc("Sqrt",s,void 0)},1320925:s=>{i.hc("Exp",s,void 0)},1320976:s=>{i.hc("Erf",s,void 0)},1321027:s=>{i.hc("Sigmoid",s,void 0)},1321082:(s,u,c)=>{i.hc("HardSigmoid",s,{alpha:u,beta:c})},1321161:s=>{i.hc("Log",s,void 0)},1321212:s=>{i.hc("Sin",s,void 0)},1321263:s=>{i.hc("Cos",s,void 0)},1321314:s=>{i.hc("Tan",s,void 0)},1321365:s=>{i.hc("Asin",s,void 0)},1321417:s=>{i.hc("Acos",s,void 0)},1321469:s=>{i.hc("Atan",s,void 0)},1321521:s=>{i.hc("Sinh",s,void 0)},1321573:s=>{i.hc("Cosh",s,void 0)},1321625:s=>{i.hc("Asinh",s,void 0)},1321678:s=>{i.hc("Acosh",s,void 0)},1321731:s=>{i.hc("Atanh",s,void 0)},1321784:s=>{i.hc("Tanh",s,void 0)},1321836:s=>{i.hc("Not",s,void 0)},1321887:(s,u,c)=>{i.hc("Clip",s,{min:u,max:c})},1321956:s=>{i.hc("Clip",s,void 0)},1322008:(s,u)=>{i.hc("Elu",s,{alpha:u})},1322066:s=>{i.hc("Gelu",s,void 0)},1322118:s=>{i.hc("Relu",s,void 0)},1322170:(s,u)=>{i.hc("LeakyRelu",s,{alpha:u})},1322234:(s,u)=>{i.hc("ThresholdedRelu",s,{alpha:u})},1322304:(s,u)=>{i.hc("Cast",s,{to:u})},1322362:s=>{i.hc("Add",s,void 0)},1322413:s=>{i.hc("Sub",s,void 0)},1322464:s=>{i.hc("Mul",s,void 0)},1322515:s=>{i.hc("Div",s,void 0)},1322566:s=>{i.hc("Pow",s,void 0)},1322617:s=>{i.hc("Equal",s,void 0)},1322670:s=>{i.hc("Greater",s,void 0)},1322725:s=>{i.hc("GreaterOrEqual",s,void 0)},1322787:s=>{i.hc("Less",s,void 0)},1322839:s=>{i.hc("LessOrEqual",s,void 0)},1322898:(s,u,c,h,g)=>{i.hc("ReduceMean",s,{keepDims:!!u,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1323073:(s,u,c,h,g)=>{i.hc("ReduceMax",s,{keepDims:!!u,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1323247:(s,u,c,h,g)=>{i.hc("ReduceMin",s,{keepDims:!!u,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1323421:(s,u,c,h,g)=>{i.hc("ReduceProd",s,{keepDims:!!u,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1323596:(s,u,c,h,g)=>{i.hc("ReduceSum",s,{keepDims:!!u,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1323770:(s,u,c,h,g)=>{i.hc("ReduceL1",s,{keepDims:!!u,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1323943:(s,u,c,h,g)=>{i.hc("ReduceL2",s,{keepDims:!!u,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1324116:(s,u,c,h,g)=>{i.hc("ReduceLogSum",s,{keepDims:!!u,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1324293:(s,u,c,h,g)=>{i.hc("ReduceSumSquare",s,{keepDims:!!u,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1324473:(s,u,c,h,g)=>{i.hc("ReduceLogSumExp",s,{keepDims:!!u,noopWithEmptyAxes:!!c,axes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1324653:s=>{i.hc("Where",s,void 0)},1324706:(s,u,c)=>{i.hc("Transpose",s,{perm:u?Array.from(D().subarray(Number(u)>>>0,Number(c)>>>0)):[]})},1324830:(s,u,c,h)=>{i.hc("DepthToSpace",s,{blocksize:u,mode:Ie(c),format:h?"NHWC":"NCHW"})},1324963:(s,u,c,h)=>{i.hc("DepthToSpace",s,{blocksize:u,mode:Ie(c),format:h?"NHWC":"NCHW"})},1325096:(s,u,c,h,g,x,I,A,R,W,H,J,le,xe,He)=>{i.hc("ConvTranspose",s,{format:R?"NHWC":"NCHW",autoPad:u,dilations:[c],group:h,kernelShape:[g],pads:[x,I],strides:[A],wIsConst:()=>!!B()[W>>>0],outputPadding:H?Array.from(D().subarray(Number(H)>>>0,Number(J)>>>0)):[],outputShape:le?Array.from(D().subarray(Number(le)>>>0,Number(xe)>>>0)):[],activation:Ie(He)})},1325529:(s,u,c,h,g,x,I,A,R,W,H,J,le,xe)=>{i.hc("ConvTranspose",s,{format:A?"NHWC":"NCHW",autoPad:u,dilations:Array.from(D().subarray(Number(c)>>>0,2+(Number(c)>>>0)>>>0)),group:h,kernelShape:Array.from(D().subarray(Number(g)>>>0,2+(Number(g)>>>0)>>>0)),pads:Array.from(D().subarray(Number(x)>>>0,4+(Number(x)>>>0)>>>0)),strides:Array.from(D().subarray(Number(I)>>>0,2+(Number(I)>>>0)>>>0)),wIsConst:()=>!!B()[R>>>0],outputPadding:W?Array.from(D().subarray(Number(W)>>>0,Number(H)>>>0)):[],outputShape:J?Array.from(D().subarray(Number(J)>>>0,Number(le)>>>0)):[],activation:Ie(xe)})},1326190:(s,u,c,h,g,x,I,A,R,W,H,J,le,xe,He)=>{i.hc("ConvTranspose",s,{format:R?"NHWC":"NCHW",autoPad:u,dilations:[c],group:h,kernelShape:[g],pads:[x,I],strides:[A],wIsConst:()=>!!B()[W>>>0],outputPadding:H?Array.from(D().subarray(Number(H)>>>0,Number(J)>>>0)):[],outputShape:le?Array.from(D().subarray(Number(le)>>>0,Number(xe)>>>0)):[],activation:Ie(He)})},1326623:(s,u,c,h,g,x,I,A,R,W,H,J,le,xe)=>{i.hc("ConvTranspose",s,{format:A?"NHWC":"NCHW",autoPad:u,dilations:Array.from(D().subarray(Number(c)>>>0,2+(Number(c)>>>0)>>>0)),group:h,kernelShape:Array.from(D().subarray(Number(g)>>>0,2+(Number(g)>>>0)>>>0)),pads:Array.from(D().subarray(Number(x)>>>0,4+(Number(x)>>>0)>>>0)),strides:Array.from(D().subarray(Number(I)>>>0,2+(Number(I)>>>0)>>>0)),wIsConst:()=>!!B()[R>>>0],outputPadding:W?Array.from(D().subarray(Number(W)>>>0,Number(H)>>>0)):[],outputShape:J?Array.from(D().subarray(Number(J)>>>0,Number(le)>>>0)):[],activation:Ie(xe)})},1327284:(s,u)=>{i.hc("GlobalAveragePool",s,{format:u?"NHWC":"NCHW"})},1327375:(s,u,c,h,g,x,I,A,R,W,H,J,le,xe)=>{i.hc("AveragePool",s,{format:xe?"NHWC":"NCHW",auto_pad:u,ceil_mode:c,count_include_pad:h,storage_order:g,dilations:x?Array.from(D().subarray(Number(x)>>>0,Number(I)>>>0)):[],kernel_shape:A?Array.from(D().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:W?Array.from(D().subarray(Number(W)>>>0,Number(H)>>>0)):[],strides:J?Array.from(D().subarray(Number(J)>>>0,Number(le)>>>0)):[]})},1327854:(s,u)=>{i.hc("GlobalAveragePool",s,{format:u?"NHWC":"NCHW"})},1327945:(s,u,c,h,g,x,I,A,R,W,H,J,le,xe)=>{i.hc("AveragePool",s,{format:xe?"NHWC":"NCHW",auto_pad:u,ceil_mode:c,count_include_pad:h,storage_order:g,dilations:x?Array.from(D().subarray(Number(x)>>>0,Number(I)>>>0)):[],kernel_shape:A?Array.from(D().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:W?Array.from(D().subarray(Number(W)>>>0,Number(H)>>>0)):[],strides:J?Array.from(D().subarray(Number(J)>>>0,Number(le)>>>0)):[]})},1328424:(s,u)=>{i.hc("GlobalMaxPool",s,{format:u?"NHWC":"NCHW"})},1328511:(s,u,c,h,g,x,I,A,R,W,H,J,le,xe)=>{i.hc("MaxPool",s,{format:xe?"NHWC":"NCHW",auto_pad:u,ceil_mode:c,count_include_pad:h,storage_order:g,dilations:x?Array.from(D().subarray(Number(x)>>>0,Number(I)>>>0)):[],kernel_shape:A?Array.from(D().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:W?Array.from(D().subarray(Number(W)>>>0,Number(H)>>>0)):[],strides:J?Array.from(D().subarray(Number(J)>>>0,Number(le)>>>0)):[]})},1328986:(s,u)=>{i.hc("GlobalMaxPool",s,{format:u?"NHWC":"NCHW"})},1329073:(s,u,c,h,g,x,I,A,R,W,H,J,le,xe)=>{i.hc("MaxPool",s,{format:xe?"NHWC":"NCHW",auto_pad:u,ceil_mode:c,count_include_pad:h,storage_order:g,dilations:x?Array.from(D().subarray(Number(x)>>>0,Number(I)>>>0)):[],kernel_shape:A?Array.from(D().subarray(Number(A)>>>0,Number(R)>>>0)):[],pads:W?Array.from(D().subarray(Number(W)>>>0,Number(H)>>>0)):[],strides:J?Array.from(D().subarray(Number(J)>>>0,Number(le)>>>0)):[]})},1329548:(s,u,c,h,g)=>{i.hc("Gemm",s,{alpha:u,beta:c,transA:h,transB:g})},1329652:s=>{i.hc("MatMul",s,void 0)},1329706:(s,u,c,h)=>{i.hc("ArgMax",s,{keepDims:!!u,selectLastIndex:!!c,axis:h})},1329814:(s,u,c,h)=>{i.hc("ArgMin",s,{keepDims:!!u,selectLastIndex:!!c,axis:h})},1329922:(s,u)=>{i.hc("Softmax",s,{axis:u})},1329985:(s,u)=>{i.hc("Concat",s,{axis:u})},1330045:(s,u,c,h,g)=>{i.hc("Split",s,{axis:u,numOutputs:c,splitSizes:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1330201:s=>{i.hc("Expand",s,void 0)},1330255:(s,u)=>{i.hc("Gather",s,{axis:Number(u)})},1330326:(s,u)=>{i.hc("GatherElements",s,{axis:Number(u)})},1330405:(s,u)=>{i.hc("GatherND",s,{batch_dims:Number(u)})},1330484:(s,u,c,h,g,x,I,A,R,W,H)=>{i.hc("Resize",s,{antialias:u,axes:c?Array.from(D().subarray(Number(c)>>>0,Number(h)>>>0)):[],coordinateTransformMode:Ie(g),cubicCoeffA:x,excludeOutside:I,extrapolationValue:A,keepAspectRatioPolicy:Ie(R),mode:Ie(W),nearestMode:Ie(H)})},1330846:(s,u,c,h,g,x,I)=>{i.hc("Slice",s,{starts:u?Array.from(D().subarray(Number(u)>>>0,Number(c)>>>0)):[],ends:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[],axes:x?Array.from(D().subarray(Number(x)>>>0,Number(I)>>>0)):[]})},1331110:s=>{i.hc("Tile",s,void 0)},1331162:(s,u,c)=>{i.hc("InstanceNormalization",s,{epsilon:u,format:c?"NHWC":"NCHW"})},1331276:(s,u,c)=>{i.hc("InstanceNormalization",s,{epsilon:u,format:c?"NHWC":"NCHW"})},1331390:s=>{i.hc("Range",s,void 0)},1331443:(s,u)=>{i.hc("Einsum",s,{equation:Ie(u)})},1331524:(s,u,c,h,g)=>{i.hc("Pad",s,{mode:u,value:c,pads:h?Array.from(D().subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1331667:(s,u,c,h,g,x)=>{i.hc("BatchNormalization",s,{epsilon:u,momentum:c,spatial:!!g,trainingMode:!!h,format:x?"NHWC":"NCHW"})},1331836:(s,u,c,h,g,x)=>{i.hc("BatchNormalization",s,{epsilon:u,momentum:c,spatial:!!g,trainingMode:!!h,format:x?"NHWC":"NCHW"})},1332005:(s,u,c)=>{i.hc("CumSum",s,{exclusive:Number(u),reverse:Number(c)})},1332102:(s,u,c)=>{i.hc("DequantizeLinear",s,{axis:u,blockSize:c})},1332192:(s,u,c,h,g)=>{i.hc("GridSample",s,{align_corners:u,mode:Ie(c),padding_mode:Ie(h),format:g?"NHWC":"NCHW"})},1332362:(s,u,c,h,g)=>{i.hc("GridSample",s,{align_corners:u,mode:Ie(c),padding_mode:Ie(h),format:g?"NHWC":"NCHW"})},1332532:(s,u)=>{i.hc("ScatterND",s,{reduction:Ie(u)})},1332617:(s,u,c,h,g,x,I,A,R)=>{i.hc("Attention",s,{numHeads:u,isUnidirectional:c,maskFilterValue:h,scale:g,doRotary:x,qkvHiddenSizes:I?Array.from(D().subarray(Number(A)>>>0,Number(A)+I>>>0)):[],pastPresentShareBuffer:!!R})},1332889:s=>{i.hc("BiasAdd",s,void 0)},1332944:s=>{i.hc("BiasSplitGelu",s,void 0)},1333005:s=>{i.hc("FastGelu",s,void 0)},1333061:(s,u,c,h,g,x,I,A,R,W,H,J,le,xe,He,yr)=>{i.hc("Conv",s,{format:J?"NHWC":"NCHW",auto_pad:u,dilations:c?Array.from(D().subarray(Number(c)>>>0,Number(h)>>>0)):[],group:g,kernel_shape:x?Array.from(D().subarray(Number(x)>>>0,Number(I)>>>0)):[],pads:A?Array.from(D().subarray(Number(A)>>>0,Number(R)>>>0)):[],strides:W?Array.from(D().subarray(Number(W)>>>0,Number(H)>>>0)):[],w_is_const:()=>!!B()[Number(le)>>>0],activation:Ie(xe),activation_params:He?Array.from(Ge().subarray(Number(He)>>>0,Number(yr)>>>0)):[]})},1333645:s=>{i.hc("Gelu",s,void 0)},1333697:(s,u,c,h,g,x,I,A,R)=>{i.hc("GroupQueryAttention",s,{numHeads:u,kvNumHeads:c,scale:h,softcap:g,doRotary:x,rotaryInterleaved:I,smoothSoftmax:A,localWindowSize:R})},1333914:(s,u,c,h)=>{i.hc("LayerNormalization",s,{axis:u,epsilon:c,simplified:!!h})},1334025:(s,u,c,h)=>{i.hc("LayerNormalization",s,{axis:u,epsilon:c,simplified:!!h})},1334136:(s,u,c,h,g,x)=>{i.hc("MatMulNBits",s,{k:u,n:c,accuracyLevel:h,bits:g,blockSize:x})},1334263:(s,u,c,h,g,x)=>{i.hc("MultiHeadAttention",s,{numHeads:u,isUnidirectional:c,maskFilterValue:h,scale:g,doRotary:x})},1334422:(s,u)=>{i.hc("QuickGelu",s,{alpha:u})},1334486:(s,u,c,h,g)=>{i.hc("RotaryEmbedding",s,{interleaved:!!u,numHeads:c,rotaryEmbeddingDim:h,scale:g})},1334625:(s,u,c)=>{i.hc("SkipLayerNormalization",s,{epsilon:u,simplified:!!c})},1334727:(s,u,c)=>{i.hc("SkipLayerNormalization",s,{epsilon:u,simplified:!!c})},1334829:(s,u,c,h)=>{i.hc("GatherBlockQuantized",s,{gatherAxis:u,quantizeAxis:c,blockSize:h})},1334950:s=>{i.Wd(s)},1334984:(s,u)=>i.Zd(Number(s),Number(u),i.Cd.be,i.Cd.errors)};function bm(s,u,c){return _s(async()=>{await i.Ud(Number(s),Number(u),Number(c))})}function $m(){return typeof wasmOffsetConverter<"u"}class vi{constructor(u){Fo(this,"name","ExitStatus");this.message=`Program terminated with exit(${u})`,this.status=u}}var Un=s=>{s.terminate(),s.onmessage=()=>{}},xi=[],Wn=s=>{_t.length==0&&(Hn(),Fn(_t[0]));var u=_t.pop();if(!u)return 6;hr.push(u),Mt[s.xd]=u,u.xd=s.xd;var c={yd:"run",de:s.ce,Fd:s.Fd,xd:s.xd};return u.postMessage(c,s.Ld),0},yt=0,ke=(s,u,...c)=>{for(var h=2*c.length,g=oe(),x=qi(8*h),I=x>>>3,A=0;A<c.length;A++){var R=c[A];typeof R=="bigint"?(X[I+2*A]=1n,X[I+2*A+1]=R):(X[I+2*A]=0n,Pe()[I+2*A+1>>>0]=R)}return s=Ws(s,0,h,x,u),se(g),s};function Si(s){if(p)return ke(0,1,s);if(z=s,!(0<yt)){for(var u of hr)Un(u);for(u of _t)Un(u);_t=[],hr=[],Mt={},j=!0}b(0,new vi(s))}function Ln(s){if(p)return ke(1,0,s);ki(s)}var ki=s=>{if(z=s,p)throw Ln(s),"unwind";Si(s)},_t=[],hr=[],qn=[],Mt={},Vn=s=>{var u=s.xd;delete Mt[u],_t.push(s),hr.splice(hr.indexOf(s),1),s.xd=0,Ls(u)};function Gn(){qn.forEach(s=>s())}var Fn=s=>new Promise(u=>{s.onmessage=g=>{var x=(g=g.data).yd;if(g.Ed&&g.Ed!=Fr()){var I=Mt[g.Ed];I?I.postMessage(g,g.Ld):k(`Internal error! Worker sent a message "${x}" to target pthread ${g.Ed}, but that thread no longer exists!`)}else x==="checkMailbox"?Dr():x==="spawnThread"?Wn(g):x==="cleanupThread"?Vn(Mt[g.ee]):x==="loaded"?(s.loaded=!0,u(s)):x==="alert"?alert(`Thread ${g.fe}: ${g.text}`):g.target==="setimmediate"?s.postMessage(g):x==="callHandler"?i[g.Nd](...g.args):x&&k(`worker sent an unknown command ${x}`)},s.onerror=g=>{throw k(`worker sent an error! ${g.filename}:${g.lineno}: ${g.message}`),g};var c,h=[];for(c of[])i.propertyIsEnumerable(c)&&h.push(c);s.postMessage({yd:"load",Od:h,he:C,ie:E})});function Hn(){var s=new Worker(import.meta.url.startsWith("file:")?new URL(""+new URL("ort.webgpu.bundle.min-CEayb2S6.mjs",import.meta.url).href,import.meta.url):new URL(import.meta.url),{type:"module",workerData:"em-pthread",name:"em-pthread"});_t.push(s)}var vm=s=>{be();var u=ye()[s+52>>>2>>>0];s=ye()[s+56>>>2>>>0],Gs(u,u-s),se(u)},xm=(s,u)=>{yt=0,s=Vi(s,u),0<yt?z=s:Li(s)},Nr=[];function Sm(s){var u=new Ti(s>>>=0);if(B()[u.wd+12>>>0]==0){var c=1;B()[u.wd+12>>>0]=c}return c=0,B()[u.wd+13>>>0]=c,Nr.push(u),Hs(s),Ks(s)}var Jt=0,km=()=>{ue(0,0);var s=Nr.pop();Fs(s.Gd),Jt=0};class Ti{constructor(u){this.Gd=u,this.wd=u-24}}function Tm(s){throw Jt||(Jt=s>>>0),Jt}var Ci=s=>{var u=Jt;if(!u)return gr(0),0;var c=new Ti(u);ye()[c.wd+16>>>2>>>0]=u;var h=ye()[c.wd+4>>>2>>>0];if(!h)return gr(0),u;for(var g of s){if(g===0||g===h)break;if(js(g,h,c.wd+16))return gr(g),u}return gr(h),u};function Cm(){return Ci([])}function Im(s){return Ci([s>>>0])}function Em(s,u){return Ci([s>>>0,u>>>0])}var zm=()=>{var s=Nr.pop();s||ut("no exception to throw");var u=s.Gd;if(B()[s.wd+13>>>0]==0){Nr.push(s);var c=1;B()[s.wd+13>>>0]=c,c=0,B()[s.wd+12>>>0]=c}throw Jt=u};function Am(s,u,c){var h=new Ti(s>>>=0);throw u>>>=0,c>>>=0,ye()[h.wd+16>>>2>>>0]=0,ye()[h.wd+4>>>2>>>0]=u,ye()[h.wd+8>>>2>>>0]=c,Jt=s}function jn(s,u,c,h){return p?ke(2,1,s,u,c,h):Kn(s,u,c,h)}function Kn(s,u,c,h){if(s>>>=0,c>>>=0,h>>>=0,f===void 0)return 6;var g=[];return p&&g.length===0?jn(s,u>>>=0,c,h):(s={ce:c,xd:s,Fd:h,Ld:g},p?(s.yd="spawnThread",postMessage(s,g),0):Wn(s))}var Qn=typeof TextDecoder<"u"?new TextDecoder:void 0,Zn=(s,u=0,c=NaN)=>{var h=(u>>>=0)+c;for(c=u;s[c]&&!(c>=h);)++c;if(16<c-u&&s.buffer&&Qn)return Qn.decode(s.buffer instanceof ArrayBuffer?s.subarray(u,c):s.slice(u,c));for(h="";u<c;){var g=s[u++];if(128&g){var x=63&s[u++];if((224&g)==192)h+=String.fromCharCode((31&g)<<6|x);else{var I=63&s[u++];65536>(g=(240&g)==224?(15&g)<<12|x<<6|I:(7&g)<<18|x<<12|I<<6|63&s[u++])?h+=String.fromCharCode(g):(g-=65536,h+=String.fromCharCode(55296|g>>10,56320|1023&g))}}else h+=String.fromCharCode(g)}return h},Ie=(s,u)=>(s>>>=0)?Zn(L(),s,u):"";function Xn(s,u,c){return p?ke(3,1,s,u,c):0}function Yn(s,u){if(p)return ke(4,1,s,u)}var Jn=s=>{for(var u=0,c=0;c<s.length;++c){var h=s.charCodeAt(c);127>=h?u++:2047>=h?u+=2:55296<=h&&57343>=h?(u+=4,++c):u+=3}return u},er=(s,u,c)=>{var h=L();if(u>>>=0,0<c){var g=u;c=u+c-1;for(var x=0;x<s.length;++x){var I=s.charCodeAt(x);if(55296<=I&&57343>=I&&(I=65536+((1023&I)<<10)|1023&s.charCodeAt(++x)),127>=I){if(u>=c)break;h[u++>>>0]=I}else{if(2047>=I){if(u+1>=c)break;h[u++>>>0]=192|I>>6}else{if(65535>=I){if(u+2>=c)break;h[u++>>>0]=224|I>>12}else{if(u+3>=c)break;h[u++>>>0]=240|I>>18,h[u++>>>0]=128|I>>12&63}h[u++>>>0]=128|I>>6&63}h[u++>>>0]=128|63&I}}h[u>>>0]=0,s=u-g}else s=0;return s};function es(s,u){if(p)return ke(5,1,s,u)}function ts(s,u,c){if(p)return ke(6,1,s,u,c)}function rs(s,u,c){return p?ke(7,1,s,u,c):0}function is(s,u){if(p)return ke(8,1,s,u)}function as(s,u,c){if(p)return ke(9,1,s,u,c)}function ns(s,u,c,h){if(p)return ke(10,1,s,u,c,h)}function ss(s,u,c,h){if(p)return ke(11,1,s,u,c,h)}function os(s,u,c,h){if(p)return ke(12,1,s,u,c,h)}function us(s){if(p)return ke(13,1,s)}function ls(s,u){if(p)return ke(14,1,s,u)}function ds(s,u,c){if(p)return ke(15,1,s,u,c)}var ps,wt,Om=()=>ut(""),rt=s=>{for(var u="";L()[s>>>0];)u+=ps[L()[s++>>>0]];return u},Ii={},Ei={};function lt(s,u,c={}){return(function(h,g,x={}){var I=g.name;if(!h)throw new wt(`type "${I}" must have a positive integer typeid pointer`);if(Ei.hasOwnProperty(h)){if(x.Pd)return;throw new wt(`Cannot register type '${I}' twice`)}Ei[h]=g,Ii.hasOwnProperty(h)&&(g=Ii[h],delete Ii[h],g.forEach(A=>A()))})(s,u,c)}var cs=(s,u,c)=>{switch(u){case 1:return c?h=>B()[h>>>0]:h=>L()[h>>>0];case 2:return c?h=>fe()[h>>>1>>>0]:h=>Se()[h>>>1>>>0];case 4:return c?h=>D()[h>>>2>>>0]:h=>ye()[h>>>2>>>0];case 8:return c?h=>X[h>>>3]:h=>V[h>>>3];default:throw new TypeError(`invalid integer width (${u}): ${s}`)}};function Rm(s,u,c){c>>>=0,lt(s>>>=0,{name:u=rt(u>>>0),fromWireType:h=>h,toWireType:function(h,g){if(typeof g!="bigint"&&typeof g!="number")throw g=g===null?"null":(h=typeof g)=="object"||h==="array"||h==="function"?g.toString():""+g,new TypeError(`Cannot convert "${g}" to ${this.name}`);return typeof g=="number"&&(g=BigInt(g)),g},zd:bt,readValueFromPointer:cs(u,c,u.indexOf("u")==-1),Ad:null})}var bt=8;function Mm(s,u,c,h){lt(s>>>=0,{name:u=rt(u>>>0),fromWireType:function(g){return!!g},toWireType:function(g,x){return x?c:h},zd:bt,readValueFromPointer:function(g){return this.fromWireType(L()[g>>>0])},Ad:null})}var zi=[],dt=[];function Ai(s){9<(s>>>=0)&&--dt[s+1]==0&&(dt[s]=void 0,zi.push(s))}var We=s=>{if(!s)throw new wt("Cannot use deleted val. handle = "+s);return dt[s]},Fe=s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let u=zi.pop()||dt.length;return dt[u]=s,dt[u+1]=1,u}};function Oi(s){return this.fromWireType(ye()[s>>>2>>>0])}var Bm={name:"emscripten::val",fromWireType:s=>{var u=We(s);return Ai(s),u},toWireType:(s,u)=>Fe(u),zd:bt,readValueFromPointer:Oi,Ad:null};function Nm(s){return lt(s>>>0,Bm)}var Dm=(s,u)=>{switch(u){case 4:return function(c){return this.fromWireType(Ge()[c>>>2>>>0])};case 8:return function(c){return this.fromWireType(Pe()[c>>>3>>>0])};default:throw new TypeError(`invalid float width (${u}): ${s}`)}};function Pm(s,u,c){c>>>=0,lt(s>>>=0,{name:u=rt(u>>>0),fromWireType:h=>h,toWireType:(h,g)=>g,zd:bt,readValueFromPointer:Dm(u,c),Ad:null})}function Um(s,u,c,h,g){if(s>>>=0,c>>>=0,u=rt(u>>>0),g===-1&&(g=4294967295),g=A=>A,h===0){var x=32-8*c;g=A=>A<<x>>>x}var I=u.includes("unsigned")?function(A,R){return R>>>0}:function(A,R){return R};lt(s,{name:u,fromWireType:g,toWireType:I,zd:bt,readValueFromPointer:cs(u,c,h!==0),Ad:null})}function Wm(s,u,c){function h(x){var I=ye()[x>>>2>>>0];return x=ye()[x+4>>>2>>>0],new g(B().buffer,x,I)}var g=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][u];lt(s>>>=0,{name:c=rt(c>>>0),fromWireType:h,zd:bt,readValueFromPointer:h},{Pd:!0})}function Lm(s,u){lt(s>>>=0,{name:u=rt(u>>>0),fromWireType:function(c){for(var h,g=ye()[c>>>2>>>0],x=c+4,I=x,A=0;A<=g;++A){var R=x+A;A!=g&&L()[R>>>0]!=0||(I=Ie(I,R-I),h===void 0?h=I:(h+="\0",h+=I),I=R+1)}return at(c),h},toWireType:function(c,h){h instanceof ArrayBuffer&&(h=new Uint8Array(h));var g=typeof h=="string";if(!(g||h instanceof Uint8Array||h instanceof Uint8ClampedArray||h instanceof Int8Array))throw new wt("Cannot pass non-string to std::string");var x=g?Jn(h):h.length,I=Hr(4+x+1),A=I+4;if(ye()[I>>>2>>>0]=x,g)er(h,A,x+1);else if(g)for(g=0;g<x;++g){var R=h.charCodeAt(g);if(255<R)throw at(I),new wt("String has UTF-16 code units that do not fit in 8 bits");L()[A+g>>>0]=R}else for(g=0;g<x;++g)L()[A+g>>>0]=h[g];return c!==null&&c.push(at,I),I},zd:bt,readValueFromPointer:Oi,Ad(c){at(c)}})}var hs=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,qm=(s,u)=>{for(var c=s>>1,h=c+u/2;!(c>=h)&&Se()[c>>>0];)++c;if(32<(c<<=1)-s&&hs)return hs.decode(L().slice(s,c));for(c="",h=0;!(h>=u/2);++h){var g=fe()[s+2*h>>>1>>>0];if(g==0)break;c+=String.fromCharCode(g)}return c},Vm=(s,u,c)=>{if(c??(c=2147483647),2>c)return 0;var h=u;c=(c-=2)<2*s.length?c/2:s.length;for(var g=0;g<c;++g){var x=s.charCodeAt(g);fe()[u>>>1>>>0]=x,u+=2}return fe()[u>>>1>>>0]=0,u-h},Gm=s=>2*s.length,Fm=(s,u)=>{for(var c=0,h="";!(c>=u/4);){var g=D()[s+4*c>>>2>>>0];if(g==0)break;++c,65536<=g?(g-=65536,h+=String.fromCharCode(55296|g>>10,56320|1023&g)):h+=String.fromCharCode(g)}return h},Hm=(s,u,c)=>{if(u>>>=0,c??(c=2147483647),4>c)return 0;var h=u;c=h+c-4;for(var g=0;g<s.length;++g){var x=s.charCodeAt(g);if(55296<=x&&57343>=x&&(x=65536+((1023&x)<<10)|1023&s.charCodeAt(++g)),D()[u>>>2>>>0]=x,(u+=4)+4>c)break}return D()[u>>>2>>>0]=0,u-h},jm=s=>{for(var u=0,c=0;c<s.length;++c){var h=s.charCodeAt(c);55296<=h&&57343>=h&&++c,u+=4}return u};function Km(s,u,c){if(s>>>=0,u>>>=0,c=rt(c>>>=0),u===2)var h=qm,g=Vm,x=Gm,I=A=>Se()[A>>>1>>>0];else u===4&&(h=Fm,g=Hm,x=jm,I=A=>ye()[A>>>2>>>0]);lt(s,{name:c,fromWireType:A=>{for(var R,W=ye()[A>>>2>>>0],H=A+4,J=0;J<=W;++J){var le=A+4+J*u;J!=W&&I(le)!=0||(H=h(H,le-H),R===void 0?R=H:(R+="\0",R+=H),H=le+u)}return at(A),R},toWireType:(A,R)=>{if(typeof R!="string")throw new wt(`Cannot pass non-string to C++ string type ${c}`);var W=x(R),H=Hr(4+W+u);return ye()[H>>>2>>>0]=W/u,g(R,H+4,W+u),A!==null&&A.push(at,H),H},zd:bt,readValueFromPointer:Oi,Ad(A){at(A)}})}function Qm(s,u){lt(s>>>=0,{Qd:!0,name:u=rt(u>>>0),zd:0,fromWireType:()=>{},toWireType:()=>{}})}function Zm(s){Wi(s>>>0,!d,1,!l,131072,!1),Gn()}var Ri=s=>{if(!j)try{if(s(),!(0<yt))try{p?Li(z):ki(z)}catch(u){u instanceof vi||u=="unwind"||b(0,u)}}catch(u){u instanceof vi||u=="unwind"||b(0,u)}};function Mi(s){s>>>=0,typeof Atomics.ge=="function"&&(Atomics.ge(D(),s>>>2,s).value.then(Dr),s+=128,Atomics.store(D(),s>>>2,1))}var Dr=()=>{var s=Fr();s&&(Mi(s),Ri(Vs))};function Xm(s,u){(s>>>=0)==u>>>0?setTimeout(Dr):p?postMessage({Ed:s,yd:"checkMailbox"}):(s=Mt[s])&&s.postMessage({yd:"checkMailbox"})}var Bi=[];function Ym(s,u,c,h,g){for(u>>>=0,h/=2,Bi.length=h,c=g>>>0>>>3,g=0;g<h;g++)Bi[g]=X[c+2*g]?X[c+2*g+1]:Pe()[c+2*g+1>>>0];return(u?$i[u]:Gg[s])(...Bi)}var Jm=()=>{yt=0};function eg(s){s>>>=0,p?postMessage({yd:"cleanupThread",ee:s}):Vn(Mt[s])}function tg(s){}var Pr=(s,u)=>{var c=Ei[s];if(c===void 0)throw s=Ds(s),c=rt(s),at(s),new wt(`${u} has unknown type ${c}`);return c},fs=(s,u,c)=>{var h=[];return s=s.toWireType(h,c),h.length&&(ye()[u>>>2>>>0]=Fe(h)),s};function rg(s,u,c){return u>>>=0,c>>>=0,s=We(s>>>0),u=Pr(u,"emval::as"),fs(u,c,s)}function ig(s,u){return u>>>=0,s=We(s>>>0),(u=Pr(u,"emval::as")).toWireType(null,s)}var Ur=s=>{try{s()}catch(u){ut(u)}},$t=0,it=null,ms=0,Wr=[],gs={},ys={},ag=0,Ni=null,ng=[];function _s(s){return(function(u){if(!j){if($t===0){var c=!1,h=!1;u((g=0)=>{if(!j&&(ms=g,c=!0,h)){$t=2,Ur(()=>qo(it)),typeof MainLoop<"u"&&MainLoop.Md&&MainLoop.resume(),g=!1;try{var x=(function(){var R=D()[it+8>>>2>>>0];return R=P[ys[R]],--yt,R()})()}catch(R){x=R,g=!0}var I=!1;if(!it){var A=Ni;A&&(Ni=null,(g?A.reject:A.resolve)(x),I=!0)}if(g&&!I)throw x}}),h=!0,c||($t=1,it=(function(){var g=Hr(65548),x=g+12;ye()[g>>>2>>>0]=x,ye()[g+4>>>2>>>0]=x+65536,x=Wr[0];var I=gs[x];return I===void 0&&(I=ag++,gs[x]=I,ys[I]=x),x=I,D()[g+8>>>2>>>0]=x,g})(),typeof MainLoop<"u"&&MainLoop.Md&&MainLoop.pause(),Ur(()=>Wo(it)))}else $t===2?($t=0,Ur(Vo),at(it),it=null,ng.forEach(Ri)):ut(`invalid state: ${$t}`);return ms}})(u=>{s().then(u)})}function sg(s){return s>>>=0,_s(async()=>{var u=await We(s);return Fe(u)})}var Lr=[];function og(s,u,c,h){return c>>>=0,h>>>=0,(s=Lr[s>>>0])(null,u=We(u>>>0),c,h)}var ug={},qr=s=>{var u=ug[s];return u===void 0?rt(s):u};function lg(s,u,c,h,g){return c>>>=0,h>>>=0,g>>>=0,(s=Lr[s>>>0])(u=We(u>>>0),u[c=qr(c)],h,g)}var ws=()=>typeof globalThis=="object"?globalThis:Function("return this")();function dg(s){return(s>>>=0)==0?Fe(ws()):(s=qr(s),Fe(ws()[s]))}var pg=s=>{var u=Lr.length;return Lr.push(s),u},cg=(s,u)=>{for(var c=Array(s),h=0;h<s;++h)c[h]=Pr(ye()[u+4*h>>>2>>>0],"parameter "+h);return c},bs=(s,u)=>Object.defineProperty(u,"name",{value:s});function hg(s,u,c){var h=(u=cg(s,u>>>0)).shift();s--;var g=`return function (obj, func, destructorsRef, args) {
`,x=0,I=[];c===0&&I.push("obj");for(var A=["retType"],R=[h],W=0;W<s;++W)I.push("arg"+W),A.push("argType"+W),R.push(u[W]),g+=`  var arg${W} = argType${W}.readValueFromPointer(args${x?"+"+x:""});
`,x+=u[W].zd;return g+=`  var rv = ${c===1?"new func":"func.call"}(${I.join(", ")});
`,h.Qd||(A.push("emval_returnValue"),R.push(fs),g+=`  return emval_returnValue(retType, destructorsRef, rv);
`),A.push(g+`};
`),s=(function(H){var J=Function;if(!(J instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof J} which is not a function`);var le=bs(J.name||"unknownFunctionName",function(){});return le.prototype=J.prototype,le=new le,(H=J.apply(le,H))instanceof Object?H:le})(A)(...R),c=`methodCaller<(${u.map(H=>H.name).join(", ")}) => ${h.name}>`,pg(bs(c,s))}function fg(s){return s=qr(s>>>0),Fe(i[s])}function mg(s,u){return u>>>=0,s=We(s>>>0),u=We(u),Fe(s[u])}function gg(s){9<(s>>>=0)&&(dt[s+1]+=1)}function yg(){return Fe([])}function _g(s){s=We(s>>>0);for(var u=Array(s.length),c=0;c<s.length;c++)u[c]=s[c];return Fe(u)}function wg(s){return Fe(qr(s>>>0))}function bg(){return Fe({})}function $g(s){for(var u=We(s>>>=0);u.length;){var c=u.pop();u.pop()(c)}Ai(s)}function vg(s,u,c){u>>>=0,c>>>=0,s=We(s>>>0),u=We(u),c=We(c),s[u]=c}function xg(s,u){return u>>>=0,s=(s=Pr(s>>>0,"_emval_take_value")).readValueFromPointer(u),Fe(s)}function Sg(s,u){s=-9007199254740992>s||9007199254740992<s?NaN:Number(s),u>>>=0,s=new Date(1e3*s),D()[u>>>2>>>0]=s.getUTCSeconds(),D()[u+4>>>2>>>0]=s.getUTCMinutes(),D()[u+8>>>2>>>0]=s.getUTCHours(),D()[u+12>>>2>>>0]=s.getUTCDate(),D()[u+16>>>2>>>0]=s.getUTCMonth(),D()[u+20>>>2>>>0]=s.getUTCFullYear()-1900,D()[u+24>>>2>>>0]=s.getUTCDay(),s=(s.getTime()-Date.UTC(s.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,D()[u+28>>>2>>>0]=s}var $s=s=>s%4==0&&(s%100!=0||s%400==0),vs=[0,31,60,91,121,152,182,213,244,274,305,335],xs=[0,31,59,90,120,151,181,212,243,273,304,334];function kg(s,u){s=-9007199254740992>s||9007199254740992<s?NaN:Number(s),u>>>=0,s=new Date(1e3*s),D()[u>>>2>>>0]=s.getSeconds(),D()[u+4>>>2>>>0]=s.getMinutes(),D()[u+8>>>2>>>0]=s.getHours(),D()[u+12>>>2>>>0]=s.getDate(),D()[u+16>>>2>>>0]=s.getMonth(),D()[u+20>>>2>>>0]=s.getFullYear()-1900,D()[u+24>>>2>>>0]=s.getDay();var c=($s(s.getFullYear())?vs:xs)[s.getMonth()]+s.getDate()-1|0;D()[u+28>>>2>>>0]=c,D()[u+36>>>2>>>0]=-60*s.getTimezoneOffset(),c=new Date(s.getFullYear(),6,1).getTimezoneOffset();var h=new Date(s.getFullYear(),0,1).getTimezoneOffset();s=0|(c!=h&&s.getTimezoneOffset()==Math.min(h,c)),D()[u+32>>>2>>>0]=s}function Tg(s){s>>>=0;var u=new Date(D()[s+20>>>2>>>0]+1900,D()[s+16>>>2>>>0],D()[s+12>>>2>>>0],D()[s+8>>>2>>>0],D()[s+4>>>2>>>0],D()[s>>>2>>>0],0),c=D()[s+32>>>2>>>0],h=u.getTimezoneOffset(),g=new Date(u.getFullYear(),6,1).getTimezoneOffset(),x=new Date(u.getFullYear(),0,1).getTimezoneOffset(),I=Math.min(x,g);return 0>c?D()[s+32>>>2>>>0]=+(g!=x&&I==h):0<c!=(I==h)&&(g=Math.max(x,g),u.setTime(u.getTime()+6e4*((0<c?I:g)-h))),D()[s+24>>>2>>>0]=u.getDay(),c=($s(u.getFullYear())?vs:xs)[u.getMonth()]+u.getDate()-1|0,D()[s+28>>>2>>>0]=c,D()[s>>>2>>>0]=u.getSeconds(),D()[s+4>>>2>>>0]=u.getMinutes(),D()[s+8>>>2>>>0]=u.getHours(),D()[s+12>>>2>>>0]=u.getDate(),D()[s+16>>>2>>>0]=u.getMonth(),D()[s+20>>>2>>>0]=u.getYear(),s=u.getTime(),BigInt(isNaN(s)?-1:s/1e3)}function Ss(s,u,c,h,g,x,I){return p?ke(16,1,s,u,c,h,g,x,I):-52}function ks(s,u,c,h,g,x){if(p)return ke(17,1,s,u,c,h,g,x)}var fr={},Cg=()=>performance.timeOrigin+performance.now();function Ts(s,u){if(p)return ke(18,1,s,u);if(fr[s]&&(clearTimeout(fr[s].id),delete fr[s]),!u)return 0;var c=setTimeout(()=>{delete fr[s],Ri(()=>qs(s,performance.timeOrigin+performance.now()))},u);return fr[s]={id:c,ke:u},0}function Ig(s,u,c,h){s>>>=0,u>>>=0,c>>>=0,h>>>=0;var g=new Date().getFullYear(),x=new Date(g,0,1).getTimezoneOffset();g=new Date(g,6,1).getTimezoneOffset();var I=Math.max(x,g);ye()[s>>>2>>>0]=60*I,D()[u>>>2>>>0]=+(x!=g),s=(u=A=>{var R=Math.abs(A);return`UTC${0<=A?"-":"+"}${String(Math.floor(R/60)).padStart(2,"0")}${String(R%60).padStart(2,"0")}`})(x),u=u(g),g<x?(er(s,c,17),er(u,h,17)):(er(s,h,17),er(u,c,17))}var Eg=()=>Date.now();function zg(s,u,c){return 0<=s&&3>=s?(s===0?s=Date.now():s=performance.timeOrigin+performance.now(),X[c>>>0>>>3]=BigInt(Math.round(1e6*s)),0):28}var Di=[],Cs=(s,u)=>{Di.length=0;for(var c;c=L()[s++>>>0];){var h=c!=105;u+=(h&=c!=112)&&u%8?4:0,Di.push(c==112?ye()[u>>>2>>>0]:c==106?X[u>>>3]:c==105?D()[u>>>2>>>0]:Pe()[u>>>3>>>0]),u+=h?8:4}return Di};function Ag(s,u,c){return s>>>=0,u=Cs(u>>>0,c>>>0),$i[s](...u)}function Og(s,u,c){return s>>>=0,u=Cs(u>>>0,c>>>0),$i[s](...u)}var Rg=()=>{};function Mg(s,u){return k(Ie(s>>>0,u>>>0))}var Bg=()=>{throw yt+=1,"unwind"};function Ng(){return 4294901760}var Dg=()=>navigator.hardwareConcurrency;function Pg(){return ut("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function Ug(s){s>>>=0;var u=L().length;if(s<=u||4294901760<s)return!1;for(var c=1;4>=c;c*=2){var h=u*(1+.2/c);h=Math.min(h,s+100663296);e:{h=(Math.min(4294901760,65536*Math.ceil(Math.max(s,h)/65536))-C.buffer.byteLength+65535)/65536|0;try{C.grow(h),be();var g=1;break e}catch{}g=void 0}if(g)return!0}return!1}var Vr=()=>(ut("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),mr={},Is=s=>{s.forEach(u=>{Vr()})};function Wg(){var s=Error().stack.toString().split(`
`);return s[0]=="Error"&&s.shift(),Is(s),mr.Kd=Vr(),mr.ae=s,mr.Kd}function Lg(s,u,c){if(s>>>=0,u>>>=0,mr.Kd==s)var h=mr.ae;else(h=Error().stack.toString().split(`
`))[0]=="Error"&&h.shift(),Is(h);for(var g=3;h[g]&&Vr()!=s;)++g;for(s=0;s<c&&h[s+g];++s)D()[u+4*s>>>2>>>0]=Vr();return s}var Pi,Ui={},Es=()=>{if(!Pi){var s,u={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(s in Ui)Ui[s]===void 0?delete u[s]:u[s]=Ui[s];var c=[];for(s in u)c.push(`${s}=${u[s]}`);Pi=c}return Pi};function zs(s,u){if(p)return ke(19,1,s,u);s>>>=0,u>>>=0;var c=0;return Es().forEach((h,g)=>{var x=u+c;for(g=ye()[s+4*g>>>2>>>0]=x,x=0;x<h.length;++x)B()[g++>>>0]=h.charCodeAt(x);B()[g>>>0]=0,c+=h.length+1}),0}function As(s,u){if(p)return ke(20,1,s,u);s>>>=0,u>>>=0;var c=Es();ye()[s>>>2>>>0]=c.length;var h=0;return c.forEach(g=>h+=g.length+1),ye()[u>>>2>>>0]=h,0}function Os(s){return p?ke(21,1,s):52}function Rs(s,u,c,h){return p?ke(22,1,s,u,c,h):52}function Ms(s,u,c,h){return p?ke(23,1,s,u,c,h):70}var qg=[null,[],[]];function Bs(s,u,c,h){if(p)return ke(24,1,s,u,c,h);u>>>=0,c>>>=0,h>>>=0;for(var g=0,x=0;x<c;x++){var I=ye()[u>>>2>>>0],A=ye()[u+4>>>2>>>0];u+=8;for(var R=0;R<A;R++){var W=L()[I+R>>>0],H=qg[s];W===0||W===10?((s===1?T:k)(Zn(H)),H.length=0):H.push(W)}g+=A}return ye()[h>>>2>>>0]=g,0}function Vg(s){return s>>>0}p||(function(){for(var s=i.numThreads-1;s--;)Hn();xi.unshift(()=>{Rt++,(function(u){p?u():Promise.all(_t.map(Fn)).then(u)})(()=>Dn())})})();for(var Ns=Array(256),Gr=0;256>Gr;++Gr)Ns[Gr]=String.fromCharCode(Gr);ps=Ns,wt=i.BindingError=class extends Error{constructor(s){super(s),this.name="BindingError"}},i.InternalError=class extends Error{constructor(s){super(s),this.name="InternalError"}},dt.push(0,1,void 0,1,null,1,!0,1,!1,1),i.count_emval_handles=()=>dt.length/2-5-zi.length;var P,Gg=[Si,Ln,jn,Xn,Yn,es,ts,rs,is,as,ns,ss,os,us,ls,ds,Ss,ks,Ts,zs,As,Os,Rs,Ms,Bs];(async function(){function s(h,g){return P=h.exports,P=(function(){var x=P,I={};for(let[A,R]of Object.entries(x))I[A]=typeof R=="function"?(...W)=>{Wr.push(A);try{return R(...W)}finally{j||(Wr.pop(),it&&$t===1&&Wr.length===0&&($t=0,yt+=1,Ur(Lo),typeof Fibers<"u"&&Fibers.le()))}}:R;return I})(),P=(function(){var x=P,I=R=>W=>R(W)>>>0,A=R=>()=>R()>>>0;return(x=Object.assign({},x)).Cb=I(x.Cb),x.fc=A(x.fc),x.ic=I(x.ic),x.vc=I(x.vc),x.wc=A(x.wc),x.Ac=I(x.Ac),x})(),qn.push(P.jc),E=g,Dn(),P}Rt++;var u=Pn();if(i.instantiateWasm)return new Promise(h=>{i.instantiateWasm(u,(g,x)=>{s(g,x),h(g.exports)})});if(p)return new Promise(h=>{Ot=g=>{var x=new WebAssembly.Instance(g,Pn());h(s(x,g))}});pr??(pr=i.locateFile?i.locateFile?i.locateFile("ort-wasm-simd-threaded.jsep.wasm",S):S+"ort-wasm-simd-threaded.jsep.wasm":new URL(""+new URL("ort-wasm-simd-threaded.jsep-D5Jk56-t.wasm",import.meta.url).href,import.meta.url).href);try{var c=await(async function(h){var g=pr;if(!he&&typeof WebAssembly.instantiateStreaming=="function"&&!me(g))try{var x=fetch(g,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(x,h)}catch(I){k(`wasm streaming compile failed: ${I}`),k("falling back to ArrayBuffer instantiation")}return(async function(I,A){try{var R=await(async function(W){if(!he)try{var H=await y(W);return new Uint8Array(H)}catch{}if(W==pr&&he)W=new Uint8Array(he);else{if(!_)throw"both async and sync fetching of the wasm failed";W=_(W)}return W})(I);return await WebAssembly.instantiate(R,A)}catch(W){k(`failed to asynchronously prepare wasm: ${W}`),ut(W)}})(g,h)})(u);return s(c.instance,c.module)}catch(h){return n(h),Promise.reject(h)}})();var Ds=s=>(Ds=P.Cb)(s),Ps=()=>(Ps=P.Db)();i._OrtInit=(s,u)=>(i._OrtInit=P.Eb)(s,u),i._OrtGetLastError=(s,u)=>(i._OrtGetLastError=P.Fb)(s,u),i._OrtCreateSessionOptions=(s,u,c,h,g,x,I,A,R,W)=>(i._OrtCreateSessionOptions=P.Gb)(s,u,c,h,g,x,I,A,R,W),i._OrtAppendExecutionProvider=(s,u)=>(i._OrtAppendExecutionProvider=P.Hb)(s,u),i._OrtAddFreeDimensionOverride=(s,u,c)=>(i._OrtAddFreeDimensionOverride=P.Ib)(s,u,c),i._OrtAddSessionConfigEntry=(s,u,c)=>(i._OrtAddSessionConfigEntry=P.Jb)(s,u,c),i._OrtReleaseSessionOptions=s=>(i._OrtReleaseSessionOptions=P.Kb)(s),i._OrtCreateSession=(s,u,c)=>(i._OrtCreateSession=P.Lb)(s,u,c),i._OrtReleaseSession=s=>(i._OrtReleaseSession=P.Mb)(s),i._OrtGetInputOutputCount=(s,u,c)=>(i._OrtGetInputOutputCount=P.Nb)(s,u,c),i._OrtGetInputName=(s,u)=>(i._OrtGetInputName=P.Ob)(s,u),i._OrtGetOutputName=(s,u)=>(i._OrtGetOutputName=P.Pb)(s,u),i._OrtFree=s=>(i._OrtFree=P.Qb)(s),i._OrtCreateTensor=(s,u,c,h,g,x)=>(i._OrtCreateTensor=P.Rb)(s,u,c,h,g,x),i._OrtGetTensorData=(s,u,c,h,g)=>(i._OrtGetTensorData=P.Sb)(s,u,c,h,g),i._OrtReleaseTensor=s=>(i._OrtReleaseTensor=P.Tb)(s),i._OrtCreateRunOptions=(s,u,c,h)=>(i._OrtCreateRunOptions=P.Ub)(s,u,c,h),i._OrtAddRunConfigEntry=(s,u,c)=>(i._OrtAddRunConfigEntry=P.Vb)(s,u,c),i._OrtReleaseRunOptions=s=>(i._OrtReleaseRunOptions=P.Wb)(s),i._OrtCreateBinding=s=>(i._OrtCreateBinding=P.Xb)(s),i._OrtBindInput=(s,u,c)=>(i._OrtBindInput=P.Yb)(s,u,c),i._OrtBindOutput=(s,u,c,h)=>(i._OrtBindOutput=P.Zb)(s,u,c,h),i._OrtClearBoundOutputs=s=>(i._OrtClearBoundOutputs=P._b)(s),i._OrtReleaseBinding=s=>(i._OrtReleaseBinding=P.$b)(s),i._OrtRunWithBinding=(s,u,c,h,g)=>(i._OrtRunWithBinding=P.ac)(s,u,c,h,g),i._OrtRun=(s,u,c,h,g,x,I,A)=>(i._OrtRun=P.bc)(s,u,c,h,g,x,I,A),i._OrtEndProfiling=s=>(i._OrtEndProfiling=P.cc)(s),i._JsepOutput=(s,u,c)=>(i._JsepOutput=P.dc)(s,u,c),i._JsepGetNodeName=s=>(i._JsepGetNodeName=P.ec)(s);var Fr=()=>(Fr=P.fc)(),at=i._free=s=>(at=i._free=P.gc)(s),Hr=i._malloc=s=>(Hr=i._malloc=P.ic)(s),Wi=(s,u,c,h,g,x)=>(Wi=P.kc)(s,u,c,h,g,x),Us=()=>(Us=P.lc)(),Ws=(s,u,c,h,g)=>(Ws=P.mc)(s,u,c,h,g),Ls=s=>(Ls=P.nc)(s),Li=s=>(Li=P.oc)(s),qs=(s,u)=>(qs=P.pc)(s,u),Vs=()=>(Vs=P.qc)(),ue=(s,u)=>(ue=P.rc)(s,u),gr=s=>(gr=P.sc)(s),Gs=(s,u)=>(Gs=P.tc)(s,u),se=s=>(se=P.uc)(s),qi=s=>(qi=P.vc)(s),oe=()=>(oe=P.wc)(),Fs=s=>(Fs=P.xc)(s),Hs=s=>(Hs=P.yc)(s),js=(s,u,c)=>(js=P.zc)(s,u,c),Ks=s=>(Ks=P.Ac)(s),Qs=i.dynCall_iii=(s,u,c)=>(Qs=i.dynCall_iii=P.Bc)(s,u,c),Zs=i.dynCall_vi=(s,u)=>(Zs=i.dynCall_vi=P.Cc)(s,u),Vi=i.dynCall_ii=(s,u)=>(Vi=i.dynCall_ii=P.Dc)(s,u),Xs=i.dynCall_vii=(s,u,c)=>(Xs=i.dynCall_vii=P.Ec)(s,u,c),Ys=i.dynCall_iiii=(s,u,c,h)=>(Ys=i.dynCall_iiii=P.Fc)(s,u,c,h),Js=i.dynCall_viii=(s,u,c,h)=>(Js=i.dynCall_viii=P.Gc)(s,u,c,h),eo=i.dynCall_iiiii=(s,u,c,h,g)=>(eo=i.dynCall_iiiii=P.Hc)(s,u,c,h,g),to=i.dynCall_viiii=(s,u,c,h,g)=>(to=i.dynCall_viiii=P.Ic)(s,u,c,h,g),ro=i.dynCall_viiiiii=(s,u,c,h,g,x,I)=>(ro=i.dynCall_viiiiii=P.Jc)(s,u,c,h,g,x,I),io=i.dynCall_viiiiiii=(s,u,c,h,g,x,I,A)=>(io=i.dynCall_viiiiiii=P.Kc)(s,u,c,h,g,x,I,A),ao=i.dynCall_ji=(s,u)=>(ao=i.dynCall_ji=P.Lc)(s,u),no=i.dynCall_v=s=>(no=i.dynCall_v=P.Mc)(s),so=i.dynCall_viiiii=(s,u,c,h,g,x)=>(so=i.dynCall_viiiii=P.Nc)(s,u,c,h,g,x),oo=i.dynCall_i=s=>(oo=i.dynCall_i=P.Oc)(s),uo=i.dynCall_fii=(s,u,c)=>(uo=i.dynCall_fii=P.Pc)(s,u,c),lo=i.dynCall_viiiiiiii=(s,u,c,h,g,x,I,A,R)=>(lo=i.dynCall_viiiiiiii=P.Qc)(s,u,c,h,g,x,I,A,R),po=i.dynCall_viiiiiiiiii=(s,u,c,h,g,x,I,A,R,W,H)=>(po=i.dynCall_viiiiiiiiii=P.Rc)(s,u,c,h,g,x,I,A,R,W,H),co=i.dynCall_jiii=(s,u,c,h)=>(co=i.dynCall_jiii=P.Sc)(s,u,c,h),ho=i.dynCall_dii=(s,u,c)=>(ho=i.dynCall_dii=P.Tc)(s,u,c),fo=i.dynCall_viiiiiiiii=(s,u,c,h,g,x,I,A,R,W)=>(fo=i.dynCall_viiiiiiiii=P.Uc)(s,u,c,h,g,x,I,A,R,W),mo=i.dynCall_viiiiiiiiiii=(s,u,c,h,g,x,I,A,R,W,H,J)=>(mo=i.dynCall_viiiiiiiiiii=P.Vc)(s,u,c,h,g,x,I,A,R,W,H,J),go=i.dynCall_iiiiii=(s,u,c,h,g,x)=>(go=i.dynCall_iiiiii=P.Wc)(s,u,c,h,g,x),yo=i.dynCall_iij=(s,u,c)=>(yo=i.dynCall_iij=P.Xc)(s,u,c),_o=i.dynCall_iiiiiiiiii=(s,u,c,h,g,x,I,A,R,W)=>(_o=i.dynCall_iiiiiiiiii=P.Yc)(s,u,c,h,g,x,I,A,R,W),wo=i.dynCall_iiiiiiiiiii=(s,u,c,h,g,x,I,A,R,W,H)=>(wo=i.dynCall_iiiiiiiiiii=P.Zc)(s,u,c,h,g,x,I,A,R,W,H),bo=i.dynCall_vij=(s,u,c)=>(bo=i.dynCall_vij=P._c)(s,u,c),$o=i.dynCall_iiif=(s,u,c,h)=>($o=i.dynCall_iiif=P.$c)(s,u,c,h),vo=i.dynCall_iiij=(s,u,c,h)=>(vo=i.dynCall_iiij=P.ad)(s,u,c,h),xo=i.dynCall_fiii=(s,u,c,h)=>(xo=i.dynCall_fiii=P.bd)(s,u,c,h),So=i.dynCall_viiiiiiiiiiiii=(s,u,c,h,g,x,I,A,R,W,H,J,le,xe)=>(So=i.dynCall_viiiiiiiiiiiii=P.cd)(s,u,c,h,g,x,I,A,R,W,H,J,le,xe),ko=i.dynCall_vjiii=(s,u,c,h,g)=>(ko=i.dynCall_vjiii=P.dd)(s,u,c,h,g),To=i.dynCall_vif=(s,u,c)=>(To=i.dynCall_vif=P.ed)(s,u,c),Co=i.dynCall_iiiiiii=(s,u,c,h,g,x,I)=>(Co=i.dynCall_iiiiiii=P.fd)(s,u,c,h,g,x,I),Io=i.dynCall_iiiij=(s,u,c,h,g)=>(Io=i.dynCall_iiiij=P.gd)(s,u,c,h,g),Eo=i.dynCall_iiiiiiii=(s,u,c,h,g,x,I,A)=>(Eo=i.dynCall_iiiiiiii=P.hd)(s,u,c,h,g,x,I,A),zo=i.dynCall_viiiiiiiiiiii=(s,u,c,h,g,x,I,A,R,W,H,J,le)=>(zo=i.dynCall_viiiiiiiiiiii=P.id)(s,u,c,h,g,x,I,A,R,W,H,J,le),Ao=i.dynCall_diii=(s,u,c,h)=>(Ao=i.dynCall_diii=P.jd)(s,u,c,h),Oo=i.dynCall_jiiii=(s,u,c,h,g)=>(Oo=i.dynCall_jiiii=P.kd)(s,u,c,h,g),Ro=i.dynCall_viiij=(s,u,c,h,g)=>(Ro=i.dynCall_viiij=P.ld)(s,u,c,h,g),Mo=i.dynCall_fiiii=(s,u,c,h,g)=>(Mo=i.dynCall_fiiii=P.md)(s,u,c,h,g),Bo=i.dynCall_viiif=(s,u,c,h,g)=>(Bo=i.dynCall_viiif=P.nd)(s,u,c,h,g),No=i.dynCall_diiii=(s,u,c,h,g)=>(No=i.dynCall_diiii=P.od)(s,u,c,h,g),Do=i.dynCall_viiid=(s,u,c,h,g)=>(Do=i.dynCall_viiid=P.pd)(s,u,c,h,g),Po=i.dynCall_iiiijii=(s,u,c,h,g,x,I)=>(Po=i.dynCall_iiiijii=P.qd)(s,u,c,h,g,x,I),Uo=i.dynCall_iiiiiij=(s,u,c,h,g,x,I)=>(Uo=i.dynCall_iiiiiij=P.rd)(s,u,c,h,g,x,I),Wo=s=>(Wo=P.sd)(s),Lo=()=>(Lo=P.td)(),qo=s=>(qo=P.ud)(s),Vo=()=>(Vo=P.vd)();function Fg(s,u,c){var h=oe();try{Xs(s,u,c)}catch(g){if(se(h),g!==g+0)throw g;ue(1,0)}}function Hg(s,u,c){var h=oe();try{return Qs(s,u,c)}catch(g){if(se(h),g!==g+0)throw g;ue(1,0)}}function jg(s,u){var c=oe();try{Zs(s,u)}catch(h){if(se(c),h!==h+0)throw h;ue(1,0)}}function Kg(s,u){var c=oe();try{return Vi(s,u)}catch(h){if(se(c),h!==h+0)throw h;ue(1,0)}}function Qg(s,u,c,h){var g=oe();try{return Ys(s,u,c,h)}catch(x){if(se(g),x!==x+0)throw x;ue(1,0)}}function Zg(s,u,c,h,g){var x=oe();try{to(s,u,c,h,g)}catch(I){if(se(x),I!==I+0)throw I;ue(1,0)}}function Xg(s,u,c,h,g){var x=oe();try{return eo(s,u,c,h,g)}catch(I){if(se(x),I!==I+0)throw I;ue(1,0)}}function Yg(s,u,c,h){var g=oe();try{Js(s,u,c,h)}catch(x){if(se(g),x!==x+0)throw x;ue(1,0)}}function Jg(s,u,c,h,g,x,I){var A=oe();try{return Co(s,u,c,h,g,x,I)}catch(R){if(se(A),R!==R+0)throw R;ue(1,0)}}function ey(s){var u=oe();try{no(s)}catch(c){if(se(u),c!==c+0)throw c;ue(1,0)}}function ty(s,u,c){var h=oe();try{return yo(s,u,c)}catch(g){if(se(h),g!==g+0)throw g;ue(1,0)}}function ry(s,u,c,h,g,x){var I=oe();try{so(s,u,c,h,g,x)}catch(A){if(se(I),A!==A+0)throw A;ue(1,0)}}function iy(s,u,c){var h=oe();try{bo(s,u,c)}catch(g){if(se(h),g!==g+0)throw g;ue(1,0)}}function ay(s,u,c,h,g,x,I){var A=oe();try{ro(s,u,c,h,g,x,I)}catch(R){if(se(A),R!==R+0)throw R;ue(1,0)}}function ny(s,u,c,h,g,x,I,A){var R=oe();try{io(s,u,c,h,g,x,I,A)}catch(W){if(se(R),W!==W+0)throw W;ue(1,0)}}function sy(s,u,c,h,g,x){var I=oe();try{return go(s,u,c,h,g,x)}catch(A){if(se(I),A!==A+0)throw A;ue(1,0)}}function oy(s,u,c,h,g,x,I,A){var R=oe();try{return Eo(s,u,c,h,g,x,I,A)}catch(W){if(se(R),W!==W+0)throw W;ue(1,0)}}function uy(s,u,c,h,g,x,I,A,R,W){var H=oe();try{fo(s,u,c,h,g,x,I,A,R,W)}catch(J){if(se(H),J!==J+0)throw J;ue(1,0)}}function ly(s,u,c,h,g,x,I,A,R){var W=oe();try{lo(s,u,c,h,g,x,I,A,R)}catch(H){if(se(W),H!==H+0)throw H;ue(1,0)}}function dy(s){var u=oe();try{return oo(s)}catch(c){if(se(u),c!==c+0)throw c;ue(1,0)}}function py(s,u,c,h,g,x,I,A,R,W){var H=oe();try{return _o(s,u,c,h,g,x,I,A,R,W)}catch(J){if(se(H),J!==J+0)throw J;ue(1,0)}}function cy(s,u,c){var h=oe();try{return uo(s,u,c)}catch(g){if(se(h),g!==g+0)throw g;ue(1,0)}}function hy(s,u,c,h){var g=oe();try{return co(s,u,c,h)}catch(x){if(se(g),x!==x+0)throw x;return ue(1,0),0n}}function fy(s,u,c){var h=oe();try{return ho(s,u,c)}catch(g){if(se(h),g!==g+0)throw g;ue(1,0)}}function my(s,u,c,h,g,x,I,A,R,W,H,J){var le=oe();try{mo(s,u,c,h,g,x,I,A,R,W,H,J)}catch(xe){if(se(le),xe!==xe+0)throw xe;ue(1,0)}}function gy(s,u,c,h,g,x,I,A,R,W,H){var J=oe();try{po(s,u,c,h,g,x,I,A,R,W,H)}catch(le){if(se(J),le!==le+0)throw le;ue(1,0)}}function yy(s,u,c,h,g,x,I,A,R,W,H){var J=oe();try{return wo(s,u,c,h,g,x,I,A,R,W,H)}catch(le){if(se(J),le!==le+0)throw le;ue(1,0)}}function _y(s,u,c,h){var g=oe();try{return $o(s,u,c,h)}catch(x){if(se(g),x!==x+0)throw x;ue(1,0)}}function wy(s,u,c,h){var g=oe();try{return vo(s,u,c,h)}catch(x){if(se(g),x!==x+0)throw x;ue(1,0)}}function by(s,u,c,h){var g=oe();try{return xo(s,u,c,h)}catch(x){if(se(g),x!==x+0)throw x;ue(1,0)}}function $y(s,u,c,h,g,x,I,A,R,W,H,J,le,xe){var He=oe();try{So(s,u,c,h,g,x,I,A,R,W,H,J,le,xe)}catch(yr){if(se(He),yr!==yr+0)throw yr;ue(1,0)}}function vy(s,u,c,h,g){var x=oe();try{ko(s,u,c,h,g)}catch(I){if(se(x),I!==I+0)throw I;ue(1,0)}}function xy(s,u,c){var h=oe();try{To(s,u,c)}catch(g){if(se(h),g!==g+0)throw g;ue(1,0)}}function Sy(s,u){var c=oe();try{return ao(s,u)}catch(h){if(se(c),h!==h+0)throw h;return ue(1,0),0n}}function ky(s,u,c,h,g){var x=oe();try{return Io(s,u,c,h,g)}catch(I){if(se(x),I!==I+0)throw I;ue(1,0)}}function Ty(s,u,c,h,g,x,I,A,R,W,H,J,le){var xe=oe();try{zo(s,u,c,h,g,x,I,A,R,W,H,J,le)}catch(He){if(se(xe),He!==He+0)throw He;ue(1,0)}}function Cy(s,u,c,h){var g=oe();try{return Ao(s,u,c,h)}catch(x){if(se(g),x!==x+0)throw x;ue(1,0)}}function Iy(s,u,c,h,g){var x=oe();try{return Oo(s,u,c,h,g)}catch(I){if(se(x),I!==I+0)throw I;return ue(1,0),0n}}function Ey(s,u,c,h,g){var x=oe();try{Ro(s,u,c,h,g)}catch(I){if(se(x),I!==I+0)throw I;ue(1,0)}}function zy(s,u,c,h,g){var x=oe();try{return Mo(s,u,c,h,g)}catch(I){if(se(x),I!==I+0)throw I;ue(1,0)}}function Ay(s,u,c,h,g){var x=oe();try{Bo(s,u,c,h,g)}catch(I){if(se(x),I!==I+0)throw I;ue(1,0)}}function Oy(s,u,c,h,g){var x=oe();try{return No(s,u,c,h,g)}catch(I){if(se(x),I!==I+0)throw I;ue(1,0)}}function Ry(s,u,c,h,g){var x=oe();try{Do(s,u,c,h,g)}catch(I){if(se(x),I!==I+0)throw I;ue(1,0)}}function My(s,u,c,h,g,x,I){var A=oe();try{return Po(s,u,c,h,g,x,I)}catch(R){if(se(A),R!==R+0)throw R;ue(1,0)}}function By(s,u,c,h,g,x,I){var A=oe();try{return Uo(s,u,c,h,g,x,I)}catch(R){if(se(A),R!==R+0)throw R;ue(1,0)}}return i.stackSave=()=>oe(),i.stackRestore=s=>se(s),i.stackAlloc=s=>qi(s),i.setValue=function(s,u,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":B()[s>>>0]=u;break;case"i16":fe()[s>>>1>>>0]=u;break;case"i32":D()[s>>>2>>>0]=u;break;case"i64":X[s>>>3]=BigInt(u);break;case"float":Ge()[s>>>2>>>0]=u;break;case"double":Pe()[s>>>3>>>0]=u;break;case"*":ye()[s>>>2>>>0]=u;break;default:ut(`invalid type for setValue: ${c}`)}},i.getValue=function(s,u="i8"){switch(u.endsWith("*")&&(u="*"),u){case"i1":case"i8":return B()[s>>>0];case"i16":return fe()[s>>>1>>>0];case"i32":return D()[s>>>2>>>0];case"i64":return X[s>>>3];case"float":return Ge()[s>>>2>>>0];case"double":return Pe()[s>>>3>>>0];case"*":return ye()[s>>>2>>>0];default:ut(`invalid type for getValue: ${u}`)}},i.UTF8ToString=Ie,i.stringToUTF8=er,i.lengthBytesUTF8=Jn,(function s(){if(0<Rt)cr=s;else if(p)a(i),gt();else{for(;0<xi.length;)xi.shift()(i);0<Rt?cr=s:(i.calledRun=!0,j||(gt(),a(i)))}})(),i.PTR_SIZE=4,o}),Xp=Zi,jo=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),jo&&Zi()}),Xi,Ko,Le,Yp,Kr,Qo,Zo,Yi,Xo,Ji,Jp,ea,ec,on=q(()=>{sn(),Xi=typeof location>"u"?void 0:location.origin,Ko=()=>{var e;return(e=import.meta.url)!=null&&e.startsWith("file:")?new URL(new URL(""+new URL("ort.webgpu.bundle.min-CEayb2S6.mjs",import.meta.url).href,import.meta.url).href,Xi).href:import.meta.url},Le=Ko(),Yp=()=>{if(Le&&!Le.startsWith("blob:"))return Le.substring(0,Le.lastIndexOf("/")+1)},Kr=(e,t)=>{try{let r=t??Le;return(r?new URL(e,r):new URL(e)).origin===Xi}catch{return!1}},Qo=(e,t)=>{let r=t??Le;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Zo=(e,t)=>`${t??"./"}${e}`,Yi=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Xo=async e=>(await import(e)).default,Ji=(i0(),di(Kp)).default,Jp=async()=>{if(!Le)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Kr(Le))return[void 0,Ji()];let e=await Yi(Le);return[e,Ji(e)]},ea=(a0(),di(Zp)).default,ec=async(e,t,r)=>{if(!e&&!t&&ea&&Le&&Kr(Le))return[void 0,ea];{let a="ort-wasm-simd-threaded.jsep.mjs",n=e??Qo(a,t),i=r&&n&&!Kr(n,t),o=i?await Yi(n):n??Zo(a,t);return[i?o:void 0,await Xo(o)]}}}),ta,Qr,wr,ra,Yo,Jo,un,ze,Zt=q(()=>{on(),Qr=!1,wr=!1,ra=!1,Yo=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Jo=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},un=async e=>{if(Qr)return Promise.resolve();if(wr)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(ra)throw new Error("previous call to 'initializeWebAssembly()' failed.");wr=!0;let t=e.initTimeout,r=e.numThreads;if(!Jo())throw new Error("WebAssembly SIMD is not supported in the current environment.");let a=Yo();r>1&&!a&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let n=e.wasmPaths,i=typeof n=="string"?n:void 0,o=n==null?void 0:n.mjs,l=(o==null?void 0:o.href)??o,d=n==null?void 0:n.wasm,p=(d==null?void 0:d.href)??d,f=e.wasmBinary,[m,y]=await ec(l,i,r>1),_=!1,w=[];if(t>0&&w.push(new Promise(b=>{setTimeout(()=>{_=!0,b()},t)})),w.push(new Promise((b,S)=>{let v={numThreads:r};if(f)v.wasmBinary=f;else if(p||i)v.locateFile=$=>p??i+$;else if(l&&l.indexOf("blob:")!==0)v.locateFile=$=>new URL($,l).href;else if(m){let $=Yp();$&&(v.locateFile=T=>$+T)}y(v).then($=>{wr=!1,Qr=!0,ta=$,b(),m&&URL.revokeObjectURL(m)},$=>{wr=!1,ra=!0,S($)})})),await Promise.race(w),_)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ze=()=>{if(Qr&&ta)return ta;throw new Error("WebAssembly is not initialized yet.")}}),Me,ci,we,ln=q(()=>{Zt(),Me=(e,t)=>{let r=ze(),a=r.lengthBytesUTF8(e)+1,n=r._malloc(a);return r.stringToUTF8(e,n,a),t.push(n),n},ci=(e,t,r,a)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([n,i])=>{let o=t?t+n:n;if(typeof i=="object")ci(i,o+".",r,a);else if(typeof i=="string"||typeof i=="number")a(o,i.toString());else if(typeof i=="boolean")a(o,i?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof i}`)})},we=e=>{let t=ze(),r=t.stackSave();try{let a=t.PTR_SIZE,n=t.stackAlloc(2*a);t._OrtGetLastError(n,n+a);let i=Number(t.getValue(n,a===4?"i32":"i64")),o=t.getValue(n+a,"*"),l=o?t.UTF8ToString(o):"";throw new Error(`${e} ERROR_CODE: ${i}, ERROR_MESSAGE: ${l}`)}finally{t.stackRestore(r)}}}),tc,n0=q(()=>{Zt(),ln(),tc=e=>{let t=ze(),r=0,a=[],n=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)n.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log serverity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)n.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(n.terminate=!1);let i=0;return(e==null?void 0:e.tag)!==void 0&&(i=Me(e.tag,a)),r=t._OrtCreateRunOptions(n.logSeverityLevel,n.logVerbosityLevel,!!n.terminate,i),r===0&&we("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&ci(e.extra,"",new WeakSet,(o,l)=>{let d=Me(o,a),p=Me(l,a);t._OrtAddRunConfigEntry(r,d,p)!==0&&we(`Can't set a run config entry: ${o} - ${l}.`)}),[r,a]}catch(i){throw r!==0&&t._OrtReleaseRunOptions(r),a.forEach(o=>t._free(o)),i}}}),eu,tu,ru,iu,rc,s0=q(()=>{Zt(),ln(),eu=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},tu=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},ru=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},iu=(e,t,r)=>{for(let a of t){let n=typeof a=="string"?a:a.name;switch(n){case"webnn":if(n="WEBNN",typeof a!="string"){let o=a==null?void 0:a.deviceType;if(o){let l=Me("deviceType",r),d=Me(o,r);ze()._OrtAddSessionConfigEntry(e,l,d)!==0&&we(`Can't set a session config entry: 'deviceType' - ${o}.`)}}break;case"webgpu":if(n="JS",typeof a!="string"){let o=a;if(o!=null&&o.preferredLayout){if(o.preferredLayout!=="NCHW"&&o.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${o.preferredLayout}`);let l=Me("preferredLayout",r),d=Me(o.preferredLayout,r);ze()._OrtAddSessionConfigEntry(e,l,d)!==0&&we(`Can't set a session config entry: 'preferredLayout' - ${o.preferredLayout}.`)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${n}`)}let i=Me(n,r);ze()._OrtAppendExecutionProvider(e,i)!==0&&we(`Can't append execution provider: ${n}.`)}},rc=e=>{let t=ze(),r=0,a=[],n=e||{};ru(n);try{let i=eu(n.graphOptimizationLevel??"all"),o=tu(n.executionMode??"sequential"),l=typeof n.logId=="string"?Me(n.logId,a):0,d=n.logSeverityLevel??2;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log serverity level is not valid: ${d}`);let p=n.logVerbosityLevel??0;if(!Number.isInteger(p)||p<0||p>4)throw new Error(`log verbosity level is not valid: ${p}`);let f=typeof n.optimizedModelFilePath=="string"?Me(n.optimizedModelFilePath,a):0;if(r=t._OrtCreateSessionOptions(i,!!n.enableCpuMemArena,!!n.enableMemPattern,o,!!n.enableProfiling,0,l,d,p,f),r===0&&we("Can't create session options."),n.executionProviders&&iu(r,n.executionProviders,a),n.enableGraphCapture!==void 0){if(typeof n.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${n.enableGraphCapture}`);let m=Me("enableGraphCapture",a),y=Me(n.enableGraphCapture.toString(),a);t._OrtAddSessionConfigEntry(r,m,y)!==0&&we(`Can't set a session config entry: 'enableGraphCapture' - ${n.enableGraphCapture}.`)}if(n.freeDimensionOverrides)for(let[m,y]of Object.entries(n.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof y!="number"||!Number.isInteger(y)||y<0)throw new Error(`free dimension override value must be a non-negative integer: ${y}`);let _=Me(m,a);t._OrtAddFreeDimensionOverride(r,_,y)!==0&&we(`Can't set a free dimension override: ${m} - ${y}.`)}return n.extra!==void 0&&ci(n.extra,"",new WeakSet,(m,y)=>{let _=Me(m,a),w=Me(y,a);t._OrtAddSessionConfigEntry(r,_,w)!==0&&we(`Can't set a session config entry: ${m} - ${y}.`)}),[r,a]}catch(i){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&we("Can't release session options."),a.forEach(o=>t._free(o)),i}}}),ir,Lt,qt,dn,hi,pn,cn,qa,re=q(()=>{ir=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Lt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},qt=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],a=typeof t=="number"?t:t.reduce((n,i)=>n*i,1);return r>0?Math.ceil(a*r):void 0},dn=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},hi=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},pn=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",cn=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",qa=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),hn,ic=q(()=>{sn(),hn=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),a=r?parseInt(r,10):0;if(a<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),i;try{i=new ArrayBuffer(a)}catch(l){if(l instanceof RangeError){let d=Math.ceil(a/65536);i=new WebAssembly.Memory({initial:d,maximum:d}).buffer}else throw l}let o=0;for(;;){let{done:l,value:d}=await n.read();if(l)break;let p=d.byteLength;new Uint8Array(i,o,p).set(d),o+=p}return new Uint8Array(i,0,a)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),au,nu,su,ou,fn,uu,ge,mt=q(()=>{re(),au=["V","I","W","E","F"],nu=(e,t)=>{console.log(`[${au[e]},${new Date().toISOString()}]${t}`)},fn=(e,t)=>{su=e,ou=t},uu=(e,t)=>{let r=hi(e),a=hi(su);r>=a&&nu(r,typeof t=="function"?t():t)},ge=(...e)=>{ou&&uu(...e)}}),mn,ac=q(()=>{re(),mn=(e,t)=>new(dn(t))(e)}),gn=q(()=>{}),ia,Zr,Xr,lu,du,aa,Va,pu,nc,o0=q(()=>{mt(),gn(),ia=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Zr=[],Xr=e=>Math.ceil(Number(e)/16)*16,lu=e=>{for(let t=0;t<Zr.length;t++){let r=Zr[t];if(e<=r)return r}return Math.ceil(e/16)*16},du=1,aa=()=>du++,Va=async(e,t,r,a)=>{let n=Xr(r),i=e.device.createBuffer({size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let o=e.getCommandEncoder();e.endComputePass(),o.copyBufferToBuffer(t,0,i,0,n),e.flush(),await i.mapAsync(GPUMapMode.READ);let l=i.getMappedRange();if(a){let d=a();return d.set(new Uint8Array(l,0,r)),d}else return new Uint8Array(l.slice(0,r))}finally{i.destroy()}},pu=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of ia)Zr.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,a=t.byteOffset,n=t.byteLength,i=Xr(n),o=this.storageCache.get(e);if(!o)throw new Error("gpu data for uploading does not exist");if(Number(o.originalSize)!==n)throw new Error(`inconsistent data size. gpu data size=${o.originalSize}, data size=${n}`);let l=this.backend.device.createBuffer({mappedAtCreation:!0,size:i,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),d=l.getMappedRange();new Uint8Array(d).set(new Uint8Array(r,a,n)),l.unmap();let p=this.backend.device.createCommandEncoder();p.copyBufferToBuffer(l,0,o.gpuData.buffer,0,i),this.backend.device.queue.submit([p.finish()]),l.destroy(),ge("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let a=this.storageCache.get(t);if(!a)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==a.originalSize)throw new Error("inconsistent source and destination gpu data size");let n=Xr(r.originalSize),i=this.backend.getCommandEncoder();this.backend.endComputePass(),i.copyBufferToBuffer(r.gpuData.buffer,0,a.gpuData.buffer,0,n)}registerExternalBuffer(e,t,r){let a;if(r){if(a=r[0],e===r[1])return ge("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, buffer is the same, skip.`),a;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else a=aa();return this.storageCache.set(a,{gpuData:{id:a,type:0,buffer:e},originalSize:t}),ge("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, registered.`),a}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ge("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=lu(e),a,n=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,i=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(n||i){let l=(n?this.freeBuffers:this.freeUniformBuffers).get(r);l?l.length>0?a=l.pop():a=this.backend.device.createBuffer({size:r,usage:t}):a=this.backend.device.createBuffer({size:r,usage:t})}else a=this.backend.device.createBuffer({size:r,usage:t});let o={id:aa(),type:0,buffer:a};return this.storageCache.set(o.id,{gpuData:o,originalSize:Number(e)}),ge("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${o.id}`),o}get(e){var t;return(t=this.storageCache.get(e))==null?void 0:t.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ge("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Va(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=ia.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ge("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},nc=(...e)=>new pu(...e)}),cu,$e,Ce=q(()=>{cu=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},$e=e=>new cu(e)}),hu,sr,O,fi,sc,oc,uc,pe=q(()=>{hu=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},sr=class{static calcShape(e,t,r=!1){let a=e.length,n=t.length;if(a===0)return t;if(n===0)return e;let i=Math.max(e.length,t.length),o=new Array(i);if(r){if(a<2||n<2)return;let l=hu.calcMatMulShape([e[a-2],e[a-1]],[t[n-2],t[n-1]]);if(l===void 0)return;[o[i-2],o[i-1]]=l}for(let l=r?3:1;l<=i;l++){let d=a-l<0?1:e[a-l],p=n-l<0?1:t[n-l];if(d!==p&&d>1&&p>1)return;let f=Math.max(d,p);if(d&&p)o[i-l]=Math.max(d,p);else{if(f>1)return;o[i-l]=0}}return o}static isValidBroadcast(e,t){let r=e.length,a=t.length;if(r>a)return!1;for(let n=1;n<=r;n++)if(e[r-n]!==1&&e[r-n]!==t[a-n])return!1;return!0}},O=class oi{static size(t){return oi.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let a=t.length;if(a===0)return[];let n=new Array(a),i=a-1;for(;i>=0;){if(t[i]%r===0){n[i]=t[i]/r;break}if(r%t[i]!==0)throw new Error("cannot convert shape");n[i]=1,r/=t[i],i--}for(i--;i>=0;i--)n[i]=t[i];return n}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return oi.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return oi.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,a){let n=1;for(let i=r;i<a;i++){if(t[i]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");n*=Number(t[i])}return n}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let a=new Array(r);a[r-1]=1,a[r-2]=t[r-1];for(let n=r-3;n>=0;--n)a[n]=a[n+1]*t[n+1];return a}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(a=>this.normalizeAxis(a,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(a=>t[a]):t.slice().reverse()}static padShape(t,r){let a=t.length;return t.map((n,i)=>n+r[i]+r[i+a])}static areEqual(t,r){return t.length!==r.length?!1:t.every((a,n)=>a===r[n])}},fi=class Ir{static adjustPoolAttributes(t,r,a,n,i,o){if(!t&&a.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let l=0;l<r.length-2;l++)l>=a.length?a.push(r[l+2]):a[l]=r[l+2];for(let l=0;l<a.length;l++)if(l<n.length){if(n[l]<0)throw new Error("strides should be greater than or equal to 1")}else n.push(1);for(let l=0;l<a.length;l++)if(l<i.length){if(i[l]<0)throw new Error("dilations should be greater than or equal to 1")}else i.push(1);for(let l=0;l<a.length*2;l++)if(l<o.length){if(o[l]<0)throw new Error("pad should be greater than or equal to 1")}else o.push(0);for(let l=0;l<a.length;l++){if(a[l]<=0)throw new Error("kernel shapes need to be greater than 0");if(o[l]>=a[l]||o[l+a.length]>=a[l])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,a,n,i,o,l){if(l){if(i.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let d=0;d<t.length-2;d++)Ir.adjustPadAndReturnShape(t[d+(o?1:2)],r[d],a[d],n[d],i,d,d+t.length-2,l)}}static computePoolOutputShape(t,r,a,n,i,o,l){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let d=[r[0],r[1]];return Ir.computeShapeHelper(t,r,d,a,n,i,o,l),d}static computeConvOutputShape(t,r,a,n,i,o,l){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let d=[t[0],r[0]];return Ir.computeShapeHelper(!1,t,d,a,n,i,o,l),d}static computeShapeHelper(t,r,a,n,i,o,l,d){if(t)for(let p=0;p<r.length-2;p++)a.push(1);else for(let p=0;p<r.length-2;p++)a.push(Ir.adjustPadAndReturnShape(r[p+2],n[p],i[p],o[p],l,p,p+r.length-2,d))}static adjustPadAndReturnShape(t,r,a,n,i,o,l,d){let p=a*(n-1)+1;if(d&&d!=="NOTSET")switch(d){case"VALID":return i[o]=0,i[l]=0,Math.floor((t-p)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(a!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=((t+r-1)/r-1)*r+n-t;return i[o]=Math.floor(d==="SAME_LOWER"?(f+1)/2:f/2),i[l]=f-i[o],Math.floor((t+f-n)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+i[o]+i[l]-p)/r+1)}},sc=class{static getShapeOfGemmResult(e,t,r,a,n){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let i,o,l;t?(i=e[1],o=e[0]):(i=e[0],o=e[1]);let d=-1;if(a?(l=r[0],d=1):(l=r[1],d=0),r[d]!==o)throw new Error("dimension mismatch");if(i<=0||l<=0||o<=0)throw new Error("invalid shape specified");if(n&&!sr.isValidBroadcast(n,[i,l]))throw new Error("gemm: invalid bias shape for broadcast");return[i,l,o]}},oc=-34028234663852886e22,uc=34028234663852886e22}),or,Yr,Ae,Be,Z,Te,Ga,nr,It,Q,br,N,K,lc,yn,fu,dc,ce=q(()=>{re(),pe(),or=64,Yr=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Ae=(e,t=1)=>{let r=Yr(e,t);return typeof r=="string"?r:r[0]},Be=(e,t=1)=>{let r=Yr(e,t);return typeof r=="string"?r:r[1]},Z=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:O.computeStrides(r)})}),t},Te=e=>e%4===0?4:e%2===0?2:1,Ga=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,nr=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,It=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,Q=(e,t,r,a)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?a==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:a==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,br=(e,t,r,a,n)=>{let i=typeof r=="number",o=i?r:r.length,l=[...new Array(o).keys()],d=o<2?"u32":o<=4?`vec${o}<u32>`:`array<u32, ${o}>`,p=Yr(t,n),f=typeof p=="string"?p:p[1],m=typeof p=="string"?p:p[0],y={indices:d,value:f,storage:m,tensor:t},_=B=>typeof B=="string"?B:`${B}u`,w={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=i?"uniforms.":"",S=`${b}${e}_shape`,v=`${b}${e}_strides`,$="";for(let B=0;B<o-1;B++)$+=`
    let dim${B} = current / ${Q(v,B,o)};
    let rest${B} = current % ${Q(v,B,o)};
    indices[${B}] = dim${B};
    current = rest${B};
    `;$+=`indices[${o-1}] = current;`;let T=o<2?"":`
  fn o2i_${e}(offset: u32) -> ${y.indices} {
    var indices: ${y.indices};
    var current = offset;
    ${$}
    return indices;
  }`,k=B=>(w.offsetToIndices=!0,o<2?B:`o2i_${e}(${B})`),C=[];if(o>=2)for(let B=o-1;B>=0;B--)C.push(`${Q(v,B,o)} * (indices[${B}])`);let E=o<2?"":`
  fn i2o_${e}(indices: ${y.indices}) -> u32 {
    return ${C.join("+")};
  }`,z=B=>(w.indicesToOffset=!0,o<2?B:`i2o_${e}(${B})`),M=(...B)=>o===0?"0u":`${y.indices}(${B.map(_).join(",")})`,U=(B,L)=>o<2?`${B}`:`${Q(B,L,o)}`,F=(B,L,fe)=>o<2?`${B}=${fe};`:`${Q(B,L,o)}=${fe};`,ee={},ne=(B,L)=>{w.broadcastedIndicesToOffset=!0;let fe=`${L.name}broadcastedIndicesTo${e}Offset`;if(fe in ee)return`${fe}(${B})`;let Se=[];for(let D=o-1;D>=0;D--){let ye=L.indicesGet("outputIndices",D+L.rank-o);Se.push(`${U(v,D)} * (${ye} % ${U(S,D)})`)}return ee[fe]=`fn ${fe}(outputIndices: ${L.type.indices}) -> u32 {
             return ${Se.length>0?Se.join("+"):"0u"};
           }`,`${fe}(${B})`},Y=(B,L)=>(()=>{if(y.storage===y.value)return`${e}[${B}]=${L};`;if(y.storage==="vec2<u32>"&&y.value==="i32")return`${e}[${B}]=vec2<u32>(u32(${L}), select(0u, 0xFFFFFFFFu, ${L} < 0));`;if(y.storage==="vec2<u32>"&&y.value==="u32")return`${e}[${B}]=vec2<u32>(u32(${L}), 0u);`;if(y.storage==="u32"&&y.value==="vec4<bool>")return`${e}[${B}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${L}));`;throw new Error(`not supported combination of storage type ${y.storage} and value type ${y.value} yet`)})(),te=B=>(()=>{if(y.storage===y.value)return`${e}[${B}]`;if(y.storage==="vec2<u32>"&&y.value==="i32")return`i32(${e}[${B}].x)`;if(y.storage==="vec2<u32>"&&y.value==="u32")return`u32(${e}[${B}].x)`;if(y.storage==="u32"&&y.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${B}] & 0xFFu), bool(${e}[${B}] & 0xFF00u), bool(${e}[${B}] & 0xFF0000u), bool(${e}[${B}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${y.storage} and value type ${y.value} yet`)})(),X=o<2?"":`
  fn get_${e}ByIndices(indices: ${y.indices}) -> ${f} {
    return ${te(`i2o_${e}(indices)`)};
  }`,V=o<2?"":(()=>{let B=l.map(fe=>`d${fe}: u32`).join(", "),L=l.map(fe=>`d${fe}`).join(", ");return`
  fn get_${e}(${B}) -> ${f} {
    return get_${e}ByIndices(${M(L)});
  }`})(),ie=(...B)=>{if(B.length!==o)throw new Error(`indices length must be ${o}`);let L=B.map(_).join(",");return o===0?te("0u"):o===1?te(L[0]):(w.get=!0,w.getByIndices=!0,w.indicesToOffset=!0,`get_${e}(${L})`)},he=B=>o<2?te(B):(w.getByIndices=!0,w.indicesToOffset=!0,`get_${e}ByIndices(${B})`),j=o<2?"":`
  fn set_${e}ByIndices(indices: ${y.indices}, value: ${f}) {
    ${Y(`i2o_${e}(indices)`,"value")}
  }`,me=o<2?"":(()=>{let B=l.map(fe=>`d${fe}: u32`).join(", "),L=l.map(fe=>`d${fe}`).join(", ");return`
  fn set_${e}(${B}, value: ${f}) {
    set_${e}ByIndices(${M(L)}, value);
  }`})();return{impl:()=>{let B=[],L=!1;return w.offsetToIndices&&(B.push(T),L=!0),w.indicesToOffset&&(B.push(E),L=!0),w.broadcastedIndicesToOffset&&(Object.values(ee).forEach(fe=>B.push(fe)),L=!0),w.set&&(B.push(me),L=!0),w.setByIndices&&(B.push(j),L=!0),w.get&&(B.push(V),L=!0),w.getByIndices&&(B.push(X),L=!0),!i&&L&&B.unshift(`const ${S} = ${y.indices}(${r.join(",")});`,`const ${v} = ${y.indices}(${O.computeStrides(r).join(",")});`),B.join(`
`)},type:y,offsetToIndices:k,indicesToOffset:z,broadcastedIndicesToOffset:ne,indices:M,indicesGet:U,indicesSet:F,set:(...B)=>{if(B.length!==o+1)throw new Error(`indices length must be ${o}`);let L=B[o];if(typeof L!="string")throw new Error("value must be string");let fe=B.slice(0,o).map(_).join(",");return o===0?Y("0u",L):o===1?Y(fe[0],L):(w.set=!0,w.setByIndices=!0,w.indicesToOffset=!0,`set_${e}(${fe}, ${L})`)},setByOffset:Y,setByIndices:(B,L)=>o<2?Y(B,L):(w.setByIndices=!0,w.indicesToOffset=!0,`set_${e}ByIndices(${B}, ${L});`),get:ie,getByOffset:te,getByIndices:he,usage:a,name:e,strides:v,shape:S,rank:o}},N=(e,t,r,a=1)=>br(e,t,r,"input",a),K=(e,t,r,a=1)=>br(e,t,r,"output",a),lc=(e,t,r)=>br(e,t,r,"atomicOutput",1),yn=(e,t,r,a=1)=>br(e,t,r,"internal",a),fu=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=or){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],a=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||a>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*a>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let n=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,i=n?`@builtin(global_invocation_id) global_id : vec3<u32>,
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
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},dc=(e,t)=>new fu(e,t)}),mu,na,gu,yu,_u,wu,Ve,pc,cc,At=q(()=>{re(),pe(),Ce(),ce(),mu=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},na=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),gu=(e,t)=>O.sortBasedOnPerm(e,na(e.length,t)),yu=(e,t,r,a)=>{let n=`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let i=0;i<t;++i)n+=`a[${e[i]}]=i[${i}];`;return n+="return a;}"},_u=(e,t)=>{let r=[],a=[];for(let n=0;n<e.length;++n)e[n]!==1&&r.push(e[n]),e[t[n]]!==1&&a.push(t[n]);return{newShape:r,newPerm:a}},wu=(e,t)=>{let r=0;for(let a=0;a<e.length;++a)if(t[e[a]]!==1){if(e[a]<r)return!1;r=e[a]}return!0},Ve=(e,t)=>{let r=e.dataType,a=e.dims.length,n=na(a,t),i=gu(e.dims,n),o=e.dims,l=i,d=a<2||wu(n,e.dims),p;if(d)return p=w=>{let b=N("input",r,o,4),S=K("output",r,l,4);return`
  ${w.registerUniform("output_size","u32").declareVariables(b,S)}
  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let w=O.size(i);return{outputs:[{dims:i,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(w/64/4)},programUniforms:[{type:12,data:Math.ceil(w/4)}]}},getShaderSource:p};let{newShape:f,newPerm:m}=_u(e.dims,n),y=O.areEqual(m,[2,3,1]),_=O.areEqual(m,[3,1,2]);if(f.length===2||y||_){o=y?[f[0],f[1]*f[2]]:_?[f[0]*f[1],f[2]]:f,l=[o[1],o[0]];let w=16;return p=b=>{let S=N("a",r,o.length),v=K("output",r,l.length);return`
  ${b.registerUniform("output_size","u32").declareVariables(S,v)}
  var<workgroup> tile : array<array<${v.type.value}, ${w+1}>, ${w}>;
  ${b.mainStart([w,w,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${w} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${w}u + local_id.x;
    let input_row = workgroup_id_x * ${w}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${S.getByIndices(`${S.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${w}u + local_id.x;
    let output_row = workgroup_id_y * ${w}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${v.setByIndices(`${v.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=O.size(i);return{outputs:[{dims:i,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(l[1]/w),y:Math.ceil(l[0]/w)},programUniforms:[{type:12,data:b},...Z(o,l)]}},getShaderSource:p}}return p=w=>{let b=N("a",r,o.length),S=K("output",r,l.length);return`
  ${w.registerUniform("output_size","u32").declareVariables(b,S)}

  ${yu(n,a,b,S)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${S.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${S.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let w=O.size(i);return{outputs:[{dims:i,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:[{type:12,data:w},...Z(o,l)]}},getShaderSource:p}},pc=(e,t)=>{mu(e.inputs,t.perm),e.compute(Ve(e.inputs[0],t.perm))},cc=e=>$e({perm:e.perm})}),bu,$u,vu,xu,Su,ku,Tu,Cu,Iu,Eu,Qe,hc,fc,mc,gc,yc,_c,wc,bc,$c,vc,u0=q(()=>{re(),pe(),ce(),_n(),At(),bu={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},$u={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},vu={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},xu={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Su=(e,t)=>{let r=[];for(let a=t-e;a<t;++a)r.push(a);return r},ku=(e,t)=>{let r=[],a=e.length;for(let i=0;i<a;i++)t.indexOf(i)===-1&&r.push(e[i]);let n=t.map(i=>e[i]);return[r,n]},Tu=(e,t)=>{let r=e.length+t.length,a=[],n=0;for(let i=0;i<r;i++)t.indexOf(i)===-1?a.push(e[n++]):a.push(1);return a},Cu=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Iu=(e,t)=>{let r=[];if(!Cu(e,t)){for(let a=0;a<t;++a)e.indexOf(a)===-1&&r.push(a);e.forEach(a=>r.push(a))}return r},Eu=(e,t,r,a,n,i,o)=>{let l=r[0].dims,d=O.size(i),p=O.size(o),f=N("_A",r[0].dataType,l),m=K("output",n,i),y=64;d===1&&(y=256);let _=`
          var<workgroup> aBestValues : array<f32, ${y}>;
       `,w=b=>`
        ${b.registerUniform("reduceSize","u32").declareVariables(f,m)}
        ${_}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${b.mainStart(y)}

          let outputIndex = global_idx / ${y};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${vu[a]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${y}) {
           let candidate = f32(${f.getByOffset("offset + k")});
           bestValue = ${bu[a]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${y}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${$u[a]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${m.setByOffset("outputIndex",`${a==="mean"?`${m.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${m.type.storage}(${xu[a]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${y}`,inputDependencies:["type"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:i,dataType:n}],dispatchGroup:{x:d},programUniforms:[{type:12,data:p}]})}},Qe=(e,t,r,a)=>{let n=e.inputs.length===1?r:Fa(e.inputs,r),i=n.axes;i.length===0&&!n.noopWithEmptyAxes&&(i=e.inputs[0].dims.map((_,w)=>w));let o=O.normalizeAxes(i,e.inputs[0].dims.length),l=o,d=e.inputs[0],p=Iu(l,e.inputs[0].dims.length);p.length>0&&(d=e.compute(Ve(e.inputs[0],p),{inputs:[0],outputs:[-1]})[0],l=Su(l.length,d.dims.length));let[f,m]=ku(d.dims,l),y=f;n.keepDims&&(y=Tu(f,o)),e.compute(Eu(t,n.cacheKey,[d],a,e.inputs[0].dataType,y,m),{inputs:[d]})},hc=(e,t)=>{Qe(e,"ReduceMeanShared",t,"mean")},fc=(e,t)=>{Qe(e,"ReduceL1Shared",t,"l1")},mc=(e,t)=>{Qe(e,"ReduceL2Shared",t,"l2")},gc=(e,t)=>{Qe(e,"ReduceLogSumExpShared",t,"logSumExp")},yc=(e,t)=>{Qe(e,"ReduceMaxShared",t,"max")},_c=(e,t)=>{Qe(e,"ReduceMinShared",t,"min")},wc=(e,t)=>{Qe(e,"ReduceProdShared",t,"prod")},bc=(e,t)=>{Qe(e,"ReduceSumShared",t,"sum")},$c=(e,t)=>{Qe(e,"ReduceSumSquareShared",t,"sumSquare")},vc=(e,t)=>{Qe(e,"ReduceLogSumShared",t,"logSum")}}),Ze,zu,mi,Fa,Xe,Au,Ou,Ru,Mu,Bu,Nu,Du,Pu,Uu,Wu,Ye,xc,Sc,kc,Tc,Cc,Ic,Ec,zc,Ac,Oc,_n=q(()=>{re(),pe(),Ce(),ce(),u0(),Ze=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},zu=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],mi=(e,t,r,a,n,i,o=!1,l=!1)=>{let d=[],p=r[0].dims,f=p.length,m=O.normalizeAxes(n,f),y=!l&&m.length===0;p.forEach((b,S)=>{y||m.indexOf(S)>=0?o&&d.push(1):d.push(b)});let _=d.length,w=O.size(d);return{name:e,shaderCache:t,getShaderSource:b=>{let S=[],v=N("_A",r[0].dataType,f),$=K("output",i,_),T=a(v,$,m),k=T[2];for(let C=0,E=0;C<f;C++)y||m.indexOf(C)>=0?(o&&E++,k=`for(var j${C}: u32 = 0; j${C} < ${p[C]}; j${C}++) {
                  ${T[2].includes("last_index")?`let last_index = j${C};`:""}
                  ${v.indicesSet("input_indices",C,`j${C}`)}
                  ${k}
                }`):(S.push(`${v.indicesSet("input_indices",C,$.indicesGet("output_indices",E))};`),E++);return`

        ${b.registerUniform("output_size","u32").declareVariables(v,$)}

        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${v.type.indices};
          let output_indices = ${$.offsetToIndices("global_idx")};

          ${S.join(`
`)}
          ${T[0]}       // init ops for reduce max/min
          ${T[1]}
          ${k}
          ${T[3]}
          ${T.length===4?$.setByOffset("global_idx","value"):T.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:d,dataType:i}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:[{type:12,data:w},...Z(p,d)]})}},Fa=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),$e({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Xe=(e,t,r,a)=>{let n=e.inputs,i=n.length===1?r:Fa(n,r);e.compute(mi(t,{hint:i.cacheKey,inputDependencies:["rank"]},[n[0]],i.noopWithEmptyAxes&&i.axes.length===0?zu:a,i.axes,n[0].dataType,i.keepDims,i.noopWithEmptyAxes),{inputs:[0]})},Au=(e,t)=>{Ze(e.inputs),Xe(e,"ReduceLogSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},Ou=(e,t)=>{Ze(e.inputs),Xe(e,"ReduceL1",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},Ru=(e,t)=>{Ze(e.inputs),Xe(e,"ReduceL2",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Mu=(e,t)=>{Ze(e.inputs),Xe(e,"ReduceLogSumExp",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},Bu=(e,t)=>{Ze(e.inputs),Xe(e,"ReduceMax",t,(r,a,n)=>{let i=[];for(let o=0;o<r.rank;o++)(n.indexOf(o)>=0||n.length===0)&&i.push(r.indicesSet("input_indices",o,0));return[`${i.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},Nu=(e,t)=>{Ze(e.inputs),Xe(e,"ReduceMean",t,(r,a,n)=>{let i=1;for(let o=0;o<r.rank;o++)(n.indexOf(o)>=0||n.length===0)&&(i*=e.inputs[0].dims[o]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${a.type.value}(sum / ${i});`]})},Du=(e,t)=>{Ze(e.inputs),Xe(e,"ReduceMin",t,(r,a,n)=>{let i=[];for(let o=0;o<r.rank;o++)(n.indexOf(o)>=0||n.length===0)&&i.push(`input_indices[${o}] = 0;`);return[`${i.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},Pu=(e,t)=>{Ze(e.inputs),Xe(e,"ReduceProd",t,(r,a)=>[`var value = ${a.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},Uu=(e,t)=>{Ze(e.inputs),Xe(e,"ReduceSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},Wu=(e,t)=>{Ze(e.inputs),Xe(e,"ReduceSumSquare",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Ye=(e,t,r)=>{if(t.length===0)return r;let a=1,n=1;for(let i=0;i<t.length;i++)t.indexOf(i)===-1?a*=e[i]:n*=e[i];return n<32&&a>1024},xc=(e,t)=>{Ye(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Nu(e,t):hc(e,t)},Sc=(e,t)=>{Ye(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ou(e,t):fc(e,t)},kc=(e,t)=>{Ye(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ru(e,t):mc(e,t)},Tc=(e,t)=>{Ye(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Mu(e,t):gc(e,t)},Cc=(e,t)=>{Ye(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Bu(e,t):yc(e,t)},Ic=(e,t)=>{Ye(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Du(e,t):_c(e,t)},Ec=(e,t)=>{Ye(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Pu(e,t):wc(e,t)},zc=(e,t)=>{Ye(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Uu(e,t):bc(e,t)},Ac=(e,t)=>{Ye(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Wu(e,t):$c(e,t)},Oc=(e,t)=>{Ye(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Au(e,t):vc(e,t)}}),sa,Rc,Mc,Ha,l0=q(()=>{re(),Ce(),_n(),sa=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Rc=(e,t)=>{sa(e.inputs);let r=(a,n,i)=>{let o=[];for(let l=0;l<a.rank;l++)(i.indexOf(l)>=0||i.length===0)&&o.push(`input_indices[${l}] = 0;`);return[`${o.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(mi("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Mc=(e,t)=>{sa(e.inputs);let r=(a,n,i)=>{let o=[];for(let l=0;l<a.rank;l++)(i.indexOf(l)>=0||i.length===0)&&o.push(`input_indices[${l}] = 0;`);return[`${o.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(mi("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Ha=e=>$e(e)}),Lu,Jr,qu,Vu,Gu,Or,Fu,Bc,wn=q(()=>{re(),pe(),gn(),ce(),Lu=(e,t)=>{let r=e[0],a=e[1],n=e[2],i=e[3],o=e[4],l=e[5];if(o&&l)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let d=r.dims[0],p=r.dims[1],f=r.dims[2];if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(a.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(a.dims[0]!==f)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(n.dims[0]!==a.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let m=n.dims[0]/3,y=m,_=y;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let T of t.qkvHiddenSizes)if(T%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");m=t.qkvHiddenSizes[0],y=t.qkvHiddenSizes[1],_=t.qkvHiddenSizes[2]}let w=p;if(m!==y)throw new Error("qkv_hidden_sizes first element should be same as the second");if(n.dims[0]!==m+y+_)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(o){if(y!==_)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(o.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(o.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(o.dims[1]!==d)throw new Error('Input "past" second dimension must be batch_size');if(o.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(o.dims[4]!==y/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=o.dims[3])}let S=w+b,v=-1,$=0;if(i)throw new Error("Mask not supported");if(o)throw new Error("past is not supported");if(l){if(l.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(l.dims[0]!==d||l.dims[1]!==t.numHeads||l.dims[2]!==p||l.dims[3]!==S)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:d,sequenceLength:p,pastSequenceLength:b,kvSequenceLength:w,totalSequenceLength:S,maxSequenceLength:v,inputHiddenSize:f,hiddenSize:m,vHiddenSize:_,headSize:Math.floor(m/t.numHeads),vHeadSize:Math.floor(_/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:$,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Jr=(e,t,r)=>t&&e?`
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
    `,qu=(e,t,r,a,n,i,o,l)=>{let d=Te(o?1:i),p=64,f=i/d;f<p&&(p=32);let m=Math.ceil(i/d/p),y=[{type:12,data:t},{type:12,data:r},{type:12,data:a},{type:12,data:n},{type:12,data:f},{type:12,data:m}],_=Ae(e.dataType,d),w=Be(1,d),b=["type"];o&&b.push("type"),l&&b.push("type");let S=v=>{let $=K("x",e.dataType,e.dims,d),T=[$],k=o?N("seq_lens",o.dataType,o.dims):void 0;k&&T.push(k);let C=l?N("total_sequence_length_input",l.dataType,l.dims):void 0;C&&T.push(C);let E=Be(e.dataType),z=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${p}>;
  var<workgroup> thread_sum: array<f32, ${p}>;
  ${v.registerUniforms(z).declareVariables(...T)}
  ${v.mainStart([p,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Jr(k,C,!1)}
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
        x[offset + i] = ${$.type.value}(${E}(1.0) / ${E}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${w}(x[offset + i]);
        x[offset + i] = ${$.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${o?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${$.type.value}(${E}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${p};${_};${d}`,inputDependencies:b},getShaderSource:S,getRunData:()=>({outputs:[],dispatchGroup:{x:Math.ceil(i/p),y:n,z:t*r},programUniforms:y})}},Vu=(e,t,r,a,n,i,o,l,d)=>{let p=o+i.kvSequenceLength,f=[i.batchSize,i.numHeads,i.sequenceLength,p],m=e>1&&a,y=i.kvNumHeads?i.kvNumHeads:i.numHeads,_=m?[i.batchSize,y,p,i.headSize]:void 0,w=i.nReps?i.nReps:1,b=i.scale===0?1/Math.sqrt(i.headSize):i.scale,S=Te(i.headSize),v=i.headSize/S,$=12,T={x:Math.ceil(p/$),y:Math.ceil(i.sequenceLength/$),z:i.batchSize*i.numHeads},k=[{type:12,data:i.sequenceLength},{type:12,data:v},{type:12,data:p},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:1,data:b},{type:12,data:o},{type:12,data:i.kvSequenceLength},{type:12,data:w}],C=m&&a&&O.size(a.dims)>0,E=["type","type"];C&&E.push("type"),n&&E.push("type"),l&&E.push("type"),d&&E.push("type");let z=[{dims:f,dataType:t.dataType,gpuDataType:0}];m&&z.push({dims:_,dataType:t.dataType,gpuDataType:0});let M=U=>{let F=N("q",t.dataType,t.dims,S),ee=N("key",r.dataType,r.dims,S),ne=[F,ee];if(C){let j=N("past_key",a.dataType,a.dims,S);ne.push(j)}n&&ne.push(N("attention_bias",n.dataType,n.dims));let Y=l?N("seq_lens",l.dataType,l.dims):void 0;Y&&ne.push(Y);let te=d?N("total_sequence_length_input",d.dataType,d.dims):void 0;te&&ne.push(te);let X=K("output",t.dataType,f),V=[X];m&&V.push(K("present_key",t.dataType,_,S));let ie=Be(1,S),he=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${$}u;

  var<workgroup> tileQ: array<${F.type.storage}, ${$*$}>;
  var<workgroup> tileK: array<${F.type.storage}, ${$*$}>;
  ${U.registerUniforms(he).declareVariables(...ne,...V)}
  ${U.mainStart([$,$,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${w===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${w===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Jr(Y,te,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${C&&m?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${m?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${ie}(0);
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
          value += ${ie}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(S){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${S}`)}})()};
        output[outputIdx] = ${X.type.value} (sum * uniforms.alpha) + ${n?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${S};${n!==void 0};${a!==void 0};${e}`,inputDependencies:E},getRunData:()=>({outputs:z,dispatchGroup:T,programUniforms:k}),getShaderSource:M}},Gu=(e,t,r,a,n,i,o=void 0,l=void 0)=>{let d=i+n.kvSequenceLength,p=n.nReps?n.nReps:1,f=n.vHiddenSize*p,m=e>1&&a,y=n.kvNumHeads?n.kvNumHeads:n.numHeads,_=m?[n.batchSize,y,d,n.headSize]:void 0,w=[n.batchSize,n.sequenceLength,f],b=12,S={x:Math.ceil(n.vHeadSize/b),y:Math.ceil(n.sequenceLength/b),z:n.batchSize*n.numHeads},v=[{type:12,data:n.sequenceLength},{type:12,data:d},{type:12,data:n.vHeadSize},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:12,data:f},{type:12,data:i},{type:12,data:n.kvSequenceLength},{type:12,data:p}],$=m&&a&&O.size(a.dims)>0,T=["type","type"];$&&T.push("type"),o&&T.push("type"),l&&T.push("type");let k=[{dims:w,dataType:t.dataType,gpuDataType:0}];m&&k.push({dims:_,dataType:t.dataType,gpuDataType:0});let C=E=>{let z=N("probs",t.dataType,t.dims),M=N("v",r.dataType,r.dims),U=[z,M];$&&U.push(N("past_value",a.dataType,a.dims));let F=o?N("seq_lens",o.dataType,o.dims):void 0;o&&U.push(F);let ee=l?N("total_sequence_length_input",l.dataType,l.dims):void 0;l&&U.push(ee);let ne=[K("output",t.dataType,w)];m&&ne.push(K("present_value",t.dataType,_));let Y=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${z.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${z.type.value}, ${b*b}>;
  ${E.registerUniforms(Y).declareVariables(...U,...ne)}
  ${E.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${p===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${p===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Jr(F,ee,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${$&&m?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${m?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${z.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${$&&m?`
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
  }`};return{name:"AttentionScore",shaderCache:{hint:`${a!==void 0};${e}`,inputDependencies:T},getRunData:()=>({outputs:k,dispatchGroup:S,programUniforms:v}),getShaderSource:C}},Or=(e,t,r,a,n,i,o,l,d,p,f=void 0,m=void 0)=>{let y=Math.min(e.outputCount,1+(o?1:0)+(l?1:0)),_=y>1?p.pastSequenceLength:0,w=_+p.kvSequenceLength,b=d&&O.size(d.dims)>0?d:void 0,S=[t,r];y>1&&o&&O.size(o.dims)>0&&S.push(o),b&&S.push(b),f&&S.push(f),m&&S.push(m);let v=e.compute(Vu(y,t,r,o,b,p,_,f,m),{inputs:S,outputs:y>1?[-1,1]:[-1]})[0];e.compute(qu(v,p.batchSize,p.numHeads,_,p.sequenceLength,w,f,m),{inputs:f&&m?[v,f,m]:[v],outputs:[]});let $=[v,a];y>1&&l&&O.size(l.dims)>0&&$.push(l),f&&$.push(f),m&&$.push(m),e.compute(Gu(y,v,a,l,p,_,f,m),{inputs:$,outputs:y>1?[0,2]:[0]})},Fu=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],a=t.sequenceLength,n=t.inputHiddenSize,i=t.headSize,o=12,l={x:Math.ceil(t.headSize/o),y:Math.ceil(t.sequenceLength/o),z:t.batchSize*t.numHeads},d=[e.inputs[0],e.inputs[1],e.inputs[2]],p=[{type:12,data:a},{type:12,data:n},{type:12,data:i},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],f=m=>{let y=K("output_q",d[0].dataType,r),_=K("output_k",d[0].dataType,r),w=K("output_v",d[0].dataType,r),b=N("input",d[0].dataType,d[0].dims),S=N("weight",d[1].dataType,d[1].dims),v=N("bias",d[2].dataType,d[2].dims),$=b.type.storage,T=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${o}u;
  var<workgroup> tileInput: array<${$}, ${o*o}>;
  var<workgroup> tileWeightQ: array<${$}, ${o*o}>;
  var<workgroup> tileWeightK: array<${$}, ${o*o}>;
  var<workgroup> tileWeightV: array<${$}, ${o*o}>;
  ${m.registerUniforms(T).declareVariables(b,S,v,y,_,w)}
  ${m.mainStart([o,o,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${$}(0);
    var valueK = ${$}(0);
    var valueV = ${$}(0);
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
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:l,programUniforms:p}),getShaderSource:f},{inputs:d,outputs:[-1,-1,-1]})},Bc=(e,t)=>{let r=Lu(e.inputs,t),[a,n,i]=Fu(e,r);return Or(e,a,n,i,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Hu,ju,Ku,Nc,d0=q(()=>{tt(),re(),pe(),Ce(),ce(),Hu=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(a,n,i)=>{let o=n.length;if(o!==a.length)throw new Error(`${i}: num dimensions != ${o}`);n.forEach((l,d)=>{if(l!==a[d])throw new Error(`${i}: dim[${d}] do not match`)})};if(e[0].dims.length>1){let a=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,a,"Invalid input scale"),r(e[2].dims,a,"Invalid input B"),r(e[3].dims,a,"Invalid input mean"),r(e[4].dims,a,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},ju=(e,t)=>{let{epsilon:r,spatial:a,format:n}=t,i=e[0].dims,o=a?Te(i[i.length-1]):1,l=n==="NHWC"&&i.length>1?o:1,d=O.size(i)/o,p=a,f=p?i.length:i,m=N("x",e[0].dataType,e[0].dims,o),y=N("scale",e[1].dataType,e[1].dims,l),_=N("bias",e[2].dataType,e[2].dims,l),w=N("inputMean",e[3].dataType,e[3].dims,l),b=N("inputVar",e[4].dataType,e[4].dims,l),S=K("y",e[0].dataType,f,o),v=()=>{let T="";if(a)T=`let cOffset = ${i.length===1?"0u":n==="NHWC"?`outputIndices[${i.length-1}] / ${o}`:"outputIndices[1]"};`;else if(n==="NCHW")T=`
            ${S.indicesSet("outputIndices","0","0")}
            let cOffset = ${S.indicesToOffset("outputIndices")};`;else{T=`var cIndices = ${y.type.indices}(0);
                       cIndices[0] = outputIndices[${i.length-1}];`;for(let k=1;k<y.rank;k++)T+=`cIndices[${k}] = outputIndices[${k}];`;T+=`let cOffset = ${y.indicesToOffset("cIndices")};`}return T},$=T=>`
  const epsilon = ${r};
  ${T.registerUniform("outputSize","u32").declareVariables(m,y,_,w,b,S)}
  ${T.mainStart()}
  ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${S.offsetToIndices(`global_idx * ${o}`)};
    ${v()}
    let scale = ${y.getByOffset("cOffset")};
    let bias = ${_.getByOffset("cOffset")};
    let inputMean = ${w.getByOffset("cOffset")};
    let inputVar = ${b.getByOffset("cOffset")};
    let x = ${m.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${S.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${a}_${o}`,inputDependencies:p?["rank","type","type","type","type"]:void 0},getShaderSource:$,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p?[{type:12,data:d},...Z(i)]:[{type:12,data:d}]})}},Ku=e=>$e(e),Nc=(e,t)=>{let{inputs:r,outputCount:a}=e,n=Ku({...t,outputCount:a});if(ve.webgpu.validateInputContent&&Hu(r,n),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(ju(r,n))}}),Qu,Zu,Dc,p0=q(()=>{pe(),ce(),Qu=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Zu=e=>{let t=e[0].dims,r=e[0].dims[2],a=O.size(t)/4,n=e[0].dataType,i=N("input",n,t,4),o=N("bias",n,[r],4),l=N("residual",n,t,4),d=K("output",n,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:p=>`
  const channels = ${r}u / 4;
  ${p.declareVariables(i,o,l,d)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let value = ${i.getByOffset("global_idx")}
      + ${o.getByOffset("global_idx % channels")} + ${l.getByOffset("global_idx")};
    ${d.setByOffset("global_idx","value")}
  }`}},Dc=e=>{Qu(e.inputs),e.compute(Zu(e.inputs))}}),Xu,_e,Pc,Uc,Wc,Lc,qc,Vc,Gc,Fc,Hc,Yu,jc,Kc,Qc,Zc,Er,Xc,ui,Yc,Jc,eh,th,rh,ih,ah,nh,sh,oh,uh,lh,dh,ph,ch,hh,oa,fh,ja,Ka,mh,gh,yh,Ju,el,_h,bn=q(()=>{re(),pe(),Ce(),ce(),Xu=(e,t,r,a,n,i,o)=>{let l=Math.ceil(t/4),d="";typeof n=="string"?d=`${n}(a)`:d=n("a");let p=N("inputData",r,[l],4),f=K("outputData",a,[l],4),m=[{name:"vec_size",type:"u32"}];return o&&m.push(...o),`
      ${e.registerUniforms(m).declareVariables(p,f)}

  ${i??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${p.getByOffset("global_idx")};
    ${f.setByOffset("global_idx",d)}
  }`},_e=(e,t,r,a,n,i=e.dataType,o,l)=>{let d=[{type:12,data:Math.ceil(O.size(e.dims)/4)}];return o&&d.push(...o),{name:t,shaderCache:{hint:n,inputDependencies:["type"]},getShaderSource:p=>Xu(p,O.size(e.dims),e.dataType,i,r,a,l),getRunData:p=>({outputs:[{dims:e.dims,dataType:i}],dispatchGroup:{x:Math.ceil(O.size(p[0].dims)/64/4)},programUniforms:d})}},Pc=e=>{e.compute(_e(e.inputs[0],"Abs","abs"))},Uc=e=>{e.compute(_e(e.inputs[0],"Acos","acos"))},Wc=e=>{e.compute(_e(e.inputs[0],"Acosh","acosh"))},Lc=e=>{e.compute(_e(e.inputs[0],"Asin","asin"))},qc=e=>{e.compute(_e(e.inputs[0],"Asinh","asinh"))},Vc=e=>{e.compute(_e(e.inputs[0],"Atan","atan"))},Gc=e=>{e.compute(_e(e.inputs[0],"Atanh","atanh"))},Fc=e=>$e(e),Hc=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(_e(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},Yu=e=>{let t,r,a=e.length>=2&&e[1].data!==0,n=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=a?e[1].getFloat32Array()[0]:-34028234663852886e22,r=n?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=a?e[1].getUint16Array()[0]:64511,r=n?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return $e({min:t,max:r})},jc=(e,t)=>{let r=t||Yu(e.inputs),a=Be(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Clip",n=>`clamp(${n}, vec4<${a}>(uniforms.min), vec4<${a}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:a},{name:"max",type:a}]),{inputs:[0]})},Kc=e=>{e.compute(_e(e.inputs[0],"Ceil","ceil"))},Qc=e=>{e.compute(_e(e.inputs[0],"Cos","cos"))},Zc=e=>{e.compute(_e(e.inputs[0],"Cosh","cosh"))},Er=e=>$e(e),Xc=(e,t)=>{let r=Be(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Elu",a=>`elu_vf32(${a})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},ui=(e="f32")=>`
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
}`,Yc=e=>{let t=Be(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,ui(t)))},Jc=e=>{e.compute(_e(e.inputs[0],"Exp","exp"))},eh=e=>{e.compute(_e(e.inputs[0],"Floor","floor"))},th=e=>{let t=Be(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,ui(t)))},rh=(e,t)=>{let r=Be(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"LeakyRelu",a=>`select(leaky_relu_alpha_ * ${a}, ${a}, ${a} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},ih=e=>{e.compute(_e(e.inputs[0],"Not",t=>`!${t}`))},ah=e=>{e.compute(_e(e.inputs[0],"Neg",t=>`-${t}`))},nh=e=>{e.compute(_e(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},sh=e=>{let t=Be(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},oh=e=>{e.compute(_e(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},uh=e=>$e(e),lh=(e,t)=>{let r=Be(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"HardSigmoid",a=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${a} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},dh=e=>{e.compute(_e(e.inputs[0],"Sin","sin"))},ph=e=>{e.compute(_e(e.inputs[0],"Sinh","sinh"))},ch=e=>{e.compute(_e(e.inputs[0],"Sqrt","sqrt"))},hh=e=>{e.compute(_e(e.inputs[0],"Tan","tan"))},oa=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,fh=e=>{e.compute(_e(e.inputs[0],"Tanh",oa))},ja=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${oa("v")};
}
`,Ka=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,mh=e=>{let t=Be(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"FastGelu",Ka,ja(t),void 0,e.inputs[0].dataType))},gh=(e,t)=>{let r=Be(e.inputs[0].dataType);return e.compute(_e(e.inputs[0],"ThresholdedRelu",a=>`select(vec4<${r}>(0.0), ${a}, ${a} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},yh=e=>{e.compute(_e(e.inputs[0],"Log","log"))},Ju=(e,t)=>`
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
`,el=e=>`quick_gelu_impl(${e})`,_h=(e,t)=>{let r=Be(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"QuickGelu",el,Ju(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),tl,rl,wh,c0=q(()=>{pe(),ce(),bn(),tl=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},rl=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=N("input",e[0].dataType,e[0].dims,4),a=N("bias",e[0].dataType,[e[0].dims[2]],4),n=K("output",e[0].dataType,t,4),i=O.size(t)/4,o=Ae(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:l=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${l.declareVariables(r,a,n)}

  ${ui(o)}

  ${l.mainStart()}
    ${l.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${n.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},wh=e=>{tl(e.inputs),e.compute(rl(e.inputs))}}),il,al,Je,bh,$h,vh,xh,Sh,kh,Th,Ch,Ih,Eh,h0=q(()=>{re(),pe(),ce(),il=(e,t,r,a,n,i,o,l,d,p,f,m)=>{let y,_;typeof l=="string"?y=_=($,T)=>`${l}((${$}),(${T}))`:typeof l=="function"?y=_=l:(y=l.scalar,_=l.vector);let w=K("outputData",f,a.length,4),b=N("aData",d,t.length,4),S=N("bData",p,r.length,4),v;if(n)if(i){let $=O.size(t)===1,T=O.size(r)===1,k=t.length>0&&t[t.length-1]%4===0,C=r.length>0&&r[r.length-1]%4===0;$||T?v=w.setByOffset("global_idx",_($?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),T?`${S.type.value}(${S.getByOffset("0")}.x)`:S.getByOffset("global_idx"))):v=`
            let outputIndices = ${w.offsetToIndices("global_idx * 4u")};
            let offsetA = ${b.broadcastedIndicesToOffset("outputIndices",w)};
            let offsetB = ${S.broadcastedIndicesToOffset("outputIndices",w)};
            ${w.setByOffset("global_idx",_(o||k?b.getByOffset("offsetA / 4u"):`${b.type.value}(${b.getByOffset("offsetA / 4u")}[offsetA % 4u])`,o||C?S.getByOffset("offsetB / 4u"):`${S.type.value}(${S.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else v=w.setByOffset("global_idx",_(b.getByOffset("global_idx"),S.getByOffset("global_idx")));else{if(!i)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let $=(T,k,C="")=>{let E=`aData[indexA${k}][componentA${k}]`,z=`bData[indexB${k}][componentB${k}]`;return`
            let outputIndices${k} = ${w.offsetToIndices(`global_idx * 4u + ${k}u`)};
            let offsetA${k} = ${b.broadcastedIndicesToOffset(`outputIndices${k}`,w)};
            let offsetB${k} = ${S.broadcastedIndicesToOffset(`outputIndices${k}`,w)};
            let indexA${k} = offsetA${k} / 4u;
            let indexB${k} = offsetB${k} / 4u;
            let componentA${k} = offsetA${k} % 4u;
            let componentB${k} = offsetB${k} % 4u;
            ${T}[${k}] = ${C}(${y(E,z)});
          `};f===9?v=`
            var data = vec4<u32>(0);
            ${$("data",0,"u32")}
            ${$("data",1,"u32")}
            ${$("data",2,"u32")}
            ${$("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:v=`
            ${$("outputData[global_idx]",0)}
            ${$("outputData[global_idx]",1)}
            ${$("outputData[global_idx]",2)}
            ${$("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(b,S,w)}

        ${m??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${v}
      }`},al=(e,t,r,a,n,i,o=r.dataType)=>{let l=r.dims.map(b=>Number(b)??1),d=a.dims.map(b=>Number(b)??1),p=!O.areEqual(l,d),f=l,m=O.size(l),y=!1,_=!1,w=[p];if(p){let b=sr.calcShape(l,d,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");f=b.slice(),m=O.size(f);let S=O.size(l)===1,v=O.size(d)===1,$=l.length>0&&l[l.length-1]%4===0,T=d.length>0&&d[d.length-1]%4===0;w.push(S),w.push(v),w.push($),w.push(T);let k=1;for(let C=1;C<f.length;C++){let E=l[l.length-C],z=d[d.length-C];if(E===z)k*=E;else break}k%4===0?(_=!0,y=!0):(S||v||$||T)&&(y=!0)}else y=!0;return w.push(y),{name:e,shaderCache:{hint:t+w.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>il(b,l,d,f,y,p,_,n,r.dataType,a.dataType,o,i),getRunData:()=>({outputs:[{dims:f,dataType:o}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(O.size(f)/4)},...Z(l,d,f)]})}},Je=(e,t,r,a,n,i)=>{e.compute(al(t,n??"",e.inputs[0],e.inputs[1],r,a,i))},bh=e=>{Je(e,"Add",(t,r)=>`${t}+${r}`)},$h=e=>{Je(e,"Div",(t,r)=>`${t}/${r}`)},vh=e=>{Je(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},xh=e=>{Je(e,"Mul",(t,r)=>`${t}*${r}`)},Sh=e=>{let t=N("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Je(e,"Pow",{scalar:(r,a)=>`pow_custom(${r},${a})`,vector:(r,a)=>`pow_vector_custom(${r},${a})`},`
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
      `)},kh=e=>{Je(e,"Sub",(t,r)=>`${t}-${r}`)},Th=e=>{Je(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Ch=e=>{Je(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Ih=e=>{Je(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Eh=e=>{Je(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),nl,sl,ol,ul,zh,Ah,f0=q(()=>{re(),pe(),Ce(),ce(),nl=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,a=e[r],n=a.dataType,i=a.dims.length;e.forEach((o,l)=>{if(l!==r){if(o.dataType!==n)throw new Error("input tensors should be one type");if(o.dims.length!==i)throw new Error("input tensors should have the same shape");o.dims.forEach((d,p)=>{if(p!==t&&d!==a.dims[p])throw new Error("non concat dimensions must match")})}})},sl=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,ol=(e,t)=>{let r=e.length,a=[];for(let n=0;n<r;++n){let i=t.setByOffset("global_idx",e[n].getByIndices("indices"));r===1?a.push(i):n===0?a.push(`if (inputIndex == ${n}u) { ${i} }`):n===r-1?a.push(`else { ${i} }`):a.push(`else if (inputIndex == ${n}) { ${i} }`)}return a.join(`
`)},ul=(e,t,r,a)=>{let n=O.size(r),i=new Array(e.length),o=new Array(e.length),l=0,d=[],p=[],f=[{type:12,data:n}];for(let b=0;b<e.length;++b)l+=e[b].dims[t],i[b]=l,p.push(e[b].dims.length),o[b]=N(`input${b}`,a,p[b]),d.push("rank"),f.push({type:12,data:i[b]});for(let b=0;b<e.length;++b)f.push(...Z(e[b].dims));f.push(...Z(r));let m=K("output",a,r.length),y=m.indicesGet("indices",t),_=Array.from(Array(i.length).keys()).map(b=>`uniforms.sizeInConcatAxis${b}`).join(","),w=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let S=0;S<e.length;S++)b.registerUniform(`sizeInConcatAxis${S}`,"u32");return b.declareVariables(...o,m)})()}

  ${sl(i.length,_)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${m.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${y});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${i.length}u>(${_});
      ${y} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${ol(o,m)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:r,dataType:a}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:f}),getShaderSource:w}},zh=(e,t)=>{let r=e.inputs,a=r[0].dims,n=O.normalizeAxis(t.axis,a.length);nl(r,n);let i=a.slice();i[n]=r.reduce((l,d)=>l+(d.dims.length>n?d.dims[n]:0),0);let o=r.filter(l=>O.size(l.dims)>0);e.compute(ul(o,n,i,r[0].dataType),{inputs:o})},Ah=e=>$e({axis:e.axis})}),Ht,jt,Kt,$n,Xt=q(()=>{re(),pe(),Ht=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},jt=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Kt=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},$n=e=>{let t=(e==null?void 0:e.activation)||"";if(t==="HardSigmoid"){let[r,a]=(e==null?void 0:e.activation_params)||[.2,.5];return{activation:t,alpha:r,beta:a}}else if(t==="Clip"){let[r,a]=(e==null?void 0:e.activation_params)||[oc,uc];return{activation:t,clipMax:a,clipMin:r}}else if(t==="LeakyRelu"){let[r]=(e==null?void 0:e.activation_params)||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Re,Oh,vn=q(()=>{Re=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Oh=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),Rh,m0=q(()=>{Rh=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Ar,xn,Sn=q(()=>{re(),pe(),ce(),Xt(),Ar=(e,t,r,a,n)=>{let i=a-r;return`
      ${Array.from({length:r}).map((o,l)=>`
      if (${Q(t.shape,l,t.rank)} != 1) {
        ${t.indicesSet(e,l,Q(n,l+i,a))}
      } else {
        ${t.indicesSet(e,l,0)}
      }`).join("")}
`},xn=(e,t,r,a,n=!1,i)=>{let o=e[0].dims,l=e[1].dims,d=o[o.length-2],p=l[l.length-1],f=o[o.length-1],m=Te(p),y=Te(f),_=Te(d),w=O.size(r)/m/_,b=e.length>2,S=a?a.slice(0,-2):r.slice(0,-2),v=[O.size(S),d,p],$=[{type:12,data:w},{type:12,data:d},{type:12,data:p},{type:12,data:f}];jt(t,$),$.push(...Z(S,o,l)),b&&$.push(...Z(e[2].dims)),$.push(...Z(v));let T=k=>{let C=yn("batch_dims",e[0].dataType,S.length),E=N("a",e[0].dataType,o.length,y),z=N("b",e[1].dataType,l.length,m),M=K("output",e[0].dataType,v.length,m),U=Ae(M.type.tensor),F=Ht(t,M.type.value,U),ee=[E,z],ne="";if(b){let X=n?m:1;ee.push(N("bias",e[2].dataType,e[2].dims.length,X)),ne=`${n?`value += bias[col / ${X}];`:`value += ${M.type.value}(bias[row + i]);`}`}let Y=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Kt(t,Y);let te=()=>{let X=`var a_data: ${E.type.value};`;for(let V=0;V<y;V++)X+=`
              let b_data${V} = b[(b_offset + (k + ${V}) * uniforms.N + col) / ${m}];`;for(let V=0;V<_;V++){X+=`a_data = a[(a_offset + (row + ${V}) * uniforms.K + k) / ${y}];`;for(let ie=0;ie<y;ie++)X+=`
            values[${V}] = fma(${z.type.value}(a_data${y===1?"":`[${ie}]`}), b_data${ie}, values[${V}]);
`}return X};return`
  ${k.registerUniforms(Y).registerInternalVariables(C).declareVariables(...ee,M)}
  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${m})) * ${m};
    var index1 = global_idx / (uniforms.N / ${m});
    let stride1 = uniforms.M / ${_};
    let row = (index1 % stride1) * ${_};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${C.offsetToIndices("batch")};`}

    var a_indices: ${E.type.indices};
    ${Ar("a_indices",E,E.rank-2,C.rank,"batch_indices")}
    ${E.indicesSet("a_indices",E.rank-2,0)}
    ${E.indicesSet("a_indices",E.rank-1,0)}
    let a_offset = ${E.indicesToOffset("a_indices")};

    var b_indices: ${z.type.indices};
    ${Ar("b_indices",z,z.rank-2,C.rank,"batch_indices")}
    ${z.indicesSet("b_indices",z.rank-2,0)}
    ${z.indicesSet("b_indices",z.rank-1,0)}
    let b_offset = ${z.indicesToOffset("b_indices")};
    var values: array<${M.type.value}, ${_}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${y}) {
      ${te()}
    }
    for (var i = 0u; i < ${_}u; i++) {
      var value = values[i];
      ${ne}
      ${F}
      let cur_indices = ${M.type.indices}(batch, row + i, col);
      let offset = ${M.indicesToOffset("cur_indices")};
      ${M.setByOffset(`offset / ${m}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${m};${y};${_};${n}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:$}),getShaderSource:T}}}),ll,dl,Qa,ua,pl,Za,cl,gi,kn=q(()=>{re(),pe(),ce(),Xt(),Sn(),vn(),ll=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,dl=(e,t)=>e?`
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
        }`,Qa=(e,t,r="f32",a,n=!1,i=32,o=!1,l=32)=>{let d=t[1]*e[1],p=t[0]*e[0],f=n?d:i,m=n?i:d,y=f/t[0],_=i/t[1];if(!((n&&y===4&&e[1]===4||!n&&(y===3||y===4))&&f%t[0]===0&&i%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${n} is true, innerElementSize ${y} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${y} must be 3 or 4.
  tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}. tileInner ${i} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${y}<${r}>, ${f/y}>, ${m}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${p/e[0]}>, ${i}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${y};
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

  let num_tiles = ${o?`${Math.ceil(l/i)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${o?`i32(globalId.z) * ${l}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${_};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${ll(n,a)}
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
          ${y===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${dl(n,y)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},ua=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,pl=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Za=(e,t,r="f32",a,n=!1,i=32,o=!1,l=32,d=!1)=>{let p=e[1]*t[1],f=e[0]*t[0],m=n?p:i,y=n?i:p;if(!(y%t[1]===0&&m%t[0]===0&&i%t[1]===0))throw new Error(`tileAHight ${y} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${m} must be divisible by workgroupSize[0]${t[0]}, tileInner ${i} must be divisible by workgroupSize[1]${t[1]}`);let _=y/t[1],w=m/t[0],b=i/t[1],S=d?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${p};
    let globalColStart = i32(workgroupId.x) * ${f};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${y}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${m}; inputCol = inputCol + ${t[0]}) {
          ${ua(n,a)}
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
      ${ua(n,a)}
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
      ${pl(n)}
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
  var<workgroup> mm_Asub : array<array<${r}, ${m}>, ${y}>;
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
    let num_tiles = ${o?`${Math.ceil(l/i)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${o?`i32(globalId.z) * ${l}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${S}
  }
`},cl=(e,t,r,a,n=!1)=>{let[i,o,l,d]=a,p=Ae(a[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${i.type.indices}) -> ${Re(e,p)} {
      var value = ${Re(e,p)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${o.type.indices};
        ${Ar("aIndices",o,o.rank-2,i.rank,"batchIndices")}
        ${o.indicesSet("aIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("aIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${i.type.indices}) -> ${Re(e,p)} {
      var value = ${Re(e,p)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${l.type.indices};
        ${Ar("bIndices",l,l.rank-2,i.rank,"batchIndices")}
        ${l.indicesSet("bIndices",l.rank-2,"u32(row)")}
        ${l.indicesSet("bIndices",l.rank-1,"u32(colIn)")}
        value = ${l.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Re(e,p)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${n?"bias[colIn]":`${Re(e,p)}(bias[row])`};`:""}
        ${r}
        ${d.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},gi=(e,t,r,a,n=!1,i)=>{let o=e[0].dims,l=e[1].dims,d=o.slice(0,-2),p=l.slice(0,-2),f=a?a.slice(0,-2):r.slice(0,-2),m=O.size(f),y=o[o.length-2],_=o[o.length-1],w=l[l.length-1],b=_%4===0&&w%4===0,S=y<=8?[4,1,1]:[4,4,1],v=[8,8,1],$=[Math.ceil(w/v[0]/S[0]),Math.ceil(y/v[1]/S[1]),Math.ceil(m/v[2]/S[2])],T=b?4:1,k=[...d,y,_/T],C=k.length,E=[...p,_,w/T],z=E.length,M=[m,y,w/T],U=[{type:6,data:y},{type:6,data:w},{type:6,data:_}];jt(t,U),U.push(...Z(f,k,E));let F=["rank","rank"],ee=e.length>2;ee&&(U.push(...Z(e[2].dims)),F.push("rank")),U.push(...Z(M));let ne=Y=>{let te=f.length,X=yn("batchDims",e[0].dataType,te,1),V=Ae(e[0].dataType),ie=N("a",e[0].dataType,C,T),he=N("b",e[1].dataType,z,T),j=K("result",e[0].dataType,M.length,T),me=[ie,he];if(ee){let D=n?T:1;me.push(N("bias",e[2].dataType,e[2].dims.length,D))}let B=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Kt(t,B);let L=Ae(j.type.tensor),fe=Ht(t,j.type.value,L),Se=cl(T,ee,fe,[X,ie,he,j],n);return`
  ${Y.registerUniforms(B).registerInternalVariables(X).declareVariables(...me,j)}
  ${Se}
  ${b?Qa(S,v,V,X):Za(S,v,V,X)}
                   `};return{name:"MatMul",shaderCache:{hint:`${S};${t.activation};${b};${n}`,inputDependencies:F},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:$[0],y:$[1],z:$[2]},programUniforms:U}),getShaderSource:ne}}}),hl,Mh,g0=q(()=>{re(),mt(),ce(),Xt(),vn(),m0(),kn(),hl=(e,t,r,a,n=!1,i,o=4,l=4,d=4,p="f32")=>{let f=U=>{switch(U){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${p}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${U} is not supported.`)}},m=U=>{switch(U){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${U} is not supported.`)}},y=e?`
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
    `,w=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",b=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",S=e?"row":"col",v=e?"col":"row",$=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${S} / outWidth;
    let outCol = ${S} % outWidth;

    let WRow = ${v} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${v} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${v} % inChannels;
    var resData = ${Re(o,p)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${w} && xCol >= 0 && xCol < ${b}) {
      ${y}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${f(o)}
    }
    return resData;`,T=e?t&&a?`
    let col = colIn * ${o};
    ${$}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${$}
    }
    return ${Re(o,p)}(0.0);`:a&&r?`
    let col = colIn * ${o};
    ${$}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${$}
    }
    return ${Re(o,p)}(0.0);`,k=e?a&&r?m(l):`
    let col = colIn * ${l};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m(l)}
    }
    return ${Re(l,p)}(0.0);`:`
    let col = colIn * ${l};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${m(l)}
    }
    return ${Re(l,p)}(0.0);`,C=Re(d,p),E=Re(e?o:l,p),z=Re(e?l:o,p),M=Ht(i,C,p);return`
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
      ${Oh(n)}
      ${M}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Mh=(e,t,r,a,n,i,o,l,d)=>{let p=t.format==="NHWC",f=p?e[0].dims[3]:e[0].dims[1],m=r[0],y=p?r[2]:r[3],_=p?r[1]:r[2],w=p?r[3]:r[1],b=p&&(f%4===0||f%3===0)&&w%4===0,S=p?w:y*_,v=p?y*_:w,$=[8,8,1],T=a<=8?[4,1,1]:[4,4,1],k=[Math.ceil(S/$[0]/T[0]),Math.ceil(v/$[1]/T[1]),Math.ceil(m/$[2]/T[2])];ge("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${k}`);let C=b?p&&f%4!==0?3:4:1,E=$[1]*T[1],z=$[0]*T[0],M=Math.max($[0]*C,$[1]),U=a%E===0,F=n%z===0,ee=i%M===0,ne=b?[C,4,4]:[1,1,1],Y=[{type:6,data:a},{type:6,data:n},{type:6,data:i},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];jt(t,Y),Y.push(...Z(e[0].dims,e[1].dims));let te=["rank","rank"];o&&(Y.push(...Z(e[2].dims)),te.push("rank")),Y.push(...Z(r));let X=V=>{let ie=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Kt(t,ie);let he=b?4:1,j=Ae(e[0].dataType),me=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${j}>`:j}) {
        result[flatIndex] = ${b?`vec4<${j}>`:j}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${j}>`:j}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,B=N("x",e[0].dataType,e[0].dims.length,C===3?1:C),L=N("w",e[1].dataType,e[1].dims.length,he),fe=[B,L],Se=K("result",e[0].dataType,r.length,he);if(o){let D=N("bias",e[2].dataType,e[2].dims.length,he);fe.push(D),me+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${j}>`:j} {
          return bias[coords.${p?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${Rh("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${V.registerUniforms(ie).declareVariables(...fe,Se)}
        ${me}
        ${hl(p,U,F,ee,o,t,ne[0],ne[1],ne[2],j)}
        ${b?Qa(T,$,j,void 0,!p,M):Za(T,$,j,void 0,!p,M,!1,void 0,l)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${C};${b};${U};${F};${ee};${E};${z};${M}`,inputDependencies:te},getRunData:()=>({outputs:[{dims:d?d(r):r,dataType:e[0].dataType}],dispatchGroup:{x:k[0],y:k[1],z:k[2]},programUniforms:Y}),getShaderSource:X}}}),fl,la,$r,ml,da,gl,Bh,Nh,y0=q(()=>{re(),mt(),pe(),ce(),Xt(),vn(),fl=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},la=e=>typeof e=="number"?[e,e,e]:e,$r=(e,t)=>t<=1?e:e+(e-1)*(t-1),ml=(e,t,r,a=1)=>{let n=$r(t,a);return Math.floor((e[0]*(r-1)-r+n)/2)},da=(e,t,r,a,n)=>{n==null&&(n=ml(e,t[0],a[0]));let i=[0,0,0,r];for(let o=0;o<3;o++)e[o]+2*n>=t[o]&&(i[o]=Math.trunc((e[o]-t[o]+2*n)/a[o]+1));return i},gl=(e,t,r,a,n,i,o,l,d,p)=>{let f,m,y,_;if(e==="VALID"&&(e=0),typeof e=="number"){f={top:e,bottom:e,left:e,right:e,front:e,back:e};let w=da([t,r,a,1],[l,d,p],1,[n,i,o],e);m=w[0],y=w[1],_=w[2]}else if(Array.isArray(e)){if(!e.every((b,S,v)=>b===v[0]))throw Error(`Unsupported padding parameter: ${e}`);f={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let w=da([t,r,a,1],[l,d,p],1,[n,i,o],e[0]);m=w[0],y=w[1],_=w[2]}else if(e==="SAME_UPPER"){m=Math.ceil(t/n),y=Math.ceil(r/i),_=Math.ceil(a/o);let w=(m-1)*n+l-t,b=(y-1)*i+d-r,S=(_-1)*o+p-a,v=Math.floor(w/2),$=w-v,T=Math.floor(b/2),k=b-T,C=Math.floor(S/2),E=S-C;f={top:T,bottom:k,left:C,right:E,front:v,back:$}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:f,outDepth:m,outHeight:y,outWidth:_}},Bh=(e,t,r,a,n,i=!1,o="channelsLast")=>{let l,d,p,f,m;if(o==="channelsLast")[l,d,p,f,m]=e;else if(o==="channelsFirst")[l,m,d,p,f]=e;else throw new Error(`Unknown dataFormat ${o}`);let[y,,_,w,b]=t,[S,v,$]=la(r),[T,k,C]=la(a),E=$r(_,T),z=$r(w,k),M=$r(b,C),{padInfo:U,outDepth:F,outHeight:ee,outWidth:ne}=gl(n,d,p,f,S,v,$,E,z,M),Y=i?y*m:y,te=[0,0,0,0,0];return o==="channelsFirst"?te=[l,Y,F,ee,ne]:o==="channelsLast"&&(te=[l,F,ee,ne,Y]),{batchSize:l,dataFormat:o,inDepth:d,inHeight:p,inWidth:f,inChannels:m,outDepth:F,outHeight:ee,outWidth:ne,outChannels:Y,padInfo:U,strideDepth:S,strideHeight:v,strideWidth:$,filterDepth:_,filterHeight:w,filterWidth:b,effectiveFilterDepth:E,effectiveFilterHeight:z,effectiveFilterWidth:M,dilationDepth:T,dilationHeight:k,dilationWidth:C,inShape:e,outShape:te,filterShape:t}},Nh=(e,t,r,a,n,i)=>{let o=i==="channelsLast";o?e[0].dims[3]:e[0].dims[1];let l=[64,1,1],d={x:r.map((S,v)=>v)},p=[Math.ceil(fl(d.x.map(S=>r[S]))/l[0]),1,1];ge("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${p}`);let f=1,m=O.size(r),y=[{type:12,data:m},{type:12,data:a},{type:12,data:n},{type:12,data:t.strides},{type:12,data:t.dilations}];jt(t,y),y.push(...Z(e[0].dims,e[1].dims));let _=["rank","rank"],w=e.length===3;w&&(y.push(...Z(e[2].dims)),_.push("rank")),y.push(...Z(r));let b=S=>{let v=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:a.length},{name:"pads",type:"u32",length:n.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Kt(t,v);let $=1,T=Ae(e[0].dataType),k=N("x",e[0].dataType,e[0].dims.length,f),C=N("W",e[1].dataType,e[1].dims.length,$),E=[k,C],z=K("result",e[0].dataType,r.length,$),M="";if(w){let ee=N("bias",e[2].dataType,e[2].dims.length,$);E.push(ee),M+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${T} {
          return bias[${o?Q("coords",4,5):Q("coords",1,5)}];
        }`}let U=Re(f,T),F=Ht(t,U,T);return`
            ${M}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${k.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${C.getByIndices("aIndices")};
            }
          ${S.registerUniforms(v).declareVariables(...E,z)}
          ${S.mainStart()}
          ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${z.offsetToIndices("global_idx")};
              let batch = ${Q("coords",0,k.rank)};
              let d2 = ${o?Q("coords",k.rank-1,k.rank):Q("coords",1,k.rank)};
              let xFRCCorner = vec3<u32>(${o?Q("coords",1,k.rank):Q("coords",2,k.rank)},
              ${o?Q("coords",2,k.rank):Q("coords",3,k.rank)},
              ${o?Q("coords",3,k.rank):Q("coords",4,k.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${o?Q("uniforms.x_shape",1,k.rank):Q("uniforms.x_shape",2,k.rank)};
              let xShapeZ = ${o?Q("uniforms.x_shape",2,k.rank):Q("uniforms.x_shape",3,k.rank)};
              let xShapeW = ${o?Q("uniforms.x_shape",3,k.rank):Q("uniforms.x_shape",4,k.rank)};
              let xShapeU = ${o?Q("uniforms.x_shape",4,k.rank):Q("uniforms.x_shape",1,k.rank)};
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
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${o};${f};${w}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:p[0],y:p[1],z:p[2]},programUniforms:y}),getShaderSource:b}}}),Dh,Ph,_0=q(()=>{re(),pe(),ce(),Xt(),Dh=(e,t,r,a)=>{let n=e.length>2,i=n?"value += b[output_channel];":"",o=e[0].dims,l=e[1].dims,d=t.format==="NHWC",p=d?r[3]:r[1],f=p/t.group,m=d&&f>=4?Te(p):1,y=O.size(r)/m,_=[{type:12,data:y},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:f}];jt(t,_),_.push(...Z(o,[l[0],l[1],l[2],l[3]/m]));let w=n?["rank","rank","rank"]:["rank","rank"];_.push(...Z([r[0],r[1],r[2],r[3]/m]));let b=S=>{let v=K("output",e[0].dataType,r.length,m),$=Ae(v.type.tensor),T=Ht(t,v.type.value,$),k=N("x",e[0].dataType,o.length),C=N("w",e[1].dataType,l.length,m),E=[k,C];n&&E.push(N("b",e[2].dataType,e[2].dims,m));let z=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Kt(t,z);let M=d?`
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
  ${S.registerUniforms(z).declareVariables(...E,v)}

  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${v.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${d?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${d?1:2}], outputIndices[${d?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${m} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${d?2:1}];

    var value: ${v.type.value} = ${v.type.value}(0);
    ${M}
    ${i}
    ${T}
    ${v.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${m}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:_}),getShaderSource:b}},Ph=(e,t,r,a)=>{let n=e.length>2,i=Te(r[3]),o=Te(r[2]),l=O.size(r)/i/o,d=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/i],p=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/i],f=[r[0],r[1],r[2],r[3]/i],m=[{type:12,data:l},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];jt(t,m),m.push(...Z(d,p,f));let y=(o-1)*t.strides[1]+p[1],_=w=>{let b=K("output",e[0].dataType,f.length,i),S=Ae(b.type.tensor),v=Ht(t,b.type.value,S),$=N("x",e[0].dataType,d.length,i),T=N("w",e[1].dataType,p.length,i),k=[$,T];n&&k.push(N("b",e[2].dataType,e[2].dims,i));let C=n?"value += b[output_channel];":"",E=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Kt(t,E),`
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

    var x_vals: array<${$.type.value}, ${y}>;
    var values: array<${b.type.value}, ${o}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${p[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${y}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${$.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${$.type.value}(0);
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
      ${v}
      ${b.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${i};${o};${y};${p[0]};${p[1]}`,inputDependencies:n?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:m}),getShaderSource:_}}}),yl,ei,_l,ti,Xa,pa,wl,bl,Ya,w0=q(()=>{pe(),g0(),y0(),kn(),_0(),Xt(),Sn(),At(),yl=(e,t,r,a,n,i)=>{let o=e[0],l=e.slice(i?1:2,i?3:4),d=l.length,p=t[0],f=t.slice(2).map((y,_)=>y+(y-1)*(r[_]-1)),m=l.map((y,_)=>y+a[_]+a[_+d]).map((y,_)=>Math.floor((y-f[_]+n[_])/n[_]));return m.splice(0,0,o),m.splice(i?3:1,0,p),m},ei=[2,3,1,0],_l=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[1]*t.group;if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},ti=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let i=2;i<t[1].dims.length;++i)r[i-2]===0&&(r[i-2]=t[1].dims[i]);let a=e.pads.slice();fi.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,a,e.format==="NHWC",e.autoPad);let n=Object.assign({},e);return Object.assign(n,{kernelShape:r,pads:a}),n},Xa=e=>{let t=$n(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],n=e.dilations,i=e.group,o=e.kernel_shape,l=e.pads,d=e.strides,p=e.w_is_const();return{autoPad:a,format:r,dilations:n,group:i,kernelShape:o,pads:l,strides:d,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},pa=(e,t,r,a)=>{let n=r.format==="NHWC",i=yl(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,n);if(r.group!==1){let E=[t[0]];if(n){let z=e.kernelCustomData.wT??e.compute(Ve(t[1],ei),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=z),E.push(z)}else E.push(t[1]);t.length===3&&E.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&n&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(Ph(E,r,i,a),{inputs:E}):e.compute(Dh(E,r,i,a),{inputs:E});return}let o=t.length===3,l=t[0].dims[n?1:2],d=t[0].dims[n?2:3],p=t[0].dims[n?3:1],f=t[1].dims[2],m=t[1].dims[3],y=i[n?1:2],_=i[n?2:3],w=i[n?3:1],b=n&&f===l&&m===d&&r.pads[0]===0&&r.pads[1]===0;if(b||f===1&&m===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let E=i[0],z,M,U,F=[];if(n){let Y=e.kernelCustomData.wT??e.compute(Ve(t[1],ei),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=Y),b){let te=l*d*p;z=t[0].reshape([1,E,te]),M=Y.reshape([1,te,w]),U=[1,E,w]}else z=t[0].reshape([E,l*d,p]),M=Y.reshape([1,p,w]),U=[E,y*_,w];F.push(z),F.push(M)}else z=t[0].reshape([E,p,l*d]),M=t[1].reshape([1,w,p]),U=[E,w,y*_],F.push(M),F.push(z);o&&F.push(t[2]);let ee=U[2],ne=F[0].dims[F[0].dims.length-1];ee<8&&ne<8?e.compute(xn(F,r,i,U,n,a),{inputs:F}):e.compute(gi(F,r,i,U,n,a),{inputs:F});return}let S=!0,v=e.kernelCustomData.wT??e.compute(Ve(t[1],ei),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=v);let $=[t[0],v];o&&$.push(t[2]);let T=n?y*_:w,k=n?w:y*_,C=f*m*p;e.compute(Mh($,r,i,T,k,C,o,S,a),{inputs:$})},wl=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let n=[0,t.pads[0],0,t.pads[1]],i=[1].concat(t.strides),o=[1].concat(t.dilations),l=[1].concat(t.kernelShape),d=ti({...t,pads:n,strides:i,dilations:o,kernelShape:l},a);pa(e,a,d,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},bl=(e,t,r)=>{let a=r.format==="NHWC"?"channelsLast":"channelsFirst",n=ti(r,t),i=r.autoPad==="NOTSET"?r.pads:r.autoPad,o=Bh(t[0].dims,t[1].dims,r.strides,r.dilations,i,!1,a);e.compute(Nh(t,n,o.outShape,[o.filterDepth,o.filterHeight,o.filterWidth],[o.padInfo.front,o.padInfo.top,o.padInfo.left],a))},Ya=(e,t)=>{if(_l(e.inputs,t),e.inputs[0].dims.length===3)wl(e,t);else if(e.inputs[0].dims.length===5)bl(e,e.inputs,t);else{let r=ti(t,e.inputs);pa(e,e.inputs,r)}}}),Uh,b0=q(()=>{re(),mt(),pe(),ce(),Uh=(e,t,r)=>{let a=e.length>2,n=t.outputShape,i=t.format==="NHWC",o=t.group,l=e[1].dims,d=l[2]/o,p=l[3],f=i?Te(d):1,m=i?Te(p):1,y=i?p===1?f:m:1,_=O.size(n)/m,w=[Math.ceil(_/64),1,1];ge("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${w}`);let b=["rank","rank"],S=[t.strides[0],t.strides[1]],v=[t.kernelShape[i?1:2],t.kernelShape[i?2:3]],$=[t.dilations[0],t.dilations[1]],T=[v[0]+(t.dilations[0]<=1?0:(t.kernelShape[i?1:2]-1)*(t.dilations[0]-1)),v[1]+(t.dilations[1]<=1?0:(t.kernelShape[i?2:3]-1)*(t.dilations[1]-1))],k=[T[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),T[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],C=[{type:12,data:_},{type:12,data:S},{type:12,data:v},{type:12,data:$},{type:12,data:T},{type:6,data:k},{type:12,data:d},{type:12,data:p},...Z(e[0].dims,e[1].dims)];a&&(C.push(...Z(e[2].dims)),b.push("rank")),C.push(...Z(n));let E=z=>{let M=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:S.length},{name:"filter_dims",type:"u32",length:v.length},{name:"dilations",type:"u32",length:v.length},{name:"effective_filter_dims",type:"u32",length:T.length},{name:"pads",type:"i32",length:k.length},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],U=Ae(e[0].dataType),F=i?1:2,ee=i?2:3,ne=i?3:1,Y=N("W",e[1].dataType,e[1].dims.length,y),te=N("Dy",e[0].dataType,e[0].dims.length,f),X=[te,Y];a&&X.push(N("bias",e[2].dataType,[n[ne]].length,m));let V=K("result",e[0].dataType,n.length,m),ie=()=>{let j="";if(f===1)j+=`
        let w_offset = ${Y.indicesToOffset(`${Y.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
        let wValue = ${Y.getByOffset(`w_offset / ${y}`)};
        dotProd = dotProd + xValue * wValue;`;else if(p===1)j+=`
          let wValue = ${Y.getByOffset(`${Y.indicesToOffset(`${Y.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)} / ${y}`)};
          dotProd = dotProd + dot(xValue, wValue);`;else for(let me=0;me<f;me++)j+=`
            let wValue${me} = ${Y.getByOffset(`${Y.indicesToOffset(`${Y.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${me}, wOutChannel)`)} / ${y}`)};
            dotProd = dotProd + xValue[${me}] * wValue${me};`;return j},he=`
            let outputIndices = ${V.offsetToIndices(`global_idx * ${m}`)};
            let batch = ${V.indicesGet("outputIndices",0)};
            let d1 = ${V.indicesGet("outputIndices",ne)};
            let r = ${V.indicesGet("outputIndices",F)};
            let c = ${V.indicesGet("outputIndices",ee)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${V.type.value}(0.0);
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
                  let xValue = ${i?te.getByOffset(`${te.indicesToOffset(`${te.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f}`):te.get("batch","inputChannel","idyR","idyC")};
                  ${ie()}
                  inputChannel = inputChannel + ${f};
                }
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${a?` + bias[d1 / ${m}]`:""};
            ${V.setByOffset("global_idx","value")};
          `;return`
    ${z.registerUniforms(M).declareVariables(...X,V)}
      ${z.mainStart()}
      ${z.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${he}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${f}${y}${m}${p===1}`,inputDependencies:b},getRunData:()=>({dispatchGroup:{x:w[0],y:w[1],z:w[2]},outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],programUniforms:C}),getShaderSource:E}}}),$l,vl,xl,ca,Wh,Sl,ha,kl,Lh,$0=q(()=>{b0(),Xt(),At(),$l=(e,t,r,a,n,i)=>(e-1)*t+r+(a-1)*n+1-i,vl=(e,t,r,a,n)=>{let i=Math.floor(e/2);t==="SAME_UPPER"?(r[a]=i,r[n]=e-i):t==="SAME_LOWER"&&(r[a]=e-i,r[n]=i)},xl=(e,t,r,a,n,i,o,l,d,p)=>{let f=e.length-2,m=p.length===0;d.length<f&&d.push(...Array(f-d.length).fill(0));let y=e[0],_=t[l?3:1]*n;for(let w=0,b=e.length-f-(l?1:0);w<f;++w,++b){let S=e[b],v=m?S*o[w]:p[w],$=$l(S,o[w],i[w],t[b],r[w],v);vl($,a,i,w,w+f),m&&p.push(o[w]*(S-1)+d[w]+(t[b]-1)*r[w]+1-i[w]-i[w+f])}p.splice(0,0,y),p.splice(l?3:1,0,_)},ca=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((m,y)=>m*y,1)===0){r.length=0;for(let m=2;m<t[1].dims.length;++m)r.push(t[1].dims[m])}let a=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(a?3:1,0,t[1].dims[1]);let n=e.pads.slice(),i=e.outputShape.slice(),o=e.outputPadding.slice(),l=t[0].dims,d=e.dilations.slice();if(d.reduce((m,y)=>m+y,0)===0){let m=t[0].dims.length-2;d=new Array(m).fill(1)}let p=e.strides.slice();if(p.reduce((m,y)=>m+y,0)===0){let m=t[0].dims.length-2;p=new Array(m).fill(1)}xl(l,r,d,e.autoPad,e.group,n,p,a,o,i);let f=Object.assign({},e);return Object.assign(f,{kernelShape:r,pads:n,outputPadding:o,outputShape:i,dilations:d,strides:p}),f},Wh=e=>{let t=$n(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],n=e.dilations,i=e.group,o=e.kernelShape,l=e.pads,d=e.strides,p=e.wIsConst(),f=e.outputPadding,m=e.outputShape;return{autoPad:a,format:r,dilations:n,group:i,kernelShape:o,outputPadding:f,outputShape:m,pads:l,strides:d,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},Sl=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[0];if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.reduce((o,l)=>o+l,0)>0&&t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.reduce((o,l)=>o+l,0)>0&&t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.reduce((o,l)=>o+l,0)>0&&t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.outputPadding.length!==i&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${i}D`);if(t.kernelShape.reduce((o,l)=>o+l,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},ha=(e,t,r,a)=>{let n=e.kernelCustomData.wT??e.compute(Ve(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=n);let i=[t[0],n];t.length===3&&i.push(t[2]),e.compute(Uh(i,r,a),{inputs:i})},kl=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let n=t.kernelShape;(n.length===0||n[0]===0)&&(n=[e.inputs[1].dims[2]]);let i=t.dilations;(i.length===0||i[0]===0)&&(i=[1]);let o=t.strides;(o.length===0||o[0]===0)&&(o=[1]);let l=t.pads;l.length===0&&(l=[0,0]),l=[0,l[0],0,l[1]],o=[1].concat(o),i=[1].concat(i),n=[1].concat(n);let d=t.outputPadding;d=[0].concat(d);let p=ca({...t,pads:l,strides:o,dilations:i,kernelShape:n,outputPadding:d},a);ha(e,a,p,f=>r?[f[0],f[2],f[3]]:[f[0],f[1],f[3]])},Lh=(e,t)=>{if(Sl(e.inputs,t),e.inputs[0].dims.length===3)kl(e,t);else{let r=ca(t,e.inputs);ha(e,e.inputs,r)}}}),Tl,qh,Vh,v0=q(()=>{re(),pe(),Ce(),ce(),Tl=(e,t,r,a)=>{let n=O.size(t),i=t.length,o=N("input",e,i),l=K("output",e,i),d=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),p=O.normalizeAxis(d,i),f=m=>{let y=` i32(${o.indicesGet("inputIndices","uniforms.axis")}) `,_=Q("uniforms.input_shape","uniforms.axis",i),w=a.reverse?y+(a.exclusive?" + 1":""):"0",b=a.reverse?_:y+(a.exclusive?"":" + 1");return`
                ${m.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(o,l)}
                ${m.mainStart()}
                  ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${l.offsetToIndices("global_idx")};
                  var sum = ${l.type.value}(0);
                  let first : i32 = ${w};
                  let last : i32 = ${b};
                  for (var i : i32 = first; i < last; i++) {
                    ${o.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${o.getByIndices("inputIndices")};
                  }
                  ${l.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:a.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},{type:12,data:p},...Z(t,t)]}),getShaderSource:f}},qh=(e,t)=>{let r=e.inputs[0].dims,a=e.inputs[0].dataType,n=e.inputs[1];e.compute(Tl(a,r,n,t),{inputs:[0]})},Vh=e=>{let t=e.exclusive===1,r=e.reverse===1;return $e({exclusive:t,reverse:r})}}),Cl,Il,El,Gh,Fh,x0=q(()=>{re(),pe(),Ce(),ce(),Cl=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Il=(e,t,r,a)=>{let n=[];n.push(`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let i=0;i<t;++i)n.push(r.indicesSet("a",e[i],`i[${i}]`));return n.push("return a;}"),n.join(`
`)},El=(e,t)=>{let r,a,n,i,o,l,d=t.format==="NHWC",p=t.blocksize,f=t.mode==="DCR";d?([r,a,n,i]=e.dims,o=f?[r,a,n,p,p,i/p**2]:[r,a,n,i/p**2,p,p],l=f?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,a,n,i]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],o=f?[r,p,p,i/p**2,a,n]:[r,i/p**2,p,p,a,n],l=f?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let m=e.reshape(o),y=m.dims.length,_=e.dataType,w=N("a",_,y),b=K("output",_,y),S=v=>`
  ${v.registerUniform("output_size","u32").declareVariables(w,b)}

  ${Il(l,y,w,b)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",w.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:v=>{let $=d?[r,a*p,n*p,i/p**2]:[r,i/p**2,a*p,n*p],T=O.size($),k=m.dims,C=O.sortBasedOnPerm(k,l);return{outputs:[{dims:$,dataType:v[0].dataType}],dispatchGroup:{x:Math.ceil(T/64)},programUniforms:[{type:12,data:T},...Z(k,C)]}},getShaderSource:S}},Gh=(e,t)=>{Cl(e.inputs),e.compute(El(e.inputs[0],t))},Fh=e=>$e({blocksize:e.blocksize,mode:e.mode,format:e.format})}),ri,vr,fa,zl,Al,Ol,Rl,ma,Ml,Hh,jh,S0=q(()=>{re(),pe(),Ce(),ce(),ri="[a-zA-Z]|\\.\\.\\.",vr="("+ri+")+",fa="^"+vr+"$",zl="("+vr+",)*"+vr,Al="^"+zl+"$",Ol=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},Rl=class{constructor(e,t){var n;this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,a]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(Al)))throw new Error("Invalid LHS term");if(r.split(",").forEach((i,o)=>{let l=e[o].dims.slice();if(!i.match(RegExp(fa)))throw new Error("Invalid LHS term");let d=this.processTerm(i,!0,l,o);this.lhs.push(d)}),a==="")a+=[...this.symbolToInfo.entries()].filter(([i,o])=>o.count===1||i==="...").map(([i])=>i).join("");else if(!a.match(RegExp(vr)))throw new Error("Invalid RHS");(n=a.match(RegExp(ri,"g")))==null||n.forEach(i=>{if(i==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let o=this.symbolToInfo.get(i);if(o===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(o.dimValue)}}),this.rhs=this.processTerm(a,!1,this.outputDims)}addSymbol(e,t,r){let a=this.symbolToInfo.get(e);if(a!==void 0){if(a.dimValue!==t&&a.count!==1)throw new Error("Dimension mismatch");a.count++,a.inputIndices.push(r)}else a={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,a)}processTerm(e,t,r,a=-1){let n=r.length,i=!1,o=[],l=0;if(!e.match(RegExp(fa))&&!t&&e!=="")throw new Error("Invalid LHS term");let d=e.match(RegExp(ri,"g")),p=new Ol(a);return d==null||d.forEach((f,m)=>{if(f==="..."){if(i)throw new Error("Only one ellipsis is allowed per input term");i=!0;let y=n-d.length+1;if(y<0)throw new Error("Ellipsis out of bounds");if(o=r.slice(l,l+y),this.hasEllipsis){if(this.ellipsisDims.length!==o.length||this.ellipsisDims.toString()!==o.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=o;else throw new Error("Ellipsis must be specified in the LHS");for(let _=0;_<o.length;_++){let w=String.fromCharCode(48+_);p.addSymbol(w,m+_),this.addSymbol(w,r[l++],a)}}else p.addSymbol(f,m+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(f,r[l++],a)}),p}},ma=e=>e+"_max",Ml=(e,t,r,a)=>{let n=e.map(p=>p.length).map((p,f)=>N(`input${f}`,t,p)),i=O.size(a),o=K("output",t,a.length),l=[...r.symbolToInfo.keys()].filter(p=>!r.rhs.symbolToIndices.has(p)),d=p=>{let f=[],m="var prod = 1.0;",y="var sum = 0.0;",_="sum += prod;",w=[],b=[],S=[],v=[],$=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((k,C)=>{var E;if(r.rhs.symbolToIndices.has(C)){let z=(E=r.rhs.symbolToIndices.get(C))==null?void 0:E[0];z!==void 0&&r.lhs.forEach((M,U)=>{if(k.inputIndices.includes(U)){let F=M.symbolToIndices.get(C);if(F===void 0)throw new Error("Invalid symbol error");F.forEach(ee=>{f.push(`${n[U].indicesSet(`input${U}Indices`,ee,o.indicesGet("outputIndices",z))}`)})}})}else r.lhs.forEach((z,M)=>{if(k.inputIndices.includes(M)){let U=z.symbolToIndices.get(C);if(U===void 0)throw new Error("Invalid symbol error");U.forEach(F=>{w.push(`${n[M].indicesSet(`input${M}Indices`,F,`${C}`)}`)}),v.push(`prod *= ${n[M].getByIndices(`input${M}Indices`)};`)}}),b.push(`for(var ${C}: u32 = 0; ${C} < uniforms.${ma(C)}; ${C}++) {`),S.push("}")});let T=$?[...f,`let sum = ${n.map((k,C)=>k.getByIndices(`input${C}Indices`)).join(" * ")};`]:[...f,y,...b,...w,m,...v,_,...S];return`
            ${p.registerUniforms(l.map(k=>({name:`${ma(k)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...n,o)}

            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${o.offsetToIndices("global_idx")};
            ${n.map((k,C)=>`var input${C}Indices: ${n[C].type.indices};`).join(`
`)}
            ${T.join(`
`)};
            ${o.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let p=l.filter(m=>r.symbolToInfo.has(m)).map(m=>{var y;return{type:12,data:((y=r.symbolToInfo.get(m))==null?void 0:y.dimValue)||0}});p.push({type:12,data:i});let f=e.map((m,y)=>[...Z(m)]).reduce((m,y)=>m.concat(y),p);return f.push(...Z(a)),{outputs:[{dims:a,dataType:t}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:f}},getShaderSource:d}},Hh=(e,t)=>{let r=new Rl(e.inputs,t.equation),a=r.outputDims,n=e.inputs.map((i,o)=>i.dims);e.compute(Ml(n,e.inputs[0].dataType,r,a))},jh=e=>{let t=e.equation.replace(/\s+/g,"");return $e({equation:t})}}),Bl,ga,Nl,Dl,Kh,k0=q(()=>{re(),pe(),ce(),Bl=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=r.length<t.length?0:r.length-t.length,n=t.length<r.length?0:t.length-r.length;for(;a<r.length&&n<t.length;++a,++n)if(r[a]!==t[n]&&r[a]!==1&&t[n]!==1)throw new Error("Expand requires shape to be broadcastable to input")},ga=(e,t)=>{let r=e.length-t.length,a=[];for(let n=0;n<r;++n)a.push(e[n]);for(let n=0;n<t.length;++n)a.push(t[n]===1?e[n+r]:t[n]);return a},Nl=(e,t)=>e.length>t.length?ga(e,t):ga(t,e),Dl=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=Nl(t,r),n=e[0].dataType,i=n===9||O.size(t)===1,o=n===9||t.length>0&&t[t.length-1]%4===0?4:1,l=i||a.length>0&&a[a.length-1]%4===0?4:1,d=Math.ceil(O.size(a)/l),p=m=>{let y=N("input",n,t.length,o),_=K("output",n,a.length,l),w;if(n===9){let b=(S,v,$="")=>`
          let outputIndices${v} = ${_.offsetToIndices(`outputOffset + ${v}u`)};
          let offset${v} = ${y.broadcastedIndicesToOffset(`outputIndices${v}`,_)};
          let index${v} = offset${v} / 4u;
          let component${v} = offset${v} % 4u;
          ${S}[${v}] = ${$}(${y.getByOffset(`index${v}`)}[component${v}]);
        `;w=`
        let outputOffset = global_idx * ${l};
        var data = vec4<u32>(0);
        ${b("data",0,"u32")}
        ${b("data",1,"u32")}
        ${b("data",2,"u32")}
        ${b("data",3,"u32")}
        ${_.setByOffset("global_idx","data")}
      }`}else w=`
        let outputIndices = ${_.offsetToIndices(`global_idx * ${l}`)};
        let inputOffset = ${y.broadcastedIndicesToOffset("outputIndices",_)};
        let data = ${_.type.value}(${y.getByOffset(`inputOffset / ${o}`)});
        ${_.setByOffset("global_idx","data")}
      }`;return`
    ${m.registerUniform("vec_size","u32").declareVariables(y,_)}
    ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${w}`},f=[{type:12,data:d},...Z(t,a)];return{name:"Expand",shaderCache:{hint:`${a.length};${o}${l}`,inputDependencies:["rank"]},getShaderSource:p,getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:f})}},Kh=e=>{Bl(e.inputs),e.compute(Dl(e.inputs),{inputs:[0]})}}),Pl,Qh,T0=q(()=>{re(),pe(),ce(),bn(),Pl=e=>{let t=e[0].dataType,r=O.size(e[0].dims),a=O.size(e[1].dims),n=a%4===0,i=o=>{let l=N("x",t,[1],4),d=N("bias",t,[1],4),p=K("y",t,[1],4),f=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],m=_=>`
      let bias${_}_offset: u32 = (global_idx * 4 + ${_}) % uniforms.bias_size;
      let bias${_} = ${d.getByOffset(`bias${_}_offset / 4`)}[bias${_}_offset % 4];`,y=n?`
      let bias = ${d.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${m(0)}${m(1)}${m(2)}${m(3)}
      let bias = ${l.type.value}(bias0, bias1, bias2, bias3);`;return`${o.registerUniforms(f).declareVariables(l,d,p)}

    ${ja(Be(t))}

    ${o.mainStart(or)}
      ${o.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${l.getByOffset("global_idx")};
      ${y}
      let x_in = x + bias;
      ${p.setByOffset("global_idx",Ka("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${n}`,inputDependencies:["type","type"]},getShaderSource:i,getRunData:o=>({outputs:[{dims:o[0].dims,dataType:o[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:a}],dispatchGroup:{x:Math.ceil(r/or/4)}})}},Qh=e=>{e.inputs.length<2||O.size(e.inputs[1].dims)===0?mh(e):e.compute(Pl(e.inputs))}}),Ul,Wl,Zh,Xh,C0=q(()=>{re(),pe(),Ce(),ce(),Ul=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Wl=(e,t)=>{let r=e[0].dims,a=e[1].dims,n=r.length,i=O.normalizeAxis(t.axis,n),o=r.slice(0);o.splice(i,1,...a);let l=r[i],d=e[0].dataType===9?4:1,p=Math.ceil(O.size(o)/d),f=[{type:12,data:p},{type:6,data:l},{type:12,data:i},...Z(e[0].dims,e[1].dims,o)],m=y=>{let _=N("data",e[0].dataType,e[0].dims.length,d),w=N("inputIndices",e[1].dataType,e[1].dims.length),b=K("output",e[0].dataType,o.length,d),S=$=>{let T=a.length,k=`var indicesIndices${$}  = ${w.type.indices}(0);`;for(let C=0;C<T;C++)k+=`${T>1?`indicesIndices${$}[${C}]`:`indicesIndices${$}`} = ${o.length>1?`outputIndices${$}[uniforms.axis + ${C}]`:`outputIndices${$}`};`;k+=`
          var idx${$} = ${w.getByIndices(`indicesIndices${$}`)};
          if (idx${$} < 0) {
            idx${$} = idx${$} + uniforms.axisDimLimit;
          }
          var dataIndices${$} : ${_.type.indices};
        `;for(let C=0,E=0;C<n;C++)C===i?(k+=`${n>1?`dataIndices${$}[${C}]`:`dataIndices${$}`} = u32(idx${$});`,E+=T):(k+=`${n>1?`dataIndices${$}[${C}]`:`dataIndices${$}`} = ${o.length>1?`outputIndices${$}[${E}]`:`outputIndices${$}`};`,E++);return k},v;if(e[0].dataType===9){let $=(T,k,C="")=>`
          let outputIndices${k} = ${b.offsetToIndices(`outputOffset + ${k}u`)};
          ${S(k)};
          let offset${k} = ${_.indicesToOffset(`dataIndices${k}`)};
          let index${k} = offset${k} / 4u;
          let component${k} = offset${k} % 4u;
          ${T}[${k}] = ${C}(${_.getByOffset(`index${k}`)}[component${k}]);
        `;v=`
        let outputOffset = global_idx * ${d};
        var value = vec4<u32>(0);
        ${$("value",0,"u32")}
        ${$("value",1,"u32")}
        ${$("value",2,"u32")}
        ${$("value",3,"u32")}
        ${b.setByOffset("global_idx","value")}
      `}else v=`
      let outputIndices = ${b.offsetToIndices("global_idx")};
      ${S("")};
      let value = ${_.getByIndices("dataIndices")};
      ${b.setByOffset("global_idx","value")};
      `;return`
      ${y.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(_,w,b)}
      ${y.mainStart()}
        ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${v}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:f}),getShaderSource:m}},Zh=e=>$e({axis:e.axis}),Xh=(e,t)=>{let r=e.inputs;Ul(r),e.compute(Wl(e.inputs,t))}}),Ll,Yh,Jh,I0=q(()=>{re(),pe(),ce(),Ll=(e,t,r,a,n,i,o,l,d)=>{let p=[{type:12,data:i},{type:12,data:a},{type:12,data:n},{type:12,data:r},{type:12,data:o},{type:12,data:l},{type:12,data:d}],f=[i];p.push(...Z(t.dims,f));let m=y=>{let _=N("indices_data",t.dataType,t.dims.length),w=K("input_slice_offsets_data",12,1,1),b=[_,w],S=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:n.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${y.registerUniforms(S).declareVariables(...b)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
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
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${n.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:p}),getShaderSource:m},{inputs:[t],outputs:[-1]})[0]},Yh=(e,t)=>{let r=e.inputs,a=r[0].dims,n=r[0].dataType,i=r[1].dims,o=i[i.length-1],l=O.sizeToDimension(i,i.length-1),d=O.sizeFromDimension(a,t.batchDims+o),p=O.sizeToDimension(a,t.batchDims),f=O.sizeFromDimension(a,t.batchDims),m=l/p,y=new Array(o),_=d;for(let k=0;k<o;++k)y[o-1-k]=_,_*=a[t.batchDims+o-1-k];let w=Ll(e,r[1],y,t.batchDims,a,l,m,f,o),b=t.batchDims+o;if(b>a.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let S=i.slice(0,-1).concat(a.slice(b)),v=O.size(S),$=[{type:12,data:v},{type:12,data:d},...Z(r[0].dims,w.dims,S)],T=k=>{let C=N("data",r[0].dataType,r[0].dims.length),E=N("slice_offsets",12,w.dims.length),z=K("output",r[0].dataType,S.length);return`
          ${k.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(C,E,z)}
            ${k.mainStart()}
            ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:S,dataType:n}],dispatchGroup:{x:Math.ceil(v/64)},programUniforms:$}),getShaderSource:T},{inputs:[r[0],w]})},Jh=e=>({batchDims:e.batch_dims,cacheKey:""})}),ql,Vl,ef,tf,E0=q(()=>{re(),pe(),Ce(),ce(),ql=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=O.normalizeAxis(t.quantizeAxis,e[0].dims.length),a=t.blockSize,n=e[0],i=e[2],o=e.length===4?e[3]:void 0;if(i.dims.length!==n.dims.length||!n.dims.map((l,d)=>d===r?Math.ceil(l/a)===i.dims[d]:l===i.dims[d]).reduce((l,d)=>l&&d,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(o){if(o.dataType!==n.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(o.dims.length!==i.dims.length||!o.dims.map((l,d)=>l===i.dims[d]).reduce((l,d)=>l&&d,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Vl=(e,t)=>{let r=e[0].dims,a=e[1].dims,n=r.length,i=O.normalizeAxis(t.gatherAxis,n),o=O.normalizeAxis(t.quantizeAxis,n),l=r.slice(0);l.splice(i,1,...a);let d=O.size(l),p=e[2].dataType,f=e[0].dataType===22,m=[{type:12,data:d},{type:12,data:o},{type:12,data:i},{type:12,data:t.blockSize},...Z(...e.map((_,w)=>_.dims),l)],y=_=>{let w=N("data",e[0].dataType,e[0].dims.length),b=N("inputIndices",e[1].dataType,e[1].dims.length),S=N("scales",e[2].dataType,e[2].dims.length),v=e.length>3?N("zeroPoint",e[3].dataType,e[3].dims.length):void 0,$=K("output",p,l.length),T=[w,b,S];v&&T.push(v);let k=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${_.registerUniforms(k).declareVariables(...T,$)}
        ${_.mainStart()}
        let output_indices = ${$.offsetToIndices("global_idx")};
        var indices_indices = ${b.type.indices}(0);
        ${a.length>1?`
          for (var i: u32 = 0; i < ${a.length}; i++) {
            let index = ${$.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${b.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${$.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${w.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${$.indicesGet("output_indices","i")};
          ${w.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${b.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[i]};
        }
        ${w.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${l.length}; i++) {
          let index = ${$.indicesGet("output_indices",`i + ${a.length} - 1`)};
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
        let quantize_axis_index = ${S.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${S.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${S.getByIndices("scale_indices")};
        ${v?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${v.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${v.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Be(p)}(quantized_data - zero_point) * scale;
        ${$.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((_,w)=>w!==1).map(_=>_.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(_,w)=>"rank")},getRunData:()=>({outputs:[{dims:l,dataType:p}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:m}),getShaderSource:y}},ef=(e,t)=>{let r=e.inputs;ql(r,t),e.compute(Vl(e.inputs,t))},tf=e=>$e({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Gl,Fl,rf,af,z0=q(()=>{re(),pe(),Ce(),ce(),Gl=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Fl=(e,t)=>{let r=e[0].dims,a=e[0].dataType,n=r.length,i=e[1].dims,o=e[1].dataType,l=O.normalizeAxis(t.axis,n),d=r[l],p=i.slice(0),f=O.size(p),m=N("input",a,n),y=N("indicesInput",o,i.length),_=K("output",a,p.length),w=[{type:12,data:f},{type:6,data:d},{type:12,data:l}];return w.push(...Z(r,i,p)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:w}),getShaderSource:b=>`
      ${b.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(m,y,_)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${_.offsetToIndices("global_idx")};

      var idx = ${y.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${m.type.indices}(outputIndices);
      ${m.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${m.getByIndices("inputIndices")};

      ${_.setByOffset("global_idx","value")};
  }`}},rf=e=>$e({axis:e.axis}),af=(e,t)=>{let r=e.inputs;Gl(r),e.compute(Fl(e.inputs,t))}}),Hl,jl,nf,sf,A0=q(()=>{re(),pe(),ce(),Hl=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},jl=(e,t)=>{let r=e[0].dims.slice(),a=e[1].dims.slice(),[n,i,o]=sc.getShapeOfGemmResult(r,t.transA,a,t.transB,e.length===3?e[2].dims:void 0),l=[n,i];if(!l)throw new Error("Can't use gemm on the given tensors");let d=16,p=Math.ceil(i/d),f=Math.ceil(n/d),m=!0,y=O.size(l),_=[{type:12,data:m?p:y},{type:12,data:n},{type:12,data:i},{type:12,data:o},{type:1,data:t.alpha},{type:1,data:t.beta}],w=["type","type"];e.length===3&&(_.push(...Z(e[2].dims)),w.push("rank")),_.push(...Z(l));let b=v=>{let $="";t.transA&&t.transB?$="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?$="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?$="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&($="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let T=t.alpha===1?"":"value *= uniforms.alpha;",k=N("a",e[0].dataType,e[0].dims),C=N("b",e[1].dataType,e[1].dims),E=k.type.value,z=null,M=[k,C];e.length===3&&(z=N("c",e[2].dataType,e[2].dims.length),M.push(z));let U=K("output",e[0].dataType,l.length);M.push(U);let F=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${v.registerUniforms(F).declareVariables(...M)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${E}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${$}
    }

    ${T}
    ${z!=null?`let cOffset = ${z.broadcastedIndicesToOffset("vec2(m, n)",U)}; value += ${E}(uniforms.beta) * ${z.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},S=v=>{let $=N("a",e[0].dataType,e[0].dims),T=N("b",e[1].dataType,e[1].dims),k=null,C=[$,T];e.length===3&&(k=N("c",e[2].dataType,e[2].dims.length),C.push(k));let E=K("output",e[0].dataType,l.length);C.push(E);let z=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],M="",U="";t.transA&&t.transB?(U=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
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
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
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
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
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
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,M="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let F=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${v.registerUniforms(z).declareVariables(...C)}
  var<workgroup> tile_a: array<array<${$.type.storage}, ${d}>, ${d}>;
  var<workgroup> tile_b: array<array<${T.type.storage}, ${d}>, ${d}>;
  ${v.mainStart([d,d,1])}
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
  }`};return m?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:p*f},programUniforms:_}),getShaderSource:S}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:_}),getShaderSource:b}},nf=e=>{let t=e.transA,r=e.transB,a=e.alpha,n=e.beta;return{transA:t,transB:r,alpha:a,beta:n,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},sf=(e,t)=>{Hl(e.inputs),e.compute(jl(e.inputs,t))}}),nt,pt,Bt,Nt,Kl,Ql,Zl,Xl,Yl,Jl,ed,td,of,uf,O0=q(()=>{re(),pe(),Ce(),ce(),[nt,pt,Bt,Nt]=[0,1,2,3],Kl=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Ql=`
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
`,Zl=e=>`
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
`,Xl=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Yl=e=>`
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
`,Jl=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${nt}] = batch;
     indices[${pt}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Bt}] = u32(r);
            indices[${Nt}] = u32(c);
          }
        `;case"border":return`
          indices[${Bt}] = u32(clamp(r, 0, H - 1));
          indices[${Nt}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Bt}] = gs_reflect(r, border[1], border[3]);
          indices[${Nt}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,ed=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${nt}], indices[${pt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${nt}], indices[${pt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${nt}], indices[${pt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${nt}], indices[${pt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${nt}], indices[${pt}], border);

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
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${nt}], indices[${pt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,td=(e,t)=>{let r=N("x",e[0].dataType,e[0].dims.length),a=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],n=N("grid",e[1].dataType,a.length,2),i=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(i=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[nt,pt,Bt,Nt]=[0,3,1,2]);let o=K("output",e[0].dataType,i.length),l=r.type.value,d=O.size(i),p=[{type:12,data:d},...Z(e[0].dims,a,i)],f=m=>`
  ${m.registerUniform("output_size","u32").declareVariables(r,n,o)}
  ${Ql}
  ${Zl(l)}
  ${Xl(t)}
  ${Yl(t)}
  ${Jl(r,l,t)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Bt}]);
      let W_in = i32(uniforms.x_shape[${Nt}]);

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
      var grid_indices = vec3<u32>(indices[${nt}], indices[${Bt}], indices[${Nt}]);
      let nxy = ${n.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${ed(o,l,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:m=>{let y=O.size(i);return{outputs:[{dims:i,dataType:m[0].dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:p}},getShaderSource:f}},of=(e,t)=>{Kl(e.inputs),e.compute(td(e.inputs,t))},uf=e=>$e({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Ne,rd,lf,ya,id,zr,df,pf=q(()=>{re(),pe(),Ce(),gn(),wn(),ce(),At(),Ne=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,rd=(e,t)=>{let r=e[0],a=Ne(e,1),n=Ne(e,2),i=Ne(e,3),o=Ne(e,4),l=Ne(e,5),d=Ne(e,6),p=Ne(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let f=r.dims[0],m=r.dims[1],y=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],_=m,w=0,b=0,S=Math.floor(y/t.numHeads);if(d&&p&&O.size(d.dims)&&O.size(p.dims)){if(d.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims[0]!==f||d.dims[1]!==t.numHeads||d.dims[3]!==S)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(p.dims[0]!==f||p.dims[1]!==t.numHeads||p.dims[3]!==S)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[2]!==p.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(p.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');w=d.dims[2],b=d.dims[2]}else if(d&&O.size(d.dims)||p&&O.size(p.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let v;if(a&&O.size(a.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(a.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');v=2,_=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==S)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');v=5,_=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==S)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');v=0,_=a.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');v=3}if(i&&O.size(i.dims)>0){if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(a&&a.dims.length===5&&a.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let $=w+_,T=0;if(o&&O.size(o.dims)>0){T=8;let z=o.dims;throw z.length===1?z[0]===f?T=1:z[0]===3*f+2&&(T=3):z.length===2&&z[0]===f&&z[1]===$&&(T=5),T===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let k=!1,C=y;if(n&&O.size(n.dims)>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(_!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');C=n.dims[2]}else{if(_!==n.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');C=n.dims[1]*n.dims[3],k=!0}}let E=!1;if(o&&O.size(o.dims)>0)throw new Error("Key padding mask is not supported");if(l&&O.size(l.dims)>0){if(l.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(l.dims[0]!==f||l.dims[1]!==t.numHeads||l.dims[2]!==m||l.dims[3]!==$)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:f,sequenceLength:m,pastSequenceLength:w,kvSequenceLength:_,totalSequenceLength:$,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:y,vHiddenSize:C,headSize:S,vHeadSize:Math.floor(C/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:T,scale:t.scale,broadcastResPosBias:E,passPastInKv:k,qkvFormat:v}},lf=e=>$e({...e}),ya=$e({perm:[0,2,1,3]}),id=(e,t,r,a,n,i,o)=>{let l=[a,n,i],d=O.size(l),p=[{type:12,data:d},{type:12,data:o},{type:12,data:i}],f=m=>{let y=K("qkv_with_bias",t.dataType,l),_=N("qkv",t.dataType,l),w=N("bias",r.dataType,l),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${m.registerUniforms(b).declareVariables(_,w,y)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:f},{inputs:[t,r],outputs:[-1]})[0]},zr=(e,t,r,a,n,i,o,l)=>{let d=i;if(o&&O.size(o.dims)>0){if(a===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return d=id(e,i,o,t,a,r*n,l),d=d.reshape([t,a,r,n]),r===1||a===1?d:e.compute(Ve(d,ya.perm),{inputs:[d],outputs:[-1]})[0]}else return i.dims.length===3&&(d=i.reshape([t,a,r,n])),r===1||a===1?d:e.compute(Ve(d,ya.perm),{inputs:[d],outputs:[-1]})[0]},df=(e,t)=>{let r=rd(e.inputs,t),a=e.inputs[0],n=Ne(e.inputs,1),i=Ne(e.inputs,2),o=Ne(e.inputs,3),l=Ne(e.inputs,4),d=Ne(e.inputs,5),p=Ne(e.inputs,6),f=Ne(e.inputs,7);if(a.dims.length===5)throw new Error("Packed QKV is not implemented");if((n==null?void 0:n.dims.length)===5)throw new Error("Packed KV is not implemented");let m=n&&i&&n.dims.length===4&&i.dims.length===4,y=zr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,a,o,0);if(m)return Or(e,y,n,i,l,void 0,p,f,d,r);if(!n||!i)throw new Error("key and value must be provided");let _=zr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,n,o,r.hiddenSize),w=zr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,i,o,2*r.hiddenSize);Or(e,y,_,w,l,void 0,p,f,d,r)}}),ad,nd,sd,od,Ja,cf,hf,ff=q(()=>{re(),pe(),Ce(),ce(),ad=e=>{if(!e||e.length<1)throw new Error("too few inputs")},nd=(e,t)=>{let r=[],a=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),a=r.length),$e({numOutputs:a,axis:t.axis,splitSizes:r})},sd=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${Q("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,od=e=>{let t=e.length,r=[];for(let a=0;a<t;++a){let n=e[a].setByIndices("indices","input[global_idx]");t===1?r.push(n):a===0?r.push(`if (output_number == ${a}u) { ${n} }`):a===t-1?r.push(`else { ${n} }`):r.push(`else if (output_number == ${a}) { ${n} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Ja=(e,t)=>{let r=e[0].dims,a=O.size(r),n=e[0].dataType,i=O.normalizeAxis(t.axis,r.length),o=new Array(t.numOutputs),l=N("input",n,r.length),d=new Array(t.numOutputs),p=[],f=[],m=0,y=[{type:12,data:a}];for(let w=0;w<t.numOutputs;w++){m+=t.splitSizes[w],d[w]=m;let b=r.slice();b[i]=t.splitSizes[w],f.push(b),o[w]=K(`output${w}`,n,b.length),p.push({dims:f[w],dataType:e[0].dataType})}y.push({type:12,data:d},...Z(r,...f));let _=w=>`
  ${w.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",d.length).declareVariables(l,...o)}
  ${sd(d.length)}
  ${od(o)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${l.offsetToIndices("global_idx")};
    var index = ${l.indicesGet("indices",i)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${Q("uniforms.size_in_split_axis","output_number - 1u",d.length)};
      ${l.indicesSet("indices",i,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:_,getRunData:()=>({outputs:p,dispatchGroup:{x:Math.ceil(a/64)},programUniforms:y})}},cf=(e,t)=>{ad(e.inputs);let r=e.inputs.length===1?t:nd(e.inputs,t);e.compute(Ja(e.inputs,r),{inputs:[0]})},hf=e=>{let t=e.axis,r=e.splitSizes,a=e.numOutputs<0?r.length:e.numOutputs;if(a!==r.length)throw new Error("numOutputs and splitSizes lengh must be equal");return $e({axis:t,numOutputs:a,splitSizes:r})}}),ud,ld,_a,mf,R0=q(()=>{Ce(),wn(),pf(),ff(),At(),ud=(e,t)=>{if(t.doRotary)throw new Error("GroupQuerryAttention do_rotary attribute is not supported");if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],a=e[1],n=e[2],i=e[3],o=e[4];if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let l=!1,d=r.dims[0],p=r.dims[1],f=r.dims.length===3?l?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],m=p,y=0,_=!a||a.dims.length===0,w=Math.floor(_?f/(t.numHeads+2*t.kvNumHeads):f/t.numHeads);_&&(f=w*t.numHeads);let b=i&&i.dims.length!==0,S=o&&o.dims.length!==0;if(b&&i.dims.length===4&&i.dims[0]===d&&i.dims[1]!==t.kvNumHeads&&i.dims[2]===t.kvNumHeads&&i.dims[3]===w)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&S){if(i.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(o.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');y=i.dims[2]}else if(b||S)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let v=1;if(a&&a.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(r.dims[2]%a.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');m=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==w)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');m=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==w)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');m=a.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');v=3}let $=0,T=!1,k=t.kvNumHeads?w*t.kvNumHeads:f;if(n&&n.dims.length>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(m!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');k=n.dims[2]}else{if(m!==n.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');k=n.dims[1]*n.dims[3],T=!0}}let C=e.length>4?e[5]:void 0;if(C&&C.dims.length!==1&&C.dims[0]!==d)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:d,sequenceLength:p,pastSequenceLength:y,kvSequenceLength:m,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:f,vHiddenSize:k,headSize:w,vHeadSize:Math.floor(k/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:$,scale:t.scale,broadcastResPosBias:!1,passPastInKv:T,qkvFormat:v}},ld=$e({perm:[0,2,1,3]}),_a=(e,t,r)=>{let a=t,n=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(a=t.reshape([r.batchSize,r.kvSequenceLength,n,r.headSize]),a=e.compute(Ve(a,ld.perm),{inputs:[a],outputs:[-1]})[0]),a},mf=(e,t)=>{var S;let r=ud(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((S=e.inputs[1])==null?void 0:S.dims.length)===5)throw new Error("Packed KV is not implemented");let a=e.inputs[0],n=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,i=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,o=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,l=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,d=e.inputs.length>4?e.inputs[5]:void 0,p=e.inputs.length>5?e.inputs[6]:void 0,f=r.kvNumHeads?r.kvNumHeads:r.numHeads,m=$e({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,f*r.headSize,f*r.headSize]}),[y,_,w]=!n&&!i?e.compute(Ja([a],m),{inputs:[a],outputs:[-1,-1,-1]}):[a,n,i],b=zr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,y,void 0,0);Or(e,b,_a(e,_,r),_a(e,w,r),void 0,void 0,o,l,void 0,r,d,p)}}),wa,dd,pd,gf,M0=q(()=>{re(),pe(),At(),ce(),wa=(e,t,r,a,n,i,o,l)=>{let d=Te(i),p=d===1?"f32":`vec${d}f`,f=d===1?"vec2f":`mat2x${d}f`,m=n*o,y=64;m===1&&(y=256);let _=[n,o,i/d],w=[n,o,2],b=["rank","type","type"],S=[];S.push(...Z(_,w));let v=$=>{let T=N("x",t.dataType,3,d),k=N("scale",r.dataType,r.dims),C=N("bias",a.dataType,a.dims),E=K("output",1,3,2),z=[T,k,C,E];return`
  var<workgroup> workgroup_shared : array<${f}, ${y}>;
  const workgroup_size = ${y}u;
  ${$.declareVariables(...z)}
  ${$.mainStart(y)}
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
      let sum_final = ${It("workgroup_shared[0][0]",d)} / f32(hight * ${d});
      let squared_sum_final = ${It("workgroup_shared[0][1]",d)} / f32(hight * ${d});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${l}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${d};${l};${y}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:w,dataType:1}],dispatchGroup:{x:m},programUniforms:S}),getShaderSource:v},{inputs:[t,r,a],outputs:[-1]})[0]},dd=(e,t,r)=>{let a=t[0].dims,n=a,i=2,o=a[0],l=a[1],d=O.sizeFromDimension(a,i),p=Te(d),f=O.size(n)/p,m=wa(e,t[0],t[1],t[2],o,d,l,r.epsilon),y=[o,l,d/p],_=[o,l],w=["type","none"],b=S=>{let v=N("x",t[0].dataType,y.length,p),$=N("scale_shift",1,_.length,2),T=K("output",t[0].dataType,y.length,p),k=[v,$,T];return`
  ${S.registerUniform("output_size","u32").declareVariables(...k)}
  ${S.mainStart()}
  ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${T.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${$.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${v.getByOffset("global_idx")} * ${T.type.value}(scale_shift.x) + ${T.type.value}(scale_shift.y);
      ${T.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${p}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...Z(y,_,y)]}),getShaderSource:b},{inputs:[t[0],m]})},pd=(e,t,r)=>{let a=t[0].dims,n=a,i=a[0],o=a[a.length-1],l=O.sizeFromDimension(a,1)/o,d=Te(o),p=O.size(n)/d,f=[{type:12,data:l},{type:12,data:Math.floor(o/d)}],m=["type","type"],y=!1,_=[0,a.length-1];for(let v=0;v<a.length-2;v++)y=y||a[v+1]!==1,_.push(v+1);y=y&&a[a.length-1]!==1;let w=y?e.compute(Ve(e.inputs[0],_),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:a.length},(v,$)=>a[_[$]])),b=wa(e,w,t[1],t[2],i,l,o,r.epsilon),S=v=>{let $=Ae(t[0].dataType),T=d===1?"vec2f":`mat${d}x2f`,k=z=>{let M=z===0?"x":"y",U=d===1?"f32":`vec${d}f`;switch(d){case 1:return`${$}(${U}(scale.${M}))`;case 2:return`vec2<${$}>(${U}(scale[0].${M}, scale[1].${M}))`;case 4:return`vec4<${$}>(${U}(scale[0].${M}, scale[1].${M}, scale[2].${M}, scale[3].${M}))`;default:throw new Error(`Not supported compoents ${d}`)}},C=N("input",t[0].dataType,t[0].dims,d),E=K("output",t[0].dataType,n,d);return`
  @group(0) @binding(0) var<storage, read> input : array<${C.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${T}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${E.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${v.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${k(0)}, ${k(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${d}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:f}),getShaderSource:S},{inputs:[t[0],b]})},gf=(e,t)=>{t.format==="NHWC"?pd(e,e.inputs,t):dd(e,e.inputs,t)}}),cd,hd,yf,B0=q(()=>{re(),pe(),ce(),cd=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},hd=(e,t,r)=>{let a=t.simplified,n=e[0].dims,i=e[1],o=!a&&e[2],l=n,d=O.normalizeAxis(t.axis,n.length),p=O.sizeToDimension(n,d),f=O.sizeFromDimension(n,d),m=O.size(i.dims),y=o?O.size(o.dims):0;if(m!==f||o&&y!==f)throw new Error(`Size of X.shape()[axis:] == ${f}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${m} and bias size of ${y}`);let _=[];for(let C=0;C<n.length;++C)C<d?_.push(n[C]):_.push(1);let w=Te(f),b=["type","type"],S=[{type:12,data:p},{type:1,data:f},{type:12,data:Math.floor(f/w)},{type:1,data:t.epsilon}];o&&b.push("type");let v=r>1,$=r>2,T=C=>{let E=Ae(e[0].dataType),z=[N("x",e[0].dataType,e[0].dims,w),N("scale",i.dataType,i.dims,w)];o&&z.push(N("bias",o.dataType,o.dims,w)),z.push(K("output",e[0].dataType,l,w)),v&&z.push(K("mean_data_output",1,_)),$&&z.push(K("inv_std_output",1,_));let M=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${C.registerUniforms(M).declareVariables(...z)}
  ${C.mainStart()}
    ${C.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Ga("f32",w)};
    var mean_square_vector = ${Ga("f32",w)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${nr(E,w,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${It("mean_vector",w)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${It("mean_square_vector",w)} / uniforms.norm_size ${a?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${nr(E,w,"x[j + offset]")};
      let f32scale = ${nr(E,w,"scale[j]")};
      output[j + offset] = ${z[0].type.value}((f32input ${a?"":"- mean"}) * inv_std_dev * f32scale
        ${o?`+ ${nr(E,w,"bias[j]")}`:""}
      );
    }

    ${v?"mean_data_output[global_idx] = mean":""};
    ${$?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},k=[{dims:l,dataType:e[0].dataType}];return v&&k.push({dims:_,dataType:1}),$&&k.push({dims:_,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${w};${r};${a}`,inputDependencies:b},getRunData:()=>({outputs:k,dispatchGroup:{x:Math.ceil(p/64)},programUniforms:S}),getShaderSource:T}},yf=(e,t)=>{cd(e.inputs),e.compute(hd(e.inputs,t,e.outputCount))}}),fd,_f,N0=q(()=>{pe(),Sn(),kn(),fd=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},_f=e=>{fd(e.inputs);let t=sr.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],a=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&a<8)e.compute(xn(e.inputs,{activation:""},t));else{let n=t[t.length-2],i=O.size(e.inputs[0].dims.slice(0,-2)),o=O.size(e.inputs[1].dims.slice(0,-2));if(i!==1&&n===1&&o===1){let l=e.inputs[0].reshape([1,i,a]),d=e.inputs[1].reshape([1,a,r]),p=[1,i,r],f=[l,d];e.compute(gi(f,{activation:""},t,p),{inputs:f})}else e.compute(gi(e.inputs,{activation:""},t))}}}),md,gd,yd,wf,bf,D0=q(()=>{re(),pe(),Ce(),ce(),md=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],a=r.dims.length;if(r.dims[a-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let n=Math.floor((t.k+t.blockSize-1)/t.blockSize),i=t.blockSize/8*t.bits,o=e[1];if(!O.areEqual(o.dims,[t.n,n,i]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let l=e[2].dims;if(O.size(l)!==t.n*n)throw new Error("scales input size error.");if(e.length===4){let d=e[3].dims,p=t.bits>4?t.n*n:t.n*Math.floor((n+1)/2);if(O.size(d)!==p)throw new Error("zeroPoints input size error.")}},gd=(e,t)=>{let r=e[0].dims,a=r.length,n=r[a-2],i=t.k,o=t.n,l=r.slice(0,a-2),d=O.size(l),p=e[1].dims[2]/4,f=e[0].dataType,m=Te(t.k),y=Te(p),_=Te(o),w=l.concat([n,o]),b=n>1&&o/_%2===0?2:1,S=O.size(w)/_/b,v=64,$=[],T=[d,n,i/m],k=O.convertShape(e[1].dims).slice();k.splice(-1,1,p/y),$.push(...Z(T)),$.push(...Z(k)),$.push(...Z(e[2].dims)),e.length===4&&$.push(...Z(O.convertShape(e[3].dims)));let C=[d,n,o/_];$.push(...Z(C));let E=z=>{let M=T.length,U=N("a",e[0].dataType,M,m),F=N("b",12,k.length,y),ee=N("scales",e[2].dataType,e[2].dims.length),ne=[U,F,ee],Y=e.length===4?N("zero_points",12,e[3].dims.length):void 0;Y&&ne.push(Y);let te=C.length,X=K("output",e[0].dataType,te,_),V=Ae(e[0].dataType),ie=(()=>{switch(m){case 1:return`array<${V}, 8>`;case 2:return`mat4x2<${V}>`;case 4:return`mat2x4<${V}>`;default:throw new Error(`${m}-component is not supported.`)}})(),he=()=>{let B=`
          // reuse a data
            var input_offset = ${U.indicesToOffset(`${U.type.indices}(batch, row, word_offset)`)};
            var a_data: ${ie};
            for (var j: u32 = 0; j < ${8/m}; j++) {
              a_data[j] = ${U.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let L=0;L<_*b;L++)B+=`
            b_value = ${y===1?`b${L}_data`:`b${L}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${ie}(${Array.from({length:4},(fe,Se)=>`${V}(b_value_lower[${Se}]), ${V}(b_value_upper[${Se}])`).join(", ")});
            b_dequantized_values = ${m===1?`${ie}(${Array.from({length:8},(fe,Se)=>`(b_quantized_values[${Se}] - ${Y?`zero_point${L}`:"zero_point"}) * scale${L}`).join(", ")});`:`(b_quantized_values - ${ie}(${Array(8).fill(`${Y?`zero_point${L}`:"zero_point"}`).join(",")})) * scale${L};`};
            workgroup_shared[local_id.x * ${b} + ${Math.floor(L/_)}]${_>1?`[${L%_}]`:""} += ${Array.from({length:8/m},(fe,Se)=>`${m===1?`a_data[${Se}] * b_dequantized_values[${Se}]`:`dot(a_data[${Se}], b_dequantized_values[${Se}])`}`).join(" + ")};
          `;return B},j=()=>{let B=`
            var col_index = col * ${_};
            ${Y?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${V}(8);`}
            `;for(let L=0;L<_*b;L++)B+=`
            let scale${L} = ${ee.getByOffset("col_index * nBlocksPerCol + block")};
            ${Y?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${Y.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${L} = ${V}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return B},me=()=>{let B=`col_index = col * ${_};`;for(let L=0;L<_*b;L++)B+=`
            let b${L}_data = ${F.getByIndices(`${F.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return B+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${ie};
            var b_dequantized_values: ${ie};`,B};return`
        var<workgroup> workgroup_shared: array<${X.type.value}, ${b*v}>;
        ${z.declareVariables(...ne,X)}
        ${z.mainStart([v,1,1])}
          let output_indices = ${X.offsetToIndices(`(global_idx / ${v}) * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${v}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/m};
            ${j()}
            for (var word: u32 = 0; word < ${p}; word += ${y}) {
              ${me()}
              for (var i: u32 = 0; i < ${y}; i++) {
                ${he()}
                word_offset += ${8/m};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${b}) {
            var output_value: ${X.type.value} = ${X.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${v}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${b};
            }
            ${X.setByIndices(`${X.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${m};${y};${_};${b};${v}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:w,dataType:f}],dispatchGroup:{x:S},programUniforms:$}),getShaderSource:E}},yd=(e,t)=>{let r=e[0].dims,a=r.length,n=r[a-2],i=t.k,o=t.n,l=r.slice(0,a-2),d=O.size(l),p=e[1].dims[2]/4,f=e[0].dataType,m=Te(t.k),y=Te(p),_=l.concat([n,o]),w=128,b=o%8===0?8:o%4===0?4:1,S=w/b,v=S*y*8,$=v/m,T=v/t.blockSize,k=O.size(_)/b,C=[],E=[d,n,i/m],z=O.convertShape(e[1].dims).slice();z.splice(-1,1,p/y),C.push(...Z(E)),C.push(...Z(z)),C.push(...Z(e[2].dims)),e.length===4&&C.push(...Z(O.convertShape(e[3].dims)));let M=[d,n,o];C.push(...Z(M));let U=F=>{let ee=E.length,ne=N("a",e[0].dataType,ee,m),Y=N("b",12,z.length,y),te=N("scales",e[2].dataType,e[2].dims.length),X=[ne,Y,te],V=e.length===4?N("zero_points",12,e[3].dims.length):void 0;V&&X.push(V);let ie=M.length,he=K("output",e[0].dataType,ie),j=Ae(e[0].dataType),me=()=>{switch(m){case 1:return`
          let a_data0 = vec4<${j}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${j}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${j}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${j}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${m}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${ne.type.value}, ${$}>;
        var<workgroup> inter_results: array<array<${he.type.value}, ${S}>, ${b}>;
        ${F.declareVariables(...X,he)}
        ${F.mainStart([S,b,1])}
          let output_indices = ${he.offsetToIndices(`workgroup_index * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${T} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${$};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${$}; a_offset += ${w})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${ne.getByIndices(`${ne.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${ne.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${T} + local_id.x;
            ${V?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${V.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${j}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${j}(8);`}
            let scale = ${te.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${Y.getByIndices(`${Y.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/m};
            for (var i: u32 = 0; i < ${y}; i++) {
              ${me()}
              let b_value = ${y===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${j}>(${Array.from({length:4},(B,L)=>`${j}(b_value_lower[${L}]), ${j}(b_value_upper[${L}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${j}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(B,L)=>`${`dot(a_data${L}, b_dequantized_values[${L}])`}`).join(" + ")};
              word_offset += ${8/m};
            }
            workgroupBarrier();
          }

          if (local_idx < ${b}) {
            var output_value: ${he.type.value} = ${he.type.value}(0);
            for (var b = 0u; b < ${S}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${he.setByIndices(`${he.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${m};${y};${S};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:f}],dispatchGroup:{x:k},programUniforms:C}),getShaderSource:U}},wf=(e,t)=>{md(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(yd(e.inputs,t)):e.compute(gd(e.inputs,t))},bf=e=>$e(e)}),_d,wd,bd,$d,vd,xd,Sd,kd,$f,P0=q(()=>{re(),pe(),ce(),_d=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},wd=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
            k = i32(${e.indicesGet("indices",n)}) - ${Q("uniforms.pads",n,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${Q("uniforms.x_shape",n,t)})) {
              break;
            }
            offset += k * i32(${Q("uniforms.x_strides",n,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${a}
            value = x[offset];
          }
      `},bd=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Q("uniforms.pads",n,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${Q("uniforms.x_shape",n,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${Q("uniforms.x_shape",n,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${Q("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},$d=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Q("uniforms.pads",n,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${Q("uniforms.x_shape",n,t)})) {
                  k = i32(${Q("uniforms.x_shape",n,t)}) - 1;
                }
                offset += k * i32(${Q("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},vd=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Q("uniforms.pads",n,r)};
                if (k < 0)  {
                  k += i32(${Q("uniforms.x_shape",n,t)}]);
                }
                if (k >= i32(${Q("uniforms.x_shape",n,t)})) {
                  k -= i32(${Q("uniforms.x_shape",n,t)});
                }
                offset += k * i32(${Q("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},xd=(e,t,r)=>{switch(r.mode){case 0:return wd(e,t,r.pads.length);case 1:return bd(e,t,r.pads.length);case 2:return $d(e,t,r.pads.length);case 3:return vd(e,t,r.pads.length);default:throw new Error("Invalid mode")}},Sd=(e,t)=>{let r=O.padShape(e[0].dims.slice(),t.pads),a=e[0].dims,n=O.size(r),i=[{type:12,data:n},{type:6,data:t.pads}],o=e.length>=3&&e[2].data;t.mode===0&&i.push({type:o?e[2].dataType:1,data:t.value}),i.push(...Z(e[0].dims,r));let l=["rank"],d=p=>{let f=K("output",e[0].dataType,r.length),m=N("x",e[0].dataType,a.length),y=m.type.value,_=xd(f,a.length,t),w=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&w.push({name:"constant_value",type:o?y:"f32"}),`
            ${p.registerUniforms(w).declareVariables(m,f)}
            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${f.offsetToIndices("global_idx")};

            var value = ${y}(0);
            ${_}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${o}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(r)/64)},programUniforms:i}),getShaderSource:d}},kd=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),a=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,n=e[0].dims.length,i=new Int32Array(2*n).fill(0);if(e.length>=4){let l=e[3].getBigInt64Array();for(let d=0;d<l.length;d++)i[Number(l[d])]=Number(r[d]),i[Number(l[d])+n]=Number(r[d+l.length])}else r.forEach((l,d)=>i[Number(d)]=Number(l));let o=[];return i.forEach(l=>o.push(l)),{mode:t.mode,value:a,pads:o}}else return t},$f=(e,t)=>{_d(e.inputs);let r=kd(e.inputs,t);e.compute(Sd(e.inputs,r),{inputs:[0]})}}),xr,ba,$a,va,xa,Td,Cd,Sa,ka,vf,xf,Ta,Sf,kf,Ca,Tf,Cf,If,Ef,U0=q(()=>{tt(),re(),pe(),ce(),xr=e=>{if(ve.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},ba=(e,t,r)=>{let a=t.format==="NHWC",n=e.dims.slice();a&&n.splice(1,0,n.pop());let i=Object.hasOwnProperty.call(t,"dilations"),o=t.kernelShape.slice(),l=t.strides.slice(),d=i?t.dilations.slice():[],p=t.pads.slice();fi.adjustPoolAttributes(r,n,o,l,d,p);let f=fi.computePoolOutputShape(r,n,l,d,o,p,t.autoPad),m=Object.assign({},t);i?Object.assign(m,{kernelShape:o,strides:l,pads:p,dilations:d,cacheKey:t.cacheKey}):Object.assign(m,{kernelShape:o,strides:l,pads:p,cacheKey:t.cacheKey});let y=f.slice();return y.push(y.splice(1,1)[0]),[m,a?y:f]},$a=(e,t)=>{let r=t.format==="NHWC",a=O.size(e),n=O.size(t.kernelShape),i=[{type:12,data:a},{type:12,data:n}],o=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let l=t.kernelShape[t.kernelShape.length-1],d=t.strides[t.strides.length-1],p=t.pads[t.pads.length/2-1],f=t.pads[t.pads.length-1],m=!!(p+f);i.push({type:12,data:l},{type:12,data:d},{type:12,data:p},{type:12,data:f}),o.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let y=!1;if(t.kernelShape.length===2){let _=t.kernelShape[t.kernelShape.length-2],w=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],S=t.pads[t.pads.length-2];y=!!(b+S),i.push({type:12,data:_},{type:12,data:w},{type:12,data:b},{type:12,data:S}),o.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[i,o,!0,m,y]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let l=O.computeStrides(t.kernelShape);i.push({type:12,data:l},{type:12,data:t.pads},{type:12,data:t.strides}),o.push({name:"kernelStrides",type:"u32",length:l.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let d=t.pads.reduce((p,f)=>p+f);return[i,o,!!d,!1,!1]}},va=(e,t,r,a,n,i,o,l,d,p,f,m)=>{let y=n.format==="NHWC",_=t.type.value,w=K("output",t.type.tensor,a);if(n.kernelShape.length<=2){let b="",S="",v="",$=r-(y?2:1);if(f?b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${$}] < 0 || xIndices[${$}]
                      >= uniforms.x_shape[${$}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${i}
                }`:b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${i}
                }`,n.kernelShape.length===2){let T=r-(y?3:2);m?S=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${T}] < 0 || xIndices[${T}] >= uniforms.x_shape[${T}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:S=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                `,v=`
              }
            `}return`
            ${e.registerUniforms(d).declareVariables(t,w)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${w.offsetToIndices("global_idx")};
              var xIndices = ${w.offsetToIndices("global_idx")};

              var value = ${_}(${l});
              var pad = 0;
              ${S}
              ${b}
              ${v}
              ${o}

              output[global_idx] = value;
            }`}else{if(y)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let b=n.kernelShape.length,S=n.pads.length,v="";return p?v=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${i}
              }`:v=`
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

              var value = ${_}(${l});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${b-1}u; j++) {
                  offsets[j] = offset / ${Q("uniforms.kernelStrides","j",b)};
                  offset -= offsets[j] * ${Q("uniforms.kernelStrides","j",b)};
                }
                offsets[${b-1}] = offset;

                isPad = false;
                for (var j = ${r-b}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${Q("uniforms.strides",`j - ${r-b}u`,b)}
                    + offsets[j - ${r-b}u] - ${Q("uniforms.pads","j - 2u",S)};
                  ${v}
              }
              ${o}

              output[global_idx] = value;
            }`}},xa=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Td=e=>`${xa(e)};${e.countIncludePad}`,Cd=e=>`${xa(e)};${e.storageOrder};${e.dilations}`,Sa=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),ka=(e,t,r,a)=>{let[n,i]=ba(t,a,r),o=N("x",t.dataType,t.dims.length),l=o.type.value,d="value += x_val;",p="";n.countIncludePad?p+=`value /= ${l}(uniforms.kernelSize);`:p+=`value /= ${l}(i32(uniforms.kernelSize) - pad);`;let[f,m,y,_,w]=$a(i,n);f.push(...Z(t.dims,i));let b=["rank"];return{name:e,shaderCache:{hint:`${a.cacheKey};${y};${_};${w}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:i,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(i)/64)},programUniforms:f}),getShaderSource:S=>va(S,o,t.dims.length,i.length,n,d,p,0,m,y,_,w)}},vf=e=>{let t=e.count_include_pad!==0,r=Sa(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let a={countIncludePad:t,...r,cacheKey:""};return{...a,cacheKey:Td(a)}},xf=(e,t)=>{xr(e.inputs),e.compute(ka("AveragePool",e.inputs[0],!1,t))},Ta={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Sf=e=>{let t=e.format;return{format:t,...Ta,cacheKey:t}},kf=(e,t)=>{xr(e.inputs),e.compute(ka("GlobalAveragePool",e.inputs[0],!0,t))},Ca=(e,t,r,a)=>{let[n,i]=ba(t,a,r),o=`
      value = max(x_val, value);
    `,l="",d=N("x",t.dataType,t.dims.length),p=["rank"],[f,m,y,_,w]=$a(i,n);return f.push(...Z(t.dims,i)),{name:e,shaderCache:{hint:`${a.cacheKey};${y};${_};${w}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:i,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(i)/64)},programUniforms:f}),getShaderSource:b=>va(b,d,t.dims.length,i.length,n,o,l,t.dataType===10?-65504:-1e5,m,y,_,w)}},Tf=(e,t)=>{xr(e.inputs),e.compute(Ca("MaxPool",e.inputs[0],!1,t))},Cf=e=>{let t=e.storage_order,r=e.dilations,a=Sa(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(a.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let n={storageOrder:t,dilations:r,...a,cacheKey:""};return{...n,cacheKey:Cd(n)}},If=e=>{let t=e.format;return{format:t,...Ta,cacheKey:t}},Ef=(e,t)=>{xr(e.inputs),e.compute(Ca("GlobalMaxPool",e.inputs[0],!0,t))}}),Id,Ed,zf,Af,W0=q(()=>{re(),pe(),Ce(),ce(),Id=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,a)=>r===e[2].dims[a]).reduce((r,a)=>r&&a,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((n,i)=>i===t.axis||n===e[0].dims[i]).reduce((n,i)=>n&&i,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],a=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/a)||t.blockSize>Math.ceil(r/(a-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Ed=(e,t)=>{let r=O.normalizeAxis(t.axis,e[0].dims.length),a=e[0].dataType,n=a===3,i=e[0].dims,o=e[1].dataType,l=O.size(i),d=a===3||a===2,p=d?[Math.ceil(O.size(e[0].dims)/4)]:e[0].dims,f=e[1].dims,m=e.length>2?e[2]:void 0,y=m?d?[Math.ceil(O.size(m.dims)/4)]:m.dims:void 0,_=f.length===0||f.length===1&&f[0]===1,w=_===!1&&f.length===1,b=Te(l),S=_&&(!d||b===4),v=S?b:1,$=S&&!d?b:1,T=N("input",d?12:a,p.length,$),k=N("scale",o,f.length),C=m?N("zero_point",d?12:a,y.length):void 0,E=K("output",o,i.length,v),z=[T,k];C&&z.push(C);let M=[p,f];m&&M.push(y);let U=[{type:12,data:l/v},{type:12,data:r},{type:12,data:t.blockSize},...Z(...M,i)],F=ee=>{let ne=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${ee.registerUniforms(ne).declareVariables(...z,E)}
      ${ee.mainStart()}
          ${ee.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${E.offsetToIndices("global_idx")};

          // Set input x
          ${d?`
            let input = ${T.getByOffset("global_idx / 4")};
            let x_vec = ${n?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${v===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${T.getByOffset("global_idx")};`};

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
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:C?["rank","rank","rank"]:["rank","rank"]},getShaderSource:F,getRunData:()=>({outputs:[{dims:i,dataType:o}],dispatchGroup:{x:Math.ceil(l/v/64),y:1,z:1},programUniforms:U})}},zf=(e,t)=>{Id(e.inputs,t),e.compute(Ed(e.inputs,t))},Af=e=>$e({axis:e.axis,blockSize:e.blockSize})}),zd,Ad,Of,L0=q(()=>{tt(),re(),ce(),zd=(e,t,r)=>{let a=e===t,n=e<t&&r<0,i=e>t&&r>0;if(a||n||i)throw new Error("Range these inputs' contents are invalid.")},Ad=(e,t,r,a)=>{let n=Math.abs(Math.ceil((t-e)/r)),i=[n],o=n,l=[{type:12,data:o},{type:a,data:e},{type:a,data:r},...Z(i)],d=p=>{let f=K("output",a,i.length),m=f.type.value,y=[{name:"outputSize",type:"u32"},{name:"start",type:m},{name:"delta",type:m}];return`
        ${p.registerUniforms(y).declareVariables(f)}
        ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${m}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${a}`},getShaderSource:d,getRunData:()=>({outputs:[{dims:i,dataType:a}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:l})}},Of=e=>{let t=0,r=0,a=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],a=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],a=e.inputs[2].getFloat32Array()[0]),ve.webgpu.validateInputContent&&zd(t,r,a),e.compute(Ad(t,r,a,e.inputs[0].dataType),{inputs:[]})}}),Od,Rd,Rf,Mf,q0=q(()=>{re(),pe(),Ce(),ce(),Od=(e,t,r,a)=>{if(e!=="none"&&a!=="i32"&&a!=="u32"&&a!=="f32")throw new Error(`Input ${a} is not supported with reduction ${e}.`);let n=`{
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
                ${n}max(bitcast<f32>(oldValue), (${r}))${i}`;case"min":return a==="i32"||a==="u32"?`atomicMin(&${t}, bitcast<${a}>(${r}));`:`${n}min(bitcast<${a}>(oldValue), (${r}))${i}`;case"mul":return`${n}(bitcast<${a}>(oldValue) * (${r}))${i}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Rd=(e,t)=>{let r=e[0].dims,a=e[1].dims,n=r,i=1,o=Math.ceil(O.size(a)/i),l=a[a.length-1],d=O.sizeFromDimension(r,l),p=[{type:12,data:o},{type:12,data:l},{type:12,data:d},...Z(e[1].dims,e[2].dims,n)],f=m=>{let y=N("indices",e[1].dataType,e[1].dims.length),_=N("updates",e[2].dataType,e[2].dims.length,i),w=t.reduction!=="none"&&t.reduction!==""?lc("output",e[0].dataType,n.length):K("output",e[0].dataType,n.length,i);return`
      ${m.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(y,_,w)}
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
    ${Od(t.reduction,"output[data_offset + i]","value",w.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:p}),getShaderSource:f}},Rf=e=>$e({reduction:e.reduction}),Mf=(e,t)=>{e.compute(Rd(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),Md,Bd,Nd,Ia,Dd,Pd,Ud,Wd,Ld,qd,Vd,Gd,Ea,Fd,Hd,jd,Kd,Qd,Bf,Nf,V0=q(()=>{re(),pe(),Ce(),ce(),Md=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Bd=(e,t,r)=>{t.every(n=>n>=0&&n<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let a=new Array(r).fill(1);return t.forEach((n,i)=>a[n]=e[i]),a},Nd=(e,t,r,a,n,i)=>{let[o,l,d]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],p=e[0].dims.length;if(o>0&&e.length>o&&e[o].dims.length>0)e[o].getFloat32Array().forEach(f=>i.push(f));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(l>0&&e.length>l&&e[l].dims.length===1&&e[l].dims[0]>0){if(e[l].getFloat32Array().forEach(f=>a.push(f)),a.length!==0&&a.length!==p&&r>=18&&a.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Md(a,t),t.axes.length>0&&Bd(a,t.axes,p).forEach((f,m)=>a[m]=f)}if(d>0&&e.length>d&&e[d].dims.length===1&&e[d].dims[0]>0&&(e[d].getBigInt64Array().forEach(f=>n.push(Number(f))),n.length!==0&&n.length!==p&&r>=18&&n.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof a<"u"&&typeof n<"u"&&a.length>0&&n.length>p)throw new Error("Resize requires only of scales or sizes to be specified")},Ia=(e,t,r,a)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${a}(big / (${r}));
  let fract = ${a}(big % (${r})) / ${a}(${r});
  return whole + fract;
`,Dd=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Ia("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Ia("xResized","lengthOriginal - 1","lengthResized - 1",t)}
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
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Pd=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Ud=(e,t,r)=>{let a=new Array(r).fill(0).concat(new Array(r).fill(1)),n=e.length===0?a:e.slice();return t.length>0?(t.forEach((i,o)=>{a[i]=n[o],a[o+r]=n[t.length+o]}),a):n},Wd=(e,t,r,a)=>{let n=[];if(r.length>0)if(a.length>0){if(e.forEach(i=>n.push(i)),Math.max(...a)>e.length)throw new Error("axes is out of bound");a.forEach((i,o)=>n[i]=r[o])}else r.forEach(i=>n.push(i));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");n=e.map((i,o)=>Math.round(i*t[o]))}return n},Ld=(e,t,r)=>{let a=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(i=>t[i]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(i=>t[i]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let n=e.slice();return r.axes.length>0?(r.axes.forEach(i=>t[i]=a),r.axes.forEach(i=>n[i]=Math.round(e[i]*t[i]))):(t.fill(a,0,t.length),n.forEach((i,o)=>n[o]=Math.round(i*t[o]))),n},qd=(e,t,r,a,n)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${Q("uniforms.scales","i",a)};
        var roi_low = ${Q("uniforms.roi","i",n)};
        var roi_hi = ${Q("uniforms.roi",`i + ${t.length}`,n)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${Q("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${Q("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Vd=(e,t,r,a,n,i,o)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${a.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${Q("uniforms.scales","i",n)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${Q("uniforms.roi","i",i)};
          var roi_hi = ${Q("uniforms.roi",`i + ${r.length}`,i)};
          var input_shape_i = ${Q("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${Q("uniforms.output_shape","i",a.length)};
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
    }`,Gd=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${Q("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Ea=(e,t,r,a)=>e.rank>a?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",Fd=(e,t,r,a,n)=>{let[i,o,l,d]=r.length===2?[-1,0,1,-1]:[0,2,3,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",o,`max(0, min(row, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(col, ${r[l]} - 1))`)};
      ${Ea(e,d,i,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${p} = originalIndices[${o}];
      var col:${p} = originalIndices[${l}];
      ${a?`if (row < 0 || row > (${r[o]} - 1) || col < 0 || col > (${r[l]} - 1)) {
        return ${n};
      }`:""};
      row = max(0, min(row, ${r[o]} - 1));
      col = max(0, min(col, ${r[l]} - 1));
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
    }`},Hd=(e,t,r,a,n,i,o,l,d,p)=>{let f=r.length===2,[m,y]=f?[0,1]:[2,3],_=e.type.value,w=b=>{let S=b===m?"row":"col";return`
      fn ${S}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${_} {
        var output_index = ${t.indicesGet("output_indices",b)};
        var originalIdx: ${_} = getOriginalCoordinateFromResizedCoordinate(output_index, ${n[b]},
        ${a[b]}, ${r[b]}, ${i[b]}, ${i[b]} + ${r.length});
        var fractOriginalIdx: ${_} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${l} && (originalIdx < 0 || originalIdx > (${r[b]} - 1))) {
          return ${d};
        }
        var data: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${S}: ${_} = originalIdx + ${_}(i);
          if (${S} < 0 || ${S} >= ${r[b]}) {
            ${p?`coefs[i + 1] = 0.0;
                        continue;`:l?`return ${d};`:`${S} = max(0, min(${S}, ${r[b]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",b,`u32(${S})`)};
          data[i + 1] = ${b===m?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${w(m)};
    ${w(y)};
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
    `},jd=(e,t,r,a,n)=>{let[i,o,l,d,p]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],f=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${f} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",o,`max(0, min(depth, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(height, ${r[l]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(width, ${r[d]} - 1))`)};
      ${Ea(e,p,i,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${f} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${f} = originalIndices[${o}];
      var height:${f} = originalIndices[${l}];
      var width:${f} = originalIndices[${d}];
      ${a?`if (depth < 0 || depth > (${r[o]} - 1) || height < 0 || height > (${r[l]} - 1) || width < 0 || (width > ${r[d]} - 1)) {
      return ${n};
        }`:""};

    depth = max(0, min(depth, ${r[o]} - 1));
      height = max(0, min(height, ${r[l]} - 1));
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
    }`},Kd=(e,t,r,a,n,i)=>{let o=e.dims,l=Ud(i,t.axes,o.length),d=Wd(o,a,n,t.axes),p=a.slice();a.length===0&&(p=o.map(($,T)=>$===0?1:d[T]/$),t.keepAspectRatioPolicy!=="stretch"&&(d=Ld(o,p,t)));let f=K("output",e.dataType,d.length),m=N("input",e.dataType,o.length),y=O.size(d),_=o.length===d.length&&o.every(($,T)=>$===d[T]),w=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,S=m.type.value,v=$=>`
      ${_?"":`
      ${Dd(t.coordinateTransformMode,S)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Gd(m,o)};
              ${Pd(t.nearestMode,r,S)};
              ${Vd(m,f,o,d,p.length,l.length,w)};
              `;case"linear":return`
              ${qd(f,o,d,p.length,l.length)};
              ${(()=>{if(o.length===2||o.length===4)return`${Fd(m,f,o,w,b)}`;if(o.length===3||o.length===5)return`${jd(m,f,o,w,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(o.length===2||o.length===4)return`${Hd(m,f,o,d,p,l,t.cubicCoeffA,w,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${$.registerUniform("output_size","u32").registerUniform("scales","f32",p.length).registerUniform("roi","f32",l.length).declareVariables(m,f)}
      ${$.mainStart()}
        ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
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
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${p.length>0?t.mode==="cubic"?p:p.length:""}|${n.length>0?n:""}|${l.length>0?l:""}|${_}|${t.mode==="nearest"?o.length:o}`,inputDependencies:["rank"]},getShaderSource:v,getRunData:()=>({outputs:[{dims:d,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:[{type:12,data:y},{type:1,data:p},{type:1,data:l},...Z(o,d)]})}},Qd=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},Bf=(e,t)=>{let r=[],a=[],n=[],i=Qd(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Nd(e.inputs,t,i,r,a,n),e.compute(Kd(e.inputs[0],t,i,r,a,n),{inputs:[0]})},Nf=e=>{let t=e.antialias,r=e.axes,a=e.coordinateTransformMode,n=e.cubicCoeffA,i=e.excludeOutside!==0,o=e.extrapolationValue,l=e.keepAspectRatioPolicy,d=e.mode,p=e.nearestMode===""?"simple":e.nearestMode;return $e({antialias:t,axes:r,coordinateTransformMode:a,cubicCoeffA:n,excludeOutside:i,extrapolationValue:o,keepAspectRatioPolicy:l,mode:d,nearestMode:p})}}),Zd,Xd,Df,G0=q(()=>{re(),pe(),Ce(),ce(),Zd=(e,t)=>{let[r,a,n,i]=e,{numHeads:o,rotaryEmbeddingDim:l}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!O.areEqual(a.dims,[])&&!O.areEqual(a.dims,[1])&&a.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${a.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(!O.areEqual(n.dims,i.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(l>0&&o===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let d=r.dims[0],p=r.dims[r.dims.length-2],f=n.dims[0],m=O.sizeFromDimension(r.dims,1)/p,y=l===0?n.dims[1]*2:m/o;if(l>y)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(a.dims.length===2){if(d!==a.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${a.dims[0]}`);if(p!==a.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${a.dims[1]}`)}if(y/2!==n.dims[1]&&l/2!==n.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${n.dims[1]}`);if(p>f)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},Xd=(e,t)=>{let{interleaved:r,numHeads:a,rotaryEmbeddingDim:n,scale:i}=t,o=e[0].dims[0],l=O.sizeFromDimension(e[0].dims,1),d=e[0].dims[e[0].dims.length-2],p=l/d,f=e[2].dims[1],m=n===0?f*2:p/a,y=new Array(o,d,p/m,m-f),_=O.computeStrides(y),w=[{type:1,data:i},{type:12,data:y},{type:12,data:_},...e[0].dims.length===3?new Array({type:12,data:[l,p,m,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[l,m,d*m,1]}):[],...Z(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=S=>{let v=N("input",e[0].dataType,e[0].dims.length),$=N("position_ids",e[1].dataType,e[1].dims.length),T=N("cos_cache",e[2].dataType,e[2].dims.length),k=N("sin_cache",e[3].dataType,e[3].dims.length),C=K("output",e[0].dataType,e[0].dims.length);return S.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:y.length},{name:"global_strides",type:"u32",length:_.length},{name:"input_output_strides",type:"u32",length:_.length}]),`
        ${S.declareVariables(v,$,T,k,C)}

        ${S.mainStart(or)}
          let half_rotary_emb_dim = uniforms.${T.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${S.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${$.broadcastedIndicesToOffset("bsnh.xy",K("",$.type.tensor,2))};
            let position_id =
                u32(${$.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${v.getByOffset("i")} * ${T.get("position_id","bsnh[3]")} -
                ${v.getByOffset("j")} * ${k.get("position_id","bsnh[3]")};
            ${C.setByOffset("i","re")}
            let im = ${v.getByOffset("i")} * ${k.get("position_id","bsnh[3]")} +
                ${v.getByOffset("j")} * ${T.get("position_id","bsnh[3]")};
            ${C.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${C.setByOffset("k",v.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:$e({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(y)/or)},programUniforms:w})}},Df=(e,t)=>{Zd(e.inputs,t),e.compute(Xd(e.inputs,t))}}),Yd,Jd,Pf,F0=q(()=>{re(),pe(),ce(),Yd=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],a=e[2];if(t.dataType!==r.dataType||t.dataType!==a.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let n=t.dims[t.dims.length-1],i=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==n)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==i)throw new Error("Skip must have the same sequence length as input");if(a.dims.length!==1)throw new Error("Gamma must be 1D");if(a.dims[a.dims.length-1]!==n)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let o=e[3];if(o.dims.length!==1)throw new Error("Beta must be 1D");if(o.dims[o.dims.length-1]!==n)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let o=e[4];if(o.dims.length!==1)throw new Error("Bias must be 1D");if(o.dims[o.dims.length-1]!==n)throw new Error("Bias must have the same hidden size as input")}},Jd=(e,t,r,a)=>{let n=t.simplified,i=e[0].dims,o=O.size(i),l=i,d=o,p=i.slice(-1)[0],f=a?i.slice(0,-1).concat(1):[],m=!n&&e.length>3,y=e.length>4,_=a&&r>1,w=a&&r>2,b=r>3,S=64,v=Te(p),$=[{type:12,data:d},{type:12,data:v},{type:12,data:p},{type:1,data:t.epsilon}],T=C=>{let E=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],z=[N("x",e[0].dataType,e[0].dims,v),N("skip",e[1].dataType,e[1].dims,v),N("gamma",e[2].dataType,e[2].dims,v)];m&&z.push(N("beta",e[3].dataType,e[3].dims,v)),y&&z.push(N("bias",e[4].dataType,e[4].dims,v)),z.push(K("output",e[0].dataType,l,v)),_&&z.push(K("mean_output",1,f)),w&&z.push(K("inv_std_output",1,f)),b&&z.push(K("input_skip_bias_sum",e[0].dataType,l,v));let M=Ae(e[0].dataType),U=Ae(1,v);return`

      ${C.registerUniforms(E).declareVariables(...z)}
      var<workgroup> sum_shared : array<${U}, ${S}>;
      var<workgroup> sum_squared_shared : array<${U}, ${S}>;

      ${C.mainStart([S,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${S};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${S};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${S-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${y?"bias[offset1d + i]":M+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${b?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${nr(M,v,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${S};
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
        let mean = ${It("sum",v)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${It("square_sum",v)} / f32(uniforms.hidden_size) ${n?"":"- mean * mean"} + uniforms.epsilon);
        ${_?"mean_output[global_idx] = mean;":""}
        ${w?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${n?"":`- ${M}(mean)`}) *
            ${M}(inv_std_dev) * gamma[offset1d + i]
            ${m?"+ beta[offset1d + i]":""};
        }
      }`},k=[{dims:l,dataType:e[0].dataType}];return r>1&&k.push({dims:f,dataType:1}),r>2&&k.push({dims:f,dataType:1}),r>3&&k.push({dims:i,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${v};${_};${w};${b}`,inputDependencies:e.map((C,E)=>"type")},getShaderSource:T,getRunData:()=>({outputs:k,dispatchGroup:{x:Math.ceil(d/p)},programUniforms:$})}},Pf=(e,t)=>{Yd(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(Jd(e.inputs,t,e.outputCount,!1),{outputs:r})}}),ep,Sr,tp,za,rp,ip,Uf,Wf,H0=q(()=>{re(),pe(),Ce(),ce(),ep=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,a)=>{if(e[a+1].dataType!==6&&e[a+1].dataType!==7)throw new Error(`Input ${a} must be an array of int32 or int64`)})},Sr=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(a=>r.push(Number(a)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(a=>r.push(Number(a)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},tp=(e,t)=>{if(e.length>1){let r=Sr(e,1),a=Sr(e,2),n=Sr(e,3);return n.length===0&&(n=[...Array(e[0].dims.length).keys()]),$e({starts:r,ends:a,axes:n})}else return t},za=(e,t,r,a,n)=>{let i=e;return e<0&&(i+=r[a[t]]),n[t]<0?Math.max(0,Math.min(i,r[a[t]]-1)):Math.max(0,Math.min(i,r[a[t]]))},rp=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length}; i >= 0; i--) {
            let input_shape_i = ${Q("uniforms.input_shape","i",r.length)};
            let steps_i = ${Q("uniforms.steps","i",r.length)};
            let signs_i = ${Q("uniforms.signs","i",r.length)};
            let starts_i = ${Q("uniforms.starts","i",r.length)};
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
      }`,ip=(e,t)=>{let r=e[0].dims,a=O.size(r),n=t.axes.length>0?O.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],i=Sr(e,4);i.forEach(v=>v!==0||(()=>{throw new Error("step cannot be 0")})),i.length===0&&(i=Array(n.length).fill(1));let o=t.starts.map((v,$)=>za(v,$,r,n,i)),l=t.ends.map((v,$)=>za(v,$,r,n,i));if(n.length!==o.length||n.length!==l.length)throw new Error("start, ends and axes should have the same number of elements");if(n.length!==r.length)for(let v=0;v<r.length;++v)n.includes(v)||(o.splice(v,0,0),l.splice(v,0,r[v]),i.splice(v,0,1));let d=i.map(v=>Math.sign(v));i.forEach((v,$,T)=>{if(v<0){let k=(l[$]-o[$])/v,C=o[$],E=C+k*i[$];o[$]=E,l[$]=C,T[$]=-v}});let p=r.slice(0);n.forEach((v,$)=>{p[v]=Math.ceil((l[v]-o[v])/i[v])});let f={dims:p,dataType:e[0].dataType},m=K("output",e[0].dataType,p.length),y=N("input",e[0].dataType,e[0].dims.length),_=O.size(p),w=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:o.length},{name:"signs",type:"i32",length:d.length},{name:"steps",type:"u32",length:i.length}],b=[{type:12,data:_},{type:12,data:o},{type:6,data:d},{type:12,data:i},...Z(e[0].dims,p)],S=v=>`
      ${v.registerUniforms(w).declareVariables(y,m)}
        ${rp(y,m,r)}
        ${v.mainStart()}
          ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${m.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${m.setByOffset("global_idx",y.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${d.length}_${o.length}_${i.length}`,inputDependencies:["rank"]},getShaderSource:S,getRunData:()=>({outputs:[f],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:b})}},Uf=(e,t)=>{ep(e.inputs,t);let r=tp(e.inputs,t);e.compute(ip(e.inputs,r),{inputs:[0]})},Wf=e=>{let t=e.starts,r=e.ends,a=e.axes;return $e({starts:t,ends:r,axes:a})}}),ap,np,Lf,qf,j0=q(()=>{re(),pe(),Ce(),At(),ce(),ap=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},np=(e,t)=>{let r=e.inputs[0],a=r.dims,n=O.size(a),i=a.length,o=O.normalizeAxis(t.axis,i),l=o<a.length-1,d,p=[];l?(p=Array.from({length:i},(z,M)=>M),p[o]=i-1,p[i-1]=o,d=e.compute(Ve(r,p),{inputs:[r],outputs:[-1]})[0]):d=r;let f=d.dims,m=f[i-1],y=n/m,_=Te(m),w=m/_,b=64;y===1&&(b=256);let S=(z,M)=>M===4?`max(max(${z}.x, ${z}.y), max(${z}.z, ${z}.w))`:M===2?`max(${z}.x, ${z}.y)`:M===3?`max(max(${z}.x, ${z}.y), ${z}.z)`:z,v=N("x",d.dataType,d.dims,_),$=K("result",d.dataType,d.dims,_),T=v.type.value,k=Ae(d.dataType)==="f32"?`var threadMax = ${T}(-3.402823e+38f);`:`var threadMax = ${T}(-65504.0h);`,C=z=>`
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
      ${z.registerUniform("packedCols","i32").declareVariables(v,$)}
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
          rowMaxShared = ${T}(${S("threadShared[0]",_)});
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
          rowSumShared = ${T}(${It("threadShared[0]",_)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          let value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          setValue(row, col, row_stride, value);
        }
      }`,E=e.compute({name:"Softmax",shaderCache:{hint:`${_};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:f,dataType:d.dataType}],dispatchGroup:{x:y},programUniforms:[{type:6,data:w}]}),getShaderSource:C},{inputs:[d],outputs:[l?-1:0]})[0];l&&e.compute(Ve(E,p),{inputs:[E]})},Lf=(e,t)=>{ap(e.inputs),np(e,t)},qf=e=>$e({axis:e.axis})}),Aa,sp,op,up,Vf,K0=q(()=>{re(),pe(),ce(),Aa=e=>Array.from(e.getBigInt64Array(),Number),sp=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Aa(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},op=(e,t)=>{let r=[];for(let a=0;a<e.length;++a)r.push(e[a]*t[a]);return r},up=(e,t)=>{let r=e[0].dims,a=t??Aa(e[1]),n=op(r,a),i=O.size(n),o=e[0].dataType,l=N("input",o,r.length),d=K("output",o,n.length),p=f=>`
      const inputShape = ${l.indices(...r)};
      ${f.registerUniform("output_size","u32").declareVariables(l,d)}
      ${f.mainStart()}
      ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${d.offsetToIndices("global_idx")};
      var input_indices: ${l.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${l.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${d.indicesGet("output_indices","i")}  % input_dim_i;

        ${l.indicesSet("input_indices","i","input_dim_value")}
      }
      ${d.setByOffset("global_idx",l.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${a}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},...Z(e[0].dims,n)]}),getShaderSource:p}},Vf=e=>{sp(e.inputs),e.compute(up(e.inputs),{inputs:[0]})}}),lp,dp,Gf,Q0=q(()=>{re(),pe(),ce(),lp=(e,t,r,a,n)=>{let i=K("output_data",n,r.length,4),o=N("a_data",t[1].dataType,t[1].dims.length,4),l=N("b_data",t[2].dataType,t[2].dims.length,4),d=N("c_data",t[0].dataType,t[0].dims.length,4),p,f=(m,y,_)=>`select(${y}, ${m}, ${_})`;if(!a)p=i.setByOffset("global_idx",f(o.getByOffset("global_idx"),l.getByOffset("global_idx"),d.getByOffset("global_idx")));else{let m=(y,_,w="")=>{let b=`a_data[index_a${_}][component_a${_}]`,S=`b_data[index_b${_}][component_b${_}]`,v=`bool(c_data[index_c${_}] & (0xffu << (component_c${_} * 8)))`;return`
            let output_indices${_} = ${i.offsetToIndices(`global_idx * 4u + ${_}u`)};
            let offset_a${_} = ${o.broadcastedIndicesToOffset(`output_indices${_}`,i)};
            let offset_b${_} = ${l.broadcastedIndicesToOffset(`output_indices${_}`,i)};
            let offset_c${_} = ${d.broadcastedIndicesToOffset(`output_indices${_}`,i)};
            let index_a${_} = offset_a${_} / 4u;
            let index_b${_} = offset_b${_} / 4u;
            let index_c${_} = offset_c${_} / 4u;
            let component_a${_} = offset_a${_} % 4u;
            let component_b${_} = offset_b${_} % 4u;
            let component_c${_} = offset_c${_} % 4u;
            ${y}[${_}] = ${w}(${f(b,S,v)});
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
        ${e.registerUniform("vec_size","u32").declareVariables(d,o,l,i)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${p}
      }`},dp=e=>{let t=e[1].dims,r=e[2].dims,a=e[0].dims,n=e[1].dataType,i=!(O.areEqual(t,r)&&O.areEqual(r,a)),o=t,l=O.size(t);if(i){let p=sr.calcShape(sr.calcShape(t,r,!1),a,!1);if(!p)throw new Error("Can't perform where op on the given tensors");o=p,l=O.size(o)}let d=Math.ceil(l/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:p=>lp(p,e,o,i,n),getRunData:()=>({outputs:[{dims:o,dataType:n}],dispatchGroup:{x:Math.ceil(l/64/4)},programUniforms:[{type:12,data:d},...Z(a,t,r,o)]})}},Gf=e=>{e.compute(dp(e.inputs))}}),Ff,Z0=q(()=>{l0(),wn(),d0(),p0(),c0(),h0(),f0(),w0(),$0(),v0(),x0(),S0(),k0(),T0(),C0(),I0(),E0(),z0(),A0(),O0(),R0(),M0(),B0(),N0(),D0(),pf(),P0(),U0(),W0(),L0(),q0(),_n(),V0(),G0(),F0(),H0(),j0(),ff(),K0(),At(),bn(),Q0(),Ff=new Map([["Abs",[Pc]],["Acos",[Uc]],["Acosh",[Wc]],["Add",[bh]],["ArgMax",[Mc,Ha]],["ArgMin",[Rc,Ha]],["Asin",[Lc]],["Asinh",[qc]],["Atan",[Vc]],["Atanh",[Gc]],["Attention",[Bc]],["AveragePool",[xf,vf]],["BatchNormalization",[Nc]],["BiasAdd",[Dc]],["BiasSplitGelu",[wh]],["Cast",[Hc,Fc]],["Ceil",[Kc]],["Clip",[jc]],["Concat",[zh,Ah]],["Conv",[Ya,Xa]],["ConvTranspose",[Lh,Wh]],["Cos",[Qc]],["Cosh",[Zc]],["CumSum",[qh,Vh]],["DepthToSpace",[Gh,Fh]],["DequantizeLinear",[zf,Af]],["Div",[$h]],["Einsum",[Hh,jh]],["Elu",[Xc,Er]],["Equal",[vh]],["Erf",[Yc]],["Exp",[Jc]],["Expand",[Kh]],["FastGelu",[Qh]],["Floor",[eh]],["FusedConv",[Ya,Xa]],["Gather",[Xh,Zh]],["GatherElements",[af,rf]],["GatherBlockQuantized",[ef,tf]],["GatherND",[Yh,Jh]],["Gelu",[th]],["Gemm",[sf,nf]],["GlobalAveragePool",[kf,Sf]],["GlobalMaxPool",[Ef,If]],["Greater",[Th]],["GreaterOrEqual",[Ih]],["GridSample",[of,uf]],["GroupQueryAttention",[mf]],["HardSigmoid",[lh,uh]],["InstanceNormalization",[gf]],["LayerNormalization",[yf]],["LeakyRelu",[rh,Er]],["Less",[Ch]],["LessOrEqual",[Eh]],["Log",[yh]],["MatMul",[_f]],["MatMulNBits",[wf,bf]],["MaxPool",[Tf,Cf]],["Mul",[xh]],["MultiHeadAttention",[df,lf]],["Neg",[ah]],["Not",[ih]],["Pad",[$f]],["Pow",[Sh]],["QuickGelu",[_h,Er]],["Range",[Of]],["Reciprocal",[nh]],["ReduceMin",[Ic]],["ReduceMean",[xc]],["ReduceMax",[Cc]],["ReduceSum",[zc]],["ReduceProd",[Ec]],["ReduceL1",[Sc]],["ReduceL2",[kc]],["ReduceLogSum",[Oc]],["ReduceLogSumExp",[Tc]],["ReduceSumSquare",[Ac]],["Relu",[sh]],["Resize",[Bf,Nf]],["RotaryEmbedding",[Df]],["ScatterND",[Mf,Rf]],["Sigmoid",[oh]],["Sin",[dh]],["Sinh",[ph]],["Slice",[Uf,Wf]],["SkipLayerNormalization",[Pf]],["Split",[cf,hf]],["Sqrt",[ch]],["Softmax",[Lf,qf]],["Sub",[kh]],["Tan",[hh]],["Tanh",[fh]],["ThresholdedRelu",[gh,Er]],["Tile",[Vf]],["Transpose",[pc,cc]],["Where",[Gf]]])}),Hf,X0=q(()=>{tt(),mt(),ce(),Hf=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,a,n){ot(e.programInfo.name);let i=this.backend.device,o=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let l=[];for(let p of t)l.push({binding:l.length,resource:{buffer:p.buffer}});for(let p of r)l.push({binding:l.length,resource:{buffer:p.buffer}});n&&l.push({binding:l.length,resource:n});let d=i.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:l,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let p={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:d,dispatchGroup:a};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(p)}o.setPipeline(e.computePipeline),o.setBindGroup(0,d),o.dispatchWorkgroups(...a),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),et(e.programInfo.name)}dispose(){}build(e,t){ot(e.name);let r=this.backend.device,a=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"},{feature:"subgroups-f16",extension:"subgroups_f16"}].forEach(p=>{r.features.has(p.feature)&&a.push(`enable ${p.extension};`)});let n=dc(t,this.backend.device.limits),i=e.getShaderSource(n),o=`${a.join(`
`)}
${n.additionalImplementations}
${i}`,l=r.createShaderModule({code:o,label:e.name});ge("verbose",()=>`[WebGPU] ${e.name} shader code: ${o}`);let d=r.createComputePipeline({compute:{module:l,entryPoint:"main"},layout:"auto",label:e.name});return et(e.name),{programInfo:e,computePipeline:d,uniformVariablesInfo:n.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,a=typeof e=="number"?1:e.z||1,n=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=n&&r<=n&&a<=n)return[t,r,a];let i=t*r*a,o=Math.ceil(Math.sqrt(i));if(o>n){if(o=Math.ceil(Math.cbrt(i)),o>n)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[o,o,o]}else return[o,o,1]}}}),pp,cp,hp,fp,jf,Y0=q(()=>{tt(),re(),mt(),ac(),o0(),Z0(),X0(),pp=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let a=0;a<e.length;++a){let n=e[a].dataType;switch(t[a]){case"none":{r.push("");break}case"type":{r.push(`${n}`);break}case"rank":{let i=e[a].dims.length;r.push(`${n};${i}`);break}case"dims":{let i=e[a].dims.join(",");r.push(`${n};${i}`);break}default:throw new Error(`unsupported input dependency: ${t[a]}`)}}return r.join("|")},cp=(e,t,r)=>{var n,i;let a=e.name;return(n=e.shaderCache)!=null&&n.hint&&(a+="["+e.shaderCache.hint+"]"),a+=":"+r+`:${pp(t,((i=e.shaderCache)==null?void 0:i.inputDependencies)??new Array(t.length).fill("dims"))}`,a},hp=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},fp=class{constructor(e){this.subgroupsSupported=e.features.has("subgroups"),this.subgroupsF16Supported=e.features.has("subgroups");let t=e.limits;!this.subgroupsSupported||!t.minSubgroupSize||!t.maxSubgroupSize?this.subgroupSizeRange=void 0:this.subgroupSizeRange=[t.minSubgroupSize,t.maxSubgroupSize]}},jf=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],a={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},n=i=>t.features.has(i)&&r.push(i)&&!0;n("chromium-experimental-timestamp-query-inside-passes")||n("timestamp-query"),n("shader-f16"),n("subgroups")&&n("subgroups-f16"),this.device=await t.requestDevice(a),this.deviceInfo=new fp(this.device),this.adapterInfo=new hp(t.info||await t.requestAdapterInfo()),this.gpuDataManager=nc(this),this.programManager=new Hf(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,fn(e.logLevel,!!e.debug),this.device.onuncapturederror=i=>{i.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${i.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;ot(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{var a;let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let n=0;n<t.length/2;n++){let i=r[n],o=i.kernelId,l=this.kernels.get(o),d=l.kernelType,p=l.kernelName,f=i.programName,m=i.inputTensorViews,y=i.outputTensorViews,_=t[n*2],w=t[n*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=_);let b=Number(_-this.queryTimeBase),S=Number(w-this.queryTimeBase);if(!Number.isSafeInteger(b)||!Number.isSafeInteger(S))throw new RangeError("incorrect timestamp range");if((a=this.env.webgpu.profiling)!=null&&a.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:m.map(v=>({dims:v.dims,dataType:Lt(v.dataType)})),outputsMetadata:y.map(v=>({dims:v.dims,dataType:Lt(v.dataType)})),kernelId:o,kernelType:d,kernelName:p,programName:f,startTime:b,endTime:S});else{let v="";m.forEach((T,k)=>{v+=`input[${k}]: [${T.dims}] | ${Lt(T.dataType)}, `});let $="";y.forEach((T,k)=>{$+=`output[${k}]: [${T.dims}] | ${Lt(T.dataType)}, `}),console.log(`[profiling] kernel "${o}|${d}|${p}|${f}" ${v}${$}execution time: ${S-b} ns`)}pi("GPU",`${f}::${_}::${w}`)}e.unmap(),this.pendingQueries.delete(e)}),et()}run(e,t,r,a,n,i){ot(e.name);let o=[];for(let $=0;$<t.length;++$){let T=t[$].data;if(T===0)continue;let k=this.gpuDataManager.get(T);if(!k)throw new Error(`no GPU data for input: ${T}`);o.push(k)}let{outputs:l,dispatchGroup:d,programUniforms:p}=e.getRunData(t),f=r.length===0?l.map(($,T)=>T):r;if(f.length!==l.length)throw new Error(`Output size ${f.length} must be equal to ${l.length}.`);let m=[],y=[];for(let $=0;$<l.length;++$){if(!Number.isInteger(f[$])||f[$]<-3||f[$]>=i)throw new Error(`Invalid output index: ${f[$]}`);if(f[$]===-3)continue;let T=f[$]===-1,k=f[$]===-2,C=T||k?n(l[$].dataType,l[$].dims):a(f[$],l[$].dataType,l[$].dims);if(m.push(C),C.data===0)continue;let E=this.gpuDataManager.get(C.data);if(!E)throw new Error(`no GPU data for output: ${C.data}`);if(T&&this.temporaryData.push(E),k){let z=this.kernelPersistentData.get(this.currentKernelId);z||(z=[],this.kernelPersistentData.set(this.currentKernelId,z)),z.push(E)}y.push(E)}if(o.length!==t.length||y.length!==m.length){if(y.length===0)return et(e.name),m;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let _;if(p){let $=0,T=[];p.forEach(z=>{let M=typeof z.data=="number"?[z.data]:z.data;if(M.length===0)return;let U=z.type===10?2:4,F,ee;z.type===10?(ee=M.length>4?16:M.length>2?8:M.length*U,F=M.length>4?16:U*M.length):(ee=M.length<=2?M.length*U:16,F=16),$=Math.ceil($/ee)*ee,T.push($);let ne=z.type===10?8:4;$+=M.length>4?Math.ceil(M.length/ne)*F:M.length*U});let k=16;$=Math.ceil($/k)*k;let C=new ArrayBuffer($);p.forEach((z,M)=>{let U=T[M],F=typeof z.data=="number"?[z.data]:z.data;if(z.type===6)new Int32Array(C,U,F.length).set(F);else if(z.type===12)new Uint32Array(C,U,F.length).set(F);else if(z.type===10)new Uint16Array(C,U,F.length).set(F);else if(z.type===1)new Float32Array(C,U,F.length).set(F);else throw new Error(`Unsupported uniform type: ${Lt(z.type)}`)});let E=this.gpuDataManager.create($,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(E.buffer,0,C,0,$),this.gpuDataManager.release(E.id),_={offset:0,size:$,buffer:E.buffer}}let w=this.programManager.normalizeDispatchGroupSize(d),b=w[1]===1&&w[2]===1,S=cp(e,t,b),v=this.programManager.getArtifact(S);if(v||(v=this.programManager.build(e,w),this.programManager.setArtifact(S,v),ge("info",()=>`[artifact] key: ${S}, programName: ${e.name}`)),p&&v.uniformVariablesInfo){if(p.length!==v.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${v.uniformVariablesInfo.length}, got ${p.length} in program "${v.programInfo.name}".`);for(let $=0;$<p.length;$++){let T=p[$],k=T.type,C=typeof T.data=="number"?1:T.data.length,[E,z]=v.uniformVariablesInfo[$];if(k!==E||C!==z)throw new Error(`Uniform variable ${$} mismatch: expect type ${E} with size ${z}, got type ${k} with size ${C} in program "${v.programInfo.name}".`)}}if(ge("info",()=>`[ProgramManager] run "${e.name}" (key=${S}) with ${w[0]}x${w[1]}x${w[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let $={kernelId:this.currentKernelId,programName:v.programInfo.name,inputTensorViews:t,outputTensorViews:m};this.pendingKernels.push($),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push($)}return this.programManager.run(v,o,y,w,_),et(e.name),m}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,a){let n=Ff.get(e);if(!n)throw new Error(`kernel not implemented: ${e}`);let i={kernelType:e,kernelName:a,kernelEntry:n[0],attributes:[n[1],r]};this.kernels.set(t,i)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let a=this.kernels.get(e);if(!a)throw new Error(`kernel not created: ${e}`);let n=a.kernelType,i=a.kernelName,o=a.kernelEntry,l=a.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${n}] ${i}" is not allowed to be called recursively`);this.currentKernelId=e,l[0]&&(l[1]=l[0](l[1]),l[0]=void 0),ge("info",()=>`[WebGPU] Start to run kernel "[${n}] ${i}"...`);let d=this.env.debug;this.temporaryData=[];try{return d&&this.device.pushErrorScope("validation"),o(t,l[1]),0}catch(p){return r.push(Promise.resolve(`[WebGPU] Kernel "[${n}] ${i}" failed. ${p}`)),1}finally{d&&r.push(this.device.popErrorScope().then(p=>p?`GPU validation error for kernel "[${n}] ${i}": ${p.message}`:null));for(let p of this.temporaryData)this.gpuDataManager.release(p.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,a){let n=this.sessionExternalDataMapping.get(e);n||(n=new Map,this.sessionExternalDataMapping.set(e,n));let i=n.get(t),o=this.gpuDataManager.registerExternalBuffer(r,a,i);return n.set(t,[o,r]),o}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let a=await Va(this,e,t);return mn(a.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){var e;this.queryType="none",(((e=this.env.webgpu.profiling)==null?void 0:e.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ge("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ge("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ge("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let a=0;a<r;a++){let n=this.getComputePassEncoder(),i=e[a];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(i.computePipeline),n.setBindGroup(0,i.bindGroup),n.dispatchWorkgroups(...i.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[a]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),mp,Oa,gp,Ra,Ma,Ba,yp,Kf,J0=q(()=>{mt(),mp=1,Oa=()=>mp++,gp=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Ra=(e,t)=>{let r=gp.get(e);if(!r)throw new Error("Unsupported data type.");return t.length>0?Math.ceil(t.reduce((a,n)=>a*n)*r/8):0},Ma=class{constructor(e){this.sessionId=e.sessionId,this.mlContext=e.context,this.mlTensor=e.tensor,this.dataType=e.dataType,this.tensorShape=e.shape}get tensor(){return this.mlTensor}get type(){return this.dataType}get shape(){return this.tensorShape}get byteLength(){return Ra(this.dataType,this.tensorShape)}destroy(){ge("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((a,n)=>a===r[n])}},Ba=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,a){let n=this.tensorManager.getMLContext(e);if(this.wrapper){if(this.wrapper.canReuseTensor(n,t,r))return this.wrapper.tensor;if(a){if(this.wrapper.byteLength!==Ra(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let i=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,i,!0,!0),a&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){if(this.wrapper)if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(e);return}else ge("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor();this.activeUpload?this.activeUpload.set(e):this.activeUpload=new Uint8Array(e)}async download(e){if(this.activeUpload)if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(this.activeUpload):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(this.activeUpload);return}else return this.activeUpload.buffer;if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},yp=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=Oa();return this.tensorTrackersById.set(e,new Ba(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,a,n){ge("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${a}, copyOld: ${n}}`);let i=this.tensorTrackersById.get(t);if(!i)throw new Error("Tensor not found.");return i.ensureTensor(e,r,a,n)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){ge("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,a){let n=this.getMLContext(e),i=Oa(),o=new Ma({sessionId:e,context:n,tensor:t,dataType:r,shape:a});return this.tensorTrackersById.set(i,new Ba(this,o)),this.externalTensors.add(o),i}async getCachedTensor(e,t,r,a,n,i){let o=this.getMLContext(e);for(let[d,p]of this.freeTensors.entries())if(p.canReuseTensor(o,t,r)){ge("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, shape: ${r}}`);let f=this.freeTensors.splice(d,1)[0];return f.sessionId=e,f}ge("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, shape: ${r}}`);let l=await o.createTensor({dataType:t,shape:r,dimensions:r,usage:a,writable:n,readable:i});return new Ma({sessionId:e,context:o,tensor:l,dataType:t,shape:r})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Kf=(...e)=>new yp(...e)}),ii,_p,Qf,e_=q(()=>{re(),Zt(),ac(),J0(),mt(),ii=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),_p=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),a=Object.keys(t).sort();return r.length===a.length&&r.every((n,i)=>n===a[i]&&e[n]===t[n])},Qf=class{constructor(e){this.tensorManager=Kf(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.temporaryGraphInputs=[],this.temporarySessionTensorIds=new Map,fn(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ge("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ge("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)ge("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(a=>a.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:a}),a}}else if(e===void 0){let r=this.mlContextCache.findIndex(a=>a.options===void 0&&a.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:a}),a}}let t=this.mlContextCache.findIndex(r=>_p(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let a=this.mlContextCache.findIndex(n=>n.mlContext===t);a!==-1&&this.mlContextCache.splice(a,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ge("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,a,n){let i=ii.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,i,a,n)}async createTemporaryTensor(e,t,r){ge("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let a=ii.get(t);if(!a)throw new Error(`Unsupported ONNX data type: ${t}`);let n=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,n,a,r,!1);let i=this.temporarySessionTensorIds.get(e);return i?i.push(n):this.temporarySessionTensorIds.set(e,[n]),n}uploadTensor(e,t){if(!ze().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ge("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return mn(r,t)}}registerMLTensor(e,t,r,a){let n=ii.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);let i=this.tensorManager.registerTensor(e,t,n,a);return ge("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${n}, dimensions: ${a}} -> {tensorId: ${i}}`),i}registerMLConstant(e,t,r,a,n,i){if(!i)throw new Error("External mounted files are not available.");let o=e;e.startsWith("./")&&(o=e.substring(2));let l=i.get(o);if(!l)throw new Error(`File with name ${o} not found in preloaded files.`);if(t+r>l.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let d=l.slice(t,t+r).buffer,p;switch(n.dataType){case"float32":p=new Float32Array(d);break;case"float16":p=new Uint16Array(d);break;case"int32":p=new Int32Array(d);break;case"uint32":p=new Uint32Array(d);break;case"int64":p=new BigInt64Array(d);break;case"uint64":p=new BigUint64Array(d);break;case"int8":p=new Int8Array(d);break;case"int4":case"uint4":case"uint8":p=new Uint8Array(d);break;default:throw new Error(`Unsupported data type: ${n.dataType} in creating WebNN Constant from external data.`)}return ge("verbose",()=>`[WebNN] registerMLConstant {dataType: ${n.dataType}, shape: ${n.shape}}}`),a.constant(n,p)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}flush(){}}}),Zf={};Rr(Zf,{init:()=>Xf});var ai,wp,Xf,t_=q(()=>{re(),Y0(),mt(),pe(),e_(),ai=class Yf{constructor(t,r,a,n){this.module=t,this.dataType=r,this.data=a,this.dims=n}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(O.size(t)!==O.size(this.dims))throw new Error("Invalid new shape");return new Yf(this.module,this.dataType,this.data,t)}},wp=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceInfo=t.deviceInfo;let a=e.PTR_SIZE,n=r/e.PTR_SIZE,i=a===4?"i32":"i64";this.opKernelContext=Number(e.getValue(a*n++,i));let o=Number(e.getValue(a*n++,i));this.outputCount=Number(e.getValue(a*n++,i)),this.customDataOffset=Number(e.getValue(a*n++,"*")),this.customDataSize=Number(e.getValue(a*n++,i));let l=[];for(let d=0;d<o;d++){let p=Number(e.getValue(a*n++,i)),f=Number(e.getValue(a*n++,"*")),m=Number(e.getValue(a*n++,i)),y=[];for(let _=0;_<m;_++)y.push(Number(e.getValue(a*n++,i)));l.push(new ai(e,p,f,y))}this.inputs=l}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){var o;let r=((o=t==null?void 0:t.inputs)==null?void 0:o.map(l=>typeof l=="number"?this.inputs[l]:l))??this.inputs,a=(t==null?void 0:t.outputs)??[],n=(l,d,p)=>new ai(this.module,d,this.output(l,p),p),i=(l,d)=>{let p=qt(l,d);if(!p)throw new Error(`Unsupported data type: ${l}`);let f=p>0?this.backend.gpuDataManager.create(p).id:0;return new ai(this.module,l,f,d)};return this.backend.run(e,r,a,n,i,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let a=this.module.PTR_SIZE,n=a===4?"i32":"i64",i=this.module.stackAlloc((1+t.length)*a);this.module.setValue(i,t.length,n);for(let o=0;o<t.length;o++)this.module.setValue(i+a*(o+1),t[o],n);return this.module._JsepOutput(this.opKernelContext,e,i)}catch(a){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${a}`)}finally{this.module.stackRestore(r)}}},Xf=async(e,t,r,a)=>{let n=t.jsepInit;if(!n)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let i=new jf;await i.initialize(r,a),n("webgpu",[i,o=>i.alloc(Number(o)),o=>i.free(o),(o,l,d,p=!1)=>{if(p)ge("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(l)}, size=${Number(d)}`),i.memcpy(Number(o),Number(l));else{ge("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(l)}, size=${Number(d)}`);let f=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));i.upload(Number(l),f)}},async(o,l,d)=>{ge("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${l}, size=${d}`),await i.download(Number(o),()=>t.HEAPU8.subarray(Number(l)>>>0,Number(l+d)>>>0))},(o,l,d)=>i.createKernel(o,Number(l),d,t.UTF8ToString(t._JsepGetNodeName(Number(l)))),o=>i.releaseKernel(o),(o,l,d,p)=>{ge("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${l}`);let f=new wp(t,i,Number(l));return i.computeKernel(Number(o),f,p)},()=>i.captureBegin(),()=>i.captureEnd(),()=>i.replay()])}else{let i=new Qf(r);n("webnn",[i,()=>i.reserveTensorId(),o=>i.releaseTensorId(o),async(o,l,d,p,f)=>i.ensureTensor(o,l,d,p,f),(o,l)=>{i.uploadTensor(o,l)},async(o,l)=>i.downloadTensor(o,l)])}}}),bp,Tn,Cn,xt,$p,yi,In,En,Na,zn,An,On,Jf=q(()=>{n0(),s0(),re(),Zt(),ln(),ic(),bp=(e,t)=>{ze()._OrtInit(e,t)!==0&&we("Can't initialize onnxruntime.")},Tn=async e=>{bp(e.wasm.numThreads,hi(e.logLevel))},Cn=async(e,t)=>{{let r=(t_(),di(Zf)).init;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");let a=e.webgpu.adapter;if(a){if(typeof a.limits!="object"||typeof a.features!="object"||typeof a.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let n=e.webgpu.powerPreference;if(n!==void 0&&n!=="low-power"&&n!=="high-performance")throw new Error(`Invalid powerPreference setting: "${n}"`);let i=e.webgpu.forceFallbackAdapter;if(i!==void 0&&typeof i!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${i}"`);if(a=await navigator.gpu.requestAdapter({powerPreference:n,forceFallbackAdapter:i}),!a)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}await r("webgpu",ze(),e,a)}if(t==="webnn"){if(typeof navigator>"u"||!navigator.ml)throw new Error("WebNN is not supported in current environment");await r("webnn",ze(),e)}}},xt=new Map,$p=e=>{let t=ze(),r=t.stackSave();try{let a=t.PTR_SIZE,n=t.stackAlloc(2*a);t._OrtGetInputOutputCount(e,n,n+a)!==0&&we("Can't get session input/output count.");let i=a===4?"i32":"i64";return[Number(t.getValue(n,i)),Number(t.getValue(n+a,i))]}finally{t.stackRestore(r)}},yi=e=>{let t=ze(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},In=async(e,t)=>{var m,y,_;let r,a,n=ze();Array.isArray(e)?[r,a]=e:e.buffer===n.HEAPU8.buffer?[r,a]=[e.byteOffset,e.byteLength]:[r,a]=yi(e);let i=0,o=0,l=0,d=[],p=[],f=[];try{if([o,d]=rc(t),(t==null?void 0:t.externalData)&&n.mountExternalData){let C=[];for(let E of t.externalData){let z=typeof E=="string"?E:E.path;C.push(hn(typeof E=="string"?E:E.data).then(M=>{n.mountExternalData(z,M)}))}await Promise.all(C)}for(let C of(t==null?void 0:t.executionProviders)??[])if((typeof C=="string"?C:C.name)==="webnn"){if(n.shouldTransferToMLTensor=!1,typeof C!="string"){let E=C,z=E==null?void 0:E.context,M=E==null?void 0:E.gpuDevice,U=E==null?void 0:E.deviceType,F=E==null?void 0:E.powerPreference;z?n.currentContext=z:M?n.currentContext=await n.jsepCreateMLContext(M):n.currentContext=await n.jsepCreateMLContext({deviceType:U,powerPreference:F})}else n.currentContext=await n.jsepCreateMLContext();break}i=await n._OrtCreateSession(r,a,o),i===0&&we("Can't create a session."),(m=n.jsepOnCreateSession)==null||m.call(n),n.currentContext&&(n.jsepRegisterMLContext(i,n.currentContext),n.currentContext=void 0,n.shouldTransferToMLTensor=!0);let[w,b]=$p(i),S=!!(t!=null&&t.enableGraphCapture),v=[],$=[],T=[];for(let C=0;C<w;C++){let E=n._OrtGetInputName(i,C);E===0&&we("Can't get an input name."),p.push(E),v.push(n.UTF8ToString(E))}for(let C=0;C<b;C++){let E=n._OrtGetOutputName(i,C);E===0&&we("Can't get an output name."),f.push(E);let z=n.UTF8ToString(E);$.push(z);{if(S&&(t==null?void 0:t.preferredOutputLocation)===void 0){T.push("gpu-buffer");continue}let M=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((y=t==null?void 0:t.preferredOutputLocation)==null?void 0:y[z])??"cpu";if(M!=="cpu"&&M!=="cpu-pinned"&&M!=="gpu-buffer"&&M!=="ml-tensor")throw new Error(`Not supported preferred output location: ${M}.`);if(S&&M!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${M}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);T.push(M)}}let k=null;return T.some(C=>C==="gpu-buffer"||C==="ml-tensor")&&(l=n._OrtCreateBinding(i),l===0&&we("Can't create IO binding."),k={handle:l,outputPreferredLocations:T,outputPreferredLocationsEncoded:T.map(C=>qa(C))}),xt.set(i,[i,p,f,k,S,!1]),[i,v,$]}catch(w){throw p.forEach(b=>n._OrtFree(b)),f.forEach(b=>n._OrtFree(b)),l!==0&&n._OrtReleaseBinding(l)!==0&&we("Can't release IO binding."),i!==0&&n._OrtReleaseSession(i)!==0&&we("Can't release session."),w}finally{n._free(r),o!==0&&n._OrtReleaseSessionOptions(o)!==0&&we("Can't release session options."),d.forEach(w=>n._free(w)),(_=n.unmountExternalData)==null||_.call(n)}},En=e=>{var d;let t=ze(),r=xt.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[a,n,i,o,l]=r;o&&(l&&t._OrtClearBoundOutputs(o.handle)!==0&&we("Can't clear bound outputs."),t._OrtReleaseBinding(o.handle)!==0&&we("Can't release IO binding.")),(d=t.jsepOnReleaseSession)==null||d.call(t,e),n.forEach(p=>t._OrtFree(p)),i.forEach(p=>t._OrtFree(p)),t._OrtReleaseSession(a)!==0&&we("Can't release session."),xt.delete(e)},Na=async(e,t,r,a,n,i=!1)=>{if(!e){t.push(0);return}let o=ze(),l=o.PTR_SIZE,d=e[0],p=e[1],f=e[3],m=f,y,_;if(d==="string"&&(f==="gpu-buffer"||f==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(i&&f!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${n} when enableGraphCapture is true.`);if(f==="gpu-buffer"){let S=e[2].gpuBuffer;_=qt(ir(d),p);let v=o.jsepRegisterBuffer;if(!v)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');y=v(a,n,S,_)}else if(f==="ml-tensor"){let S=e[2].mlTensor;_=qt(ir(d),p);let v=o.jsepRegisterMLTensor;if(!v)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');y=v(a,S,ir(d),p)}else{let S=e[2];if(Array.isArray(S)){_=l*S.length,y=o._malloc(_),r.push(y);for(let v=0;v<S.length;v++){if(typeof S[v]!="string")throw new TypeError(`tensor data at index ${v} is not a string`);o.setValue(y+v*l,Me(S[v],r),"*")}}else{let v=o.jsepIsGraphInput;if(d!=="string"&&v){let $=o._OrtGetInputName(a,n),T=o.UTF8ToString($);if(v(a,T)){let k=ir(d);_=qt(k,p),m="ml-tensor";let C=o.jsepCreateTemporaryTensor,E=o.jsepUploadTensor;if(!C||!E)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let z=await C(a,k,p);E(z,new Uint8Array(S.buffer,S.byteOffset,S.byteLength)),y=z}else _=S.byteLength,y=o._malloc(_),r.push(y),o.HEAPU8.set(new Uint8Array(S.buffer,S.byteOffset,_),y)}else _=S.byteLength,y=o._malloc(_),r.push(y),o.HEAPU8.set(new Uint8Array(S.buffer,S.byteOffset,_),y)}}let w=o.stackSave(),b=o.stackAlloc(4*p.length);try{p.forEach((v,$)=>o.setValue(b+$*l,v,l===4?"i32":"i64"));let S=o._OrtCreateTensor(ir(d),y,_,b,p.length,qa(m));S===0&&we(`Can't create tensor for input/output. session=${a}, index=${n}.`),t.push(S)}finally{o.stackRestore(w)}},zn=async(e,t,r,a,n,i)=>{var ee,ne,Y;let o=ze(),l=o.PTR_SIZE,d=xt.get(e);if(!d)throw new Error(`cannot run inference. invalid session id: ${e}`);let p=d[0],f=d[1],m=d[2],y=d[3],_=d[4],w=d[5],b=t.length,S=a.length,v=0,$=[],T=[],k=[],C=[],E=o.stackSave(),z=o.stackAlloc(b*l),M=o.stackAlloc(b*l),U=o.stackAlloc(S*l),F=o.stackAlloc(S*l);try{[v,$]=tc(i);for(let V=0;V<b;V++)await Na(r[V],T,C,e,t[V],_);for(let V=0;V<S;V++)await Na(n[V],k,C,e,b+a[V],_);for(let V=0;V<b;V++)o.setValue(z+V*l,T[V],"*"),o.setValue(M+V*l,f[t[V]],"*");for(let V=0;V<S;V++)o.setValue(U+V*l,k[V],"*"),o.setValue(F+V*l,m[a[V]],"*");if(y&&!w){let{handle:V,outputPreferredLocations:ie,outputPreferredLocationsEncoded:he}=y;if(f.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${f.length}).`);for(let j=0;j<b;j++){let me=t[j];await o._OrtBindInput(V,f[me],T[j])!==0&&we(`Can't bind input[${j}] for session=${e}.`)}for(let j=0;j<S;j++){let me=a[j];(ee=n[j])!=null&&ee[3]?o._OrtBindOutput(V,m[me],k[j],0)!==0&&we(`Can't bind pre-allocated output[${j}] for session=${e}.`):o._OrtBindOutput(V,m[me],0,he[me])!==0&&we(`Can't bind output[${j}] to ${ie[j]} for session=${e}.`)}xt.set(e,[p,f,m,y,_,!0])}(ne=o.jsepOnRunStart)==null||ne.call(o,p);let te;y?te=await o._OrtRunWithBinding(p,y.handle,S,U,v):te=await o._OrtRun(p,M,z,b,F,S,U,v),te!==0&&we("failed to call OrtRun().");let X=[];for(let V=0;V<S;V++){let ie=Number(o.getValue(U+V*l,"*"));if(ie===k[V]){X.push(n[V]);continue}let he=o.stackSave(),j=o.stackAlloc(4*l),me=!1,B,L=0;try{o._OrtGetTensorData(ie,j,j+l,j+2*l,j+3*l)!==0&&we(`Can't access output tensor data on index ${V}.`);let fe=l===4?"i32":"i64",Se=Number(o.getValue(j,fe));L=o.getValue(j+l,"*");let D=o.getValue(j+l*2,"*"),ye=Number(o.getValue(j+l*3,fe)),Ge=[];for(let Ee=0;Ee<ye;Ee++)Ge.push(Number(o.getValue(D+Ee*l,fe)));o._OrtFree(D)!==0&&we("Can't free memory for tensor dims.");let Pe=Ge.reduce((Ee,be)=>Ee*be,1);B=Lt(Se);let Ot=y==null?void 0:y.outputPreferredLocations[a[V]];if(B==="string"){if(Ot==="gpu-buffer"||Ot==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ee=[];for(let be=0;be<Pe;be++){let gt=o.getValue(L+be*l,"*"),pr=o.getValue(L+(be+1)*l,"*"),Rt=be===Pe-1?void 0:pr-gt;Ee.push(o.UTF8ToString(gt,Rt))}X.push([B,Ge,Ee,"cpu"])}else if(Ot==="gpu-buffer"&&Pe>0){let Ee=o.jsepGetBuffer;if(!Ee)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let be=Ee(L),gt=qt(Se,Pe);if(gt===void 0||!pn(B))throw new Error(`Unsupported data type: ${B}`);me=!0,X.push([B,Ge,{gpuBuffer:be,download:o.jsepCreateDownloader(be,gt,B),dispose:()=>{o._OrtReleaseTensor(ie)!==0&&we("Can't release tensor.")}},"gpu-buffer"])}else if(Ot==="ml-tensor"&&Pe>0){let Ee=o.jsepEnsureTensor;if(!Ee)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(qt(Se,Pe)===void 0||!cn(B))throw new Error(`Unsupported data type: ${B}`);let be=await Ee(e,L,Se,Ge,!1);me=!0,X.push([B,Ge,{mlTensor:be,download:o.jsepCreateMLTensorDownloader(L,B),dispose:()=>{o.jsepReleaseTensorId(L),o._OrtReleaseTensor(ie)}},"ml-tensor"])}else{let Ee=dn(B),be=new Ee(Pe);new Uint8Array(be.buffer,be.byteOffset,be.byteLength).set(o.HEAPU8.subarray(L,L+be.byteLength)),X.push([B,Ge,be,"cpu"])}}finally{o.stackRestore(he),B==="string"&&L&&o._free(L),me||o._OrtReleaseTensor(ie),(Y=o.jsepOnRunEnd)==null||Y.call(o,p)}}return y&&!_&&(o._OrtClearBoundOutputs(y.handle)!==0&&we("Can't clear bound outputs."),xt.set(e,[p,f,m,y,_,!1])),X}finally{o.stackRestore(E),T.forEach(te=>o._OrtReleaseTensor(te)),k.forEach(te=>o._OrtReleaseTensor(te)),C.forEach(te=>o._free(te)),v!==0&&o._OrtReleaseRunOptions(v),$.forEach(te=>o._free(te))}},An=e=>{let t=ze(),r=xt.get(e);if(!r)throw new Error("invalid session id");let a=r[0],n=t._OrtEndProfiling(a);n===0&&we("Can't get an profile file name."),t._OrtFree(n)},On=e=>{let t=[];for(let r of e){let a=r[2];!Array.isArray(a)&&"buffer"in a&&t.push(a.buffer)}return t}}),St,Ue,tr,kr,Tr,ni,Da,si,Dt,Pt,vp,em,tm,rm,im,am,nm,sm,om=q(()=>{tt(),Jf(),Zt(),on(),St=()=>!!ve.wasm.proxy&&typeof document<"u",tr=!1,kr=!1,Tr=!1,si=new Map,Dt=(e,t)=>{let r=si.get(e);r?r.push(t):si.set(e,[t])},Pt=()=>{if(tr||!kr||Tr||!Ue)throw new Error("worker not ready")},vp=e=>{switch(e.data.type){case"init-wasm":tr=!1,e.data.err?(Tr=!0,Da[1](e.data.err)):(kr=!0,Da[0]()),ni&&(URL.revokeObjectURL(ni),ni=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=si.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},em=async()=>{if(!kr){if(tr)throw new Error("multiple calls to 'initWasm()' detected.");if(Tr)throw new Error("previous call to 'initWasm()' failed.");if(tr=!0,St())return new Promise((e,t)=>{Ue==null||Ue.terminate(),Jp().then(([r,a])=>{var n;try{Ue=a,Ue.onerror=o=>t(o),Ue.onmessage=vp,Da=[e,t];let i={type:"init-wasm",in:ve};!i.in.wasm.wasmPaths&&(r||(n=import.meta.url)!=null&&n.startsWith("file:"))&&(i.in.wasm.wasmPaths={wasm:new URL(""+new URL("ort-wasm-simd-threaded.jsep-D5Jk56-t.wasm",import.meta.url).href,import.meta.url).href}),Ue.postMessage(i),ni=r}catch(i){t(i)}},t)});try{await un(ve.wasm),await Tn(ve),kr=!0}catch(e){throw Tr=!0,e}finally{tr=!1}}},tm=async e=>{if(St())return Pt(),new Promise((t,r)=>{Dt("init-ep",[t,r]);let a={type:"init-ep",in:{epName:e,env:ve}};Ue.postMessage(a)});await Cn(ve,e)},rm=async e=>St()?(Pt(),new Promise((t,r)=>{Dt("copy-from",[t,r]);let a={type:"copy-from",in:{buffer:e}};Ue.postMessage(a,[e.buffer])})):yi(e),im=async(e,t)=>{if(St()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Pt(),new Promise((r,a)=>{Dt("create",[r,a]);let n={type:"create",in:{model:e,options:{...t}}},i=[];e instanceof Uint8Array&&i.push(e.buffer),Ue.postMessage(n,i)})}else return In(e,t)},am=async e=>{if(St())return Pt(),new Promise((t,r)=>{Dt("release",[t,r]);let a={type:"release",in:e};Ue.postMessage(a)});En(e)},nm=async(e,t,r,a,n,i)=>{if(St()){if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(n.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return Pt(),new Promise((o,l)=>{Dt("run",[o,l]);let d=r,p={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:a,options:i}};Ue.postMessage(p,On(d))})}else return zn(e,t,r,a,n,i)},sm=async e=>{if(St())return Pt(),new Promise((t,r)=>{Dt("end-profiling",[t,r]);let a={type:"end-profiling",in:e};Ue.postMessage(a)});An(e)}}),Pa,xp,um,r_=q(()=>{tt(),om(),re(),sn(),ic(),Pa=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},xp=e=>{switch(e[3]){case"cpu":return new st(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!pn(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:a,dispose:n}=e[2];return st.fromGpuBuffer(r,{dataType:t,dims:e[1],download:a,dispose:n})}case"ml-tensor":{let t=e[0];if(!cn(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:a,dispose:n}=e[2];return st.fromMLTensor(r,{dataType:t,dims:e[1],download:a,dispose:n})}default:throw new Error(`invalid data location: ${e[3]}`)}},um=class{async fetchModelAndCopyToWasmMemory(e){return rm(await hn(e))}async loadModel(e,t){ot();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames]=await im(r,t),et()}async dispose(){return am(this.sessionId)}async run(e,t,r){ot();let a=[],n=[];Object.entries(e).forEach(m=>{let y=m[0],_=m[1],w=this.inputNames.indexOf(y);if(w===-1)throw new Error(`invalid input '${y}'`);a.push(_),n.push(w)});let i=[],o=[];Object.entries(t).forEach(m=>{let y=m[0],_=m[1],w=this.outputNames.indexOf(y);if(w===-1)throw new Error(`invalid output '${y}'`);i.push(_),o.push(w)});let l=a.map((m,y)=>Pa(m,()=>`input "${this.inputNames[n[y]]}"`)),d=i.map((m,y)=>m?Pa(m,()=>`output "${this.outputNames[o[y]]}"`):null),p=await nm(this.sessionId,n,l,o,d,r),f={};for(let m=0;m<p.length;m++)f[this.outputNames[o[m]]]=i[m]??xp(p[m]);return et(),f}startProfiling(){}endProfiling(){sm(this.sessionId)}}}),lm={};Rr(lm,{OnnxruntimeWebAssemblyBackend:()=>tn,initializeFlags:()=>en,wasmBackend:()=>dm});var en,tn,dm,i_=q(()=>{tt(),om(),r_(),en=()=>{if((typeof ve.wasm.initTimeout!="number"||ve.wasm.initTimeout<0)&&(ve.wasm.initTimeout=0),ve.wasm.simd===!1&&console.warn('Deprecated property "env.wasm.simd" is set to false. non-SIMD build is no longer provided, and this setting will be ignored.'),typeof ve.wasm.proxy!="boolean"&&(ve.wasm.proxy=!1),typeof ve.wasm.trace!="boolean"&&(ve.wasm.trace=!1),typeof ve.wasm.numThreads!="number"||!Number.isInteger(ve.wasm.numThreads)||ve.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)ve.wasm.numThreads=1;else{let e=typeof navigator>"u"?Ly("node:os").cpus().length:navigator.hardwareConcurrency;ve.wasm.numThreads=Math.min(4,Math.ceil((e||1)/2))}},tn=class{async init(e){en(),await em(),await tm(e)}async createInferenceSessionHandler(e,t){let r=new um;return await r.loadModel(e,t),Promise.resolve(r)}},dm=new tn});tt();tt();tt();var a_="1.21.0";{let e=(i_(),di(lm)).wasmBackend;ar("webgpu",e,5),ar("webnn",e,5),ar("cpu",e,10),ar("wasm",e,10)}Object.defineProperty(ve.versions,"web",{value:a_,enumerable:!0});/**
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
 */function n_(e,t){if(!Number.isInteger(e)||!Number.isInteger(t)||e<=0||t<=0)throw new Error("图片尺寸无效");if(e>1e4||t>1e4||e*t>16e6)throw new Error("图片尺寸过大");return{width:e,height:t}}const Ua=e=>Math.max(0,Math.min(255,e)),s_=(e,t)=>77*e[t]+150*e[t+1]+29*e[t+2]>>8,Sp=(e,t,r)=>e>t?t>r?t:e>r?r:e:e>r?e:t>r?r:t;function o_(e,t,r,{enabled:a=!0}={}){if(!Number.isInteger(t)||!Number.isInteger(r)||t<=0||r<=0||(e==null?void 0:e.length)!==t*r*4)throw new Error("图片像素长度与尺寸不一致");const n=new Uint8ClampedArray(e);if(!a||t<7||r<7)return n;const i=new Uint8Array(t*r);for(let d=0;d<i.length;d+=1)i[d]=s_(e,d*4);const o=new Array(8),l=[[1,0],[0,1],[1,1],[1,-1]];for(let d=3;d<r-3;d+=1)for(let p=3;p<t-3;p+=1){let f=0,m=255,y=0,_=255,w=0;for(let V=-1;V<=1;V+=1)for(let ie=-1;ie<=1;ie+=1){const he=i[(d+V)*t+p+ie];he<m&&(m=he),he>y&&(y=he),(ie||V)&&(o[f++]=he,he<_&&(_=he),he>w&&(w=he))}o.sort((V,ie)=>V-ie);const b=o[4],S=d*t+p,v=i[S]-b,$=Math.abs(v);if($<14||w-_>48)continue;let T=1/0,k=0,C=0;for(const[V,ie]of l){const he=Sp(i[(d-ie)*t+p-V],i[(d-2*ie)*t+p-2*V],i[(d-3*ie)*t+p-3*V]),j=Sp(i[(d+ie)*t+p+V],i[(d+2*ie)*t+p+2*V],i[(d+3*ie)*t+p+3*V]),me=Math.abs(he-j),B=(he+j)/2,L=i[S]-B,fe=15+.35*me;me<=16&&Math.abs(L)>=15&&v*L>0&&Math.min($,Math.abs(L))>fe&&(C+=1),me<T&&(T=me,k=B)}const E=i[S]-k,z=Math.abs(E);if(C<2||T>16||z<15||v*E<=0)continue;const M=15+.35*T,U=Math.min($,z);if(U<=M||y-m>60&&U<M+20)continue;const F=Math.min(1,(U-M)/28)*(1-T/28),ee=Math.min(.68,.18+.58*F),ne=.55*b+.45*k,te=(i[S]+Math.max(-32,Math.min(32,ne-i[S]))-i[S])*ee,X=S*4;n[X]=Ua(Math.round(e[X]+te)),n[X+1]=Ua(Math.round(e[X+1]+te)),n[X+2]=Ua(Math.round(e[X+2]+te)),n[X+3]=e[X+3]}return n}const u_=Object.freeze({bytes:23914392,sha256:"0663b902fb3937883a34375926bdfe3e1c86cd4c99cbc04c06a7cdf46c78bdde",encodedTransfer:!0,label:"WASM 运行组件"}),de=512;function l_(e,t,r=de){if(![e,t,r].every(o=>Number.isFinite(o)&&o>0))throw new Error("图片尺寸无效");const a=Math.min(r/e,r/t),n=Math.max(1,Math.min(r,Math.round(e*a))),i=Math.max(1,Math.min(r,Math.round(t*a)));return{x:Math.floor((r-n)/2),y:Math.floor((r-i)/2),width:n,height:i}}function d_(e,t){if(![e,t].every(n=>Number.isInteger(n)&&n>0))throw new Error("图片尺寸无效");const r=Math.min(e,t),a=Math.max(e,t);if(r<256)throw new Error("V2 局部生成要求图片短边至少 256 像素");if(a/r>20)throw new Error("V2 局部生成支持的最大长宽比为 20:1")}function p_(e,t,r,{enabled:a=!0,centerX:n=.5,centerY:i=.46,radiusX:o=.24,radiusY:l=.31}={}){if(!Number.isInteger(t)||!Number.isInteger(r)||t<=0||r<=0||(e==null?void 0:e.length)!==t*r)throw new Error("蒙版长度与尺寸不一致");const d=new Float32Array(e);if(!a)return d;for(let p=0;p<r;p+=1)for(let f=0;f<t;f+=1){const m=(f/Math.max(1,t-1)-n)/o,y=(p/Math.max(1,r-1)-i)/l;m*m+y*y<=1&&(d[p*t+f]=0)}return d}function c_(e,t,r,a=1){if(!e||!t||e.length!==t.length||e.length%4!==0)throw new Error("原图与生成图的像素长度不一致");if((r==null?void 0:r.length)!==e.length/4)throw new Error("蒙版长度与图片像素不一致");if(!Number.isFinite(a)||a<0||a>1)throw new Error("生成融合强度必须在 0 到 1 之间");if(a===0)return new Uint8ClampedArray(e);const n=new Uint8ClampedArray(e.length);for(let i=0;i<r.length;i+=1){const o=Math.max(0,Math.min(1,r[i]))*a,l=i*4;if(o===0){n.set(e.subarray(l,l+4),l);continue}if(o===1){n.set(t.subarray(l,l+4),l);continue}const d=e[l+3]/255,p=t[l+3]/255,f=d*(1-o)+p*o;for(let m=0;m<3;m+=1)n[l+m]=f===0?0:Math.round((e[l+m]*d*(1-o)+t[l+m]*p*o)/f);n[l+3]=Math.round(f*255)}return n}function h_(e,t,r,a,n=1){if(!e||!t||e.length!==t.length||e.length%4!==0)throw new Error("原图与生成图的像素长度不一致");const i=e.length/4;if((r==null?void 0:r.length)!==i||(a==null?void 0:a.length)!==i)throw new Error("ROI 蒙版长度与图片像素不一致");if(!Number.isFinite(n)||n<0||n>1)throw new Error("生成融合强度必须在 0 到 1 之间");const o=new Float32Array(i);for(let l=0;l<i;l+=1)o[l]=r[l]?Math.max(0,Math.min(1,a[l])):0;return c_(e,t,o,n)}function pm(e){return!e}function f_(e){const{data:t}=e.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,de,de),r=new Float32Array(de*de);for(let a=0;a<r.length;a+=1)r[a]=t[a*4+3]>=128?1:0;return r}function m_(e,t,r,a=8){if((e==null?void 0:e.length)!==t*r)throw new Error("蒙版长度与尺寸不一致");if(![t,r].every(d=>Number.isInteger(d)&&d>0))throw new Error("蒙版尺寸无效");if(!Number.isFinite(a)||a<=0)throw new Error("羽化半径无效");const n=new Uint32Array(e.length),i=t+r+1;for(let d=0;d<e.length;d+=1)n[d]=e[d]>=.5?i:0;for(let d=0;d<r;d+=1)for(let p=0;p<t;p+=1){const f=d*t+p;n[f]!==0&&(n[f]=Math.min(n[f],p>0?n[f-1]+1:1,d>0?n[f-t]+1:1))}for(let d=r-1;d>=0;d-=1)for(let p=t-1;p>=0;p-=1){const f=d*t+p;n[f]!==0&&(n[f]=Math.min(n[f],p+1<t?n[f+1]+1:1,d+1<r?n[f+t]+1:1))}const o=new Float32Array(e.length),l=a+1;for(let d=0;d<e.length;d+=1)e[d]>=.5&&(o[d]=Math.min(1,n[d]/l));return o}const Wa="https://models.i41.cn/moebius-onnx/v1",g_=Object.freeze([Object.freeze({label:"生成模型",file:"moebius-places2-unet-512-fp32-v1-e3f90f52f723.onnx",role:"unet",url:`${Wa}/moebius-places2-unet-512-fp32-v1-e3f90f52f723.onnx`,bytes:906698976,sha256:"e3f90f52f72378339b990459fadb29a68d3c7b5c6851545ba42774f489160b08",encodedTransfer:!0}),Object.freeze({label:"图像编码器",file:"moebius-vae-encoder-512-fp32-v1-b8b81d41e757.onnx",role:"encoder",url:`${Wa}/moebius-vae-encoder-512-fp32-v1-b8b81d41e757.onnx`,bytes:136757093,sha256:"b8b81d41e757222a0707665ba9d826703987855e5bed056036b90b988968042f",encodedTransfer:!0}),Object.freeze({label:"图像解码器",file:"moebius-vae-decoder-512-fp32-v1-d90ef0b7f6c8.onnx",role:"decoder",url:`${Wa}/moebius-vae-decoder-512-fp32-v1-d90ef0b7f6c8.onnx`,bytes:198078671,sha256:"d90ef0b7f6c8c8b7234459c8b449d70be0033bf1576c842e8b9991baf3934280",encodedTransfer:!0})]),y_=g_.reduce((e,t)=>e+t.bytes,0),G=e=>document.getElementById(e),__=G("input"),ft=G("mask"),w_=G("output"),rr=__.getContext("2d",{willReadFrequently:!0}),Oe=ft.getContext("2d",{willReadFrequently:!0}),Ut=w_.getContext("2d"),De=document.createElement("canvas"),kp=De.getContext("2d",{willReadFrequently:!0}),Ke=document.createElement("canvas"),rn=Ke.getContext("2d",{willReadFrequently:!0});u_.bytes+y_;ve.wasm.numThreads=globalThis.crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||1):1;ve.wasm.proxy=!1;ve.wasm.simd=!0;let Gt=null,Vt=null,ae=null,Et=[],zt=null,li=null,Rn=!1,ur=!1,kt=null,Tt=[],lr=[],Mn="paint",Ft=null,La=0,_i=0,Qt=!1,cm=!1,ht=null;const Mr=()=>De.width>0&&De.height>0,Ct=(e,t)=>{G("message").textContent=e,t===null?G("progress").removeAttribute("value"):t!==void 0&&(G("progress").value=t)};function ct(e,t=!1){G("run-feedback").textContent=e,G("run-feedback").classList.toggle("error",t)}function b_(e){G("cancel").disabled=!0,G("cancel").hidden=!0}function wi(){return Oe.getImageData(0,0,de,de)}function dr(){G("undo-mask").disabled=Qt||Tt.length===0,G("redo-mask").disabled=Qt||lr.length===0}function Bn(e,t=!0){Oe.putImageData(e,0,0),t&&Yt("蒙版历史已恢复，请重新生成。"),Br()}function hm(e){Tt.push(e),Tt.length>20&&Tt.shift(),lr=[],dr()}function fm(){ur&&(ur=!1,Ft=null,kt&&(hm(kt),Yt("蒙版已修改，请重新生成。")),kt=null)}function $_(){ur&&(ur=!1,Ft=null,kt&&Bn(kt,!1),kt=null,dr())}function v_(e){Qt=e,G("file").disabled=e,G("load").disabled=!0,G("run").disabled=!0,G("clear-mask").disabled=e,G("paint").disabled=e,G("erase").disabled=e,G("protect-face").disabled=!0,G("allow-face-generation").disabled=e,G("brush").disabled=e,G("generated-strength").disabled=e,G("damage-suppression").disabled=e,G("steps").disabled=e,G("seed").disabled=e,G("download").disabled=!zt,dr()}async function x_(){return G("gpu-status").textContent="生成暂停",G("load").disabled=!0,G("run").disabled=!0,ct("V2 生成已临时暂停：正在修复无效彩色噪声输出。",!0),Ct("V2 生成已临时暂停；修复并通过真实设备回归验证后才会重新开放。",0),!1}function S_(e,t){return l_(e,t,de)}function k_(){rr.clearRect(0,0,de,de),rr.fillStyle="#777",rr.fillRect(0,0,de,de),Mr()&&(ae=S_(De.width,De.height),rr.imageSmoothingEnabled=!0,rr.imageSmoothingQuality="high",rr.drawImage(De,ae.x,ae.y,ae.width,ae.height),ym())}function Nn(){Ut.clearRect(0,0,de,de),Ut.fillStyle="#777",Ut.fillRect(0,0,de,de),!(!Mr()||!ae||Et.length===0)&&(Ut.imageSmoothingEnabled=!0,Ut.imageSmoothingQuality="high",Ut.drawImage(Ke,ae.x,ae.y,ae.width,ae.height))}function mm(e){const t=ft.getBoundingClientRect();return{x:(e.clientX-t.left)/t.width*de,y:(e.clientY-t.top)/t.height*de}}function T_(e){return ae&&e.x>=ae.x&&e.x<=ae.x+ae.width&&e.y>=ae.y&&e.y<=ae.y+ae.height}function Tp(e){return{x:Math.max(ae.x,Math.min(ae.x+ae.width,e.x)),y:Math.max(ae.y,Math.min(ae.y+ae.height,e.y))}}function Yt(e){Et.length===0&&!zt||(Et=[],zt=null,_i+=1,G("download").disabled=!0,rn.clearRect(0,0,Ke.width,Ke.height),Nn(),e&&Ct(e,0))}function gm(e,t){if(!ae)return;const r=Tp(e),a=Tp(t);Oe.save(),Oe.beginPath(),Oe.rect(ae.x,ae.y,ae.width,ae.height),Oe.clip(),Oe.lineCap="round",Oe.lineJoin="round",Oe.lineWidth=Number(G("brush").value),Oe.globalCompositeOperation=Mn==="erase"?"destination-out":"source-over",Oe.strokeStyle="rgba(48,137,255,.72)",Oe.beginPath(),Oe.moveTo(r.x,r.y),Oe.lineTo(a.x,a.y),Oe.stroke(),Oe.restore(),Br()}function C_(){return f_(ft)}function I_(){return ae?{enabled:pm(G("allow-face-generation").checked),centerX:(ae.x+ae.width*.5)/de,centerY:(ae.y+ae.height*.46)/de,radiusX:ae.width*.24/de,radiusY:ae.height*.31/de}:{enabled:!1}}function ym(){if(!ae)return;const e=G("face-zone");e.style.left=`${(ae.x+ae.width*.26)/de*100}%`,e.style.top=`${(ae.y+ae.height*.15)/de*100}%`,e.style.width=`${ae.width*.48/de*100}%`,e.style.height=`${ae.height*.62/de*100}%`}function bi(){const e=!!ae&&pm(G("allow-face-generation").checked);G("face-zone").classList.toggle("hidden",!e),ym(),Br()}function Cp(e){if(!ae)return 0;const t=Math.max(0,Math.floor(ae.x)),r=Math.max(0,Math.floor(ae.y)),a=Math.min(de,Math.ceil(ae.x+ae.width)),n=Math.min(de,Math.ceil(ae.y+ae.height));let i=0,o=0;for(let l=r;l<n;l+=1)for(let d=t;d<a;d+=1)i+=e[l*de+d],o+=1;return o?i/o:0}function Br(){const e=C_(),t=p_(e,de,de,I_()),r=Cp(e)*100,a=Cp(t)*100;G("mask-status").textContent=r===a?`${a.toFixed(1)}%`:`${a.toFixed(1)}%（保护前 ${r.toFixed(1)}%）`,Mr()?r<.01?ct("尚未绘制蓝色蒙版：请直接在照片上拖动画笔标出损伤。",!0):a<.01?ct("蒙版全部位于面部保护区；请标记其他损伤，或明确开启高风险面部生成。",!0):ct(Rn?`已标记 ${a.toFixed(1)}%，可以点击“生成蒙版区域”。`:`已标记 ${a.toFixed(1)}%；请先加载完整重制模型。`):ct("先选择照片，再用画笔涂出蓝色损伤蒙版。")}function E_(e){return m_(e,de,de,8)}function z_(e){const t=document.createElement("canvas");t.width=t.height=de;const r=t.getContext("2d"),a=r.createImageData(de,de);for(let n=0;n<e.length;n+=1){const i=Math.round(e[n]*255);a.data[n*4]=255,a.data[n*4+1]=255,a.data[n*4+2]=255,a.data[n*4+3]=i}return r.putImageData(a,0,0),t}function _m(e,t,r,a){const n=document.createElement("canvas");n.width=t,n.height=r;const i=n.getContext("2d",{willReadFrequently:!0});return i.imageSmoothingEnabled=a,i.imageSmoothingQuality=a?"high":"low",i.drawImage(e,0,0,t,r),n}function Ip(e,t,r,a,n){const o=_m(z_(e),t,r,a).getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,r).data,l=n?new Uint8Array(t*r):new Float32Array(t*r);for(let d=0;d<l.length;d+=1)l[d]=n?+(o[d*4+3]>=128):o[d*4+3]/255;return l}function A_(e,t,r){const a=document.createElement("canvas");a.width=a.height=de;const n=a.getContext("2d",{willReadFrequently:!0});let i=t.generated;G("damage-suppression").checked&&(i=o_(i,de,de,{enabled:!0})),n.putImageData(new ImageData(i,de,de),0,0);const l=_m(a,t.roi.width,t.roi.height,!0).getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t.roi.width,t.roi.height).data,d=Ip(t.mask,t.roi.width,t.roi.height,!1,!0),p=Ip(E_(t.mask),t.roi.width,t.roi.height,!0,!1),f=e.getContext("2d",{willReadFrequently:!0}),m=f.getImageData(t.roi.x,t.roi.y,t.roi.width,t.roi.height),y=h_(m.data,l,d,p,r);f.putImageData(new ImageData(y,t.roi.width,t.roi.height),t.roi.x,t.roi.y)}async function wm(){if(!Mr()||Et.length===0)return!1;const e=++_i;Ke.width=De.width,Ke.height=De.height,rn.clearRect(0,0,Ke.width,Ke.height),rn.drawImage(De,0,0);const t=Number(G("generated-strength").value)/100;for(const a of Et)A_(Ke,a,t);Nn(),G("download").disabled=!0,zt=null;const r=await new Promise((a,n)=>Ke.toBlob(i=>i?a(i):n(new Error("PNG 导出失败")),"image/png"));return e!==_i?!1:(zt=r,G("download").disabled=!1,!0)}G("file").addEventListener("change",async()=>{var a;const e=++La;if(ht==null||ht.abort(new DOMException("图片已更换","AbortError")),Gt=((a=G("file").files)==null?void 0:a[0])||null,De.width=0,De.height=0,ae=null,Et=[],zt=null,_i+=1,G("download").disabled=!0,G("run").disabled=!0,Oe.clearRect(0,0,de,de),Tt=[],lr=[],kt=null,G("allow-face-generation").checked=!1,G("protect-face").checked=!0,dr(),Ut.clearRect(0,0,de,de),Br(),!Gt)return;if(Gt.size>30*1024*1024){Ct("文件超过 30 MiB，请先缩小图片。",0);return}Vt&&URL.revokeObjectURL(Vt);const t=URL.createObjectURL(Gt);Vt=t;const r=new Image;r.src=t;try{if(await r.decode(),e!==La)return;n_(r.naturalWidth,r.naturalHeight),d_(r.naturalWidth,r.naturalHeight),De.width=r.naturalWidth,De.height=r.naturalHeight,kp.clearRect(0,0,De.width,De.height),kp.drawImage(r,0,0),Ke.width=r.naturalWidth,Ke.height=r.naturalHeight,k_(),bi(),Nn(),G("run").disabled=!Rn,Ct(`原始尺寸已保留：${r.naturalWidth} × ${r.naturalHeight}。请涂出需要生成修补的损伤区域。`,0)}catch(n){if(e!==La)return;Ct(`图片读取失败：${n.message}`,0)}finally{URL.revokeObjectURL(t),Vt===t&&(Vt=null)}});ft.addEventListener("pointerdown",e=>{if(!Mr()||Qt)return;const t=mm(e);T_(t)&&(ur=!0,kt=wi(),ft.setPointerCapture(e.pointerId),Ft=t,gm(Ft,Ft))});ft.addEventListener("pointermove",e=>{if(!ur)return;const t=mm(e);gm(Ft,t),Ft=t});ft.addEventListener("pointerup",fm);ft.addEventListener("pointercancel",$_);ft.addEventListener("lostpointercapture",fm);G("paint").addEventListener("click",()=>{Mn="paint",G("paint").classList.add("active"),G("erase").classList.remove("active"),G("paint").setAttribute("aria-pressed","true"),G("erase").setAttribute("aria-pressed","false")});G("erase").addEventListener("click",()=>{Mn="erase",G("erase").classList.add("active"),G("paint").classList.remove("active"),G("erase").setAttribute("aria-pressed","true"),G("paint").setAttribute("aria-pressed","false")});G("clear-mask").addEventListener("click",()=>{hm(wi()),Oe.clearRect(0,0,de,de),Yt("蒙版已清空，请重新绘制。"),Br()});G("undo-mask").addEventListener("click",()=>{!Tt.length||Qt||(lr.push(wi()),Bn(Tt.pop()),dr())});G("redo-mask").addEventListener("click",()=>{!lr.length||Qt||(Tt.push(wi()),Bn(lr.pop()),dr())});G("brush").addEventListener("input",()=>G("brush-value").textContent=`${G("brush").value} px`);G("steps").addEventListener("input",()=>{G("steps-value").textContent=`${Math.floor(Number(G("steps").value)*.99)} 次推理`,Yt("采样参数已修改，请重新生成。")});G("seed").addEventListener("change",()=>Yt("随机种子已修改，请重新生成。"));G("protect-face").addEventListener("change",()=>{Yt("面部保护已修改，请重新生成。"),bi()});G("allow-face-generation").addEventListener("change",()=>{G("protect-face").checked=!G("allow-face-generation").checked,Yt("面部生成权限已修改，请重新生成。"),G("allow-face-generation").checked&&Ct("高风险面部生成已开启：结果可能改变身份、年龄、表情和五官。",0),bi()});G("generated-strength").addEventListener("input",async()=>{G("generated-strength-value").textContent=`${G("generated-strength").value}%`,Et.length&&await wm()});G("damage-suppression").addEventListener("change",async()=>{Et.length&&await wm()});G("cancel").addEventListener("click",()=>{ht&&(ht.abort(new DOMException("用户取消","AbortError")),ct("正在安全取消；当前 GPU 调用结束后会停止。"),Ct("正在安全取消；当前 GPU 调用结束后会停止。"))});G("load").addEventListener("click",async()=>{{ct("V2 生成已临时暂停：正在修复无效彩色噪声输出。",!0);return}});G("run").addEventListener("click",async()=>{{ct("V2 生成已临时暂停：正在修复无效彩色噪声输出。",!0);return}});G("download").addEventListener("click",()=>{if(!zt)return;const e=URL.createObjectURL(zt),t=document.createElement("a");t.href=e,t.download=`${(Gt==null?void 0:Gt.name.replace(/\.[^.]+$/,""))||"old-photo"}-restored-v2.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),3e4)});addEventListener("pagehide",()=>{ht==null||ht.abort(new DOMException("页面已关闭","AbortError")),li==null||li.release(),Vt&&URL.revokeObjectURL(Vt)});addEventListener("pageshow",e=>{e.persisted&&(li=null,Rn=!1,ve.wasm.wasmBinary=void 0,Qt=!1,ht=null,v_(!1),b_(),G("model-status").textContent="需重新加载",G("asset-status").textContent="缓存仍可复用；请重新加载运行状态",G("load").disabled=!cm,G("run").disabled=!0,Ct("页面已从浏览器缓存恢复。为避免使用已释放的 GPU 状态，请重新加载模型。",0))});x_().then(e=>{cm=e});bi();
