'use strict';
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const menu=one('.burger'), nav=one('#nav');
function toggleMenu(show){
  menu.setAttribute('aria-expanded',String(show));
  nav.classList.toggle('open',show);
}
menu.addEventListener('click',()=>toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
for(const button of all('[data-art]'))button.addEventListener('click',()=>{
  const path=button.dataset.art;
  const source=one('.art source'),img=one('.art img');
  img.alt=button.getAttribute('aria-label');
  source.srcset=(path==='keyart'?'keyart-s':path)+'.webp';
  img.src=path+'.webp';
  for(const item of all('[data-art]'))item.setAttribute('aria-pressed',String(item===button));
});
const trailer=one('#video'),play=one('[data-video]');
if(trailer && trailer.showModal){
  const film=trailer.querySelector('video');
  play.addEventListener('click',e=>{
    e.preventDefault();
    trailer.showModal();
    if(!film.getAttribute('src'))film.src=play.href;
    film.play().catch(()=>{});
  });
  one('[data-close]').addEventListener('click',()=>trailer.close());
  trailer.addEventListener('click',e=>{if(e.target===trailer)trailer.close()});
  trailer.addEventListener('close',()=>film.pause());
}
for(const btn of all('[data-group-filter]'))btn.addEventListener('click',()=>{
  const g=btn.dataset.groupFilter;
  for(const b of all('[data-group-filter]'))b.setAttribute('aria-pressed',String(btn===b));
  for(const entry of all('[data-group]'))entry.hidden=g!=='all' && g!==entry.dataset.group;
});
for(const share of all('[data-share]'))share.addEventListener('click',async()=>{
  const canonical=one('link[rel=canonical]').href;
  const label=share.querySelector('span');
  try{
    await navigator.clipboard.writeText(canonical);
    label.textContent='Ссылка скопирована';
    clearTimeout(share.messageTimeout);
    share.messageTimeout=setTimeout(()=>label.textContent='Скопировать ссылку',2300);
  }catch{window.prompt('Скопируй адрес страницы',canonical)}
});