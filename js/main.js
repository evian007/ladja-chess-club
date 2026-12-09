const list=document.getElementById("events-list");
if(list){
 const filter=list.dataset.type;
 events.filter(e=>!filter||e.type===filter).sort((a,b)=>a.date.localeCompare(b.date)).forEach(e=>{
  const d=document.createElement("div");d.className="card";
  const t=document.createElement("span");t.className="date";
  t.textContent=new Date(e.date).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})+" · "+e.type;
  const h=document.createElement("h3");h.textContent=e.title;
  const p=document.createElement("p");p.textContent=e.desc;
  d.append(t,h,p);list.appendChild(d);
 });
}
const f=document.getElementById("contact-form");
if(f)f.addEventListener("submit",e=>{e.preventDefault();document.getElementById("thanks").hidden=false;f.reset();});
