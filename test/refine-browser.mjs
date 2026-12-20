// Offline assembled-entry smoke, decoded PNG parity, and optional device ceiling tests.
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';
import {chromium} from 'playwright-core';
import {restore} from '../studio/core.js';
import {reduceBlemishes} from '../studio-refine/blemish.js';
import {recoverClarity} from '../studio-refine/clarity.js';
import {fixture} from './blemish-fixture.mjs';
process.umask(0o077);
const [root,input]=process.argv.slice(2);assert.ok(root,'pass assembled studio-refine directory');
const out=mkdtempSync(join(tmpdir(),'refine-ui-')),base='https://private.invalid/studio-refine/';
const files=new Set(['index.html','style.css','app.js','core.js','local.js','residual.js','worker.js','blemish.js','clarity.js']);
const browser=await chromium.launch({executablePath:chromium.executablePath(),args:['--disable-gpu','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
try{
  const ctx=await browser.newContext({offline:true,serviceWorkers:'block',viewport:{width:1280,height:900}}),faults=[];
  await ctx.route('**/*',route=>{const url=route.request().url(),name=url.slice(base.length)||'index.html';
    if(!url.startsWith(base)||!files.has(name)||route.request().method()!=='GET'){faults.push(url);return route.abort();}
    return route.fulfill({path:resolve(root,name)});
  });
  const page=await ctx.newPage();page.on('pageerror',e=>faults.push(e.message));page.on('console',m=>{if(m.type()==='error')faults.push(m.text());});
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'deviceMemory',{get:()=>location.hash==='#large'?8:4});
    Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8});
    if(location.hash==='#unsupported')window.Worker=undefined;
  });
  const $=id=>page.locator('#'+id),status=()=>$('status').innerText();
  const range=(id,v)=>$(id).evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));},v);
  const run=async(id='run',changed=true)=>{await $(id).click();await page.waitForSelector('#run:enabled',{timeout:31500});assert.equal(await $('save').isEnabled(),changed,await status());};
  const preview=()=>$('image').evaluate(c=>c.toDataURL().split(',')[1]);
  const rgba=async png=>new Uint8ClampedArray(Buffer.from(await page.evaluate(async b=>{
    const im=await createImageBitmap(new Blob([Uint8Array.from(atob(b),v=>v.charCodeAt(0))]));
    const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);im.close();
    const a=g.getImageData(0,0,c.width,c.height).data,parts=[];
    for(let i=0;i<a.length;i+=16384)parts.push(String.fromCharCode(...a.subarray(i,i+16384)));return btoa(parts.join(''));
  },png),'base64'));
  const payload=b64=>({name:'sample.png',mimeType:'image/png',buffer:Buffer.from(b64,'base64')});
  async function download(name,expected){const p=page.waitForEvent('download');await $('save').click();const file=join(out,name+'.png');await (await p).saveAs(file);
    assert.ok(Buffer.from(await rgba(readFileSync(file).toString('base64'))).equals(Buffer.from(expected)),name+' decoded PNG differs');}
  const load=async file=>{await $('file').setInputFiles(file);await page.waitForSelector('#run:enabled');};
  await page.goto(base);
  const {dirty,w,h}=fixture(); // Include a known blurred edge alongside the finite-support spots.
  const tile=await page.evaluate(([w,h,b])=>{const c=document.createElement('canvas');c.width=w+64;c.height=h;const g=c.getContext('2d'),img=g.createImageData(c.width,h);
    const a=Uint8Array.from(atob(b),v=>v.charCodeAt(0));
    for(let y=0;y<h;y++){
      img.data.set(a.subarray(y*w*4,(y+1)*w*4),y*c.width*4);
      for(let x=w;x<c.width;x++){const j=4*(y*c.width+x),v=64+Math.round(128/(1+Math.exp(-(x-w-32)/1.3)));img.data.fill(v,j,j+3);img.data[j+3]=255;}
    }
    g.putImageData(img,0,0);return c.toDataURL().split(',')[1];},[w,h,Buffer.from(dirty).toString('base64')]);
  const uniform=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=32;
    const g=c.getContext('2d');g.fillStyle='rgb(100,100,100)';g.fillRect(0,0,32,32);return c.toDataURL().split(',')[1];});
  function changes(a,b){let n=0;for(let j=0;j<a.length;j+=4)if(a[j]!==b[j]||a[j+1]!==b[j+1]||a[j+2]!==b[j+2])n++;return n;}
  for(const [name,file] of [['synthetic',payload(tile)],['uniform',payload(uniform)],...(input?[['photo',input]]:[])]){
    await load(file);assert.equal(await $('mode').inputValue(),'clean');assert.equal(await $('clarity').inputValue(),'0');
    assert.ok(await $('clarity').isVisible());const [w,h]=await $('image').evaluate(c=>[c.width,c.height]);
    const src=await rgba(await preview()),all=new Uint8Array(w*h).fill(1);
    const v9=restore(src,w,h,all,{mode:'retouch'}).pixels,deep=v9.slice();reduceBlemishes(deep,w,h,{source:src});
    const sharp=recoverClarity(deep,w,h,{guide:src,strength:70}),global=recoverClarity(src,w,h,{guide:src,strength:70});
    const clarified=changes(sharp,deep),local=changes(deep,src);
    if(name==='synthetic')assert.ok(changes(v9,src)>0 && changes(deep,v9)>0 && clarified>0 && changes(global,src)>0);
    if(name==='uniform')assert.equal(changes(v9,src)+local+clarified+changes(global,src),0);
    async function check(label,pixels,{id='run',localCount,clarityCount}={}){
      const changed=changes(pixels,src);await run(id,changed>0);const msg=await status();
      if(changed){
        assert.ok(msg.includes(`共修改 ${changed} 像素。`),msg);
        if(localCount!==undefined)assert.ok(msg.includes(`整张去痕 ${localCount} 像素。`),msg);
        if(clarityCount!==undefined)assert.ok(msg.includes(`整图轮廓清晰 70：${clarityCount} 像素。`),msg);
        await download(name+'-'+label,pixels);
      }else{
        assert.match(msg,/未产生变化|没有明显变化/);
        assert.ok(Buffer.from(await rgba(await preview())).equals(Buffer.from(src)),label+' no-change preview differs');
      }
    }
    await range('amount',0);await $('deep').click();assert.equal(await $('mode').inputValue(),'clean');assert.match(await status(),/0/);
    await range('amount',82);await check('v9',v9,{id:'retouch',localCount:changes(v9,src)});
    await $('mode').selectOption('deep');assert.ok(await $('deep').isDisabled());await check('deep0',deep,{localCount:local});
    await range('clarity',70);assert.ok(await $('save').isDisabled());await check('deep70',sharp,{localCount:local,clarityCount:clarified});
    await range('clarity',0);await check('back0',deep,{localCount:local});
    await $('clear').click();await range('clarity',70);await check('global',global,{clarityCount:changes(global,src)});
  }
  // Preserve explicit settings on the shortcut, then erase a soft spot.
  await load(payload(tile));await range('amount',67);await range('clarity',70);
  await run('deep');assert.equal(await $('clarity').inputValue(),'70');assert.equal(await $('amount').inputValue(),'67');
  await range('clarity',0);await $('erase').click();await range('size',28);
  const canvas=$('mask');await canvas.scrollIntoViewIfNeeded();const box=await canvas.boundingBox();
  const [width,height]=await canvas.evaluate(c=>[c.width,c.height]);
  await canvas.click({position:{x:box.width*35/width,y:box.height*38/height}});
  const src=await rgba(tile),layer=await rgba(await canvas.evaluate(c=>c.toDataURL().split(',')[1]));
  const area=Uint8Array.from({length:width*height},(_,i)=>Number(layer[4*i+3]>=128));assert.ok(area.includes(0)&&area.includes(1));
  assert.ok(await $('deep').isDisabled());assert.ok(await $('clarity').isVisible());
  const local=restore(src,width,height,area,{mode:'deep',amount:67},{reduceBlemishes});
  await run();await download('exclusion',local.pixels);
  for(let j=0;j<src.length;j++)if(!area[j>>2])assert.equal(local.pixels[j],src[j]);
  // The previous preview is a guide, so the visible layer now contains pencil ink only.
  await $('mend').click();await canvas.scrollIntoViewIfNeeded();const penBox=await canvas.boundingBox();
  const move=x=>page.mouse.move(penBox.x+penBox.width*x/width,penBox.y+penBox.height*78/height,{steps:8});
  await move(74);await page.mouse.down();await move(86);await page.mouse.up();
  const pen=await rgba(await canvas.evaluate(c=>c.toDataURL().split(',')[1]));
  const painted=area.map((bit,i)=>bit|(pen[4*i+3]>=128?2:0));
  for(const x of [74,80,86])assert.ok(painted[78*width+x]&2,'missing pencil stroke');
  const combined=restore(src,width,height,painted,{mode:'deep',amount:67,clarity:70,painted:true},{reduceBlemishes,recoverClarity});
  assert.ok(combined.mended>0 && combined.clarified>0);
  await range('clarity',70);assert.ok(await $('deep').isDisabled());await run();const msg=await status();
  assert.ok(msg.includes(`补痕 ${combined.mended} 像素。`) && msg.includes(`整图轮廓清晰 70：${combined.clarified} 像素。`),msg);
  await download('exclusion-pencil-clarity',combined.pixels);
  await $('zero').click();assert.equal(await $('clarity').inputValue(),'0');assert.equal(await $('amount').inputValue(),'67');
  if(process.env.STRESS==='1')for(const [w,h,hash] of [[2000,2000,'small'],[4000,2500,'large']]){
    await page.goto(base+'#'+hash);await page.reload();
    const b=await page.evaluate(async([w,h,tile])=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
      const im=await createImageBitmap(new Blob([Uint8Array.from(atob(tile),v=>v.charCodeAt(0))]));g.fillStyle=g.createPattern(im,'repeat');g.fillRect(0,0,w,h);im.close();return c.toDataURL().split(',')[1];},[w,h,tile]);
    const start=performance.now();await load(payload(b));await range('clarity',70);const t=performance.now();await run('deep');const end=performance.now(),msg=await status();
    assert.match(msg,/整图轮廓清晰 70：[1-9]/);assert.ok(end-t<30000);console.log(JSON.stringify({w,h,decodeAndSetupMs:Math.round(t-start),clickToPreviewMs:Math.round(end-t),msg}));
  }
  const transparent=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=32;return c.toDataURL().split(',')[1];});
  await $('file').setInputFiles(payload(transparent));await $('status').filter({hasText:'透明'}).waitFor();assert.ok(await $('run').isDisabled());
  await page.goto(base+'#unsupported');await page.reload();assert.ok(await $('open').isDisabled());assert.match(await $('limit').innerText(),/缺少/);
  assert.deepEqual(faults,[]);console.log(JSON.stringify({exports:out,faults}));
}finally{await browser.close();}
