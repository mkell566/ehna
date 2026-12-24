(()=>{
const $=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const css=$("style");css.textContent=`
main{perspective:1200px;padding-top:56px!important}
section{transform-style:preserve-3d;transition:transform .25s ease-out;box-shadow:0 2px 0 #e9b87266,0 7px 0 #06222a,0 22px 40px #0009,inset 0 1px 0 #ffffff22}
section.in{animation:flip .6s cubic-bezier(.2,.8,.2,1) backwards}
@keyframes flip{from{opacity:0;transform:rotateX(-35deg) translateY(50px) scale(.94)}}
section>.holo{position:absolute;inset:0;border-radius:inherit;pointer-events:none;overflow:hidden}
.holo:before{content:"";position:absolute;top:0;bottom:0;width:60%;background:linear-gradient(105deg,transparent,#5ff7ff1f,#ff7ae61a,#ffe38a1a,transparent);transform:translateX(-120%);animation:sheen 6s ease-in-out infinite}
@keyframes sheen{60%,100%{transform:translateX(280%)}}
.go,nav button[aria-current=true]{box-shadow:0 5px 0 #064a56,0 10px 18px #0007}.go:active{transform:translateY(4px) scale(.97);box-shadow:0 1px 0 #064a56}
h1{color:#bffcff;text-shadow:0 0 8px #22e6ff,0 0 24px #22e6ff99,2px 0 #ff5fd288,-2px 0 #5fffd088}
.stage{height:190px;display:grid;place-items:center;perspective:700px;position:relative;margin-bottom:8px}
.gem{width:90px;height:90px;position:relative;transform-style:preserve-3d;animation:spin3 9s linear infinite;cursor:pointer}
.gem i{position:absolute;inset:0;border:2px solid #5ff7ff;border-radius:50%;box-shadow:0 0 14px #22e6ff,inset 0 0 14px #22e6ff66}
.gem b{position:absolute;inset:0;display:grid;place-items:center;font-size:54px;color:#ff8fe0;text-shadow:0 0 18px #ff5fd2}
@keyframes spin3{from{transform:rotateX(-18deg) rotateY(0)}to{transform:rotateX(-18deg) rotateY(360deg)}}
.base{position:absolute;bottom:4px;width:170px;height:34px;border-radius:50%;background:radial-gradient(#5ff7ffaa,transparent 70%)}
.stage:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(#0000 0 3px,#5ff7ff12 3px 4px);pointer-events:none}
.pop3{position:fixed;left:50%;top:50%;z-index:20;pointer-events:none;font-size:26px;color:#ff8fe0;animation:burst 1s ease-out forwards}
@keyframes burst{to{transform:translate(var(--x),var(--y)) scale(1.8) rotate(200deg);opacity:0}}
.orb{width:120px;height:120px;margin:12px auto;border-radius:50%;background:radial-gradient(circle at 32% 30%,#fff,#5ff7ff 25%,#0e7490 65%,#041c22);box-shadow:0 0 40px #22e6ff88;transition:transform 4s ease-in-out;transform:scale(.7)}
.lite *{animation:none!important}.lite #bg,.lite .holo{display:none}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
document.head.append(css);
const sections=[...document.querySelectorAll("section")];
sections.forEach(s=>s.append($("div","holo")));
const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);x.target.addEventListener("animationend",e=>{if(e.target===x.target)x.target.classList.remove("in")})}}));
sections.forEach(s=>io.observe(s));
let frame=0,active=null;
const flat=()=>{if(active)active.style.transform="";active=null};
document.addEventListener("pointermove",e=>{if(frame||document.body.classList.contains("lite"))return;frame=requestAnimationFrame(()=>{frame=0;const s=e.target.closest&&e.target.closest("section");if(s!==active)flat();if(!s||e.target.closest("input,select,#map,#log,#aiLog"))return flat();active=s;const r=s.getBoundingClientRect();s.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*7}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*5}deg)`})},{passive:true});
["pointerup","pointercancel","pointerleave"].forEach(n=>document.addEventListener(n,flat,{passive:true}));
const home=document.querySelector('[data-tab="home"]'),stage=$("div","stage"),gem=$("div","gem");
[0,60,120].forEach(a=>{const i=$("i");i.style.transform=`rotateY(${a}deg)`;gem.append(i)});
gem.append($("b","","❤"));stage.append($("div","base"),gem);home.prepend(stage);
gem.onclick=()=>{for(let i=0;i<16;i++){const h=$("span","pop3","❤"),a=i/16*6.283;h.style.setProperty("--x",Math.cos(a)*150+"px");h.style.setProperty("--y",Math.sin(a)*150+"px");document.body.append(h);setTimeout(()=>h.remove(),1000)}};
const card=(tab,title)=>{const s=$("section");s.style.textAlign="center";s.append($("h2","",title),$("div","holo"));document.querySelector(`[data-tab="${tab}"]`).append(s);return s};
const msgs=["وجودك بيفرق في يومي 💛","فخور بيك وبتعبك","خد نفس، انت ماشي صح","ابعت لحبيبك كلمة حلوة دلوقتي","ضحكتك أحلى حاجة","ادعي لنا النهارده 🤲","كل يوم سوا مكسب"];
const gift=card("home","مفاجأة النهارده 🎁"),open=$("button","go","افتح"),out=$("p");gift.append(open,out);
open.onclick=()=>{out.textContent=msgs[Math.floor(Date.now()/864e5)%msgs.length];gem.onclick()};
const br=card("study","استراحة تنفّس 🫧"),orb=$("div","orb"),say=$("p","","دقيقة هدوء بين المذاكرة"),go=$("button","go","ابدأ");br.append(orb,say,go);
let t=null;go.onclick=()=>{if(t){clearInterval(t);t=null;go.textContent="ابدأ";say.textContent="";orb.style.transform="";return}let n=0;const step=()=>{const inn=n++%2===0;say.textContent=inn?"خد نفس...":"طلّعه بهدوء...";orb.style.transform=inn?"scale(1.1)":"scale(.7)"};go.textContent="إيقاف";step();t=setInterval(step,4000)};
let lite=false;try{lite=localStorage.getItem("lite")==="1"}catch(e){}
const lb=$("button","","⚡");lb.setAttribute("aria-label","وضع خفيف للأداء");lb.style.cssText="position:fixed;top:12px;left:174px;z-index:5;width:46px;height:46px;padding:0;border-radius:50%";
const paint=()=>{document.body.classList.toggle("lite",lite);lb.style.background=lite?"var(--a)":""};
lb.onclick=()=>{lite=!lite;try{localStorage.setItem("lite",lite?"1":"0")}catch(e){}flat();paint()};paint();document.body.append(lb);
})();
