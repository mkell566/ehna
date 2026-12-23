(()=>{
const $=i=>document.getElementById(i),say=t=>$("phMsg").textContent=t;
$("addPh").onclick=()=>say("لسه ما دخلتش بالكود: افتح «الموقع» ودوس «دخول». "+$("locMsg").textContent);
document.addEventListener("ehna",()=>{
const ref=window.ehnaRoom.child("photos"),boxes={};
say("صوركم الخاصة 💛");
ref.on("child_added",v=>{const d=document.createElement("div"),i=new Image(),x=document.createElement("button");
i.src=v.val();i.alt="صورة";x.textContent="✕";x.setAttribute("aria-label","مسح الصورة");
let sure=false;x.onclick=()=>{if(!sure){sure=true;x.textContent="تأكيد المسح؟";return}ref.child(v.key).remove()};
d.append(i,x);boxes[v.key]=d;$("album").prepend(d)},e=>say(e.message));
ref.on("child_removed",v=>{if(boxes[v.key])boxes[v.key].remove()});
$("addPh").onclick=()=>$("phFile").click();
$("phFile").onchange=async()=>{const f=$("phFile").files[0];if(!f)return;
try{say("جاري الرفع...");const bm=await createImageBitmap(f),k=Math.min(1,1000/Math.max(bm.width,bm.height)),c=document.createElement("canvas");
c.width=bm.width*k;c.height=bm.height*k;c.getContext("2d").drawImage(bm,0,0,c.width,c.height);
await ref.push(c.toDataURL("image/jpeg",.7));say("اتضافت 💛")}catch(e){say("ما اترفعتش: "+e.message)}$("phFile").value=""};
});
})();
