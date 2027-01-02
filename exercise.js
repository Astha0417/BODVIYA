/* Exercise by goal */
/* exercise */
const X={"Start here":[["Brisk walk","20–30 min","Talk comfortably, but not sing"],["Wall push-ups","2 × 10","Body in a straight line"],["Chair squats","2 × 10","Sit back, stand tall"],["March in place","3 min","Good warm-up"]],
"Strength":[["Squats","3 × 12","Knees follow toes"],["Push-ups","3 × 8–12","Start on knees if needed"],["Lunges","3 × 10 each","Keep torso upright"],["Plank","3 × 20–40 sec","Do not let hips sag"]],
"Stamina":[["Jogging","15–30 min","Build up slowly"],["Cycling","30 min","Adjust seat height"],["Skipping","5 × 1 min","Soft landings"],["Stair climbing","10 min","Use the railing"]],
"Flexibility":[["Hamstring stretch","30 sec each","No bouncing"],["Hip flexor stretch","30 sec each","Tuck pelvis"],["Chest opener","30 sec","Use a doorway"],["Cat–cow","10 rounds","Move with breath"]],
"Back & posture":[["Bird dog","2 × 8 each","Keep back flat"],["Glute bridge","3 × 12","Squeeze at the top"],["Chin tucks","10 reps","Good for screen breaks"],["Shoulder blade squeeze","2 × 12","Hold 3 seconds"]],
"Weight management":[["Walking","30–45 min","Consistency matters most"],["Dancing","20–30 min","Pick music you enjoy"],["Bodyweight circuit","3 rounds","Squat, push-up, lunge, plank"],["Swimming","20–30 min","With lifeguard present"]],
"Seniors":[["Sit to stand","2 × 8","Use a sturdy chair"],["Heel raises","2 × 10","Hold a support"],["Heel-to-toe walk","10 steps × 3","Stay near a wall"],["Easy walk","10–20 min","Rest when needed"]]};
chips($("echips"),Object.keys(X),c=>{$("elist").innerHTML="";X[c].forEach(x=>$("elist").append(E("div","card",`<h3>${x[0]}</h3><span class="tag">${x[1]}</span><p class="mut">${x[2]}</p>`)))});
