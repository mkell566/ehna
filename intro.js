(()=>{
// انترو: نجوم بتتجمع قلب، وبعدين تبقى MM
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const box=document.createElement("div");box.id="intro";
box.style.cssText="position:fixed;inset:0;z-index:50;background:#1e0b40;transition:opacity .7s,transform .7s";
const cv=document.createElement("canvas");cv.style.cssText="width:100%;height:100%;display:block;position:relative";
const skip=document.createElement("button");skip.textContent="تخطي";
skip.style.cssText="color:#f1e6ff!important;position:absolute;bottom:28px;left:50%;translate:-50%;background:none;border:1px solid #b794f6;border-radius:99px;padding:6px 22px;font:inherit";
const pair=document.createElement("div");pair.style.cssText="position:absolute;left:0;right:0;bottom:80px;display:flex;justify-content:center;align-items:flex-end;direction:ltr";
for(const[c,from]of[["f",-70],["m",70]]){const i=new Image();i.src="char-"+c+".png";i.alt="";i.style.cssText="height:min(50vh,460px);max-width:46vw;object-fit:contain;margin:0 -6px";pair.append(i);
i.animate([{transform:`translateX(${from}vw)`},{transform:"none"}],{duration:2600,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"})}
box.append(cv,pair,skip);document.body.append(box);
const x=cv.getContext("2d"),d=Math.min(devicePixelRatio||1,1.5),W=innerWidth,H=innerHeight;cv.width=W*d;cv.height=H*d;x.scale(d,d);
const N=innerWidth<700?850:1200,R=Math.min(W,H),Y=H*.27;
const heart=[...Array(N)].map((_,i)=>{const t=i/N*6.283*7,k=.82+Math.random()*.18,s=R/38*k;return[W/2+16*Math.sin(t)**3*s,Y-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*s]});
const word=(w,fs)=>{const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d",{willReadFrequently:true});
g.font=`700 ${fs}px Cairo,system-ui,sans-serif`;g.textAlign="center";g.textBaseline="middle";g.direction=/[A-Za-z]/.test(w)?"ltr":"rtl";g.fillText(w,W/2,Y,W*.94);
const a=g.getImageData(0,0,W,H).data,p=[];for(let j=0;j<H;j+=3)for(let i=0;i<W;i+=3)if(a[(j*W+i)*4+3]>128)p.push([i,j]);
p.sort(()=>Math.random()-.5);return[...Array(N)].map((_,i)=>p[i%p.length]||[W/2,Y])};
const ps=heart.map((_,i)=>{const a=Math.random()*6.283,r=Math.max(W,H)*(.6+Math.random()*.5);return{x:W/2+Math.cos(a)*r,y:Y+Math.sin(a)*r,h:262+Math.random()*28,l:60+Math.random()*25,s:1+Math.random()*1.6}});
let text=null,start=0,over=false,boom=false,act=0,nextFire=0,sparks=[];
const big=Math.min(W*.52,H*.3,330),mid=Math.min(W*.2,H*.16,170);
const scatter=()=>ps.forEach(p=>{const a=Math.random()*6.283,v=5+Math.random()*15;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v;p.free=22+Math.random()*14});
// المشاهد: قلب، MM، ميدو، مريومه، بحبك، قلب تاني
const acts=[[2.6,()=>word("MM",big)],[4.8,()=>word("ميدو",mid*1.4)],[6.6,()=>word("مريومه",mid*1.2)],[8.4,()=>word("بحبك",mid*1.4)],[10.4,()=>null]];
const fire=()=>{const cx=W*(.12+Math.random()*.76),cy=H*(.08+Math.random()*.45),h=[265,285,305,45][Math.random()*4|0];for(let i=0;i<40;i++){const a=i/40*6.283,v=1.5+Math.random()*4;sparks.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,h,life:1})}};
// قلوب ونجوم طالعة
const float=()=>{if(over)return;const e=document.createElement("span");e.textContent=["💙","✨","💖","🌸","⭐","🦋"][Math.random()*6|0];
e.style.cssText=`position:absolute;pointer-events:none;bottom:-40px;left:${Math.random()*94}%;font-size:${16+Math.random()*24}px`;box.append(e);
e.animate([{transform:"none",opacity:0},{opacity:1,offset:.15},{transform:`translate(${Math.random()*120-60}px,${-H-80}px) rotate(${Math.random()*720-360}deg)`,opacity:0}],{duration:3500+Math.random()*2500}).onfinish=()=>e.remove()};
const floats=setInterval(float,180);
// الشخصيات بترقص
const dance=[["translateY(0) rotate(0)","translateY(-28px) rotate(-6deg)","translateY(0) rotate(0)","translateY(-28px) rotate(6deg)","translateY(0) rotate(0)"],["scale(1)","scale(1.08,.94)","translateY(-55px) scale(.96,1.05)","scale(1.05,.96)","scale(1)"],["rotateY(0)","rotateY(360deg)"]];
[...pair.children].forEach((im,i)=>{im.style.transformOrigin="bottom center";
const move=(k,at,dur,n,rev)=>im.animate(dance[k].map(transform=>({transform})),{delay:at,duration:dur,iterations:n,direction:rev&&i?"reverse":"normal",composite:"replace"});
move(0,2800,1100,3,true);move(1,6200+i*200,900,3);move(2,9000,1200,1,true);move(0,10300,700,4,true)});
const end=()=>{if(over)return;over=true;clearInterval(floats);box.style.opacity=0;box.style.transform="scale(1.25)";box.style.pointerEvents="none";setTimeout(()=>box.remove(),750)};
skip.onclick=end;
const loop=t=>{if(!box.isConnected)return;start=start||t;const s=(t-start)/1000;
x.globalCompositeOperation="source-over";x.fillStyle="#1e0b4066";x.fillRect(0,0,W,H);
if(acts[act]&&s>acts[act][0]){text=acts[act][1]();act++;scatter()}
if(s>3&&s<12.6&&s>nextFire){nextFire=s+.55;fire()}
if(s>12.6&&!boom){boom=true;ps.forEach(p=>{const a=Math.atan2(p.y-Y,p.x-W/2);p.vx=Math.cos(a)*(6+Math.random()*16);p.vy=Math.sin(a)*(6+Math.random()*16)})}
const goal=text||heart,beat=s>1.4?1+Math.max(0,Math.sin(s*9))*.05:1;
ps.forEach((p,i)=>{if(boom){p.x+=p.vx;p.y+=p.vy}else if(p.free>0){p.free--;p.x+=p.vx;p.y+=p.vy;p.vx*=.92;p.vy*=.92}else{const[gx,gy]=goal[i];p.x+=(W/2+(gx-W/2)*beat-p.x)*.07;p.y+=(Y+(gy-Y)*beat-p.y)*.07}
x.fillStyle=`hsl(${p.h},80%,${p.l}%)`;const r=text&&!boom?p.s*2.3:p.s*2;x.fillRect(p.x-r/2,p.y-r/2,r,r)});
sparks=sparks.filter(k=>k.life>0);sparks.forEach(k=>{k.x+=k.vx;k.y+=k.vy;k.vy+=.05;k.life-=.016;x.fillStyle=`hsla(${k.h},85%,50%,${Math.max(0,k.life)})`;x.fillRect(k.x-2,k.y-2,4,4)});
// حلقة نور بتتوسع
if(s>12.6){x.strokeStyle=`rgba(196,160,255,${Math.max(0,1-(s-12.6)*2)})`;x.lineWidth=4;x.beginPath();x.arc(W/2,Y,(s-12.6)*R*1.8,0,6.283);x.stroke()}
if(s>13.4)end();requestAnimationFrame(loop)};
requestAnimationFrame(loop);
setTimeout(end,16000);
})();
