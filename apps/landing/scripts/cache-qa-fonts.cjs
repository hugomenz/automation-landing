// Use the checked-in, unmodified IBM Plex fonts for the proposed site and legacy-base audit.
// A legacy build may either inline Google CSS or retain its import when the optimizer is offline.
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
(async()=>{
 const cache=process.env.FONT_CACHE;if(!cache)throw Error('FONT_CACHE required');
 const [proposed,...bases]=process.argv.slice(2);
 const fontDir=path.join(proposed,'fonts','ibm-plex');
 const manifest=JSON.parse(fs.readFileSync(path.join(fontDir,'manifest.json'),'utf8'));
 const files=manifest.files,urls=new Set();
 for(const [name,info] of Object.entries(files)){
   if(!/^[\w-]+\.woff2$/.test(name))throw Error('Unexpected font name');
   const data=fs.readFileSync(path.join(fontDir,name));
   if(data.toString('ascii',0,4)!=='wOF2'||createHash('sha256').update(data).digest('hex')!==info.sha256)throw Error('IBM Plex asset mismatch: '+name);
   fs.writeFileSync(path.join(cache,name),data);
 }
 const proposedCss=fs.readdirSync(proposed).filter(x=>x.endsWith('.css')).map(f=>fs.readFileSync(path.join(proposed,f),'utf8')).join('\n');
 const localFaces=(proposedCss.match(/@font-face\s*\{[^}]+\}/g)||[]).filter(rule=>rule.includes('/fonts/ibm-plex/'));
 if(localFaces.length!==42||/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(proposedCss))throw Error('Proposed site must use all 42 local IBM Plex faces without Google requests');
 // Recreate exactly the old Google-style URL declarations from the same verified fonts for the base-only fallback.
 const legacyCss=localFaces.map(rule=>rule.replace(/\/fonts\/ibm-plex\/([\w-]+\.woff2)/g,(_,name)=>{
   if(!files[name])throw Error('Unlisted IBM Plex asset: '+name);return files[name].source;
 })).join('\n');
 fs.writeFileSync(path.join(cache,'legacy-ibm-plex.css'),legacyCss);
 for(const dir of bases)for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.css'))){
   const css=fs.readFileSync(path.join(dir,f),'utf8');
   for(const match of css.matchAll(/https:\/\/fonts\.gstatic\.com\/s\/ibmplex(?:mono|sans)\/v\d+\/[\w-]+\.woff2/g))urls.add(match[0]);
 }
 // Future base versions may reference a different official Plex release; fetch only those missing public files.
 for(const url of urls){
   const dest=path.join(cache,path.basename(new URL(url).pathname));
   if(fs.existsSync(dest))continue;
   const response=await fetch(url,{signal:AbortSignal.timeout(20000),redirect:'error'});if(!response.ok)throw Error('Legacy font request '+response.status);
   const data=Buffer.from(await response.arrayBuffer());if(data.toString('ascii',0,4)!=='wOF2')throw Error('Not a WOFF2 font');fs.writeFileSync(dest,data);
 }
 console.log(Object.keys(files).length+' verified local IBM Plex assets ready; exact legacy stylesheet available for base-only comparison');
})().catch(err=>{console.error(err.message);process.exitCode=1;});
