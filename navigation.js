/* Shared helpers and page navigation */
const $=i=>document.getElementById(i),E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem("bv2_"+k))??d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem("bv2_"+k,JSON.stringify(v))}catch(e){}};
const tabs=[["home","🏠","Home"],["food","🥗","Food"],["yoga","🧘","Yoga"],["move","🏃","Exercise"],["gym","🏋️","Gym"],["meds","💊","Meds"],["research","📚","Research"],["me","📊","Me"]];
function go(id){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id===id));[...$("nav").children].forEach(b=>b.classList.toggle("on",b.dataset.go===id));scrollTo(0,0)}
window.bodviyaGo=go;
tabs.forEach(([id,i,n])=>{const b=E("button",id==="home"?"on":"",`<span>${i}</span>${n}`);b.dataset.go=id;$("nav").append(b)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)go(b.dataset.go)});
function chips(box,names,fn){names.forEach((n,i)=>{const b=E("button","chip"+(i?"":" on"),n);b.onclick=()=>{[...box.children].forEach(c=>c.classList.remove("on"));b.classList.add("on");fn(n)};box.append(b)});fn(names[0])}
