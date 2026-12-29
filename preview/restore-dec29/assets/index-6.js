(function(){var c=document.getElementById('journeyCard');if(!c||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function tilt(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(1000px) rotateX('+(-y*5)+'deg) rotateY('+(x*6)+'deg)'}
c.addEventListener('pointermove',tilt);c.addEventListener('pointerleave',function(){c.style.transform=''});})();
