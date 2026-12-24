// Cache only public IBM Plex font files referenced by the actual built styles.
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const cache=process.env.FONT_CACHE;if(!cache)throw Error('FONT_CACHE required');
 const urls=new Set();
 for(const dir of process.argv.slice(2))for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.css'))){
   const css=fs.readFileSync(path.join(dir,f),'utf8');
   for(const match of css.matchAll(/https:\/\/fonts\.gstatic\.com\/s\/ibmplex(?:mono|sans)\/v\d+\/[\w-]+\.woff2/g))urls.add(match[0]);
 }
 if(!urls.size)throw Error('No IBM Plex files in build');
 for(const url of urls){
   const dest=path.join(cache,path.basename(new URL(url).pathname));
   if(fs.existsSync(dest))continue;
   const response=await fetch(url,{signal:AbortSignal.timeout(20000),redirect:'error'});if(!response.ok)throw Error('Font request '+response.status);
   const data=Buffer.from(await response.arrayBuffer());if(data.toString('ascii',0,4)!=='wOF2')throw Error('Not a WOFF2 font');
   fs.writeFileSync(dest,data);
 }
 console.log(urls.size+' original font assets ready');
})().catch(err=>{console.error(err.message);process.exitCode=1;});
