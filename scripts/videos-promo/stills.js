const {chromium}=require('playwright');const D=__dirname;const {execSync}=require('child_process');
(async()=>{const [id,ts]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+D+'/engine.html');await p.evaluate(id=>window.setup(window.SPECS[id]),id);await p.evaluate(()=>document.fonts.ready);
const list=ts.split(',');const files=[];for(const [i,t] of list.entries()){await p.evaluate(t=>render(t),+t);const f=`${D}/tmp/st-${i}.png`;await p.screenshot({path:f});files.push(f);}
await b.close();
execSync(`ffmpeg -y -loglevel error ${files.map(f=>'-i '+f).join(' ')} -filter_complex "${files.map((f,i)=>`[${i}]scale=360:640[v${i}]`).join(';')};${files.map((f,i)=>`[v${i}]`).join('')}hstack=inputs=${files.length}" ${D}/tmp/sheet-${id}.png`);
console.log('ok');})();
