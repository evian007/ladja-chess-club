const translations={
 en:{
  "nav.home":"Home","nav.history":"History","nav.events":"Events","nav.tournaments":"Tournaments","nav.contact":"Contact",
  "title.home":"Home – Ladja Chess Club","title.history":"History – Ladja Chess Club","title.events":"Events – Ladja Chess Club","title.tournaments":"Tournaments – Ladja Chess Club","title.contact":"Contact – Ladja Chess Club",
  "footer":"© Ladja Chess Club, Switzerland",
  "home.lead":"A chess community of Eastern European friends living in Switzerland. Everyone is welcome.",
  "home.cta":"See upcoming events",
  "home.c1t":"Play with us","home.c1p":"Friendly games and training for all levels, from beginners to tournament players.",
  "home.c2t":"Tournaments","home.c2p":"Rapid, blitz and classical events open to members and visitors.",
  "home.c3t":"Community","home.c3p":"Our members come from across Eastern Europe and now call Switzerland home.",
  "hist.h1":"Our History",
  "hist.p1":"Ladja Chess Club was founded by a group of chess enthusiasts from Eastern Europe who settled in Switzerland. The name \"Ladja\" evokes the rook – the ship-shaped piece known as <em>ладья</em> in many Slavic languages.",
  "hist.p2":"What began as informal games between friends grew into a club that organises regular evenings, tournaments and training, bringing together members and visitors of all backgrounds.",
  "hist.p3":"<em>Placeholder text – the club can replace it with its real founding story, dates and milestones.</em>",
  "ev.h1":"Upcoming Events",
  "t.h1":"Tournaments","t.p":"Open to members and visitors. Contact us to register.",
  "c.h1":"Contact &amp; Visit","c.p":"Visitors are welcome at our events. Location and times to be confirmed by the club (placeholder).",
  "c.name":"Name","c.email":"Email","c.msg":"Message","c.send":"Send","c.thanks":"Thank you! (Demo form – no message is sent.)",
  "type.Tournament":"Tournament","type.Event":"Event"
 },
 de:{
  "nav.home":"Startseite","nav.history":"Geschichte","nav.events":"Anlässe","nav.tournaments":"Turniere","nav.contact":"Kontakt",
  "title.home":"Startseite – Ladja Schachclub","title.history":"Geschichte – Ladja Schachclub","title.events":"Anlässe – Ladja Schachclub","title.tournaments":"Turniere – Ladja Schachclub","title.contact":"Kontakt – Ladja Schachclub",
  "footer":"© Ladja Schachclub, Schweiz",
  "home.lead":"Eine Schachgemeinschaft osteuropäischer Freunde, die in der Schweiz leben. Alle sind herzlich willkommen.",
  "home.cta":"Kommende Anlässe ansehen",
  "home.c1t":"Spiel mit uns","home.c1p":"Freundschaftliche Partien und Training für alle Stufen, von Anfängerinnen und Anfängern bis zu Turnierspielern.",
  "home.c2t":"Turniere","home.c2p":"Schnell-, Blitz- und klassische Turniere für Mitglieder und Gäste.",
  "home.c3t":"Gemeinschaft","home.c3p":"Unsere Mitglieder stammen aus ganz Osteuropa und haben heute in der Schweiz ihr Zuhause.",
  "hist.h1":"Unsere Geschichte",
  "hist.p1":"Der Ladja Schachclub wurde von einer Gruppe Schachbegeisterter aus Osteuropa gegründet, die sich in der Schweiz niedergelassen haben. Der Name «Ladja» erinnert an den Turm – die schiffsförmige Figur, die in vielen slawischen Sprachen <em>ладья</em> heisst.",
  "hist.p2":"Was als lockeres Spielen unter Freunden begann, ist zu einem Club herangewachsen, der regelmässige Abende, Turniere und Trainings organisiert und Mitglieder und Gäste aller Herkunft zusammenbringt.",
  "hist.p3":"<em>Platzhaltertext – der Club kann ihn durch seine echte Gründungsgeschichte, Daten und Meilensteine ersetzen.</em>",
  "ev.h1":"Kommende Anlässe",
  "t.h1":"Turniere","t.p":"Offen für Mitglieder und Gäste. Melde dich bei uns zur Anmeldung.",
  "c.h1":"Kontakt &amp; Besuch","c.p":"Gäste sind an unseren Anlässen herzlich willkommen. Ort und Zeiten werden vom Club noch bekannt gegeben (Platzhalter).",
  "c.name":"Name","c.email":"E-Mail","c.msg":"Nachricht","c.send":"Senden","c.thanks":"Vielen Dank! (Demo-Formular – es wird keine Nachricht gesendet.)",
  "type.Tournament":"Turnier","type.Event":"Anlass"
 }
};
const dateLocales={en:"en-GB",de:"de-CH"};
let lang=localStorage.getItem("lang");
if(!translations[lang])lang=(navigator.language||"").toLowerCase().startsWith("de")?"de":"en";

function t(key){return translations[lang][key]||translations.en[key]||key;}

function applyLang(l){
 lang=l;localStorage.setItem("lang",l);
 document.documentElement.lang=l==="de"?"de-CH":"en";
 document.querySelectorAll("[data-i18n]").forEach(el=>{
  const v=t(el.dataset.i18n);
  if(el.tagName==="TITLE")document.title=v;else el.innerHTML=v;
 });
 document.querySelectorAll("[data-lang]").forEach(b=>{
  const on=b.dataset.lang===l;
  b.classList.toggle("active",on);b.setAttribute("aria-pressed",on);
 });
 document.dispatchEvent(new Event("langchange"));
}

document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>applyLang(b.dataset.lang)));
