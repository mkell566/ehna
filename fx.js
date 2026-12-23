(()=>{
let ctx,on=true,last=0,start=null;
try{on=localStorage.getItem("fx")!=="0"}catch(e){}
const tone=(from,to,len,vol,type="sine")=>{if(!on)return;try{ctx=ctx||new AudioContext();ctx.resume();
const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len);
g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+len)}catch(e){}};
const tap=()=>tone(900,500,.08,.18),swipe=()=>{if(Date.now()-last<250)return;last=Date.now();tone(260,620,.18,.07,"triangle")};
document.addEventListener("click",e=>{if(e.target.closest("button,input[type=checkbox],select"))tap()},true);
document.addEventListener("touchstart",e=>start=e.touches[0],{passive:true});
document.addEventListener("touchmove",e=>{const t=e.touches[0];if(start&&Math.hypot(t.clientX-start.clientX,t.clientY-start.clientY)>40){swipe();start=t}},{passive:true});
addEventListener("wheel",swipe,{passive:true});
const b=document.createElement("button");b.id="fxBtn";b.setAttribute("aria-label","أصوات النقر والسحب");
b.style.cssText="position:fixed;top:12px;left:120px;z-index:5;width:46px;height:46px;padding:0;border-radius:50%;color:var(--g)";
const paint=()=>{b.textContent="♪";b.style.opacity=on?1:.4;b.style.textDecoration=on?"none":"line-through"};
b.onclick=()=>{on=!on;try{localStorage.setItem("fx",on?"1":"0")}catch(e){}paint();tap()};paint();document.body.append(b);
})();
