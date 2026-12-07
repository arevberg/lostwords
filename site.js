'use strict';
const menu=document.querySelector('#menu');
const nav=document.querySelector('#nav');
const opened=()=>menu.getAttribute('aria-expanded')==='true';
function toggle(open){
  menu.setAttribute('aria-expanded',String(open));
  menu.firstChild.data=document.documentElement.lang==='en'?(open?'Close ':'Menu '):(open?'Lukk ':'Meny ');
}
menu.hidden=false;
menu.onclick=()=>toggle(!opened());
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&opened()){toggle(false);menu.focus()}
});
for(const event of ['click','focusin'])document.addEventListener(event,e=>{
  if(opened()&&!menu.contains(e.target)&&!nav.contains(e.target))toggle(false);
});
const dialog=document.querySelector('dialog');
if(dialog?.showModal){
  const image=dialog.querySelector('img');
  for(const link of document.querySelectorAll('[data-shot]'))link.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    image.src=link.href;
    image.alt=link.querySelector('img').alt;
    dialog.showModal();
  };
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclick=e=>{
    const r=dialog.getBoundingClientRect();
    if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
  };
}

for(const link of document.querySelectorAll('[data-language]'))link.addEventListener('click',()=>{try{localStorage.setItem('lostwords.website.language',link.dataset.language)}catch(_){}});

try { const preferred=localStorage.getItem('lostwords.website.language'); const isEnglish=document.documentElement.lang==='en'; if(document.body.classList.contains('home') && preferred==='en' && !isEnglish)location.replace('en/index.html'); else if(document.body.classList.contains('home') && preferred==='nb' && isEnglish)location.replace('../index.html'); } catch (_) {}
