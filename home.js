(()=>{
const css=document.createElement("style");css.textContent=`
#homeIcons{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;margin:28px 0}
#homeIcons button{grid-column:span 2;display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 4px;border-radius:24px;font-weight:700}
#homeIcons button:nth-child(4){grid-column:2/span 2}
#homeIcons .ic{width:56px;height:56px;padding:12px;box-sizing:border-box;border-radius:18px;color:#fff;background:linear-gradient(145deg,var(--c1),var(--c2))}
.baby #homeIcons .ic{background:linear-gradient(145deg,#8fd0ff,#3f8fd4);box-shadow:0 4px 0 #2f6f9f}`;
css.textContent+=`
@media (pointer:coarse){.fall,#bg,.holo{display:none!important}.bgc{animation:none!important}section{backdrop-filter:none!important}}`;
document.head.append(css);
const box=document.createElement("div");box.id="homeIcons";
for(const b of document.querySelectorAll("nav button:not([data-go=home])")){
const c=b.cloneNode(true);c.removeAttribute("aria-current");const go=c.dataset.go;delete c.dataset.go;
c.style.cssText=b.style.cssText;c.onclick=()=>{b.click();scrollTo(0,0)};box.append(c)}
document.querySelector('[data-tab="home"]').prepend(box);
})();
