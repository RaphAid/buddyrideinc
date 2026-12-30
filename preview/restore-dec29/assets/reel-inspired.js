/* Reel inspired preview layer. Progressive enhancement only. */
(function(){"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
/* Gentle card tilt on desktop, max 3 degrees, never on forms */
if(!reduced&&fine){document.querySelectorAll(".card,.safety-card").forEach(function(card){
 if(card.closest("form"))return;card.classList.add("br-tilt");
 card.addEventListener("pointermove",function(e){var r=card.getBoundingClientRect();
  var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  card.style.transform="perspective(900px) rotateX("+(-y*3)+"deg) rotateY("+(x*3)+"deg) translateY(-4px)";});
 card.addEventListener("pointerleave",function(){card.style.transform="";});
});}
/* Brand accent presets, remembered on this device */
var saved="classic";try{saved=localStorage.getItem("buddyride_accent")||"classic";}catch(e){}
document.documentElement.setAttribute("data-br-accent",saved);
var footer=document.querySelector("footer");if(!footer)return;
var picker=document.createElement("div");picker.className="br-accent-picker";
picker.setAttribute("aria-label","Preview accent colour");
picker.innerHTML="<span>Preview accent</span>";
[["classic","BuddyRide classic"],["harbour","Harbour blue"],["lime","Lime"],["navy","Navy"]].forEach(function(item){
 var b=document.createElement("button");b.type="button";b.className="br-accent-dot";
 b.dataset.accent=item[0];b.title=item[1];b.setAttribute("aria-label",item[1]);
 b.setAttribute("aria-pressed",String(saved===item[0]));
 b.addEventListener("click",function(){saved=item[0];
  document.documentElement.setAttribute("data-br-accent",saved);
  picker.querySelectorAll(".br-accent-dot").forEach(function(x){x.setAttribute("aria-pressed",String(x===b));});
  try{localStorage.setItem("buddyride_accent",saved);}catch(e){}
  if(window.BuddyRideToast)BuddyRideToast("Preview accent: "+item[1]);});
 picker.appendChild(b);});
footer.appendChild(picker);
})();
