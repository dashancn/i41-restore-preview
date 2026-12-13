// Require agreeing flanks and a quiet neighborhood. This is not semantic
// recognition: even a genuine isolated fine line can resemble damage.
export function clean(a,w,h,allow,mode='normal',amount=82) {
  if(!Number.isInteger(amount)||amount<0||amount>100||!Number.isInteger(w)||!Number.isInteger(h)||Math.min(w,h)<16||Math.max(w,h)>5000||w*h>10000000||
     ![a,allow].every(b=>b instanceof Uint8Array && b.length===w*h)||!['normal','dark','line','mixed'].includes(mode))throw new RangeError('bad input');
  if(mode==='line')return tracks(a,w,h,allow,amount,a.slice(),false);
  const out=a.slice(), sign=mode==='dark'?-1:1;
  const dirs=[1,w,w+1,w-1];
  const windowOffsets=[];
  for(let t=-6;t<=6;t++)for(let x=-6;x<=6;x++)windowOffsets.push(t*w+x);
  for(let y=6;y<h-6;y++)for(let i=y*w+6;i<(y+1)*w-6;i++){
    if(!allow[i])continue;
    const p=a[i];
    for(let r=1;r<=5;r++){
      let votes=0,sum=0,lo=255,hi=0;
      for(let j=0;j<4;j++){
        const d=dirs[j],u=a[i-r*d],v=a[i+r*d];
        if((p-u)*sign<21||(p-v)*sign<21||Math.abs(u-v)>20)continue;
        const s=a[i-(r+1)*d],t=a[i+(r+1)*d];
        if(Math.abs(u-s)>20||Math.abs(v-t)>20)continue;
        const m=(u+v+s+t)*.25;
        votes++;sum+=m;lo=Math.min(lo,m);hi=Math.max(hi,m);
      }
      if(votes<2||hi-lo>16)continue;
      const base=sum/votes;
      // Look for low-contrast paper at a second scale. Reject highlights
      // amid shadows and structured regions with many competing edges.
      const x=i%w;
      const step=x>=18&&x<w-18&&y>=18&&y<h-18?3:1;
      let outside=0,opposite=0,similar=0;
      // Estimate the local paper tone without averaging bright marks into it.
      let total=0,count=0;
      for(let j=0;j<windowOffsets.length;j++){
        const value=a[i+step*windowOffsets[j]];
        if(Math.abs(value-base)<=18){total+=value;count++;}
      }
      if(count<95)break;
      const paper=total/count;
      for(let j=0;j<windowOffsets.length;j++){
        const d=(a[i+step*windowOffsets[j]]-paper)*sign;
        if(d < -17)opposite++;
        if(Math.abs(d)>18)outside++;
        if(Math.abs(d)<=13)similar++;
        if(outside>52||opposite>3)break;
      }
      if(outside>52||opposite>3||similar<100)break;
      // A sparse grid alone can alias a repeating pattern into a flat area.
      let busy=0;
      for(let j=0;j<windowOffsets.length;j++){
        if(Math.abs(a[i+windowOffsets[j]]-paper)>25&&++busy>35)break;
      }
      if(busy<=35&&!ruled(a,i,w,h,sign,paper))out[i]=Math.round(p+(base-p)*amount/100);
      break;
    }
  }
  if(sign>0)bands(a,w,h,allow,amount,out);
  return mode==='mixed'?tracks(a,w,h,allow,amount,out,true):out;
}

// Test nearby repeats in the two image axes, which also catches diagonal
// rulings. Require evidence of both the gap and a second peak.
function ruled(a,i,w,h,sign,base){
  const x=i%w,y=Math.floor(i/w);
  for(let axis=0;axis<2;axis++){
    const d=axis?w:1,t=axis?1:w,pos=axis?y:x,len=axis?h:w;
    for(let side=-1;side<=1;side+=2){
      const step=side*d;
      if((a[i+step*3]-base)*sign>17)continue;
      for(let k=5;k<=12;k++){
        if(pos+side*k<0||pos+side*k>=len)break;
        if((a[i+step*k]-base)*sign<22)continue;
        let hits=0;
        for(let j=-4;j<=4;j++){
          for(let v=-4;v<=4;v++){
            const offset=pos+side*k+v;
            if(offset<0||offset>=len)continue;
            const p=i+j*t+v*d;
            if((a[p+3*step]-base)*sign<18&&(a[p]-base)*sign>=21&&(a[p+step*k]-base)*sign>=21&&Math.abs(a[p]-a[p+step*k])<=12){hits++;break;}
          }
        }
        if(hits>=8)return true;
      }
    }
  }
  return false;
}

// A fitted path proposes pixels, not permission to change them. For each
// centre and shoulder, require contrast against the estimate AND both sides
// on the immutable source. A separately verified ramp uses its local baseline.
function supported(value,sign,base,flank,threshold){
  return sign*value-Math.max(sign*base,flank)>=threshold;
}

// A soft bright band may fail the dot test because the streak itself makes
// the window busy. Require a bright run between two narrow quiet strips.
function bands(a,w,h,allow,amount,out){
  for(const d of [1,w]){
    const along=d===1?w:1,paths=[];
    for(let slope=-8;slope<=8;slope++){
      const path=[];
      for(let k=-8;k<=8;k++)path.push(k*along+Math.round(k*slope/8)*d);
      paths.push(path);
    }
    for(let y=16;y<h-16;y++)for(let x=16;x<w-16;x++){
      if((d===1?y:x)%3)continue;
      const i=y*w+x,p=a[i];
      if(p<a[i-d]||p<a[i+d]||p-Math.max(a[i-4*d],a[i+4*d])<30)continue;
      const seed=(a[i-4*d]+a[i+4*d])/2;
      let best=null,score=0;
      for(const path of paths){
        let sum=0,miss=0;
        for(let k=0;k<17;k++){
          const j=i+path[k];
          const diff=a[j]-seed;
          if(diff>=19)sum+=Math.min(80,diff);
          else if(++miss>5)break;
        }
        if(miss<=5&&sum>score){best=path;score=sum;}
      }
      if(score<430)continue;
      // Wider-pitch ruling aliases a sparse window. Check for the same
      // signed peak repeatedly at the same offset, even on a diagonal.
      let repeated=false;
      for(const side of [-d,d])for(let r=4;r<=12;r++){
        let hits=0;
        for(let k=0;k<17;k+=2){
          const pos=d===1?(i+best[k])%w:Math.floor((i+best[k])/w);
          if(pos<r||pos>=(d===1?w:h)-r)continue;
          if(a[i+best[k]+side*r]>seed+25&&Math.abs(a[i+best[k]+side*r]-a[i+best[k]])<20)hits++;
        }
        if(hits>=6)repeated=true;
      }
      if(repeated)continue;
      let total=0,count=0,low=0,high=0;
      for(const delta of best)for(const side of [-d,d])for(let r=4;r<=8;r++){
        const v=a[i+delta+side*r];
        if(v<seed-17)low++;
        else if(v>seed+20)high++;
        else{total+=v;count++;}
      }
      if(low>4||high>14)continue;
      // Require consistently quiet background farther from the line.
      let shadows=0;
      for(const delta of best){
        const j=i+delta,pos=d===1?j%w:Math.floor(j/w);
        if(pos<13||pos>=(d===1?w:h)-13){shadows=Infinity;break;}
        for(const side of [-d,d])for(let r=9;r<=13;r++)if(a[j+r*side]<total/count-20)shadows++;
      }
      if(shadows>2)continue;
      let dark=0;
      for(let dy=-15;dy<=15;dy+=3)for(let dx=-15;dx<=15;dx+=3){
        if(a[i+dy*w+dx]<total/count-19)dark++;
      }
      if(dark>2)continue;
      const paper=total/count;
      for(const delta of best){
        const j=i+delta;
        // A bright plateau can start at a path endpoint even when most
        // samples see quiet paper. Sample outside the whole five-pixel band.
        const left=(a[j-4*d]+a[j-5*d])/2,right=(a[j+4*d]+a[j+5*d])/2;
        const flank=Math.max(left,right);
        if(!supported(a[j],1,paper,flank,16))continue;
        const base=Math.max(Math.min(left,right),Math.min(paper,flank));
        for(let k=-2;k<=2;k++){
          const u=j+k*d;
          if(!allow[u]||!supported(a[u],1,paper,flank,11))continue;
          const val=Math.round(a[u]-(a[u]-base)*amount/100);
          if(val<out[u])out[u]=val;
        }
      }
    }
  }
}

// Fit a short near-straight segment to the centre of a dark or light scratch.
// Score on immutable luminance; let weak ends borrow evidence from the core.
function tracks(a,w,h,allow,amount,out,both){
  const ridge=new Int8Array(a.length),anchors=new Uint8Array(a.length);
  for(const d of [1,w]){
    const along=d===1?w:1,paths=[];
    for(let slope=-12;slope<=12;slope++){
      const path=[];
      for(let k=-12;k<=12;k++)path.push(k*along+Math.round(k*slope/12)*d);
      paths.push(path);
    }
    ridge.fill(0);anchors.fill(0);
    for(let y=4;y<h-4;y++)for(let i=y*w+4;i<(y+1)*w-4;i++){
      const p=a[i],l=a[i-3*d],r=a[i+3*d],diff=p-(l+r)/2;
      if(Math.abs(diff)<9||(!both&&diff>0)||Math.abs(l-r)>48)continue;
      const s=diff>0?1:-1;
      if((p-l)*s<2||(p-r)*s<2||(p-a[i-d])*s<0||(p-a[i+d])*s<0)continue;
      if(Math.abs(l-a[i-4*d])>24||Math.abs(r-a[i+4*d])>24)continue;
      ridge[i]=s*Math.min(127,Math.round(Math.abs(diff)));
    }
    // Traverse in increasing along-axis order even for a negative slope.
    const limit=d===1?w:h,length=d===1?h:w;
    for(let axis=15;axis<length-13;axis+=3)for(let pos=13;pos<limit-13;pos++){
      const i=axis*along+pos*d,peak=ridge[i];
      if(Math.abs(peak)<16)continue;
      const s=peak>0?1:-1;
      // Reject parallel repeating strokes. A single thin ruled line is ambiguous.
      let repeated=false;
      for(let k=3;k<=12;k++){
        if(s*ridge[i-k*d]>13||s*ridge[i+k*d]>13){repeated=true;break;}
      }
      if(repeated)continue;
      let best=null,score=0;
      for(const path of paths){
        let sum=0,miss=0;
        for(let k=0;k<25;k++){
          const j=i+path[k];
          const hit=Math.max(s*ridge[j],s*ridge[j-d]-4,s*ridge[j+d]-4);
          if(hit>=6)sum+=Math.min(hit,27)+(s*ridge[j]>=8?3:0);
          else if(++miss>5)break;
        }
        if(miss<=5&&sum>score){score=sum;best=path;}
      }
      if(score<510)continue;
      // Check both side bands along the entire segment, not a single seed.
      let noise=0,contrast=0,exact=0,dense=0,span=0,total=0;
      for(const delta of best){
        const j=i+delta;
        const pos=d===1?j%w:Math.floor(j/w);
        if(pos<9||pos>=(d===1?w:h)-9){span=Infinity;break;}
        if(s*ridge[j]>=8)exact++;
        contrast+=Math.abs(a[j-3*d]-a[j+3*d]);
        total+=s*(a[j]-(a[j-3*d]+a[j+3*d])/2);
        for(const side of [-d,d]){
          span+=Math.abs(a[j+3*side]-a[j+9*side]);
          for(let r=4;r<=9;r++){
            noise+=Math.abs(a[j+r*side]-a[j+(r-1)*side]);
            if(Math.abs(ridge[j+r*side])>=14)dense++;
          }
        }
      }
      if(exact<10||noise>8*300||contrast>22*25||span>19*50||dense>29||total<16*25)continue;
      if(both&&(span>15*50||total>60*25||noise>7*300||score<535))continue;
      // Widely separated frame rails are not necessarily periodic. Look
      // for another line following this segment at a nearly fixed distance.
      const tilt=paths.indexOf(best)-12;
      let paired=false;
      for(let shift=-40;shift<=40&&!paired;shift++){
        if(Math.abs(shift)<7)continue;
        let matches=0;
        for(let k=-20;k<=20;k++){
          if(axis+k<4||axis+k>=length-4)continue;
          const delta=k*along+Math.round(k*tilt/12)*d;
          const j=i+delta,across=pos+Math.round(k*tilt/12)+shift;
          if(across<5||across>=limit-5)continue;
          const t=j+shift*d;
          if(Math.max(s*ridge[t-d],s*ridge[t],s*ridge[t+d])>=14&&++matches>=18){paired=true;break;}
        }
      }
      if(paired)continue;
      // A faint gap must be bracketed by two independently accepted dark
      // segments. Only follow compatible slopes and actual shadow evidence.
      if(s<0){
        const slope=paths.indexOf(best)-12;
        anchors[i]=slope+13;
        search: for(let gap=3;gap<=Math.min(axis-13,78);gap+=3){
          const predicted=pos-Math.round(slope*gap/12);
          const tolerance=1+Math.floor(gap/6);
          for(let q=Math.max(13,predicted-tolerance);q<=Math.min(limit-14,predicted+tolerance);q++){
            const idx=i-gap*along+(q-pos)*d;
            if(!anchors[idx]||Math.abs(anchors[idx]-13-slope)>3)continue;
            if(gap<=24)break search;
            let hits=0;
            const link=[];
            for(let k=12;k<=gap-12;k++){
              const offset=-k*along+Math.round((q-pos)*k/gap)*d;
              const j=i+offset;
              if(Math.min(a[j-d*3],a[j+d*3])-Math.min(a[j],a[j-d],a[j+d])>=9)hits++;
              link.push(offset);
            }
            if(hits>=link.length*.72)best=best.concat(link);
            break search;
          }
        }
      }
      for(let t=0;t<best.length;t++){
        const gap=t>=25;
        let j=i+best[t];
        if(ridge[j]*s<6){
          if(s*ridge[j-d]>=8)j-=d;
          else if(s*ridge[j+d]>=8)j+=d;
        }
        const pos=d===1?j%w:Math.floor(j/w);
        if(pos<4||pos>=(d===1?w:h)-4)continue;
        const left=(a[j-3*d]+a[j-4*d])/2,right=(a[j+3*d]+a[j+4*d])/2;
        const dl=a[j-3*d]-a[j-4*d],dr=a[j+4*d]-a[j+3*d];
        if(Math.abs(left-right)>48||Math.abs(dl)>24||Math.abs(dr)>24)continue;
        // A segment can span misses. Require both flanks at every write.
        // Only compensate for a gradient if both outer strips independently
        // follow it (within rounding). Keep distant gap evidence unadjusted.
        const slope=(right-left)/7,mid=(left+right)/2;
        const linear=!gap&&Math.abs(dl-slope)<=1&&Math.abs(dr-slope)<=1;
        const flank=linear?-Infinity:Math.max(s*left,s*right);
        if(!supported(a[j],s,mid,flank,6))continue;
        // Even on a gradient the centre must stand out on both sides.
        // A weak tail may turn back before reaching the outer samples.
        if(linear&&(s*a[j]<=Math.min(s*a[j-d],s*a[j-2*d],s*a[j-3*d])||
                    s*a[j]<=Math.min(s*a[j+d],s*a[j+2*d],s*a[j+3*d])))continue;
        for(let k=-2;k<=2;k++){
          const u=j+k*d,xx=u%w,yy=Math.floor(u/w);
          if(!allow[u]||xx<12||xx>=w-12||yy<12||yy>=h-12)continue;
          const base=mid+k*slope;
          const diff=a[u]-base;
          const threshold=Math.abs(k)===2?10:5;
          if(!supported(a[u],s,base,flank,threshold))continue;
          // Don't flatten texture where support comes from a distant pair.
          const weight=gap?(k===0 ? .94 : Math.abs(k)===1 ? .68 : .35):1;
          const val=Math.round(a[u]-diff*weight*amount/100);
          if(Math.abs(val-a[u])>Math.abs(out[u]-a[u]))out[u]=val;
        }
      }
    }
  }
  return out;
}
