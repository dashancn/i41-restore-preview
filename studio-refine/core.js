import {clean,clearMarks,patina} from './local.js';

export function limits(w,h,cap=10000000){
  if(![w,h,cap].every(Number.isSafeInteger)||Math.min(w,h)<16||Math.max(w,h)>5000||w*h>Math.min(cap,10000000))
    throw new RangeError('尺寸超限：请先缩小副本，短边至少 16、长边最多 5000 像素。');
}

// Preflight only: still require native decode and cross-check its oriented dimensions.
export function header(bytes){
  const b=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
  const fail=()=>{throw new Error('请使用完整的静态 JPEG 或 PNG 文件。');};
  if(bytes.length<24)fail();
  if(b.getUint32(0)===0x89504e47&&b.getUint32(4)===0x0d0a1a0a&&b.getUint32(8)===13&&b.getUint32(12)===0x49484452){
    for(let i=33,count=0;i+12<=bytes.length&&count++<4096;){
      const size=b.getUint32(i),type=b.getUint32(i+4);
      if(i+12+size>bytes.length||type===0x6163544c||type===0x49484452)fail();
      if(type===0x49444154)return [b.getUint32(16),b.getUint32(20)];
      i+=12+size;
    }
  }else if(b.getUint16(0)===0xffd8){
    for(let i=2,count=0;i+4<=bytes.length&&count++<4096;){
      if(bytes[i++]!==255)fail();
      while(bytes[i]===255)i++;
      const marker=bytes[i++];
      if(i+2>bytes.length||marker===218||marker===217)fail();
      const size=b.getUint16(i);
      if(size<2||i+size>bytes.length)fail();
      if([192,193,194].includes(marker)&&size>=8)return [b.getUint16(i+5),b.getUint16(i+3)];
      i+=size;
    }
  }
  fail();
}

function curve(y){
  const bins=new Uint32Array(256);
  for(const v of y)bins[v]++;
  function quantile(q){let count=0;for(let i=0;i<256;i++)if((count+=bins[i])>=y.length*q)return i;}
  const lo=quantile(.005),hi=quantile(.995);
  if(hi-lo>=202||hi-lo<32)return null;
  const a=lo-Math.min(22,lo*.44),b=hi+Math.min(27,(255-hi)*.53);
  return Float32Array.from({length:256},(_,t)=>Math.round(t<lo?a*t/lo:t>hi?b+(t-hi)*(255-b)/(255-hi):a+(t-lo)*(b-a)/(hi-lo))-t);
}

// Bit 1 is explicitly painted damage, independent of automatic eligibility
// (bit 0). Never use a painted pixel as a donor, even after it was filled.
// Traverse four chords. Favor short spans with similar colors on both ends.
function mend(pixels,src,area,w,h,amount){
  const dirs=[1,w,w+1,w-1];
  let mended=0,change=0;
  for(let y=6;y<h-6;y++)for(let x=6;x<w-6;x++){
    const i=y*w+x;
    if(!(area[i]&2))continue;
    let best=Infinity,left,right,mix;
    for(const d of dirs){
      let l=1,r=1;
      // Allow a point near the side of a stroke to reach the far bank.
      // The forward step w-1 goes down and left, w+1 down and right.
      const leftLimit=Math.min(12,d===w?Infinity:d===w-1?w-1-x:x,d===1?Infinity:y);
      const rightLimit=Math.min(12,d===w?Infinity:d===w-1?x:w-1-x,d===1?Infinity:h-1-y);
      while(l<=leftLimit&&(area[i-l*d]&2))l++;
      while(r<=rightLimit&&(area[i+r*d]&2))r++;
      if(l>leftLimit||r>rightLimit||l+r>13)continue;
      const a=4*(i-l*d),b=4*(i+r*d);
      let score=(l+r)*(d===1||d===w?1:Math.SQRT2);
      for(let k=0;k<3;k++)score+=Math.abs(pixels[a+k]-pixels[b+k])/12;
      if(score<best){best=score;left=a;right=b;mix=l/(l+r);}
    }
    if(best===Infinity)continue;
    const j=i*4;
    let before=false,after=false,touched=false;
    for(let k=0;k<3;k++){
      const old=pixels[j+k],target=pixels[left+k]*(1-mix)+pixels[right+k]*mix;
      pixels[j+k]=Math.round(old+(target-old)*amount/100);
      if(old!==src[j+k])before=true;
      if(pixels[j+k]!==src[j+k])after=true;
      if(pixels[j+k]!==old)touched=true;
    }
    if(touched)mended++;
    change+=Number(after)-Number(before);
  }
  return {change,mended};
}

// Damped Landweber inversion of a small, symmetric defocus kernel.
// Each pass uses the same binomial PSF for prediction and backprojection.
// Work on overlapping strips: two radius-3 filters per iteration.
function refocus(y,w,h,strength){
  const steps=6, rows=160, halo=6*steps, length=w*Math.min(h,rows+2*halo);
  const guess=new Float32Array(length),tmp=new Float32Array(length),residual=new Float32Array(length);
  const out=new Int8Array(y.length),rays=[1,-1,w,-w];
  function blur(a,b,height){
    for(let r=0;r<height;r++){
      const start=r*w,end=start+w-1;
      for(let i=start;i<=end;i++)tmp[i]=(20*a[i]+15*(a[Math.max(start,i-1)]+a[Math.min(end,i+1)])+
        6*(a[Math.max(start,i-2)]+a[Math.min(end,i+2)])+a[Math.max(start,i-3)]+a[Math.min(end,i+3)])/64;
    }
    for(let r=0;r<height;r++){
      const low=Math.min(r,1)*w,high=Math.min(height-1-r,1)*w;
      const l2=Math.min(r,2)*w,h2=Math.min(height-1-r,2)*w;
      const l3=Math.min(r,3)*w,h3=Math.min(height-1-r,3)*w;
      for(let i=r*w;i<(r+1)*w;i++)b[i]=(20*tmp[i]+15*(tmp[i-low]+tmp[i+high])+
        6*(tmp[i-l2]+tmp[i+h2])+tmp[i-l3]+tmp[i+h3])/64;
    }
  }
  for(let row=0;row<h;row+=rows){
    const first=Math.max(0,row-halo),last=Math.min(h,row+rows+halo),n=(last-first)*w,base=first*w;
    guess.set(y.subarray(base,base+n));
    for(let k=0;k<steps;k++){
      blur(guess,residual,last-first);
      for(let i=0;i<n;i++)residual[i]=y[base+i]-residual[i];
      blur(residual,residual,last-first);
      for(let i=0;i<n;i++)guess[i]+=1.45*residual[i];
    }
    // Only boost supported gradients. A single jump (hard edge, dust)
    // or high-frequency noise is not evidence of optical blur.
    for(let i=row*w;i<Math.min(h,row+rows)*w;i++){
      const v=y[i],x=i%w,r=Math.floor(i/w);
      let slope=0;
      for(const step of rays){
        if((step===1&&x+3>=w)||(step===-1&&x<3)||(step===w&&r+3>=h)||(step===-w&&r<3))continue;
        const a=y[i+step]-v,b=y[i+3*step]-y[i+step];
        if(a*b>0){
          const mid=y[i+2*step]-v;
          if(mid*a>0&&Math.abs(mid)>Math.abs(a))slope=Math.max(slope,Math.min(Math.abs(mid)*.65,Math.abs(b)));
        }
      }
      if(!slope)continue;
      const d=guess[i-base]-v,limit=Math.min(36,slope*3);
      const rough=x&&x+1<w&&r&&r+1<h?Math.abs(4*v-y[i+1]-y[i-1]-y[i-w]-y[i+w]):0;
      const gain=Math.min(1,slope/5,3*slope/(1+rough));
      out[i]=Math.round(Math.max(-limit,Math.min(limit,d))*gain*strength/100);
    }
  }
  return out;
}

function luma(rgb,j){return (19595*rgb[j]+38470*rgb[j+1]+7471*rgb[j+2]+32768)>>>16;}

export function restore(src,w,h,mask,{tone=0,noise=0,detail=0,warm=0,focus=0,amount=82,mode='normal',painted=false,clarity=0}={},stages={}){
  limits(w,h);
  const n=w*h,deep=mode==='deep'&&typeof stages.reduceBlemishes==='function';
  if(!(src instanceof Uint8ClampedArray)||src.length!==4*n||!(mask instanceof Uint8Array)||mask.length!==n||
     typeof painted!=='boolean'||(!deep&&!['normal','dark','line','mixed','clean','patina','retouch'].includes(mode))||(clarity!==0&&typeof stages.recoverClarity!=='function')||![tone,noise,detail,focus,amount,clarity,Math.abs(warm)].every(v=>Number.isInteger(v)&&v>=0&&v<=100)||!Number.isInteger(warm))
    throw new RangeError('参数不正确，请重置后再试。');
  const auto=painted?new Uint8Array(n):mask;
  const y=new Uint8Array(n);let selected=0,automatic=0;
  for(let i=0,j=0;i<n;i++,j+=4){
    if(src[j+3]!==255)throw new Error('暂不支持透明图片，请使用不透明的照片。');
    if(painted){
      if(mask[i]>3)throw new RangeError('补痕选区无效。');
      auto[i]=mask[i]&1;
    }
    if(auto[i])automatic++;
    if(mask[i])selected++;
    y[i]=luma(src,j);
  }
  // Pixel count is bounded at decode. Selection coverage allocates no additional buffers.
  let pixels=src.slice();
  const portrait=deep||mode==='patina'||mode==='retouch';
  const localY=!automatic||!amount?y:portrait?
    patina(y,w,h,auto,amount,src,pixels,deep||mode==='retouch',deep?stages.reduceBlemishes:null):mode==='clean'?
    clearMarks(y,w,h,auto,amount,src,pixels):clean(y,w,h,auto,mode,amount);
  let local=0,clarified=0;
  const rgbLocal=mode==='clean'||portrait;
  const lumaRepair=!rgbLocal&&localY!==y;
  // Reuse y for the global filters. localY retains the unclipped repair;
  // the original luma remains available from src for the final write.
  const repaired=clarity?y:localY;
  let beforeLumaClarity=null;
  if(clarity){
    // Freeze the actual 8-bit local composite, not a previous preview. The
    // original is a veto-only guide. The pencil must not influence this pass.
    for(let i=0,j=0;i<n;i++,j+=4){
      if(lumaRepair){const d=localY[i]-y[i];for(let c=0;c<3;c++)pixels[j+c]+=d;}
      if(pixels[j]!==src[j]||pixels[j+1]!==src[j+1]||pixels[j+2]!==src[j+2])local++;
    }
    const before=pixels;
    if(lumaRepair)beforeLumaClarity=before;
    pixels=stages.recoverClarity(before,w,h,{strength:clarity,guide:src});
    for(let i=0,j=0;i<n;i++,j+=4){
      if(pixels[j]===before[j]&&pixels[j+1]===before[j+1]&&pixels[j+2]===before[j+2])repaired[i]=localY[i];
      else {clarified++;repaired[i]=luma(pixels,j);}
    }
  }
  const lift=focus?refocus(repaired,w,h,focus):null;
  const delta=tone?curve(repaired):null;
  let changed=0;
  for(let i=0,j=0;i<n;i++,j+=4){
    const v=repaired[i];
    const localD=lumaRepair?localY[i]-(clarity?luma(src,j):y[i]):0;
    if(!clarity&&(localD||pixels[j]!==src[j]||pixels[j+1]!==src[j+1]||pixels[j+2]!==src[j+2]))local++;
    const focusD=lift?lift[i]:0,toneD=delta?delta[v]*tone/100:0;
    let textureD=0;
    if((noise||detail)&&i>=w&&i<n-w&&i%w>0&&i%w<w-1){
      // Range-weighted cross filter; sharpen only within a limited intensity band.
      let sum=0,weight=1,mean=0;
      for(let k=0;k<4;k++){
        const diff=repaired[i+(k===0?-w:k===1?w:k===2?-1:1)]-v;
        const factor=Math.max(0,1-Math.abs(diff)/26);
        sum+=diff*factor;weight+=factor;mean+=diff*.25;
      }
      textureD=sum/weight*noise*.0075-Math.max(-9,Math.min(9,mean*.38))*detail*.01;
    }
    // Preserve the legacy addition order (including warmth last) on each
    // untouched channel. A changed byte already includes the local repair.
    const d=localD+focusD+toneD+textureD;
    let r,g,b;
    if(beforeLumaClarity&&localD){
      const globalD=focusD+toneD+textureD;
      r=pixels[j]===beforeLumaClarity[j]?src[j]+d:pixels[j]+globalD;
      g=pixels[j+1]===beforeLumaClarity[j+1]?src[j+1]+d:pixels[j+1]+globalD;
      b=pixels[j+2]===beforeLumaClarity[j+2]?src[j+2]+d:pixels[j+2]+globalD;
    }else {r=pixels[j]+d;g=pixels[j+1]+d;b=pixels[j+2]+d;}
    pixels[j]=r+warm*.16;pixels[j+1]=g;pixels[j+2]=b-warm*.16;
    if(pixels[j]!==src[j]||pixels[j+1]!==src[j+1]||pixels[j+2]!==src[j+2])changed++;
  }
  // Finish after global adjustments so the pencil cannot change the tone
  // curve or leak into unpainted pixels via sharpening or noise reduction.
  const {change,mended}=painted&&amount?mend(pixels,src,mask,w,h,amount):{change:0,mended:0};
  return {pixels,selected,automatic,local,clarified,changed:changed+change,mended,skippedTone:!!tone&&!delta};
}
