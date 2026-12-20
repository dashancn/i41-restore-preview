// Offline only. All static GETs are fulfilled from this fixed allowlist.
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';
import {chromium} from 'playwright-core';
const [root,input]=process.argv.slice(2);assert.ok(root,'pass built studio-retouch directory');
const out=mkdtempSync(join(tmpdir(),'retouch-ui-'));
const base='https://private.invalid/studio-retouch/';
const names=new Set(['index.html','style.css','app.js','core.js','local.js','residual.js','worker.js']);
const browser=await chromium.launch({executablePath:chromium.executablePath(),args:['--disable-gpu','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
try{
  const ctx=await browser.newContext({offline:true,serviceWorkers:'block',viewport:{width:1280,height:900}});
  const faults=[];
  await ctx.route('**/*',route=>{
    const req=route.request(),url=req.url(),file=url.slice(base.length)||'index.html';
    if(!url.startsWith(base)||req.method()!=='GET'||!names.has(file)){faults.push(url);return route.abort();}
    return route.fulfill({path:resolve(root,file)});
  });
  const page=await ctx.newPage();page.on('pageerror',e=>faults.push(e.message));
  page.on('console',m=>{if(m.type()==='error')faults.push(m.text());});
  const $=id=>page.locator('#'+id);await page.goto(base);
  assert.equal(await $('retouch').isVisible(),true,'missing residual shortcut');
  const fixture=input||{name:'synthetic.png',mimeType:'image/png',buffer:Buffer.from(await page.evaluate(()=>{
    const c=document.createElement('canvas');c.width=128;c.height=96;const g=c.getContext('2d');
    g.fillStyle='#888';g.fillRect(0,0,128,96);
    for(let y=34;y<=46;y++)for(let x=34;x<=46;x++){const v=136-Math.round(32*Math.max(0,1-((x-40)**2+(y-40)**2)/22));g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1);}
    return c.toDataURL().split(',')[1];
  }),'base64')};
  for(const [button,mode] of [['portrait','patina'],['retouch','retouch']]){
    await $('file').setInputFiles(fixture);await page.waitForSelector('#run:enabled');
    assert.equal(await $('mode').inputValue(),'clean');
    const range=async(id,v)=>$(id).evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));},v);
    await range('amount','0');await $(button).click();assert.equal(await $('mode').inputValue(),'clean');assert.match(await $('status').innerText(),/0/);
    await range('amount','82');await $(button).click();await page.waitForSelector('#run:enabled',{timeout:31000});assert.ok(await $('save').isEnabled(),await $('status').innerText());
    assert.equal(await $('mode').inputValue(),mode);assert.equal(await $('amount').inputValue(),'82');assert.equal(await $('retouch').isDisabled(),true);
    await $('compare').click();assert.equal(await $('save').isDisabled(),true);await $('compare').click();
    const pending=page.waitForEvent('download');await $('save').click();const path=join(out,mode+'.png');await (await pending).saveAs(path);
    assert.ok(await page.evaluate(async data=>{
      const img=await createImageBitmap(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))]));const c=document.createElement('canvas');c.width=img.width;c.height=img.height;
      const g=c.getContext('2d');g.drawImage(img,0,0);img.close();const preview=document.querySelector('#image');
      if(c.width!==preview.width||c.height!==preview.height)return false;
      const a=g.getImageData(0,0,c.width,c.height).data,b=preview.getContext('2d').getImageData(0,0,c.width,c.height).data;
      return a.every((v,i)=>v===b[i]);
    },readFileSync(path).toString('base64')));
    await $('undo').click();assert.equal(await $('save').isDisabled(),true);assert.equal(await $('retouch').isEnabled(),true);
  }

  if(process.env.STRESS==='1'){
    // Exercise the real decode/selection/worker/deadline at each documented
    // ceiling. Set capability hints explicitly; these are not device timings.
    await page.addInitScript(()=>{
        Object.defineProperty(navigator,'deviceMemory',{get:()=>location.hash==='#large'?8:4});
        Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8});
      });
    for(const [w,h,mem] of [[2000,2000,4],[4000,2500,8]]){
      await page.goto(base+(mem===8?'#large':'#small'));await page.reload();
      const bytes=await page.evaluate(([w,h])=>{
        const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');const image=ctx.createImageData(w,h);let state=123456;
        for(let i=0;i<w*h;i++){
          state=(Math.imul(state,1664525)+1013904223)>>>0;
          const val=80+((state>>>24)&63)+Math.floor(i%w/64)%32;
          image.data.set([val,val,val,255],i*4);
        }
        ctx.putImageData(image,0,0);return c.toDataURL().split(',')[1];
      },[w,h]);
      await $('file').setInputFiles({name:'stress.png',mimeType:'image/png',buffer:Buffer.from(bytes,'base64')});await page.locator('#open:enabled').waitFor({state:'attached'});
      assert.ok(await $('run').isEnabled(),`${w}x${h}: ${bytes.length} base64 chars, ${await $('status').innerText()}`);
      const start=performance.now();await $('retouch').click();await page.waitForSelector('#run:enabled',{timeout:31500});
      const elapsed=performance.now()-start,status=await $('status').innerText();console.log(JSON.stringify({w,h,elapsed_ms:Math.round(elapsed),status}));
      assert.ok(await $('save').isEnabled(),status);assert.ok(elapsed<30000);
    }
  }
  assert.deepEqual(faults,[]);console.log(JSON.stringify({exports:out,faults}));
}finally{await browser.close();}
