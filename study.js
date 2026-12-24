(()=>{
const q=i=>document.getElementById(i),get=()=>{try{return JSON.parse(localStorage.getItem("study"))||{}}catch(e){return{}}};
const st={subs:[],hours:6,exam:"",...get()},save=()=>{try{localStorage.setItem("study",JSON.stringify(st))}catch(e){}};
const mk=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};
const score=s=>s.left*s.hard;
const plan=()=>{const list=st.subs.filter(s=>s.left>0).sort((a,b)=>score(b)-score(a)),blocks=Math.max(1,Math.floor(st.hours*60/55)),count=new Map,out=[];
for(let i=0;i<blocks&&list.length;i++){const open=list.filter(s=>(count.get(s)||0)<s.left);if(!open.length)break;
const s=open.sort((a,b)=>score(b)/((count.get(b)||0)+1)-score(a)/((count.get(a)||0)+1))[0];count.set(s,(count.get(s)||0)+1);out.push(s)}return out};
const draw=()=>{q("subs").replaceChildren(...st.subs.map((s,i)=>{const p=mk("p",`${s.name}: باقي ${s.left} درس `),x=mk("button","✕");x.setAttribute("aria-label","مسح المادة");x.onclick=()=>{st.subs.splice(i,1);save();draw()};p.append(x);return p}));
q("plan").replaceChildren(...plan().map((s,i)=>{const p=mk("p",`${i+1}. ${s.name} (45 دقيقة + 10 راحة) `),b=mk("button","خلصت درس ✓");b.onclick=()=>{s.left=Math.max(0,s.left-1);save();draw()};p.append(b);return p}));
const days=st.exam?Math.ceil((new Date(st.exam)-Date.now())/864e5):0,total=st.subs.reduce((n,s)=>n+s.left,0);
q("pace").textContent=days>0&&total?`باقي ${days} يوم على الامتحان، محتاج حوالي ${(total/days).toFixed(1)} درس في اليوم`:""};
q("hours").value=st.hours;q("exam").value=st.exam;
q("hours").onchange=()=>{st.hours=Math.min(12,Math.max(1,+q("hours").value||6));q("hours").value=st.hours;save();draw()};
q("exam").onchange=()=>{st.exam=q("exam").value;save();draw()};
q("sf").onsubmit=e=>{e.preventDefault();const name=q("sname").value.trim(),left=Math.floor(+q("sleft").value);if(!name||!(left>0))return;st.subs.push({name,left,hard:+q("shard").value});save();e.target.reset();draw()};
let timer=null,end=0;
q("focus").onclick=()=>{if(timer){clearInterval(timer);timer=null;q("focus").textContent="ابدأ تركيز 45 دقيقة";q("clockS").textContent="";return}
end=Date.now()+45*6e4;q("focus").textContent="إيقاف";const tick=()=>{const l=Math.max(0,Math.round((end-Date.now())/1000));q("clockS").textContent=`${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`;
if(!l){clearInterval(timer);timer=null;q("focus").textContent="ابدأ تركيز 45 دقيقة";q("clockS").textContent="برافو! خد 10 دقايق راحة ☕"}};tick();timer=setInterval(tick,500)};
q("ask").onclick=async()=>{const t=`أنا في تالتة ثانوي وبذاكر ${st.hours} ساعات في اليوم. المواد والدروس الباقية: ${st.subs.map(s=>s.name+" "+s.left).join("، ")}. ${q("pace").textContent}. اعمل لي جدول أسبوعي واقعي فيه مراجعة وحل امتحانات وراحة ونوم كفاية.`;
try{await navigator.clipboard.writeText(t);q("ask").textContent="اتنسخ ✓ الصقه في أي مساعد ذكي"}catch(e){q("askOut").textContent=t}};
draw();
})();
