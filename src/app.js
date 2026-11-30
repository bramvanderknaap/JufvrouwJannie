(function(){
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const wacht=ms=>new Promise(r=>setTimeout(r,reduce?Math.min(ms,120):ms));
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");

/* ===== iconen ===== */
const IC={
  grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  persoon:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.3 3.8-5 7-5s5.8 1.7 7 5"/>',
  doc:'<path d="M7 3.5h6.5L18 8v12.5H7z"/><path d="M13 3.5V8h5M10 12.5h5M10 16h5"/>',
  sleutel:'<path d="M14.5 4a4.5 4.5 0 0 0-4.2 6.1l-5.6 5.6a1.8 1.8 0 0 0 2.6 2.6l5.6-5.6A4.5 4.5 0 0 0 19 8.3l-2.7 2.7-2.4-.9-.9-2.4L15.7 4.1A4.6 4.6 0 0 0 14.5 4z"/>',
  map:'<path d="M3.5 7.5a2 2 0 0 1 2-2h3.8l2 2h7.2a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  schild:'<path d="M12 3.5l7 2.8v5.4c0 4.1-2.9 7.4-7 8.8-4.1-1.4-7-4.7-7-8.8V6.3z"/>',
  vink:'<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="M8.5 12.3l2.4 2.4 4.6-5"/>',
  play:'<path d="M8 5.8v12.4c0 .6.7 1 1.2.7l9.6-6.2c.5-.3.5-1 0-1.3L9.2 5.1C8.7 4.8 8 5.2 8 5.8z" fill="currentColor" stroke="none"/>',
  klok:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  boek:'<path d="M4 5.5c2.6-1 5.4-1 8 .6 2.6-1.6 5.4-1.6 8-.6v13c-2.6-1-5.4-1-8 .6-2.6-1.6-5.4-1.6-8-.6z"/><path d="M12 6.1v13"/>',
  ballon:'<path d="M5 5.5h14a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-7l-4.2 3v-3H5a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2z"/>',
  chev:'<path d="M9.5 6l6 6-6 6"/>',
  info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".6" fill="currentColor"/>',
  lamp:'<path d="M9.5 18h5M10.5 21h3M12 3.5a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3.5z"/>',
  kalender:'<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  weegschaal:'<path d="M12 4v16M7 20h10M5 7h14M5 7l-2.5 6a3 3 0 0 0 5 0zM19 7l-2.5 6a3 3 0 0 0 5 0z"/>',
  lijst:'<path d="M9 7h11M9 12h11M9 17h11"/><circle cx="5" cy="7" r=".8" fill="currentColor"/><circle cx="5" cy="12" r=".8" fill="currentColor"/><circle cx="5" cy="17" r=".8" fill="currentColor"/>',
  brief:'<rect x="3.5" y="6" width="17" height="12.5" rx="2.2"/><path d="M4.5 7.5l7.5 5.5 7.5-5.5"/>',
  brein:'<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.3A3 3 0 0 0 8 17.5a2.5 2.5 0 0 0 4 1V5.6A2.6 2.6 0 0 0 9 4.5zM15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.3 3 3 0 0 1-3.5 4.7 2.5 2.5 0 0 1-4 1"/>',
  plus:'<path d="M12 6v12M6 12h12"/>',
  vinkje:'<path d="M5.5 12.5l4.2 4.2 8.8-9.4"/>',
  kruis:'<path d="M7 7l10 10M17 7L7 17"/>',
  stippen:'<circle cx="7" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="17" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
  pen:'<path d="M4.5 19.5l4-1 10-10-3-3-10 10z"/><path d="M13.5 7.5l3 3"/>'
};
const ic=(n,cls="")=>`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||""}</svg>`;
function vulIconen(root=document){root.querySelectorAll("i[data-ic]").forEach(i=>{const t=document.createElement("template");t.innerHTML=ic(i.dataset.ic,i.className);i.replaceWith(t.content.firstChild)})}
vulIconen();

/* ===== rekengereedschap: echte code ===== */
const rekenV3=function berekenTermijn(startdatum, maanden){
  const [j,m,d]=startdatum.split("-").map(Number);
  const eind=new Date(Date.UTC(j,m-1+maanden,d));
  if(eind.getUTCDate()!==d) eind.setUTCDate(0); // dag bestaat niet: laatste dag van de maand
  const iso=x=>x.toISOString().slice(0,10);
  const laatste=new Date(eind);
  // zaterdag of zondag: door naar de eerstvolgende werkdag (art. 1 lid 1 Atw)
  while(laatste.getUTCDay()===0||laatste.getUTCDay()===6) laatste.setUTCDate(laatste.getUTCDate()+1);
  return {einddatum:iso(eind),laatste_dag:iso(laatste),verlengd:iso(laatste)!==iso(eind)};
};
const rekenV4=function berekenTermijn(startdatum, maanden){
  const [j,m,d]=startdatum.split("-").map(Number);
  const eind=new Date(Date.UTC(j,m-1+maanden,d));
  if(eind.getUTCDate()!==d) eind.setUTCDate(0); // dag bestaat niet: laatste dag van de maand
  const iso=x=>x.toISOString().slice(0,10);
  // algemeen erkende feestdagen (art. 3 Atw), plus Goede Vrijdag (gelijkgesteld)
  function feestdagen(jaar){
    const a=jaar%19,b=Math.floor(jaar/100),c=jaar%100,dd=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),
      g=Math.floor((b-f+1)/3),h=(19*a+b-dd-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,
      mm=Math.floor((a+11*h+22*l)/451),n=h+l-7*mm+114;
    const pasen=Date.UTC(jaar,Math.floor(n/31)-1,(n%31)+1),D=86400000,t=x=>iso(new Date(x));
    const koning=new Date(Date.UTC(jaar,3,27)).getUTCDay()===0?26:27;
    return {[`${jaar}-01-01`]:"Nieuwjaarsdag",[t(pasen-2*D)]:"Goede Vrijdag",[t(pasen+D)]:"Tweede Paasdag",
      [`${jaar}-04-${koning}`]:"Koningsdag",[`${jaar}-05-05`]:"5 mei",[t(pasen+39*D)]:"Hemelvaartsdag",
      [t(pasen+50*D)]:"Tweede Pinksterdag",[`${jaar}-12-25`]:"Eerste Kerstdag",[`${jaar}-12-26`]:"Tweede Kerstdag"};
  }
  const laatste=new Date(eind), overgeslagen=[];
  while(true){
    const dag=laatste.getUTCDay(), feest=feestdagen(laatste.getUTCFullYear())[iso(laatste)];
    if(dag!==0&&dag!==6&&!feest) break;
    overgeslagen.push(iso(laatste)+(feest?" ("+feest+")":""));
    laatste.setUTCDate(laatste.getUTCDate()+1); // art. 1 lid 1 Atw
  }
  return {einddatum:iso(eind),laatste_dag:iso(laatste),verlengd:overgeslagen.length>0,overgeslagen};
};

/* ===== toestand ===== */
const S={versie:3,reken:rekenV3,model:"online",maxStap:8,
  tools:[
    {id:"wet",naam:"Wetsartikel opzoeken",tekst:"Haalt de geldende tekst van een artikel op via wetten.overheid.nl.",kleur:"i-indigo",icoon:"§",aan:true,zelf:true,
      schema:{name:"zoek_wetsartikel",description:"Haal de geldende tekst van een wetsartikel op.",input_schema:{type:"object",properties:{wet:{type:"string"},artikel:{type:"string"},lid:{type:"integer"}},required:["wet","artikel"]}}},
    {id:"termijn",naam:"Termijn berekenen",tekst:"Rekent een termijn in maanden uit en schuift de laatste dag door bij een zaterdag of zondag.",kleur:"i-oranje",svg:"kalender",aan:true,zelf:true,
      schema:{name:"bereken_termijn",description:"Bereken de laatste dag van een termijn in maanden, met verlenging volgens de Algemene termijnenwet.",input_schema:{type:"object",properties:{startdatum:{type:"string",format:"date"},maanden:{type:"integer"}},required:["startdatum","maanden"]}}},
    {id:"mail",naam:"E-mail opstellen",tekst:"Zet een concept klaar in je mailprogramma. Verstuurt nooit zelf.",kleur:"i-blauw",svg:"brief",aan:true,zelf:false,
      schema:{name:"maak_concept_email",description:"Zet een concept-e-mail klaar. Verstuurt niets.",input_schema:{type:"object",properties:{aan:{type:"string"},onderwerp:{type:"string"},tekst:{type:"string"}},required:["onderwerp","tekst"]}}},
    {id:"uitspraken",naam:"Uitspraken zoeken",tekst:"Zoekt in gepubliceerde uitspraken op rechtspraak.nl.",kleur:"i-teal",svg:"weegschaal",aan:false,zelf:true,
      schema:{name:"zoek_uitspraken",description:"Zoek gepubliceerde uitspraken op rechtspraak.nl.",input_schema:{type:"object",properties:{zoekterm:{type:"string"}},required:["zoekterm"]}}}
  ],
  tests:[
    {vonnis:"2026-09-05",verwacht:"2026-12-07",wat:"Laatste dag op een zaterdag"},
    {vonnis:"2026-03-10",verwacht:"2026-06-10",wat:"Gewone werkdag"},
    {vonnis:"2026-07-01",verwacht:"2026-10-01",wat:"Begin van het kwartaal"},
    {vonnis:"2026-09-25",verwacht:"2026-12-28",wat:"Laatste dag op Eerste Kerstdag"}
  ],
  register:[
    {datum:"26 nov",taak:"Vonnis van 25 september 2026, tot wanneer hoger beroep?",uitkomst:"vrijdag 25 december 2026",opm:"Onjuist",fout:true,
      stappen:["Zocht art. 339 lid 1 Rv op.","Rekende drie maanden: vrijdag 25 december 2026.","Hield geen rekening met Eerste Kerstdag.","Je markeerde het antwoord als onjuist; het werd proefzaak 4."]},
    {datum:"24 nov",taak:"Vonnis van 10 maart 2026, tot wanneer hoger beroep?",uitkomst:"woensdag 10 juni 2026",opm:"3 rondes",
      stappen:["Zocht art. 339 lid 1 Rv op.","Rekende drie maanden: woensdag 10 juni 2026.","Antwoordde met bronnen."]},
    {datum:"20 nov",taak:"Vonnis van 1 juli 2026, termijn en e-mail aan de cliënt",uitkomst:"donderdag 1 oktober 2026",opm:"Paraaf gegeven",
      stappen:["Zocht art. 339 lid 1 Rv op.","Rekende drie maanden: donderdag 1 oktober 2026.","Vroeg een paraaf voor de concept-e-mail; je parafeerde.","Zette het concept klaar en antwoordde."]}
  ]
};
const DAGEN=["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"];
const MAANDEN=["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
function datum(iso,metDag=true){const [j,m,d]=iso.split("-").map(Number);const w=new Date(Date.UTC(j,m-1,d)).getUTCDay();return (metDag?DAGEN[w]+" ":"")+d+" "+MAANDEN[m-1]+" "+j}

/* ===== uitleg (popovers) ===== */
const INFO={
  agent:["Wat is een agent?","Een taalmodel dat zelf stappen zet om een taak af te ronden. Het denkt, gebruikt gereedschap, bekijkt de uitkomst en gaat door tot het klaar is.","In vaktermen: een agent"],
  instructie:["Wat is de instructie?","De vaste tekst die het model bij elke taak meekrijgt. Het onthoudt zelf niets, dus de instructie gaat elke ronde opnieuw mee. Schrijf haar zoals je een stagiair instrueert: kort, concreet, met de volgorde erin.","In vaktermen: de systeemprompt"],
  gereedschap:["Wat is gereedschap?","Een taalmodel kan zelf niets opzoeken of uitrekenen. Het kan alleen vragen om een gereedschap; de software voert het uit en geeft de uitkomst terug. Zo weet je waar elk gegeven vandaan komt.","In vaktermen: tools, of function calling"],
  stukken:["Stukken en geheugen","Het model weet veel, maar niet wat er in je kantoor speelt of wat er na zijn training veranderde. Stukken kan hij erbij pakken. Met geheugen bewaart hij aantekeningen uit eerdere taken.","In vaktermen: context, retrieval en memory"],
  regels:["Waarom regels?","Een agent zet zelf stappen. Daarom spreek je vooraf af wat hij zelfstandig mag en waar hij op jou wacht. Opzoeken en rekenen is onschuldig; iets klaarzetten niet altijd.","In vaktermen: guardrails en human in the loop"],
  proefzaken:["Waarom proefzaken?","Een agent kan overtuigend klinken en toch fout zitten. Met proefzaken vergelijk je zijn antwoord met de uitkomst die jij kent. Na elke wijziging draai je ze opnieuw.","In vaktermen: evaluaties, of evals"],
  proefdraaien:["Wat zie je hier?","De agent werkt in rondes: denken, doen, bekijken. Paars is nadenken, blauw is gereedschap, oranje is een moment waarop hij op jouw paraaf wacht, groen is het antwoord.","In vaktermen: de agent loop"],
  register:["Waarom een register?","Jij blijft verantwoordelijk voor wat je met een antwoord doet. Het register laat zien welk artikel is opgehaald, welke berekening is gemaakt en wie een paraaf gaf.","In vaktermen: een trace, of audit trail"]
};
const pop=$("#pop");let popBron=null;
function openPop(bron,html){
  pop.innerHTML=html;vulIconen(pop);popBron=bron;
  const r=bron.getBoundingClientRect(), w=Math.min(360,innerWidth-24);
  let left=Math.min(Math.max(12,r.left+r.width/2-w/2),innerWidth-w-12), top=r.bottom+8;
  pop.style.left=left+"px";pop.style.top=top+"px";
  pop.style.transformOrigin=`${r.left+r.width/2-left}px -8px`;
  requestAnimationFrame(()=>pop.classList.add("open"));
}
function sluitPop(){pop.classList.remove("open");popBron=null}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-info]");
  if(b){e.preventDefault();e.stopPropagation();if(popBron===b){sluitPop();return}const [t,x,v]=INFO[b.dataset.info];openPop(b,`<h4>${t}</h4><p>${x}</p><span class="vak">${v}</span>`);return}
  if(popBron&&!pop.contains(e.target)&&!e.target.closest("#vraagForm"))sluitPop();
});
addEventListener("keydown",e=>{if(e.key==="Escape")sluitPop()});
addEventListener("scroll",()=>{if(popBron&&!popBron.closest("#vraagForm"))sluitPop()},{passive:true});

/* ===== assistent in de werkbalk ===== */
const VRAGEN={
  start:["Welke agent past bij mijn praktijk?"],overzicht:["Wat kan er beter aan deze agent?"],instructie:["Waarom werkt een werkwijze in stappen?"],
  gereedschap:["Waarom vraagt e-mail om mijn paraaf?"],stukken:["Welke stukken heeft hij nodig?"],regels:["Wanneer kies ik het lokale model?"],
  proefzaken:["Hoeveel proefzaken heb ik nodig?"],proefdraaien:["Waarom stopt de agent vanzelf?","Wat gebeurt er als ik niet parafeer?"],register:["Wat doe ik met een fout antwoord?"],uitleg:["Leg een ronde uit met een voorbeeld"]};
const ANTW={
  "Welke agent past bij mijn praktijk?":"Begin met een taak die vaak terugkomt en waarvan je het goede antwoord kunt controleren. Termijnen zijn daarom een goede eerste agent; een processtuk beoordelen is veel lastiger te toetsen.",
  "Wat kan er beter aan deze agent?":()=>S.versie<4?"Proefzaak 4 gaat mis: bij een termijn die op Eerste Kerstdag eindigt, noemt hij de verkeerde dag. Bij Proefzaken kun je mijn voorstel om dat op te lossen aanvaarden.":"De proefzaken slagen. Een volgende stap is uitspraken zoeken aanzetten, met in de instructie dat hij alleen uitspraken noemt die hij echt vond.",
  "Waarom werkt een werkwijze in stappen?":"Een taalmodel volgt een uitgeschreven volgorde trouwer dan een algemene opdracht. Door eerst het artikel te laten opzoeken, staat de bron al in zijn berichten voordat hij gaat rekenen.",
  "Waarom vraagt e-mail om mijn paraaf?":"Een concept-e-mail gaat over je cliënt en komt in jouw mailprogramma. Daarom wacht hij op je akkoord. Versturen kan hij helemaal niet.",
  "Welke stukken heeft hij nodig?":"Vooral je eigen kantoorafspraken, zoals de marge die jullie in de agenda aanhouden. De wettekst haalt hij zelf op, zodat hij altijd de geldende versie gebruikt.",
  "Wanneer kies ik het lokale model?":"Als stukken je computer niet mogen verlaten. Het lokale model maakt vaker fouten, dus draai de proefzaken opnieuw als je overstapt.",
  "Hoeveel proefzaken heb ik nodig?":"Genoeg om de lastige gevallen te dekken: een weekend, een feestdag, een maand met minder dagen. Tien goed gekozen zaken zeggen meer dan honderd gewone.",
  "Waarom stopt de agent vanzelf?":"Na elke ronde kijkt de software of het model nog om gereedschap vraagt. Doet het dat niet, dan is het antwoord af. Hij stopt ook bij het maximum uit Regels.",
  "Wat gebeurt er als ik niet parafeer?":"Dan hoort het model dat je geen akkoord gaf. Het gaat verder zonder die stap en zegt in zijn antwoord wat het niet heeft gedaan.",
  "Wat doe ik met een fout antwoord?":"Maak er een proefzaak van. Dan zie je na elke wijziging of dezelfde fout terugkomt. Zo is proefzaak 4 ontstaan.",
  "Leg een ronde uit met een voorbeeld":"Hij denkt: ik moet het artikel weten. Hij doet: artikel opzoeken. Hij bekijkt: drie maanden. Nieuwe ronde: rekenen, uitkomst valt op zaterdag. Laatste ronde: hij weet genoeg en antwoordt."
};
let huidig="start";
const veld=$("#vraagInput");
function toonVragen(){const lijst=VRAGEN[huidig]||[];openPop($("#vraagForm"),`<h4>Vraag de assistent</h4><p class="l2">Typ je vraag, of kies er een:</p><div class="vragen">${lijst.map(v=>`<button data-vraag="${esc(v)}">${esc(v)}</button>`).join("")}</div>`)}
veld.addEventListener("focus",toonVragen);
pop.addEventListener("click",e=>{const b=e.target.closest("[data-vraag]");if(b)beantwoord(b.dataset.vraag)});
$("#vraagForm").addEventListener("submit",e=>{e.preventDefault();const v=veld.value.trim();if(v)beantwoord(v)});
async function beantwoord(v){
  veld.value="";
  openPop($("#vraagForm"),`<p class="q">${esc(v)}</p><p class="bezig">Even denken…</p>`);await wacht(650);
  let a=ANTW[v];if(typeof a==="function")a=a();
  if(!a)a="In de echte versie lees ik dit en pas ik de agent voor je aan, met uitleg bij wat ik veranderde. In deze preview werken de voorstellen op de pagina's en de vragen hier.";
  openPop($("#vraagForm"),`<p class="q">${esc(v)}</p><p>${a}</p>`);
}

/* ===== navigatie ===== */
const AGENT=["overzicht","instructie","gereedschap","stukken","regels","proefzaken","proefdraaien","register"];
const ALLE=["start","uitleg",...AGENT];
let titelObs=null;
function route(){
  let v=location.hash.slice(1);if(!ALLE.includes(v))v="start";huidig=v;sluitPop();
  $$("[data-view]").forEach(s=>s.hidden=s.dataset.view!==v);
  $$(".zij a[data-nav]").forEach(a=>a.setAttribute("aria-current",a.dataset.nav===v?"page":"false"));
  $("#balkProef").hidden=!AGENT.includes(v)||v==="proefdraaien";
  $("#inhoud").classList.toggle("breed",v==="proefdraaien");
  const h=$(`[data-view="${v}"] [data-titel]`);$("#balkTitel").textContent=h?h.textContent.trim():"";
  if(titelObs)titelObs.disconnect();
  if(h&&"IntersectionObserver" in window){titelObs=new IntersectionObserver(([e])=>$("#balkTitel").classList.toggle("zicht",!e.isIntersecting),{rootMargin:"-52px 0px 0px 0px"});titelObs.observe(h)}
  const act=$(`.zij a[data-nav="${v}"]`);if(act&&innerWidth<=860)act.scrollIntoView({inline:"center",block:"nearest"});
  scrollTo({top:0});requestAnimationFrame(groei);
}
addEventListener("hashchange",route);
addEventListener("scroll",()=>$("#balk").classList.toggle("rand",scrollY>4),{passive:true});
$$("[data-ander]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();melding("In deze preview is alleen de Termijnbewaker uitgewerkt")}));

const techS=$("#techSchakel");
try{techS.checked=localStorage.getItem("klerk-tech")==="1"}catch(e){}
function zetTech(){document.body.classList.toggle("techniek",techS.checked);try{localStorage.setItem("klerk-tech",techS.checked?"1":"0")}catch(e){}}
techS.addEventListener("change",zetTech);
function zetThema(t){if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;
  $$("#thema button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.thema===(t||"auto")));try{localStorage.setItem("klerk-thema",t||"auto")}catch(e){}}
try{zetThema(localStorage.getItem("klerk-thema")||"auto")}catch(e){zetThema("auto")}
$$("#thema button").forEach(b=>b.addEventListener("click",()=>zetThema(b.dataset.thema)));

let mT;function melding(t){const m=$("#melding");m.querySelector("span").textContent=t;m.classList.add("zicht");clearTimeout(mT);mT=setTimeout(()=>m.classList.remove("zicht"),2800)}

function groei(){$$("textarea.schrijf").forEach(t=>{if(!t.offsetParent)return;t.style.height="auto";t.style.height=t.scrollHeight+"px"})}
document.addEventListener("input",e=>{if(e.target.matches("textarea.schrijf")){e.target.style.height="auto";e.target.style.height=e.target.scrollHeight+"px";systeemPrompt()}});
addEventListener("resize",()=>requestAnimationFrame(groei));

/* ===== instructie ===== */
function systeemPrompt(){
  $("#systeemPrompt").textContent=$$("#instructieTekst .artikel").map(a=>"# "+a.querySelector("h3").textContent.replace(/^Artikel \d+/,"").trim()+"\n"+
    [...a.querySelectorAll(".lid")].map(l=>l.querySelector(".nr").textContent+" "+l.querySelector("textarea").value).join("\n")).join("\n\n");
}
$$("[data-v44]").forEach(b=>b.addEventListener("click",()=>{
  const v=$("#voorstel44");
  if(b.dataset.v44==="ja"){const lid=document.createElement("div");lid.className="lid nieuw";lid.innerHTML='<span class="nr">4.4</span><textarea class="schrijf" rows="1" aria-label="Lid 4.4">Je geeft geen oordeel over de kans van slagen van het hoger beroep.</textarea>';
    $("#art4").appendChild(lid);groei();systeemPrompt();$("#ovInstr").textContent="5 artikelen, 13 leden";melding("Toegevoegd als 4.4")}
  v.remove();
}));

/* ===== gereedschap ===== */
function tekenMiddelen(){
  $("#middelen").innerHTML=S.tools.map(t=>`<div class="rij toolrij ${t.aan?"":"uit"}" data-id="${t.id}">
    <span class="ikoon ${t.kleur}">${t.svg?ic(t.svg):t.icoon}</span>
    <div class="tekst"><b style="font-weight:500">${t.naam}</b><small>${t.tekst}</small>
      <div class="opties">Gebruikt hij <span class="seg ${t.aan?"":"uit"}"><button data-zelf="1" aria-pressed="${t.zelf}">Zelf</button><button data-zelf="0" aria-pressed="${!t.zelf}">Na je paraaf</button></span></div>
      <pre class="def tech">${esc(JSON.stringify(t.schema,null,2))}</pre></div>
    <input type="checkbox" class="schakel" ${t.aan?"checked":""} aria-label="${t.naam} aan"></div>`).join("");
}
$("#middelen").addEventListener("change",e=>{const t=S.tools.find(x=>x.id===e.target.closest("[data-id]").dataset.id);t.aan=e.target.checked;tekenMiddelen();stand()});
$("#middelen").addEventListener("click",e=>{const b=e.target.closest("[data-zelf]");if(!b)return;const t=S.tools.find(x=>x.id===b.closest("[data-id]").dataset.id);t.zelf=b.dataset.zelf==="1";tekenMiddelen();zetSeg();stand()});
$$("[data-vu]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.vu==="ja"){S.tools.find(t=>t.id==="uitspraken").aan=true;tekenMiddelen();stand();melding("Uitspraken zoeken staat aan")}$("#voorstelUitspr").remove()}));

/* ===== stukken ===== */
$("#stukInput").addEventListener("change",e=>{[...e.target.files].forEach(f=>{const r=document.createElement("div");r.className="rij nieuw";
  r.innerHTML=`<span class="ikoon i-grijs">${ic("doc")}</span><span class="tekst">${esc(f.name)}<small>Alleen in deze preview, niet bewaard</small></span><select class="kies" aria-label="Gebruik"><option>Als het nodig is</option><option>Bij elke taak</option></select>`;
  $("#stukken").insertBefore(r,$("#stukken label.rij"))});stand();melding("Stuk toegevoegd")});
$("#geheugen").addEventListener("change",stand);
function privacy(){$("#privacy").textContent=S.model==="online"?"Met het online model gaat de tekst die de agent leest en schrijft via internet naar Anthropic om te worden verwerkt. Gebruik daarom in deze eerste versie geen echte cliëntgegevens.":"Met het lokale model blijft alles op je eigen laptop, via LM Studio. Er gaat niets over internet."}

/* ===== regels ===== */
function zetSeg(){
  const zoekZelf=S.tools.filter(t=>t.id!=="mail").every(t=>t.zelf), mailZelf=S.tools.find(t=>t.id==="mail").zelf;
  $$('[data-groep="zoek"] button').forEach((b,i)=>b.setAttribute("aria-pressed",i===0?zoekZelf:!zoekZelf));
  $$('[data-groep="klaar"] button').forEach((b,i)=>b.setAttribute("aria-pressed",i===0?mailZelf:!mailZelf));
}
$$(".seg[data-groep]").forEach(s=>s.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const zelf=b.textContent==="Zelf";
  if(s.dataset.groep==="zoek")S.tools.filter(t=>t.id!=="mail").forEach(t=>t.zelf=zelf);else S.tools.find(t=>t.id==="mail").zelf=zelf;zetSeg();tekenMiddelen();stand()}));
$$("[data-stap]").forEach(b=>b.addEventListener("click",()=>{S.maxStap=Math.min(15,Math.max(2,S.maxStap+Number(b.dataset.stap)));$("#maxStap").textContent=S.maxStap;$("#cRonde").textContent=`${ronde} van ${S.maxStap}`;stand()}));
function zetModel(){$$("#modelLijst [data-model]").forEach(r=>r.querySelector(".modelvink").style.visibility=r.dataset.model===S.model?"visible":"hidden");privacy();stand()}
$$("#modelLijst [data-model]").forEach(r=>r.addEventListener("click",()=>{S.model=r.dataset.model;zetModel()}));

/* ===== stand van zaken ===== */
let testUit=[];
function stand(){
  const aan=S.tools.filter(t=>t.aan), na=aan.filter(t=>!t.zelf).length;
  $("#ovTools").textContent=`${aan.length} aan`;$("#ovToolsSub").textContent=aan.map(t=>t.naam).join(", ");
  const n=$$("#stukken .rij").length-1;$("#ovStuk").textContent=`${n} ${n===1?"stuk":"stukken"}`;$("#ovStukSub").textContent=$("#geheugen").checked?"Geheugen staat aan":"Geheugen staat uit";
  $("#ovRegels").textContent=`max. ${S.maxStap} stappen${na?", "+na+" na paraaf":""}`;
  $("#ovModel").textContent=S.model==="online"?"Opus 5.5":"EuroLLM 9B";$("#ovModelSub").textContent=S.model==="online"?"Online, via Anthropic":"Lokaal, op je laptop";
  const g=testUit.filter(u=>u&&u.ok).length,t=S.tests.length,alles=g===t;
  $("#ovProef").textContent=`${g} van ${t}`;$("#ovVersie").textContent=S.versie;$("#ovGewijzigd").textContent=`gewijzigd op ${S.versie>3?"30":"26"} november`;
  $("#navVersie").textContent="v"+S.versie;$("#navStip").classList.toggle("ok",alles);
  $("#tegelStand").textContent=`${g} van ${t} proefzaken juist`;$("#tegelBol").className="bol "+(alles?"groen":"oranje");
  $("#ovVoorstel").hidden=alles;
  $("#pzUitslag").textContent=`${g} van ${t} juist`;
  const omtrek=119.4;$("#ringVoor").style.strokeDashoffset=omtrek*(1-g/t);$("#ringVoor").style.stroke=alles?"var(--groen-vul)":"var(--oranje-vul)";
}

/* ===== proefzaken ===== */
function draaiTest(t){const r=S.reken(t.vonnis,3);return {uitkomst:r.laatste_dag,ok:r.laatste_dag===t.verwacht}}
function tekenTests(bezig=-1){
  $("#testLijst").innerHTML=`<div class="rij testrij kop"><span>Nr.</span><span>Proefzaak</span><span>Juiste laatste dag</span><span>Antwoord van de agent</span><span></span></div>`+
  S.tests.map((t,i)=>{const u=testUit[i];let oorz="";
    if(u&&!u.ok)oorz=(S.versie<4&&rekenV4(t.vonnis,3).laatste_dag===t.verwacht)?`<div class="oorzaak">${datum(u.uitkomst,false)} is een feestdag; het rekengereedschap slaat alleen weekenden over.</div>`:`<div class="oorzaak">Wijkt af. Controleer eerst of de proefzaak klopt.</div>`;
    return `<div class="rij testrij"><span class="n">${i+1}</span><span>${t.wat}<small>Vonnis ${datum(t.vonnis,false)}</small></span><span>${datum(t.verwacht)}</span>
      <span>${i===bezig?'<span class="l2">Wordt getoetst…</span>':u?datum(u.uitkomst)+oorz:'<span class="l2">Nog niet getoetst</span>'}</span>
      <span>${i===bezig||!u?"":`<span class="status-ic ${u.ok?"ok":"mis"}" aria-label="${u.ok?"juist":"onjuist"}">${ic(u.ok?"vinkje":"kruis")}</span>`}</span></div>`}).join("");
}
async function testAlles(){
  const k=$("#testKnop");k.disabled=true;k.textContent="Bezig…";testUit=[];
  for(let i=0;i<S.tests.length;i++){tekenTests(i);await wacht(380);testUit[i]=draaiTest(S.tests[i])}
  tekenTests();k.disabled=false;k.textContent="Draai alle proefzaken";$("#pzSub").textContent="Zojuist gedraaid met versie "+S.versie;stand();
  const g=testUit.filter(u=>u.ok).length;melding(`${g} van ${S.tests.length} proefzaken juist`);
}
$("#testKnop").addEventListener("click",testAlles);
$("#nieuwTest").addEventListener("submit",e=>{e.preventDefault();const v=$("#ntVonnis").value,w=$("#ntVerwacht").value;if(!v||!w)return;
  S.tests.push({vonnis:v,verwacht:w,wat:"Eigen proefzaak"});testUit.push(draaiTest(S.tests[S.tests.length-1]));tekenTests();stand();melding("Proefzaak toegevoegd en getoetst")});
function pzVoorstel(){
  $("#pzVoorstel").innerHTML=`<div class="voorstel"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC.lamp}</svg><div><p><b>Proefzaak 4: Eerste Kerstdag niet meegeteld.</b> Op 25 december eindigt de termijn op een feestdag; art. 1 lid 1 Atw schuift hem dan door. Voorstel: laat het rekengereedschap <ins>ook de feestdagen van art. 3 Atw overslaan</ins>, plus Goede Vrijdag.</p>
    <div class="acties"><button class="knop klein" id="losOp">Pas het rekengereedschap aan</button><button class="platknop" id="negeerOp">Negeer</button></div></div></div>`;
  $("#losOp").addEventListener("click",losOp);$("#negeerOp").addEventListener("click",()=>$("#pzVoorstel").innerHTML="");
}
async function losOp(){
  S.reken=rekenV4;S.versie=4;const t=S.tools.find(x=>x.id==="termijn");t.tekst="Rekent een termijn in maanden uit en schuift de laatste dag door bij een zaterdag, zondag of feestdag.";
  tekenMiddelen();if(bijlage==="reken")tekenCode();
  $("#pzVoorstel").innerHTML=`<div class="voorstel klaar"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC.vinkje}</svg><div><p><b>Aangepast in versie 4.</b> Ik draai alle proefzaken opnieuw.</p></div></div>`;
  await testAlles();
  $("#pzVoorstel").innerHTML=`<div class="voorstel"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC.lamp}</svg><div><p><b>Alle proefzaken zijn juist.</b> Zal ik er een met Koningsdag bij zetten, zodat dit zo blijft?</p>
    <div class="acties"><button class="knop klein" id="koning">Voeg toe</button><button class="platknop" id="geenKoning">Nee, dank je</button></div></div></div>`;
  $("#koning").addEventListener("click",()=>{S.tests.push({vonnis:"2026-01-27",verwacht:"2026-04-28",wat:"Laatste dag op Koningsdag"});testUit.push(draaiTest(S.tests[S.tests.length-1]));tekenTests();stand();$("#pzVoorstel").innerHTML="";melding("Proefzaak 5 toegevoegd en juist")});
  $("#geenKoning").addEventListener("click",()=>$("#pzVoorstel").innerHTML="");
}

/* ===== proefdraaien ===== */
function boog(a0,a1,r=62,c=80){const p=a=>[c+r*Math.cos((a-90)*Math.PI/180),c+r*Math.sin((a-90)*Math.PI/180)];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`}
$("#arcDenk").setAttribute("d",boog(8,112));$("#arcDoe").setAttribute("d",boog(128,232));$("#arcKijk").setAttribute("d",boog(248,352));
const CODE_LUS=[
 ['const berichten = [{ role: "user", content: taak }];',''],
 ['',''],
 ['for (let ronde = 1; ronde <= maxStappen; ronde++) {',''],
 ['  // 1. denken: stuur alles naar het taalmodel',''],
 ['  const antwoord = await client.messages.create({','denk'],
 ['    model: "claude-opus-5-5",','denk'],
 ['    system: instructie,   // de artikelen uit Instructie','denk'],
 ['    tools: gereedschap,   // wat aanstaat bij Gereedschap','denk'],
 ['    messages: berichten,  // alles tot nu toe','denk'],
 ['    max_tokens: 16000,','denk'],
 ['  });',''],
 ['  berichten.push({ role: "assistant", content: antwoord.content });',''],
 ['',''],
 ['  // vraagt hij geen gereedschap meer? dan is hij klaar',''],
 ['  if (antwoord.stop_reason !== "tool_use") break;','klaar'],
 ['',''],
 ['  // 2. doen: voer elk gevraagd gereedschap uit',''],
 ['  const resultaten = [];',''],
 ['  for (const blok of antwoord.content) {','doe'],
 ['    if (blok.type !== "tool_use") continue;','doe'],
 ['    if (naParaaf(blok.name) && !(await vraagParaaf(blok))) {','paraaf'],
 ['      resultaten.push({ type: "tool_result", tool_use_id: blok.id,','paraaf'],
 ['        content: "Geen paraaf gekregen", is_error: true });','paraaf'],
 ['      continue;','paraaf'],
 ['    }',''],
 ['    const uitkomst = await voerUit(blok.name, blok.input);','doe'],
 ['    resultaten.push({ type: "tool_result", tool_use_id: blok.id, content: uitkomst });','doe'],
 ['  }',''],
 ['',''],
 ['  // 3. bekijken: uitkomsten terug naar het model, volgende ronde',''],
 ['  berichten.push({ role: "user", content: resultaten });','kijk'],
 ['}','']
];
let bijlage="lus",berichten=[],faseNu=null;
const BIJ={lus:"Zo ziet een agent er in code uit: een gewone herhaling. Gemarkeerd is waar het programma nu is.",
  berichten:"Letterlijk wat het taalmodel elke ronde opnieuw te lezen krijgt. Het onthoudt zelf niets; alles staat in deze lijst.",
  reken:"Het rekengereedschap is gewone code. Het model rekent niets zelf uit. In deze preview draait deze functie echt, in je browser."};
function regel(t){const i=t.indexOf("//");return i<0?esc(t):esc(t.slice(0,i))+'<span class="c">'+esc(t.slice(i))+"</span>"}
function tekenCode(){
  const el=$("#code");
  if(bijlage==="lus")el.innerHTML=CODE_LUS.map(([t,k])=>`<span class="r" data-k="${k}">${regel(t)||" "}</span>`).join("");
  else if(bijlage==="reken")el.innerHTML=S.reken.toString().split("\n").map(r=>`<span class="r">${regel(r)||" "}</span>`).join("");
  else el.innerHTML=JSON.stringify(berichten.length?berichten:[{role:"user",content:"(nog niets verstuurd)"}],null,2).split("\n").map(r=>`<span class="r">${esc(r)||" "}</span>`).join("");
  $("#bijlageUitleg").textContent=BIJ[bijlage];if(bijlage==="lus")markeer(faseNu);if(bijlage==="berichten")el.scrollTop=el.scrollHeight;
}
function markeer(f){$$("#code .r").forEach(r=>r.classList.toggle("hl",!!f&&r.dataset.k===f))}
$$("#bijlageSeg button").forEach(b=>b.addEventListener("click",()=>{bijlage=b.dataset.b;$$("#bijlageSeg button").forEach(x=>x.setAttribute("aria-pressed",x===b));tekenCode()}));
function log(t){const s=document.createElement("span");s.textContent=t;$("#logboek").appendChild(s);$("#logboek").scrollTop=1e6}

const FASE={denk:"Het model leest de instructie en alles wat er al gebeurde, en kiest de volgende stap.",doe:"Het model vraagt om gereedschap. De software voert het uit.",
  kijk:"De uitkomst gaat terug naar het model.",paraaf:"Hij wacht op jouw paraaf, zoals je bij Regels bepaalde.",klaar:"Hij heeft genoeg en schrijft zijn antwoord. De rondes stoppen."};
let t0=0,klok=null,ronde=0,parafen=0,loopt=false;
function fase(f){faseNu=f;
  [["arcDenk","denk"],["arcDoe","doe"],["arcKijk","kijk"]].forEach(([id,k])=>{const el=document.getElementById(id);el.classList.toggle("aan",k===f||(f==="paraaf"&&k==="doe"&&false));el.classList.toggle("wacht",f==="paraaf"&&k==="doe")});
  $$(".legenda span").forEach(s=>s.classList.toggle("aan",s.dataset.f===f));
  $("#faseUitleg").textContent=FASE[f];if(bijlage==="lus")markeer(f);
}
const tijd=()=>((performance.now()-t0)/1000).toFixed(1).replace(".",",")+" s";
const KNOOP={denk:["k-denk","stippen","Denkt na"],tool:["k-tool","sleutel","Gebruikt gereedschap"],res:["k-res","doc","Uitkomst"],paraaf:["k-paraaf","pen","Vraagt je paraaf"],antw:["k-antw","vinkje","Antwoord"]};
function item(soort,html,json,extraKop=""){
  const [k,icn,kop]=KNOOP[soort];const li=document.createElement("li");
  li.innerHTML=`<span class="knoopje ${k}">${ic(icn)}</span><div style="min-width:0"><div class="tl-kop"><b>${kop}</b>${extraKop}<span class="tijd">${tijd()}</span></div>${html}${json?`<pre class="def tech">${esc(JSON.stringify(json,null,2))}</pre>`:""}</div>`;
  $("#tijdlijn").appendChild(li);const r=li.getBoundingClientRect();if(r.bottom>innerHeight-20)li.scrollIntoView({block:"end",behavior:reduce?"auto":"smooth"});return li;
}
async function denk(tekst){const li=item("denk",'<p class="tl-tekst denkt"></p>');const p=li.querySelector(".denkt");p.classList.add("typer");
  if(reduce)p.textContent=tekst;else for(let i=0;i<tekst.length;i+=3){p.textContent=tekst.slice(0,i+3);await wacht(15)}p.classList.remove("typer")}
function push(m){berichten.push(m);if(bijlage==="berichten")tekenCode()}
function nieuweRonde(){ronde++;$("#ringRonde").textContent=ronde;$("#cRonde").textContent=`${ronde} van ${S.maxStap}`;log(`ronde ${ronde}: alles naar het model`)}
const ART339="Indien de wet niet anders bepaalt, moet hoger beroep worden ingesteld binnen drie maanden, te rekenen van de dag van de uitspraak.";

async function draai(){
  if(loopt)return;loopt=true;const knop=$("#startKnop");knop.disabled=true;knop.innerHTML="Bezig…";
  $("#tijdlijn").innerHTML="";$("#leeg").hidden=true;$$(".lusring path").forEach(p=>p.classList.toggle("af",false));ronde=0;parafen=0;$("#cParaaf").textContent="0";berichten=[];$("#logboek").innerHTML="";
  t0=performance.now();clearInterval(klok);klok=setInterval(()=>$("#cTijd").textContent=tijd(),100);
  const taak=$("#taak").value.trim(),mail=S.tools.find(t=>t.id==="mail"),metMail=mail.aan&&/e-?mail/i.test(taak);
  log(`start met ${S.model==="online"?"claude-opus-5-5":"EuroLLM 9B via LM Studio (localhost)"}`);push({role:"user",content:taak});

  nieuweRonde();fase("denk");await wacht(600);
  await denk("Het gaat om hoger beroep tegen een vonnis van de rechtbank. Volgens lid 3.1 van mijn instructie zoek ik eerst het artikel op dat de termijn regelt.");
  const tu1={type:"tool_use",id:"toolu_01",name:"zoek_wetsartikel",input:{wet:"Rv",artikel:"339",lid:1}};
  push({role:"assistant",content:[tu1]});await wacht(250);fase("doe");log("model vraagt zoek_wetsartikel(Rv, 339, lid 1)");
  item("tool",'<p class="tl-tekst">Zoekt artikel 339 lid 1 Wetboek van Burgerlijke Rechtsvordering op.</p>',tu1,'<span>wetsartikel opzoeken</span>');
  await wacht(850);fase("kijk");
  item("res",`<div class="citaat">“${ART339}”<small>art. 339 lid 1 Rv, via wetten.overheid.nl</small></div>`);
  push({role:"user",content:[{type:"tool_result",tool_use_id:"toolu_01",content:ART339}]});await wacht(650);

  nieuweRonde();fase("denk");await wacht(500);
  await denk("Drie maanden, te rekenen van 5 september 2026. Dat reken ik niet uit mijn hoofd uit (lid 3.2), maar met het rekengereedschap.");
  const inv={startdatum:"2026-09-05",maanden:3},tu2={type:"tool_use",id:"toolu_02",name:"bereken_termijn",input:inv};
  push({role:"assistant",content:[tu2]});await wacht(250);fase("doe");log('model vraagt bereken_termijn("2026-09-05", 3)');
  item("tool",'<p class="tl-tekst">Rekent drie maanden vanaf 5 september 2026.</p>',tu2,'<span>termijn berekenen</span>');
  await wacht(450);log("de functie berekenTermijn draait nu echt in je browser");
  const uit=S.reken(inv.startdatum,inv.maanden);log("uitkomst: "+JSON.stringify(uit));await wacht(450);fase("kijk");
  item("res",`<div class="citaat" style="font-family:var(--sans);font-size:14.5px">De termijn eindigt op ${datum(uit.einddatum)}.${uit.verlengd?` Dat is geen werkdag; de laatste dag wordt ${datum(uit.laatste_dag)}.`:""}<small>uitkomst van het rekengereedschap</small></div>`);
  push({role:"user",content:[{type:"tool_result",tool_use_id:"toolu_02",content:JSON.stringify(uit)}]});await wacht(650);

  let concept=null;
  if(metMail){
    nieuweRonde();fase("denk");await wacht(500);
    await denk("De termijn staat vast. Er is ook om een e-mail aan de cliënt gevraagd; daarvoor gebruik ik het e-mailgereedschap.");
    const mt={onderwerp:"Termijn hoger beroep in uw zaak tegen Wonen B.V.",tekst:`Geachte heer Bakker,\n\nTegen het vonnis van 5 september 2026 kunt u hoger beroep instellen tot en met ${datum(uit.laatste_dag)}. Wilt u mij uiterlijk twee weken daarvoor laten weten of u dat wilt? Dan kan ik de appeldagvaarding op tijd voorbereiden.\n\nMet vriendelijke groet`};
    const tu3={type:"tool_use",id:"toolu_03",name:"maak_concept_email",input:mt};
    push({role:"assistant",content:[tu3]});await wacht(250);log("model vraagt maak_concept_email(…)");
    let mag=mail.zelf;
    if(!mag){
      fase("paraaf");parafen++;$("#cParaaf").textContent=parafen;log("regel: iets klaarzetten na paraaf. wacht op jou");
      const li=item("paraaf",`<p class="tl-tekst">Hij wil dit concept in je mailprogramma klaarzetten. Hij verstuurt niets.</p>
        <div class="paraafkaart"><div class="mail"><p class="onderwerp">${esc(mt.onderwerp)}</p>${mt.tekst.split("\n\n").map(p=>`<p>${esc(p)}</p>`).join("")}</div>
        <div class="acties"><button class="knop" data-p="ja">${ic("pen")}Paraferen</button><button class="knop zacht" data-p="nee">Niet nu</button><span>Regel uit Regels: iets klaarzetten na paraaf</span></div></div>`,tu3);
      const t1=performance.now();
      mag=await new Promise(res=>li.querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>res(b.dataset.p==="ja"),{once:true})));
      t0+=performance.now()-t1;const nu=new Date(),uu=String(nu.getHours()).padStart(2,"0")+":"+String(nu.getMinutes()).padStart(2,"0");
      li.querySelector(".paraafkaart .acties").innerHTML=mag?`<span class="getekend" style="margin:0">Geparafeerd door jou, ${uu}</span>`:`<span style="margin:0;color:var(--label2)">Niet geparafeerd, ${uu}</span>`;
      log(mag?"paraaf gegeven":"geen paraaf");
    }
    if(mag){fase("doe");item("tool",'<p class="tl-tekst">Zet het concept klaar in je mailprogramma.</p>',null,'<span>e-mail opstellen</span>');await wacht(600);fase("kijk");
      item("res",'<p class="tl-tekst">Concept staat in je map Concepten. Er is niets verzonden.</p>');concept=true;
      push({role:"user",content:[{type:"tool_result",tool_use_id:"toolu_03",content:"Concept opgeslagen. Niet verzonden."}]})}
    else{fase("kijk");item("res",'<p class="tl-tekst">Geen paraaf. Hij gaat verder zonder concept.</p>');concept=false;
      push({role:"user",content:[{type:"tool_result",tool_use_id:"toolu_03",content:"Geen paraaf gekregen",is_error:true}]})}
    await wacht(550);
  }

  nieuweRonde();fase("denk");await wacht(500);
  await denk(uit.verlengd?"De laatste dag valt niet op een werkdag; de Algemene termijnenwet verlengt de termijn. Ik weet genoeg om te antwoorden.":"De laatste dag is een werkdag. Ik weet genoeg om te antwoorden.");
  await wacht(250);fase("klaar");$$(".lusring path").forEach(p=>{p.classList.remove("aan","wacht");p.classList.add("af")});log('stop_reason "end_turn": de rondes stoppen');
  item("antw",`<div class="antwoordkaart"><p>Je cliënt kan uiterlijk op <b>${datum(uit.laatste_dag)}</b> hoger beroep instellen.</p>
    <p>De termijn is drie maanden vanaf de dag van de uitspraak en eindigt op ${datum(uit.einddatum)}.${uit.verlengd?" Omdat dat geen werkdag is, schuift de laatste dag door naar de eerstvolgende werkdag.":""}${concept===true?" Het concept-e-mail aan je cliënt staat klaar.":concept===false?" Ik heb geen e-mail klaargezet, omdat je niet parafeerde.":""}</p>
    <p class="bron">Bronnen: art. 339 lid 1 Rv${uit.verlengd?"; art. 1 lid 1 Algemene termijnenwet":""}.</p>
    <p>Controleer deze termijn zelf voordat je erop vertrouwt.</p></div>`);
  push({role:"assistant",content:[{type:"text",text:"Je cliënt kan uiterlijk op "+datum(uit.laatste_dag)+" hoger beroep instellen. …"}]});
  clearInterval(klok);$("#cTijd").textContent=tijd();knop.disabled=false;knop.innerHTML=ic("play")+"Nog een keer";loopt=false;
  S.register.unshift({datum:"Vandaag",taak:taak.length>80?taak.slice(0,78)+"…":taak,uitkomst:datum(uit.laatste_dag),opm:concept===true?"Paraaf gegeven":`${ronde} rondes`,
    stappen:["Zocht art. 339 lid 1 Rv op.",`Rekende drie maanden: ${datum(uit.laatste_dag)}.`,...(concept===null?[]:[concept?"Vroeg een paraaf voor de concept-e-mail; je parafeerde.":"Vroeg een paraaf voor de concept-e-mail; je gaf hem niet."]),"Antwoordde met bronnen."]});
  tekenRegister();$("#ovLaatst").textContent="Vandaag";
}
$("#startKnop").addEventListener("click",draai);

/* ===== register ===== */
function tekenRegister(){
  $("#register").innerHTML=S.register.map(r=>`<details><summary><span class="datum">${r.datum}</span><span class="tekst" style="flex:1;min-width:0">${esc(r.taak)}<small class="l2" style="display:block;font-size:13px">Antwoord: ${r.uitkomst}</small></span><span class="waarde" style="color:${r.fout?"var(--rood)":"var(--label2)"};font-size:13px">${r.opm}</span>${ic("chev","chev")}</summary>
    <ol>${r.stappen.map(s=>`<li>${esc(s)}</li>`).join("")}</ol></details>`).join("");
  $$("#register .chev").forEach(c=>c.style.color="var(--label3)");
}

/* ===== start ===== */
$$("[data-vul]").forEach(b=>b.addEventListener("click",()=>{$("#startVraag").value=b.dataset.vul;$("#startVraag").focus()}));
$("#startForm").addEventListener("submit",async e=>{e.preventDefault();const v=$("#startVraag").value.trim();if(!v){$("#startVraag").focus();return}
  const k=e.target.querySelector("button");k.disabled=true;k.textContent="Bezig…";await wacht(1000);k.disabled=false;k.textContent="Maak een opzet";
  melding("Opzet gemaakt. In de preview opent de Termijnbewaker.");location.hash="overzicht"});

/* ===== opstarten ===== */
tekenMiddelen();systeemPrompt();zetModel();zetSeg();tekenRegister();tekenCode();zetTech();
testUit=S.tests.map(draaiTest);tekenTests();stand();pzVoorstel();
route();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>requestAnimationFrame(groei));
})();
