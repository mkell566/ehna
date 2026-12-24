(()=>{
// انترو: نجوم بتتجمع قلب، وبعدين تبقى "إحنا"
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const box=document.createElement("div");box.id="intro";
box.style.cssText="position:fixed;inset:0;z-index:50;background:#0b0312;transition:opacity .7s,transform .7s";
const cv=document.createElement("canvas");cv.style.cssText="width:100%;height:100%;display:block";
const skip=document.createElement("button");skip.textContent="تخطي";
skip.style.cssText="position:absolute;bottom:28px;left:50%;translate:-50%;background:none;color:#fff;border:1px solid #fff6;border-radius:99px;padding:6px 22px;font:inherit";
box.append(cv,skip);document.body.append(box);
const x=cv.getContext("2d"),d=Math.min(devicePixelRatio||1,2),W=innerWidth,H=innerHeight;cv.width=W*d;cv.height=H*d;x.scale(d,d);
const N=1100,R=Math.min(W,H);
const heart=[...Array(N)].map((_,i)=>{const t=i/N*6.283*7,k=.82+Math.random()*.18,s=R/48*k;return[W/2+16*Math.sin(t)**3*s,H/2-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*s]});
const word=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d",{willReadFrequently:true});
g.font=`700 ${Math.min(W*.34,190)}px Cairo,system-ui,sans-serif`;g.textAlign="center";g.textBaseline="middle";g.direction="rtl";g.fillText("إحنا",W/2,H/2);
const a=g.getImageData(0,0,W,H).data,p=[];for(let j=0;j<H;j+=3)for(let i=0;i<W;i+=3)if(a[(j*W+i)*4+3]>128)p.push([i,j]);
p.sort(()=>Math.random()-.5);return[...Array(N)].map((_,i)=>p[i%p.length]||[W/2,H/2])};
const ps=heart.map((_,i)=>{const a=Math.random()*6.283,r=Math.max(W,H)*(.6+Math.random()*.5);return{x:W/2+Math.cos(a)*r,y:H/2+Math.sin(a)*r,h:i%3?320+Math.random()*30:185,s:1+Math.random()*1.6}});
let text=null,start=0,over=false,boom=false;
const end=()=>{if(over)return;over=true;box.style.opacity=0;box.style.transform="scale(1.25)";box.style.pointerEvents="none";setTimeout(()=>box.remove(),750)};
skip.onclick=end;
const loop=t=>{if(!box.isConnected)return;start=start||t;const s=(t-start)/1000;
x.globalCompositeOperation="source-over";x.fillStyle="#0b031255";x.fillRect(0,0,W,H);x.globalCompositeOperation=text&&!boom?"source-over":"lighter";
if(s>2.4&&!text)text=word();
if(s>4.6&&!boom){boom=true;ps.forEach(p=>{const a=Math.atan2(p.y-H/2,p.x-W/2);p.vx=Math.cos(a)*(6+Math.random()*16);p.vy=Math.sin(a)*(6+Math.random()*16)})}
const goal=text||heart,beat=!text&&s>1.4?1+Math.max(0,Math.sin(s*9))*.05:1;
ps.forEach((p,i)=>{if(boom){p.x+=p.vx;p.y+=p.vy}else{const[gx,gy]=goal[i];p.x+=(W/2+(gx-W/2)*beat-p.x)*.07;p.y+=(H/2+(gy-H/2)*beat-p.y)*.07}
x.fillStyle=`hsl(${p.h},100%,70%)`;x.beginPath();x.arc(p.x,p.y,text&&!boom?p.s*.65:p.s,0,6.283);x.fill()});
// حلقة نور بتتوسع
if(s>4.6){x.strokeStyle=`rgba(95,247,255,${Math.max(0,1-(s-4.6)*2)})`;x.lineWidth=4;x.beginPath();x.arc(W/2,H/2,(s-4.6)*R*1.8,0,6.283);x.stroke()}
if(s>5.1)end();requestAnimationFrame(loop)};
requestAnimationFrame(loop);
setTimeout(end,7000);
})();
