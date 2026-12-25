(()=>{
const $=i=>document.getElementById(i),say=t=>{$("locMsg").textContent=t;if(!window.ehnaRoom)$("phMsg").textContent=t};
const cfg=window.FIREBASE_CONFIG;
if(!cfg)return say("لسه محتاج إعدادات Firebase في ملف config.js");
if(!window.firebase||!window.L)return say("محتاج نت عشان الخريطة تشتغل");
firebase.initializeApp(cfg);
const db=firebase.database(),marks={};let room,slot,watch=null,map;
const get=k=>{try{return localStorage.getItem(k)||""}catch(e){return ""}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
$("code").value=get("code");$("who").value=get("who")||"حبيبي";
$("code").oninput=()=>{$("join").disabled=false};
$("who").onchange=()=>set("who",$("who").value.trim());
$("invite").onclick=async()=>{const c=$("code").value.trim();if(!c)return say("اكتب الكود الأول");try{await navigator.clipboard.writeText(c);say("الكود اتنسخ، ابعته لحبيبك")}catch(e){say(c)}};
const make=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const ago=t=>{const m=Math.floor((Date.now()-t)/6e4);return m<2?"دلوقتي":m<60?`من ${m} د`:m<1440?`من ${Math.floor(m/60)} س`:`من ${Math.floor(m/1440)} يوم`};
const face=p=>{const f=make("span","face");const c=/^char:([mf])$/.exec(p.pic||"");if(c){f.classList.add("char");const i=new Image();i.src="char-"+c[1]+".png";i.alt="";f.append(i);return f}if(/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p.pic||"")){const i=new Image();i.src=p.pic;i.alt="";f.append(i)}else f.textContent="🧍";return f};
let last=null,fitted=false;
const fit=()=>{const all=Object.values(marks);if(all.length)map.fitBounds(L.featureGroup(all).getBounds().pad(.5),{maxZoom:16})};
const show=data=>{last=data;const bar=$("people");bar.replaceChildren();let banner="";
for(const s of["a","b","c"]){const p=data&&data[s];
if(!p){if(marks[s]){marks[s].remove();delete marks[s]}continue}
const box=make("div","pin"+(s===slot?" me":""));box.append(face(p),make("b","",(s===slot?"أنا":p.name)+" • "+ago(p.at)));if(p.home)box.append(make("em","","🏠"));
const icon=L.divIcon({html:box,className:"",iconSize:[90,150],iconAnchor:[45,125]});
if(!marks[s])marks[s]=L.marker([p.lat,p.lng],{icon}).addTo(map);else marks[s].setLatLng([p.lat,p.lng]).setIcon(icon);
const btn=make("button");btn.setAttribute("aria-label",p.name);btn.append(face(p));btn.onclick=()=>map.flyTo([p.lat,p.lng],17);bar.append(btn);
if(p.home&&s!==slot)banner="🏠 "+p.name+" في البيت"}
$("homeBar").textContent=banner;$("homeBar").hidden=!banner;
if(!fitted&&Object.keys(marks).length){fitted=true;fit()}
const a=data&&data[slot],b=data&&["a","b","c"].filter(k=>k!==slot).map(k=>data[k]).find(Boolean);
if(a&&b){const r=Math.PI/180,h=Math.sin((b.lat-a.lat)*r/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((b.lng-a.lng)*r/2)**2,km=12742*Math.asin(Math.sqrt(h));say("💞 المسافة بينكم حوالي "+(km<1?Math.round(km*1000)+" متر":km.toFixed(1)+" كم"))}};
setInterval(()=>{if(map&&last)show(last)},60000);
let pos=null;
const home=()=>{try{return JSON.parse(get("home"))}catch(e){return null}};
const send=()=>{if(!pos||watch===null)return;const h=home(),m={lat:pos.latitude,lng:pos.longitude,name:$("who").value.trim().slice(0,30),at:Date.now()};
if(h&&Math.hypot(h[0]-m.lat,(h[1]-m.lng)*Math.cos(m.lat*Math.PI/180))*111000<150)m.home=true;
if(get("face"))m.pic=get("face");room.child("loc/"+slot).set(m).catch(e=>say(e.message))};
$("fit").onclick=fit;
for(const c of["m","f"])$("char"+c).onclick=()=>{set("face","char:"+c);send();say("اتختارت شخصيتك ✓")};
$("setHome").onclick=()=>{if(!pos)return say("شارك موقعك الأول، وبعدين دوس وانت في البيت");set("home",JSON.stringify([pos.latitude,pos.longitude]));send();say("اتحفظ البيت على موبايلك 🏠")};
$("setFace").onclick=()=>$("faceFile").click();
$("faceFile").onchange=async()=>{const f=$("faceFile").files[0];if(!f)return;try{const m=await createImageBitmap(f),c=document.createElement("canvas"),n=Math.min(m.width,m.height);c.width=c.height=128;c.getContext("2d").drawImage(m,(m.width-n)/2,(m.height-n)/2,n,n,0,0,128,128);set("face",c.toDataURL("image/jpeg",.75));send();say("صورتك اتغيرت ✓")}catch(e){say("الصورة ما اتقرتش")}};
$("join").onclick=async()=>{const code=$("code").value.trim(),who=$("who").value.trim();
if(!/^[A-Za-z0-9]{10,40}$/.test(code)||!who)return say("اكتب اسمك، وكود سري من 10 حروف أو أرقام إنجليزي على الأقل");
if(window.ehnaRoom){set("code",code);set("who",who);return location.reload()}
try{say("جاري الدخول...");const{user}=await firebase.auth().signInAnonymously();room=db.ref("rooms/"+code);slot=null;
for(const s of["a","b","c"]){try{await room.child("slots/"+s).set(user.uid);slot=s;break}catch(e){}}
if(!slot)return say("الكود ده عليه 3 أجهزة بالفعل، اختاروا كود جديد");
window.ehnaRoom=room;document.dispatchEvent(new Event("ehna"));set("code",code);set("who",who);$("join").disabled=true;$("share").disabled=false;
if(!map){$("map").hidden=false;map=L.map("map").setView([31.04,31.38],9);L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map);
// الخريطة بتتعمل وقسمها مستخبي، فلازم تعيد حساب مقاسها أول ما تظهر
new ResizeObserver(()=>{if($("map").offsetWidth){map.invalidateSize();fit()}}).observe($("map"))}
room.child("loc").on("value",v=>show(v.val()));say("متصلين. دوس «شارك موقعي» لو حابب")}catch(e){say("حصلت مشكلة: "+e.message)}};
const stop=()=>{if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;room.child("loc/"+slot).remove();$("share").textContent="شارك موقعي";say("المشاركة مقفولة")};
$("share").onclick=()=>{if(watch!==null)return stop();
$("share").textContent="وقّف المشاركة";say("موقعك بيتشارك طول ما التطبيق مفتوح");
watch=navigator.geolocation.watchPosition(p=>{pos=p.coords;send()},()=>{stop();say("اسمح للتطبيق بالوصول للموقع")},{enableHighAccuracy:true})};
if(get("code"))$("join").onclick();else say("اكتبوا نفس الكود السري على الموبايلين ودوسوا دخول");
})();
