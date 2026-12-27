(()=>{
const $=i=>document.getElementById(i),mk=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const get=k=>{try{return localStorage.getItem(k)||""}catch(e){return ""}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const css=mk("style");css.textContent=`
.xs{text-align:center}.xgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.xgrid b{display:block;font-size:24px}.xgrid div{border:1px solid var(--line);border-radius:14px;padding:8px}
.xl{display:block;width:100%;margin:8px 0}.xcards{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.xcards button{height:130px;font-size:30px;transition:transform .5s}.xcards button.on{font-size:16px;transform:rotateY(360deg)}
.xover{position:fixed;inset:0;z-index:45;background:#14072ee8;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center}
.xover p{white-space:pre-wrap;max-width:360px;line-height:2}
#xplay{position:sticky;top:64px;margin:0 0 8px;z-index:9;display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:18px;background:var(--card);border:1px solid var(--line)}
#xplay progress{flex:1;height:6px}`;
document.head.append(css);
const sec=title=>{const s=mk("section","","xs");s.append(mk("h2",title));return s},all=[];
// العداد
const c=sec("بداية عمري معاك ❤️"),g=mk("div","","xgrid"),hint=mk("p");c.append(g,hint);all.push(c);
const tick=()=>{const v=$("start").value,now=new Date();let a=new Date(v+"T00:00");
if(!v||a>now){g.replaceChildren();hint.textContent="اختاروا «بدأنا يوم» من الرئيسية";return}hint.textContent="";
const plus=n=>{const d=new Date(a);d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(a.getDate(),new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return d};
let m=(now.getFullYear()-a.getFullYear())*12+now.getMonth()-a.getMonth();if(plus(m)>now)m--;let s=Math.floor((now-plus(m))/1000);
g.replaceChildren(...[[m/12|0,"سنة"],[m%12,"شهر"],[s/86400|0,"يوم"],[s/3600%24|0,"ساعة"],[s/60%60|0,"دقيقة"],[s%60,"ثانية"]].map(([n,l])=>{const d=mk("div");d.append(mk("b",n),mk("small",l));return d}))};
setInterval(tick,1000);tick();
// رسايل مقفولة
const k=sec("دوس بالترتيب 🔒");let open=0;
const msgs=[["بحبك","وكل يوم أكتر من اللي قبله 💖"],["بموت فيك","ومقدرش على زعلك 🥺"],["بعشقك","وعايز أكمل عمري كله معاك 💍"]];
const btns=msgs.map(([a,b],i)=>{const x=mk("button",(i?"🔒 ":"✨ ")+a,"xl");x.onclick=()=>{if(i>open)return;x.textContent=a+" .. "+b;if(i===open){open++;if(btns[open])btns[open].textContent="✨ "+msgs[open][0]}};return x});
k.append(...btns);all.push(k);
// كروت
const f=sec("دوس على الكروت 😉"),box=mk("div","","xcards");
for(const t of["ضحكتك أحلى حاجة في يومي","لو الزمن رجع هختارك تاني","وحشتني حتى وإنت معايا","إنت بيتي وأماني"]){const x=mk("button","🤍");x.onclick=()=>{const on=x.classList.toggle("on");x.textContent=on?t:"🤍"};box.append(x)}
f.append(box);all.push(f);
// الجواب
const l=sec("جواب ليك 💌"),area=mk("textarea"),show=mk("button","افتح الجواب","go"),keep=mk("button","احفظ");
area.rows=4;area.style.width="100%";area.maxLength=2000;area.placeholder="اكتب الجواب هنا";area.value=get("x_letter");
let ref=null;
keep.onclick=()=>{put("x_letter",area.value);if(ref)ref.set(JSON.stringify(area.value)).then(()=>keep.textContent="اتحفظ ✓",()=>keep.textContent="ما اتحفظش");else keep.textContent="اتحفظ على الجهاز ده"};
area.oninput=()=>keep.textContent="احفظ";
document.addEventListener("ehna",()=>{ref=window.ehnaRoom.child("shared/x_letter");ref.on("value",s=>{try{const v=JSON.parse(s.val());if(typeof v==="string"){area.value=v;put("x_letter",v)}}catch(e){}})});
show.onclick=()=>{const o=mk("div","","xover"),p=mk("p"),x=mk("button","إغلاق"),text=[...(area.value||"لسه مفيش جواب.. اكتب واحد 💙")];let i=0;
const t=setInterval(()=>{p.textContent+=text[i++]||"";if(i>=text.length)clearInterval(t)},55);x.onclick=()=>{clearInterval(t);o.remove()};o.append(mk("h2","💌"),p,x);document.body.append(o)};
l.append(area,show," ",keep);all.push(l);
// باسورد
const lk=sec("قفل الموقع 🔐"),set=mk("button",get("x_pass")?"غيّر أو شيل الباسورد":"اعمل باسورد"),pi=mk("input"),ok=mk("button","تأكيد","go"),row=mk("div");
pi.placeholder="باسورد جديد (سيبه فاضي عشان تشيله)";pi.style.width="100%";row.hidden=true;row.append(pi,ok);set.onclick=()=>row.hidden=!row.hidden;
ok.onclick=()=>{put("x_pass",pi.value.trim());set.textContent=pi.value.trim()?"اتقفل ✓":"اتشال القفل";pi.value="";row.hidden=true};
lk.append(set,row);all.push(lk);
document.querySelector('[data-tab="fun"]').prepend(...all);
if(get("x_pass")){const o=mk("div","","xover"),i=mk("input"),b=mk("button","يلا افتح ❤️","go");o.style.cssText="z-index:60;background:#1c0b3d";i.type="password";i.placeholder="الباسورد";
b.onclick=()=>{if(i.value.trim()===get("x_pass"))o.remove();else{i.value="";i.placeholder="غلط، جرّب تاني"}};o.append(mk("h2","جاهز؟ 🤔"),i,b);document.body.append(o)}
// شريط الأغنية
const bar=mk("div");bar.id="xplay";const pb=mk("button","▶"),pr=mk("progress");pr.max=1;pr.value=0;bar.append(pb,mk("small","أغنيتنا ❤️"),pr);document.querySelector("main").prepend(bar);
pb.onclick=()=>music(!on);setInterval(()=>{pb.textContent=on?"⏸":"▶";pr.value=song.duration?song.currentTime/song.duration:0},500);
// الأغنية تشتغل لوحدها، ولو المتصفح منعها تشتغل مع أول لمسة
const first=e=>{removeEventListener("click",first,true);if(!on&&!e.target.closest("#snd,#xplay"))music(true)};addEventListener("click",first,true);music(true);
})();
