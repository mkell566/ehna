(()=>{
const $=i=>document.getElementById(i),note=t=>{const p=document.createElement("p");p.textContent=t;$("log").append(p)};
$("log").replaceChildren();note("جاري الاتصال...");
$("f").onsubmit=e=>{e.preventDefault();note("لسه مش متصل")};
document.addEventListener("ehna",()=>{
const ref=window.ehnaRoom.child("chat"),me=firebase.auth().currentUser.uid;
$("log").replaceChildren();$("log").style.cssText="min-height:200px;max-height:50vh;overflow-y:auto";
ref.limitToLast(100).on("child_added",v=>{const m=v.val(),b=document.createElement("div"),s=document.createElement("small"),t=document.createElement("div");
b.className="bubble";t.textContent=m.text;s.textContent=m.name+" • "+new Date(m.at).toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"});
s.style.cssText="color:inherit;opacity:.7;font-size:11px";
if(m.uid!==me)b.style.cssText="background:#1f4c52;margin-inline-start:auto";
b.append(t,s);$("log").append(b);$("log").scrollTop=$("log").scrollHeight},e=>note("مشكلة: "+e.message));
$("f").onsubmit=async e=>{e.preventDefault();const text=$("msg").value.trim();if(!text)return;$("msg").value="";
try{await ref.push({uid:me,name:$("who").value.trim().slice(0,30)||"حبيبي",text:text.slice(0,1000),at:Date.now()})}catch(x){$("msg").value=text;note("ما اتبعتتش: "+x.message)}};
});
})();
