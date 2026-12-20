import {header,limits} from './core.js';
const $=id=>document.getElementById(id);
const image=$('image'), mask=$('mask'), stage=$('stage');
const ctx=image.getContext('2d',{willReadFrequently:true}), ink=mask.getContext('2d',{willReadFrequently:true});
const supported=!!(ctx&&ink&&window.Worker&&window.createImageBitmap&&window.PointerEvent&&image.toBlob&&Blob.prototype.arrayBuffer);
const cap=(navigator.deviceMemory||4)>=8&&(navigator.hardwareConcurrency||2)>=4&&!matchMedia('(pointer: coarse)').matches?10000000:4000000;
const sliders=['tone','noise','detail','warm','focus'];
if($('clarity'))sliders.push('clarity');
let lastDownload,guide=false,pencilSize=6,selectionSize=22;
let source,result,original=false,job,gesture,tool='brush',strokes=[],zoom=1,dx=0,dy=0;
function say(text,error=false){$('status').classList.toggle('error',error);$('status').textContent=text;}
function effectiveTool(){return result?'pan':tool;}
function sync(){
  const busy=!!job||!!gesture,selected=effectiveTool();
  $('plane').hidden=$('choose').hidden=$('close').hidden=!source;
  $('welcome').hidden=!!source;
  for(const id of ['file','open','choose','close'])$(id).disabled=busy||!supported;
  for(const id of ['tools','views','run'])$(id).disabled=busy||!source;
  for(const id of ['retouch','deep'])if($(id))$(id).disabled=!!strokes.length;
  $('portrait').disabled=$('all').disabled=!!strokes.length;
  $('clear').disabled=$('undo').disabled=!strokes.length;
  $('compare').disabled=busy||!result;
  $('compare').textContent=original?'看修复图':'看原图';
  $('save').disabled=busy||!result||original;
  $('cancel').hidden=job?.kind!=='run';
  $('run').textContent=job?.kind==='run'?'处理中…':'预览修复';
  for(const id of ['brush','rect','erase','mend','pan'])$(id).setAttribute('aria-pressed',String(selected===id));
  for(const id of [...sliders,'size','amount'])$(id).nextElementSibling.value=$(id).value;
  mask.classList.toggle('hide',!!result);
  mask.style.cursor=selected==='pan'?'grab':'crosshair';
  $('info').textContent=source?`${guide?'上次预览 · 补痕中':result&&!original?'修复图':'原图'} · ${image.width} × ${image.height}`:'本地画布';
}
function view(reset=false){
  if(!source)return;
  if(reset){zoom=1;dx=dy=0;}
  const w=stage.clientWidth,h=stage.clientHeight,scale=Math.min(w/image.width,h/image.height)*zoom;
  const a=scale*image.width,b=scale*image.height;
  const bound=(d,size)=>Math.sign(d)*Math.min(Math.abs(d),Math.max(0,size/2));
  dx=bound(dx,a-w);dy=bound(dy,b-h);
  const plane=$('plane').style;
  plane.width=a+'px';plane.height=b+'px';plane.left=((w-a)/2+dx)+'px';plane.top=((h-b)/2+dy)+'px';
  $('fit').textContent=zoom===1?'适应':Math.round(scale*100)+'%';
  $('minus').disabled=zoom===1;$('plus').disabled=zoom>=32;
}
$('minus').onclick=()=>{zoom=Math.max(1,zoom/2);dx/=2;dy/=2;view();};
$('plus').onclick=()=>{zoom=Math.min(32,zoom*2);dx*=2;dy*=2;view();};
$('fit').onclick=()=>view(true);
window.addEventListener('resize',()=>view());
if(window.ResizeObserver)new ResizeObserver(()=>view()).observe(stage);
function edit(message='已修改，请重新预览。'){
  if(result||guide)ctx.putImageData(source,0,0);
  if(guide){guide=false;redraw();}
  original=false;result=null;say(message);sync();
}
function reset(){
  if(lastDownload){URL.revokeObjectURL(lastDownload);lastDownload=null;}
  source=null;result=null;original=false;guide=false;pencilSize=6;$('size').max=800;strokes=[];tool='brush';
  image.width=image.height=mask.width=mask.height=1;
  for(const id of sliders)$(id).value=0;
  $('mode').value='clean';$('amount').value=82;$('fit').textContent='适应';$('size').value=22;sync();
}
function finish(j,message,error=false){
  if(job!==j)return;
  clearTimeout(j.timer);j.worker?.terminate();job=null;sync();say(message,error);
}
const timeoutMs=30000;
function expire(j){finish(j,'操作超时，请使用较小的副本重试。',true);}
function active(j){
  if(job!==j)return false;
  // A result can beat a throttled timer; the monotonic clock may pause during sleep.
  if(performance.now()<j.deadline&&Date.now()<j.wallDeadline)return true;
  expire(j);return false;
}
function start(kind,message){
  const j=job={kind,deadline:performance.now()+timeoutMs,wallDeadline:Date.now()+timeoutMs};sync();say(message);
  j.timer=setTimeout(()=>expire(j),timeoutMs);
  return j;
}
$('open').onclick=$('choose').onclick=()=>$('file').click();
$('close').onclick=()=>{reset();say('照片已关闭。');};
async function load(file){
  if(job||gesture||!file||!supported)return;
  reset();const j=start('load','正在本机读取照片…');let bitmap;
  try{
    if(!file.size||file.size>20*1024*1024)throw new Error('请选择不超过 20 MiB 的照片。');
    const bytes=new Uint8Array(await file.arrayBuffer());if(!active(j))return;
    const [x,y]=header(bytes);
    if(x*y>cap)throw new Error(`本机上限为 ${cap/10000} 万像素，请先缩小副本。`);
    limits(x,y,cap);
    bitmap=await createImageBitmap(new Blob([bytes],{type:bytes[0]===255?'image/jpeg':'image/png'}));
    if(!active(j))return;
    const {width:w,height:h}=bitmap;limits(w,h,cap);
    if(!((w===x&&h===y)||(w===y&&h===x)))throw new Error('解码尺寸不一致。');
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    const decode=canvas.getContext('2d',{willReadFrequently:true});
    decode.drawImage(bitmap,0,0);
    const data=decode.getImageData(0,0,w,h);canvas.width=1;
    for(let i=3;i<data.data.length;i+=4)if(data.data[i]!==255)throw new Error('请将透明照片另存为不透明 PNG 或 JPEG。');
    if(!active(j))return;
    image.width=mask.width=w;image.height=mask.height=h;
    ctx.putImageData(data,0,0);
    source=data;selectionSize=$('size').value=Math.max(8,Math.min(300,Math.round(Math.min(w,h)*.04)));
    finish(j,$('deep')?'「深层去斑」会进一步减淡残斑；轮廓清晰可单独调节，默认关闭。':$('retouch')?'「人像强修」减淡折痕；「残斑精修」在强修后复查小斑与浅折痕。':'密集斑驳的老肖像点「人像强修」，其他照片点「整张试修」或框选。');view(true);
  }catch(e){if(active(j)){reset();finish(j,e instanceof DOMException?'无法解码，请换用完整的 JPEG 或 PNG。':e.message,true);}}
  finally{bitmap?.close();}
}
$('file').onchange=e=>{const file=e.target.files[0];e.target.value='';load(file);};
window.ondragover=e=>e.preventDefault();window.ondrop=e=>{e.preventDefault();if(!source)load(e.dataTransfer.files[0]);else if(!job)say('请先保存结果，再点击更换照片。');};
for(const id of sliders)$(id).oninput=()=>edit();
$('amount').oninput=$('mode').onchange=()=>edit($('mode').value==='deep'?'深层去斑可能减淡痣或纸纹。请用橡皮排除要保留的区域。':$('mode').value==='retouch'?'残斑精修在原人像强修后检查残留痕迹。请避开眼口和细字。':$('mode').value==='patina'?'人像磨损模式会柔化纹理，可能误删眼部高光或发丝。请放大对比。':['clean','line','mixed'].includes($('mode').value)?'可能误删发丝、文字或建筑细线，建议框选划痕后预览。':'去痕设置已变更，请重新预览。');
$('size').oninput=()=>{
  if(tool==='mend')pencilSize=+$('size').value;else selectionSize=+$('size').value;
  $('size').nextElementSibling.value=$('size').value;};
$('preset').onclick=()=>{sliders.forEach((id,i)=>$(id).value=([55,22,15][i]||0));edit('已设置整图增强，点击预览修复。');};
$('zero').onclick=()=>{for(const id of sliders)$(id).value=0;edit('整图调整已关闭。');};
for(const id of ['brush','rect','erase','mend','pan'])$(id).onclick=()=>{
  tool=id;
  $('size').max=id==='mend'?10:800;
  $('size').value=id==='mend'?pencilSize:selectionSize;
  if(id==='mend'){
    // Keep the previous preview as a visual guide only, never as input.
    if(result&&!original)guide=true;
    result=null;original=false;redraw();sync();
    say('放大后沿残痕画细线，再点预览。橙色内会直接补色，可能覆盖细节。');return;
  }
  if(id==='pan'){sync();say('放大后拖动照片，选择画笔可继续编辑。');}
  else edit('请在原图上修改选区。');
};
function draw(s){
  // Draw automatic coverage behind the pencil, including live gestures.
  // Erase in stroke order so later strokes can still refill either layer.
  ink.globalCompositeOperation=s.tool==='erase'?'destination-out':s.tool==='mend'?'source-over':'destination-over';
  ink.fillStyle=ink.strokeStyle=s.tool==='mend'?'#ff6900':'#00e5ce';ink.lineWidth=s.size;ink.lineCap=ink.lineJoin='round';
  const [x,y]=s.points[0], [u,v]=s.points[s.points.length-1];
  if(s.tool==='rect'){ink.fillRect(x,y,u-x,v-y);return;}
  ink.beginPath();ink.arc(x,y,s.size/2,0,2*Math.PI);ink.fill();
  ink.beginPath();ink.moveTo(x,y);for(const p of s.points)ink.lineTo(...p);ink.stroke();
}
function redraw(layer=guide?'mend':'both'){
  ink.clearRect(0,0,image.width,image.height);
  for(const s of strokes){
    if(s.tool==='erase'||layer==='both'||(layer==='mend')===(s.tool==='mend'))draw(s);
  }
}
$('undo').onclick=()=>{strokes.pop();redraw();edit();};
$('clear').onclick=()=>{strokes=[];redraw();edit('选区已清空。');};
function coords(e){const b=mask.getBoundingClientRect();return [Math.round((e.clientX-b.left)*mask.width/b.width),Math.round((e.clientY-b.top)*mask.height/b.height)];}
mask.onpointerdown=e=>{
  if(job||gesture||!source||e.button!==0||!e.isPrimary)return;
  const kind=effectiveTool();
  if(kind!=='pan'&&strokes.length>=80)return say('最多 80 笔，请先撤销或清空。',true);
  mask.setPointerCapture(e.pointerId);
  gesture={id:e.pointerId,tool:kind,size:+$('size').value,points:[coords(e)],x:e.clientX,y:e.clientY};
  if(kind!=='pan')draw(gesture);sync();
};
mask.onpointermove=e=>{
  const s=gesture;if(!s||s.id!==e.pointerId)return;
  if(s.tool==='pan'){dx+=e.clientX-s.x;dy+=e.clientY-s.y;s.x=e.clientX;s.y=e.clientY;view();return;}
  if(s.points.length>=1024)return;
  const p=coords(e);
  if(s.tool==='rect'){s.points[1]=p;redraw();draw(s);}
  else{draw({...s,points:[s.points[s.points.length-1],p]});s.points.push(p);}
};
mask.onpointerup=e=>{
  if(gesture?.id!==e.pointerId)return;
  mask.onpointermove(e);const s=gesture;gesture=null;
  if(s.tool==='pan'){sync();return;}
  strokes.push(s);redraw();sync();
  say(s.points.length>=1024?'单笔达到上限，请检查选区后补画。':'选区已更新。点击预览修复检查效果。');
};
mask.onlostpointercapture=mask.onpointercancel=e=>{if(gesture?.id===e.pointerId){gesture=null;redraw();sync();}};
// A full selection is one undoable stroke; never override exclusions.
function portraitShortcut(mode){
  if(!source||job||gesture||strokes.length)return;
  if(!+$('amount').value)return say(`去痕力度为 0，请调高后再${({patina:'人像强修',retouch:'残斑精修',deep:'深层去斑'})[mode]}。`,true);
  $('mode').value=mode;edit();$('all').click();
}
$('portrait').onclick=()=>portraitShortcut('patina');
for(const id of ['retouch','deep'])if($(id))$(id).onclick=()=>portraitShortcut(id);
$('all').onclick=()=>{
  if(!source||job||gesture||strokes.length)return;
  if(!+$('amount').value)return say('去痕力度为 0，请调高后整张试修。',true);
  strokes.push({tool:'rect',size:1,points:[[0,0],[image.width,image.height]]});
  redraw();$('run').click();
};
$('refocus').onclick=()=>{
  if(!source||job||gesture)return;
  if(!+$('focus').value)$('focus').value=75;
  $('run').click();
};
$('run').onclick=()=>{
  if(!source||job||gesture)return;
  const options=Object.fromEntries(sliders.map(id=>[id,+$(id).value]));options.mode=$('mode').value;options.amount=+$('amount').value;
  const global=sliders.some(id=>options[id]!==0);
  if(!strokes.length&&!global)return say('请点「整张试修」、涂选细痕或设置整图调整。',true);
  if(!global&&!options.amount)return say('去痕力度为 0，请调高后预览。',true);
  edit();const j=start('run','正在本机处理，可随时取消。');
  const w=image.width,h=image.height;
  try{
    const area=new Uint8Array(w*h);
    options.painted=false;
    // Replay both layers separately on the same canvas. Erasing removes
    // both; antialiasing on a full selection must not expand the pencil.
    function readLayer(bit){
      let covered=false;
      for(let row=0;row<h;row+=128){
        const rgba=ink.getImageData(0,row,w,Math.min(128,h-row)).data;
        for(let i=0;i<rgba.length/4;i++)if(rgba[i*4+3]>=128){area[row*w+i]|=bit;covered=true;}
      }
      return covered;
    }
    if(strokes.some(s=>s.tool==='mend')){
      try{redraw('auto');readLayer(1);redraw('mend');options.painted=readLayer(2);}
      finally{redraw();}
    }else if(strokes.length)readLayer(1);
    const worker=j.worker=new Worker('./worker.js',{type:'module'});
    worker.onerror=worker.onmessageerror=()=>{if(active(j))finish(j,'处理组件不可用，请检查网络或更换浏览器。',true);};
    worker.onmessage=({data})=>{
      if(!active(j))return;
      if(data.error)return finish(j,data.error,true);
      if(!data.changed){
        if(options.painted&&options.amount)return finish(j,'未产生变化。请沿细痕涂窄一些，避开边缘后再试。',true);
        if(options.clarity&&!data.clarified&&!options.focus&&!options.tone&&!options.noise&&!options.detail&&!options.warm)
          return finish(j,'轮廓清晰未找到可增强的过渡，未产生变化。原图已保留。',true);
        if(options.focus&&!options.clarity&&!options.tone&&!options.noise&&!options.detail&&!options.warm&&!data.selected)
          return finish(j,'去模糊未产生变化，可能缺少可增强的细节。原图已保留。',true);
        if(data.skippedTone)return finish(j,'明暗范围不适合拉伸，未产生变化。',true);
        if(global&&(!data.selected||!options.amount))return finish(j,'整图调整未产生变化，请加大调整幅度后重试。',true);
        return finish(j,'没有明显变化。请核对选区、痕迹深浅或力度，原图已保留。',true);
      }
      try{
        const output=new ImageData(data.pixels,w,h);
        if(!active(j))return;
        ctx.putImageData(output,0,0);result=output;
        const local=data.automatic?`${data.automatic===w*h?'整张':'选区'}去痕 ${data.local} 像素。${['patina','retouch','deep'].includes(options.mode)&&data.local?'含纹理柔化，不是损伤计数。':''}`:'';
        const pencil=options.painted?`补痕 ${data.mended} 像素。`:'';
        const clarity=options.clarity?`整图轮廓清晰 ${options.clarity}：${data.clarified} 像素。`:'';
        finish(j,`共修改 ${data.changed} 像素。${options.focus?`整图去模糊强度 ${options.focus}。`:''}${local}${clarity}${pencil}${data.skippedTone?'已跳过明暗拉伸。':''}可移动对比，用补痕笔补残痕，或用画笔编辑。`);
      }catch{result=null;finish(j,'无法显示结果，请使用较小的照片。',true);}
    };
    worker.postMessage({source:source.data,w,h,mask:area,options},[area.buffer]);
  }catch{finish(j,'无法启动修复，请缩小照片或更新浏览器。',true);}
};
$('cancel').onclick=()=>{if(job?.kind==='run')finish(job,'已取消，可以重新预览。');};
$('compare').onclick=()=>{
  if(!result||job)return;
  original=!original;ctx.putImageData(original?source:result,0,0);sync();
  say(original?'正在查看原图。切回修复图即可下载。':'正在查看修复图。');
};
$('save').onclick=()=>{
  if(!result||original||job||gesture)return;
  const j=start('save','正在生成原尺寸 PNG…');
  try{image.toBlob(blob=>{
    if(!active(j))return;
    if(!blob?.size)return finish(j,'导出失败，请重试。',true);
    try{
      const a=document.createElement('a'),url=URL.createObjectURL(blob);
      a.href=url;a.download='i41-restored.png';
      if(!active(j)){URL.revokeObjectURL(url);return;}
      if(lastDownload)URL.revokeObjectURL(lastDownload);
      lastDownload=url;a.click();
      setTimeout(()=>{if(lastDownload===url){URL.revokeObjectURL(url);lastDownload=null;}},30000);
      finish(j,'已请求下载，请检查浏览器下载记录。');
    }catch{finish(j,'无法开始下载，请检查浏览器设置。',true);}
  },'image/png');}catch{finish(j,'导出失败，请重试。',true);}
};
$('limit').textContent=supported?`JPEG / 不透明 PNG · 20 MiB 以内 · 本机最多 ${cap/10000} 万像素 · 长边 ≤ 5000 像素`:'浏览器缺少本地处理能力，请更新浏览器。';
reset();
