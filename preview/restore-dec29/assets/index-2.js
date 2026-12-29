(function(){
var steps=[].slice.call(document.querySelectorAll('[data-how-step]'));
var progress=document.getElementById('howProgress');
function openStep(index){
 steps.forEach(function(step,i){
  var open=i===index;
  step.classList.toggle('is-open',open);
  step.querySelector('.how-toggle').setAttribute('aria-expanded',open?'true':'false');
  step.querySelector('.how-panel').hidden=!open;
 });
 if(progress)progress.style.height=((index+1)/steps.length*100)+'%';
}
steps.forEach(function(step,i){
 step.querySelector('.how-toggle').addEventListener('click',function(){
  if(step.classList.contains('is-open'))return;
  openStep(i);
 });
});
openStep(0);
})();
