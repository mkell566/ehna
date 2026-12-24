(()=>{
const $=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const get=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
// الخلفية، الكارت، الخط، التمييز ١، التمييز ٢
const themes={"بيبي بلو":["#cfeaff","#f4faff","#4a9fe0","#7cc4f5","#2f7fc4"],"ورد":["#2b0620","#4d0f38","#e11d74","#ff6b6b","#ffd1dc"],"غروب":["#2a0a2e","#4a1548","#ff5e62","#c026d3","#ffc371"],"بنفسج":["#150a3a","#2a1668","#7c3aed","#db2777","#c4b5fd"],"ليلة قمر":["#050b2e","#101c55","#2563eb","#7c3aed","#fde68a"],"كرز":["#2d0308","#560b17","#dc143c","#ff4d8d","#ffb3c1"],"بحر":["#061a1f","#0d3a44","#0d9488","#2563eb","#7df9ff"]};
const moods={"ورد بيقع":["🌹","🌸","🌷"],"قلوب":["💖","💕","💘"],"نجوم":["✨","⭐","🌟"],"فوانيس":["🏮","🌙","✨"],"فراشات":["🦋","🌺"],"هادي":[]};
const css=$("style");css.textContent=`
body{background:radial-gradient(circle at 15% 10%,color-mix(in srgb,var(--a) 55%,transparent),transparent 45%),radial-gradient(circle at 85% 80%,color-mix(in srgb,var(--b) 55%,transparent),transparent 45%),var(--bg) fixed!important}
section{background:linear-gradient(160deg,color-mix(in srgb,var(--card) 94%,var(--a)),color-mix(in srgb,var(--card) 90%,#000))!important;border-color:color-mix(in srgb,var(--g) 50%,transparent)!important}
#gate{background:radial-gradient(circle,var(--a),var(--bg))!important}
nav{background:color-mix(in srgb,var(--card) 92%,transparent)!important}
nav button .ic{width:34px;height:34px;padding:7px;border-radius:13px;color:#fff;filter:drop-shadow(0 4px 3px #0008);background:radial-gradient(circle at 30% 22%,#ffffffcc,transparent 34%),linear-gradient(145deg,var(--c1),var(--c2));box-shadow:0 4px 0 color-mix(in srgb,var(--c2) 55%,#000),inset 0 -3px 5px #0005}
nav button[aria-current=true] .ic{animation:hop 1.6s ease-in-out infinite}
@keyframes hop{50%{transform:translateY(-4px) rotateY(20deg)}}
.fall{position:fixed;top:-40px;z-index:1;pointer-events:none;animation:fall linear infinite;filter:drop-shadow(0 3px 3px #0006)}
@keyframes fall{to{transform:translate3d(40px,110vh,0) rotate(320deg)}}
.lite .fall,.lite .trail{display:none}
.trail{position:fixed;pointer-events:none;z-index:20;animation:fade .8s ease-out forwards}@keyframes fade{to{transform:translateY(-35px) scale(.3);opacity:0}}
#pal{position:fixed;top:66px;left:12px;right:12px;max-width:420px;z-index:30;background:var(--card);border:1px solid var(--g);border-radius:24px;padding:14px;box-shadow:0 20px 50px #000a;text-align:center}
#pal button{margin:4px}`;
css.textContent+=`
.baby{--ink:#12354f!important;--mute:#456b87!important;--line:#b5dcf7!important;color-scheme:light!important}
.baby body,.baby #gate{background:linear-gradient(160deg,#e6f5ff,#bfe2fd) fixed!important;color:var(--ink)}
.baby section{background:#ffffffb8!important;box-shadow:0 4px 0 #a9d4f5,0 16px 30px #4a9fe033!important}
.baby nav{background:#ffffffe6!important}.baby .ic{--c1:#8fd0ff;--c2:#4a9fe0}
.baby nav button .ic{background:linear-gradient(145deg,#8fd0ff,#3f8fd4)!important;box-shadow:0 4px 0 #2f6f9f!important}
.baby nav button[aria-current=true],.baby nav button[aria-current=true] small{color:#fff}
.baby input,.baby select,.baby textarea,.baby button:not(.go):not([aria-current=true]){background-color:#ffffffcc;color:var(--ink)}
.baby .clock div{background:#e3f3ff!important;color:#1f6fb2!important;border-color:#a9d4f5!important}.baby .clock small{color:#456b87}
.baby .hero{color:#12354f!important}
.baby h1{color:#1f6fb2;text-shadow:0 0 12px #fff,0 0 26px #7cc4f5}
.baby .go,.baby .hero,.baby nav button[aria-current=true]{box-shadow:0 5px 0 #2f6f9f,0 10px 18px #4a9fe044!important}
.baby .bubble{background:linear-gradient(135deg,#3f8fd4,#5aaeea)!important;color:#fff!important}
.baby .gem i{border-color:#3f8fd4;box-shadow:0 0 14px #7cc4f5}.baby .gem b,.baby .pop3{color:#3f8fd4;text-shadow:0 0 18px #7cc4f5}`;
document.head.append(css);
document.querySelector('meta[name="theme-color"]').content="#bfe2fd";
const icons=[["#ff8a5b","#e11d74"],["#ff5f9e","#b5179e"],["#34d399","#0d9488"],["#60a5fa","#4f46e5"],["#fbbf24","#ea580c"],["#c084fc","#6d28d9"]];
document.querySelectorAll("nav button").forEach((b,i)=>{b.style.setProperty("--c1",icons[i%6][0]);b.style.setProperty("--c2",icons[i%6][1])});
let theme=get("theme2","بيبي بلو"),mood=get("mood3","ورد بيقع");
const setTheme=n=>{const t=themes[n=themes[n]?n:"بيبي بلو"],r=document.documentElement.style;["--bg","--card","--a","--b","--g"].forEach((k,i)=>r.setProperty(k,t[i]));theme=n;put("theme2",n);document.documentElement.classList.toggle("baby",n==="بيبي بلو")};
const setMood=n=>{mood=n;put("mood3",n);document.querySelectorAll(".fall").forEach(e=>e.remove());const list=moods[n]||[];if(!list.length)return;
for(let i=0;i<14;i++){const s=$("span","fall",list[i%list.length]);s.style.cssText=`left:${(i*37)%100}vw;font-size:${14+(i%4)*5}px;animation-duration:${9+(i%5)*2}s;animation-delay:-${i*1.3}s;opacity:.75`;document.body.append(s)}};
const pal=$("div");pal.id="pal";pal.hidden=true;
const group=(title,obj,pick)=>{pal.append($("p","",title));Object.keys(obj).forEach(n=>{const b=$("button","",n);if(obj===themes)b.style.cssText=`background:linear-gradient(135deg,${obj[n][2]},${obj[n][3]});color:#fff`;b.onclick=()=>pick(n);pal.append(b)})};
group("🎨 الألوان",themes,setTheme);group("✨ الأجواء",moods,setMood);
const close=$("button","go","تمام");close.onclick=()=>pal.hidden=true;pal.append($("p"),close);
const open=$("button","","🎨");open.setAttribute("aria-label","الألوان والأجواء");open.style.cssText="position:fixed;top:12px;left:228px;z-index:5;width:46px;height:46px;padding:0;border-radius:50%";open.onclick=()=>pal.hidden=!pal.hidden;
document.body.append(open,pal);setTheme(theme);setMood(mood);
let last=0;document.addEventListener("pointermove",e=>{if(Date.now()-last<90||document.body.classList.contains("lite"))return;last=Date.now();const h=$("span","trail","💗");h.style.left=e.clientX-8+"px";h.style.top=e.clientY-8+"px";document.body.append(h);setTimeout(()=>h.remove(),800)},{passive:true});
})();
