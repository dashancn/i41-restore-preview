// SPDX-License-Identifier: Apache-2.0
// Independent post-cleanup adjustment. The guide may veto, never supply RGB.
export function recoverClarity(clean, width, height, {strength=70, guide=null}={}) {
  const n=width*height;
  const valid=a=>(a instanceof Uint8Array || a instanceof Uint8ClampedArray) && a.length===4*n;
  if (!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||n>10000000||
      !valid(clean)||(guide!==null&&!valid(guide))||!Number.isFinite(strength)||strength<0||strength>100)
    throw new RangeError('Expected packed RGBA8, matched dimensions (<=10 MP), and strength 0..100');
  const out=new Uint8ClampedArray(clean);
  if (!strength||width<15||height<15) return out;
  const Y=new Uint8Array(n), stride=width+1;
  // Summed veto mask: avoid both sides of a transparency boundary or repair.
  const veto=new Uint32Array(stride*(height+1));
  const edits=guide?new Uint32Array(veto.length):null;
  for(let y=0,i=0;y<height;y++) {
    let row=0, changed=0;
    for(let x=0;x<width;x++,i++) {
      const j=i*4,k=(y+1)*stride+x+1;
      Y[i]=(77*clean[j]+150*clean[j+1]+29*clean[j+2]+128)>>8;
      if(clean[j+3]!==255 || (guide && guide[j+3]!==255)) row++;
      if(guide){if(Math.max(Math.abs(clean[j]-guide[j]),Math.abs(clean[j+1]-guide[j+1]),Math.abs(clean[j+2]-guide[j+2]))>=4)changed++;edits[k]=edits[k-stride]+changed;}
      veto[k]=veto[k-stride]+row;
    }
  }
  // Veto the immediate neighbourhood of a two-sided peak or trough, also
  // across a perpendicular contour: a crease crossing a real edge can pass
  // the ordinary step test along the other axis. No masking by subject.
  const ridge=new Uint32Array(veto.length);
  for(let y=1;y<height-1;y++){let row=0;for(let x=1;x<width-1;x++){
    const i=y*width+x,k=(y+1)*stride+x+1;
    if(x>=6&&x<width-6&&y>=6&&y<height-6){
      for(const d of [1,width]){const c=Y[i],l=c-Y[i-5*d],r=c-Y[i+5*d];
        if(l*r>0 && Math.min(Math.abs(l),Math.abs(r))>=9 &&
          (c-Y[i-2*d])*l>0 && (c-Y[i+2*d])*r>0){row++;break}}
    }
    ridge[k]=ridge[k-stride]+row;
  }}
  for(let y=9;y<height-9;y++)for(let x=9;x<width-9;x++) {
    const i=y*width+x,k=(y-9)*stride+x-9;
    if(veto[k+19*stride+19]-veto[k+19*stride]-veto[k+19]+veto[k])continue;
    const rk=(y-4)*stride+x-4;
    if(ridge[rk+9*stride+9]-ridge[rk+9*stride]-ridge[rk+9]+ridge[rk])continue;
    const q=(y-1)*stride+x-1;
    if(edits && edits[q+3*stride+3]-edits[q+3*stride]-edits[q+3]+edits[q])continue;
    // Use the dominant cardinal component of the local gradient. Check that
    // this is a sustained transition on three parallel traversals, not a ridge.
    const gx=Y[i+2]-Y[i-2],gy=Y[i+2*width]-Y[i-2*width];
    const horizontal=Math.abs(gx)>=Math.abs(gy), d=horizontal?1:width,t=horizontal?width:1;
    const g=horizontal?gx:gy,sgn=Math.sign(g);
    if(Math.abs(g)<8)continue;
    let left=0,right=0,ok=true;
    for(let off=-2;off<=2;off+=2){
      const p=i+off*t, a=Y[p-4*d],b=Y[p+4*d], span=(b-a)*sgn;
      if(span<14 || (Y[p+2*d]-Y[p-2*d])*sgn<Math.max(5,.23*span) ||
         (Y[p+7*d]-Y[p-7*d])*sgn<.83*span ||
         (a-Y[p-7*d])*sgn < -Math.max(3,.12*span) ||
         (Y[p+7*d]-b)*sgn < -Math.max(3,.12*span)){ok=false;break}
      left+=a; right+=b;
    }
    if(!ok)continue;
    // A broad scratch shoulder can look exactly like one side of an edge.
    // Check for a return toward the starting plateau at a wider scale.
    // Abstain near the frame where those samples would be unavailable.
    if((horizontal?(x<14||x>=width-14):(y<14||y>=height-14)))continue;
    if(clean[4*(i+14*d)+3]!==255 || clean[4*(i-14*d)+3]!==255)continue;
    // Intersecting strokes are ambiguous. A sustained flank should have
    // similar centre luminance along its tangent (allow a linear drift).
    if(Math.abs(Y[i+6*t]+Y[i-6*t]-2*Y[i]) > Math.max(8,.65*Math.abs(right-left)/3))continue;
    const farSpan=sgn*(Y[i+14*d]-Y[i-14*d]);
    if(farSpan<.75*Math.abs(right-left)/3)continue;
    left/=3; right/=3;
    const span=right-left, u=(Y[i]-left)/span;
    if(u<=0 || u>=1)continue;
    // Push a shoulder toward its observed plateau; keep midpoint and both
    // endpoints fixed. Limit the additive RGB shift, including gamut headroom.
    const compact=Math.abs(g/span);
    // Widely spread slopes (e.g. sinusoidal cloth) need a much smaller
    // curvature correction than compact transitions.
    const gain=Math.max(.15,Math.min(1,4*(compact-.5)));
    const shoulder=span*u*(1-u)*(2*u-1)*1.8;
    const lo=Math.max(-10,Math.min(left,right)-Y[i]);
    const hi=Math.min(10,Math.max(left,right)-Y[i]);
    const delta=strength*.01*gain*Math.max(lo,Math.min(hi,shoulder));
    const j=4*i, shift=Math.max(-Math.min(clean[j],clean[j+1],clean[j+2]),
      Math.min(255-Math.max(clean[j],clean[j+1],clean[j+2]),Math.round(delta)));
    for(let c=0;c<3;c++)out[j+c]+=shift;
  }
  return out;
}
