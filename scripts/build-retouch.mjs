// Assemble only these reviewed static files. Refuse an existing directory.
import {mkdir,copyFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
const parent=process.argv[2];if(!parent)throw Error('Pass an existing private output parent');
const dir=resolve(parent,'studio-retouch');await mkdir(dir,{mode:0o700});
for(const name of ['index.html','app.js','worker.js','core.js','local.js','residual.js','style.css','LICENSE.txt']){
  const folder=name==='index.html'?'studio-retouch':'studio';
  await copyFile(new URL(`../${folder}/${name}`,import.meta.url),join(dir,name));
}
