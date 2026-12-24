(()=>{
// انترو: نجوم بتتجمع قلب، وبعدين تبقى MM
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const box=document.createElement("div");box.id="intro";
box.style.cssText="position:fixed;inset:0;z-index:50;background:#d6eeff;transition:opacity .7s,transform .7s";
const cv=document.createElement("canvas");cv.style.cssText="width:100%;height:100%;display:block;position:relative";
const skip=document.createElement("button");skip.textContent="تخطي";
skip.style.cssText="color:#12354f!important;position:absolute;bottom:28px;left:50%;translate:-50%;background:none;border:1px solid #4a9fe0;border-radius:99px;padding:6px 22px;font:inherit";
const pair=document.createElement("div");pair.style.cssText="position:absolute;left:0;right:0;bottom:80px;display:flex;justify-content:center;align-items:flex-end;direction:ltr";
for(const[c,from]of[["f",-70],["m",70]]){const i=new Image();i.src="char-"+c+".png";i.alt="";i.style.cssText="height:min(50vh,460px);max-width:46vw;object-fit:contain;margin:0 -6px";pair.append(i);
i.animate([{transform:`translateX(${from}vw)`},{transform:"none"}],{duration:2600,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"})}
box.append(cv,pair,skip);document.body.append(box);
const x=cv.getContext("2d"),d=Math.min(devicePixelRatio||1,1.5),W=innerWidth,H=innerHeight;cv.width=W*d;cv.height=H*d;x.scale(d,d);
const N=innerWidth<700?850:1200,R=Math.min(W,H),Y=H*.27;
const heart=[...Array(N)].map((_,i)=>{const t=i/N*6.283*7,k=.82+Math.random()*.18,s=R/38*k;return[W/2+16*Math.sin(t)**3*s,Y-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*s]});
const word=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d",{willReadFrequently:true});
g.font=`700 ${Math.min(W*.52,H*.3,330)}px Cairo,system-ui,sans-serif`;g.textAlign="center";g.textBaseline="middle";g.direction="ltr";g.fillText("MM",W/2,Y);
const a=g.getImageData(0,0,W,H).data,p=[];for(let j=0;j<H;j+=3)for(let i=0;i<W;i+=3)if(a[(j*W+i)*4+3]>128)p.push([i,j]);
p.sort(()=>Math.random()-.5);return[...Array(N)].map((_,i)=>p[i%p.length]||[W/2,Y])};
const ps=heart.map((_,i)=>{const a=Math.random()*6.283,r=Math.max(W,H)*(.6+Math.random()*.5);return{x:W/2+Math.cos(a)*r,y:Y+Math.sin(a)*r,h:200+Math.random()*18,l:36+Math.random()*26,s:1+Math.random()*1.6}});
let text=null,start=0,over=false,boom=false;
const end=()=>{if(over)return;over=true;box.style.opacity=0;box.style.transform="scale(1.25)";box.style.pointerEvents="none";setTimeout(()=>box.remove(),750)};
skip.onclick=end;
const loop=t=>{if(!box.isConnected)return;start=start||t;const s=(t-start)/1000;
x.globalCompositeOperation="source-over";x.fillStyle="#d6eeff66";x.fillRect(0,0,W,H);
if(s>2.4&&!text)text=word();
if(s>5.4&&!boom){boom=true;ps.forEach(p=>{const a=Math.atan2(p.y-Y,p.x-W/2);p.vx=Math.cos(a)*(6+Math.random()*16);p.vy=Math.sin(a)*(6+Math.random()*16)})}
const goal=text||heart,beat=!text&&s>1.4?1+Math.max(0,Math.sin(s*9))*.05:1;
ps.forEach((p,i)=>{if(boom){p.x+=p.vx;p.y+=p.vy}else{const[gx,gy]=goal[i];p.x+=(W/2+(gx-W/2)*beat-p.x)*.07;p.y+=(Y+(gy-Y)*beat-p.y)*.07}
x.fillStyle=`hsl(${p.h},80%,${p.l}%)`;const r=text&&!boom?p.s*2.3:p.s*2;x.fillRect(p.x-r/2,p.y-r/2,r,r)});
// حلقة نور بتتوسع
if(s>5.4){x.strokeStyle=`rgba(47,127,196,${Math.max(0,1-(s-5.4)*2)})`;x.lineWidth=4;x.beginPath();x.arc(W/2,Y,(s-5.4)*R*1.8,0,6.283);x.stroke()}
if(s>5.9)end();requestAnimationFrame(loop)};
requestAnimationFrame(loop);
setTimeout(end,8000);
})();
