(()=>{
const $=i=>document.getElementById(i),say=t=>{$("locMsg").textContent=t;if(!window.ehnaRoom)$("phMsg").textContent=t};
const cfg=window.FIREBASE_CONFIG;
if(!cfg)return say("لسه محتاج إعدادات Firebase في ملف config.js");
if(!window.firebase||!window.L)return say("محتاج نت عشان الخريطة تشتغل");
firebase.initializeApp(cfg);
const db=firebase.database(),marks={};let room,slot,watch=null,map;
const get=k=>{try{return localStorage.getItem(k)||""}catch(e){return ""}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const h=location.hash.slice(1);
const fresh=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>"abcdefghjkmnpqrstuvwxyz23456789"[x%31]).join("");
$("code").value=/^[A-Za-z0-9]{10,40}$/.test(h)?h:get("code")||fresh();$("who").value=get("who")||"حبيبي";set("code",$("code").value);
$("who").onchange=()=>set("who",$("who").value.trim());
$("invite").onclick=async()=>{const u=location.origin+location.pathname+"#"+$("code").value;try{if(navigator.share)await navigator.share({url:u});else{await navigator.clipboard.writeText(u);say("اللينك اتنسخ، ابعته لحبيبك")}}catch(e){say(u)}};
const show=data=>{for(const s of["a","b"]){const p=data&&data[s];
if(!p){if(marks[s]){marks[s].remove();delete marks[s]}continue}
const label=document.createElement("span");label.textContent=p.name+" • "+new Date(p.at).toLocaleString("ar-EG");
if(!marks[s])marks[s]=L.circleMarker([p.lat,p.lng],{radius:11,color:s===slot?"#e9b872":"#14b8a6",fillOpacity:.9}).addTo(map).bindTooltip(label,{permanent:true});
else marks[s].setLatLng([p.lat,p.lng]).setTooltipContent(label)}
const all=Object.values(marks);
if(data&&data.a&&data.b){const{a,b}=data,r=Math.PI/180,h=Math.sin((b.lat-a.lat)*r/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((b.lng-a.lng)*r/2)**2,km=12742*Math.asin(Math.sqrt(h));say("💞 المسافة بينكم حوالي "+(km<1?Math.round(km*1000)+" متر":km.toFixed(1)+" كم"))}if(all.length)map.fitBounds(L.featureGroup(all).getBounds().pad(.4),{maxZoom:15})};
$("join").onclick=async()=>{const code=$("code").value.trim(),who=$("who").value.trim();
if(!/^[A-Za-z0-9]{10,40}$/.test(code)||!who)return say("اكتب اسمك، وكود سري من 10 حروف أو أرقام إنجليزي على الأقل");
try{say("جاري الدخول...");const{user}=await firebase.auth().signInAnonymously();room=db.ref("rooms/"+code);slot=null;
for(const s of["a","b"]){try{await room.child("slots/"+s).set(user.uid);slot=s;break}catch(e){}}
if(!slot)return say("الكود ده عليه موبايلين بالفعل، اختاروا كود جديد");
window.ehnaRoom=room;document.dispatchEvent(new Event("ehna"));set("code",code);set("who",who);$("join").disabled=true;$("share").disabled=false;
if(!map){$("map").hidden=false;map=L.map("map").setView([31.04,31.38],9);L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map)}
room.child("loc").on("value",v=>show(v.val()));say("متصلين. دوس «شارك موقعي» لو حابب")}catch(e){say("حصلت مشكلة: "+e.message)}};
const stop=()=>{if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;room.child("loc/"+slot).remove();$("share").textContent="شارك موقعي";say("المشاركة مقفولة")};
$("share").onclick=()=>{if(watch!==null)return stop();
$("share").textContent="وقّف المشاركة";say("موقعك بيتشارك طول ما التطبيق مفتوح");
watch=navigator.geolocation.watchPosition(p=>room.child("loc/"+slot).set({lat:p.coords.latitude,lng:p.coords.longitude,name:$("who").value.trim(),at:Date.now()}).catch(e=>say(e.message)),()=>{stop();say("اسمح للتطبيق بالوصول للموقع")},{enableHighAccuracy:true})};
$("join").onclick();
})();
