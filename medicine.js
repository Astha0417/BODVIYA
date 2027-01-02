/* Medicine guide */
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
