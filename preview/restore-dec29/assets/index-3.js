/* Winter cities: add a city here and its Explore button, panel and the Winter cities count update automatically. */
const WINTER_CITIES=[
 {name:"Montreal",province:"Quebec",airport:"Montreal (YUL), Canada",airportLabel:"Montreal (YUL), Canada",points:["Pickup at Montreal Trudeau airport, YUL.","Get around with STM metro and bus. An OPUS card covers both.","French and English are both spoken. Winters are cold and snowy, so dress in layers."]},
 {name:"Guelph",province:"Ontario",airport:"Toronto Pearson (YYZ), Canada",airportLabel:"Toronto Pearson (YYZ), Canada",points:["Most students land at Toronto Pearson, YYZ, then ride to Guelph.","Get around with Guelph Transit buses. The University of Guelph is close to downtown.","A smaller, friendly city. Snow boots and a warm coat help in January."]},
 {name:"Toronto",province:"Ontario",airport:"Toronto Pearson (YYZ) or Billy Bishop (YTZ)",airportLabel:"Toronto Pearson (YYZ), Canada",points:["Pickup at Toronto Pearson, YYZ, or Billy Bishop, YTZ.","Get around with TTC subway, streetcar and bus using a Presto card. The UP Express links Pearson to downtown.","A big city with many student communities. Plan extra time for winter travel."]},
 {name:"Winnipeg",province:"Manitoba",airport:"Winnipeg (YWG), Canada",airportLabel:"Winnipeg (YWG), Canada",points:["Pickup at Winnipeg airport, YWG.","Get around with Winnipeg Transit buses using a Peggo card.","Winters are very cold and windy. A heavy coat, hat, gloves and boots are a must."]}
];
(function(){
 var wrap=document.getElementById('winterCities'),panel=document.getElementById('cityExplorePanel');
 if(!wrap||!panel)return;
 var open=-1;
 WINTER_CITIES.forEach(function(city,i){
  var b=document.createElement('button');
  b.type='button';b.className='city-explore';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','cityExplorePanel');
  b.innerHTML='Explore '+city.name+' <span class="chev" aria-hidden="true">\u2304</span>';
  b.addEventListener('click',function(){
   if(open===i){open=-1;panel.hidden=true;b.setAttribute('aria-expanded','false');return;}
   open=i;
   wrap.querySelectorAll('.city-explore').forEach(function(x){x.setAttribute('aria-expanded','false')});
   b.setAttribute('aria-expanded','true');
   panel.innerHTML='<h3>'+city.name+', '+city.province+'</h3><p class="city-sub">Airport: '+city.airport+'</p><ul>'+city.points.map(function(p){return '<li>'+p+'</li>'}).join('')+'</ul><a class="city-book" href="#rideForm" data-airport="'+city.airportLabel+'">Book your free pickup in '+city.name+'</a>';
   panel.hidden=false;
   var book=panel.querySelector('.city-book');
   book.addEventListener('click',function(){
    var airport=document.querySelector('#rideForm [name="airport"]');
    if(airport&&!airport.value){airport.value=book.getAttribute('data-airport');airport.dispatchEvent(new Event('change',{bubbles:true}));}
   });
  });
  wrap.appendChild(b);
 });
 document.querySelectorAll('.num[data-count-up]').forEach(function(el){
  var label=el.parentElement&&el.parentElement.querySelector('.label');
  if(label&&label.textContent.trim()==='Winter cities'){el.setAttribute('data-count-up',String(WINTER_CITIES.length));el.setAttribute('aria-label',String(WINTER_CITIES.length));el.textContent=String(WINTER_CITIES.length);}
 });
})();
