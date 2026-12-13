// Require agreeing flanks and a quiet neighborhood. This is not semantic
// recognition: even a genuine isolated fine line can resemble damage.
export function clean(a,w,h,allow,mode='normal',amount=82) {
  if(!Number.isInteger(amount)||amount<0||amount>100||!Number.isInteger(w)||!Number.isInteger(h)||Math.min(w,h)<16||Math.max(w,h)>5000||w*h>10000000||
     ![a,allow].every(b=>b instanceof Uint8Array && b.length===w*h)||!['normal','dark','line'].includes(mode))throw new RangeError('bad input');
  if(mode==='line')return tracks(a,w,h,allow,amount);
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
      if(busy<=35)out[i]=Math.round(p+(base-p)*amount/100);
      break;
    }
  }
  return out;
}

// Optional narrow dark tracks. Require a valley along a run, not just one
// cross-section. A drawn line can pass too, so this is not the default.
function tracks(a,w,h,allow,amount){
  const out=a.slice();
  for(const d of [1,w]){
    const along=d===1?w:1,paths=[];
    for(let slope=-8;slope<=8;slope++){
      const path=[];
      for(const k of [-4,4,-8,8,-2,2,-6,6])path.push(k*along+Math.round(k*slope/8)*d);
      paths.push(path);
    }
    for(let y=12;y<h-12;y++)for(let i=y*w+12;i<(y+1)*w-12;i++){
      if(!allow[i]||out[i]!==a[i])continue;
      const l=a[i-3*d],r=a[i+3*d],p=a[i];
      if(Math.min(l,r)-p<10||Math.abs(l-r)>36||Math.abs(a[i-4*d]-l)>19||Math.abs(a[i+4*d]-r)>19)continue;
      for(const path of paths){
        let missed=0;
        for(let k=0;k<path.length;k++){
          const j=i+path[k],u=a[j-3*d],v=a[j+3*d];
          if((Math.min(u,v)-a[j]<9||Math.abs(u-v)>36)&&++missed>2)break;
        }
        if(missed<=2){
          out[i]=Math.round(p+((l+r)/2-p)*amount/100);
          break;
        }
      }
    }
  }
  return out;
}
