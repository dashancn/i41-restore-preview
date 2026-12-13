import test from 'node:test';
import assert from 'node:assert/strict';
import {restore,header,limits} from '../studio/core.js';
import {readFileSync,readdirSync} from 'node:fs';
const w=80,h=64,n=w*h, gray=f=>Uint8ClampedArray.from({length:n*4},(_,i)=>i%4===3?255:f((i>>2)%w,Math.floor(i/4/w)));
const blank=new Uint8Array(n), src=gray(x=>x===28?236:95);
const run=(a,mask,options)=>restore(a,w,h,mask,options).pixels;
test('immutable, explicit selection only, including rotated steps',()=>{
 const before=src.slice(), mask=blank.slice();mask.fill(255,20*w,36*w);
 for(const mode of ['normal','dark']){
  assert.deepEqual(run(src,blank,{mode}),before);
  const after=run(src,mask,{mode});if(mode==='normal')assert.ok(after[4*(30*w+28)]<135);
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
test('reject invalid photo, options and size',()=>{
 for(const opts of [{tone:101},{noise:NaN},{mode:'all'},{warm:-101}])assert.throws(()=>run(src,blank,opts));
 assert.throws(()=>run(src,new Uint8Array(1),{}));assert.throws(()=>run(src,new Uint8Array(n+1),{}));
 assert.throws(()=>run(src.map((v,i)=>i===3?100:v),blank,{}));
 assert.throws(()=>limits(4200,3000,4000000));assert.throws(()=>limits(400,1,4000000));
});
test('one pass over 100% or large selection, exclusions remain byte-exact',()=>{
 const W=1400,H=1000,N=W*H,a=new Uint8ClampedArray(N*4).fill(255);
 for(let i=0;i<N;i++)if(i%W!==420) a.fill(90,i*4,i*4+3);
 const m=new Uint8Array(N).fill(1);
 const all=restore(a,W,H,m);
 assert.equal(all.selected,N);assert.ok(all.local>900);
 m.fill(0,400*W,450*W);const b=restore(a,W,H,m);
 assert.equal(b.selected,N-50*W);assert.equal(b.local,all.local-50);
 assert.deepEqual(b.pixels.subarray(400*W*4,450*W*4),a.subarray(400*W*4,450*W*4));
});
test('light scratches and dark spots have separate polarity; protect repeated edges',()=>{
 const m=new Uint8Array(n).fill(1),ink=gray(x=>x===28?24:160);
 assert.equal(restore(ink,w,h,m).changed,0);
 assert.ok(run(ink,m,{mode:'dark'})[4*(30*w+28)]>120);
 assert.equal(restore(src,w,h,m,{mode:'dark'}).changed,0);
 for(const spacing of [3,4,5,6]){
  const bars=gray(x=>x%spacing?90:200);
  assert.equal(restore(bars,w,h,m).changed,0);
 }
});
test('repair amount scales only the detection, 0 is exact, invalid values fail',()=>{
 const m=new Uint8Array(n).fill(1), k=4*(30*w+28);
 for(const [amount,value] of [[0,236],[50,166],[100,95]])assert.equal(run(src,m,{amount})[k],value);
 assert.deepEqual(run(src,m,{amount:0}),src);
 for(const amount of [-1,101,.1,NaN,'50'])assert.throws(()=>run(src,m,{amount}));
});
test('optional long dark lines across a gradient: keep off-mask pixels, short marks and steps',()=>{
 const m=new Uint8Array(n).fill(1);m.fill(0,0,28*w);
 for(const slope of [0,.25,-.5,1]){
  const line=x=>Math.round(32+(x-40)*slope);
  const a=gray((x,y)=>110+y+(y===line(x)?-35:0));
  const b=run(a,m,{mode:'line'});assert.ok(b[4*(32*w+40)]>=130);
  assert.deepEqual(b.slice(0,28*w*4),a.slice(0,28*w*4));
  const edge=gray((x,y)=>y>=line(x)?175:95);
  assert.equal(restore(edge,w,h,m,{mode:'line'}).changed,0);
 }
 const point=gray((x,y)=>x===40&&y===32?65:130);
 assert.equal(restore(point,w,h,m,{mode:'line'}).changed,0);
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
