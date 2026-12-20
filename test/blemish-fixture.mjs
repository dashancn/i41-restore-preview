// Independent clean truth. The damage function has finite support.
export function fixture(phase=0){
  const w=224,h=132, clean=new Uint8ClampedArray(w*h*4), dirty=clean.slice();
  const spots=[[35+phase,38,10,-25],[80,78+phase,12,22],[176,50,7,-20],[135,30,6,18]];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const j=4*(y*w+x), grain=Math.round(1.3*Math.sin(1.7*x+.9*y));
    // A gently lit surface with a dark curved eyelid, a mole and a nostril-like oval.
    const lid=(x>104&&x<160&&Math.abs(y-91-0.012*(x-132)**2)<2)?-53:0;
    const mole=(x-57)**2+(y-105)**2<=16?-40:0;
    const oval=Math.round(-66*Math.exp(-(((x-184)/8)**2+((y-100)/3)**2)));
    let delta=0;for(const [u,v,r,a] of spots)delta+=Math.round(a*Math.max(0,1-((x-u)**2+(y-v)**2)/r**2)**2);
    for(let c=0;c<3;c++){
      clean[j+c]=[180,139,117][c]+.08*x+.045*y+grain+lid+mole+oval;
      dirty[j+c]=clean[j+c]+delta;
    }
    dirty[j+3]=clean[j+3]=255;
  }
  return {w,h,clean,dirty,spots};
}
