import test from 'node:test';
import assert from 'node:assert/strict';
import {restore} from '../studio/core.js';
import {retouchResidual} from '../studio/residual.js';

const w=97,h=80,n=w*h,all=new Uint8Array(n).fill(1);
const image=f=>Uint8ClampedArray.from({length:4*n},(_,j)=>j%4===3?255:f((j>>2)%w,Math.floor((j>>2)/w)));
const apply=(src,mode,mask=all,amount=82)=>restore(src,w,h,mask,{mode,amount}).pixels;
for(const sign of [-1,1])test(`compact ${sign} residual: closer to clean ramp than v8`,()=>{
  const base=x=>100+Math.floor(x/8);
  const src=image((x,y)=>base(x)+sign*Math.round(32*Math.max(0,1-((x-40)**2+(y-40)**2)/22)));
  const before=apply(src,'patina'),after=apply(src,'retouch');
  let a=0,b=0;
  for(let y=38;y<=42;y++)for(let x=38;x<=42;x++){
    const j=4*(y*w+x);a+=Math.abs(before[j]-base(x));b+=Math.abs(after[j]-base(x));
  }
  assert.ok(b<a*.8,`${b} vs ${a}`);assert.deepEqual(after,apply(src,'retouch'));
  const mask=Uint8Array.from(all,(_,i)=>(i%w)%2);
  const area=apply(src,'retouch',mask);
  for(let j=0;j<src.length;j++)assert.equal(area[j],mask[j>>2]?after[j]:src[j]);
  assert.deepEqual(apply(src,'retouch',all,0),src);
});
test('clean ramp, step, grain and long narrow strokes: no added edits',()=>{
  for(const f of [x=>64+x,(x,y)=>80+(x>30?50:0)+(y===40?25:0),(x,y)=>120+((x*53+y*31)%7)]){
    const src=image(f);assert.deepEqual(apply(src,'retouch'),apply(src,'patina'));
  }
});

for(const slope of [-.18,.18])test(`soft slanted crease ${slope}: extra correction with quiet flanks`,()=>{
  const src=image((x,y)=>110+Math.round(12*Math.exp(-((y-40-x*slope)**2)/5)));
  const old=apply(src,'patina'),next=apply(src,'retouch');let a=0,b=0;
  for(let x=12;x<w-12;x++){
    const j=4*(Math.round(40+x*slope)*w+x);a+=old[j]-110;b+=next[j]-110;
  }
  assert.ok(b<a*.8,`${b} vs ${a}`);assert.deepEqual(next,apply(src,'retouch'));
});

test('keep the compact highlight next to an eyelid edge at its v8 value',()=>{
  const src=image((x,y)=>y<30?60:120+Math.round(26*Math.max(0,1-((x-48)**2+(y-39)**2)/12)));
  const old=apply(src,'patina'),next=apply(src,'retouch');
  const center=4*(39*w+48);assert.equal(next[center],old[center]);
});

test('an adjacent short dark stroke between spokes also protects a highlight',()=>{
  const src=image((x,y)=>y>=31&&y<=33&&x>=47&&x<=54?45:120+Math.round(26*Math.max(0,1-((x-48)**2+(y-40)**2)/12)));
  const j=4*(40*w+48);assert.equal(apply(src,'retouch')[j],apply(src,'patina')[j]);
});

// A lone surviving write could be a catchlight or the last pixel of a
// proposal cut off by a feature veto. Do not stamp a high-contrast dot.
test('reject isolated residual writes of either polarity',async()=>{
  const {retouchResidual}=await import('../studio/residual.js');
  for(const sign of [-1,1]){
    const px=image((x,y)=>120+(x===40&&y===40?sign*24:0)),old=px.slice();
    const y=Uint8Array.from(all,(_,i)=>px[4*i]);retouchResidual(y,y.slice(),w,h,82,px);
    assert.equal(px[4*(40*w+40)],old[4*(40*w+40)]);
  }
});

for(const transposed of [false,true])test(`crease preserves out-of-profile shoulders (transposed=${transposed})`,()=>{
  const size=65,at=(x,y)=>transposed?x*size+y:y*size+x;
  for(const shoulder of [184,51,68,80,167,168,169,255]){
    const y=new Uint8Array(size*size).fill(40);
    for(let x=0;x<size;x++){
      y[at(x,32)]=50;y[at(x,31)]=y[at(x,33)]=45;
    }
    y[at(32,34)]=y[at(33,34)]=shoulder;
    const source=y.slice(),px=Uint8ClampedArray.from({length:4*y.length},(_,j)=>j%4===3?255:y[j>>2]);
    retouchResidual(y,source,size,size,82,px);
    for(const x of [32,33]){
      const value=row=>px[4*at(x,row)];
      assert.equal(value(34),shoulder,`shoulder ${shoulder} became ${value(34)}`);
      assert.ok(value(32)<50,'valid ridge core should darken');
      assert.ok(value(33)<45,'valid shoulder should darken');
    }
    assert.ok(y.every((_,i)=>px[4*i]<=source[i]),'crease correction must not brighten the output');
  }
});

test('do not flatten clean constant-width printed bars in the second stage',()=>{
  for(const width of [3,5,7]){
    const src=image((x,y)=>110+(y%32<width?13:0));assert.deepEqual(apply(src,'retouch'),apply(src,'patina'));
  }
});
