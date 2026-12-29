(function(){var steps=[].slice.call(document.querySelectorAll('.flow-step'));if(!steps.length)return;var i=0,timer;
function show(n){steps.forEach(function(s,k){s.classList.toggle('active',k===n)});i=n}
function loop(){timer=setInterval(function(){show((i+1)%steps.length)},2600)}
setTimeout(function(){show(0);loop()},1200);
steps.forEach(function(s,k){s.addEventListener('click',function(){clearInterval(timer);show(k);loop()})});})();
