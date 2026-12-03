const $=id=>document.getElementById(id);
const S={ar:{tag:"ترجمة فورية لأي مكان في العالم",ph:"اكتب أو الصق النص هنا…",out:"الترجمة هتظهر هنا",mic:"تكلّم",stop:"إيقاف",clear:"مسح",speak:"انطق",copy:"نسخ",copied:"اتنسخ ✓",share:"مشاركة",recent:"آخر ترجماتك (على موبايلك بس)",none:"لسه مفيش ترجمات.",auto:"اكتشاف تلقائي",det:"اللغة المكتشفة: ",off:"مفيش نت. اتأكد من الاتصال وجرّب تاني.",slow:"الخدمة مشغولة أو بطيئة. بحاول تاني…",fail:"الترجمة مقدرتش تخلص دلوقتي. جرّب تاني بعد لحظات.",novoice:"مفيش صوت متسطب للغة دي على جهازك، الترجمة نص بس.",nomic:"المتصفح ده مفيهوش تعرف على الصوت. افتح الصفحة في Chrome.",micdeny:"المايك مرفوض. اسمح بيه من إعدادات المتصفح.",ms:"مللي ثانية",ui:"EN",mText:"نص",mConv:"محادثة",convHelp:"اختار لغتك من فوق (من) ولغة الشخص التاني (إلى). دوس على زرار اللي هيتكلم، واتكلم، والترجمة بتتقال بصوت عالي.",me:"أنا",them:"هو",listening:"بسمع…",translating:"بترجم…",heard:"سمعت: ",tone:"النبرة",tStd:"آلي",tFormal:"رسمي",tCasual:"عادي",alt:"ترجمات بديلة:",toneBetaAr:"العامية المصرية تجريبية وبتغطي كلمات شائعة بس.",toneNo:"النبرة مش متاحة للغة دي في خدمات الترجمة المجانية.",autoSay:"نطق تلقائي",copyChat:"نسخ الحوار",shareChat:"مشاركة",clearChat:"مسح",chatEmpty:"الحوار فاضي لسه.",trLabel:"الترجمة",saved:"المحفوظات",phrasesTitle:"عبارات جاهزة",searchPh:"ابحث في السجل…",copyAll:"نسخ الكل",star:"احفظ",unstar:"اتحفظت ✓",noSaved:"مفيش عبارات محفوظة.",catGreet:"تحيات",catEmerg:"طوارئ",catFood:"أكل",catDir:"اتجاهات",catTravel:"سفر",mCam:"كاميرا",camPick:"صوّر أو ارفع صورة",camOcr:"بيقرأ النص…",camLoad:"بيحمّل قارئ النص…",camOcrFail:"مقدرتش أقرا نص واضح. جرب صورة أوضح وأقرب.",camNote:"القراءة على موبايلك، وأول مرة لكل لغة بتحمّل بياناتها. أحسن نتيجة مع النص المطبوع مش الخط اليدوي.",mSet:"إعدادات",phrSearch:"ابحث في العبارات…",setTheme:"المظهر",thD:"داكن",thL:"فاتح",setFs:"حجم الخط",fsS:"صغير",fsM:"عادي",fsL:"كبير",fsXL:"أكبر",setRate:"سرعة الصوت",setVoice:"صوت اللغة المختارة",voiceAuto:"تلقائي (الأفضل)",svcTitle:"حالة خدمات الترجمة المجانية",svcTest:"افحص الخدمات",svcTesting:"بفحص الخدمات…",svcOK:"شغالة",svcDown:"مش شغالة دلوقتي",svcUp:"النت مش واصل للخدمة، أو الخدمة واقفة مؤقتاً",dataTitle:"بياناتك على الموبايل ده",clrHist:"مسح السجل",clrFavs:"مسح المحفوظات",clrAll:"مسح كل حاجة",clrDone:"اتمسحت ✓",clrSure:"متأكد؟ ده هيمسح السجل والمحفوظات والإعدادات من على الموبايل ده."},
en:{tag:"Instant translation, anywhere in the world",ph:"Type or paste text here…",out:"Translation appears here",mic:"Speak",stop:"Stop",clear:"Clear",speak:"Speak",copy:"Copy",copied:"Copied ✓",share:"Share",recent:"Recent translations (on this phone only)",none:"No translations yet.",auto:"Detect language",det:"Detected: ",off:"You are offline. Check your connection and try again.",slow:"The service is busy or slow. Retrying…",fail:"Could not finish the translation right now. Please try again in a moment.",novoice:"No voice installed for this language on your device. Text only.",nomic:"This browser has no speech recognition. Open the page in Chrome.",micdeny:"Microphone blocked. Allow it in the browser settings.",ms:"ms",ui:"ع",mText:"Text",mConv:"Conversation",convHelp:"Pick your language above (from) and the other person's (to). Tap the button of whoever is speaking; the translation is spoken aloud.",me:"Me",them:"Them",listening:"Listening…",translating:"Translating…",heard:"Heard: ",tone:"Tone",tStd:"Auto",tFormal:"Formal",tCasual:"Casual",alt:"Alternatives:",toneBetaAr:"Egyptian casual is beta and covers common words only.",toneNo:"Tone is not available for this language in free translation services.",autoSay:"Auto-speak",copyChat:"Copy chat",shareChat:"Share",clearChat:"Clear",chatEmpty:"The conversation is empty.",trLabel:"Translation",saved:"Saved",phrasesTitle:"Ready phrases",searchPh:"Search history…",copyAll:"Copy all",star:"Save",unstar:"Saved ✓",noSaved:"No saved phrases.",catGreet:"Greetings",catEmerg:"Emergency",catFood:"Food",catDir:"Directions",catTravel:"Travel",mCam:"Camera",camPick:"Take or upload a photo",camOcr:"Reading text…",camLoad:"Loading the reader…",camOcrFail:"Could not read clear text. Try a closer, sharper photo.",camNote:"Reading happens on your phone; first use per language downloads its data. Best with printed text, not handwriting.",mSet:"Settings",phrSearch:"Search phrases…",setTheme:"Theme",thD:"Dark",thL:"Light",setFs:"Font size",fsS:"Small",fsM:"Normal",fsL:"Large",fsXL:"Largest",setRate:"Speech speed",setVoice:"Voice for the selected language",voiceAuto:"Auto (best)",svcTitle:"Free translation services status",svcTest:"Test services",svcTesting:"Testing services…",svcOK:"working",svcDown:"down right now",svcUp:"The service is unreachable or temporarily down",dataTitle:"Your data on this phone",clrHist:"Clear history",clrFavs:"Clear saved",clrAll:"Erase everything",clrDone:"Cleared ✓",clrSure:"Sure? This erases history, saved phrases and settings from this phone."}};
let L=localStorage.getItem("zui")||"ar";const t=k=>S[L][k];
function applyUI(){document.documentElement.lang=L;document.documentElement.dir=L==="ar"?"rtl":"ltr";$("tag").textContent=t("tag");$("src").placeholder=t("ph");if($("out").classList.contains("ph"))$("out").textContent=t("out");$("ui").textContent=t("ui");document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));$("mic").lastElementChild.textContent=recOn?t("stop"):t("mic");fillSel();renderHist();$("priv").style.direction=L==="ar"?"rtl":"ltr";$("priv").textContent=L==="ar"?"النص بيتبعت لخدمات ترجمة مجانية (Google وMyMemory) عشان يترجم، والصوت بيتعالج بخدمة التعرف على الصوت اللي في المتصفح. مفيش حساب ولا تخزين على سيرفر.":"Text is sent to free translation services (Google and MyMemory) to translate it, and speech is processed by the browser's speech recognition. No account, nothing stored on a server.";fillTone();refreshOpts();renderSaved();renderPhr();if($("hsearch"))$("hsearch").placeholder=t("searchPh");if($("psearch"))$("psearch").placeholder=t("phrSearch")}
const from=$("from"),to=$("to");
function fillSel(){const f=from.value||localStorage.getItem("zfrom")||"auto",o=to.value||localStorage.getItem("zto")||"en";const mk=(sel,auto)=>{sel.innerHTML="";if(auto){const a=document.createElement("option");a.value="auto";a.textContent="✨ "+t("auto");sel.appendChild(a)}LANGS.forEach(l=>{const op=document.createElement("option");op.value=l[0];op.textContent=l[2]+" "+l[1];sel.appendChild(op)})};mk(from,true);mk(to,false);from.value=f;to.value=o}
let recOn=false;
const bcp=c=>{const v=localStorage.getItem("zloc_"+c);if(v)return v;const l=LANGS.find(x=>x[0]===c);return l?l[3]:"en-US"};
let tone=localStorage.getItem("ztone")||"std";
const ENC=[["won't","will not"],["can't","cannot"],["don't","do not"],["doesn't","does not"],["didn't","did not"],["isn't","is not"],["aren't","are not"],["wasn't","was not"],["weren't","were not"],["i'm","I am"],["you're","you are"],["we're","we are"],["they're","they are"],["it's","it is"],["that's","that is"],["there's","there is"],["what's","what is"],["i've","I have"],["we've","we have"],["you've","you have"],["i'll","I will"],["you'll","you will"],["we'll","we will"],["let's","let us"],["gonna","going to"],["wanna","want to"],["gotta","have to"]];
const ENCAS=[["do not","don't"],["does not","doesn't"],["did not","didn't"],["cannot","can't"],["can not","can't"],["will not","won't"],["is not","isn't"],["are not","aren't"],["was not","wasn't"],["were not","weren't"],["I am","I'm"],["you are","you're"],["we are","we're"],["they are","they're"],["it is","it's"],["that is","that's"],["there is","there's"],["what is","what's"],["I have","I've"],["I will","I'll"],["let us","let's"]];
const ARC=[["ماذا","إيه"],["لماذا","ليه"],["كيف","إزاي"],["أين","فين"],["متى","إمتى"],["الآن","دلوقتي"],["أريد","عايز"],["أستطيع","أقدر"],["الذي","اللي"],["التي","اللي"],["هذا","ده"],["هذه","دي"],["أيضاً","كمان"],["فقط","بس"],["قليلاً","شوية"],["كثيراً","كتير"],["نعم","أيوه"],["جداً","قوي"],["جيد","كويس"],["صباح الخير","صباح الفل"],["مساء الخير","مساء الفل"]];
function rep(s,pairs){for(const[a,b]of pairs){const rx=new RegExp("(^|[^\\w\\u0621-\\u064A])("+a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![\\w\\u0621-\\u064A])","gi");s=s.replace(rx,(m,p,w)=>p+(/^[A-Z]/.test(w)?(w.length>1&&w===w.toUpperCase()&&!/ /.test(w)?b.toUpperCase():b.charAt(0).toUpperCase()+b.slice(1)):b))}return s}
function toneFix(txt,tl,tn){if(tn==="std")return txt;const b=tl.split("-")[0];if(b==="en")return tn==="formal"?rep(txt,ENC):rep(txt,ENCAS);if(b==="ar"&&tn==="casual")return rep(txt,ARC);return txt}
function toneOK(tl,tn){if(tn==="std")return true;const b=tl.split("-")[0];return b==="en"||(b==="ar"&&tn==="casual")}
const TC=new Map();let ctl=null,seq=0;
function firstOk(ps){return new Promise((res,rej)=>{let n=ps.length,e;ps.forEach(p=>p.then(res,x=>{e=x;if(--n===0)rej(e)}))})}
async function gtx(q,sl,tl,client,sig){const r=await fetch("https://translate.googleapis.com/translate_a/single?client="+client+"&dt=t&dt=rm&sl="+sl+"&tl="+tl+"&q="+encodeURIComponent(q),{signal:sig});if(!r.ok)throw new Error("http");const j=await r.json();const out=j[0].map(x=>x[0]).join("").normalize("NFKC");if(!out)throw new Error("empty");const rm=j[0].map(x=>x[2]||"").join(" ").trim();return{text:out,det:j[2]||null,rm:rm&&rm.toLowerCase()!==out.toLowerCase()?rm:null}}
async function mym(q,sl,tl,sig){if(sl==="auto")throw new Error("noauto");const m=c=>c==="fil"?"tl":c;const r=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(q)+"&langpair="+m(sl)+"|"+m(tl),{signal:sig});const j=await r.json();const tx=j.responseData.translatedText.normalize("NFKC");if(j.responseStatus!==200||!tx||/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(tx))throw new Error("mm");return{text:tx,det:null}}
async function race(q,sl,tl,sig){return firstOk([gtx(q,sl,tl,"gtx",sig),gtx(q,sl,tl,"dict-chrome-ex",sig),new Promise((r,j)=>setTimeout(()=>mym(q,sl,tl,sig).then(r,j),800))])}
async function tr(q,sl,tl,sig){const k=sl+">"+tl+":"+q;if(TC.has(k))return{...TC.get(k),cached:true};
 let err;for(let a=0;a<3;a++){if(sig.aborted)throw new Error("abort");if(!navigator.onLine){const e=new Error("off");throw e}
  try{const r=await race(q,sl,tl,sig);TC.set(k,r);if(TC.size>300)TC.delete(TC.keys().next().value);return r}catch(e){err=e;if(sig.aborted)throw e;if(a<2){$("warn").textContent=t("slow");$("warn").classList.remove("hide");await new Promise(r=>setTimeout(r,[400,1200][a]))}}}
 throw err||new Error("fail")}
let timer=null;
function showWarn(m){const w=$("warn");if(m){w.textContent=m;w.classList.remove("hide")}else w.classList.add("hide")}
async function run(){const q=$("src").value.trim();const my=++seq;if(ctl)ctl.abort();if(!q){setOut("");$("detected").textContent="";$("speed").textContent="";$("rm").textContent="";showWarn("");return}
 ctl=new AbortController();const sl=from.value,tl=to.value;const t0=performance.now();
 try{toneMsg();const r=await tr(q,sl,tl,ctl.signal);if(my!==seq)return;showWarn("");const tt=toneFix(r.text,tl,tone);setOut(tt);$("alts").innerHTML="";$("rm").textContent=r.rm||"";alts(q,sl,tl,tt,ctl.signal).then(a=>{if(my===seq)showAlts(a.map(x=>toneFix(x,tl,tone)).filter(x=>x.trim().toLowerCase()!==tt.trim().toLowerCase()),x=>setOut(x))}).catch(()=>{});$("speed").textContent=r.cached?"⚡ cache":"⚡ "+Math.round(performance.now()-t0)+" "+t("ms");
  const dl=r.det&&sl==="auto"?(LANGS.find(x=>x[0]===r.det||x[0].split("-")[0]===r.det)||[0,r.det])[1]:"";$("detected").textContent=dl?t("det")+dl:"";addHist(q,r.text,sl,tl)}
 catch(e){if(my!==seq||e.message==="abort"||e.name==="AbortError")return;showWarn(e.message==="off"?t("off"):t("fail"))}}
function setOut(x){const o=$("out");o.classList.remove("fadein");void o.offsetWidth;o.classList.add("fadein");if(x){o.textContent=x;o.classList.remove("ph")}else{o.textContent=t("out");o.classList.add("ph")}}
async function alts(q,sl,tl,have,sig){const ps=[gtx(q,sl,tl,"gtx",sig),gtx(q,sl,tl,"dict-chrome-ex",sig),mym(q,sl,tl,sig)];const rs=await Promise.allSettled(ps);const seen=new Set([have.trim().toLowerCase()]);const out=[];for(const r of rs){if(r.status!=="fulfilled")continue;const x=r.value.text.trim();if(x&&!seen.has(x.toLowerCase())){seen.add(x.toLowerCase());out.push(x)}if(out.length===3)break}return out}
function showAlts(list,cb){const el=$("alts");el.innerHTML="";if(!list||!list.length)return;el.appendChild(document.createTextNode(t("alt")+" "));list.forEach((x,i)=>{const s=document.createElement("span");s.className="altp";s.textContent=x;s.dir="auto";s.onclick=()=>cb(x);el.appendChild(s);if(i<list.length-1)el.appendChild(document.createTextNode(" · "))})}
function fillTone(){const s=$("tone");if(!s)return;s.innerHTML="";[["std","tStd"],["formal","tFormal"],["casual","tCasual"]].forEach(kv=>{const o=document.createElement("option");o.value=kv[0];o.textContent=t("tone")+": "+t(kv[1]);s.appendChild(o)});s.value=tone}
function fillDial(sel,c){const vs=VARIANTS[c];sel.innerHTML="";if(!vs||c==="auto"){sel.classList.add("hide");return}sel.classList.remove("hide");vs.forEach(v=>{const o=document.createElement("option");o.value=v[0];o.textContent=v[1];sel.appendChild(o)});sel.value=localStorage.getItem("zloc_"+c)||vs[0][0]}
function toneMsg(){const el=$("toneNote");if(!el)return;if(tone==="std"){el.textContent="";return}el.textContent=toneOK(to.value,tone)?(to.value.split("-")[0]==="ar"?t("toneBetaAr"):""):t("toneNo")}
function refreshOpts(){fillDial($("dFrom"),from.value);fillDial($("dTo"),to.value);toneMsg()}
$("src").addEventListener("input",()=>{clearTimeout(timer);timer=setTimeout(run,300)});
from.onchange=()=>{localStorage.setItem("zfrom",from.value);run()};to.onchange=()=>{localStorage.setItem("zto",to.value);refreshOpts();run()};
$("swap").onclick=()=>{if(from.value==="auto"){return}const a=from.value;from.value=to.value;to.value=a;const o=$("out").classList.contains("ph")?"":$("out").textContent;if(o)$("src").value=o;localStorage.setItem("zfrom",from.value);localStorage.setItem("zto",to.value);run()};
$("clr").onclick=()=>{$("src").value="";run();$("src").focus()};
$("ui").onclick=()=>{L=L==="ar"?"en":"ar";localStorage.setItem("zui",L);applyUI()};
$("copy").onclick=()=>{const x=$("out").classList.contains("ph")?"":$("out").textContent;if(!x)return;(navigator.clipboard?navigator.clipboard.writeText(x):Promise.reject()).then(()=>{$("copy").lastElementChild.textContent=t("copied");setTimeout(()=>$("copy").lastElementChild.textContent=t("copy"),1500)}).catch(()=>{})};
$("share").onclick=()=>{const x=$("out").classList.contains("ph")?"":$("out").textContent;if(!x)return;if(navigator.share)navigator.share({text:x}).catch(()=>{});else $("copy").click()};
/* voice out */
function bestVoice(b){const vs=speechSynthesis.getVoices();const l=b.toLowerCase().replace("_","-"),p=l.slice(0,2);const c=vs.filter(v=>{const x=v.lang.toLowerCase().replace("_","-");return x===l||x.startsWith(p)});if(!c.length)return null;const sc=v=>(v.lang.toLowerCase().replace("_","-")===l?4:0)+(!v.localService?3:0)+(/google|neural|natural|online|enhanced|premium/i.test(v.name)?3:0);return c.sort((a,b)=>sc(b)-sc(a))[0]}
function rateOf(){const r=parseFloat(localStorage.getItem("zrate")||"1");return isNaN(r)?1:Math.min(2,Math.max(0.5,r))}
function voiceFor(b){const pref=localStorage.getItem("zvoice_"+b);if(pref&&"speechSynthesis" in window){const v=speechSynthesis.getVoices().find(x=>x.voiceURI===pref);if(v)return v}return bestVoice(b)}
$("say").onclick=()=>{const x=$("out").classList.contains("ph")?"":$("out").textContent;if(!x||!("speechSynthesis" in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang=bcp(to.value);const v=voiceFor(u.lang);if(v)u.voice=v;else showWarn(t("novoice"));u.rate=rateOf();speechSynthesis.speak(u)};
/* voice in */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
$("mic").onclick=()=>{if(recOn){try{rec.stop()}catch(e){}return}if(!SR){showWarn(t("nomic"));return}
 rec=new SR();rec.lang=bcp(from.value==="auto"?(L==="ar"?"ar":"en"):from.value);rec.interimResults=true;rec.continuous=false;
 rec.onstart=()=>{recOn=true;$("mic").classList.add("rec");$("mic").lastElementChild.textContent=t("stop")};
 rec.onresult=e=>{let s="";for(let i=0;i<e.results.length;i++)s+=e.results[i][0].transcript;$("src").value=s;clearTimeout(timer);timer=setTimeout(run,150)};
 rec.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed")showWarn(t("micdeny"))};
 rec.onend=()=>{recOn=false;$("mic").classList.remove("rec");$("mic").lastElementChild.textContent=t("mic")};
 try{rec.start()}catch(e){}};
/* favorites */
function favs(){try{return JSON.parse(localStorage.getItem("zfavs")||"[]")}catch(e){return[]}}
function saveFavs(f){localStorage.setItem("zfavs",JSON.stringify(f))}
function renderSaved(){const f=favs(),el=$("saved");if(!el)return;el.innerHTML="";if(!f.length){el.innerHTML='<div class="meta"></div>';el.firstChild.textContent=t("noSaved");return}
 f.forEach((x,i)=>{const d=document.createElement("div");d.className="hist";d.innerHTML='<div class="a" dir="auto"></div><div class="b" dir="auto"></div><button class="del">\u2715</button>';d.children[0].textContent=x.a;d.children[1].textContent=x.b;d.querySelector(".del").onclick=e=>{e.stopPropagation();const g=favs();g.splice(i,1);saveFavs(g);renderSaved()};d.onclick=()=>{$("src").value=x.a;from.value=x.sl;to.value=x.tl;refreshOpts();setMode("text");run()};el.appendChild(d)})}
$("fav").onclick=()=>{const o=$("out").classList.contains("ph")?"":$("out").textContent;const q=$("src").value.trim();if(!o||!q)return;const f=favs();if(!f.some(x=>x.a===q&&x.b===o)){f.unshift({a:q,b:o,sl:from.value,tl:to.value});saveFavs(f.slice(0,50))}renderSaved();$("fav").lastElementChild.textContent=t("unstar");setTimeout(()=>$("fav").lastElementChild.textContent=t("star"),1500)};
/* phrasebook */
const PHRASES=[["catGreet",[["صباح الخير","Good morning"],["مساء الخير","Good evening"],["إزيك؟ عامل إيه؟","How are you?"],["أهلاً وسهلاً","Welcome"],["مع السلامة","Goodbye"],["شكراً جزيلاً","Thank you very much"]]],["catEmerg",[["أنا محتاج دكتور","I need a doctor"],["اتصل بالإسعاف","Call an ambulance"],["أنا تايه","I am lost"],["ممكن تساعدني؟","Can you help me?"],["أنا مش فاهم","I don't understand"],["فين أقرب مستشفى؟","Where is the nearest hospital?"]]],["catFood",[["ممكن المنيو؟","Can I have the menu?"],["الفاتورة لو سمحت","The bill, please"],["عايز مية","I want water"],["من غير سكر","Without sugar"],["الأكل ده حراق؟","Is this food spicy?"],["عندكم أكل نباتي؟","Do you have vegetarian food?"]]],["catDir",[["فين المحطة؟","Where is the station?"],["فين الحمام؟","Where is the bathroom?"],["على اليمين ولا على الشمال؟","Right or left?"],["ده بعيد عن هنا؟","Is it far from here?"],["عايز أروح المطار","I want to go to the airport"],["ممكن توريني على الخريطة؟","Can you show me on the map?"]]],["catTravel",[["عندكم أوضة فاضية؟","Do you have a free room?"],["بكام الليلة؟","How much per night?"],["فين أقرب صراف؟","Where is the nearest ATM?"],["عايز تاكسي","I want a taxi"],["التذكرة بكام؟","How much is the ticket?"],["معاكم حجز باسمي","I have a reservation in my name"]]]];
function renderPhr(){const el=$("phr");if(!el)return;el.innerHTML="";const q=($("psearch")&&$("psearch").value||"").trim().toLowerCase();PHRASES.forEach(cat=>{const list=cat[1].filter(p=>!q||p[0].toLowerCase().includes(q)||p[1].toLowerCase().includes(q));if(!list.length)return;const ti=document.createElement("div");ti.className="meta";ti.textContent=t(cat[0]);el.appendChild(ti);const row=document.createElement("div");row.className="row";list.forEach(p=>{const b=document.createElement("button");b.className="btn ph";b.dir="auto";b.textContent=L==="ar"?p[0]:p[1];b.onclick=()=>{from.value=L==="ar"?"ar":"en";localStorage.setItem("zfrom",from.value);refreshOpts();$("src").value=L==="ar"?p[0]:p[1];setMode("text");run();$("src").scrollIntoView({behavior:"smooth",block:"center"})};row.appendChild(b)});el.appendChild(row)})}
$("hsearch").addEventListener("input",renderHist);
$("psearch").addEventListener("input",renderPhr);
$("hcopy").onclick=()=>{const h=hist();if(!h.length){showWarn(t("chatEmpty"));return}const x=h.slice().reverse().map(v=>v.a+"\n"+t("trLabel")+": "+v.b).join("\n\n");(navigator.clipboard?navigator.clipboard.writeText(x):Promise.reject()).then(()=>{$("hcopy").lastElementChild.textContent=t("copied");setTimeout(()=>$("hcopy").lastElementChild.textContent=t("copyAll"),1500)}).catch(()=>{})};
/* history */
function hist(){try{return JSON.parse(localStorage.getItem("zhist")||"[]")}catch(e){return[]}}
function addHist(a,b,sl,tl){let h=hist().filter(x=>!(x.a===a&&x.tl===tl));h.unshift({a,b,sl,tl});localStorage.setItem("zhist",JSON.stringify(h.slice(0,20)));renderHist()}
function renderHist(){const q=($("hsearch")&&$("hsearch").value||"").trim().toLowerCase();const h=hist().filter(x=>!q||x.a.toLowerCase().includes(q)||x.b.toLowerCase().includes(q)),el=$("hist");el.innerHTML="";if(!h.length){el.innerHTML='<div class="meta"></div>';el.firstChild.textContent=t("none");return}h.forEach(x=>{const d=document.createElement("div");d.className="hist";d.innerHTML='<div class="a" dir="auto"></div><div class="b" dir="auto"></div>';d.children[0].textContent=x.a;d.children[1].textContent=x.b;d.onclick=()=>{$("src").value=x.a;from.value=x.sl;to.value=x.tl;run()};el.appendChild(d)})}
addEventListener("online",()=>run());
applyUI();if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});

/* conversation mode */
let mode="text",cRec=null;
function setMode(m){mode=m;localStorage.setItem("zmode",m);$("textMode").classList.toggle("hide",m!=="text");$("convMode").classList.toggle("hide",m!=="conv");$("camMode").classList.toggle("hide",m!=="cam");$("setMode").classList.toggle("hide",m!=="set");$("mText").classList.toggle("pri",m==="text");$("mConv").classList.toggle("pri",m==="conv");$("mCam").classList.toggle("pri",m==="cam");$("mSet").classList.toggle("pri",m==="set");if(m==="conv"){if(from.value==="auto"){from.value=L==="ar"?"ar":"en";localStorage.setItem("zfrom",from.value)}labels();refreshOpts()}}
function labels(){const nm=c=>{const l=LANGS.find(x=>x[0]===c);return l?l[1]:c};$("lblA").textContent=t("me")+" ("+nm(from.value)+")";$("lblB").textContent=t("them")+" ("+nm(to.value)+")";$("convHelp").textContent=t("convHelp")}
from.addEventListener("change",()=>mode==="conv"&&labels());to.addEventListener("change",()=>mode==="conv"&&labels());
from.addEventListener("change",()=>refreshOpts());to.addEventListener("change",()=>refreshOpts());
$("mText").onclick=()=>setMode("text");$("mConv").onclick=()=>setMode("conv");
function convAdd(who,orig,out,me){const d=document.createElement("div");d.className="cmsg "+(me?"me":"them");
 const hd=document.createElement("div");hd.className="cwho";hd.textContent=who;
 const b=document.createElement("div");b.className="cb";b.dir="auto";b.textContent=out;
 const o=document.createElement("div");o.className="co";o.dir="auto";o.textContent=orig;
 const r=document.createElement("button");r.className="creplay";r.textContent="\uD83D\uDD0A";r.setAttribute("aria-label","replay");
 r.onclick=()=>{if("speechSynthesis" in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(out);u.lang=bcp(me?to.value:from.value);const v=bestVoice(u.lang);if(v)u.voice=v;speechSynthesis.speak(u)}};
 d.appendChild(hd);d.appendChild(b);d.appendChild(o);d.appendChild(r);$("convLog").prepend(d);convTurns.unshift({me,orig,out})}
let autoSay=localStorage.getItem("zautosay")!=="off";
const convTurns=[];
function transcript(){return convTurns.slice().reverse().map(x=>(x.me?t("me"):t("them"))+": "+x.orig+"\n"+t("trLabel")+": "+x.out).join("\n\n")}
$("csay").onclick=()=>{autoSay=!autoSay;localStorage.setItem("zautosay",autoSay?"on":"off");$("csay").classList.toggle("pri",autoSay)};
$("ccopy").onclick=()=>{const x=transcript();if(!x){showWarn(t("chatEmpty"));return}(navigator.clipboard?navigator.clipboard.writeText(x):Promise.reject()).then(()=>{$("ccopy").lastElementChild.textContent=t("copied");setTimeout(()=>$("ccopy").lastElementChild.textContent=t("copyChat"),1500)}).catch(()=>{})};
$("cshare").onclick=()=>{const x=transcript();if(!x){showWarn(t("chatEmpty"));return}if(navigator.share)navigator.share({text:x}).catch(()=>{});else $("ccopy").click()};
$("cclear").onclick=()=>{convTurns.length=0;$("convLog").innerHTML="";$("convSt").textContent=""};
function turn(isMe){if(!SR){showWarn(t("nomic"));return}if(from.value==="auto"||from.value===to.value){}
 try{cRec&&cRec.abort()}catch(e){}speechSynthesis.cancel();
 const sl=isMe?from.value:to.value,tl=isMe?to.value:from.value;
 const meBtn=isMe?$("spkA"):$("spkB");cRec=new SR();cRec.lang=bcp(sl);cRec.interimResults=true;cRec.continuous=false;let got="";
 cRec.onstart=()=>{meBtn.classList.add("live");$("convSt").textContent=t("listening")};
 cRec.onresult=e=>{got="";for(let i=0;i<e.results.length;i++)got+=e.results[i][0].transcript;$("convSt").textContent=t("heard")+got};
 cRec.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed")showWarn(t("micdeny"))};
 cRec.onend=async()=>{meBtn.classList.remove("live");got=got.trim();if(!got){$("convSt").textContent="";return}$("convSt").textContent=t("translating");
  try{const c=new AbortController();const t0=performance.now();const r=await tr(got,sl,tl,c.signal);showWarn("");const tt=toneFix(r.text,tl,tone);convAdd(isMe?t("me"):t("them"),got,tt,isMe);$("convSt").textContent="⚡ "+Math.round(performance.now()-t0)+" "+t("ms");
   if(autoSay&&"speechSynthesis" in window){const u=new SpeechSynthesisUtterance(tt);u.lang=bcp(tl);u.rate=rateOf();const v=voiceFor(u.lang);if(v)u.voice=v;else showWarn(t("novoice"));speechSynthesis.speak(u)}}
  catch(e){showWarn(e.message==="off"?t("off"):t("fail"));$("convSt").textContent=""}};
 try{cRec.start()}catch(e){}}
$("csay").classList.toggle("pri",autoSay);
$("spkA").onclick=()=>turn(true);$("spkB").onclick=()=>turn(false);
$("tone").addEventListener("change",e=>{tone=e.target.value;localStorage.setItem("ztone",tone);toneMsg();run()});
$("dFrom").addEventListener("change",e=>{if(from.value!=="auto")localStorage.setItem("zloc_"+from.value,e.target.value)});
$("dTo").addEventListener("change",e=>{localStorage.setItem("zloc_"+to.value,e.target.value)});
/* camera OCR */
const TESS={"ar":"ara","en":"eng","fr":"fra","es":"spa","de":"deu","it":"ita","tr":"tur","ru":"rus","pt":"por","hi":"hin","ur":"urd","id":"ind","zh-CN":"chi_sim","ja":"jpn","ko":"kor","nl":"nld","pl":"pol","uk":"ukr","fa":"fas","he":"heb","sv":"swe","el":"ell","th":"tha","vi":"vie","bn":"ben","sw":"swa","fil":"tgl","ms":"msa","ta":"tam","te":"tel","mr":"mar","ro":"ron","cs":"ces","hu":"hun","da":"dan","fi":"fin","no":"nor","zh-TW":"chi_tra","af":"afr","am":"amh"};
let tessLib=null;
function loadJs(u){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=u;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
async function ocr(file){if(!tessLib){$("camSt").textContent=t("camLoad");await loadJs("https://cdn.jsdelivr.net/npm/tesseract.js@5.0.5/dist/tesseract.min.js");tessLib=window.Tesseract}
 const code=from.value==="auto"?(L==="ar"?"ar":"en"):from.value;const tl=TESS[code]||"eng";
 const r=await tessLib.recognize(file,tl,{logger:m=>{if(m.status==="recognizing text")$("camSt").textContent=t("camOcr")+" "+Math.round(m.progress*100)+"%"}});
 return (r&&r.data&&r.data.text||"").trim()}
$("mCam").onclick=()=>setMode("cam");
$("camPick").onclick=()=>$("camFile").click();
$("camFile").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;
 const img=$("camImg");img.src=URL.createObjectURL(f);img.style.display="block";
 $("camSt").textContent=t("camOcr");
 try{const text=await ocr(f);if(!text){$("camSt").textContent=t("camOcrFail");return}
  $("src").value=text;setMode("text");run();$("camSt").textContent="";showWarn("")}
 catch(err){$("camSt").textContent=t("camOcrFail")}});
/* settings */
function applyFs(){document.documentElement.style.setProperty("--fs",localStorage.getItem("zfont")||"1")}
applyFs();
function applyTh(){document.documentElement.dataset.theme=localStorage.getItem("ztheme")||"dark"}
applyTh();$("thSel").value=localStorage.getItem("ztheme")||"dark";
$("thSel").onchange=e=>{localStorage.setItem("ztheme",e.target.value);applyTh()};
$("fsSel").value=localStorage.getItem("zfont")||"1";
$("fsSel").onchange=e=>{localStorage.setItem("zfont",e.target.value);applyFs()};
$("rateR").value=localStorage.getItem("zrate")||"1";$("rateV").textContent=(parseFloat($("rateR").value)||1)+"x";
$("rateR").oninput=e=>{localStorage.setItem("zrate",e.target.value);$("rateV").textContent=(parseFloat(e.target.value)||1)+"x"};
function fillVoices(){const s=$("voiceSel");s.innerHTML="";const b=bcp(to.value);const o=document.createElement("option");o.value="";o.textContent=t("voiceAuto");s.appendChild(o);
 if(!("speechSynthesis" in window)){s.disabled=true;return}s.disabled=false;
 const p=b.toLowerCase().replace("_","-").slice(0,2);const pref=localStorage.getItem("zvoice_"+b);
 speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().replace("_","-").startsWith(p)).forEach(v=>{const op=document.createElement("option");op.value=v.voiceURI;op.textContent=v.name+(v.localService?"":" · cloud");s.appendChild(op)});
 s.value=pref||""}
$("voiceSel").onchange=e=>{const b=bcp(to.value);if(e.target.value)localStorage.setItem("zvoice_"+b,e.target.value);else localStorage.removeItem("zvoice_"+b)};
to.addEventListener("change",fillVoices);
if("speechSynthesis" in window){speechSynthesis.onvoiceschanged=fillVoices;fillVoices()}
async function ping(url){const t0=performance.now();const c=new AbortController();const tm=setTimeout(()=>c.abort(),6000);
 try{const r=await fetch(url,{signal:c.signal});clearTimeout(tm);if(!r.ok)return{ok:false};const j=await r.json();const txt=Array.isArray(j)?(j[0]&&j[0][0]&&j[0][0][0]||""):(j.responseData&&j.responseData.translatedText||"");if(!txt||/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(txt))return{ok:false};return{ok:true,ms:Math.round(performance.now()-t0)}}catch(e){clearTimeout(tm);return{ok:false}}}
$("svcTest").onclick=async()=>{const out=$("svcOut");out.innerHTML="";out.textContent=t("svcTesting");
 const tests=[["Google Translate","https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=en&tl=ar&q=hello"],["Google (backup)","https://translate.googleapis.com/translate_a/single?client=dict-chrome-ex&dt=t&sl=en&tl=ar&q=hello"],["MyMemory","https://api.mymemory.translated.net/get?q=hello&langpair=en|ar"]];
 const rows=await Promise.all(tests.map(async x=>{const r=await ping(x[1]);return'<div class="svc">'+(r.ok?'<span class="ok">✓</span> '+x[0]+': '+t("svcOK")+' ('+r.ms+' '+t("ms")+')':'<span class="bad">✗</span> '+x[0]+': '+t("svcDown"))+'</div>'}));
 out.innerHTML=rows.join("");if(rows.some(r=>r.includes("bad"))){const d=document.createElement("div");d.className="svc";d.textContent=t("svcUp");out.appendChild(d)}};
$("clrHist").onclick=()=>{localStorage.removeItem("zhist");renderHist();$("clrHist").textContent=t("clrDone");setTimeout(()=>$("clrHist").textContent=t("clrHist"),1500)};
$("clrFavs").onclick=()=>{localStorage.removeItem("zfavs");renderSaved();$("clrFavs").textContent=t("clrDone");setTimeout(()=>$("clrFavs").textContent=t("clrFavs"),1500)};
$("clrAll").onclick=()=>{if(!confirm(t("clrSure")))return;try{if("caches" in window)caches.keys().then(k=>k.forEach(x=>caches.delete(x)))}catch(e){}localStorage.clear();location.reload()};
$("mSet").onclick=()=>setMode("set");
setMode(localStorage.getItem("zmode")||"conv");
window.__z={run,tr,race};
