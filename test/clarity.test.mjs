import assert from 'node:assert/strict';
import {test} from 'node:test';
import {recoverClarity} from '../studio-refine/clarity.js';
const w=96,h=72;
function image(fn){let a=new Uint8ClampedArray(w*h*4); for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=(y*w+x)*4;a.fill(fn(x,y),j,j+3);a[j+3]=255}return a}
const ramp=x=>[64,68,80,100,128,156,176,188,192][Math.max(0,Math.min(8,x-44))];
test('steepen existing soft flank without moving its midpoint or exceeding endpoints',()=>{const a=image(ramp),b=recoverClarity(a,w,h,{strength:100});const at=(p,x)=>p[(32*w+x)*4];assert(at(b,46)<at(a,46));assert(at(b,50)>at(a,50));assert.equal(at(b,48),128);for(let x=0;x<w;x++)assert(at(b,x)>=64&&at(b,x)<=192)});
test('source and alpha immutable, no hidden-color bleed, zero is exact fresh copy',()=>{const a=image(ramp);for(let y=0;y<h;y++)a[(y*w+47)*4+3]=y%256;const c=a.slice(),z=recoverClarity(a,w,h,{strength:0}),b=recoverClarity(a,w,h);assert.notEqual(z.buffer,a.buffer);assert.deepEqual(z,c);assert.deepEqual(a,c);assert.deepEqual(b,c)});
test('veto original-only contrast and changed regions; identical guide is neutral',()=>{const a=image(ramp),g=image(()=>128),c=g.slice();assert.deepEqual(recoverClarity(a,w,h,{guide:g}),a);assert.deepEqual(g,c);assert.deepEqual(recoverClarity(g,w,h,{guide:a}),g);assert.deepEqual(recoverClarity(a,w,h,{guide:a}),recoverClarity(a,w,h))});
test('skip narrow dust and tilted line of either sign, seeded low-level flat noise',()=>{let seed=12345;for(const s of [-1,1]){let a=image((x,y)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;let d=Math.min(Math.hypot(x-25,y-30),Math.abs(y-47-.16*x));return 119+(seed%5)+s*Math.round(50*Math.exp(-d*d/3))});assert.deepEqual(recoverClarity(a,w,h,{strength:100}),a)}});
test('reject shape and strength errors; exact on small extent',()=>{const a=image(ramp);for(const [x,y,opt] of [[w+1,h,{}],[w,h,{strength:NaN}],[w,h,{strength:101}],[w,h,{guide:new Uint8Array(4)}]])assert.throws(()=>recoverClarity(a,x,y,opt));const v=new Uint8Array([2,8,9,255]);assert.deepEqual([...recoverClarity(v,1,1)], [...v])});
