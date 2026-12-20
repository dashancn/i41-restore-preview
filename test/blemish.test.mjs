import test from 'node:test';
import assert from 'node:assert/strict';
import {restore} from '../studio/core.js';
import {reduceBlemishes} from '../studio-refine/blemish.js';
import {fixture} from './blemish-fixture.mjs';
const v9=(src,w,h)=>restore(src,w,h,new Uint8Array(w*h).fill(1),{mode:'retouch',amount:82}).pixels;
for(const phase of [0,1,2])test(`signed soft spots on a skin ramp, grid phase ${phase}`,()=>{
  const {w,h,dirty,spots,clean}=fixture(phase),old=v9(dirty,w,h),out=old.slice();
  reduceBlemishes(out,w,h,{source:dirty,amount:82});
  for(const [u,v,r] of spots){let a=0,b=0;for(let y=v-r;y<=v+r;y++)for(let x=u-r;x<=u+r;x++){
    const j=4*(y*w+x);if(dirty[j]===clean[j])continue;
    for(let c=0;c<3;c++){a+=Math.abs(old[j+c]-clean[j+c]);b+=Math.abs(out[j+c]-clean[j+c]);}
  }assert.ok(b<a*.88,`spot at ${u},${v}: ${b} vs ${a}`);}
  const pure=v9(clean,w,h),copy=pure.slice();reduceBlemishes(copy,w,h,{source:clean});
  assert.ok(copy.every((v,i)=>v===pure[i]),'clean skin, mole, oval and curved stroke');
});
test('do not polish a field of repeating natural texture',()=>{
  const w=180,h=140,src=Uint8ClampedArray.from({length:4*w*h},(_,j)=>j%4===3?255:128+Math.round(23*Math.sin(((j>>2)%w)/10)*Math.cos(Math.floor((j>>2)/w)/9)));
  const old=v9(src,w,h),n=reduceBlemishes(old,w,h,{source:src});assert.ok(n<w*h*.02,`${n} edited`);
});
test('mask is write-only, zero/partial alpha and border stay exact',()=>{
  const {dirty,w,h}=fixture(),src=dirty.slice(),no=src.slice();
  assert.equal(reduceBlemishes(no,w,h,{amount:0}),0);assert.deepEqual(no,src);
  const mask=Uint8Array.from({length:w*h},(_,p)=>(p%3===0?0:255));
  for(const [x,y,a] of [[35,38,0],[80,78,128]])src[4*(y*w+x)+3]=a;
  let all=src.slice(),part=src.slice(),original=src.slice();const count=reduceBlemishes(all,w,h);
  assert.ok(count>0);assert.ok(reduceBlemishes(part,w,h,{mask})>0);let observed=0;
  for(let p=0;p<w*h;p++){const x=p%w,y=Math.floor(p/w),j=4*p;
    if(all[j]!==src[j]||all[j+1]!==src[j+1]||all[j+2]!==src[j+2])observed++;
    for(let c=0;c<4;c++){
      assert.equal(part[j+c],mask[p]?all[j+c]:src[j+c]);
      if(c===3||src[j+3]!==255||x<10||y<10||x>=w-10||y>=h-10)assert.equal(all[j+c],src[j+c]);
    }
  }assert.equal(observed,count);assert.deepEqual(src,original);
});
test('frame-touching spots: keep outer ten pixels, no row wrap',()=>{
  for(const [w,h] of [[68,44],[44,68]])for(const [cx,cy] of [[8,22],[w-9,22],[22,8],[22,h-9]]){
    const src=Uint8ClampedArray.from({length:4*w*h},(_,j)=>j%4===3?255:135-22*Math.max(0,1-((((j>>2)%w)-cx)**2+(Math.floor((j>>2)/w)-cy)**2)/100)**2),out=src.slice();reduceBlemishes(out,w,h);
    for(let j=0;j<out.length;j++){const x=(j>>2)%w,y=Math.floor((j>>2)/w);if(x<10||y<10||x>=w-10||y>=h-10)assert.equal(out[j],src[j]);}
  }
});
test('tiny frames no-op; bad size, strength and mask fail before writing',()=>{
 const a=new Uint8ClampedArray(4*11*111).fill(220),copy=a.slice();assert.equal(reduceBlemishes(a,11,111),0);
 for(const opts of [{amount:NaN},{amount:101},{mask:new Uint8Array(11)}])assert.throws(()=>reduceBlemishes(a,11,111,opts),RangeError);
 assert.throws(()=>reduceBlemishes(a,111,12),RangeError);assert.deepEqual(a,copy);
});
