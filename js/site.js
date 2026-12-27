(function(){var d=document,r=d.documentElement;r.classList.add('js');
function engine(e){r.setAttribute('data-e',e);d.querySelectorAll('.sw button').forEach(function(b){var on=b.dataset.e===e;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});try{localStorage.setItem('az-engine',e)}catch(x){}}
var s='all';try{s=localStorage.getItem('az-engine')||'all'}catch(x){}engine(['ue','un','all'].indexOf(s)<0?'all':s);
d.querySelectorAll('.sw button').forEach(function(b){b.onclick=function(){engine(b.dataset.e)}});
var m=d.querySelector('.mb'),n=d.getElementById('nav');m.onclick=function(){m.setAttribute('aria-expanded',n.classList.toggle('open'))};
d.querySelectorAll('.cp').forEach(function(b){b.onclick=function(){var t=b.parentNode.querySelector('pre').textContent;function ok(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)}
if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,function(){b.textContent='Select and copy'});else b.textContent='Select and copy'}});
var q=d.getElementById('q');if(q){var f='All',L=[].slice.call(d.querySelectorAll('.clips li')),C=d.querySelectorAll('.chips button');
function go(){var w=q.value.trim().toLowerCase().replace(/_/g,' '),k=0;L.forEach(function(l){var ok=(f==='All'||l.dataset.g===f||(f==='Loop'&&l.dataset.l==='1')||(f==='Travels'&&l.dataset.r==='1'))&&l.dataset.n.indexOf(w)>=0;l.hidden=!ok;if(ok)k++});d.getElementById('cnt').textContent=k+(k===1?' clip':' clips')}
q.oninput=go;C.forEach(function(c){c.onclick=function(){f=c.dataset.f;C.forEach(function(x){x.classList.toggle('on',x===c)});go()}})}})();
