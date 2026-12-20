import test from 'node:test';
import assert from 'node:assert/strict';
import {restore} from '../studio/core.js';
import {reduceBlemishes} from '../studio-refine/blemish.js';
import {recoverClarity} from '../studio-refine/clarity.js';
import {fixture} from './blemish-fixture.mjs';
const stages={reduceBlemishes,recoverClarity};
const {dirty,w,h}=fixture(),all=new Uint8Array(w*h).fill(1);
const run=(mask,options)=>restore(dirty,w,h,mask,options,stages);
const count=(a,b)=>all.reduce((n,_,i)=>n+Number([0,1,2].some(c=>a[4*i+c]!==b[4*i+c])),0);
test('deep cleanup uses the complete frozen retouch estimate, mask gates writes only',()=>{
  const v9=restore(dirty,w,h,all,{mode:'retouch'}).pixels, expected=v9.slice();
  assert.ok(reduceBlemishes(expected,w,h,{source:dirty})>0);
  assert.deepEqual(run(all,{mode:'deep'}).pixels,expected);
  const partial=all.map((_,i)=>i%3===1?0:1), masked=expected.map((v,j)=>partial[j>>2]?v:dirty[j]);
  const result=run(partial,{mode:'deep'});
  assert.deepEqual(result.pixels,masked);assert.equal(result.local,count(masked,dirty));
  assert.deepEqual(run(all,{mode:'deep',amount:0}).pixels,dirty);
});

for(const mode of ['normal','dark','line','mixed','clean','patina','retouch','deep'])test(`global clarity follows local ${mode} and precedes other globals and pencil`,()=>{
  const mask=all.map((_,i)=>i%w<w/2?1:0),pen=all.map((_,i)=>i%w===133?2:0);
  const base=run(mask,{mode}),guide=recoverClarity(base.pixels,w,h,{guide:dirty,strength:70});
  const expected=restore(guide,w,h,pen,{painted:true,detail:20,warm:8});
  const out=run(mask.map((v,i)=>v|pen[i]),{mode,clarity:70,painted:true,detail:20,warm:8});
  assert.deepEqual(out.pixels,expected.pixels);assert.equal(out.local,base.local);
  assert.equal(out.clarified,count(guide,base.pixels));assert.equal(out.changed,count(out.pixels,dirty));
  assert.equal(out.mended,expected.mended);
});
test('inactive clarity preserves the unrounded legacy repair through warmth',()=>{
  const w=32,h=32,src=new Uint8ClampedArray(4*w*h).fill(100),mask=new Uint8Array(w*h).fill(1);
  for(let j=3;j<src.length;j+=4)src[j]=255;
  const j=4*(16*w+16);src.set([0,240,255],j);
  const original=src.slice(),opts={mode:'normal',amount:82,warm:100};
  const base=restore(src,w,h,mask,opts),out=restore(src,w,h,mask,{...opts,clarity:1},stages);
  assert.deepEqual([...base.pixels.slice(j,j+3)],[0,183,182]);assert.equal(out.clarified,0);
  assert.deepEqual([...out.pixels.slice(j,j+3)],[0,183,182]);assert.deepEqual(out,base);
  assert.deepEqual(src,original);
});

for(const [mode,spot,warm] of [['normal',[0,240,255],100],['dark',[255,15,0],-100]])
test(`active clarity on a distant edge preserves ${mode} saturated repair and global arithmetic`,()=>{
  const w=144,h=48,src=new Uint8ClampedArray(4*w*h),mask=new Uint8Array(w*h).fill(1);
  for(let i=0;i<w*h;i++){
    const v=100+Math.round(80/(1+Math.exp(-(i%w-105)/1.3)));
    src.set(mode==='dark'?[255-v,255-v,255-v,255]:[v,v,v,255],4*i);
  }
  const center=24*w+20;src.set(spot,4*center);src.set([109,109,109],4*(center+10));mask[center+10]|=2;
  const original=src.slice(),opts={mode,painted:true,warm,amount:82,tone:63,focus:75,noise:25,detail:35};
  const base=restore(src,w,h,mask,opts),out=restore(src,w,h,mask,{...opts,clarity:70},stages);
  assert.ok(base.local>0 && base.mended>0 && !base.skippedTone);assert.ok(out.clarified>0);
  for(let y=0;y<h;y++)assert.deepEqual(out.pixels.slice(4*w*y,4*(w*y+48)),base.pixels.slice(4*w*y,4*(w*y+48)));
  assert.notDeepEqual(out.pixels,base.pixels);assert.deepEqual(src,original);
});

function stripedEdge(mode,channel=0,constant=0){
  const w=64,h=48,center=24*w+33,src=new Uint8ClampedArray(4*w*h),mask=new Uint8Array(w*h);
  mask[center]=1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const v=[0,2,6].includes(Math.abs(y-24))?80+Math.round(44/(1+Math.exp(32-x))):80;
    const rgb=[v,v,v];rgb[channel]=constant;
    src.set([...(mode==='dark'?rgb.map(c=>255-c):rgb),255],4*(y*w+x));
  }
  return {w,h,src,mask,j:4*center};
}
for(const mode of ['normal','dark'])test(`same-pixel ${mode} clarity starts at the clipped local byte`,()=>{
  const {w,h,src,mask,j}=stripedEdge(mode),opts={mode,amount:4};
  const local=restore(src,w,h,mask,opts).pixels,expected=recoverClarity(local,w,h,{guide:src,strength:100});
  const rgb=a=>Array.from(a.subarray(j,j+3));
  assert.deepEqual(rgb(local),mode==='normal'?[0,111,111]:[255,144,144]);
  assert.deepEqual(rgb(expected),mode==='normal'?[4,115,115]:[251,140,140]);
  const out=restore(src,w,h,mask,{...opts,clarity:100},stages);
  assert.deepEqual(rgb(out.pixels),rgb(expected));assert.deepEqual(out.pixels,expected);
});

test('globals off: integrated RGBA equals standalone clarity on the legacy local bytes',()=>{
  for(const mode of ['normal','dark','line','mixed','clean','patina','retouch','deep'])
    for(const amount of [0,4,16,82])for(const channel of [0,1,2])for(const constant of [0,37,255]){
      const {w,h,src,mask}=stripedEdge(mode,channel,constant),opts={mode,amount};
      const local=restore(src,w,h,mask,opts,stages).pixels;
      const expected=recoverClarity(local,w,h,{guide:src,strength:100});
      const out=restore(src,w,h,mask,{...opts,clarity:100},stages);
      assert.deepEqual(out.pixels,expected,`${mode}, amount ${amount}, channel ${channel} at ${constant}`);
    }
});

for(const mode of ['normal','dark'])test(`same-pixel ${mode} globals use clarified luma`,()=>{
  const {w,h,src,mask,j}=stripedEdge(mode),opts={mode,amount:4};
  // Extend the histogram away from the repair so the tone curve is active.
  for(let y=0;y<h;y++)src.fill(mode==='dark'?225:30,4*y*w,4*y*w+3);
  const local=restore(src,w,h,mask,opts).pixels,after=recoverClarity(local,w,h,{guide:src,strength:100});
  assert.notEqual(after[j],local[j]);
  const globals={tone:63,focus:75,noise:25,detail:35,warm:mode==='dark'?70:-70};
  const expected=restore(after,w,h,new Uint8Array(w*h),globals);
  assert.equal(expected.skippedTone,false);
  assert.deepEqual(restore(src,w,h,mask,{...opts,...globals,clarity:100},stages).pixels,expected.pixels);
});

test('same-pixel mixed channels: warmth preserves only the untouched channel’s legacy offset',()=>{
  // Real clarity constrains its shift by the tightest channel headroom. Inject
  // a selective edit to exercise the per-channel stage contract independently.
  for(const mode of ['normal','dark'])for(const untouched of [0,2]){
    const {w,h,src,mask,j}=stripedEdge(mode),sign=mode==='normal'?1:-1;
    for(let i=0;i<src.length;i+=4)src[i+2]=src[i]; // both red and blue clip on local repair
    src[j+1]=sign===1?220:35;
    const opts={mode,amount:82},warm=100*sign*(untouched===0?1:-1);
    const local=restore(src,w,h,mask,opts).pixels,edited=2-untouched;
    assert.equal(local[j+untouched],sign===1?0:255);assert.notEqual(local[j+1],src[j+1]);
    const selective={recoverClarity(before){
      assert.deepEqual(before,local);
      const after=before.slice();after[j+edited]+=32*sign;return after;
    }};
    const after=selective.recoverClarity(local);
    const integrated=globals=>restore(src,w,h,mask,{...opts,clarity:100,...globals},selective).pixels;
    assert.deepEqual(integrated({}),after);
    const legacy=restore(src,w,h,mask,{...opts,warm}).pixels;
    const expected=restore(after,w,h,new Uint8Array(w*h),{warm}).pixels;
    assert.notEqual(expected[j+untouched],legacy[j+untouched]); // observable clipping loss
    expected[j+untouched]=legacy[j+untouched];
    assert.deepEqual(integrated({warm}),expected);
  }
});

test('global only, local zero, invalid parameters and legacy entry guard',()=>{
  const empty=new Uint8Array(w*h),expected=recoverClarity(dirty,w,h,{guide:dirty,strength:70});
  assert.deepEqual(run(empty,{clarity:70}).pixels,expected);
  assert.deepEqual(run(all,{mode:'deep',amount:0,clarity:70}).pixels,expected);
  for(const clarity of [-1,1.5,NaN,101])assert.throws(()=>run(all,{clarity}),RangeError);
  for(const options of [{mode:'deep'},{clarity:70}])assert.throws(()=>restore(dirty,w,h,all,options),RangeError);
});


test('pencil-only and overlapping pencil: no automatic selection leaks or off-pencil changes',()=>{
  const p=all.map((_,i)=>i%w===40&&Math.floor(i/w)>16&&Math.floor(i/w)<60?2:0);
  for(const auto of [all,new Uint8Array(w*h)]){
    const opts={mode:'deep',amount:71,clarity:70,warm:9};
    const base=run(auto,opts),m=auto.map((v,i)=>v|p[i]),added=run(m,{...opts,painted:true});
    assert.ok(added.mended>0);assert.equal(added.automatic,base.automatic);assert.equal(added.local,base.local);
    assert.equal(added.clarified,base.clarified);assert.equal(added.changed,count(added.pixels,dirty));
    for(let j=0;j<dirty.length;j++)if(!p[j>>2])assert.equal(added.pixels[j],base.pixels[j]);
  }
});
