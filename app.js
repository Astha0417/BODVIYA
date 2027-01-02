const $=i=>document.getElementById(i),E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem("bv2_"+k))??d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem("bv2_"+k,JSON.stringify(v))}catch(e){}};
const tabs=[["home","🏠","Home"],["food","🥗","Food"],["yoga","🧘","Yoga"],["move","🏃","Exercise"],["gym","🏋️","Gym"],["meds","💊","Meds"],["research","📚","Research"],["me","📊","Me"]];
function go(id){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id===id));[...$("nav").children].forEach(b=>b.classList.toggle("on",b.dataset.go===id));scrollTo(0,0)}
window.bodviyaGo=go;
tabs.forEach(([id,i,n])=>{const b=E("button",id==="home"?"on":"",`<span>${i}</span>${n}`);b.dataset.go=id;$("nav").append(b)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)go(b.dataset.go)});
function chips(box,names,fn){names.forEach((n,i)=>{const b=E("button","chip"+(i?"":" on"),n);b.onclick=()=>{[...box.children].forEach(c=>c.classList.remove("on"));b.classList.add("on");fn(n)};box.append(b)});fn(names[0])}

/* food */
const F=`Fruit|🥭|Mango|Vitamin A, vitamin C
Fruit|🍌|Banana|Potassium, quick energy
Fruit|🍎|Apple|Fibre
Fruit|🍊|Orange|Vitamin C
Fruit|🍈|Guava (amrud)|Vitamin C, fibre
Fruit|🍈|Papaya|Vitamin A, vitamin C
Fruit|🍉|Watermelon|Water
Fruit|🍈|Muskmelon|Water, vitamin A
Fruit|🍇|Grapes|Water, antioxidants
Fruit|🔴|Pomegranate (anar)|Fibre, vitamin C
Fruit|🍍|Pineapple|Vitamin C
Fruit|🍐|Pear|Fibre
Fruit|🟢|Amla|Vitamin C
Fruit|🟤|Chikoo|Fibre, energy
Fruit|🟣|Jamun|Fibre, antioxidants
Fruit|🍓|Strawberry|Vitamin C
Fruit|🥝|Kiwi|Vitamin C
Fruit|🍋|Lemon|Vitamin C
Fruit|🍑|Peach|Vitamin C, fibre
Fruit|🟠|Litchi|Vitamin C
Fruit|🟡|Custard apple|Vitamin C, energy
Fruit|🥥|Coconut|Fibre, fats
Fruit|🟤|Dates (khajoor)|Energy, fibre
Leafy|🥬|Spinach (palak)|Iron, folate
Leafy|🌿|Fenugreek (methi)|Iron, fibre
Leafy|🥬|Mustard (sarson)|Vitamin A, calcium
Leafy|🌿|Amaranth (chaulai)|Iron, calcium
Leafy|🌿|Bathua|Vitamin A, iron
Leafy|🌿|Coriander|Vitamin A, vitamin C
Leafy|🌿|Mint (pudina)|Flavour, antioxidants
Leafy|🌿|Curry leaves|Antioxidants
Leafy|🌿|Drumstick leaves|Iron, vitamin A, calcium
Leafy|🥬|Cabbage|Vitamin C, fibre
Vegetable|🥦|Broccoli|Vitamin C, fibre
Vegetable|🥦|Cauliflower|Vitamin C
Vegetable|🍅|Tomato|Vitamin C, lycopene
Vegetable|🧅|Onion|Fibre, antioxidants
Vegetable|🧄|Garlic|Flavour, antioxidants
Vegetable|🫚|Ginger|Flavour, antioxidants
Vegetable|🫑|Capsicum|Vitamin C
Vegetable|🌶️|Green chilli|Vitamin C
Vegetable|🍆|Brinjal|Fibre
Vegetable|🟢|Lady finger (bhindi)|Fibre, folate
Vegetable|🥒|Cucumber|Water
Vegetable|🥒|Bottle gourd (lauki)|Water, light to digest
Vegetable|🥒|Ridge gourd (turai)|Water, fibre
Vegetable|🥒|Bitter gourd (karela)|Vitamin C, fibre
Vegetable|🟢|Pointed gourd (parwal)|Fibre
Vegetable|🟢|Tinda|Water, fibre
Vegetable|🎃|Pumpkin (kaddu)|Vitamin A
Vegetable|🫛|Green peas|Protein, fibre
Vegetable|🫘|French beans|Fibre, folate
Vegetable|🫘|Cluster beans (gawar)|Fibre
Vegetable|🥢|Drumstick (sahjan)|Vitamin C, fibre
Vegetable|🌽|Corn|Energy, fibre
Vegetable|🍄|Mushroom|B vitamins
Vegetable|🟢|Raw banana|Fibre, potassium
Vegetable|🟤|Jackfruit (raw)|Fibre
Root|🥕|Carrot|Vitamin A
Root|🟣|Beetroot|Folate, fibre
Root|⚪|Radish (mooli)|Vitamin C
Root|🥔|Potato|Energy, potassium
Root|🍠|Sweet potato|Vitamin A, fibre
Root|⚪|Turnip (shalgam)|Vitamin C
Root|🟤|Arbi|Energy, fibre
Root|🟤|Yam (suran)|Energy, fibre
Protein|🫘|Moong dal|Protein, fibre
Protein|🫘|Chana|Protein, fibre, iron
Protein|🫘|Rajma|Protein, fibre
Protein|🫘|Soybean|Protein
Protein|🧀|Paneer|Protein, calcium
Protein|🥛|Milk and curd|Protein, calcium
Protein|🥚|Egg|Protein, vitamin B12
Protein|🍗|Chicken|Protein
Protein|🐟|Fish|Protein, healthy fats
Protein|🥜|Peanuts|Protein, healthy fats`.split("\n").map(l=>l.split("|"));
let fcat="All";
function foods(){const q=$("fq").value.toLowerCase(),r=F.filter(f=>(fcat==="All"||f[0]===fcat)&&(f[2]+f[3]).toLowerCase().includes(q));$("flist").innerHTML="";$("fcount").textContent=r.length?r.length+" foods":"Nothing found.";r.forEach(f=>$("flist").append(E("div","card",`<div class="big">${f[1]}</div><h3>${f[2]}</h3><p class="mut">Good for: ${f[3]}</p>`)))}
$("fq").oninput=foods;chips($("fchips"),["All","Fruit","Leafy","Vegetable","Root","Protein"],c=>{fcat=c;foods()});

/* yoga: cat, name, time, steps, caution */
const Y=[["Beginner","Tadasana (Mountain)","30 sec",["Stand with feet together or slightly apart","Spread weight evenly on both feet","Lengthen your spine, relax shoulders","Raise arms overhead on an inhale","Hold, then lower on an exhale"],"Dizziness: keep arms down."],
["Balance","Vrikshasana (Tree)","30 sec each side",["Stand tall and fix your eyes on one point","Shift weight to the left leg","Place right foot on ankle, calf or inner thigh, not on the knee","Join palms at chest or overhead","Release and switch sides"],"Use a wall if balance is weak."],
["Back","Bhujangasana (Cobra)","20 sec, 3 times",["Lie on your stomach, palms under shoulders","Keep elbows close to the body","Inhale and lift the chest gently","Keep hips on the floor, shoulders away from ears","Exhale and come down"],"Avoid in pregnancy, after recent abdominal surgery or with a back injury."],
["Relax","Balasana (Child's pose)","1 min",["Kneel and sit back on your heels","Fold forward, forehead to the floor","Arms forward or beside you","Breathe slowly into your back"],"Be careful with knee pain."],
["Back","Setu Bandhasana (Bridge)","20 sec, 3 times",["Lie on your back, knees bent, feet hip-width","Arms by your sides","Press feet down and lift hips","Keep knees over ankles","Lower slowly"],"Avoid with a neck injury."],
["Flexibility","Adho Mukha Svanasana (Downward dog)","30 sec",["Start on hands and knees","Tuck toes and lift hips up","Make an inverted V","Bend knees a little if hamstrings are tight","Return to knees"],"Avoid with uncontrolled BP or wrist injury."],
["Flexibility","Paschimottanasana (Forward bend)","30 sec",["Sit with legs straight","Inhale and lengthen your spine","Exhale and hinge forward from the hips","Hold shins or feet without pulling","Come up slowly"],"Avoid with a slipped disc."],
["Strength","Virabhadrasana II (Warrior 2)","30 sec each side",["Step feet wide apart","Turn right foot out, left slightly in","Bend right knee over the ankle","Stretch arms out, look over right hand","Straighten and switch"],"Shorten the stance if knees hurt."],
["Beginner","Surya Namaskar","3–5 slow rounds",["Pranamasana: stand, palms together","Raised arms: inhale, reach up","Forward fold: exhale","Lunge: right leg back","Plank","Lower knees, chest and chin","Cobra: inhale","Downward dog: exhale","Lunge: right foot forward","Forward fold","Raised arms","Palms together; repeat with the left leg"],"Ask a doctor first with heart, BP, back problems or pregnancy."],
["Breathing","Anulom Vilom","3–5 min",["Sit comfortably, spine straight","Close right nostril, inhale through left","Close left, exhale through right","Inhale through right","Close right, exhale through left. That is one round"],"No breath holding; stop if light-headed."],
["Relax","Shavasana","5 min",["Lie on your back","Let feet fall apart, palms up","Close your eyes","Relax the body from toes to head","Roll to one side before getting up"],"Late pregnancy: lie on your left side."]];
chips($("ychips"),["All",...new Set(Y.map(y=>y[0]))],c=>{$("ylist").innerHTML="";Y.filter(y=>c==="All"||y[0]===c).forEach(y=>{const d=E("details","",`<summary>${y[1]} <span class="tag">${y[2]}</span></summary><ol>${y[3].map(s=>`<li>${s}</li>`).join("")}</ol><div class="warn">⚠️ ${y[4]}</div><a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(y[1]+" yoga steps")}">▶ Find videos on YouTube</a>`);$("ylist").append(d)})});

/* exercise */
const X={"Start here":[["Brisk walk","20–30 min","Talk comfortably, but not sing"],["Wall push-ups","2 × 10","Body in a straight line"],["Chair squats","2 × 10","Sit back, stand tall"],["March in place","3 min","Good warm-up"]],
"Strength":[["Squats","3 × 12","Knees follow toes"],["Push-ups","3 × 8–12","Start on knees if needed"],["Lunges","3 × 10 each","Keep torso upright"],["Plank","3 × 20–40 sec","Do not let hips sag"]],
"Stamina":[["Jogging","15–30 min","Build up slowly"],["Cycling","30 min","Adjust seat height"],["Skipping","5 × 1 min","Soft landings"],["Stair climbing","10 min","Use the railing"]],
"Flexibility":[["Hamstring stretch","30 sec each","No bouncing"],["Hip flexor stretch","30 sec each","Tuck pelvis"],["Chest opener","30 sec","Use a doorway"],["Cat–cow","10 rounds","Move with breath"]],
"Back & posture":[["Bird dog","2 × 8 each","Keep back flat"],["Glute bridge","3 × 12","Squeeze at the top"],["Chin tucks","10 reps","Good for screen breaks"],["Shoulder blade squeeze","2 × 12","Hold 3 seconds"]],
"Weight management":[["Walking","30–45 min","Consistency matters most"],["Dancing","20–30 min","Pick music you enjoy"],["Bodyweight circuit","3 rounds","Squat, push-up, lunge, plank"],["Swimming","20–30 min","With lifeguard present"]],
"Seniors":[["Sit to stand","2 × 8","Use a sturdy chair"],["Heel raises","2 × 10","Hold a support"],["Heel-to-toe walk","10 steps × 3","Stay near a wall"],["Easy walk","10–20 min","Rest when needed"]]};
chips($("echips"),Object.keys(X),c=>{$("elist").innerHTML="";X[c].forEach(x=>$("elist").append(E("div","card",`<h3>${x[0]}</h3><span class="tag">${x[1]}</span><p class="mut">${x[2]}</p>`)))});

/* gym */
const G={"Beginner (3 days)":[["Day A",["Goblet squat 3×10","Dumbbell bench press 3×10","Lat pulldown 3×10","Plank 3×30 sec"]],["Day B",["Romanian deadlift 3×10","Overhead press 3×10","Seated cable row 3×10","Dead bug 3×8 each"]],["Day C",["Leg press 3×12","Incline push-up 3×10","One-arm dumbbell row 3×10","Farmer carry 3×30 m"]]],
"Push / Pull / Legs":[["Push",["Bench press 4×6–10","Shoulder press 3×8–10","Incline dumbbell press 3×10","Triceps pushdown 3×12"]],["Pull",["Lat pulldown or pull-up 4×6–10","Barbell row 3×8–10","Face pull 3×15","Biceps curl 3×12"]],["Legs",["Squat 4×6–10","Romanian deadlift 3×8–10","Walking lunge 3×10 each","Calf raise 4×15"]]],
"Rules":[["Warm-up",["5 min easy cardio","1–2 light sets before heavy lifts"]],["Progress",["When all reps feel clean, add a small amount of weight","Rest 1–3 minutes between sets"]],["Recovery",["Do not train the same muscles hard on back-to-back days","Sleep well and drink water"]],["Safety",["Use a spotter for heavy bench or squat","Sharp pain means stop"]]]};
chips($("gchips"),Object.keys(G),c=>{$("glist").innerHTML="";G[c].forEach(([n,l],i)=>{const d=E("details","",`<summary>${n}</summary><ul>${l.map(s=>`<li>${s}</li>`).join("")}</ul>`);d.open=!i;$("glist").append(d)})});
$("gw").oninput=()=>{const w=+$("gw").value;$("gp").textContent=w>=30&&w<=250?`About ${Math.round(w*.83)} g protein a day (healthy adult reference).`:"Reference for healthy adults."};

/* meds: name, use, caution */
const M=[["ORS","Replaces fluid and salts in diarrhoea or vomiting","Mix the whole packet in exactly the water stated on it. See a doctor for blood in stool, very little urine or unusual sleepiness."],
["Paracetamol","Fever and mild pain","Overdose can badly damage the liver. Check cold medicines so you don't take it twice."],
["Ibuprofen","Pain and swelling","Avoid with stomach ulcer, kidney disease, possible dengue or in pregnancy unless a doctor says so."],
["Antacids","Acidity and heartburn","Frequent acidity needs a doctor. Chest pain may be the heart: call emergency."],
["Cetirizine","Allergy, sneezing, itching","Can cause sleepiness. Breathing trouble or face swelling is an emergency."],
["Iron and folic acid","Anaemia; often given in pregnancy","Take as advised. Keep away from children: iron overdose is dangerous."],
["Antibiotics","Some bacterial infections, not colds or flu","Only on prescription. Complete it as told; never share or reuse."],
["Metformin","Type 2 diabetes (prescription)","Do not start, stop or change without your doctor."],
["Amlodipine","High blood pressure (prescription)","Feeling fine is not a reason to stop."],
["Levothyroxine","Low thyroid (prescription)","Usually taken on an empty stomach; follow your doctor's timing."],
["Salbutamol inhaler","Quick relief in asthma (prescription)","Needing it often means see your doctor. No relief: emergency."]];
function meds(){const q=$("mdq").value.toLowerCase();$("mlist").innerHTML="";M.filter(m=>(m[0]+m[1]).toLowerCase().includes(q)).forEach(m=>$("mlist").append(E("details","",`<summary>💊 ${m[0]}</summary><p><b>Used for:</b> ${m[1]}</p><div class="warn">${m[2]}</div>`)));if(!$("mlist").children.length)$("mlist").textContent="Not listed. Ask a pharmacist or doctor."}
$("mdq").oninput=meds;meds();

/* myths */
const Q=[["Protein is only for gym-goers.","Myth","Every body needs protein."],["Colds are cured by antibiotics.","Myth","Colds are caused by viruses; antibiotics do not work on them."],["Adults should train muscles at least 2 days a week.","Fact","WHO recommends this along with aerobic activity."],["Normal BMI always means healthy.","Myth","It is only a screening measure."]];let qi=0;
const ask=()=>{$("mq").textContent=Q[qi][0];$("ma").textContent=""};ask();$("mnext").onclick=()=>{qi=(qi+1)%Q.length;ask()};document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>$("ma").textContent=(b.dataset.m===Q[qi][1]?"✅ Correct. ":"❌ It's a "+Q[qi][1].toLowerCase()+". ")+Q[qi][2]);

/* timer + history */
["Walking","Running","Yoga","Gym","Cycling","Dance","Stretching","Other"].forEach(a=>$("tact").append(new Option(a)));
let base=0,start=null,iv=null;const secs=()=>base+(start?Math.floor((Date.now()-start)/1000):0),fmt=s=>[s/3600|0,(s%3600)/60|0,s%60].filter((v,i)=>i||v).map(v=>String(v).padStart(2,"0")).join(":");
const paint=()=>$("tdisp").textContent=fmt(secs());
function stop(){base=secs();start=null;clearInterval(iv);$("tgo").textContent=base?"Resume":"Start";paint()}
$("tgo").onclick=()=>{if(start)return stop();start=Date.now();iv=setInterval(paint,250);$("tgo").textContent="Pause";$("tmsg").textContent=""};
$("treset").onclick=()=>{stop();base=0;stop()};
let user=null,remote=[],saving=false;const sessions=()=>user?remote:load("s",[]);
$("tsave").onclick=async()=>{if(saving)return;stop();if(!base){$("tmsg").textContent="Start the timer first.";return}
 const item={a:$("tact").value,s:base,d:Date.now()};
 if(user){saving=true;$("tmsg").textContent="Saving…";const{error}=await sb.from("activity_sessions").insert({activity:item.a,seconds:item.s,created_at:new Date(item.d).toISOString()});saving=false;if(error){$("tmsg").textContent="Not saved: "+error.message;return}await pull()}
 else{const l=load("s",[]);l.push(item);save("s",l);hist()}
 base=0;stop();$("tmsg").textContent=user?"Saved to your account.":"Saved on this device. Login to keep it online."};
const day=t=>{const d=new Date(t);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
function hist(){const s=sessions().slice().sort((a,b)=>a.d-b.d).filter(x=>day(x.d).startsWith($("month").value)).reverse();$("smin").textContent=Math.round(s.reduce((n,x)=>n+x.s,0)/60);$("sses").textContent=s.length;$("sday").textContent=new Set(s.map(x=>day(x.d))).size;$("hist").innerHTML="";s.forEach(x=>{const c=E("div","card");c.textContent=`${x.a} · ${fmt(x.s)} · ${new Date(x.d).toLocaleString()}`;$("hist").append(c)});if(!s.length)$("hist").textContent="No sessions yet."}
$("month").value=day(Date.now()).slice(0,7);$("month").onchange=hist;hist();

function music(u){const m=String(u).match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|album|track)\/(\w+)/);if(m)$("spbox").innerHTML=`<iframe title="Spotify" style="border:0;width:100%;margin-top:10px" height="152" allow="encrypted-media" src="https://open.spotify.com/embed/${m[1]}/${m[2]}"></iframe>`;return !!m}
$("spb").onclick=()=>{if(music($("sp").value))save("sp",$("sp").value);else $("tmsg").textContent="Paste a valid Spotify link."};music(load("sp",""));

$("bmib").onclick=()=>{const a=+$("age").value,h=+$("ht").value,w=+$("wt").value,c=+$("ws").value,o=$("bmio");if(a&&a<18){o.textContent="Under 18 needs age-wise growth charts. Please ask a doctor.";return}if(!(a>=18&&a<=120&&h>=100&&h<=230&&w>=25&&w<=300)){o.textContent="Enter valid age, height and weight.";return}const b=w/(h/100)**2;o.innerHTML=`<b>BMI ${b.toFixed(1)}</b> — ${b<18.5?"below the usual range":b<=23?"within the usual Asian Indian range":"above 23: obesity range in the 2025 Asian Indian definition"}.${c>=40&&c<=200?` Waist/height ${(c/h).toFixed(2)}${c/h>.5?" (above 0.5)":""}.`:""} A screening check, not a diagnosis. <a target="_blank" rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/39814628/">Source ↗</a>`};

/* report locker */
const db=()=>new Promise((y,n)=>{const r=indexedDB.open("bv2",1);r.onupgradeneeded=()=>r.result.createObjectStore("r",{keyPath:"id"});r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});
async function tx(mode,fn){const d=await db();return new Promise((y,n)=>{const t=d.transaction("r",mode),q=fn(t.objectStore("r"));t.oncomplete=()=>{d.close();y(q.result)};t.onerror=()=>n(t.error)})}
async function reps(){try{const all=await tx("readonly",s=>s.getAll());$("rl").innerHTML="";all.forEach(r=>{const d=E("div"),a=E("a","btn alt"),x=E("button","btn alt","Delete");a.textContent=r.n;a.download=r.n;a.href=URL.createObjectURL(r.f);x.onclick=async()=>{await tx("readwrite",s=>s.delete(r.id));reps()};d.append(a,x);$("rl").append(d)})}catch(e){$("rm").textContent="File storage isn't available in this browser."}}
$("rf").onchange=async()=>{const f=$("rf").files[0];if(!f)return;if(!(+$("age").value>=18))$("rm").textContent="Enter your age (18+) in the BMI box first.";else if(f.size>5e6)$("rm").textContent="Keep it under 5 MB.";else{try{await tx("readwrite",s=>s.put({id:Date.now(),n:f.name,f}));$("rm").textContent="Saved.";reps()}catch(e){$("rm").textContent="Could not save."}}$("rf").value=""};reps();
$("exp").onclick=()=>{const a=E("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({sessions:sessions()},null,2)]));a.download="bodviya-data.json";a.click()};
$("wipe").onclick=async()=>{if(!confirm(user?"Delete your online activity history and all data in this browser?":"Delete all data saved in this browser?"))return;if(user){const{error}=await sb.from("activity_sessions").delete().eq("user_id",user.id);if(error){alert("Could not delete online data: "+error.message);return}}Object.keys(localStorage).filter(k=>k.startsWith("bv2_")).forEach(k=>localStorage.removeItem(k));try{await tx("readwrite",s=>s.clear())}catch(e){}location.reload()};

/* login + cloud (publishable key is meant to be public; RLS protects the rows) */
const sb=window.supabase?window.supabase.createClient("https://mcfotapcntcfagdpjmrv.supabase.co","sb_publishable_D71qCDmm7BA4y9n7vyj1mg_PKogdts4"):null;
const say=t=>$("am").textContent=t;
async function pull(){const{data,error}=await sb.from("activity_sessions").select("activity,seconds,created_at").order("created_at");if(error){say("Could not load history: "+error.message);return}remote=data.map(r=>({a:r.activity,s:r.seconds,d:Date.parse(r.created_at)}));hist()}
async function signedIn(u){const fresh=!user||user.id!==u.id;user=u;$("out").style.display="none";$("in").style.display="block";$("who").textContent="Logged in: "+u.email;if(!fresh)return;remote=[];
 const local=load("s",[]);if(local.length&&confirm(`Add ${local.length} session(s) saved on this device to your account?`)){const{error}=await sb.from("activity_sessions").insert(local.map(x=>({activity:x.a,seconds:x.s,created_at:new Date(x.d).toISOString()})));if(!error)save("s",[]);else say("Upload failed: "+error.message)}
 await pull()}
function signedOut(){user=null;remote=[];$("out").style.display="block";$("in").style.display="none";hist()}
if(sb){
 sb.auth.onAuthStateChange((e,session)=>setTimeout(()=>session?signedIn(session.user):signedOut(),0));
 const creds=()=>{const email=$("em").value.trim(),password=$("pw").value;if(!email||password.length<6){say("Enter your email and a password of 6+ characters.");return null}return{email,password}};
 $("login").onclick=async()=>{const c=creds();if(!c)return;say("Logging in…");const{error}=await sb.auth.signInWithPassword(c);say(error?error.message:"")};
 $("signup").onclick=async()=>{const c=creds();if(!c)return;say("Creating account…");const{data,error}=await sb.auth.signUp({...c,options:location.protocol.startsWith("http")?{emailRedirectTo:location.origin+location.pathname}:{}});say(error?error.message:data.session?"Account created.":"Check your email and click the confirmation link, then login.")};
 $("logout").onclick=async()=>{await sb.auth.signOut();$("pw").value="";say("Logged out.")};
}else say("Login is unavailable right now (no internet?). The app still works on this device.");
