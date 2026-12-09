const list=document.getElementById("events-list");
function renderEvents(){
 list.textContent="";
 const filter=list.dataset.type;
 events.filter(e=>!filter||e.type===filter).sort((a,b)=>a.date.localeCompare(b.date)).forEach(e=>{
  const d=document.createElement("div");d.className="card";
  const s=document.createElement("span");s.className="date";
  s.textContent=new Date(e.date).toLocaleDateString(dateLocales[lang],{day:"numeric",month:"long",year:"numeric"})+" · "+t("type."+e.type);
  const h=document.createElement("h3");h.textContent=e.title[lang];
  const p=document.createElement("p");p.textContent=e.desc[lang];
  d.append(s,h,p);list.appendChild(d);
 });
}
if(list)document.addEventListener("langchange",renderEvents);
const f=document.getElementById("contact-form");
if(f)f.addEventListener("submit",e=>{e.preventDefault();document.getElementById("thanks").hidden=false;f.reset();});
applyLang(lang);
