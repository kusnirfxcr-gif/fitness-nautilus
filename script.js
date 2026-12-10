(function(){
var now=new Date(),wd=(now.getDay()+6)%7,mins=now.getHours()*60+now.getMinutes();
var openAt=wd<5?390:450,isOpen=mins>=openAt&&mins<1260;
var t=isOpen?'PRÁVĚ OTEVŘENO':(mins<openAt?'DNES OD '+(wd<5?'6:30':'7:30'):'ZÍTRA OD '+(((wd+1)%7)<5?'6:30':'7:30'));
var th=document.getElementById('todayH'),ts=document.getElementById('todayS');if(th&&wd>=5){th.textContent='7:30–21:00';ts.textContent='v týdnu 6:30–21:00';}
document.getElementById('statusText').textContent=t;
document.getElementById('statusDot').style.background=isOpen?'#3DDC84':'#FF5A4E';
document.querySelectorAll('.day').forEach(function(d){if(+d.dataset.i===wd){d.style.background='#0A0A0A';d.style.color='#FFD400';}});
var f=function(n){return n.toLocaleString('cs-CZ');};
var fxB=document.querySelectorAll('.fx-opts button'),fxM=document.querySelectorAll('.fx-months i');
function fx(m){var paid=m>=12?16800:Math.max(3,m)*1600,ref=16800-paid;
document.getElementById('fxPaid').textContent=f(paid)+' Kč';
document.getElementById('fxPaidNote').textContent=m>=12?'celý rok = jen 1 400 Kč měsíčně':m+' × 1 600 Kč';
document.getElementById('fxRef').textContent=f(ref)+' Kč';
document.getElementById('fxRefLbl').textContent=m>=12?'Ušetříš oproti měsíční':'Vrátíme ti';
if(m>=12){document.getElementById('fxRef').textContent='2 400 Kč';document.getElementById('fxRefNote').textContent='12 × 1 600 Kč by bylo 19 200 Kč';}
else document.getElementById('fxRefNote').textContent='ze zaplacených 16 800 Kč';
fxM.forEach(function(e,k){e.className=k<m?'u':'r';});
fxB.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.m===m);});}
fxB.forEach(function(b){b.addEventListener('click',function(){fx(+b.dataset.m);});});fx(6);
var bs=document.getElementById('btnStd'),bd=document.getElementById('btnDisc');
function setP(disc){document.querySelectorAll('.price').forEach(function(p){p.textContent=(disc?p.dataset.disc:p.dataset.std)+' Kč';});document.querySelectorAll('.pricem').forEach(function(p){p.textContent=(disc?p.dataset.disc:p.dataset.std)+' Kč / měs.';});
bs.style.background=disc?'transparent':'#FFD400';bs.style.color=disc?'#FFD400':'#0A0A0A';
bd.style.background=disc?'#FFD400':'transparent';bd.style.color=disc?'#0A0A0A':'#FFD400';
bs.setAttribute('aria-pressed',!disc);bd.setAttribute('aria-pressed',disc);}
bs.addEventListener('click',function(){setP(false);});bd.addEventListener('click',function(){setP(true);});
var VG=[['#FF5A1F'],['#4DA3FF'],['#FF2E3B'],['#FF3FA4'],['#FF6FD0']],A=0,T;
function off(i){var o=(i-A+5)%5;return o>2?o-5:o;}
function cardDyn(o){var ao=Math.abs(o);var tf=ao===0?'translate(-50%, -50%) translateZ(0) rotateY(0deg) scale(1)':'translate(calc(-50% + '+(o*(ao===1?58:92))+'%), -50%) translateZ('+(-180*ao)+'px) rotateY('+(-o*(ao===1?32:45))+'deg) scale('+(ao===1?0.74:0.52)+')';return 'transform: '+tf+'; opacity: '+[1,0.8,0.3][ao]+'; z-index: '+(5-ao)+'; filter: '+['none','brightness(.55)','brightness(.35) blur(1px)'][ao]+';';}
function q(c){return document.querySelectorAll(c);}
function set(el,v){el.setAttribute('style',el.dataset.base+v);}
function render(){var acc=VG[A][0];
q('.vg-bg').forEach(function(e){set(e,'opacity: '+(+e.dataset.i===A?0.6:0)+';');});
q('.vg-name').forEach(function(e){var a=+e.dataset.i===A;set(e,'opacity: '+(a?1:0)+'; transform: translate(-50%, -50%) scale('+(a?1:0.85)+');');});
q('.vg-card').forEach(function(e){var i=+e.dataset.i;set(e,cardDyn(off(i)));var im=e.querySelector('.vg-img');set(im,i===A?'box-shadow: 0 0 0 2px '+VG[i][0]+', 0 30px 90px -10px '+VG[i][0]+';':'box-shadow: 0 20px 40px rgba(0,0,0,.6);');});
q('.vg-info').forEach(function(e){var a=+e.dataset.i===A;set(e,'opacity: '+(a?1:0)+'; transform: translateY('+(a?0:24)+'px); pointer-events: '+(a?'auto':'none')+';');});
q('.vg-tab').forEach(function(e){var a=+e.dataset.i===A;set(e,a?'background: #FFD400; color: #0A0A0A;':'background: rgba(10,10,10,0.6); color: #FFD400;');e.setAttribute('aria-pressed',a);});
set(document.getElementById('vgTitle'),'text-shadow: 0 0 24px '+acc+'99;');
set(document.getElementById('vgRing'),'border-color: '+acc+'; box-shadow: 0 0 40px '+acc+', inset 0 0 30px '+acc+';');}
function start(){clearInterval(T);T=setInterval(function(){A=(A+1)%5;render();},4200);}
function go(i){A=(i+5)%5;render();start();}
window.vgGo=go;
q('.vg-card,.vg-tab').forEach(function(e){e.addEventListener('click',function(){go(+e.dataset.i);});});
document.getElementById('vgPrev').addEventListener('click',function(){go(A-1);});
document.getElementById('vgNext').addEventListener('click',function(){go(A+1);});
render();start();
})();
(function(){
var f=document.getElementById('leadForm');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();
var d=new FormData(f),j=(d.get('jmeno')||'').trim(),t=(d.get('telefon')||'').trim(),z=d.get('zajem'),m=(d.get('zprava')||'').trim();
var err=document.getElementById('formErr');
if(!j||t.replace(/\D/g,'').length<9){err.textContent='Vyplň prosím jméno a telefon (aspoň 9 číslic).';return;}
err.textContent='';
var body='Jméno: '+j+'\nTelefon: '+t+'\nZájem: '+z+(m?'\nZpráva: '+m:'')+'\n\n(odesláno z webu fitness-nautilus)';
location.href='mailto:stepan.domorad@seznam.cz?subject='+encodeURIComponent('Zájem z webu: '+z)+'&body='+encodeURIComponent(body);
document.getElementById('formOk').textContent='Otevírá se ti e-mail s vyplněnou zprávou – stačí ho odeslat. Nebo rovnou zavolej na 777 822 881.';
});})();
(function(){
var h=document.getElementById('siteHeader');
function sc(){h&&h.classList.toggle('scrolled',window.scrollY>40);}
window.addEventListener('scroll',sc,{passive:true});sc();
if(window.gsap)return;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
var els=[];
document.querySelectorAll('section:not(#top) > div, section:not(#top) > h2, footer > div').forEach(function(e){var p=getComputedStyle(e).position;if(p!=='absolute'&&p!=='fixed'&&!e.classList.contains('stars'))els.push(e);});
document.querySelectorAll('.bento > figure, #galerie h2, .lift').forEach(function(e){if(els.indexOf(e)<0)els.push(e);});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
els.forEach(function(e){if(e.classList.contains('lift'))return;e.classList.add('rv');io.observe(e);});
var cio=new IntersectionObserver(function(en){en.forEach(function(x){if(!x.isIntersecting)return;cio.unobserve(x.target);var el=x.target,m=el.textContent.match(/^(\d+)(.*)$/);if(!m)return;var end=+m[1],rest=m[2],t0=null,from=end>1000?end-60:0;
function step(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1400,1),e=1-Math.pow(1-p,3);el.textContent=Math.round(from+(end-from)*e)+rest;if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);});},{threshold:.6});
document.querySelectorAll('.cnt').forEach(function(e){cio.observe(e);});
})();
(function(){
var P=[
{img:'assets/ig-post.jpg',url:'https://www.instagram.com/reel/Dgk39H2owvI/',l:40,c:0,r:'',s:'',cap:'Hammer Strength Ground Base Combo Decline. Ojedinělý stroj a spousta možností cvičení…',type:'REEL · INSTAGRAM',alt:'Trenér ve Fitness Nautilus ukazuje stroj Hammer Strength Ground Base Combo Decline'},
{img:'assets/ig/DgZSVA7Kxhl.jpg?v=2',url:'https://www.instagram.com/p/DgZSVA7Kxhl/',l:53,c:6,r:'',s:'',cap:'Tohle je kdo? Jedna z nejlepších proměn, která tady za poslední roky byla…',type:'PŘÍSPĚVEK · INSTAGRAM',alt:'Proměna členky Fitness Nautilus'},
{img:'assets/ig/DfwNix3KPAz.jpg?v=2',url:'https://www.instagram.com/reel/DfwNix3KPAz/',l:67,c:0,r:'',s:'',cap:'🔥 HAMMER STRENGTH GROUND BASE JAMMER 🔥 Jeden z nejlepších strojů pro dynamiku, výbušnost a sílu ramen…',type:'REEL · INSTAGRAM',alt:'Cvičení na stroji Hammer Strength Ground Base Jammer'},
{img:'assets/ig/DgSVw6TI8BY.jpg?v=2',url:'https://www.instagram.com/p/DgSVw6TI8BY/',l:61,c:4,r:'',s:'',cap:'📸 Za super fotku děkujeme: @vi_raaa___',type:'PŘÍSPĚVEK · INSTAGRAM',alt:'Fotka ve Fitness Nautilus pod neonem Hammer Strength'},
{img:'assets/ig/Df6ZhQuq9bv.jpg?v=2',url:'https://www.instagram.com/p/Df6ZhQuq9bv/',l:88,c:0,r:'',s:'',cap:'Dnes je VELKÝ den. Než usednete k obrazovce, zajděte si protáhnout svaly. #grandtheftgains',type:'PŘÍSPĚVEK · INSTAGRAM',alt:'Grafika Fitness Nautilus ve stylu GTA'},
{img:'assets/ig/DgFlAjpCvEX.jpg?v=2',url:'https://www.instagram.com/p/DgFlAjpCvEX/',l:50,c:0,r:'',s:'',cap:'⚡ NOVINKA VE FITNESS NAUTILUS! Nová 100W nabíjecí stanice, nabiješ i notebook během tréninku 🔋💪',type:'PŘÍSPĚVEK · INSTAGRAM',alt:'Nová nabíjecí stanice ve Fitness Nautilus'}
];
var card=document.getElementById('igPost');if(!card||P.length<2)return;
var img=document.getElementById('igImg'),dots=card.querySelector('.ig-dots'),i=0,T,hover=false;
P.forEach(function(_,k){var d=document.createElement('i');if(!k)d.className='on';dots.appendChild(d);});
P.forEach(function(p){var im=new Image();im.src=p.img;});
function set(id,v){var e=document.getElementById(id);if(e)e.textContent=v;}
function show(n){i=n;var p=P[i];card.classList.add('swap');img.classList.add('swap');
setTimeout(function(){img.src=p.img;img.alt=p.alt;card.href=p.url;set('igL',p.l);set('igL2',p.l);set('igC',p.c);set('igR',p.r);set('igS',p.s);set('igCap',p.cap);set('igType',p.type);
set('igCm',p.c?'Zobrazit všechny komentáře ('+p.c+')':'Přidej komentář…');card.classList.toggle('reel',p.type.indexOf('REEL')===0);
[].forEach.call(dots.children,function(d,k){d.className=k===i?'on':'';});
card.classList.remove('swap');img.classList.remove('swap');},450);}
card.addEventListener('mouseenter',function(){hover=true;});card.addEventListener('mouseleave',function(){hover=false;});
/* ruční přepínání: tečky a šipky */
var media=card.querySelector('.ig-media');
var mk=function(cls,lbl,d){var b=document.createElement('span');b.className='ig-nav '+cls;b.setAttribute('role','button');b.setAttribute('tabindex','0');b.setAttribute('aria-label',lbl);
 b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(d<0?'M15 18l-6-6 6-6':'M9 18l6-6-6-6')+'"/></svg>';
 var go=function(e){e.preventDefault();e.stopPropagation();manual((i+d+P.length)%P.length);};
 b.addEventListener('click',go);b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')go(e);});media.appendChild(b);};
mk('ig-prev','Předchozí příspěvek',-1);mk('ig-next','Další příspěvek',1);
dots.removeAttribute('aria-hidden');
[].forEach.call(dots.children,function(d,k){d.setAttribute('role','button');d.setAttribute('tabindex','0');d.setAttribute('aria-label','Příspěvek '+(k+1));
 var go=function(e){e.preventDefault();e.stopPropagation();if(k!==i)manual(k);};d.addEventListener('click',go);d.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')go(e);});});
function manual(n){show(n);clearInterval(T);T=setInterval(function(){if(!hover&&!document.hidden)show((i+1)%P.length);},6000);}
var sx=null;media.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
media.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>40){manual((i+(dx<0?1:-1)+P.length)%P.length);}});
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
T=setInterval(function(){if(!hover&&!document.hidden)show((i+1)%P.length);},6000);
})();
(function(){
var hdr=document.getElementById('siteHeader');if(!hdr)return;if(window.gsap)return;
var trig=[].slice.call(hdr.querySelectorAll('[data-mega]')),cur=null,t;
function close(){if(cur){cur.p.classList.remove('on');cur.a.setAttribute('aria-expanded','false');cur=null;}}
function open(a){clearTimeout(t);var p=document.getElementById(a.dataset.mega);if(!p)return;if(cur&&cur.p===p)return;close();p.classList.add('on');a.setAttribute('aria-expanded','true');cur={a:a,p:p};}
trig.forEach(function(a){a.addEventListener('mouseenter',function(){t=setTimeout(function(){open(a);},90);});a.addEventListener('mouseleave',function(){clearTimeout(t);});a.addEventListener('focus',function(){open(a);});});
hdr.addEventListener('mouseleave',function(){clearTimeout(t);t=setTimeout(close,200);});
hdr.addEventListener('mouseenter',function(){clearTimeout(t);});
hdr.querySelectorAll('.mega a').forEach(function(a){a.addEventListener('click',function(){close();});});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
document.querySelectorAll('#megaVG [data-vg]').forEach(function(a){a.addEventListener('click',function(){if(window.vgGo)setTimeout(function(){window.vgGo(+a.dataset.vg);},300);});});
// aktivní sekce v menu
var links=[].slice.call(document.querySelectorAll('.nB .nav a[href^="#"]'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){links.forEach(function(l){l.classList.toggle('act',l.getAttribute('href')==='#'+x.target.id);});}});},{rootMargin:'-45% 0px -50% 0px'});
links.forEach(function(l){var sec=document.querySelector(l.getAttribute('href'));if(sec)io.observe(sec);});}
})();
(function(){
var b=document.getElementById('mBurger'),m=document.getElementById('mMenu');if(!b||!m)return;
function set(o){m.classList.toggle('on',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Zavřít menu':'Otevřít menu');m.setAttribute('aria-hidden',!o);document.body.classList.toggle('menu-open',o);}
b.addEventListener('click',function(){set(!m.classList.contains('on'));});
m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
})();
(function(){
var bar=document.getElementById('newsBar');if(!bar||!window.fetch)return;
var key='';
fetch('aktuality.json',{cache:'no-store'}).then(function(r){return r.json();}).then(function(a){
if(!a||!a.zobrazit)return;var en=false;
key=(a.nadpis||'')+(a.text||'');try{if(localStorage.getItem('fnNews')===key)return;}catch(e){}
document.getElementById('newsTitle').textContent=(en&&a.nadpis_en)||a.nadpis||'';
document.getElementById('newsText').textContent=(en&&a.text_en)||a.text||'';
document.getElementById('newsLink').href=a.odkaz||'#';if(window.fnI18nAdd){window.fnI18nAdd(a.nadpis,a.nadpis_en);window.fnI18nAdd(a.text,a.text_en);}bar.hidden=false;}).catch(function(){});
document.getElementById('newsClose').addEventListener('click',function(){bar.hidden=true;try{localStorage.setItem('fnNews',key);}catch(e){}});
})();
(function(){
// náhledy karet ve vějíři načíst dopředu, ať se panel otevře bez čekání
function pre(){document.querySelectorAll('.fcard img').forEach(function(i){var x=new Image();x.decoding='async';x.src=i.src;if(x.decode)x.decode().catch(function(){});});}
if(document.readyState==='complete')setTimeout(pre,600);else window.addEventListener('load',function(){setTimeout(pre,600);});
var h=document.getElementById('siteHeader');if(h)h.addEventListener('mouseenter',pre,{once:true});
})();
/* odkazy #zacni-instruktaz, #zacni-trenink, #zacni-mesicni, #zacni-flex předvyberou zájem ve formuláři */
(function(){var M={instruktaz:'Instruktáž strojů zdarma',trenink:'Osobní trénink',mesicni:'Měsíční permanentka',flex:'Permanentka FLEX'};
function pick(scroll){var m=location.hash.match(/^#zacni-(\w+)/);if(!m||!M[m[1]])return;var r=document.querySelector('input[name="zajem"][value="'+M[m[1]]+'"]');if(r){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));}
var z=document.getElementById('zacni');if(z&&scroll)setTimeout(function(){z.scrollIntoView({behavior:'smooth'});},60);}
window.addEventListener('hashchange',function(){pick(true);});pick(true);})();
/* Google recenze v úvodu (skutečné recenze z Map Google, 5 hvězdiček) */
(function(){
var URL='https://www.google.com/maps/place/Fitness+Nautilus/data=!4m7!3m6!1s0x470e9539799f9ee9:0xdba43d6ada3f5c6f!8m2!3d50.6163775!4d15.6225229!9m1!1b1';
var R=[
['Martin Hlavatý','Plánovaná zastávka z dovolené byla nad moje očekávání, z fotek super na živo absolutně perfektní ✅👌, atmosféra, prostředí, milá obsluha a ta neuvěřitelná variabilita strojů, za mě 10 z 10, doporučuji navštívit 👍'],
['Radka Trutnovská','Asi zatím nejčistší fitko, které jsem kdy navštívila. I v průběhu otvírací doby je tam stále někdo s vysavačem, udržují to tam v maximální čistotě. … Spousta strojů, které nejsou běžné a dovolují procvičit určité partie zase jinak. Za mě velkej palec nahoru a jen tak dál.'],
['Petr Štěpánek','Fitko budovane srdcem s usmevavou obsluhou. 👍🏼 A vybaveni? Vsechno co Nautilus vyrabi. 💪 Spis nez fitko to je show room Nautilu :-)'],
['Olaf Olaf','Vybavení absolutní bomba, je fakt poznat, že majitel závodí, protože tohle se jen tak nevidí. Fitko čisté, nádhera. …']
];
var C=['#FFD400','#4DA3FF','#FF5A1F','#3FD68A'];
var star='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="#FBBC04" d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z"/></svg>';
var stars=star+star+star+star+star;
var arrow=function(d){return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(d<0?'M15 18l-6-6 6-6':'M9 18l6-6-6-6')+'"/></svg>';};
var boxes=[document.getElementById('revTop'),document.getElementById('revMob')].filter(Boolean);
if(!boxes.length)return;
boxes.forEach(function(b){
 b.innerHTML='<div class="rv-h"><span class="rv-st">'+stars+'</span><b>4,9</b><a class="rv-g" href="'+URL+'" target="_blank" rel="noopener">185 hodnocení na Googlu</a></div>'+
 '<a class="rv-q" href="'+URL+'" target="_blank" rel="noopener"><span class="rv-t"></span></a>'+
 '<div class="rv-f"><span class="rv-av"></span><span class="rv-n"></span><span class="rv-dots"></span><button type="button" class="rv-b" data-d="-1" aria-label="Předchozí recenze">'+arrow(-1)+'</button><button type="button" class="rv-b" data-d="1" aria-label="Další recenze">'+arrow(1)+'</button></div>';
 var dots=b.querySelector('.rv-dots'); R.forEach(function(){dots.appendChild(document.createElement('i'));});
 b.querySelectorAll('.rv-b').forEach(function(x){x.addEventListener('click',function(){go(i+ +x.dataset.d,true);});});
 b.addEventListener('mouseenter',function(){hold=true;}); b.addEventListener('mouseleave',function(){hold=false;});
});
var i=0,hold=false,T;
function paint(){boxes.forEach(function(b){var r=R[i];b.querySelector('.rv-t').textContent='„'+r[1]+'“';b.querySelector('.rv-n').textContent=r[0];var av=b.querySelector('.rv-av');av.textContent=r[0].charAt(0);av.style.background=C[i%C.length];b.querySelectorAll('.rv-dots i').forEach(function(d,k){d.className=k===i?'on':'';});});}
function go(n,user){i=(n+R.length)%R.length;
 var g=window.gsap; if(g&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var els=boxes.map(function(b){return b.querySelectorAll('.rv-q,.rv-av,.rv-n');});
  g.to(els.flat?els.map(function(e){return Array.prototype.slice.call(e);}).flat():els,{opacity:0,y:-8,duration:.18,ease:'power2.in',onComplete:function(){paint();g.fromTo(boxes.map(function(b){return Array.prototype.slice.call(b.querySelectorAll('.rv-q,.rv-av,.rv-n'));}).flat(),{opacity:0,y:10},{opacity:1,y:0,duration:.35,ease:'power3.out'});}});}
 else paint();
 if(user){clearInterval(T);T=setInterval(tick,7000);}}
function tick(){if(!hold&&!document.hidden)go(i+1);}
paint();T=setInterval(tick,7000);
})();
/* mobilní menu: svítí položka sekce, ve které právě jsi */
(function(){
  var links=[].slice.call(document.querySelectorAll('.mmenu nav a[href^="#"]'));if(!links.length)return;
  var map={kase:'#veiny'},ids=['flex','cenik','galerie','veiny','kase','bar','aktuality','trener','kontakt'];
  var secs=ids.map(function(i){return document.getElementById(i);}).filter(Boolean),tk=0;
  function upd(){tk=0;var y=innerHeight*.4,cur=null;
    secs.forEach(function(s){if(s.getBoundingClientRect().top<=y)cur=s;});
    var h=cur?(map[cur.id]||'#'+cur.id):null;
    links.forEach(function(a){a.classList.toggle('cur',a.getAttribute('href')===h);});}
  addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(upd);},{passive:true});
  var mm=document.querySelector('.mmenu');if(mm&&window.MutationObserver)new MutationObserver(upd).observe(mm,{attributes:true,attributeFilter:['class']});
  upd();
})();
