const {chromium}=require('playwright');const D=__dirname;
(async()=>{const b=await chromium.launch();
for(const k of ['08-le-144','09-andrysogood','10-luna-aesthetic']){const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+D+'/engine.html');await p.evaluate(id=>window.setup(window.SPECS[id]),k+'-overlay');await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>render(0.9));
await p.evaluate(()=>{document.querySelectorAll('.lower,.ov-bot').forEach(e=>e.style.display='none')});
await p.screenshot({path:`${D}/tmp/${k}-badge.png`,omitBackground:true});
await p.evaluate(()=>{document.querySelectorAll('.lower,.ov-bot').forEach(e=>e.style.display='');document.querySelectorAll('.ov-badge,.ov-vign').forEach(e=>e.style.display='none')});
await p.screenshot({path:`${D}/tmp/${k}-lower.png`,omitBackground:true});await p.close();}
await b.close();console.log('ok')})();
