// Moteur d'animation image par image : window.setup(spec) puis window.render(t)
(function(){
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const outExpo=x=>x>=1?1:1-Math.pow(2,-10*x);
const outBack=x=>{const c1=1.5,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const inOut=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const LOGO=window.LOGO_PATH, VB="44 36 935 963";
const logoSvg=(id)=>`<svg viewBox="${VB}"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="935" y2="300"><stop offset="0" stop-color="#fff"/><stop class="s1" offset="0.40" stop-color="#fff"/><stop class="s2" offset="0.47" stop-color="#ffc2dc"/><stop class="s3" offset="0.50" stop-color="#ffd9b8"/><stop class="s4" offset="0.53" stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><path fill="url(#${id})" fill-rule="evenodd" d="${LOGO}"/></svg>`;
window.logoSvg=logoSvg;
let scenes=[],bounds=[],total=0,spec;
function splitWords(el){
  const out=[];
  const walk=(node,cls)=>{
    for(const n of [...node.childNodes]){
      if(n.nodeType===3){
        n.textContent.split(/(\s+)/).forEach(p=>{ if(!p) return; if(/^\s+$/.test(p)){out.push(document.createTextNode(' '));return;}
          const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.className='wi'+(cls?' '+cls:'');i.textContent=p;w.appendChild(i);out.push(w);});
      } else if(n.nodeName==='BR'){out.push(document.createElement('br'));}
      else walk(n,n.className);
    }
  };
  let c0='';if(el.classList.contains('grad')){c0='grad';el.classList.remove('grad');}walk(el,c0);el.innerHTML='';out.forEach(o=>el.appendChild(o));
}
window.setup=function(s){
  spec=s;const st=document.getElementById('stage');
  if(s.alpha){document.body.classList.add('alpha');}
  let html='';
  if(!s.alpha){
    html+=`<div class="bg"><div class="blob b3"></div><div class="blob b1"></div><div class="blob b2"></div><div class="grid"></div><div class="ghost">${logoSvg('gg')}</div>${s.extraBg||''}<div class="vign"></div></div>`;
  }
  let t=0;
  s.scenes.forEach((sc,i)=>{html+=`<div class="scene ${sc.cls||''}" data-i="${i}">${sc.html}</div>`;bounds.push([t,t+sc.d]);t+=sc.d;});
  total=t;if(s.tag&&s.tagUntil==null){const l=s.scenes[s.scenes.length-1];if((l.cls||'').includes('center'))s.tagUntil=t-l.d;}
  if(s.tag) html+=`<div class="tag" id="tag">${logoSvg('gt')}<span>CRTV Studios</span></div>`;
  if(s.overlay) html+=s.overlay;
  html+=`<div class="sweep" id="sweep"></div><div class="flash" id="flash"></div>`;
  st.innerHTML=html;
  scenes=[...st.querySelectorAll('.scene')];
  st.querySelectorAll('[data-a="words"]').forEach(splitWords);
  return {total,cuts:bounds.slice(1).map(b=>b[0]),hits:(s.hits||[])};
};
function animEl(el,lt){
  const a=el.dataset.a; const d=parseFloat(el.dataset.d||'0.75');
  if(a==='rise'){const p=outExpo(clamp(lt/d));el.style.opacity=clamp(lt/(d*.45));el.style.transform=`translateY(${(1-p)*90}px)`;el.style.filter=p<.98?`blur(${(1-p)*14}px)`:'none';}
  else if(a==='fade'){el.style.opacity=inOut(clamp(lt/d));}
  else if(a==='pop'){const p=outBack(clamp(lt/d));el.style.opacity=clamp(lt/.2);el.style.transform=`scale(${.55+.45*p})`;}
  else if(a==='left'){const p=outExpo(clamp(lt/d));el.style.opacity=clamp(lt/(d*.4));el.style.transform=`translateX(${(1-p)*-140}px)`;}
  else if(a==='wipe'){const p=outExpo(clamp(lt/d));el.style.clipPath=`inset(0 ${(1-p)*100}% -20% 0)`;}
  else if(a==='words'){const stg=parseFloat(el.dataset.s||'0.07');el.querySelectorAll('.wi').forEach((w,i)=>{const p=outExpo(clamp((lt-i*stg)/d));w.style.transform=`translateY(${(1-p)*115}%)`;});el.style.opacity=lt>=0?1:0;}
  else if(a==='count'){const to=+el.dataset.to;const p=outExpo(clamp(lt/.8));el.textContent=Math.round(to*p)+(el.dataset.suf||'');el.style.opacity=clamp(lt/.15);}
  else if(a==='bar'){const p=inOut(clamp(lt/d));el.style.transform=`scaleX(${p})`;}
  else if(a==='zoom'){const p=outExpo(clamp(lt/d));el.style.opacity=clamp(lt/.3);el.style.transform=`scale(${1.25-.25*p})`;el.style.filter=p<.98?`blur(${(1-p)*20}px)`:'none';}
}
window.render=function(t){
  const st=document.getElementById('stage');
  if(!spec.alpha){
    const b1=st.querySelector('.b1'),b2=st.querySelector('.b2'),b3=st.querySelector('.b3'),g=st.querySelector('.ghost');
    b1.style.transform=`translate(${-420+Math.cos(t*.45)*260}px,${-180+Math.sin(t*.38)*300}px)`;
    b2.style.transform=`translate(${380+Math.sin(t*.33)*220}px,${1050+Math.cos(t*.4)*240}px)`;
    b3.style.transform=`translate(${200+Math.cos(t*.27+2)*300}px,${520+Math.sin(t*.3)*260}px)`;
    g.style.transform=`rotate(${t*4}deg) scale(${1+.03*Math.sin(t*.6)})`;
  }
  // reflet des logos
  const sh=((t*0.55)%1.6)-0.3;
  st.querySelectorAll('stop.s1').forEach(s=>s.setAttribute('offset',clamp(sh-.07)));
  st.querySelectorAll('stop.s2').forEach(s=>s.setAttribute('offset',clamp(sh)));
  st.querySelectorAll('stop.s3').forEach(s=>s.setAttribute('offset',clamp(sh+.03)));
  st.querySelectorAll('stop.s4').forEach(s=>s.setAttribute('offset',clamp(sh+.07)));
  scenes.forEach((sc,i)=>{
    const [a,b]=bounds[i]; const last=i===scenes.length-1;
    const vis=t>=a && (t<b || (last&&t<=b+1));
    sc.style.visibility=vis?'visible':'hidden';
    if(!vis) return;
    const lt=t-a;
    sc.querySelectorAll('[data-a]').forEach(el=>animEl(el,lt-parseFloat(el.dataset.t||'0')));
    const outD=.28; const q=last?0:clamp((t-(b-outD))/outD);
    const e=q*q;
    sc.style.opacity=1-e; sc.style.transform=e?`translateY(${-50*e}px) scale(${1+.05*e})`:'none'; sc.style.filter=e>.01?`blur(${12*e}px)`:'none';
  });
  // balayage lumineux aux changements de scène
  const sw=document.getElementById('sweep'),fl=document.getElementById('flash');
  let best=null; bounds.slice(1).forEach(([c])=>{const dt=t-c; if(dt>-.3&&dt<.35) best=dt;});
  (spec.hits||[]).forEach(h=>{const dt=t-h; if(dt>-.3&&dt<.35) best=dt;});
  if(best!==null){const p=(best+.3)/.65; sw.style.opacity=Math.sin(Math.PI*clamp(p)); sw.style.left=`${-700+p*2200}px`; fl.style.opacity=Math.max(0,.35-Math.abs(best)*2.2);}
  else {sw.style.opacity=0; fl.style.opacity=0;}
  const tag=document.getElementById('tag');
  if(tag){const hideFrom=spec.tagUntil??total; const inA=clamp((t-(spec.tagFrom||0))/.5); const outA=clamp((hideFrom-t)/.3); tag.style.opacity=Math.min(inA,outA);}
  if(spec.onFrame) spec.onFrame(t,st);
};
})();
