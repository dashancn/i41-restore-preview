// Optional post-pass on a frozen 8-bit estimate. No dependency on the restore engine.
// Mutates RGB in place; returns the exact changed pixel count. `source` (original
// RGBA) is optional but recommended: it can veto structure lost in the estimate.
// Nonzero mask bytes authorize writes only. Alpha != 255 vetoes a neighborhood.
export function reduceBlemishes(pixels,w,h,{source=pixels,amount=82,mask=null}={}) {
  const n=w*h;
  if (!Number.isSafeInteger(w)||!Number.isSafeInteger(h)||w<1||h<1||!Number.isSafeInteger(n)||
      !(pixels instanceof Uint8ClampedArray)||pixels.length!==4*n||!(source instanceof Uint8ClampedArray)||source.length!==4*n||
      (mask!==null&&(!(mask instanceof Uint8Array)||mask.length!==n))||!Number.isFinite(amount)||amount<0||amount>100)
    throw new RangeError('Expected byte RGBA, matching dimensions/mask, amount 0..100');
  if (!amount||w<17||h<17) return 0;
  const y=new Uint8Array(n), vote=new Int8Array(n),bw=Math.ceil(w/4),blocked=new Uint8Array(bw*Math.ceil(h/4));
  const low=new Uint8Array(blocked.length).fill(255),high=new Uint8Array(blocked.length);
  // A coarse conservative veto grid: even a thin stroke between detector rays
  // disqualifies overlapping sample windows. Inspect pristine colors, not only luma.
  for(let row=0;row<h;row++)for(let x=0,i=row*w;x<w;x++,i++){
    const j=4*i;y[i]=(77*pixels[j]+150*pixels[j+1]+29*pixels[j+2]+128)>>8;
    const b=(row>>2)*bw+(x>>2);
    low[b]=Math.min(low[b],y[i]);high[b]=Math.max(high[b],y[i]);
    if(source[j+3]!==255||pixels[j+3]!==255){blocked[b]=1;continue;}
    if(!blocked[b]&&x>=2&&row>=2){for(let c=0;c<3;c++){
      const k=j+c,v=source[k];if(Math.abs(v-source[k-4])>25||Math.abs(v-source[k-4*w])>25||Math.abs(v-source[k-8])>31||Math.abs(v-source[k-8*w])>31){blocked[b]=1;break;}
    }}
  }
  const lum=p=>(77*source[4*p]+150*source[4*p+1]+29*source[4*p+2]+128)>>8;
  for(const r of [7,12]){
    const d=Math.round(r/Math.SQRT2),axes=[r,r*w,d*w+d,d*w-d],rw=r*w;
    for(let row=r+1;row<h-r-1;row+=3)for(let x=r+1;x<w-r-1;x+=3){
      const i=row*w+x;
      // A small cross gives grain much less leverage than a single extreme.
      const est=(2*y[i]+y[i-1]+y[i+1]+y[i-w]+y[i+w])/6;
      const orig=(2*lum(i)+lum(i-1)+lum(i+1)+lum(i-w)+lum(i+w))/6;
      const v=(2*est+orig)/3;
      const lr=(y[i-r]+y[i+r])/2,tb=(y[i-rw]+y[i+rw])/2;
      if(Math.abs(lr-v)<3||Math.abs(tb-v)<3||(lr-v)*(tb-v)<=0)continue;
      const diag1=(y[i-axes[2]]+y[i+axes[2]])/2,diag2=(y[i-axes[3]]+y[i+axes[3]])/2;
      const lo=Math.min(lr,tb,diag1,diag2),hi=Math.max(lr,tb,diag1,diag2);
      const base=(lr+tb+diag1+diag2-lo-hi)/2,delta=base-v,amp=Math.abs(delta),s=Math.sign(delta);
      if(amp<3.8||amp>32||hi-lo>Math.min(12,amp*.8+2)||(lo-v)*(hi-v)<=0)continue;
      let veto=false;
      for(let by=(row-r-1)>>2;by<=((row+r+1)>>2)&&!veto;by++)for(let bx=(x-r-1)>>2;bx<=((x+r+1)>>2);bx++)if(blocked[by*bw+bx]){veto=true;break;}
      // Wider tonal context catches a soft shadow/feature that has no sharp edge.
      let mn=255,mx=0;const reach=r+17;
      for(let by=Math.max(0,row-reach)>>2;!veto&&by<=(Math.min(h-1,row+reach)>>2);by++){
        for(let bx=Math.max(0,x-reach)>>2;bx<=(Math.min(w-1,x+reach)>>2);bx++){
          // Circular context avoids an unnecessarily large diagonal exclusion.
          if((4*bx+1.5-x)**2+(4*by+1.5-row)**2>reach*reach)continue;
          const b=by*bw+bx;mn=Math.min(mn,low[b]);mx=Math.max(mx,high[b]);
          if(mx-base>38||base-mn>38||mx-mn>57){veto=true;break;}
        }
      }
      if(veto)continue;
      // Require corroborating, stronger local contrast in the original; do not
      // reinterpret broad shading or v9 ringing as a new spot.
      let closed=0;
      for(const k of axes)if(s*((lum(i-k)+lum(i+k))/2-orig)>Math.max(7,amp*.85))closed++;
      if(closed!==4||s*(base-est)<2||(source!==pixels&&s*(est-orig)<2))continue;
      // Model the donor surface as a plane, not a flat fill. Require closure
      // around the blob and reject a ridge/step that only contrasts across it.
      const gx=(y[i+r]-y[i-r])/(2*r),gy=(y[i+rw]-y[i-rw])/(2*r);
      if(Math.abs(gx)+Math.abs(gy)>2||Math.abs((gx+gy)*d-(y[i+axes[2]]-y[i-axes[2]])/2)>7||
         Math.abs((gy-gx)*d-(y[i+axes[3]]-y[i-axes[3]])/2)>7)continue;
      const t=Math.max(2,Math.round(r/3));
      let support=0;
      for(const off of [t,-t,t*w,-t*w]){
        const tilt=off===t?gx*t:off===-t?-gx*t:off===t*w?gy*t:-gy*t;
        if(s*(base+tilt-y[i+off])>1.5)support++;
      }
      if(support<3)continue;
      for(let dy=1-r;dy<r;dy++)for(let dx=1-r;dx<r;dx++){
        const rr=(dx*dx+dy*dy)/(r*r);if(rr>=1)continue;
        const p=i+dy*w+dx,raw=s*(base+gx*dx+gy*dy-y[p]);
        if(raw<2||raw>amp+7||s*(base+gx*dx+gy*dy-lum(p))<raw-1)continue;
        const corr=Math.round(Math.min(amp,raw-1)*(1-rr)**2);
        if(corr>Math.abs(vote[p]))vote[p]=s*corr;
      }
    }
  }
  // Dense proposals indicate texture, not isolated blemishes. Gate on the
  // unmasked vote field so erasing part of a selection cannot enable a repair.
  const nx=Math.ceil(w/16),ny=Math.ceil(h/16),counts=new Uint16Array(nx*ny),dense=new Uint8Array(counts.length);
  for(let row=0;row<h;row++)for(let x=0,i=row*w;x<w;x++,i++)if(vote[i])counts[(row>>4)*nx+(x>>4)]++;
  for(let by=0;by<ny;by++)for(let bx=0;bx<nx;bx++){
    let area=0,total=0;
    for(let yy=Math.max(0,by-2);yy<=Math.min(ny-1,by+2);yy++)for(let xx=Math.max(0,bx-2);xx<=Math.min(nx-1,bx+2);xx++){
      total+=counts[yy*nx+xx];area+=Math.min(16,w-xx*16)*Math.min(16,h-yy*16);
    }
    dense[by*nx+bx]=total>area*.28;
  }
  let changed=0;
  for(let row=10;row<h-10;row++)for(let x=10,i=row*w+x;x<w-10;x++,i++)if(vote[i]&&!dense[(row>>4)*nx+(x>>4)]&&(!mask||mask[i])){
    const j=4*i,d=Math.sign(vote[i])*Math.round(Math.abs(vote[i])*amount/100),r=pixels[j],g=pixels[j+1],b=pixels[j+2];
    pixels[j]=r+d;pixels[j+1]=g+d;pixels[j+2]=b+d;
    if(pixels[j]!==r||pixels[j+1]!==g||pixels[j+2]!==b)changed++;
  }
  return changed;
}
