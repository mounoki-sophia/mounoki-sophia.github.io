/* ==========================================================
   Studio Tondeuse (salon fictif, démo) – scripts
   - Données : prestations, avis, horaires (à modifier ici)
   - Enseigne ouvert / fermé à l'heure de Dijon
   - Agenda Google de réservation
   - Navigation entre les pages
   Site conçu par Sophia Mounoki – github.com/mounoki-sophia
   ========================================================== */

/* ---------- Données (à adapter avec le salon) ---------- */
const PRESTATIONS = [
  {id:"coupe",    cat:"coupe", nom:"Coupe homme",              desc:"Coupe aux ciseaux ou à la tondeuse, dégradé.",   prix:13},
  {id:"dessin",   cat:"coupe", nom:"Coupe + dessin",           desc:"Coupe avec motif ou trait tracé à la tondeuse.", prix:15},
  {id:"enfant",   cat:"coupe", nom:"Coupe enfant",             desc:"Pour les enfants.",                               prix:10},
  {id:"cb",       cat:"barbe", nom:"Coupe + barbe complète",   desc:"Coupe homme et barbe complète.",                  prix:20},
  {id:"barbe",    cat:"barbe", nom:"Barbe",                    desc:"Taille et contours de la barbe.",                 prix:8},
  {id:"colbarbe", cat:"barbe", nom:"Coloration barbe",         desc:"Couvre les poils blancs, rendu naturel.",         prix:15},
  {id:"soinbarbe",cat:"barbe", nom:"Soin barbe",               desc:"Soin pour nourrir et adoucir la barbe.",          prix:15},
  {id:"defrisage",cat:"soin",  nom:"Défrisage simple",         desc:"Pour lisser les cheveux frisés.",                 prix:15},
  {id:"lissage",  cat:"soin",  nom:"Lissage brésilien",        desc:"Lissage longue durée.",                           prix:40, apartir:true},
  {id:"brushing", cat:"soin",  nom:"Brushing",                 desc:"Mise en forme au sèche-cheveux.",                 prix:5},
  {id:"visage",   cat:"soin",  nom:"Soin visage",              desc:"Soin du visage au salon.",                        prix:15, apartir:true},
];
/* Avis fictifs, écrits pour la démonstration */
const AVIS = [
  {txt:"Dégradé propre et rapide, je ressors toujours satisfait.", qui:"Karim (exemple)"},
  {txt:"Accueil chaleureux, et mon fils adore le coin enfants.", qui:"Léa (exemple)"},
  {txt:"On prend le temps de me conseiller une coupe adaptée à mon visage.", qui:"Mehdi (exemple)"},
  {txt:"Réservation en ligne pratique, pas d'attente au salon.", qui:"Inès (exemple)"},
  {txt:"Très bon rapport qualité-prix pour la barbe.", qui:"Thomas (exemple)"},
];
/* Horaires en minutes depuis minuit ; 0 = dimanche */
const PLAGES = {1:[[600,780],[840,1140]],2:[[600,780],[840,1140]],3:[[600,780],[840,1140]],4:[[600,780],[840,1140]],5:[[600,780],[840,1140]],6:[[600,780],[840,1140]],0:[]};
const JOURS = ["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];
const MOIS = ["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
const hm = m => Math.floor(m/60)+"h"+(m%60?String(m%60).padStart(2,"0"):"");
const euro = n => n.toFixed(0)+" €";
const etoiles = n => '<div class="etoiles" aria-label="'+n+' étoiles">'+'<svg viewBox="0 0 24 24"><use href="#i-etoile"/></svg>'.repeat(n)+'</div>';

/* ---------- Heure de Dijon ---------- */
function maintenantParis(){
  const p = new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
  const g = t => +p.find(x=>x.type===t).value;
  const d = new Date(g("year"), g("month")-1, g("day"));
  return {date:d, jour:d.getDay(), min:g("hour")*60+g("minute")};
}
const NOW = maintenantParis();

/* ---------- Ouvert / fermé ---------- */
(function etatSalon(){
  const {jour,min} = NOW;
  const enCours = PLAGES[jour].find(([a,b])=>min>=a&&min<b);
  let titre, det;
  if (enCours){ titre="Ouvert"; det=`Sans rendez-vous jusqu'à ${hm(enCours[1])}`; }
  else {
    titre="Fermé";
    const plusTard = PLAGES[jour].find(([a])=>min<a);
    if (plusTard) det=`Réouverture aujourd'hui à ${hm(plusTard[0])}`;
    else for (let i=1;i<=7;i++){ const j=(jour+i)%7; if(PLAGES[j].length){ det=`Réouverture ${i===1?"demain":JOURS[j].toLowerCase()} à ${hm(PLAGES[j][0][0])}`; break; } }
  }
  const e = document.getElementById("enseigne");
  if (enCours) e.classList.add("ouvert");
  e.querySelector(".etat-txt").textContent = titre;
  e.querySelector(".etat-det").textContent = det;
  document.getElementById("etat-mini").innerHTML = `<b>${titre}</b> · ${det} · Lundi au samedi, 10h–13h et 14h–19h`;
})();

/* ---------- Horaires (page contact) ---------- */
document.getElementById("t-horaires").innerHTML = [1,2,3,4,5,6,0].map(j =>
  `<tr class="${j===NOW.jour?"auj":""}"><th>${JOURS[j]}</th><td>${PLAGES[j].length?PLAGES[j].map(([a,b])=>hm(a)+" – "+hm(b)).join(" et "):"Fermé"}</td></tr>`).join("");

/* ---------- Prestations ---------- */
function afficherPrestations(cat){
  document.getElementById("carte-presta").innerHTML = PRESTATIONS.filter(p=>cat==="tout"||p.cat===cat).map(p=>`
    <article class="presta">
      <h3>${p.nom}</h3><span class="prix">${p.apartir?'<small style="font:500 .8rem var(--texte);color:var(--gris)">dès </small>':''}${euro(p.prix)}</span>
      <p>${p.desc}</p>
      <a class="btn btn-cobalt" href="#/reservation">Réserver</a>
    </article>`).join("");
}
document.getElementById("onglets").addEventListener("click", e=>{
  const b = e.target.closest(".onglet"); if(!b) return;
  document.querySelectorAll(".onglet").forEach(o=>o.setAttribute("aria-selected", o===b));
  afficherPrestations(b.dataset.cat);
});
afficherPrestations("tout");

/* ---------- Avis ---------- */
document.getElementById("liste-avis").innerHTML = AVIS.map(a=>`
  <article class="avis">${etoiles(5)}<p>« ${a.txt} »</p><div class="qui"><span class="init">${a.qui[0]}</span>${a.qui}</div></article>`).join("");

/* ---------- Réservation : agenda Google ----------
   Coller ici le lien de la page de réservation Google Agenda
   (Google Agenda > Pages de réservation > Partager > Intégrer dans un site Web).
   Exemple : "https://calendar.google.com/calendar/appointments/schedules/XXXX?gv=true" */
const AGENDA_URL = ""; /* démo : pas d'agenda réel */

(function agenda(){
  const box = document.getElementById("agenda");
  if (AGENDA_URL){
    box.innerHTML = `<iframe src="${AGENDA_URL}" title="Agenda de réservation du salon" loading="lazy"></iframe>
      <div class="agenda-pied">
        <span>L'agenda ne s'affiche pas ?</span>
        <a class="btn btn-cobalt" href="#/contact">Nous contacter</a>
      </div>`;
  } else {
    box.innerHTML = `<div class="agenda-attente">
      <h2>Agenda de réservation</h2>
      <p>Sur le vrai site, l'agenda Google Agenda du salon s'affiche ici : le visiteur choisit un créneau libre et reçoit la confirmation par e-mail.</p>
      <p>Cette version est une démonstration : aucune réservation n'est enregistrée.</p>
      <a class="btn btn-safran" href="#/prestations">Voir les prestations</a>
    </div>`;
  }
})();

/* ---------- Navigation entre pages ---------- */
const TITRES = {accueil:"Coiffeur barbier", prestations:"Prestations et tarifs", reservation:"Réserver", avis:"Avis clients", galerie:"Galerie", contact:"Contact et accès"};
function router(){
  const [chemin, qs] = (location.hash.replace(/^#\/?/,"")||"accueil").split("?");
  const page = TITRES[chemin] ? chemin : "accueil";
  document.querySelectorAll(".page").forEach(s=>s.classList.toggle("active", s.dataset.page===page));
  document.querySelectorAll("nav.principale a").forEach(a=>{ if(a.getAttribute("href")==="#/"+page) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  document.getElementById("cta").hidden = page==="reservation";
  document.title = `${TITRES[page]} – Studio Tondeuse (démo)`;
  window.scrollTo(0,0);
  nav.classList.remove("ouvert"); burger.setAttribute("aria-expanded","false");
}
const nav = document.getElementById("nav"), burger = document.getElementById("burger");
burger.onclick = ()=>{ const o = nav.classList.toggle("ouvert"); burger.setAttribute("aria-expanded", o); };
window.addEventListener("hashchange", router);
document.getElementById("annee").textContent = new Date().getFullYear();
router();
