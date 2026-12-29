"use strict";
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const SAMPLE=params.get("sample")==="1"||!location.hash.includes("token=");
const token=new URLSearchParams(location.hash.slice(1)).get("token")||"";
const API_BASE=params.get("api")||"/api";
const AIRPORT={lat:45.4706,lng:-73.7408,name:"YUL"};
let watchId=null,lastSent=0,lastPos=null,queue=[],wakeLock=null,sampleTimer=null,sampleStep=0,sharing=false;
if(SAMPLE)$("modePill").textContent="Preview sample trip";
function log(msg){const li=document.createElement("li");li.textContent=new Date().toLocaleTimeString("en-CA",{hour:"numeric",minute:"2-digit",second:"2-digit"})+"  "+msg;$("log").prepend(li)}
function showErr(msg){$("err").textContent=msg;$("err").classList.toggle("show",!!msg)}
function haversineKm(a,b){const R=6371,dLat=(b.lat-a.lat)*Math.PI/180,dLng=(b.lng-a.lng)*Math.PI/180;
 const x=Math.sin(dLat/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLng/2)**2;
 return 2*R*Math.asin(Math.sqrt(x))}
async function post(path,body){
 if(SAMPLE){log("Sample only, would POST "+path+" "+JSON.stringify(body).slice(0,140));return{ok:true,sample:true}}
 const res=await fetch(API_BASE+path,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},body:JSON.stringify(body),keepalive:true});
 if(!res.ok)throw new Error("Server "+res.status);
 return res.json().catch(()=>({ok:true}));
}
async function sendPing(pos,force){
 const now=Date.now();
 if(!force&&now-lastSent<15000)return;
 if(!force&&lastPos&&haversineKm(lastPos,pos)<0.025&&now-lastSent<30000)return;
 lastSent=now;lastPos=pos;
 const payload={lat:+pos.lat.toFixed(6),lng:+pos.lng.toFixed(6),accuracyM:Math.round(pos.accuracy||0),
  heading:pos.heading==null?null:Math.round(pos.heading),speedKmh:pos.speed==null?null:Math.round(pos.speed*3.6),
  recordedAt:new Date(now).toISOString(),clientEventId:crypto.randomUUID()};
 try{await post("/trips/current/location",payload);queue=[];
  $("lastPing").textContent="Last location sent "+new Date(now).toLocaleTimeString("en-CA")+(SAMPLE?" (sample, nothing sent)":"");
 }catch(e){queue.push(payload);log("Offline. Location queued in memory, will retry. "+e.message)}
}
function onPosition(p){
 const pos={lat:p.coords.latitude,lng:p.coords.longitude,accuracy:p.coords.accuracy,heading:p.coords.heading,speed:p.coords.speed};
 const km=haversineKm(pos,AIRPORT),etaMin=Math.max(1,Math.round(km/0.75));
 $("eta").textContent=etaMin+" min";$("dist").textContent=km.toFixed(1)+" km";$("acc").textContent=Math.round(pos.accuracy||0)+" m";
 $("statusText").textContent="Heading to "+AIRPORT.name+". Student and welfare map updating.";
 sendPing(pos,false);
}
function onGeoError(e){
 showErr(e.code===1?"Location permission denied. Allow location for this site, or use the stage buttons below. Trip emails still work.":
  "GPS unavailable right now. Keep the page open, move near a window, or use stage buttons. "+e.message);
 log("GPS error: "+e.message);
}
async function start(){
 showErr("");sharing=true;$("dot").classList.add("live");
 $("statusTitle").textContent="Sharing live location";$("startBtn").hidden=true;$("stopBtn").hidden=false;
 await post("/trips/current/stage",{stage:"driver_en_route",clientEventId:crypto.randomUUID()}).catch(e=>log(e.message));
 markStage("driver_en_route");
 try{wakeLock=await navigator.wakeLock?.request("screen")}catch(e){}
 if(SAMPLE){
  const route=[{lat:45.45,lng:-73.98},{lat:45.455,lng:-73.92},{lat:45.462,lng:-73.86},{lat:45.468,lng:-73.80},{lat:45.4706,lng:-73.7408}];
  const tick=()=>{const p=route[Math.min(sampleStep,route.length-1)];
   onPosition({coords:{latitude:p.lat,longitude:p.lng,accuracy:18,heading:82,speed:14}});
   sampleStep++;if(sampleStep>=route.length){clearInterval(sampleTimer);log("Sample driver reached YUL.")}};
  tick();sampleTimer=setInterval(tick,2500);log("Sample GPS started toward YUL. No real location collected.");
 }else{
  if(!("geolocation"in navigator)){onGeoError({code:2,message:"Geolocation not supported"});return}
  watchId=navigator.geolocation.watchPosition(onPosition,onGeoError,{enableHighAccuracy:true,maximumAge:5000,timeout:20000});
  log("GPS watch started.");
 }
}
function stop(reason){
 sharing=false;if(watchId!=null)navigator.geolocation.clearWatch(watchId);watchId=null;
 clearInterval(sampleTimer);wakeLock?.release().catch(()=>{});wakeLock=null;
 $("dot").classList.remove("live");$("statusTitle").textContent="Location sharing stopped";
 $("statusText").textContent=reason;$("startBtn").hidden=false;$("stopBtn").hidden=true;
 log("Sharing stopped: "+reason);
}
function markStage(stage){document.querySelectorAll(".stage").forEach(b=>b.classList.toggle("on",b.dataset.stage===stage))}
$("consent").addEventListener("change",e=>$("startBtn").disabled=!e.target.checked);
$("startBtn").addEventListener("click",start);
$("stopBtn").addEventListener("click",async()=>{await post("/trips/current/location/stop",{reason:"driver_stopped"}).catch(()=>{});stop("Stopped by driver.")});
document.querySelectorAll(".stage").forEach(btn=>btn.addEventListener("click",async()=>{
 const stage=btn.dataset.stage;markStage(stage);
 try{await post("/trips/current/stage",{stage,clientEventId:crypto.randomUUID()});
  log("Stage updated: "+btn.textContent.trim()+". Email queued to all parties.");
 }catch(e){showErr("Could not update stage. Check connection and tap again. "+e.message)}
 if(stage==="arrived_home"&&sharing){await post("/trips/current/location/stop",{reason:"arrived_home"}).catch(()=>{});stop("Arrived home. Sharing stopped automatically.")}
}));
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&sharing&&lastPos)sendPing(lastPos,true)});
window.addEventListener("online",()=>{if(queue.length&&lastPos)sendPing(lastPos,true)});
log(SAMPLE?"Preview mode. Add ?sample=0 with a secure token link in production.":"Secure driver link loaded.");
