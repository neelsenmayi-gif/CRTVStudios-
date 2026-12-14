const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');const path=require('path');
const D=__dirname;
const svg=fs.readFileSync('/home/user/CRTVStudios-/public/assets/logo-blanc.svg','utf8');
const d=svg.match(/ d="([^"]+)"/)[1];
const icons=fs.readFileSync(D+'/icons.svgfrag','utf8');
const html=`<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="engine.css"></head><body><svg width="0" height="0" style="position:absolute">${icons}</svg><div id="stage"></div>
<script>window.LOGO_PATH=${JSON.stringify(d)}</script><script src="engine.js"></script><script src="specs.js"></script></body></html>`;
fs.writeFileSync(D+'/engine.html',html);
(async()=>{
  const ids=process.argv.slice(2); const fps=30;
  const b=await chromium.launch();
  for(const id of ids){
    const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
    await p.goto('file://'+D+'/engine.html'); await p.evaluate(()=>document.fonts.ready);
    const info=await p.evaluate(id=>window.setup(window.SPECS[id]),id);
    await p.evaluate(()=>document.fonts.ready);
    if(id.endsWith('-overlay')){await p.evaluate(()=>render(0.5));await p.screenshot({path:D+'/tmp/'+id+'.png',omitBackground:true});console.log(id,'png');await p.close();continue;}
    const n=Math.round(info.total*fps);
    const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-r',String(fps),D+'/tmp/'+id+'.mp4']);
    const done=new Promise(r=>ff.on('close',r));
    for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/fps);const buf=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
    ff.stdin.end();await done;
    fs.writeFileSync(D+'/tmp/'+id+'.json',JSON.stringify(info));
    console.log(id,info.total+'s',n,'frames');await p.close();
  }
  await b.close();
})();
