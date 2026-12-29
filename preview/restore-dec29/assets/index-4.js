(() => {
  const items=[...document.querySelectorAll('.br-footer .br-acc')];
  if(!items.length || window.__brFooterInit) return; window.__brFooterInit=true;
  const desktop=window.matchMedia('(hover:hover) and (min-width:981px)');
  const setOpen=(item,open)=>{item.classList.toggle('is-open',open);
    item.querySelector('.br-toggle').setAttribute('aria-expanded',open?'true':'false');};
  items.forEach(item=>{
    const btn=item.querySelector('.br-toggle');
    btn.addEventListener('click',()=>{
      const pinned=item.dataset.pinned==='true';
      if(!desktop.matches) items.forEach(o=>{if(o!==item){o.dataset.pinned='false';setOpen(o,false);}});
      item.dataset.pinned=pinned?'false':'true'; setOpen(item,!pinned);
    });
    item.addEventListener('mouseenter',()=>{if(desktop.matches) setOpen(item,true);});
    item.addEventListener('mouseleave',()=>{if(desktop.matches && item.dataset.pinned!=='true') setOpen(item,false);});
    item.addEventListener('focusin',()=>setOpen(item,true));
  });
})();
