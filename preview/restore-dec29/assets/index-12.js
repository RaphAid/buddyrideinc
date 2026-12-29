(function(){
 var links=[].slice.call(document.querySelectorAll('.links a[href^="#"]'));
 if(!links.length||!('IntersectionObserver' in window))return;
 var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&map[e.target.id]){links.forEach(function(a){a.classList.remove('active')});map[e.target.id].classList.add('active')}})},{rootMargin:'-30% 0px -60% 0px'});
 Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el)});
})();
