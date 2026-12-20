import {retouchResidual} from './residual.js';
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
  if(mode==='mixed')tracks(a,w,h,allow,amount,out,true);
  if(sign>0){
    scuffs(a,w,h,allow,amount,out,dirs);
    protectPrint(a,w,h,out);
  }
  return out;
}

// A grainy scan of a regular ruling still repeats after thresholding.
// Test both axes; compare only pairs inside the same 25-pixel window.
function repeats(a,w,i,threshold){
  for(const d of [1,w])for(let pitch=3;pitch<=12;pitch++){
    const along=d===1?w:1;
    let hits=0,miss=0;
    for(let v=-12;v<=12&&miss<14;v+=3){
      const j=i+v*along;
      for(let k=-12;k<=12-pitch;k++){
        const l=a[j+k*d]>=threshold,r=a[j+(k+pitch)*d]>=threshold;
        if(l&&r)hits++;
        else if(l!==r)miss++;
      }
    }
    if(miss<14&&hits>=9&&hits>=4*miss)return true;
  }
  return false;
}

// Dense, irregular scuffs contaminate the average around a single dot.
// Estimate the paper from the lower half of a small source histogram.
function scuffs(a,w,h,allow,amount,out,dirs,extended=false){
  const bins=new Uint16Array(256);
  for(let y=12;y<h-12;y+=5)for(let x=12;x<w-12;x+=5){
    bins.fill(0);
    for(let v=-12;v<=12;v++)for(let j=(y+v)*w+x-12,end=j+25;j<end;j++)bins[a[j]]++;
    let level=0,count=bins[0];
    function quantile(rank){while(count<rank)count+=bins[++level];return level;}
    const floor=quantile(12),paper=quantile(220),median=quantile(313),bright=quantile(580);
    if(paper-floor<5||paper-floor>20||median-paper>10||bright-paper<(extended?14:18)||bright-paper>60)continue;
    // Avoid extending cleanup into print or facial highlights on a
    // busy wider background. The histogram itself may miss those edges.
    let shadows=0,high=0;
    for(let v=-24;v<=24;v+=3)for(let u=-24;u<=24;u+=3){
      if(y+v<0||y+v>=h||x+u<0||x+u>=w)continue;
      const value=a[(y+v)*w+x+u];
      if(value<paper-23)shadows++;
      if(value>paper+62)high++;
    }
    const peak=quantile(620)-paper;
    // Admit faint shoulders only on grain with both a quiet halo and
    // clear bright peaks. Keep the stricter fallback on ordinary scuffs.
    let dense=shadows===0&&high<=2&&paper-floor>=9&&median-paper<=7&&peak>=36;
    if(dense){
      let dark=0,hot=0;
      for(let v=-36;v<=36;v+=4)for(let u=-36;u<=36;u+=4){
        if(y+v<0||y+v>=h||x+u<0||x+u>=w)continue;
        const q=a[(y+v)*w+x+u];
        if(q<paper-20)dark++;
        if(q>paper+64)hot++;
      }
      if(dark>3||hot>4)dense=false;
    }
    // The extended pass uses a nearer halo and a separate strong-edge veto.
    if(extended&&shadows<=2&&high<=3&&paper-floor>=8&&peak>=29&&median-paper<=8&&paper-floor+peak>=40)dense=true;
    if(!dense&&(shadows>4||high>5||peak<44||bright-paper<22))continue;
    if(repeats(a,w,y*w+x,paper+20))continue;
    const base=paper+2;
    for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++){
      const i=(y+v)*w+x+u,p=a[i];
      if(!allow[i]||p-base<(dense?(extended?10:12):22)||out[i]!==p)continue;
      let votes=0,total=0;
      for(const d of dirs){
        for(let r=2;r<=5;r++){
          const l=a[i-r*d],right=a[i+r*d];
          if(p-Math.max(l,right)<(dense?10:16)||Math.abs(l-right)>19||Math.abs(l-base)>15||Math.abs(right-base)>15)continue;
          votes++;total+=(l+right)/2;break;
        }
      }
      if(votes>=2)out[i]=Math.round(p+(total/votes-p)*amount/100);
    }
  }
}

// A uniform plateau can look like a bright stripe, and its endpoint
// can fool the detector of the opposite polarity. Check actual support
// in a contiguous square containing the proposed pixel, not a sparse grid.
function plateau(a,i,w){
  const p=a[i];
  for(let y=-2;y<=0;y++)for(let x=-2;x<=0;x++){
    const j=i+y*w+x;
    let k=0;
    while(k<9&&Math.abs(a[j+(k%3)+Math.floor(k/3)*w]-p)===0)k++;
    if(k===9)return true;
  }
  return false;
}

// Narrow lettering may sit in a quiet patch surrounded by bold strokes.
// Veto proposed light removals if a wider sample spans two large tone groups.
function protectPrint(a,w,h,out){
  const columns=new Uint8Array(13);
  for(let y=6;y<h-6;y++)for(let x=6;x<w-6;x++){
    const i=y*w+x;
    if(out[i]===a[i])continue;
    if(plateau(a,i,w)){out[i]=a[i];continue;}
    if(out[i]>a[i])continue;
    let edges=0,strong=0,aligned=false;
    columns.fill(0);
    // Count abrupt changes away from the central stroke. Require a
    // sustained change, not a single high sample or a smooth ramp.
    for(let v=-24;v<=24;v+=4){
      let row=0;
      for(let u=-24;u<=24;u+=4){
        if(Math.max(Math.abs(u),Math.abs(v))<12)continue;
        const xx=x+u,yy=y+v;
        if(xx<4||xx>=w-4||yy<4||yy>=h-4)continue;
        const j=yy*w+xx;
        for(const d of [1,w]){
          const l=a[j-3*d],r=a[j+3*d];
          if(Math.abs(l-r)>42&&Math.abs(l-a[j-4*d])<16&&Math.abs(r-a[j+4*d])<16){
            edges++;
            // Do not mistake the sides of the scratch itself for print.
            if(Math.abs(d===1?u:v)<8)continue;
            if(Math.abs(l-r)>60)strong++;
            if((d===1?++columns[(u+24)/4]:++row)>=9)aligned=true;
          }
        }
      }
    }
    if(edges>=14||strong>=6||aligned)out[i]=a[i];
  }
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
function tracks(a,w,h,allow,amount,out,both,guardEnds=false){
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
      // Partial rails near the frame have fewer visible samples.
      const railHits=guardEnds&&Math.min(axis,length-1-axis,pos,limit-1-pos)<26?11:18;
      for(let shift=-40;shift<=40&&!paired;shift++){
        if(Math.abs(shift)<7)continue;
        let matches=0;
        for(let k=-20;k<=20;k++){
          if(axis+k<4||axis+k>=length-4)continue;
          const delta=k*along+Math.round(k*tilt/12)*d;
          const j=i+delta,across=pos+Math.round(k*tilt/12)+shift;
          if(across<5||across>=limit-5)continue;
          const t=j+shift*d;
          if(Math.max(s*ridge[t-d],s*ridge[t],s*ridge[t+d])>=14&&++matches>=railHits){paired=true;break;}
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
            // Let a weak section bow slightly between fixed anchors. Prefer
            // straight links on ties; never widen the actual write brush.
            let link=null,score=0;
            for(const bend of gap>=36?[0,-1,1,-2,2]:[0]){
              let hits=0,centered=0;
              const path=[];
              for(let k=12;k<=gap-12;k++){
                const arc=4*k*(gap-k)/(gap*gap);
                const offset=-k*along+Math.round((q-pos)*k/gap+bend*arc)*d;
                const j=i+offset,side=Math.min(a[j-3*d]+a[j-4*d],a[j+3*d]+a[j+4*d])/2;
                if(side-Math.min(a[j],a[j-d],a[j+d])>=9)hits++;
                if(side-a[j]>=9)centered++;
                path.push(offset);
              }
              const support=hits*3+centered-2*Math.abs(bend);
              if(hits>=path.length*.72&&support>score){score=support;link=path;}
            }
            if(link)best=best.concat(link);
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

// Screen for structured backgrounds on the immutable source, away from
// the candidate. Texture and ink often have many strong transitions.
function clutter(a,w,h,i,level=30,limit=10){
  const x=i%w,y=Math.floor(i/w);
  let edges=0;
  for(let v=-16;v<=16;v+=3)for(let u=-16;u<=16;u+=3){
    if(Math.max(Math.abs(u),Math.abs(v))<=7||x+u<1||x+u>=w-1||y+v<1||y+v>=h-1)continue;
    const j=i+u+v*w;
    if(Math.max(Math.abs(a[j-1]-a[j+1]),Math.abs(a[j-w]-a[j+w]))>=level&&++edges>=limit)return true;
  }
  return false;
}


// Use a rolling mean only to propose connected islands. Neither a strong
// edge nor a dark neighbour is by itself evidence of a spot.
function islands(a,w,h,out){
  const mark=new Int8Array(a.length),cols=new Int32Array(w);
  const r=Math.min(8,(Math.min(w,h)-1)>>1),span=2*r+1;
  for(let y=0;y<h;y++){
    let sum=0;
    for(let x=0;x<w;x++){
      const i=y*w+x;
      cols[x]+=a[i]-(y>=span?a[i-span*w]:0);
      sum+=cols[x]-(x>=span?cols[x-span]:0);
      if(x<2*r||y<2*r)continue;
      const j=i-r*(w+1),v=a[j]-sum/(span*span);
      if(Math.abs(v)>=13)mark[j]=v>0?1:-1;
    }
  }
  const offsets=[1,-1,w,-w,w-1,w+1,-w-1,1-w],queue=new Int32Array(160);
  for(let i=0;i<a.length;i++){
    const s=mark[i];
    if(Math.abs(s)!==1)continue;
    let x0=w,x1=0,y0=h,y1=0,n=1,ok=true,peak=0;
    queue[0]=i;mark[i]=s*2;
    for(let k=0;k<n;k++){
      const j=queue[k],x=j%w,y=Math.floor(j/w);
      x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
      peak=Math.max(peak,s*(a[j]-a[i]));
      for(let t=0;t<8;t++){
        const q=j+offsets[t];
        if(mark[q]===3*s)ok=false;
        if(mark[q]!==s)continue;
        if(n===queue.length){ok=false;continue;}
        queue[n++]=q;mark[q]=2*s;
      }
    }
    // Tag every visited member of an oversized component to reject its
    // remaining pieces as well. Never truncate it into several small dots.
    for(let k=0;k<n;k++)mark[queue[k]]=3*s;
    const dx=x1-x0+1,dy=y1-y0+1;
    if(!ok||dx>13||dy>13||dx*dy>n*2||Math.max(dx,dy)>Math.min(dx,dy)*2+1||
       x0<=r||x1>=w-1-r||y0<=r||y1>=h-1-r)continue;
    // Compare a closed rim to the strongest signed core. Dark/light pairs
    // at a step cannot substitute for a consistent surrounding background.
    let sum=0,count=0,low=255,high=0,rough=0;
    for(let y=y0-2;y<=y1+2;y++)for(let x=x0-2;x<=x1+2;x++){
      if(y>y0-2&&y<y1+2&&x>x0-2&&x<x1+2)continue;
      const j=y*w+x,v=a[j];
      low=Math.min(low,v);high=Math.max(high,v);sum+=v;count++;
      rough+=Math.abs(v-a[j+1])+Math.abs(v-a[j+w]);
    }
    const bg=sum/count,diff=s*(a[i]-bg)+peak;
    if(diff<23||diff<1.05*(high-low)||high-low>46||rough>count*19)continue;
    // A row of dots can look like dust. Require a second matching gap
    // along the same axis or agreement on both axes of a dot screen.
    const cx=(x0+x1)>>1,cy=(y0+y1)>>1,mid=cy*w+cx;
    let periodic=false;
    for(let pitch=Math.max(dx,dy)+1;pitch<=24;pitch++){
      let hits=0;
      for(const d of [1,-1,w,-w]){
        const steps=d===1?w-1-cx:d===-1?cx:d===w?h-1-cy:cy;
        if(pitch>steps||Math.abs(a[mid+d*pitch]-a[mid])>6||Math.abs(a[mid+d*(pitch>>1)]-bg)>15)continue;
        hits++;
        if(steps>=2*pitch&&Math.abs(a[mid+2*d*pitch]-a[mid])<=6)hits++;
      }
      if(hits>=2){periodic=true;break;}
    }
    if(periodic)continue;
    if(clutter(a,w,h,mid))continue;
    for(let k=0;k<n;k++){
      const j=queue[k],x=j%w,y=Math.floor(j/w);
      const left=a[y*w+x0-2],right=a[y*w+x1+2];
      const top=a[(y0-2)*w+x],bottom=a[(y1+2)*w+x];
      const across=left+(right-left)*(x-x0+2)/(dx+3);
      const down=top+(bottom-top)*(y-y0+2)/(dy+3);
      const base=(across+down)*.5;
      if((a[j]-base)*s>=9)out[j]=Math.round(base);
    }
  }
}

// Short scratches can bend and change width. Score opposed ridges rather
// than a raw brightness run, so a simple step contributes no evidence.
function streaks(a,w,h,out){
  const ridge=new Int8Array(a.length);
  for(const d of [1,w]){
    const along=d===1?w:1,length=d===1?h:w,width=d===1?w:h;
    const paths=[];
    for(let slope=-8;slope<=8;slope++){
      const path=[];
      for(let k=-8;k<=8;k++)path.push(k*along+Math.round(slope*k/8)*d);
      paths.push(path);
    }
    ridge.fill(0);
    for(let axis=6;axis<length-6;axis++)for(let pos=6;pos<width-6;pos++){
      const i=axis*along+pos*d,v=a[i],l=a[i-4*d],r=a[i+4*d];
      const s=v>l?1:-1,peak=Math.min(s*(v-l),s*(v-r));
      if(peak<10||Math.abs(l-r)>38||s*v<Math.max(s*a[i-d],s*a[i+d]))continue;
      if(Math.abs(a[i-5*d]-l)+Math.abs(a[i+5*d]-r)>34)continue;
      ridge[i]=s*Math.min(90,peak);
    }
    for(let axis=14;axis<length-14;axis+=3)for(let pos=14;pos<width-14;pos++){
      const i=axis*along+pos*d,s=ridge[i]>0?1:-1;
      if(s*ridge[i]<18)continue;
      let score=0,best=null;
      for(const path of paths){
        let hits=0,total=0,exact=0;
        for(let k=0;k<17;k++){
          const j=i+path[k];
          const v=Math.max(s*ridge[j],s*ridge[j-d]-5,s*ridge[j+d]-5);
          if(s*ridge[j]>=10)exact++;
          if(v>=8){hits++;total+=Math.min(40,v);}
          else if(k-hits>=4)break;
        }
        if(hits>=13&&exact>=8&&total>score){best=path;score=total;}
      }
      if(score<265)continue;
      let rough=0,span=0,paired=false;
      for(const delta of best){
        const j=i+delta;
        if((d===1?j%w:Math.floor(j/w))<9||(d===1?j%w:Math.floor(j/w))>=width-9){rough=Infinity;break;}
        span+=Math.abs(a[j-4*d]-a[j+4*d]);
        for(const side of [d,-d])for(let t=5;t<=9;t++)rough+=Math.abs(a[j+t*side]-a[j+(t-1)*side]);
      }
      if(span>275||rough>1160||clutter(a,w,h,i))continue;
      // Reject neighbouring rails and regularly spaced ruling.
      const tilt=paths.indexOf(best)-8;
      for(let off=-36;off<=36&&!paired;off++){
        if(Math.abs(off)<5)continue;
        let count=0;
        for(let k=-22;k<=22;k++){
          if(axis+k<6||axis+k>=length-6)continue;
          const delta=k*along+Math.round(tilt*k/8)*d;
          const j=i+delta,p=pos+Math.round(tilt*k/8)+off;
          if(p>=5&&p<width-5&&Math.max(s*ridge[j+(off-1)*d],s*ridge[j+off*d],s*ridge[j+(off+1)*d])>=12&&++count>=7){paired=true;break;}
        }
      }
      if(paired)continue;
      for(const delta of best){
        let j=i+delta;
        if(s*ridge[j-d]>s*ridge[j]+5)j-=d;
        else if(s*ridge[j+d]>s*ridge[j]+5)j+=d;
        const l=(a[j-4*d]+a[j-5*d])*.5,r=(a[j+4*d]+a[j+5*d])*.5;
        if(Math.abs(l-r)>34||Math.abs(a[j-4*d]-a[j-5*d])+Math.abs(a[j+4*d]-a[j+5*d])>28)continue;
        const flank=Math.max(s*l,s*r);
        // A flat wide stroke is more likely print than a scratch.
        if((a[j]===a[j-d]&&a[j]===a[j+d])||(a[j]===a[j+d]&&a[j]===a[j+2*d])||
           (a[j]===a[j-d]&&a[j]===a[j-2*d]))continue;
        if(s*a[j]-flank<10)continue;
        for(let k=-2;k<=2;k++){
          const u=j+k*d,base=(l+r)/2+k*(r-l)/9;
          if(s*a[u]-flank<(Math.abs(k)===2?12:7))continue;
          out[u]=Math.round(base);
        }
      }
    }
  }
}

// Construct proposals independently of selection, then gate each final
// write. Use pairs close to the estimated background tone to
// estimate chroma; every sample comes from the original, never a fill.
export function clearMarks(a,w,h,allow,amount,src,pixels){
  const out=a.slice(),dirs=[1,w,w+1,w-1];

  tracks(a,w,h,allow,100,out,true,true);
  for(let i=0;i<a.length;i++)if(Math.abs(out[i]-a[i])<7)out[i]=a[i];
  scuffs(a,w,h,allow,100,out,dirs,true);
  protectPrint(a,w,h,out);
  // Suppress old long-track and paper candidates inside dense high-contrast detail.
  for(let i=0;i<a.length;i++)if(out[i]!==a[i]&&clutter(a,w,h,i,48,11))out[i]=a[i];
  streaks(a,w,h,out);
  for(let y=6;y<h-6;y++)for(let x=6;x<w-6;x++){
    const i=y*w+x;
    if(out[i]!==a[i]&&plateau(a,i,w))out[i]=a[i];
  }
  islands(a,w,h,out);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,base=out[i];
    if(base===a[i])continue;
    if(!allow[i]){out[i]=a[i];continue;}
    let best=Infinity,p=0,q=0,t=0;
    for(const d of dirs){
      const left=Math.min(15,d===w?Infinity:d===w-1?w-1-x:x,d===1?Infinity:y);
      const right=Math.min(15,d===w?Infinity:d===w-1?x:w-1-x,d===1?Infinity:h-1-y);
      let l=1,r=1;
      while(l<=left&&Math.abs(a[i-l*d]-base)>12)l++;
      while(r<=right&&Math.abs(a[i+r*d]-base)>12)r++;
      if(l>left||r>right)continue;
      const cost=l+r+Math.abs(a[i-l*d]-a[i+r*d])*.5;
      if(cost<best){best=cost;p=i-l*d;q=i+r*d;t=l/(l+r);}
    }
    for(let c=0;c<3;c++){
      const j=4*i+c,lo=src[4*p+c]-a[p],hi=src[4*q+c]-a[q];
      const color=best===Infinity?src[j]-a[i]:lo+(hi-lo)*t;
      pixels[j]=src[j]+(base+color-src[j])*amount/100;
    }
    const j=i*4;
    out[i]=(19595*pixels[j]+38470*pixels[j+1]+7471*pixels[j+2]+32768)>>>16;
  }
  return out;
}
// Look for structural detail around (not just at) the candidate. A dark
// surround with a bright core may be an eye reflection, not dust.
function structure(a,w,h){
  const guard=new Uint8Array(a.length);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x;let n=0;
    for(let dy=-6;dy<=6;dy+=3)for(let dx=-6;dx<=6;dx+=3){
      if(!(dx||dy)||x+dx<0||x+dx>=w||y+dy<0||y+dy>=h)continue;
      const d=dy*w+dx;
      if(Math.abs(a[i+d]-a[i+dy/3*w+dx/3])>27)n++;
    }
    // A compact stain can itself trigger every spoke. Check a wider
    // ring before deciding that a larger feature is at risk.
    if(n>1&&x>=7&&x+7<w&&y>=7&&y+7<h){
      let lo=255,hi=0;
      for(let k=-7;k<=7;k+=7)for(let j=-7;j<=7;j+=7){
        if(!(j||k))continue;
        const v=a[i+k*w+j];lo=Math.min(lo,v);hi=Math.max(hi,v);
      }
      if(hi-lo<22&&Math.abs(a[i]-(hi+lo)/2)<45)n=1;
    }
    guard[i]=Math.min(100,Math.max(0,n-1)*30);
  }
  return guard;
}

// Heavy wear on soft portraits. Seek agreement across opposing samples
// rather than requiring an intact connected outline or a continuous track.
function flakePass(a,w,h,r,out){
  const t=Math.round(r*.5),dirs=[r,0,r,t,r,r,t,r,0,r,-t,r,-r,r,-r,t];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,v=a[i];
    let light=0,dark=0,sum=0,weight=0,close=0,steep=0;
    for(let k=0;k<16;k+=2){
      const dx=dirs[k],dy=dirs[k+1];
      if(x<Math.abs(dx)||x+Math.abs(dx)>=w||y<dy||y+dy>=h)continue;
      const d=dy*w+dx,p=a[i-d],q=a[i+d];
      const gap=Math.abs(p-q),delta=v-(p+q)*.5;
      if(gap>24)steep++;
      if(Math.abs(delta)<8&&gap<18)close++;
      if(gap>25||Math.abs(delta)<gap*.5+6)continue;
      if(delta>0)light++;else dark++;
      const f=1/(6+gap);sum+=delta*f;weight+=f;
    }
    const need=Math.min(x,y,w-1-x,h-1-y)<r?1:4;
    if(light+dark<need||(light&&dark)||close>2||steep>1)continue;
    const delta=sum/weight;
    if((delta>=10&&delta<=100)||(delta<=-12&&dark>=5&&delta>=-45))out[i]=Math.round(v-delta);
  }
}

// A range-limited pyramid: after each step rebuild the guide from the
// previous scale. Keep sharp transitions out of the paper estimate.
function soften(a,w,h,r,limit,out){
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,v=a[i];let sum=0,weight=2,edges=0;
    for(let dy=-r;dy<=r;dy+=r)for(let dx=-r;dx<=r;dx+=r){
      if(!(dx||dy)||x+dx<0||x+dx>=w||y+dy<0||y+dy>=h)continue;
      const d=a[i+dy*w+dx]-v;
      if(Math.abs(d)>=limit){edges++;continue;}
      const f=1-d*d/(limit*limit);
      sum+=d*f;weight+=f;
    }
    out[i]=Math.round(v+sum/weight*Math.max(0,1-edges*.19));
  }
}

// A worn fold has a variable peak and softer shoulders. Require those
// profiles to follow a common path before overriding the detail guard.
function folds(a,w,h,out,guard,peaks){
  for(const d of [1,w]){
    const step=d===1?w:1,length=d===1?h:w,limit=d===1?w:h;
    peaks.fill(0);
    for(let x=0;x<length;x++)for(let y=7;y<limit-7;y++){
      const i=x*step+y*d,v=a[i],l=(a[i-6*d]+a[i-7*d])*.5,r=(a[i+6*d]+a[i+7*d])*.5;
      if(v<a[i-d]||v<=a[i+d]||v-Math.max(l,r)<10||Math.abs(l-r)>32)continue;
      if(Math.min(a[i-d]-l,a[i+d]-r)<3||Math.abs(a[i-6*d]-a[i-7*d])+Math.abs(a[i+6*d]-a[i+7*d])>21)continue;
      peaks[i]=Math.round(v-(l+r)*.5);
    }
    for(let x=0;x<length;x++)for(let y=7;y<limit-7;y++){
      const i=x*step+y*d;
      if(!peaks[i])continue;
      let ok=false;
      for(let s=-8;s<=8&&!ok;s++){
        let votes=0,strong=0;
        for(let k=-16;k<=16;k+=2){
          const p=y+Math.round(k*s/8);
          if(x+k<0||x+k>=length||p<1||p>=limit-1)continue;
          const j=(x+k)*step+p*d,hit=Math.max(peaks[j-d],peaks[j],peaks[j+d]);
          if(hit)votes++;
          if(hit>=23)strong++;
        }
        ok=votes>=8&&strong>=4;
      }
      if(!ok)continue;
      let rough=0;
      for(let k=-3;k<=3;k++){
        if(x+k<0||x+k>=length)continue;
        const u=i+k*step;
        if(Math.abs(a[u-6*d]-a[i-6*d])>23||Math.abs(a[u+6*d]-a[i+6*d])>23)rough++;
      }
      if(rough>1)continue;
      if(y>=11&&y+11<limit&&(Math.abs(a[i-6*d]-a[i-11*d])>14||Math.abs(a[i+6*d]-a[i+11*d])>14))continue;
      const l=(a[i-6*d]+a[i-7*d])*.5,r=(a[i+6*d]+a[i+7*d])*.5;
      for(let k=-4;k<=4;k++){
        const j=i+k*d,base=l+(r-l)*(.5+k/13);
        if(a[j]-Math.max(l,r)<3||a[j]-base>peaks[i]+3)continue;
        out[j]=Math.round(base);guard[j]=0;
      }
    }
  }
}

// Flat runs can be line art. Check on both sides of the center, including
// runs that meet the frame, before accepting a large outlier correction.
function flatRun(a,i,w,h){
  const x=i%w,y=Math.floor(i/w);
  for(let axis=0;axis<2;axis++){
    const d=axis?w:1,at=axis?y:x,len=axis?h:w;
    let l=0,r=0;
    while(l<8&&l<at&&a[i-(l+1)*d]===a[i])l++;
    while(r<8&&r+at+1<len&&a[i+(r+1)*d]===a[i])r++;
    if(l+r>=8)return true;
  }
  return false;
}

export function patina(a,w,h,allow,amount,src,pixels,retouch=false,reduceBlemishes=null){
  const out=a.slice(),guard=structure(a,w,h);
  const next=new Uint8Array(a.length);
  flakePass(a,w,h,6,out);
  flakePass(a,w,h,3,out);
  for(let i=0;i<a.length;i++){
    const diff=Math.abs(a[i]-out[i]);
    if(guard[i]>=30&&diff>30)out[i]=a[i];
    if(diff&&diff<25&&guard[i]<100)guard[i]=Math.min(guard[i],15);
  }
  folds(a,w,h,out,guard,next);
  for(let i=0;i<a.length;i++)if(out[i]!==a[i]&&flatRun(a,i,w,h))out[i]=a[i];
  soften(out,w,h,1,24,next);
  soften(next,w,h,2,23,out);
  soften(out,w,h,3,20,next);
  soften(next,w,h,4,17,out);
  for(let i=0;i<a.length;i++){
    if(!retouch&&!allow[i]){out[i]=a[i];continue;}
    const j=4*i,d=(out[i]-a[i])*amount/100*(1-guard[i]*.01);
    for(let c=0;c<3;c++)pixels[j+c]=src[j+c]+d;
    out[i]=(19595*pixels[j]+38470*pixels[j+1]+7471*pixels[j+2]+32768)>>>16;
  }
  if(retouch){
    // Mask the write, not the estimate: exclusions must not change donors.
    retouchResidual(out,a,w,h,amount,pixels);
    if(reduceBlemishes){
      reduceBlemishes(pixels,w,h,{source:src,mask:allow,amount});
      for(let i=0,j=0;i<a.length;i++,j+=4)out[i]=(19595*pixels[j]+38470*pixels[j+1]+7471*pixels[j+2]+32768)>>>16;
    }
    for(let i=0;i<a.length;i++)if(!allow[i]){
      out[i]=a[i];const j=4*i;
      pixels[j]=src[j];pixels[j+1]=src[j+1];pixels[j+2]=src[j+2];
    }
  }
  return out;
}
