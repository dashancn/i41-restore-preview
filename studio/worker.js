import {restore} from './core.js';
self.onmessage=({data:{source,w,h,mask,options}})=>{
  try{
    const result=restore(source,w,h,mask,options);
    self.postMessage(result,[result.pixels.buffer]);
  }catch(error){self.postMessage({error:error.message});}
};
