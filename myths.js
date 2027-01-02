/* Myth or fact */
/* myths */
const Q=[["Protein is only for gym-goers.","Myth","Every body needs protein."],["Colds are cured by antibiotics.","Myth","Colds are caused by viruses; antibiotics do not work on them."],["Adults should train muscles at least 2 days a week.","Fact","WHO recommends this along with aerobic activity."],["Normal BMI always means healthy.","Myth","It is only a screening measure."]];let qi=0;
const ask=()=>{$("mq").textContent=Q[qi][0];$("ma").textContent=""};ask();$("mnext").onclick=()=>{qi=(qi+1)%Q.length;ask()};document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>$("ma").textContent=(b.dataset.m===Q[qi][1]?"✅ Correct. ":"❌ It's a "+Q[qi][1].toLowerCase()+". ")+Q[qi][2]);
