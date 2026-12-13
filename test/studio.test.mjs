import test from 'node:test';
import assert from 'node:assert/strict';
import {restore,header,limits} from '../studio/core.js';
import {readFileSync,readdirSync} from 'node:fs';
const w=80,h=64,n=w*h, gray=f=>Uint8ClampedArray.from({length:n*4},(_,i)=>i%4===3?255:f((i>>2)%w,Math.floor(i/4/w)));
const blank=new Uint8Array(n), src=gray(x=>x===28?236:95);
const run=(a,mask,options)=>restore(a,w,h,mask,options).pixels;
test('immutable, explicit selection only, including rotated steps',()=>{
 const before=src.slice(), mask=blank.slice();mask.fill(255,20*w,36*w);
 for(const mode of ['normal','strong']){
  assert.deepEqual(run(src,blank,{mode}),before);
  const after=run(src,mask,{mode});assert.ok(after[4*(30*w+28)]<110);
  for(let i=0;i<n;i++)if(!mask[i])assert.equal(after[i*4],before[i*4]);
  for(let a=0;a<180;a+=5){const r=a*Math.PI/180,b=gray((x,y)=>(x-40)*Math.cos(r)+(y-32)*Math.sin(r)>0?210:55);assert.deepEqual(run(b,mask,{mode}),b);}
 }
 assert.deepEqual(src,before);
});
test('tone has explicit no-op and strength; neutral settings byte exact',()=>{
 const a=gray(x=>58+x*1.7),v=run(a,blank,{tone:100});assert.ok(v[0]<a[0]&&v[316]>a[316]);
 assert.deepEqual(run(a,blank,{}),a);const flat=gray(()=>90);assert.deepEqual(run(flat,blank,{tone:100}),flat);
 assert.ok(run(a,blank,{tone:40})[0]>v[0]);
});
test('noise reduction preserves a step; sharpening bounded; temperature reversible',()=>{
 const a=gray((x,y)=>(x<40?80:182)+((x+y)%2?6:-6)), v=run(a,blank,{noise:100});
 assert.ok(v[4*(2*w+41)]<188&&v[4*(2*w+41)]>180); assert.ok(v[4*(2*w+39)]<90);
 const c=run(a,blank,{detail:100});assert.ok(c[4*(2*w+37)]>86&&c[4*(2*w+37)]<=96);
 assert.ok(run(a,blank,{warm:-60})[0]<a[0]);
});
test('reject invalid photo, options, size and excessive mask',()=>{
 for(const opts of [{tone:101},{noise:NaN},{mode:'all'},{warm:-101}])assert.throws(()=>run(src,blank,opts));
 assert.throws(()=>run(src,new Uint8Array(1),{}));assert.throws(()=>run(src,blank.map(()=>1),{}));
 assert.throws(()=>run(src.map((v,i)=>i===3?100:v),blank,{}));
 assert.throws(()=>limits(4200,3000,4000000));assert.throws(()=>limits(400,1,4000000));
});
test('check encoded geometry before decoding',()=>{
 const png=Buffer.from('89504e470d0a1a0a0000000d494844520000006400000050080200000000000000000000044944415400000000000000000000000049454e4400000000','hex');
 assert.deepEqual(header(png),[100,80]);
 for(const b of [png.subarray(0,20),Buffer.from('<svg/>'),Buffer.from('ffd8ffe1ffff','hex')])assert.throws(()=>header(b));
});
test('static release inventory, no upload or model path',()=>{
 const files=readdirSync('studio').sort();assert.deepEqual(files,['LICENSE.txt','app.js','core.js','index.html','local.js','style.css','worker.js']);
 const content=files.filter(f=>f.endsWith('js')).map(f=>readFileSync('studio/'+f,'utf8')).join('');
 assert.doesNotMatch(content,/fetch\(|sendBeacon|XMLHttpRequest|WebSocket|localStorage|indexedDB|innerHTML|\.onnx|\.wasm/);
 assert.match(readFileSync('studio/index.html','utf8'),/connect-src 'none'/);
});
