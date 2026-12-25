// أسامينا: كل موبايل بيختار هو مين مرة واحدة
(()=>{
const names=["ميدو","مريومه"];
const get=()=>{try{return localStorage.getItem("who")||""}catch(e){return ""}};
window.ehnaMe=()=>names.includes(get())?get():"";
window.ehnaOther=()=>{const i=names.indexOf(get());return i<0?"حبيبك":names[1-i]};
const who=document.getElementById("who"),enter=document.getElementById("enter");
const row=document.createElement("div");row.className="row";row.style.justifyContent="center";
names.forEach(n=>{const b=document.createElement("button");b.className="go";b.textContent="أنا "+n;b.style.cssText="font-size:18px;padding:10px 24px";
b.onclick=()=>{try{localStorage.setItem("who",n)}catch(e){}who.value=n;enter.click()};row.append(b)});
if(window.ehnaMe()){enter.textContent="ادخل يا "+window.ehnaMe()}else{enter.hidden=true;enter.after(row)}
})();
