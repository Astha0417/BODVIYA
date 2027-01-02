/* Login and cloud history (Supabase) */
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
