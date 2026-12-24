(()=>{
const css=document.createElement("style");css.textContent=`
main{position:relative;z-index:1}nav{z-index:10!important}
section{background:color-mix(in srgb,var(--card) 52%,transparent)!important}
.bgc{position:fixed;bottom:70px;height:min(58vh,430px);z-index:0;pointer-events:none;transform-origin:50% 100%;filter:drop-shadow(0 0 18px color-mix(in srgb,var(--g) 60%,transparent))}
.bgc.f{left:max(-10px,calc(50vw - 420px));animation:swayF 5s ease-in-out infinite}
.bgc.m{right:max(-10px,calc(50vw - 420px));animation:swayM 5s ease-in-out -2.5s infinite}
@keyframes swayF{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translate(10px,-16px) rotate(3deg)}}
@keyframes swayM{0%,100%{transform:translateY(0) rotate(2deg)}50%{transform:translate(-10px,-16px) rotate(-3deg)}}
.lite .bgc{animation:none}`;
document.head.append(css);
for(const c of["f","m"]){const i=new Image();i.src="char-"+c+".png";i.alt="";i.className="bgc "+c;document.body.append(i)}
})();
