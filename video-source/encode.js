const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const OUT=require('path').join(__dirname,'..','assets');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/render.html');await p.evaluate(()=>init());
fs.mkdirSync(OUT+'/img',{recursive:true});
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','slow','-crf','24','-pix_fmt','yuv420p','-movflags','+faststart','-an',OUT+'/wise-everlasting-showreel.mp4'],{stdio:['pipe','ignore','inherit']});
const N=27*30;for(let i=0;i<N;i++){const d=await p.evaluate(t=>{renderFrame(t);return document.getElementById('c').toDataURL('image/jpeg',.93)},i/30);
 if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));
for(const [t,n] of [[2.9,'poster'],[7.8,'still-prints'],[13.8,'still-sizes'],[17.5,'still-canvas'],[22.5,'still-mugs']]){const d=await p.evaluate(t=>{renderFrame(t);return document.getElementById('c').toDataURL('image/jpeg',.85)},t);fs.writeFileSync(`${OUT}/img/${n}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
await b.close()})();
