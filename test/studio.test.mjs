import test from 'node:test';
import assert from 'node:assert/strict';
import {restore,header,limits} from '../studio/core.js';
import {readFileSync,readdirSync} from 'node:fs';
const w=80,h=64,n=w*h, gray=f=>Uint8ClampedArray.from({length:n*4},(_,i)=>i%4===3?255:f((i>>2)%w,Math.floor(i/4/w)));
const blank=new Uint8Array(n), src=gray(x=>x===28?236:95);
const run=(a,mask,options)=>restore(a,w,h,mask,options).pixels;

test('patina: chipped pale creases cross textured dark cloth and reach the side of the frame',()=>{
 const all=blank.map(()=>1);
 for(const sign of [-1,1]){
  const mid=x=>32+sign*Math.round(.26*(x-40)+Math.sin(x/11));
  const cloth=gray((x,y)=>65+(x*19+y*23)%9);
  const worn=cloth.slice();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const j=4*(y*w+x),d=Math.abs(y-mid(x));
   worn.fill(cloth[j]+(d>2?0:(d===2?8:d===1?21:35+x%39)*(x%16<2?.35:1)),j,j+3);
  }
  const result=run(worn,all,{mode:'patina'});
  for(const [l,r] of [[0,7],[7,w-7],[w-7,w]]){
   let before=0,after=0;
   for(let x=l;x<r;x++)for(let y=mid(x)-2;y<=mid(x)+2;y++){
    const j=(y*w+x)*4;before+=Math.abs(worn[j]-cloth[j]);after+=Math.abs(result[j]-cloth[j]);
   }
   assert.ok(after<before*.4,`${l}..${r}: ${after} / ${before}`);
  }
 }
});

test('patina: attenuate mottling and soft dark stains without dissolving a clean step',()=>{
 const field=gray((x,y)=>x<41?121:188),all=blank.map(()=>1),worn=gray((x,y)=>field[4*(y*w+x)]+Math.round(6*Math.sin(.71*x+.32*y)+4*Math.cos(.7*y))-((x-18)**2+(y-39)**2<=10?21:0));
 const clean=run(worn,all,{mode:'patina'});let before=0,after=0;
 for(let i=0;i<n;i++){before+=Math.abs(worn[i*4]-field[i*4]);after+=Math.abs(clean[i*4]-field[i*4]);}
 assert.ok(after<before*.52,`${after}/${before}`);
 assert.ok(clean[4*(39*w+18)]>=114);
 assert.deepEqual(run(field,all,{mode:'patina'}),field);
});

test('patina: do not erase highlights inside a dark rim or repeated light strokes',()=>{
 const all=blank.map(()=>1);
 for(const f of [
  (x,y)=>Math.hypot(x-40,y-32)<8?Math.hypot(x-40,y-32)<2?200:62:145,
  (x,y)=>(y+4)%9<2?176:80,
  (x,y)=>x===40?197:86
 ]){
  const a=gray(f),b=run(a,all,{mode:'patina'});
  assert.deepEqual(b,a);
 }
});

test('patina: intact printed strokes on flat paper are not worn folds',()=>{
 const all=blank.map(()=>1);
 for(const gap of [7,10,15,32])for(const width of [1,2,3,4]){
  const a=gray((x,y)=>y%gap<width?155:80);
  assert.equal(restore(a,w,h,all,{mode:'patina'}).changed,0,`${gap},${width}`);
 }
});

test('patina: partial RGB repair, zero strength and overlapping pencil with refocus',()=>{
 const a=gray((x,y)=>101+(7*x+y)%15+(x===40?45:0));
 for(let i=0;i<n;i++){a[i*4]+=25;a[i*4+2]-=15;}
 const all=blank.map(()=>1),some=all.map((_,i)=>+(i%w<44)),options={mode:'patina',painted:true};
 const whole=run(a,all,options),part=restore(a,w,h,some,options);
 assert.deepEqual(run(a,all,{...options,amount:0}),a);
 let count=0;
 for(let i=0;i<n;i++){
  let changed=false;
  for(let j=4*i;j<4*i+4;j++){
   assert.equal(part.pixels[j],some[i]?whole[j]:a[j]);
   if(part.pixels[j]!==a[j])changed=true;
  }
  if(changed)count++;
 }
 assert.ok(count>0);assert.equal(count,part.local);assert.equal(count,part.changed);
 const pencil=some.map((v,i)=>i%w===40?v|2:v),combo={...options,focus:75,tone:36,warm:22};
 const base=run(a,some,combo),r=restore(a,w,h,pencil,combo);
 assert.ok(r.local>0&&r.mended>0);assert.equal(r.automatic,44*h);
 for(let i=0;i<base.length;i++)if(!(pencil[i>>2]&2))assert.equal(r.pixels[i],base[i]);
});

test('clean: light and dark spots of several sizes on the same scan, including colored dust',()=>{
 const mask=blank.map(()=>1),damage=gray((x,y)=>120+Math.round(.3*(x-40)));
 const spots=[[14,19,0],[38,16,1],[62,16,2],[15,43,3],[39,45,4],[63,42,5]];
 for(const flip of [0,1]){
  const img=damage.slice();
  for(const [x,y,r] of spots)for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){
   if(u*u+v*v<=r*r)img.set((r+flip)%2?[25,34,56]:[247,220,200],4*((y+v)*w+x+u));
  }
  const result=restore(img,w,h,mask,{mode:'clean',amount:100});
  for(let j=0;j<4*n;j++)assert.ok(Math.abs(result.pixels[j]-damage[j])<=3,`channel ${j}: ${result.pixels[j]} vs ${damage[j]}`);
  const partial=mask.map((v,i)=>i%w<40?1:0);
  const cropped=run(img,partial,{mode:'clean',amount:100});
  for(let j=0;j<4*n;j++)assert.equal(cropped[j],partial[j>>2]?result.pixels[j]:img[j]);
  assert.deepEqual(run(img,mask,{mode:'clean',amount:0}),img);
 }
});

test('clean: opposing short fine scratches on a textured ramp; do not cross a clean step',()=>{
 const m=blank.map(()=>1);
 for(const tilt of [-.65,-.18,0,.45,.9])for(const turn of [false,true]){
  const path=x=>Math.round(32+tilt*(x-40));
  const val=(x,y)=>100+Math.round(.65*y)+(x*19+y*13)%7;
  for(const sign of [1,-1]){
   const create=f=>gray((x,y)=>turn?f(y,x):f(x,y));
   const orig=create(val),img=create((x,y)=>val(x,y)+(x>=28&&x<=51&&Math.abs(y-path(x))<=1?sign*(y===path(x)?51:19):0));
   const step=create((x,y)=>y>=path(x)?140:90);
   assert.equal(restore(step,w,h,m,{mode:'clean'}).changed,0);
   const out=run(img,m,{mode:'clean',amount:100});
   let residual=0;
   for(let i=0;i<4*n;i+=4){
    if(orig[i]===img[i])assert.equal(out[i],orig[i]);
    else residual+=Math.abs(out[i]-orig[i]);
   }
   assert.ok(residual<440,`tilt=${tilt}, turn=${turn}, sign=${sign}: ${residual}`);
  }
 }
});

test('clean: do not touch printed dots, rotated ruling, rails or thick uniform strips',()=>{
 const mask=blank.map(()=>1);
 for(const spacing of [3,6,12,16,24])for(const slope of [0,1,-.25]){
  for(const f of [(x,y,z)=>x%spacing===0&&y%spacing===0,(x,y,z)=>z%spacing===0,
    (x,y,z)=>Math.abs(z)===Math.ceil(spacing/2),(x,y,z)=>z>=0&&z<spacing]){
   const a=gray((x,y)=>f(x,y,y-Math.round(32+(x-40)*slope))?197:90);
   assert.equal(restore(a,w,h,mask,{mode:'clean'}).changed,0,`${spacing} ${slope} ${f}`);
  }
 }
});

test('clean: paired diagonal rails near a corner and long connected edges are not dust',()=>{
 const width=136,height=111,len=width*height,mask=new Uint8Array(len).fill(1);
 for(const offset of [23,24]){
  const img=new Uint8ClampedArray(len*4).fill(255);
  for(let i=0;i<len;i++){
   const d=Math.floor(i/width)-Math.round((i%width-68)*-.67)-50;
   img.fill(d===0||d===offset?184:90,4*i,4*i+3);
  }
  assert.deepEqual(restore(img,width,height,mask,{mode:'clean'}).pixels,img);
 }
});

test('focus strip seams and RGB shifts match an independently placed crop',()=>{
 const width=63,height=386,random=new Uint8ClampedArray(width*height*4).fill(255);
 for(let i=0;i<width*height;i++){
  const level=Math.round(110+35*Math.cos(.45*i/width)+22*Math.sin(.8*(i%width)));
  random.set([level-18,level,level+22],4*i);
 }
 const apply=a=>restore(a,width,a.length/(4*width),new Uint8Array(a.length/4),{focus:100}).pixels;
 const full=apply(random);
 for(const r of [160,320]){
  const crop=apply(random.slice((r-52)*width*4,(r+52)*width*4));
  assert.deepEqual(crop.slice(40*width*4,64*width*4),full.slice((r-12)*width*4,(r+12)*width*4));
 }
 for(let i=0;i<full.length;i+=4){
  assert.equal(full[i+1]-full[i],18);assert.equal(full[i+2]-full[i+1],22);
  assert.equal(full[i+3],255);assert.ok(Math.abs(full[i]-random[i])<=36);
 }
});
test('focus leaves hard boundaries and isolated dust alone, limits flat noise',()=>{
 for(const f of [(x,y)=>x+y<55?45:207,(x,y)=>x===40&&y===32?230:90,()=>123]){
  const a=gray(f);assert.deepEqual(run(a,blank,{focus:100}),a);
 }
 let seed=5331;
 const a=gray(()=>125+((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%11)-5);
 const energy=p=>p.reduce((v,x,i)=>v+(i%4===3?0:(x-125)**2),0);
 assert.ok(energy(run(a,blank,{focus:100}))<=1.07*energy(a));
 for(const focus of [-1,101,13.5,'80',NaN,null])assert.throws(()=>run(src,blank,{focus}));
});
test('focus restores blurred structure beyond maximum sharpening with no selection',()=>{
 for(const axis of [0,1,2]){
  const wave=(x,y)=>axis===0?x:axis===1?y:(x+y)*Math.SQRT1_2;
  const ref=gray((x,y)=>125+55*Math.sin(wave(x,y)*.57));
  const soft=gray((x,y)=>125+36*Math.sin(wave(x,y)*.57)),copy=soft.slice();
  const error=a=>a.reduce((s,p,i)=>s+(p-ref[i])**2,0);
  const b=restore(soft,w,h,blank,{focus:75});
  assert.ok(error(b.pixels)<error(run(soft,blank,{detail:100}))*.45);
  assert.equal(b.selected,0);assert.equal(b.local,0);assert.equal(b.automatic,0);
  assert.equal(b.changed,soft.filter((v,i)=>i%4===0&&v!==b.pixels[i]).length);
  assert.deepEqual(soft,copy);assert.deepEqual(run(soft,blank,{focus:0}),soft);
 }
});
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
 for(const spacing of [3,4,5,6,7,8,9,10,11,12]){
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
test('protect repeated ink and short dashes from the long line detector',()=>{
 const m=new Uint8Array(n).fill(1);
 for(const spacing of [3,4,5,6,7,8,9,10,11,12]){
  for(const f of [(x,y)=>x,(x,y)=>y,(x,y)=>x+y]){
   const bars=gray((x,y)=>f(x,y)%spacing===0?95:145);
   assert.equal(restore(bars,w,h,m,{mode:'line'}).changed,0,`pitch ${spacing}`);
  }
 }
 const dash=gray((x,y)=>x>=35&&x<=45&&y===32?75:155);
 assert.equal(restore(dash,w,h,m,{mode:'line'}).changed,0);
});
test('recover soft shoulders on a gradient, including a weak tail',()=>{
 const m=new Uint8Array(n).fill(1);
 for(const slope of [0,.16,-.25,.5,-.75,1]){
  const path=x=>Math.round(32+slope*(x-40));
  const a=gray((x,y)=>45+3*y-[31,15,0][Math.min(2,Math.abs(y-path(x)))]*(x>48?.5:1));
  const b=run(a,m,{mode:'line',amount:100});
  for(let x=32;x<=51;x++)for(let k=-1;k<=1;k++){
   const y=path(x)+k;
   assert.ok(Math.abs(b[4*(y*w+x)]-(45+y*3))<=3,`slope ${slope} x ${x} y ${y}`);
  }
 }
});
test('mixed mode repairs both polarities, not exclusions, background or steps',()=>{
 const m=new Uint8Array(n).fill(1);m.fill(0,0,16*w);
 const a=gray(x=>x===19?172:x===53?98:130),before=a.slice();
 const b=run(a,m,{mode:'mixed',amount:100});
 for(let i=0;i<n;i++){
  if(!m[i]||![19,53].includes(i%w))assert.deepEqual(b.subarray(4*i,4*i+4),before.subarray(4*i,4*i+4));
  if(i>=20*w&&i<44*w)assert.equal(b[4*i],130);
 }
 assert.deepEqual(a,before);assert.deepEqual(run(a,m,{mode:'mixed',amount:0}),a);
 for(let angle=0;angle<180;angle+=5){
  const q=angle*Math.PI/180;
  const step=gray((x,y)=>(x-40)*Math.cos(q)+(y-32)*Math.sin(q)>.25?165:85);
  assert.equal(restore(step,w,h,m,{mode:'mixed'}).changed,0);
 }
});
for(const mode of ['normal','mixed'])test(`${mode}: bright runs must not eat into a clean step`,()=>{
 for(const length of [35,7,11])for(const height of [30,12,20,44])for(const side of [1,-1])
 for(const swap of [false,true])for(const inclusive of [true,false]){
  const [W,H]=swap?[64,150]:[150,64],src=new Uint8ClampedArray(W*H*4).fill(255);
  const index=(x,y)=>4*(swap?x*W+y:y*W+x),gap=x=>Math.abs(x-75)<=length/2;
  for(let x=0;x<150;x++)for(let y=0;y<64;y++){
   const i=index(x,y),high=(y-32)*side<(inclusive?1:0);
   src.fill(gap(x)?(high?130+height:130):(y===32?170:130),i,i+3);
  }
  const pixels=restore(src,W,H,new Uint8Array(W*H).fill(1),{mode,amount:82}).pixels;
  for(let x=0;x<150;x++)if(gap(x))for(let k=-2;k<=2;k++){
   const i=index(x,32+k);
   assert.equal(pixels[i],src[i],`x=${x} offset=${k} length=${length} height=${height} side=${side} swap=${swap} inclusive=${inclusive}`);
  }
  assert.ok(pixels[index(30,32)]<145&&pixels[index(120,32)]<145);
 }
});
test('bright diagonal band with feathered shoulders: reduce residuals, not paper texture',()=>{
 const m=new Uint8Array(n).fill(1);
 for(const slope of [.4,-.75,1]){
  const offset=(x,y)=>Math.abs(x-Math.round(40+(y-32)*slope));
  const paper=(x,y)=>100+((x*3+y*7)%9)-4;
  const a=gray((x,y)=>paper(x,y)+([92,58,16][offset(x,y)]||0));
  const out=run(a,m,{mode:'normal',amount:100});
  let residual=0;
  for(let y=18;y<46;y++)for(let x=0;x<w;x++){
   const i=4*(y*w+x);
   if(offset(x,y)>2)assert.equal(out[i],a[i]);
   else residual+=Math.abs(out[i]-paper(x,y));
  }
  assert.ok(residual<28*5*6,`slope ${slope}: ${residual}`);
 }
});
test('continue a faint section only when it connects two strong runs',()=>{
 const W=150,H=64,mask=new Uint8Array(W*H).fill(1);
 for(const slope of [0,.125,-.25]){
  const path=x=>Math.round(32+(x-75)*slope);
  const input=Uint8ClampedArray.from({length:W*H*4},(_,j)=>{
   const i=j>>2,x=i%W,y=Math.floor(i/W);
   return j%4===3?255:y===path(x)?(x>57&&x<93?116:90):130;
  });
  const center=4*(path(75)*W+75);
  const b=restore(input,W,H,mask,{mode:'line'}).pixels;
  assert.ok(b[center]>=126);
  for(let x=93;x<W;x++)input.fill(130,4*(path(x)*W+x),4*(path(x)*W+x)+3);
  assert.equal(restore(input,W,H,mask,{mode:'line'}).pixels[center],116);
 }
});
for(const mode of ['line','mixed'])for(const gap of ['step','mostly step','weak valley']){
 test(`${mode}: one-sided steps cannot support or receive gap repairs (${gap})`,()=>{
  const lengths=gap==='step'?[35,7,11]:[35];
  const polarities=mode==='mixed'&&gap==='step'?[1,-1]:[1];
  for(const polarity of polarities)for(const length of lengths)for(const step of [30,12,20,44])for(const side of [1,-1])for(const transpose of [false,true]){
   const [W,H]=transpose?[64,150]:[150,64],start=75-(length-1)/2,end=75+(length-1)/2;
   const index=(x,y)=>4*(transpose?x*W+y:y*W+x);
   const input=new Uint8ClampedArray(W*H*4).fill(255);
   for(let x=0;x<150;x++)for(let y=0;y<64;y++){
    let value=y===32?90:130;
    if(x>=start&&x<=end){
     // A lone valley cannot justify a bridge; a lone step must survive a valid one.
     const across=(y-32)*side;
     // Keep the isolated step short so it isn't a perpendicular scratch.
     const edge=gap!=='weak valley'||(Math.abs(x-75)<=1&&across>=-7);
     value=edge&&across<0?130+step:130;
     if(y===32&&(gap==='weak valley'?x!==75:gap==='mostly step'&&x===75))value=116;
    }
    const i=index(x,y);input.fill(130+polarity*(value-130),i,i+3);
   }
   const out=restore(input,W,H,new Uint8Array(W*H).fill(1),{mode,amount:82}).pixels;
   const at=(x,k=0)=>out[index(x,32+side*k)],label=`step ${polarity*step}, length ${length}, side ${side}, transpose ${transpose}`;
   if(gap==='step')for(let x=start;x<=end;x++)for(let k=-2;k<=2;k++){
    assert.equal(at(x,k),input[index(x,32+side*k)],`${label}, x ${x}, offset ${k}`);
   }
   assert.deepEqual([at(75),at(75,1)],[gap==='mostly step'?116:130,130],label);
   if(polarity===1)assert.ok(at(30)>120&&at(120)>120,label);
   else assert.ok(at(30)<140&&at(120)<140,label);
   if(gap==='weak valley'){
    assert.ok(at(72)>=126&&at(76)>=126,label);
    assert.equal(at(76,1),130,label); // Valid center, but the shoulder is on the step.
   }
  }
 });
}
test('direct segments leave monotone transitions and clean shoulders beside a real peak alone',()=>{
 const m=new Uint8Array(n).fill(1);
 for(const [mode,sign] of [['line',-1],['mixed',-1],['mixed',1]])for(const peak of [false,true]){
  const a=gray((x,y)=>{
   const k=y-32;
   if(x<37||x>43)return k===0?130+sign*40:130;
   const profile=peak?[-30,-30,25,0,0]:[-22,-10,-3,0,0];
   return 130+sign*(k < -2?-30:k>2?0:profile[k+2]);
  });
  const b=run(a,m,{mode,amount:82});
  for(let x=37;x<=43;x++)for(let k=-2;k<=2;k++){
   const i=4*((32+k)*w+x);
   if(peak&&k===0)assert.ok(sign*(a[i]-b[i])>0);
   else assert.equal(b[i],a[i],`${mode}, sign ${sign}, peak ${peak}, x ${x}, offset ${k}`);
  }
 }
});
test('a weak tail below the ridge threshold retains both soft shoulders on a linear gradient',()=>{
 const m=new Uint8Array(n).fill(1);
 for(const [mode,sign] of [['line',-1],['mixed',-1],['mixed',1]])for(const slope of mode==='line'?[-3,-2,2,3]:[-2,2]){
  const paper=y=>130+slope*(y-32);
  const a=gray((x,y)=>paper(y)+sign*([8,6][Math.abs(y-32)]||0)*(x<=48?4:1));
  const b=run(a,m,{mode,amount:100});
  for(let x=49;x<=51;x++)for(let y=31;y<=33;y++)assert.equal(b[4*(y*w+x)],paper(y));
 }
});
test('protect spaced frame rails at different inclinations',()=>{
 const m=new Uint8Array(n).fill(1);
 for(const spacing of [16,24,32])for(const slope of [-.125,0,.25]){
  const bars=gray((x,y)=>Math.abs(y-Math.round(32+(x-40)*slope))===spacing/2?72:128);
  for(const mode of ['line','mixed'])assert.equal(restore(bars,w,h,m,{mode}).changed,0,`${mode}, ${spacing}, ${slope}`);
 }
});
test('follow a bowed faint gap only with matching dark anchors and respect exclusions',()=>{
 const W=150,H=72;
 for(const mode of ['line','mixed'])for(const sign of [-1,1])for(const transpose of [false,true]){
  const idx=(x,y)=>transpose?x*H+y:y*W+x;
  const row=x=>36+sign*Math.round(2*Math.max(0,1-Math.abs(x-75)/20));
  const a=new Uint8ClampedArray(W*H*4).fill(130),mask=new Uint8Array(W*H).fill(1);
  for(let i=3;i<a.length;i+=4)a[i]=255;
  for(let x=0;x<W;x++){
   const j=4*idx(x,row(x));a.fill(Math.abs(x-75)<=20?116:90,j,j+3);
  }
  mask[idx(75,row(75))]=0;
  const apply=()=>restore(a,transpose?H:W,transpose?W:H,mask,{mode}).pixels;
  const b=apply();
  for(let x=69;x<=81;x++){
   const i=idx(x,row(x));assert.ok(mask[i]?b[4*i]>=125:b[4*i]===116,`${mode} x=${x} got ${b[4*i]}`);
  }
  for(let i=0;i<a.length;i+=4)if(a[i]===130)assert.equal(b[i],130);
  for(let x=96;x<W;x++){const j=4*idx(x,row(x));a.fill(130,j,j+3);}
  assert.equal(apply()[4*idx(74,row(74))],116);
 }
});
test('keep bright printing next to high contrast panels, yet remove it on plain paper',()=>{
 const m=new Uint8Array(n).fill(1);
 for(const mode of ['normal','mixed'])for(const reverse of [false,true]){
  const mark=(x,y)=>x===40&&y>=27&&y<=37;
  const panel=gray((x,y)=>mark(x,y)?142:(reverse?x<22:x>58)?204:100);
  const plain=gray((x,y)=>mark(x,y)?142:100);
  const i=4*(32*w+40);
  assert.equal(run(panel,m,{mode})[i],142);
  assert.ok(run(plain,m,{mode})[i]<111);
 }
});
test('reduce clusters of irregular diagonal scuffs in grain without smoothing unmarked paper',()=>{
 const W=140,H=120;
 for(const mode of ['normal','mixed'])for(const sign of [1,-1]){
  const mask=new Uint8Array(W*H).fill(1),a=new Uint8ClampedArray(W*H*4).fill(255);
  let seed=271;
  const clean=[],marks=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const i=y*W+x;
   seed=(Math.imul(1664525,seed)+1013904223)>>>0;
   clean[i]=90+Math.round((seed/2**32-.5)*18);
   const across=x+sign*Math.round(.72*(y-60));
   const d=Math.min(...[55,62,72,78,87].map(c=>Math.abs(across-c)));
   marks[i]=d<=1&&y>20&&y<100?(d?23:39)+(seed%19):0;
   a.fill(clean[i]+marks[i],4*i,4*i+3);
   if((x+y)%17===0)mask[i]=0;
  }
  const b=restore(a,W,H,mask,{mode}).pixels;
  let missed=0,total=0;
  for(let i=0;i<mask.length;i++){
   if(!mask[i]||!marks[i])assert.equal(b[4*i],a[4*i]);
   else if(marks[i]>=39){total++;if(b[4*i]-clean[i]>25)missed++;}
  }
  assert.ok(missed<total*.33,`${mode}: ${missed}/${total} high residuals`);
 }
});
test('do not erase regular bright rulings on grainy paper',()=>{
 for(const mode of ['normal','mixed'])for(const pitch of [5,7,9,12])for(const project of [(x,y)=>x,(x,y)=>y,(x,y)=>x+y]){
  let seed=64;
  const a=gray((x,y)=>{
   seed=(Math.imul(1664525,seed)+1013904223)>>>0;
   return 100+(seed>>>28)+(project(x,y)%pitch?0:44);
  });
  const b=run(a,new Uint8Array(n).fill(1),{mode});
  for(let x=18;x<w-18;x++)for(let y=18;y<h-18;y++){
   const j=4*(y*w+x);assert.equal(b[j],a[j],`${mode} pitch=${pitch} at ${x},${y}`);
  }
 }
});
test('check encoded geometry before decoding',()=>{
 const png=Buffer.from('89504e470d0a1a0a0000000d494844520000006400000050080200000000000000000000044944415400000000000000000000000049454e4400000000','hex');
 assert.deepEqual(header(png),[100,80]);
 for(const b of [png.subarray(0,20),Buffer.from('<svg/>'),Buffer.from('ffd8ffe1ffff','hex')])assert.throws(()=>header(b));
});
test('static release inventory, no upload or model path',()=>{
 const files=readdirSync('studio').sort();assert.deepEqual(files,['LICENSE.txt','app.js','core.js','index.html','local.js','residual.js','style.css','worker.js']);
 const content=files.filter(f=>f.endsWith('js')).map(f=>readFileSync('studio/'+f,'utf8')).join('');
 assert.doesNotMatch(content,/fetch\(|sendBeacon|XMLHttpRequest|WebSocket|localStorage|indexedDB|innerHTML|\.onnx|\.wasm/);
 assert.match(readFileSync('studio/index.html','utf8'),/connect-src 'none'/);
});
test('protect full short strokes on either side of print at every sampling phase',()=>{
 const mask=new Uint8Array(n).fill(1);
 for(const mode of ['normal','mixed'])for(const t of [0,1])for(const side of [-1,1])for(let off=15;off<=23;off++){
  const a=gray((x,y)=>{
   const [u,v]=t?[y-32,x-40]:[x-40,y-32];
   return u===0&&Math.abs(v)<=5?142:side*u>off?204:100;
  });
  assert.equal(restore(a,w,h,mask,{mode}).changed,0,`${mode} ${t} ${side} ${off}`);
 }
});
test('bowed dark run crossing a narrow perpendicular panel leaves the panel intact',()=>{
 for(const mode of ['normal','mixed','line'])for(const t of [0,1])for(const sign of [-1,1])for(const side of [-1,1])for(const width of [2,5,15]){
  const [W,H]=t?[72,150]:[150,72],idx=(x,y)=>4*(t?x*W+y:y*W+x);
  const a=new Uint8ClampedArray(W*H*4).fill(255);
  for(let x=0;x<150;x++)for(let y=0;y<72;y++){
   const d=Math.abs(x-75),row=36+sign*Math.round(2*Math.max(0,1-d/20));
   const v=d<=width?(side*(y-row)<0?160:130):y===row?(d<=20?116:90):130;
   a.fill(v,idx(x,y),idx(x,y)+3);
  }
  const b=restore(a,W,H,new Uint8Array(W*H).fill(1),{mode}).pixels;
  for(let x=75-width;x<=75+width;x++)for(let y=0;y<72;y++)assert.equal(b[idx(x,y)],a[idx(x,y)],`${mode} ${x} ${y}`);
  if(mode!=='normal')assert.ok(b[idx(30,36)]>115);
 }
});
test('automatic scope excludes pencil-only pixels even when the union covers the image',()=>{
 const a=gray(()=>100),pencil=blank.map((_,i)=>i%w>=70?2:0);
 const both=pencil.map((v,i)=>i%w<72?v|1:v);
 const scope=mask=>{
  const {selected,automatic,local,mended,changed}=restore(a,w,h,mask,{painted:true,warm:100});
  return {selected,automatic,local,mended,changed};
 };
 assert.deepEqual(scope(both),{selected:n,automatic:72*h,local:0,mended:0,changed:n});
 assert.deepEqual(scope(pencil),{selected:10*h,automatic:0,local:0,mended:0,changed:n});
});
test('full automatic scope and pixels outside the pencil survive combined global adjustments',()=>{
 const a=gray((x,y)=>x===40?220:50+x+((y*w+x)%3)*4);
 const mask=new Uint8Array(n).fill(1),opts={tone:70,noise:55,detail:65,focus:75};
 const base=restore(a,w,h,mask,opts);
 for(let y=0;y<h;y++)mask.fill(3,y*w+39,y*w+42);
 const result=restore(a,w,h,mask,{...opts,painted:true});
 assert.equal(result.skippedTone,false);assert.ok(result.local>0&&result.mended>0);
 for(let i=0;i<n;i++)if(!(mask[i]&2))assert.deepEqual(result.pixels.subarray(4*i,4*i+4),base.pixels.subarray(4*i,4*i+4));
 assert.equal(result.automatic,n);assert.equal(base.automatic,n);
});
test('mend painted RGB damage using clean sides, not previous writes or other masked pixels',()=>{
 const a=gray(()=>100),m=blank.slice();
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x;
  m[i]=Math.abs(x-38)<=3?2:0;
  a.set(m[i]?[80,165,90]:[x+25,x+50,x+85],4*i);
 }
 const before=a.slice(),copy=m.slice();
 const {pixels,selected,local,changed}=restore(a,w,h,m,{painted:true,amount:100});
 assert.equal(selected,7*h);assert.equal(local,0);assert.equal(changed,7*(h-12));
 for(let i=0;i<n;i++){
  const x=i%w,y=Math.floor(i/w);
  if(!m[i]||y<6||y>=h-6)assert.deepEqual(pixels.slice(i*4,i*4+4),a.slice(i*4,i*4+4));
  else assert.deepEqual([...pixels.slice(i*4,i*4+4)],[x+25,x+50,x+85,255]);
 }
 assert.deepEqual(a,before);assert.deepEqual(m,copy);
 assert.deepEqual(run(a,m,{painted:true,amount:0}),a);
 assert.deepEqual(run(a,new Uint8Array(n).fill(2),{painted:true,amount:100}),a);
 assert.throws(()=>run(a,m,{painted:'true'}));
});
test('pencil reaches the far bank independently on each side near all four margins',()=>{
 for(const vertical of [true,false])for(const mirror of [false,true])for(const width of [10,7,12,13]){
  const m=blank.slice(),a=gray((x,y)=>{
   const pos=vertical?x:y,edge=mirror?(vertical?w:h)-1-pos:pos;
   if(edge<6||edge>=6+width)return 100;
   m[y*w+x]=2;return 200;
  });
  const {pixels,changed,mended}=restore(a,w,h,m,{painted:true,amount:100});
  const expected=width>12?0:width*((vertical?h:w)-12);
  assert.equal(changed,expected,`${vertical} ${mirror} ${width}`);
  assert.equal(mended,expected);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const j=4*(y*w+x);
   assert.equal(pixels[j],expected&&x>=6&&x<w-6&&y>=6&&y<h-6?100:a[j]);
  }
 }
});
for(const mode of ['normal','dark','line','mixed'])test(`${mode}: tone and warmth preserve legacy pencil donor selection`,()=>{
 const img=new Uint8ClampedArray(16*16*4).fill(255),mask=new Uint8Array(16*16);
 const at=(x,y)=>y*16+x;
 for(let i=0;i<mask.length;i++)img.fill(i<8*16?60:180,4*i,4*i+3);
 for(const [x,y,v] of [[9,7,61],[7,6,120],[7,9,121]])img.set([v,v,v],4*at(x,y));
 for(const y of [7,8])for(const x of [7,8])mask[at(x,y)]=2;
 const {pixels}=restore(img,16,16,mask,{mode,painted:true,tone:41,warm:22,amount:100});
 const j=4*at(7,7);
 assert.deepEqual([...pixels.slice(j,j+3)],[55,51,47]);
});

test('pencil accepts asymmetric diagonal donors but never wraps to another row',()=>{
 for(const dx of [-1,1])for(const dy of [-1,1]){
  const x=dx>0?6:w-7,y=dy>0?6:h-7,i=y*w+x,d=dy*w+dx;
  const m=new Uint8Array(n).fill(2),a=gray(()=>100);
  a.fill(200,4*i,4*i+3);
  m[i-d]=m[i+12*d]=0;
  assert.equal(run(a,m,{painted:true,amount:100})[4*i],100);
  m.fill(2);m[i+dx]=m[i-7*dx]=0;
  assert.equal(run(a,m,{painted:true,amount:100})[4*i],200);
 }
});
test('manual pencil follows a crossing edge and respects an erased hole',()=>{
 const a=gray((x,y)=>x===40&&y!==25?225:y<32?70:180),m=blank.slice();
 for(let y=0;y<h;y++)if(y!==25)m[y*w+40]=2;
 const b=run(a,m,{painted:true,amount:100});
 for(let y=8;y<h-8;y++)assert.equal(b[4*(y*w+40)],y<32?70:180);
 assert.equal(run(a,m,{painted:true,amount:50})[4*(20*w+40)],148);
});
test('reduce faint shoulders in clusters of irregular diagonal scuffs in grain without smoothing unmarked paper',()=>{
 const W=140,H=120;
 for(const mode of ['normal','mixed'])for(const sign of [1,-1]){
  const mask=new Uint8Array(W*H).fill(1),a=new Uint8ClampedArray(W*H*4).fill(255);
  let seed=271;
  const clean=[],marks=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const i=y*W+x;
   seed=(Math.imul(1664525,seed)+1013904223)>>>0;
   clean[i]=90+Math.round((seed/2**32-.5)*18);
   const across=x+sign*Math.round(.72*(y-60));
   const d=Math.min(...[55,62,72,78,87].map(c=>Math.abs(across-c)));
   marks[i]=d<=1&&y>20&&y<100?(d?15:36)+(seed%19):0;
   a.fill(clean[i]+marks[i],4*i,4*i+3);
   if((x+y)%17===0)mask[i]=0;
  }
  const b=restore(a,W,H,mask,{mode}).pixels;
  let missed=0,total=0;
  for(let i=0;i<mask.length;i++){
   if(!mask[i]||!marks[i])assert.equal(b[4*i],a[4*i]);
   else if(marks[i]>=17&&marks[i]<=33){total++;if(b[4*i]-clean[i]>12)missed++;}
  }
  assert.ok(missed<total*.26,`${mode}: ${missed}/${total} high residuals`);
 }
});
