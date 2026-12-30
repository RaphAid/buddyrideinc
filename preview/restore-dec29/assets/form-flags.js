/* Country flags + icons for booking form, reference design Dec 29.
   University is not here: institutions show their own logo, see institution-flight.js. */
(function(){
var CA='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40"><rect width="60" height="40" fill="#fff"/><rect width="15" height="40" fill="#d80621"/><rect x="45" width="15" height="40" fill="#d80621"/><path fill="#d80621" d="M30 7l2.2 5.4 4-2.6-1.2 5 5.2-1.4-3.4 4.6 4.4 1-4.8 2.6 2 4-4.6-2.4L32 28h-4l-1.8-4.8-4.6 2.4 2-4-4.8-2.6 4.4-1-3.4-4.6 5.2 1.4-1.2-5 4 2.6z"/></svg>';
var US='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40">'+Array.from({length:13},function(_,i){return '<rect y="'+(i*40/13).toFixed(2)+'" width="60" height="'+(40/13+.2).toFixed(2)+'" fill="'+(i%2?'#fff':'#b22234')+'"/>'}).join('')+'<rect width="26" height="21.5" fill="#3c3b6e"/>'+Array.from({length:9},function(_,r){return Array.from({length:r%2?5:6},function(_,c){return '<circle cx="'+(2.4+c*4.3+(r%2?2.1:0)).toFixed(1)+'" cy="'+(2.2+r*2.2).toFixed(1)+'" r="1" fill="#fff"/>'}).join('')}).join('')+'</svg>';
var FLAG={Canada:'data:image/svg+xml,'+encodeURIComponent(CA),USA:'data:image/svg+xml,'+encodeURIComponent(US)};
var ISO={Ghana:'GH',Nigeria:'NG',Cameroon:'CM',Kenya:'KE',Ethiopia:'ET','South Africa':'ZA',Uganda:'UG',Tanzania:'TZ',Rwanda:'RW',Senegal:'SN',"Cote d'Ivoire":'CI',Benin:'BJ',Togo:'TG',Mali:'ML',Niger:'NE',Chad:'TD',Sudan:'SD',Egypt:'EG',Morocco:'MA',Algeria:'DZ',Tunisia:'TN',Libya:'LY',Angola:'AO',Zambia:'ZM',Zimbabwe:'ZW',Botswana:'BW',Namibia:'NA',Mozambique:'MZ',Madagascar:'MG',Mauritius:'MU',India:'IN',Pakistan:'PK',Bangladesh:'BD',Nepal:'NP','Sri Lanka':'LK',China:'CN',Japan:'JP','South Korea':'KR',Vietnam:'VN',Philippines:'PH',Indonesia:'ID',Malaysia:'MY',Singapore:'SG',Thailand:'TH','United Arab Emirates':'AE',Qatar:'QA','Saudi Arabia':'SA',Turkey:'TR',Iran:'IR',Iraq:'IQ',Israel:'IL',Jordan:'JO',Lebanon:'LB','United Kingdom':'GB',Ireland:'IE',France:'FR',Germany:'DE',Netherlands:'NL',Belgium:'BE',Spain:'ES',Portugal:'PT',Italy:'IT',Switzerland:'CH',Austria:'AT',Poland:'PL',Ukraine:'UA',Russia:'RU',Sweden:'SE',Norway:'NO',Denmark:'DK',Finland:'FI',Greece:'GR',Canada:'CA','United States':'US',Mexico:'MX',Brazil:'BR',Argentina:'AR',Chile:'CL',Colombia:'CO',Peru:'PE',Venezuela:'VE',Ecuador:'EC',Bolivia:'BO',Paraguay:'PY',Uruguay:'UY',Guyana:'GY',Jamaica:'JM','Trinidad and Tobago':'TT',Bahamas:'BS',Barbados:'BB',Haiti:'HT','Dominican Republic':'DO',Cuba:'CU',Australia:'AU','New Zealand':'NZ',Fiji:'FJ','Papua New Guinea':'PG',Liberia:'LR','Sierra Leone':'SL',Guinea:'GN','Burkina Faso':'BF',Gabon:'GA',Congo:'CG','DR Congo':'CD',Malawi:'MW',Lesotho:'LS',Eswatini:'SZ',Somalia:'SO',Eritrea:'ER',Djibouti:'DJ',Gambia:'GM','Guinea-Bissau':'GW','Cabo Verde':'CV','Sao Tome and Principe':'ST',Comoros:'KM',Seychelles:'SC',Afghanistan:'AF',Myanmar:'MM',Cambodia:'KH',Laos:'LA',Mongolia:'MN',Taiwan:'TW','Hong Kong':'HK',Kuwait:'KW',Oman:'OM',Bahrain:'BH',Yemen:'YE',Palestine:'PS',Cyprus:'CY',Georgia:'GE',Armenia:'AM',Azerbaijan:'AZ',Kazakhstan:'KZ',Uzbekistan:'UZ',Kyrgyzstan:'KG',Tajikistan:'TJ',Turkmenistan:'TM',Bhutan:'BT',Maldives:'MV',Brunei:'BN','Timor-Leste':'TL',Albania:'AL',Andorra:'AD',Belarus:'BY','Bosnia and Herzegovina':'BA',Bulgaria:'BG',Croatia:'HR',Czechia:'CZ',Estonia:'EE',Hungary:'HU',Iceland:'IS',Kosovo:'XK',Latvia:'LV',Liechtenstein:'LI',Lithuania:'LT',Luxembourg:'LU',Malta:'MT',Moldova:'MD',Monaco:'MC',Montenegro:'ME','North Macedonia':'MK',Romania:'RO','San Marino':'SM',Serbia:'RS',Slovakia:'SK',Slovenia:'SI','Vatican City':'VA','Antigua and Barbuda':'AG','Costa Rica':'CR',Dominica:'DM',Grenada:'GD',Guatemala:'GT',Honduras:'HN',Nicaragua:'NI',Panama:'PA','Saint Kitts and Nevis':'KN','Saint Lucia':'LC','Saint Vincent and the Grenadines':'VC',Suriname:'SR',Belize:'BZ','El Salvador':'SV',Kiribati:'KI','Marshall Islands':'MH',Micronesia:'FM',Nauru:'NR',Palau:'PW',Samoa:'WS','Solomon Islands':'SB',Tonga:'TO',Tuvalu:'TV',Vanuatu:'VU'};
function emoji(cc){return cc.replace(/./g,function(c){return String.fromCodePoint(127397+c.charCodeAt(0))})}
function flagHTML(country){
 if(FLAG[country])return '<img alt="" src="'+FLAG[country]+'">';
 var cc=ISO[country];return cc?emoji(cc):'';
}
var ICONS={
 airport:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 19h19"/><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(90 12 11)"/></svg>',
 university:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4L2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/></svg>',
 fromCountry:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>'};
function countryOf(name,value){
 value=(value||'').trim();
 if(name==='fromCountry')return ISO[value]?value:'';
 if(/, Canada$/.test(value)||value==='Canada')return 'Canada';
 if(/, USA$/.test(value)||value==='USA')return 'USA';
 return '';
}
['airport','fromCountry'].forEach(function(name){
 var input=document.querySelector('#rideForm [name="'+name+'"]');if(!input)return;
 var field=input.closest('.field'),combo=input.closest('.combo');
 field.classList.add('has-icon');
 var icon=document.createElement('span');icon.className='field-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML=ICONS[name];field.appendChild(icon);
 var chip=document.createElement('span');chip.className='flag-chip';chip.setAttribute('aria-hidden','true');combo.insertBefore(chip,input);
 function update(){var c=countryOf(name,input.value);chip.innerHTML=c?flagHTML(c):'';chip.classList.toggle('on',!!c)}
 input.addEventListener('input',update);input.addEventListener('change',update);update();
 /* flags inside suggestion list */
 new MutationObserver(function(){
  combo.querySelectorAll('.suggest button').forEach(function(btn){
   if(btn.dataset.flagged)return;btn.dataset.flagged='1';
   var label=btn.querySelector('span'),tag=btn.querySelector('small');
   var c=name==='fromCountry'?(label?label.textContent.trim():''):countryOf(name,(label?label.textContent:'')+', '+((tag&&/Canada/.test(tag.textContent))?'Canada':(tag&&/USA/.test(tag.textContent))?'USA':''));
   if(name!=='fromCountry'&&label)c=countryOf(name,label.textContent);
   var html=c?flagHTML(c):'';
   if(html&&label){var s=document.createElement('span');s.className='suggest-flag';s.innerHTML=html;btn.insertBefore(s,label)}
  });
 }).observe(combo,{childList:true,subtree:true});
});
})();
