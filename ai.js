// مساعد المذاكرة: Gemini عن طريق Firebase AI Logic
const q=i=>document.getElementById(i),V="https://www.gstatic.com/firebasejs/12.4.0/";
let chat;
async function start(){
const[{initializeApp},{getAI,getGenerativeModel,GoogleAIBackend},check]=await Promise.all([import(V+"firebase-app.js"),import(V+"firebase-ai.js"),import(V+"firebase-app-check.js")]);
const app=initializeApp(window.FIREBASE_CONFIG,"ai");
const key=window.RECAPTCHA_KEY||"6Ld0NlAuAAAAAN-DejuLIggDjG5BPXzb5n8VahKx";{const ac=check.initializeAppCheck(app,{provider:new check.ReCaptchaEnterpriseProvider(key),isTokenAutoRefreshEnabled:true});
try{await Promise.race([check.getToken(ac),new Promise((_,no)=>setTimeout(()=>no(new Error("reCAPTCHA ما ردش. افتح الموقع من Chrome أو Edge، أو اقفل مانع الإعلانات")),20000))])}catch(e){throw new Error("App Check: "+e.message)}}
const model=getGenerativeModel(getAI(app,{backend:new GoogleAIBackend()}),{model:"gemini-3.8-flash",systemInstruction:"أنت مساعد مذاكرة لطلبة الثانوية العامة في مصر. رد بالعربي باختصار ووضوح، اشرح خطوة خطوة، وساعد في تنظيم الوقت مع نوم وراحة كفاية. لو مش متأكد من معلومة قول كده."});
return model.startChat();
}
const bubble=(t,mine)=>{const d=document.createElement("div");d.className="bubble";d.textContent=t;d.style.whiteSpace="pre-wrap";if(!mine)d.style.cssText+=";background:#1f4c52;margin-inline-start:auto";q("aiLog").append(d);return d};
q("aiForm").onsubmit=async e=>{e.preventDefault();const text=q("aiMsg").value.trim();if(!text)return;q("aiMsg").value="";bubble(text,true);const out=bubble("بفكر...");
try{chat=chat||await start();const r=await chat.sendMessage(text);out.textContent=r.response.text()}catch(err){out.textContent="حصلت مشكلة: "+err.message}};
