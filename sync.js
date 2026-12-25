(()=>{
const q=i=>document.getElementById(i),line=(after,id)=>{const p=document.createElement("p");p.id=id;q(after).after(p);return p};
const partner=line("moods","herMood"),herLang=line("langOut","herLang");
document.addEventListener("ehna",()=>{
const ref=window.ehnaRoom.child("shared"),me=firebase.auth().currentUser.uid;
const parse=(s,d)=>{try{return JSON.parse(s)??d}catch(e){return d}};
const fail=e=>{partner.textContent="المزامنة واقفة: "+e.message};
const put=(k,v)=>ref.child(k).set(JSON.stringify(v)).catch(fail);
const change=(k,d,fn)=>ref.child(k).transaction(s=>{const next=fn(parse(s,d));return next===undefined?undefined:JSON.stringify(next)}).catch(fail);
let data={};
const day=()=>"ans_"+Math.floor(new Date().setHours(0,0,0,0)/864e5)+"_";
q("af").onsubmit=e=>{e.preventDefault();const t=q("ans").value.trim();if(!t)return;q("ans").value="";put(day()+me,t)};
const paintAns=()=>{const mine=data[day()+me],k=Object.keys(data).find(k=>k.startsWith(day())&&k!==day()+me);
q("ansOut").textContent=mine?"إنت: "+parse(mine,"")+(k?" • "+ehnaOther()+": "+parse(data[k],""):" • مستني إجابته"):k?ehnaOther()+" رد على السؤال، جاوب عشان تشوف 👀":""};
const coupons=[...q("coupons").children],cname=b=>b.textContent.replace(" ✓","");
const paintCoupons=()=>coupons.forEach(b=>{const n=cname(b),u=used.includes(n);b.className=u?"":"go";b.textContent=u?n+" ✓":n});
coupons.forEach(b=>b.onclick=()=>{const n=cname(b);change("coupons",used,a=>a.includes(n)?a.filter(x=>x!==n):[...a,n])});
q("gf").onsubmit=e=>{e.preventDefault();const t=q("thx").value.trim();if(!t)return;q("thx").value="";change("jar",jar,a=>[...a,t])};
const paintList=()=>q("list").replaceChildren(...items.map((it,i)=>{const l=document.createElement("label"),c=document.createElement("input");l.style.display="block";c.type="checkbox";c.checked=it.done;c.onchange=()=>{const done=c.checked;change("list",items,a=>a.map((x,j)=>j===i?{...x,done}:x))};l.append(c," "+it.t);return l}));
q("lf").onsubmit=e=>{e.preventDefault();const t=q("item").value.trim();if(!t)return;q("item").value="";change("list",items,a=>[...a,{t,done:false}])};
q("lock").onclick=()=>{const text=q("letter").value.trim();if(!text)return;const o=occ[q("when").value];q("letter").value="";change("caps",caps,a=>[...a,{text,name:o.name,at:o.t.getTime()}])};
q("start").onchange=()=>put("start",q("start").value);
[...q("moods").children].forEach(b=>{const old=b.onclick;b.onclick=()=>{old();put("mood_"+me,b.textContent)}});
[...q("lang").children].forEach(b=>{const old=b.onclick;b.onclick=()=>{old();put("lang_"+me,load("lang",""))}});
const hearts=q("miss").onclick;
q("miss").onclick=()=>{hearts();put("miss",{from:me,at:Date.now()})};
q("spin").onclick=()=>{let t;do t=ideas[Math.random()*ideas.length|0];while(t===q("idea").textContent);put("idea",t)};
const empty=()=>({b:Array(9).fill(""),last:""});
const paintXo=x=>{board=x.b;cells.forEach((c,i)=>c.textContent=board[i]);const n=board.filter(Boolean).length;player=n%2?"💜":"💗";
q("turn").textContent=won()?(n%2?"💗":"💜")+" كسب 🎉":n===9?"تعادل":"دور "+player+(x.last===me?" (مستني التاني)":" (دورك)")};
cells.forEach((c,i)=>c.onclick=()=>{if(won())return;change("xo",empty(),x=>{if(x.b[i]||x.last===me)return;x.b[i]=x.b.filter(Boolean).length%2?"💜":"💗";x.last=me;return x})});
q("reset").onclick=()=>put("xo",empty());
const apply=()=>{const get=(k,d)=>parse(data[k],d),other=p=>Object.keys(data).find(k=>k.startsWith(p)&&k!==p+me);
if(data.coupons){used=get("coupons",[]);save("coupons",used);paintCoupons()}
if(data.jar){jar=get("jar",[]);save("jar",jar);jarCount()}
if(data.list){items=get("list",[]);save("list",items);paintList()}
if(data.caps){caps=get("caps",[]);save("caps",caps);drawCaps()}
if(data.start){q("start").value=get("start","");save("start",q("start").value);count()}
if(data.idea)q("idea").textContent=get("idea","");
paintXo(get("xo",empty()));paintAns();
const m=other("mood_");partner.textContent=m?"مود "+ehnaOther()+": "+get(m,""):"";
const l=other("lang_");herLang.textContent=l?"لغة "+ehnaOther()+": "+get(l,""):"";
const miss=get("miss",null);if(miss&&miss.from!==me&&miss.at>load("missSeen",0)){save("missSeen",miss.at);hearts();partner.textContent="وحشته! 💗 "+partner.textContent}};
ref.on("value",v=>{data=v.val()||{};apply()},fail);
for(const[k,v]of[["coupons",used],["jar",jar],["list",items],["caps",caps],["start",load("start","")]])if(v&&v.length)ref.child(k).transaction(s=>s??JSON.stringify(v)).catch(fail);
});
})();
