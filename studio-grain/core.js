import {clean} from './local.js';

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

export function restore(src,w,h,mask,{tone=0,noise=0,detail=0,warm=0,amount=82,mode='normal'}={}){
  limits(w,h);
  const n=w*h;
  if(!(src instanceof Uint8ClampedArray)||src.length!==4*n||!(mask instanceof Uint8Array)||mask.length!==n||
     !['normal','dark','line','mixed'].includes(mode)||![tone,noise,detail,amount,Math.abs(warm)].every(v=>Number.isInteger(v)&&v>=0&&v<=100)||!Number.isInteger(warm))
    throw new RangeError('参数不正确，请重置后再试。');
  const y=new Uint8Array(n);let selected=0;
  for(let i=0,j=0;i<n;i++,j+=4){
    if(src[j+3]!==255)throw new Error('暂不支持透明图片，请使用不透明的照片。');
    if(mask[i])selected++;
    y[i]=(19595*src[j]+38470*src[j+1]+7471*src[j+2]+32768)>>>16;
  }
  // Pixel count is bounded at decode. Selection coverage allocates no additional buffers.
  const repaired=selected&&amount?clean(y,w,h,mask,mode,amount):y;
  const delta=tone?curve(repaired):null, pixels=src.slice();
  let changed=0,local=0;
  for(let i=0,j=0;i<n;i++,j+=4){
    const v=repaired[i];let d=v-y[i];
    if(d)local++;
    if(delta)d+=delta[v]*tone/100;
    if((noise||detail)&&i>=w&&i<n-w&&i%w>0&&i%w<w-1){
      // Range-weighted cross filter; sharpen only within a limited intensity band.
      let sum=0,weight=1,mean=0;
      for(let k=0;k<4;k++){
        const diff=repaired[i+(k===0?-w:k===1?w:k===2?-1:1)]-v;
        const factor=Math.max(0,1-Math.abs(diff)/26);
        sum+=diff*factor;weight+=factor;mean+=diff*.25;
      }
      d+=sum/weight*noise*.0075-Math.max(-9,Math.min(9,mean*.38))*detail*.01;
    }
    pixels[j]=src[j]+d+warm*.16;pixels[j+1]=src[j+1]+d;pixels[j+2]=src[j+2]+d-warm*.16;
    if(pixels[j]!==src[j]||pixels[j+1]!==src[j+1]||pixels[j+2]!==src[j+2])changed++;
  }
  return {pixels,selected,local,changed,skippedTone:!!tone&&!delta};
}
