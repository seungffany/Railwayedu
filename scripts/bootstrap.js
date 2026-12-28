// Resolve only known categories and trains; all URLs remain GitHub project-relative.
(() => {
 const q=new URLSearchParams(location.search),metro=location.pathname.endsWith("metro.html");
 const category=metro?0:Number(q.get("category"))===1?1:2,allowed=[[2,4,7,100],[1,0,3,4],[7,2,5,6]],defaults=[7,0,2];
 const id=Number(q.get("train")||defaults[category]);window.railStart={category,train:allowed[category].includes(id)?id:defaults[category]};
 const pending=new Map,known=new Set(["sancheon","diesel","blue","tgvm","brocken"]);
 window.railGetModel=function(name){
   if(!known.has(name))return Promise.reject(new Error("Unknown train model"));
   if(!pending.has(name))pending.set(name,(async()=>{
     let response=await fetch("assets/models/"+name+".glb.gz");if(!response.ok)throw Error("Model HTTP "+response.status);
     let bytes=new Uint8Array(await response.arrayBuffer());if(bytes[0]===31&&bytes[1]===139){
       try{if(typeof DecompressionStream!=="function")throw Error("gzip fallback");bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}
       catch(e){bytes=window.railInflate(bytes);}
     }
     if(bytes[0]!==103||bytes[1]!==108||bytes[2]!==84||bytes[3]!==70)throw Error("Invalid GLB");
     return bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
   })().catch(err=>{pending.delete(name);throw err}));
   return pending.get(name);
 };
})();