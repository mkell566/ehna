(()=>{
// أشكال هولوجرام بتجري في الخلفية
const cv=document.createElement("canvas"),x=cv.getContext("2d");
cv.id="holoBg";cv.setAttribute("aria-hidden","true");
cv.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none";
document.body.prepend(cv);
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let W,H;const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)};size();addEventListener("resize",()=>{size();if(still)paint(0)});
// الأشكال: مكعب، ماسة، هرم، قلب
const cube=[],cubeE=[];for(let i=0;i<8;i++)cube.push([i&1?1:-1,i&2?1:-1,i&4?1:-1].map(v=>v*.7));
for(let i=0;i<8;i++)for(const b of[1,2,4])if(!(i&b))cubeE.push([i,i|b]);
const gem=[[1,0,0],[-1,0,0],[0,1.3,0],[0,-1.3,0],[0,0,1],[0,0,-1]],gemE=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]];
const pyr=[[0,-1.1,0],[1,.7,.6],[-1,.7,.6],[0,.7,-1.1]],pyrE=[[0,1],[0,2],[0,3],[1,2],[2,3],[3,1]];
const heart=[],heartE=[],N=24;
for(const z of[-.3,.3])for(let i=0;i<N;i++){const t=i/N*6.283,s=Math.sin(t);heart.push([16*s**3/14,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/14,z])}
for(let i=0;i<N;i++){heartE.push([i,(i+1)%N],[N+i,N+(i+1)%N]);if(i%4===0)heartE.push([i,N+i])}
const kinds=[[cube,cubeE],[gem,gemE],[heart,heartE],[pyr,pyrE]];
const items=[...Array(10)].map((_,i)=>({k:kinds[i%4],x:Math.random(),y:(i+.5)/10,s:18+Math.random()*26,v:(40+Math.random()*80)*(i%2?1:-1),a:Math.random()*6,h:170+i*17%150}));
const paint=(dt,t=0)=>{x.clearRect(0,0,W,H);x.lineCap="round";const baby=document.documentElement.classList.contains("baby");x.globalCompositeOperation=baby?"source-over":"lighter";
for(const o of items){const span=W+200;o.x=(o.x+o.v*dt/span+1)%1;o.a+=dt*.9;
const cx=o.x*span-100,cy=o.y*H+Math.sin(t/900+o.h)*24,c=Math.cos(o.a),s=Math.sin(o.a),ct=Math.cos(.45),st=Math.sin(.45),hue=baby?200+(o.h%30):o.h+Math.sin(t/1400+o.h)*30,L=baby?"50%":"80%";
const p=o.k[0].map(([a,b,d])=>{const rx=a*c+d*s,rz=d*c-a*s,ry=b*ct-rz*st,z=b*st+rz*ct,f=3.5/(3.5+z);return[cx+rx*o.s*f,cy+ry*o.s*f]});
// ذيل ضوئي ورا الشكل
const back=o.v>0?-1:1,g=x.createLinearGradient(cx,0,cx+back*o.s*5,0);g.addColorStop(0,`hsla(${hue},100%,70%,.35)`);g.addColorStop(1,`hsla(${hue},100%,70%,0)`);
x.strokeStyle=g;x.lineWidth=1.5;for(const dy of[-.45,0,.45]){x.beginPath();x.moveTo(cx+back*o.s,cy+dy*o.s);x.lineTo(cx+back*o.s*(5-Math.abs(dy)*3),cy+dy*o.s);x.stroke()}
x.beginPath();for(const[i,j]of o.k[1]){x.moveTo(...p[i]);x.lineTo(...p[j])}
x.strokeStyle=`hsla(${hue},100%,65%,.18)`;x.lineWidth=6;x.stroke();
x.strokeStyle=`hsla(${hue},85%,${L},${Math.random()<.02?.25:.75})`;x.lineWidth=1.2;x.stroke()}
// خط المسح
const scan=(t/12)%(H+160)-80,g=x.createLinearGradient(0,scan-40,0,scan+40);g.addColorStop(0,"#5ff7ff00");g.addColorStop(.5,"#5ff7ff18");g.addColorStop(1,"#5ff7ff00");x.fillStyle=g;x.fillRect(0,scan-40,W,80)};
if(still)return paint(0);
let last=0;const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!document.body.classList.contains("lite"))paint(dt,t);else x.clearRect(0,0,W,H);requestAnimationFrame(loop)};requestAnimationFrame(loop);
})();
