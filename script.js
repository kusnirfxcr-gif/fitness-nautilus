(function(){
var now=new Date(),wd=(now.getDay()+6)%7,mins=now.getHours()*60+now.getMinutes();
var openAt=wd<5?390:450,isOpen=mins>=openAt&&mins<1260;
var t=isOpen?'PRÁVĚ OTEVŘENO · DO 21:00':(mins<openAt?'DNES OTEVÍRÁME V '+(wd<5?'6:30':'7:30'):'ZÍTRA OTEVÍRÁME V '+(((wd+1)%7)<5?'6:30':'7:30'));
document.getElementById('statusText').textContent=t;
document.getElementById('statusDot').style.background=isOpen?'#0A0A0A':'#B3261E';
document.querySelectorAll('.day').forEach(function(d){if(+d.dataset.i===wd){d.style.background='#0A0A0A';d.style.color='#FFD400';}});
var f=function(n){return n.toLocaleString('cs-CZ');};
var r=document.getElementById('mes');
function calc(){var m=+r.value,paid=Math.min(Math.max(3,m)*1600,16800),ref=16800-paid;
document.getElementById('mVal').textContent=m;document.getElementById('paid').textContent=f(paid);
document.getElementById('refund').textContent=f(ref);document.getElementById('refundBig').textContent=f(ref);
document.getElementById('barPaid').style.width=(paid/168)+'%';document.getElementById('barRefund').style.width=(ref/168)+'%';}
r.addEventListener('input',calc);calc();
var bs=document.getElementById('btnStd'),bd=document.getElementById('btnDisc');
function setP(disc){document.querySelectorAll('.price').forEach(function(p){p.textContent=(disc?p.dataset.disc:p.dataset.std)+' Kč';});
bs.style.background=disc?'transparent':'#FFD400';bs.style.color=disc?'#FFD400':'#0A0A0A';
bd.style.background=disc?'#FFD400':'transparent';bd.style.color=disc?'#0A0A0A':'#FFD400';
bs.setAttribute('aria-pressed',!disc);bd.setAttribute('aria-pressed',disc);}
bs.addEventListener('click',function(){setP(false);});bd.addEventListener('click',function(){setP(true);});
})();
