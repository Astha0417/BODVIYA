/* Activity timer and history */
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
