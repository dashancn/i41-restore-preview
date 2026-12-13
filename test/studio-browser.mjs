import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
const live=process.argv.includes('--live'), base=live?'https://dashancn.github.io/i41-restore-preview/studio-detail/':'https://studio.invalid/i41-restore-preview/studio-detail/';
const files=readdirSync('studio'), dir=mkdtempSync(tmpdir()+'/studio-check-');
console.log({dir,live});
const browser=await chromium.launch({executablePath:chromium.executablePath(),args:['--disable-gpu']});
try{
 for(const mobile of [false,true]){
 const page=await browser.newPage({viewport:mobile?{width:375,height:812}:{width:1320,height:900},hasTouch:mobile,isMobile:mobile,serviceWorkers:'block'});
 const issues=[],requests=[];page.on('console',m=>{if(m.type()==='error')issues.push(m.text());});page.on('pageerror',e=>issues.push(e.message));
 await page.route('**/*',async route=>{
  const req=route.request(),url=req.url(),name=url.slice(base.length)||'index.html';
  if(!url.startsWith(base)||!files.includes(name)||req.method()!=='GET'){issues.push('unexpected request');return route.abort();}
  requests.push(name);
  if(live)return route.continue();
  return route.fulfill({path:'studio/'+name});
 });
 page.setDefaultTimeout(10000);
 if(!live&&!mobile)await page.addInitScript(()=>{delete Array.prototype.at;});
 await page.goto(base);const $=id=>page.locator('#'+id);
 const shot=name=>page.screenshot({path:`${dir}/ui-${name}-${mobile}.png`,fullPage:true});
 const fit=async()=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 const fixture=await page.evaluate(async()=>{
  const c=document.createElement('canvas');c.width=400;c.height=320;const g=c.getContext('2d');g.fillStyle='#646464';g.fillRect(0,0,400,320);g.fillStyle='#eee';g.fillRect(200,10,2,300);
  g.fillStyle='#404040';g.fillRect(70,10,1,300);return c.toDataURL().split(',')[1];
 });
 await shot('empty');await fit();
 const load=async input=>{await $('file').setInputFiles(input);await page.waitForSelector('#run:enabled');};
 const run=async()=>{await $('run').click();await page.waitForSelector('#save:enabled',{timeout:35000});};
 const exportFile=async (name,maskPNG)=>{const d=page.waitForEvent('download');await $('save').click();const dl=await d;await dl.saveAs(`${dir}/${name}-${mobile}.png`);assert.equal(dl.suggestedFilename(),'i41-restored.png');
  if(name==='scratch'||name==='exclude'){
   const decoded=await page.evaluate(async ([data,mask,original])=>{
    const read=async data=>{
     const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
     const bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
     const c=document.createElement('canvas');c.width=bitmap.width;c.height=bitmap.height;
     const g=c.getContext('2d');g.drawImage(bitmap,0,0);bitmap.close();
     return g.getImageData(0,0,c.width,c.height);
    };
    const result=await read(data),at=(x,y)=>result.data[4*(y*result.width+x)];
    if(mask){
     const area=await read(mask),src=await read(original);let excluded=0;
     for(let j=0;j<src.data.length;j+=4)if(area.data[j+3]<128){
      excluded++;
      for(let k=j;k<j+4;k++)if(result.data[k]!==src.data[k])throw Error('Excluded pixel changed');
     }
     if(!excluded)throw Error('Missing exclusion');
    }
    return [result.width,result.height,at(200,160),at(200,30),at(70,160)];
   },[readFileSync(`${dir}/${name}-${mobile}.png`).toString('base64'),maskPNG,fixture]);
   assert.deepEqual(decoded,name==='exclude'?[400,320,238,125,94]:[400,320,125,238,64]);
  }
 };
 await load({name:'private.png',mimeType:'image/png',buffer:Buffer.from(fixture,'base64')});
 await $('run').click();assert.match(await $('status').textContent(),/涂|调/);
 const pair=()=>page.evaluate(()=>{const g=document.getElementById('image').getContext('2d');return [160,30].map(y=>g.getImageData(200,y,1,1).data[0]);});
 assert.equal(await $('all').count(),1);
 assert.equal(await page.locator('#mode option[value=line]').count(),1);
 assert.equal(await page.locator('#mode option[value=mixed]').count(),1);
 await $('amount').press('Home');await $('all').click();assert.ok(await $('undo').isDisabled());
 await $('amount').press('End');await load({name:'private.png',mimeType:'image/png',buffer:Buffer.from(fixture,'base64')});
 const whole=async()=>{await $('all').click();await page.waitForSelector('#save:enabled',{timeout:35000});};
 await whole();assert.deepEqual(await pair(),[125,125]);assert.match(await $('status').textContent(),/整张/);
 assert.ok(await $('all').isDisabled());await $('erase').click();
 await $('mask').scrollIntoViewIfNeeded();await $('mask').click();await run();
 assert.deepEqual(await pair(),[238,125]);
 await $('mode').selectOption('mixed');assert.ok(await $('save').isDisabled());
 assert.match(await $('status').textContent(),/误删/);
 const exclusion=await $('mask').evaluate(c=>c.toDataURL().split(',')[1]);
 await run();await exportFile('exclude',exclusion);assert.deepEqual(await pair(),[238,125]);
 await $('undo').click();await $('amount').press('End');await run();assert.deepEqual(await pair(),[100,100]);
 await $('amount').press('Home');assert.ok(await $('save').isDisabled());
 await $('undo').click();assert.ok(await $('all').isEnabled());
 await load({name:'private.png',mimeType:'image/png',buffer:Buffer.from(fixture,'base64')});
 assert.equal(await $('amount').inputValue(),'82');
 const point=async()=>{const r=await $('mask').boundingBox();return [r.x+r.width/2,r.y+r.height/2];};
 if(!mobile){
   const [x,y]=await point();await page.mouse.move(x,y);await page.mouse.down();
   const {width}=await $('mask').boundingBox();await page.mouse.move(x+width/4,y);
   assert.deepEqual(issues,[]);
   assert.equal(await $('mask').evaluate(c=>c.getContext('2d').getImageData(250,160,1,1).data[3]),255);
   await $('mask').dispatchEvent('pointerup',{pointerId:4321});assert.ok(await $('run').isDisabled());
   await $('mask').dispatchEvent('pointercancel',{pointerId:1});await page.mouse.up();assert.ok(await $('undo').isDisabled());
 }
 if(mobile){
  // Let layout and scroll anchoring settle after opening the photo before measuring the tap.
  await page.evaluate(async()=>{
   await document.fonts.ready;
   window.scrollTo(0,0);
   await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())));
  });
  await $('mask').tap();
 }else await $('mask').click();
 assert.equal(await $('mask').evaluate(c=>c.getContext('2d').getImageData(200,160,1,1).data[3]),255);
 await run();await fit();assert.notEqual(await page.locator('.actions').evaluate(e=>getComputedStyle(e).position),'sticky');
 const pressed=()=>page.locator('button[aria-pressed=true]').evaluateAll(buttons=>buttons.map(b=>b.id));
 assert.deepEqual(await pressed(),['pan']);assert.match(await $('status').textContent(),/移动.*画笔.*编辑/);
 await shot('result');await exportFile('scratch');
 const sample=pair;
 const after=await sample();assert.ok(after[0]<130&&after[1]===238);
 await $('compare').click();assert.deepEqual(await sample(),[238,238]);await $('compare').click();assert.deepEqual(await sample(),after);
 // The center scratch still repairs when the only global adjustment is skipped.
 await $('tone').press('End');assert.equal(await $('tone').inputValue(),'100');await run();
 const mixed=await $('status').textContent();
 assert.deepEqual(await sample(),after);assert.match(mixed,/已跳过明暗拉伸/);
 assert.doesNotMatch(mixed,/已应用整图设置/);
 assert.match(mixed,/共修改 ([1-9]\d*) 像素。选区去痕 \1 像素。/);
 await $('undo').click();assert.ok(await $('save').isDisabled());assert.deepEqual(await pressed(),['brush']);
 await $('preset').click();await run();
 await $('plus').click();await $('pan').click();assert.ok(await $('save').isEnabled());await $('fit').click();
 await $('warm').press('ArrowRight');assert.ok(await $('save').isDisabled());
 const flat=await page.evaluate(()=>{
  const c=document.createElement('canvas'),g=c.getContext('2d');g.fillStyle='#646464';g.fillRect(0,0,c.width,c.height);return c.toDataURL().split(',')[1];
 });
 await load({name:'flat.png',mimeType:'image/png',buffer:Buffer.from(flat,'base64')});
 const noChange=async()=>{
  await $('run').click();await page.waitForSelector('#run:enabled');
  assert.ok(await $('save').isDisabled());return $('status').textContent();
 };
 await $('warm').press('ArrowRight');assert.equal(await $('warm').inputValue(),'1');
 const message=await noChange();assert.match(message,/整图.*未产生变化.*加大/);assert.doesNotMatch(message,/细痕|选区/);
 await $('tone').press('End');assert.match(await noChange(),/明暗范围不适合拉伸/);
 await $('file').setInputFiles({name:'bad.png',mimeType:'image/png',buffer:Buffer.from('invalid')});
 await page.waitForSelector('#open:enabled');assert.match(await $('status').textContent(),/JPEG/);assert.ok(await $('save').isDisabled());assert.ok(await $('run').isDisabled());
 if(!mobile&&process.env.TRIAL){
  const real=id=>process.env.TRIAL+'/inputs/'+id+'.jpg';
  await load(real('151356-web'));await $('tone').press('End');await run();await shot('portrait');await exportFile('portrait');
  await load(real('160087-print'));await $('rect').click();
  const box=await $('mask').boundingBox();const xy=(x,y)=>[box.x+box.width*x/2589,box.y+box.height*y/3400];
  await page.mouse.move(...xy(540,550));await page.mouse.down();await page.mouse.move(...xy(810,850),{steps:10});await page.mouse.up();
  await run();console.log(await $('status').textContent());await exportFile('studio');await shot('studio');
   await $('clear').click();await whole();await exportFile('whole');await shot('whole');
  await $('mode').selectOption('line');assert.ok(await $('save').isDisabled());
  await run();await exportFile('track');
  await $('mode').selectOption('mixed');assert.ok(await $('save').isDisabled());
  await run();await exportFile('mixed');await shot('mixed');
  await $('compare').click();const original=await $('image').evaluate(c=>c.toDataURL().split(',')[1]);
  const {writeFileSync}=await import('node:fs');writeFileSync(dir+'/decoded.png',Buffer.from(original,'base64'));
 }
 if(!live){
  await $('save').evaluate(()=>{HTMLCanvasElement.prototype.toBlob=cb=>cb(null);});
  await load({name:'test.png',mimeType:'image/png',buffer:Buffer.from(fixture,'base64')});await $('preset').click();await run();await $('save').click();assert.match(await $('status').textContent(),/导出失败/);assert.ok(await $('save').isEnabled());
  await page.evaluate(()=>{
   window.late=[];window.nativeWorker=window.Worker;
   window.Worker=class{postMessage(){window.late.push(this.onmessage);}terminate(){}};
  });
  await load({name:'test.png',mimeType:'image/png',buffer:Buffer.from(fixture,'base64')});await $('preset').click();await $('run').click();await $('cancel').click();assert.ok(await $('run').isEnabled());assert.ok(await $('save').isDisabled());
  await page.evaluate(()=>{
   const native=window.setTimeout;
   window.setTimeout=(fn,ms,...args)=>native(fn,ms===30000?20:ms,...args);
   window.restoreTimer=()=>{window.setTimeout=native;};
  });
  await $('run').click();await $('status').filter({hasText:'超时'}).waitFor();
  await page.evaluate(()=>{window.restoreTimer();window.Worker=window.nativeWorker;});
  await run();const latest=await $('status').textContent(),current=await sample();assert.notDeepEqual(current,[0,0]);
  assert.equal(await page.evaluate(()=>{for(const callback of window.late)callback({data:{changed:1,pixels:new Uint8ClampedArray(400*320*4)}});return window.late.length;}),2);
  assert.deepEqual(await sample(),current);assert.equal(await $('status').textContent(),latest);assert.ok(await $('save').isEnabled());
 }
 if(!live&&!mobile)for(const clock of ['monotonic','wall']){
  await page.reload();
  // Hold the timeout back and advance just one clock before delivering each result.
  await page.evaluate(clock=>{
   const timer=window.setTimeout,now=performance.now.bind(performance),wall=Date.now;
   window.setTimeout=(fn,ms,...args)=>timer(fn,ms===30000?600000:ms,...args);
   let offset=0;
   if(clock==='monotonic')performance.now=()=>now()+offset;
   else Date.now=()=>wall()+offset;
   const decode=window.createImageBitmap,Worker=window.Worker;
   window.createImageBitmap=async blob=>{
    window.createImageBitmap=decode;
    const bitmap=window.decoded=await decode(blob);offset+=30001;return bitmap;
   };
   window.Worker=class{
    postMessage({w,h}){
     window.Worker=Worker;
     queueMicrotask(()=>{offset+=30001;this.onmessage({data:{changed:1,pixels:new Uint8ClampedArray(w*h*4)}});});
    }
    terminate(){window.terminated=true;}
   };
   const image=document.querySelector('#image');
   image.toBlob=cb=>{
    delete image.toBlob;
    queueMicrotask(()=>{offset+=30001;cb(new Blob(['late'],{type:'image/png'}));});
   };
   window.downloads=0;HTMLAnchorElement.prototype.click=()=>{window.downloads++;};
  },clock);
  const input={name:'deadline.png',mimeType:'image/png',buffer:Buffer.from(fixture,'base64')};
  const timedOut=async()=>/超时/.test(await $('status').textContent());
  await $('file').setInputFiles(input);
  await page.waitForSelector('#file:enabled',{state:'attached'});
  const decode={timeout:await timedOut(),closed:await page.evaluate(()=>window.decoded.width===0),
   empty:await $('image').evaluate(c=>c.width===1&&c.height===1),runDisabled:await $('run').isDisabled()};
  await load(input);await $('preset').click();const before=await sample();
  await $('run').click();await page.waitForSelector('#run:enabled');
  const worker={timeout:await timedOut(),terminated:await page.evaluate(()=>window.terminated),
   pixels:await sample(),saveDisabled:await $('save').isDisabled()};
  await run();const preview=await sample();
  await $('save').click();await page.waitForSelector('#save:enabled');
  const save={timeout:await timedOut(),downloads:await page.evaluate(()=>window.downloads),pixels:await sample()};
  assert.deepEqual({decode,worker,save},{
   decode:{timeout:true,closed:true,empty:true,runDisabled:true},
   worker:{timeout:true,terminated:true,pixels:before,saveDisabled:true},
   save:{timeout:true,downloads:0,pixels:preview}
  },clock+' deadline before timer dispatch');
  await $('save').click();await page.waitForSelector('#save:enabled');
  assert.equal(await page.evaluate(()=>window.downloads),1);
 }
 console.log({mobile,requests,issues});assert.deepEqual(issues,[]);await page.close();
 }
}finally{await browser.close();}
