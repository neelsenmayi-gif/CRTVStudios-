// Les 10 vidéos CRTV Studios
(function(){
const ic=id=>`<svg viewBox="0 0 24 24"><use href="#ic-${id}"/></svg>`;
const IG=ic('instagram');
const end=(o={})=>({d:o.d||5,cls:'center',html:`
  <div class="logo big" data-a="pop" data-t="0" data-d=".8">${logoSvg('ge')}</div>
  <div class="endcta" data-a="words" data-t=".45" data-s=".09">${o.cta||'Demandez votre <span class="grad">devis.</span>'}</div>
  <div class="sub" data-a="rise" data-t="1.0" style="margin-top:28px">${o.sub||'Réponse sous 24 à 48 h'}</div>
  <div class="links"><span class="pill main" data-a="rise" data-t="1.3">crtvstudios.fr</span><span class="pill ghostp" data-a="rise" data-t="1.5">${IG}@crtvstudios_</span></div>
  ${o.note?`<div class="note" data-a="fade" data-t="1.6">${o.note}</div>`:''}`});
const priceScene=(d,kick,to,sub)=>({d,html:`
  <div class="kicker" data-a="left" data-t="0">${kick}</div>
  <div class="price" data-a="rise" data-t=".1"><span class="num" data-a="count" data-to="${to}" data-suf=" €" data-t=".1">0 €</span><span class="ht" data-a="fade" data-t=".6">HT</span></div>
  <div class="chip" data-a="rise" data-t=".55"><b></b>${sub}</div>`});

window.SPECS={
'01-presentation':{tag:true,tagFrom:2,scenes:[
  {d:2,cls:'center',html:`<div class="logo big" data-a="zoom" data-t="0" data-d="1">${logoSvg('g1')}</div><div class="kicker" data-a="rise" data-t=".7" style="margin-top:60px">CRTV Studios</div>`},
  {d:3,html:`<div class="h1 xl"><div data-a="words" data-t="0">Vos vidéos.</div><div data-a="words" data-t=".5">Montées.</div><div data-a="words" data-t="1">Relues.</div><div data-a="words" data-t="1.5"><span class="grad">Livrées.</span></div></div>`},
  {d:3,html:`<div class="kicker" data-a="left">Ce que nous produisons</div><ul class="list">
    <li data-a="rise" data-t=".1"><i></i>Shorts, reels, TikTok</li><li data-a="rise" data-t=".35"><i></i>Clipping de streams</li><li data-a="rise" data-t=".6"><i></i>Vidéos YouTube</li><li data-a="rise" data-t=".85"><i></i>Contenus pros</li></ul>`},
  {d:3,html:`<div class="h1"><div data-a="words" data-t="0">Vous demandez.</div><div data-a="words" data-t=".5" class="grad">Nous nous occupons du reste.</div></div><div class="sub" data-a="rise" data-t="1.1">Un interlocuteur unique et un réseau de professionnels qualifiés.</div>`},
  end()],hits:[0.05]},
'02-jeunes-createurs':{tag:true,scenes:[
  {d:3,html:`<div class="icons"><span class="ic" data-a="pop" data-t="0">${ic('instagram')}</span><span class="ic" data-a="pop" data-t=".15">${ic('tiktok')}</span><span class="ic" data-a="pop" data-t=".3">${ic('youtubeshorts')}</span></div>
    <div class="kicker" data-a="left" data-t=".4">Jeunes créateurs</div><div class="h1" data-a="words" data-t=".5">Des shorts <span class="grad">prêts à poster.</span></div>`},
  priceScene(2.5,'Short Solo',65,'1 short · livré en 48 h'),
  priceScene(2.5,'Pack Boost',250,'5 shorts · livrés en 5 jours'),
  priceScene(2.5,'Pack Pro',480,'8 shorts · 2 par semaine'),
  end()]},
'03-clipping':{tag:true,scenes:[
  {d:3,html:`<div class="icons"><span class="ic" data-a="pop" data-t="0">${ic('twitch')}</span></div><div class="kicker" data-a="left" data-t=".2">Packs de clipping</div><div class="h1" data-a="words" data-t=".3">Vos lives, <span class="grad">découpés en clips.</span></div>`},
  {d:2.5,html:`<ul class="list"><li data-a="rise" data-t="0"><i></i>Streams</li><li data-a="rise" data-t=".2"><i></i>Vlogs</li><li data-a="rise" data-t=".4"><i></i>Vidéos longues</li></ul><div class="sub" data-a="rise" data-t=".8">En clips verticaux pour TikTok, Reels et YouTube Shorts.</div>`},
  priceScene(2.5,'Clipping 15',350,'15 clips'),
  priceScene(2.5,'Clipping 30',520,'30 clips'),
  end({cta:'Demandez votre <span class="grad">devis clipping.</span>'})]},
'04-gta6':{tag:true,extraBg:'<div class="sun" id="sun"></div><div class="horizon"></div><div class="floor" id="floor"></div>',scenes:[
  {d:3,html:`<div class="kicker" data-a="left">Streamers</div><div class="h1 xl"><div data-a="words" data-t=".1">Vous vous lancez sur</div><div data-a="words" data-t=".7" class="grad">GTA 6 ?</div></div>`},
  {d:3,html:`<div class="h1 md" data-a="words" data-t="0">Vos meilleurs moments de live, <span class="grad">en clips verticaux.</span></div><div class="sub" data-a="rise" data-t=".9">Pour TikTok, Reels et YouTube Shorts.</div>`},
  {d:3,html:`<div class="kicker" data-a="left">Packs de clipping</div>
    <div class="h1 md"><div data-a="words" data-t=".1">15 clips · <span class="grad">350 €</span></div><div data-a="words" data-t=".45">30 clips · <span class="grad">520 €</span></div></div><div class="chip" data-a="rise" data-t=".9"><b></b>Prix HT</div>`},
  end({cta:'Demandez votre <span class="grad">devis clipping.</span>',d:5.5,note:'GTA VI est une marque de Rockstar Games. CRTV Studios n’est pas affilié à Rockstar Games.'})],
  onFrame:(t,st)=>{const f=st.querySelector('#floor');f.style.backgroundPosition=`0 ${t*90}px`;const s=st.querySelector('#sun');s.style.transform=`translateY(${Math.max(0,60-t*30)}px)`;s.style.opacity=t>9?Math.max(.18,.75-(t-9)*1.5):.75;}},
'05-methode':{tag:true,overlay:`<div class="dots" id="dots"><span><em></em></span><span><em></em></span><span><em></em></span><span><em></em></span></div>`,scenes:[
  {d:2,html:`<div class="kicker" data-a="left">Méthode</div><div class="h1 xl" data-a="words" data-t=".1">Comment ça <span class="grad">se passe.</span></div>`},
  ...[['01','Vous nous écrivez.','Par le formulaire ou en DM sur Instagram.'],
     ['02','Devis sous 24 à 48 h.','Un prix clair, un délai clair. Nous validons ensemble.'],
     ['03','Nous nous occupons du reste.','Nos professionnels réalisent votre contenu, selon votre style.'],
     ['04','Nous relisons, puis livrons.','Chaque contenu est vérifié avant de vous être livré.']].map(([n,h,s])=>({d:2.5,html:`
     <div class="stepnum grad" data-a="zoom" data-t="0" data-d=".6">${n}</div><div class="h1 sm" data-a="words" data-t=".25" style="margin-top:40px">${h}</div><div class="sub" data-a="rise" data-t=".7">${s}</div>`})),
  end()],
  onFrame:(t,st)=>{const d=st.querySelector('#dots');d.style.opacity=(t>2&&t<12)?1:0;d.querySelectorAll('em').forEach((e,i)=>{const a=2+i*2.5;e.style.transform=`scaleX(${Math.max(0,Math.min(1,(t-a)/2.3))})`;});}},
'06-sur-mesure':{tag:true,scenes:[
  {d:2.5,html:`<div class="kicker" data-a="left">Sur mesure</div><div class="h1 xl" data-a="words" data-t=".1">Un projet <span class="grad">plus grand ?</span></div>`},
  {d:3,html:`<div class="kicker" data-a="left" data-t=".1">Vidéo YouTube</div><div class="h1 md" data-a="words" data-t=".2">Dès <span class="grad">240 € HT</span></div><div class="sub" data-a="rise" data-t=".7">Trois niveaux : Simple, Standard, Premium.</div>`},
  {d:3,html:`<div class="kicker" data-a="left">Formats longs et tournages</div><div class="h1 md" data-a="words" data-t=".15">Films, journées de tournage, <span class="grad">contenus d’envergure.</span></div><div class="chip" data-a="rise" data-t=".8"><b></b>Sur devis</div>`},
  {d:3,html:`<div class="kicker" data-a="left">Graphisme</div><ul class="list" style="gap:18px"><li data-a="rise" data-t=".1" style="font-size:72px"><i></i>Logo</li><li data-a="rise" data-t=".25" style="font-size:72px"><i></i>Miniatures YouTube</li><li data-a="rise" data-t=".4" style="font-size:72px"><i></i>Affiches, PLV, covers</li><li data-a="rise" data-t=".55" style="font-size:72px"><i></i>Shooting photo</li></ul><div class="chip" data-a="rise" data-t=".9"><b></b>Sur devis</div>`},
  end({sub:'Devis sous 48 h'})]},
'07-pourquoi-crtv':{tag:true,scenes:[
  {d:2.5,html:`<div class="h1 xl"><div data-a="words" data-t="0">Vous créez.</div><div data-a="words" data-t=".6" class="grad">Nous montons.</div></div>`},
  {d:5.5,html:`<div class="kicker" data-a="left">Pourquoi CRTV Studios</div><ul class="list checks" style="gap:40px">
    <li data-a="rise" data-t=".2" style="font-size:70px"><i></i>Un interlocuteur unique</li>
    <li data-a="rise" data-t="1.2" style="font-size:70px"><i></i>Des professionnels qualifiés</li>
    <li data-a="rise" data-t="2.2" style="font-size:70px"><i></i>Un prix et un délai clairs</li>
    <li data-a="rise" data-t="3.2" style="font-size:70px"><i></i>Chaque vidéo vérifiée</li></ul>`},
  {d:2.5,html:`<div class="h1 md" data-a="words" data-t="0">Livré <span class="grad">prêt à poster.</span></div><div class="sub" data-a="rise" data-t=".6">Shorts, clipping, YouTube, projets sur mesure.</div>`},
  end()]},
};
// Réalisations : intro + calque + fin
const REAL={
 '08-le-144':{name:'Le 144',sub:'Média basketball'},
 '09-andrysogood':{name:'AndrySoGood',sub:'Créateur de contenu Instagram et TikTok'},
 '10-luna-aesthetic':{name:'Luna Aesthetic',sub:'Institut de beauté, Suisse'},
};
for(const [k,r] of Object.entries(REAL)){
  window.SPECS[k+'-intro']={scenes:[{d:2,html:`<div class="kicker" data-a="left">Réalisation</div><div class="h1 xl" data-a="words" data-t=".1">${r.name}</div><div class="sub" data-a="rise" data-t=".5">${r.sub}</div><div class="chip" data-a="rise" data-t=".8"><b></b>Montage CRTV Studios</div>`}]};
  window.SPECS[k+'-outro']={scenes:[end({cta:'Votre vidéo, <span class="grad">la prochaine ?</span>'})],hits:[0.02]};
  window.SPECS[k+'-overlay']={alpha:true,scenes:[{d:1,html:''}],overlay:`<div class="ov-vign"></div><div class="ov-bot"></div><div class="ov-badge">${logoSvg('gb')}</div>
    <div class="lower"><div class="k">Réalisation</div><div class="n">${r.name}</div><div class="s">${r.sub}</div><div class="bar"></div></div>`};
}
})();
