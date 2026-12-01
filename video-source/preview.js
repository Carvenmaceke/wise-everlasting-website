const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));
await p.goto('file://'+__dirname+'/render.html');await p.evaluate(()=>init());
for(const t of process.argv.slice(2)){const d=await p.evaluate(t=>{renderFrame(+t);return document.getElementById('c').toDataURL('image/jpeg',.85)},t);
fs.writeFileSync(`prev_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
await b.close()})();
