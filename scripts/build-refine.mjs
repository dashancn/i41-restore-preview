// Only this entry's worker imports the opt-in modules. Never copy the tree.
import {mkdir,copyFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
const parent=process.argv[2];if(!parent)throw Error('Pass an existing private output parent');
const dir=resolve(parent,'studio-refine');await mkdir(dir,{mode:0o700});
for(const [folder,names] of Object.entries({
  studio:['app.js','core.js','local.js','residual.js','style.css','LICENSE.txt'],
  'studio-refine':['index.html','worker.js','blemish.js','clarity.js']
}))for(const name of names)await copyFile(new URL(`../${folder}/${name}`,import.meta.url),join(dir,name));
