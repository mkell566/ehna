(()=>{
// عمق 3D بيتحرك مع اللمس وميل الموبايل
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const css=document.createElement("style");css.textContent=`
[data-tab]{perspective:800px}
section{will-change:rotate}
section h2,.hero .clock{translate:var(--px,0) var(--py,0)}`;
document.head.append(css);
let tx=0,ty=0,gx=0,gy=0,x=0,y=0,held=false,raf=0,base=null;
const clamp=v=>Math.max(-1,Math.min(1,v));
const root=document.documentElement.style;
const move=(el,a,b)=>{if(el)el.style.translate=a||b?`${a}px ${b}px`:""};
const frame=()=>{const lite=document.body.classList.contains("lite"),busy=document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
const wx=lite||busy?0:held?tx:gx,wy=lite||busy?0:held?ty:gy;
x+=(wx-x)*.12;y+=(wy-y)*.12;
const done=Math.abs(wx-x)<.002&&Math.abs(wy-y)<.002;if(done){x=wx;y=wy}
const deg=Math.hypot(x,y)*11,flat=deg<.05;
const tab=document.querySelector("[data-tab]:not([hidden])");
if(tab){tab.style.perspectiveOrigin=`50% ${innerHeight/2-tab.getBoundingClientRect().top}px`;
for(const s of tab.querySelectorAll("section"))if(!s.querySelector("#map"))s.style.rotate=flat?"":`${-y} ${x} 0 ${deg}deg`}
root.setProperty("--px",x*9+"px");root.setProperty("--py",y*6+"px");
// طبقات الخلفية بتتحرك بعمق مختلف
move(document.getElementById("holoBg"),-x*26,-y*20);
move(document.querySelector(".bgc.f"),x*34,y*16);move(document.querySelector(".bgc.m"),x*34,y*16);
const stage=document.querySelector(".stage");if(stage)stage.style.rotate=flat?"":`${-y} ${x} 0 ${deg*3}deg`;
raf=done?0:requestAnimationFrame(frame)};
const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
const at=(cx,cy)=>{held=true;tx=clamp(cx/innerWidth*2-1);ty=clamp(cy/innerHeight*2-1);kick()};
const touch=e=>{if(e.target.closest("#map,nav,#gate"))return;at(e.touches[0].clientX,e.touches[0].clientY)};
const release=()=>{held=false;kick()};
addEventListener("touchstart",touch,{passive:true});addEventListener("touchmove",touch,{passive:true});
addEventListener("touchend",release,{passive:true});addEventListener("touchcancel",release,{passive:true});
addEventListener("pointermove",e=>{if(e.pointerType==="mouse")at(e.clientX,e.clientY)},{passive:true});
document.documentElement.addEventListener("mouseleave",release);
// ميل الموبايل (آيفون محتاج إذن بعد ضغطة)
const tilt=e=>{if(e.gamma===null||e.beta===null)return;if(!base)base={g:e.gamma,b:e.beta};
base.g+=(e.gamma-base.g)*.01;base.b+=(e.beta-base.b)*.01;
gx=clamp((e.gamma-base.g)/25);gy=clamp((e.beta-base.b)/25);kick()};
const listen=()=>addEventListener("deviceorientation",tilt);
const D=window.DeviceOrientationEvent;
if(D&&D.requestPermission)document.getElementById("enter").addEventListener("click",()=>D.requestPermission().then(r=>{if(r==="granted")listen()}).catch(()=>{}));
else listen();
addEventListener("scroll",kick,{passive:true});
})();
