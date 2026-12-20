// Confirm a soft bright ridge before extending correction along a crease.
// The estimate must still stand above both quiet flanks. The source must
// have had shoulders, not just a thin ink stroke or a single intensity step.
function creaseVotes(y,source,w,h,vote){
  const peaks=new Uint8Array(y.length);
  for(const vertical of [false,true]){
    const d=vertical?1:w,step=vertical?w:1,length=vertical?h:w,cross=vertical?w:h;
    peaks.fill(0);
    for(let t=0;t<length;t++)for(let u=8;u<cross-8;u++){
      const i=t*step+u*d,v=y[i],l=y[i-6*d],r=y[i+6*d];
      if(v<y[i-d]||v<=y[i+d]||v-Math.max(l,r)<3||v-Math.min(l,r)>28||Math.abs(l-r)>9)continue;
      if(Math.abs(l-y[i-8*d])+Math.abs(r-y[i+8*d])>8)continue;
      const flank=Math.max(source[i-6*d],source[i+6*d]);
      if(source[i]-flank<7||Math.min(source[i-d],source[i+d])-flank<3)continue;
      // A hard-edged bar can have two bright neighbors and quiet flanks.
      // Demand intermediate tones down both shoulders in the source.
      const mid=side=>{
        for(let k=1;k<=4;k++){
          const s=source[i+side*k*d];if(s>flank+1&&s<source[i]-1)return true;
        }
        return false;
      };
      if(mid(-1)&&mid(1))peaks[i]=1;
    }
    for(let t=8;t<length-8;t++)for(let u=8;u<cross-8;u++){
      const i=t*step+u*d;if(!peaks[i])continue;
      let supported=false;
      for(let slope=-2;slope<=2&&!supported;slope++){
        let hits=0;
        for(const k of [-8,-4,4,8]){
          const p=i+k*step+slope*k/4*d;
          if(peaks[p-d]||peaks[p]||peaks[p+d])hits++;
        }
        supported=hits===4;
      }
      if(!supported)continue;
      const l=y[i-6*d],r=y[i+6*d],ridgeContrast=y[i]-(l+r)/2;
      for(let k=-2;k<=2;k++){
        const p=i+k*d;if(y[p]-Math.max(l,r)<2)continue;
        const target=l+(r-l)*(k+6)/12,contrast=y[p]-target;
        // A shoulder higher above its local baseline than the ridge is not part of it.
        if(contrast>ridgeContrast)continue;
        vote[p]=Math.min(vote[p],Math.round(-contrast));
      }
    }
  }
}

// Read immutable v8 luminance. A one-sided step cannot supply three
// same-sign pairs of opposing donors. Avoid high-contrast surroundings.
export function retouchResidual(y,source,w,h,amount,pixels){
  const vote=new Int8Array(y.length),r=6,axes=[r,4*w+4,r*w,4*w-4];
  for(let row=r;row<h-r;row++)for(let x=r;x<w-r;x++){
    const i=row*w+x,v=y[i];let pos=0,neg=0,sum=0,lo=255,hi=0;
    for(const d of axes){
      const a=y[i-d],b=y[i+d];lo=Math.min(lo,a,b);hi=Math.max(hi,a,b);
      if(Math.abs(a-b)>16)continue;
      if(Math.min(a,b)>=v+2)pos++;
      else if(Math.max(a,b)<=v-2)neg++;
      else continue;
      sum+=(a+b)/2-v;
    }
    if(hi-lo>32||Math.max(pos,neg)<3||pos*neg)continue;
    const delta=Math.round(sum/(pos+neg));
    if(Math.abs(delta)<=36)vote[i]=delta;
  }
  // Drain the entire signed component even when rejected. No detached tails.
  const correction=new Int8Array(y.length);
  const seen=new Uint8Array(y.length),queue=new Int32Array(y.length);
  for(let i=0;i<y.length;i++){
    if(!vote[i]||seen[i])continue;
    const sign=Math.sign(vote[i]);let end=1,minX=w,minY=h,maxX=0,maxY=0,peak=0;
    seen[i]=1;queue[0]=i;
    for(let k=0;k<end;k++){
      const p=queue[k],x=p%w,row=(p-x)/w;
      minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,row);maxY=Math.max(maxY,row);
      peak=Math.max(peak,vote[p]*sign);
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        const q=p+w*dy+dx;
        if(!seen[q]&&vote[q]*sign>0){seen[q]=1;queue[end++]=q;}
      }
    }
    if(peak<6||end>120||maxX-minX>15||maxY-minY>15||minX===r||minY===r||maxX===w-r-1||maxY===h-r-1)continue;
    for(let k=0;k<end;k++){
      const p=queue[k];correction[p]=vote[p];
    }
  }
  creaseVotes(y,source,w,h,correction);
  // A compact highlight can look exactly like dust at the inner radius.
  // Veto writes near a wider structural edge in the unmodified estimate.
  const ring=[10,7*w+7,10*w,7*w-7],annulus=[];
  for(let dy=-8;dy<=8;dy+=2)for(let dx=-8;dx<=8;dx+=2){
    if(Math.max(Math.abs(dx),Math.abs(dy))>=6)annulus.push(dy*w+dx);
  }
  for(let p=0;p<y.length;p++)if(correction[p]){
    const x=p%w,row=(p-x)/w;
    if(x<10||x+10>=w||row<10||row+10>=h){correction[p]=0;continue;}
    let low=255,high=0;
    for(const d of ring){low=Math.min(low,y[p-d],y[p+d]);high=Math.max(high,y[p-d],y[p+d]);}
    if(high-low>25){correction[p]=0;continue;}
    // A thin contrasting stroke may fit between spokes. Distinguish a
    // sharp local edge from a gradual drift across a textured surface.
    for(const offset of annulus){
      const i=p+offset;
      if(Math.abs(y[i-1]-y[i+1])>24||Math.abs(y[i-w]-y[i+w])>24){correction[p]=0;break;}
    }
  }
  const neighbors=[-w-1,-w,-w+1,-1,1,w-1,w,w+1];
  for(let p=0;p<y.length;p++)if(correction[p]){
    const v=correction[p];
    if(!neighbors.some(d=>correction[p+d]*v>0))continue;
    const j=4*p,d=v*amount/100;
    for(let c=0;c<3;c++)pixels[j+c]+=d;
    y[p]=(19595*pixels[j]+38470*pixels[j+1]+7471*pixels[j+2]+32768)>>>16;
  }
}
