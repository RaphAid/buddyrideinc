const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});

// Collapsible footer: tap or click to pin open; desktop hover previews details.
(() => {
  const items=[...document.querySelectorAll('.footer-accordion')];
  const desktop=window.matchMedia('(hover:hover) and (min-width:981px)');
  const setOpen=(item,open)=>{
    item.classList.toggle('is-open',open);
    item.querySelector('.footer-toggle').setAttribute('aria-expanded',String(open));
  };
  items.forEach(item=>{
    const btn=item.querySelector('.footer-toggle');
    btn.addEventListener('click',()=>{
      const pinned=item.dataset.pinned==='true';
      if(!desktop.matches) items.forEach(other=>{if(other!==item){other.dataset.pinned='false';setOpen(other,false)}});
      item.dataset.pinned=String(!pinned);
      setOpen(item,!pinned);
    });
    item.addEventListener('mouseenter',()=>{if(desktop.matches)setOpen(item,true)});
    item.addEventListener('mouseleave',()=>{if(desktop.matches&&item.dataset.pinned!=='true')setOpen(item,false)});
    item.addEventListener('focusin',()=>setOpen(item,true));
    item.addEventListener('focusout',e=>{if(!item.contains(e.relatedTarget)&&item.dataset.pinned!=='true')setOpen(item,false)});
  });
})();

document.querySelectorAll('section .card,section .step,.safety-card,.help-moment,.winter,.volunteer,.connect a,.grid .card').forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%4*70)+'ms';io.observe(el)});
