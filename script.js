document.addEventListener('DOMContentLoaded',()=>{
  const yearEl=document.getElementById('year');
  if(yearEl){yearEl.textContent=String(new Date().getFullYear());}
  const toggle=document.querySelector('.nav-toggle');
  const menu=document.getElementById('nav-menu');
  if(toggle&&menu){
    toggle.addEventListener('click',()=>{
      const open=menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open? 'true':'false');
    });
  }
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const id=a.getAttribute('href');
      if(!id||id==='#')return;
      const el=document.querySelector(id);
      if(el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth',block:'start'});
        history.replaceState(null,'',id);
      }
    });
  });
});
