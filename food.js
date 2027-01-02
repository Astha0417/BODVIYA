/* Food guide */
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
