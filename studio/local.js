// Bounded, single-pass luminance estimator. Only writes to permitted pixels.
// Opposed flanks must bracket a ridge, not a step. Orientation is not semantics!
export function clean(a,w,h,allow,mode='normal') {
  if(!Number.isInteger(w)||!Number.isInteger(h)||Math.min(w,h)<15||Math.max(w,h)>5000||w*h>12000000||
     ![a,allow].every(b=>b instanceof Uint8Array && b.length===w*h)||!['normal','strong'].includes(mode))throw new RangeError('bad input');
  const out=new Uint8Array(a), strong=mode==='strong';
  const threshold=strong?14:21, tol=strong?26:17;
  const dirs=[1,w,w+1,w-1];
  for(let y=6;y<h-6;y++)for(let i=y*w+6;i<(y+1)*w-6;i++){
    if(!allow[i])continue;
    const p=a[i]; let value=p;
    for(let r=1;r<=(strong?5:4);r++){
      let pos=0,neg=0,up=0,down=0,lo=255,hi=0;
      for(let j=0;j<4;j++){
        const d=dirs[j],u=a[i-r*d],v=a[i+r*d];
        if(Math.abs(u-v)>tol || Math.min(Math.abs(p-u),Math.abs(p-v))<threshold)continue;
        if((p-u)*(p-v)<=0)continue;
        const s=a[i-(r+1)*d],t=a[i+(r+1)*d];
        if(Math.abs(u-s)>tol||Math.abs(v-t)>tol)continue;
        const m=(u+v+s+t)*.25;
        if(p>u){pos++;up+=m;}else{neg++;down+=m;}
        lo=Math.min(lo,m);hi=Math.max(hi,m);
      }
      if(hi-lo>tol || (pos&&neg) || Math.max(pos,neg)<(strong?2:3))continue;
      const q=pos?up/pos:down/neg;
      const dist=Math.abs(p-q);
      const strength=strong?.97:Math.min(.96,.58+(dist-threshold)*.017);
      value=Math.round(p+(q-p)*strength);break;
    }
    out[i]=value;
  }
  return out;
}
