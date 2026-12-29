(function(){
  var nums=[].slice.call(document.querySelectorAll('.num[data-count-up]'));
  if(!nums.length) return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if(!('IntersectionObserver' in window) || !window.requestAnimationFrame) return;
  function animate(el, delay){
    var target=parseInt(el.getAttribute('data-count-up'),10);
    var suffix=el.getAttribute('data-count-suffix')||'';
    if(!isFinite(target)) return;
    var duration=1400, start=null;
    function frame(now){
      if(start===null) start=now+delay;
      var t=(now-start)/duration;
      if(t<0){ el.textContent='0'+suffix; requestAnimationFrame(frame); return; }
      if(t>=1){ el.textContent=target+suffix; return; }
      var eased=1-Math.pow(1-t,3);
      el.textContent=Math.round(target*eased)+suffix;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting) return;
      io.unobserve(entry.target);
      animate(entry.target, nums.indexOf(entry.target)*90);
    });
  },{threshold:0.35, rootMargin:'0px 0px -8% 0px'});
  nums.forEach(function(el){
    el.textContent='0'+(el.getAttribute('data-count-suffix')||'');
    io.observe(el);
  });
})();
