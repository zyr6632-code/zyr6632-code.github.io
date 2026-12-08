'use strict';
const intro=document.getElementById('intro'),home=document.getElementById('home');
const mq=matchMedia('(max-width:767px)');
function fit(){document.querySelectorAll('.fit').forEach(el=>{const w=+el.dataset.width,h=+el.dataset.height;const scale=Math.min(innerWidth/w,el.closest('#intro')?innerHeight/h:1,1);el.style.width=w*scale+'px';el.style.height=h*scale+'px';el.firstElementChild.style.transform=`scale(${scale})`;});}
function show(page,historyMode='push'){const main=page==='1:2';intro.hidden=main;home.hidden=!main;fit();window.scrollTo(0,0);const hash=main?'#home':'#intro';if(historyMode==='push'&&location.hash!==hash){try{history.pushState({},'',hash);}catch(e){location.hash=hash;}}}
function scrollToNode(id){const el=document.getElementById((mq.matches?'m-':'n-')+id.replace(':','-'));if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}
const viewer=document.getElementById('viewer'),fullImage=document.getElementById('fullImage');
function activate(el){if(el.dataset.page)show(el.dataset.page);else if(el.dataset.scroll)scrollToNode(el.dataset.scroll);else if(el.dataset.image){fullImage.src=el.dataset.image;viewer.showModal();}}
document.addEventListener('click',e=>{const el=e.target.closest('[data-page],[data-scroll],[data-image]');if(el){e.preventDefault();activate(el);}});document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!['BUTTON','A'].includes(e.target.tagName)&&e.target.matches('[data-page],[data-scroll],[data-image]')){e.preventDefault();activate(e.target);}});
document.getElementById('closeViewer').onclick=()=>viewer.close();viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});viewer.addEventListener('close',()=>fullImage.removeAttribute('src'));
window.addEventListener('resize',fit);window.addEventListener('popstate',()=>show(location.hash==='#home'?'1:2':'19:2','none'));show(location.hash==='#home'?'1:2':'19:2','none');
