import {restore} from './core.js';
import {reduceBlemishes} from './blemish.js';
import {recoverClarity} from './clarity.js';
const stages={reduceBlemishes,recoverClarity};
self.onmessage=({data:{source,w,h,mask,options}})=>{
  try{
    const result=restore(source,w,h,mask,options,stages);
    self.postMessage(result,[result.pixels.buffer]);
  }catch(error){self.postMessage({error:error.message});}
};
