(function(){var d=document.getElementById('termsDialog');if(!d)return;
document.querySelectorAll('[data-terms-open]').forEach(function(a){a.addEventListener('click',function(e){if(typeof d.showModal==='function'){e.preventDefault();if(!d.open)d.showModal();var c=d.querySelector('[data-terms-close]');if(c)c.focus();}})});
d.querySelectorAll('[data-terms-close]').forEach(function(b){b.addEventListener('click',function(){d.close()})});
d.addEventListener('click',function(e){var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});
})();
