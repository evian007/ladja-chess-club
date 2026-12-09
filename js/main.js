const events=[
 {date:"2027-01-17",title:"Monthly Rapid Tournament",type:"Tournament",desc:"Open 7-round rapid event, 15+10. All levels welcome."},
 {date:"2027-02-06",title:"Club Championship – Round 1",type:"Tournament",desc:"Classical games for club members."},
 {date:"2027-02-20",title:"Social Chess Evening",type:"Event",desc:"Casual games, analysis and food. Guests welcome."},
 {date:"2027-03-13",title:"Blitz Night",type:"Event",desc:"3+2 blitz arena with prizes."}
];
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
