import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,readdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
test('separately assembled entries contain their static import closure and only their own controls',()=>{
  const parent=mkdtempSync(join(tmpdir(),'studio-build-'));
  try{
    for(const entry of ['studio','studio-retouch','studio-refine']){
      const v10=entry==='studio-refine',root=entry==='studio'?entry:join(parent,entry);
      if(entry!=='studio')execFileSync(process.execPath,[`scripts/build-${entry.slice(7)}.mjs`,parent]);
      const files=readdirSync(root),text=name=>readFileSync(join(root,name),'utf8'),html=text('index.html');
      assert.match(html,/<option value="clean">/);
      for(const id of ['retouch','deep','clarity'])assert.equal(html.includes(`id="${id}"`),id==='retouch'?entry!=='studio':v10);
      for(const name of ['blemish.js','clarity.js'])assert.equal(files.includes(name),v10);
      for(const file of files.filter(f=>f.endsWith('.js')))for(const [,name] of text(file).matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert.ok(files.includes(name),`${entry}/${file} missing ${name}`);
    }
  }finally{rmSync(parent,{recursive:true,force:true});}
});
