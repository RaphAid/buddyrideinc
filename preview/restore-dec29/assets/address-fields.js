/* Destination address split fields, Dec 29 12:14 Toronto.
   Selecting a suggestion fills separate editable fields:
   Address line 1, Address line 2 (Optional), City, Province or State,
   Postal or ZIP code, Country.
   The hidden dropoff field is composed from the parts on every edit, so
   the existing Sheet mapping (dropoff, Google Form entry.851024497) and
   review summary stay exactly the same. Manual entry always works.
   Merge into web/site/assets/index-1.js initAddressField in Dec 30 batch:
   search input becomes [name=dropoffLine1], pick() calls fillAddress(). */
(function(){
'use strict';
var CA_POSTAL=/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
var US_ZIP=/^\d{5}(-\d{4})?$/;
function clean(v){return String(v||'').trim().replace(/\s+/g,' ')}
function composeAddress(p){
  var region=[clean(p.province),clean(p.postal).toUpperCase()].filter(Boolean).join(' ');
  return [clean(p.line1),clean(p.line2),clean(p.city),region,clean(p.country)].filter(Boolean).join(', ');
}
function validateAddress(p){
  var errors={};
  if(!clean(p.line1))errors.line1='Please add address line 1, your street address.';
  if(!clean(p.city))errors.city='Please add the city.';
  if(!clean(p.province))errors.province='Please add the province or state.';
  var postal=clean(p.postal),country=clean(p.country);
  if(!postal)errors.postal='Please add the postal or ZIP code.';
  else if(country==='Canada'&&!CA_POSTAL.test(postal))errors.postal='Canadian postal code looks like H2Z 1X4. Please check it.';
  else if(country==='USA'&&!US_ZIP.test(postal))errors.postal='USA ZIP code is 5 numbers, example 85004. Please check it.';
  else if(country&&country!=='Canada'&&country!=='USA')errors.country='BuddyRide pickups are only in Canada and the USA.';
  return errors;
}
/* Parts from a suggestion. /api/address returns parts after Dec 30 merge;
   fallback parses the label so old suggestions still split. */
function partsFromSuggestion(d){
  if(d&&d.parts)return{line1:d.parts.line1||'',line2:d.parts.line2||'',city:d.parts.city||'',
    province:d.parts.province||'',postal:d.parts.postal||'',country:d.parts.country||''};
  var bits=String((d&&d.label)||'').split(',').map(clean).filter(Boolean);
  var country='',postal='',province='',city='';
  if(bits.length&&/^(Canada|USA)$/i.test(bits[bits.length-1]))country=bits.pop();
  if(bits.length){var m=bits[bits.length-1].match(/^(.*?)\s+([A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d|\d{5}(?:-\d{4})?)$/);
    if(m){province=m[1];postal=m[2];bits.pop()}}
  if(bits.length>1)city=bits.pop();
  return{line1:bits.join(', '),line2:'',city:city,province:province,postal:postal,country:country};
}
function initAddressFields(form){
  if(!form||form.dataset.addressFieldsReady)return;form.dataset.addressFieldsReady='1';
  var names={line1:'dropoffLine1',line2:'dropoffLine2',city:'dropoffCity',
    province:'dropoffProvince',postal:'dropoffPostal',country:'dropoffCountry'};
  var els={},hidden=form.querySelector('[name=dropoff]');
  Object.keys(names).forEach(function(k){els[k]=form.querySelector('[name='+names[k]+']')});
  if(!els.line1||!hidden)return;
  function read(){var p={};Object.keys(els).forEach(function(k){p[k]=els[k]?els[k].value:''});return p}
  function sync(){hidden.value=composeAddress(read());
    hidden.dispatchEvent(new Event('input',{bubbles:true}))}
  window.BuddyRideFillAddress=function(d){var p=partsFromSuggestion(d);
    Object.keys(els).forEach(function(k){if(els[k]&&p[k]!==undefined)els[k].value=p[k]});
    sync();validate(false)};
  function validate(show){
    var errors=validateAddress(read()),first=null;
    Object.keys(els).forEach(function(k){if(!els[k])return;
      var bad=!!errors[k];els[k].closest('.field').classList.toggle('invalid',show&&bad);
      if(bad&&!first)first=els[k]});
    var box=form.querySelector('.address-error');
    if(box){var msgs=Object.keys(errors).map(function(k){return errors[k]});
      box.textContent=show?msgs.join(' '):'';box.classList.toggle('show',show&&msgs.length>0)}
    if(show&&first)first.focus();
    return Object.keys(errors).length===0;
  }
  window.BuddyRideValidateAddress=function(){sync();return validate(true)};
  Object.keys(els).forEach(function(k){if(els[k]){els[k].addEventListener('input',function(){sync();validate(false)});
    els[k].addEventListener('change',sync)}});
  sync();
}
if(typeof document!=='undefined'){
  var form=document.getElementById('rideForm')||document.querySelector('form');
  if(form)initAddressFields(form);
}
if(typeof module!=='undefined'&&module.exports)
  module.exports={composeAddress:composeAddress,validateAddress:validateAddress,partsFromSuggestion:partsFromSuggestion};
})();
